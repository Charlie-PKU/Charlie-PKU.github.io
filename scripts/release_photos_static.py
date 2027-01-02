"""Publish only editions whose Shanghai 23:00 release time has passed.

The encrypted vault is never included in the Pages artifact. Its AES key is
provided only by the repository Actions secret (or a local environment variable).
"""
import base64
from datetime import datetime, timedelta, timezone
import json
import os
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey, X25519PublicKey
from cryptography.hazmat.primitives.kdf.hkdf import HKDF


def derive(secret, purpose):
    return HKDF(algorithm=hashes.SHA256(), length=32, salt=None,
                info=b'charliefang/photos/v3/' + purpose).derive(secret)


def recipient():
    seed = base64.urlsafe_b64decode(os.environ['PHOTO_RELEASE_KEY'])
    return X25519PrivateKey.from_private_bytes(derive(seed, b'recipient'))


def raw(key):
    return key.public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)


def seal(public_key, date, data):
    sender = X25519PrivateKey.generate()
    nonce = os.urandom(12)
    shared = sender.exchange(X25519PublicKey.from_public_bytes(public_key))
    aad = date.encode('ascii')
    return raw(sender.public_key()) + nonce + AESGCM(derive(shared, aad)).encrypt(nonce, data, aad)


def unseal(private, date, blob):
    shared = private.exchange(X25519PublicKey.from_public_bytes(blob[:32]))
    aad = date.encode('ascii')
    return AESGCM(derive(shared, aad)).decrypt(blob[32:44], blob[44:], aad)


def release(root, now=None):
    root = Path(root)
    cipher = AESGCM(base64.urlsafe_b64decode(os.environ['PHOTO_RELEASE_KEY']))
    vault = root / '.photo-vault'

    def decrypt(name):
        payload = (vault / name).read_bytes()
        return cipher.decrypt(payload[:12], payload[12:], None)

    records = json.loads(decrypt('manifest.bin'))

    # A small independently encrypted overlay lets us correct future editions
    # without rebuilding the historical vault.  Rows in this vault replace
    # rows with the same publication date in the original manifest.
    overlay_key = os.environ.get('PHOTO_RELEASE_KEY_V2')
    overlay_vault = root / '.photo-vault-v2'
    if overlay_key and (overlay_vault / 'manifest.bin').exists():
        overlay_cipher = AESGCM(base64.urlsafe_b64decode(overlay_key))

        def decrypt_overlay(name):
            payload = (overlay_vault / name).read_bytes()
            return overlay_cipher.decrypt(payload[:12], payload[12:], None)

        overlay_records = json.loads(decrypt_overlay('manifest.bin'))
        records_by_date = {row['date']: row for row in records}
        records_by_date.update({row['date']: row for row in overlay_records})
        records = [records_by_date[date] for date in sorted(records_by_date)]
    now = now or datetime.now(timezone.utc)
    edition_date = (now - timedelta(hours=15)).date().isoformat()
    released = [row for row in records if row['date'] <= edition_date]
    data_dir = root / 'photos/data'
    image_dir = root / 'photos/images'
    data_dir.mkdir(parents=True, exist_ok=True)
    image_dir.mkdir(parents=True, exist_ok=True)
    private = recipient()
    # Only this public encryption key is needed to prepare new editions offline.
    (data_dir / 'publish-key.json').write_text(json.dumps({
        'x25519': base64.b64encode(raw(private.public_key())).decode('ascii')
    }), encoding='utf-8')
    # Backfill an already public edition, without overwriting vaulted history.
    backfill = '2027-01-01'
    if edition_date >= backfill and not any(row['date'] == backfill for row in released):
        photo = json.loads((data_dir / (backfill + '.json')).read_text(encoding='utf-8'))
        if photo['id'] != 'p158' or any(row['photo']['id'] == photo['id'] for row in released):
            raise ValueError('Incorrect or repeated January 1 edition')
        if not (image_dir / (backfill + '.jpg')).is_file():
            raise FileNotFoundError('Missing January 1 photo')
        released.append({'date': backfill, 'photo': photo, 'vault': 'published'})
        released.sort(key=lambda row: row['date'])
    for path in sorted((root / '.photo-vault-v3').glob('*.bin')):
        date = path.stem
        if datetime.strptime(date, '%Y-%m-%d').date().isoformat() != date:
            raise ValueError('Invalid photo release date')
        if date > edition_date:
            continue
        payload = unseal(private, date, path.read_bytes())
        meta, picture = payload.split(b'\n', 1)
        photo = json.loads(meta)
        if any(row['date'] == date or row['photo']['id'] == photo['id'] for row in released):
            raise ValueError('Repeated edition: ' + date)
        if not picture.startswith(b'\xff\xd8') or not picture.endswith(b'\xff\xd9'):
            raise ValueError('Invalid image: ' + date)
        photo['image'] = '/photos/images/' + date + '.jpg'
        (image_dir / (date + '.jpg')).write_bytes(picture)
        (data_dir / (date + '.json')).write_text(json.dumps(photo, ensure_ascii=False), encoding='utf-8')
        released.append({'date': date, 'photo': photo, 'vault': 'published'})
    released.sort(key=lambda row: row['date'])
    for row in released:
        if row.get('vault') == 'published':
            continue
        photo = row['photo']
        filename = row['date'] + '.jpg'
        photo['image'] = '/photos/images/' + filename
        image_bytes = (decrypt_overlay(row['encrypted_file'])
                       if row.get('vault') == 'v2'
                       else decrypt(row['encrypted_file']))
        (image_dir / filename).write_bytes(image_bytes)
        (data_dir / (row['date'] + '.json')).write_text(
            json.dumps(photo, ensure_ascii=False), encoding='utf-8')
    dates = [row['date'] for row in released]
    index = dict(firstDate=dates[0] if dates else None,
                 lastDate=dates[-1] if dates else None,
                 today=edition_date, dates=dates)
    (data_dir / 'archive.json').write_text(json.dumps(index), encoding='utf-8')
    current = next((row['photo'] for row in released if row['date'] == edition_date), None)
    (data_dir / 'today.json').write_text(json.dumps(current or {
        'error': 'POOL_EXHAUSTED', 'message': '今日没有新的已核验照片。'
    }, ensure_ascii=False), encoding='utf-8')
    print(f'Published {len(released)} released editions; current edition: {edition_date}.')


if __name__ == '__main__':
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument('repository', nargs='?', default='.')
    args = parser.parse_args()
    release(args.repository)
