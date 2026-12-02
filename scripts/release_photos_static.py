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


def release(root, now=None):
    root = Path(root)
    cipher = AESGCM(base64.urlsafe_b64decode(os.environ['PHOTO_RELEASE_KEY']))
    vault = root / '.photo-vault'

    def decrypt(name):
        payload = (vault / name).read_bytes()
        return cipher.decrypt(payload[:12], payload[12:], None)

    records = json.loads(decrypt('manifest.bin'))
    now = now or datetime.now(timezone.utc)
    edition_date = (now - timedelta(hours=15)).date().isoformat()
    released = [row for row in records if row['date'] <= edition_date]
    data_dir = root / 'photos/data'
    image_dir = root / 'photos/images'
    data_dir.mkdir(parents=True, exist_ok=True)
    image_dir.mkdir(parents=True, exist_ok=True)
    for row in released:
        photo = row['photo']
        filename = row['date'] + '.jpg'
        photo['image'] = '/photos/images/' + filename
        (image_dir / filename).write_bytes(decrypt(row['encrypted_file']))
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
