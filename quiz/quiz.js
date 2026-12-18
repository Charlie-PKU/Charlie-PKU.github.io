const quizzes=[
['sunset','再见落日','太阳刚沉入海面，你乘电梯追上了它。离第二次日落还有多久？',5,'0:51','591 秒。设上升速度为 v，地球自转角速度 ω = 2π/86400。第二次日落时，视线恰好与地球相切，故 (R + vt) cos(ωt) = R。按题设代入余弦近似式，去掉 t = 0 这个初始解，得到 vt² + Rt − 2v/ω² = 0。取正根约 590.96 秒。'],
['orbit','宇宙跳远','在旋转的空间站里原地起跳，落地时，你会在起跳线的哪一侧？',10,'0:59','前方 57.0 米。在惯性系中，以圆心为原点，宇航员的位置为 (100 − 10t, 10t)。再次回到圆周时 t = 10 秒，他从起点沿旋转方向跨过了四分之一圈。标线转过 1 弧度，两者沿内壁相距 100 × (π/2 − 1) 米。'],
['core','地心竞速','两列车靠重力穿过地球。红车的路程是蓝车的两倍，谁先到站？',10,'0:53','同时到达，均用时 2512 秒。红车最高速度为 8000 米/秒，蓝车为 4000 米/秒。以各隧道中点为原点，将引力投影到轨道上，得到 a = −(g/R)x。两车的角频率均为 1/800 弧度每秒，穿越用时都是半个周期。最高速度等于角频率乘以各自隧道长度的一半。']
,
['boom','迟到的巨响','战机飞过头顶，天空却一片寂静。第一声巨响来自航线上的哪一点？',8,'0:54','2.12 秒，正上方之前 1,600 米。设发声点在正上方之前 x 米，声波到达时刻为 t = √(x² + 1200²)/340 − x/425。把第一项拆成直角三角形两边的投影，利用 √(x² + 1200²) ≥ 0.8x + 0.6 × 1200，得到 t ≥ 720/340。等号成立时 x : 1200 = 4 : 3。此时声音走了 2,000 米，飞机在发声后又飞了 2,500 米。'],
['luna','月面最后一试','月球基地即将断电。五条旧记录，最后一次输入机会，你能启动备用电源吗？',8,'0:50','7042。5618 排除 5、6、1、8。于是 6048 的两个 H 只能是第二位的 0 和第三位的 4。4162 中的 4 位置不对，所以另一个数字 2 必须在第四位。8924 中 2 和 4 已经占满两个 B，排除 9。最后看 2907，除了 2 和 0，还需要一个 7，只能放在第一位。'],
['bypass','零秒捷径','每小时 4,000 辆车，车流稳定。修一条零秒捷径，通勤会更快吗？',12,'0:55','开通前 65.0 分钟，免费开通后 80.0 分钟。最优收费为每车 45.0 元。各路段的 n 是每小时通过该段的总车流量，汇合时各路线流量相加。开通前两路均分车流。开通后每条蓝路最多用 40 分钟，比黄路的 45 分钟短，所以免费时人人都走两段蓝路。设两条蓝路的流量为 x、y，对应黄路的流量为 4000−x、4000−y。每小时出发车辆的总用时（车·分钟）为 (x²+y²)/100 + 45(8000−x−y)，配方得 x=y=2250 最优，捷径流量为 500。两条老路各用 67.5 分钟，捷径路线用 45 分钟，差额 22.5 分钟折合 45 元，正好让三条路线的出行成本相同。此时平均通勤时间为 64.7 分钟。'],
['penney','硬币暗战','甲选正正正，乙选反正反。轮到你了，能让自己的胜率超过他们两人之和吗？',12,'1:00',`最佳选择是 TTH（反反正），胜率为 1/2，恰好等于另外两人的胜率之和，无法超过。甲和乙各为 1/4。
  
只需记住仍有用的末尾。设已出现某串、尚未决出胜负时，你最终获胜的概率为 p(该串)。一旦出现 TT，接下来第一个 H 就让你获胜，所以 p(TT)=1。
  
从 T 出发，下一次若为 T 你就锁定胜局。若为 H，则到 TH，再来 T 就是乙赢，再来 H 就到 HH。从 HH 开始，下一次 H 使甲胜，T 则回到状态 T。因此
p(HH)=p(T)/2，p(TH)=p(HH)/2，
p(T)=[1+p(TH)]/2，解得 p(T)=4/7。
  
从 H 出发，接下来是 HH 或 HT，后者只需保留末尾 T。因此 p(H)=3/7。第一枚硬币正反等可能，你的胜率为 (3/7+4/7)/2=1/2。
  
其余选择也可照此计算。对每个候选排列，保留当前结果中能匹配任一目标开头的最长后缀。每个状态的胜率等于后续 H、T 两种状态胜率的平均数。你先匹配记 1，对手先匹配记 0。
  
六种选择的胜率
HHT　5/16　　 HTH　2/7
HTT　2/7　　  THH　7/16
TTH　1/2　　  TTT　7/26`]
,['pit','撤店前三天','去核机还在运转。今天早上，你会签下换机单吗？',12,'1:14','']
]
const $=s=>document.querySelector(s),modal=$('dialog'),video=$('video'),board=$('#board'),start=$('#start')
let current,remaining,until=0
function clock(){
 if(until){remaining=Math.max(0,until-Date.now());if(!remaining)until=0}
 const s=Math.ceil(remaining/1000)
 $('#clock').textContent=[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')
 start.textContent=until?'暂停':!remaining?'重新计时':remaining===current[3]*60000?'开始计时':'继续'
}
function reset(){until=0;remaining=current[3]*60000;clock()}
setInterval(()=>{if(until)clock()},200)
start.onclick=()=>{if(until){clock();until=0}else{if(!remaining)reset();until=Date.now()+remaining}clock()}
$('#reset').onclick=reset
function showBoard(b){if(b)video.pause();video.hidden=b;board.hidden=!b;board.classList.remove('zoom');$('#swap').textContent=b?'返回视频':'查看条件'}
board.onclick=()=>board.classList.toggle('zoom')
$('#swap').onclick=()=>showBoard(board.hidden)
video.onended=()=>showBoard(true)
function play(q){
 const panel=$('#pick');panel.hidden=q[0]!=='penney'
 const choices=panel.querySelector('div');choices.replaceChildren()
 if(!panel.hidden)for(const s of ['HHT','HTH','HTT','THH','TTH','TTT']){
  const b=document.createElement('button')
  b.innerHTML=s+'<small>'+s.replaceAll('H','正').replaceAll('T','反')+'</small>'
  b.setAttribute('aria-pressed','false')
  b.onclick=()=>{clearMark();note.textContent='';choices.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');for(const v of choices.children)v.setAttribute('aria-pressed',String(v===b))}
  choices.append(b)
 }
 current=q;reset();showBoard(false);prepare(q[0])
 $('#title').textContent=q[1]
 board.src=q[0]+'.jpg?v=story2';video.poster=q[0]+'-cover.jpg';video.src=q[0]+'.mp4?v=story2'
 modal.showModal();modal.scrollTop=0;video.play().catch(()=>{})
}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{video.pause();until=0;video.removeAttribute('src');video.load()}
quizzes.forEach(([id,title,desc,min,duration],i)=>{
 const btn=document.createElement('button');btn.className='card '+id
 btn.innerHTML='<span class="cover"><img alt="" src="'+id+'-cover.jpg"><span class="play"></span><b>'+duration+'</b></span><span class="info"><span class="meta"><span>'+(['物理','物理','物理','物理','逻辑','经济学','概率','经济学'][i])+'</span><span>限时 '+min+' 分钟</span></span><strong>'+title+'</strong><span class="desc">'+desc+'</span></span>'
 btn.onclick=()=>play(quizzes[i]);if(id==='penney'||id==='pit') $('.grid').prepend(btn);else if(i>=3) $('.grid').insertBefore(btn,$('.grid').children[i-3]||null);else $('.grid').append(btn)
})
$('#random').onclick=()=>{const pool=quizzes.filter(q=>q!==current);play(pool[Math.floor(Math.random()*pool.length)]||quizzes[0])}

const specs={
pit:[['今早的决定','换新',['换新','继续用']],['三天最低期望总成本 · 元',146.25,2],['今早的临界报价 · 元',121.25,2]],
sunset:[['两次日落间隔 · 秒',591,0]],
orbit:[['沿旋转方向','前方',['前方','后方']],['最短弧长 · 米',57,1]],
core:[['红车用时 · 秒',2512,0],['蓝车用时 · 秒',2512,0],['红车峰值 · 米/秒',8000,0],['蓝车峰值 · 米/秒',4000,0]],
boom:[['首次抵达 · 秒',2.12,2],['发声时水平距离 · 米',1600,0]],
luna:[['四位密码','7042','四位数字']],
bypass:[['开通前 · 分钟',65,1],['免费开通后 · 分钟',80,1],['最优收费 · 元/车',45,1]],
penney:[['最高胜率','1/2','最简分数'],['能超过甲乙胜率之和吗？','不能',['能','不能']]]}
const out=$('output'),sol=$('#solution'),guard=$('#guard')
const grade=$('#grade'),note=$('#pick em')
function clearMark(){out.textContent='';out.className=''}
$('#entry').oninput=e=>{
 clearMark()
 e.target.removeAttribute('aria-invalid')
 e.target.nextElementSibling.textContent=''
}
function prepare(id){

 clearMark();sol.replaceChildren();sol.hidden=true;$('#reveal').textContent='查看答案与解析'
 note.textContent='';note.className='';grade.disabled=false;grade.textContent='提交判定'
 $('#fields').innerHTML=specs[id].map(([name,key,k])=>'<label>'+name+(Array.isArray(k)?'<select><option value="">请选择</option>'+k.map(s=>'<option>'+s+'</option>').join('')+'</select>':'<input autocomplete="off" inputmode="'+(key==='1/2'?'text':k===0||key==='7042'?'numeric':'decimal')+'" placeholder="'+(typeof k==='string'?k:k?'保留 '+k+' 位小数':'整数')+'">')+ '<small></small></label>').join('')
}
$('#entry').onsubmit=e=>{
 e.preventDefault();clearMark()
 const id=current[0],pick=$('#pick [aria-pressed=true]')

 let pass=true,blank=false
 if(id==='penney'&&!pick?.disabled){
  if(!pick){note.textContent='请选择排列';blank=true;pass=false}
  else if(pick.textContent.startsWith('TTH')){
   $('#pick').querySelectorAll('button').forEach(b=>b.disabled=true)
   note.className='good';note.textContent='✓ 排列正确，已锁定'
  }else{pass=false;pick.setAttribute('aria-invalid','true');note.textContent='× 请重选排列'}
 }
 $('#fields').querySelectorAll('input,select').forEach((el,i)=>{
 if(el.disabled)return
 const [,key,k]=specs[id][i];let v=el.value.normalize('NFKC').trim().replace(/\s*\/\s*/g,'/')
 if(!v)blank=true
 if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)&&typeof key==='number')v=v.replaceAll(',','')
 let ok=typeof key==='number'?/^\d+(\.\d+)?$/.test(v)&&Number(v)===key:v===key
 el.nextElementSibling.textContent=ok?'✓ 正确，已锁定':v?'× 请修改':'待填写'
 if(ok){el.removeAttribute('aria-invalid');el.disabled=true}
 else{pass=false;if(v)el.setAttribute('aria-invalid','true')}
 })
 grade.disabled=pass;grade.textContent=pass?'已完成':'重新判定'
 if(pass){if(until){clock();until=0;clock()}out.className='ok'}
 out.textContent=blank?'请填完全部答案':pass?'○ 正解！全对了':'× 未全对，再试一次'
}
$('#reveal').onclick=()=>{if(!sol.hidden){sol.hidden=true;sol.replaceChildren();$('#reveal').textContent='查看答案与解析';return}guard.returnValue='no';guard.showModal()}
guard.onclose=()=>{if(guard.returnValue!=='yes'||!modal.open)return
 video.pause();if(until){clock();until=0;clock()}
 sol.innerHTML=explain(current[0]);sol.hidden=false;$('#reveal').textContent='收起解析';sol.scrollIntoView({block:'start'})}
function explain(id){
const line=(d,c='#77659f')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="2.6" fill="none"/>',
label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" fill="#302847" text-anchor="middle">'+s+'</text>',
dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#167f77"/>',
green='#168177',red='#bd5434'
const [answer,caption,fig,...steps]=({
sunset:['591 秒','视线在地平线处与地球相切，角度放大示意',
line('M30 145 A120 120 0 0 1 270 145 M150 145V25 H285 L150 145 M161 25V36H150')+line('M240 65L285 25',red)+label(136,156,'地心')+label(124,87,'R')+label(148,18,'切点')+label(288,18,'观察者')+label(285,57,'vt')+label(165,109,'ωt')+label(254,116,'示意图'),
['为什么还会再落一次？','刚升高时，你能看到更远的地平线。与此同时，地球自转让太阳继续下沉。第二次日落恰好发生在视线再次擦过地球表面时。图中长斜边是地心到你的距离，长 R + vt，邻边是半径 R。','(R + vt) cos(ωt) = R'],
['按题设展开余弦','统一用米和秒。R = 6,400,000，v = 10，ω = 2 × 3.14 ÷ 86400。将余弦换成 1 − (ωt)²/2，先展开，再把 t 提出来。','t [v − (R + vt) ω²t / 2] = 0'],
['为什么可以约掉 t？','零解正是电梯启动时的第一次日落。现在只求 t > 0，所以可除以 t，剩下二次方程。保留 vt 项也能直接算。','vt² + Rt − 2v/ω² = 0\nt = [√(R² + 8v²/ω²) − R] / (2v)\n≈ 590.96 秒 → 591 秒']],
orbit:['前方 · 57.0 米','俯视空间站，逆时针旋转。绿色为相对标线的弧长。',
'<circle cx="145" cy="86" r="70" fill="none" stroke="#aaa0c6" stroke-width="2"/>'+line('M215 86L145 16',red)+line('M145 86H215 M145 86L182.82 27.1')+line('M182.82 27.1A70 70 0 0 0 145 16',green)+dot(183,27)+label(114,18,'落点')+label(248,91,'起跳点')+label(229,29,'标线')+label(130,110,'圆心')+label(255,129,'红线为飞行轨迹'),
['起跳时有两个速度分量','从地面惯性系看，宇航员保留向上的切向速度 10 米/秒，还获得向圆心的速度 10 米/秒。离地后无外力，走的是一条直线。','x = 100 − 10t，y = 10t'],
['何时碰回内壁？','把位置代入圆的方程。排除起跳时刻，得到 t = 10 秒，此时坐标为 (0, 100)，相对起跳点转过四分之一圈。','(100 − 10t)² + (10t)² = 100²\n200t(t − 10) = 0'],
['标线也在动','角速度是线速度除以半径，即 0.1 弧度/秒。10 秒内标线转过 1 弧度。落点转角更大，因此落在前方。','弧长 = 100 × (3.14/2 − 1) = 57.0 米']],
core:['两车均用 2,512 秒 · 红车 8,000 米/秒 · 蓝车 4,000 米/秒','两条隧道的中点不同，沿轨道的回复规律相同。',
'<circle cx="109" cy="85" r="73" fill="none" stroke="#9c94b7" stroke-width="2"/>'+line('M36 85H182',red)+line('M72.5 21.78H145.5','#2871ba')+line('M109 85V22L145.5 22Z')+dot(109,22)+dot(109,85)+label(252,27,'蓝 · 6,400 km')+label(252,90,'红 · 12,800 km')+label(109,108,'地心'),
['为什么短隧道加速度也小？','设车到地心距离为 r，到隧道中点的有向距离为 x。引力加速度大小为 gr/R，沿轨道的投影比例为 |x|/r，方向总是指向隧道中点。','a = −(g/R)x，ω = √(g/R) = 1/800 秒⁻¹'],
['从一端到另一端','两车都从最远端静止出发。到中点是四分之一周期，到另一端是半个周期。振幅不同，周期却一样。','用时 = π/ω = 3.14 × 800 = 2,512 秒'],
['用动能定理求峰值','从端点到中点，加速度随位移线性降到零。对位移求面积得到单位质量所做的功。这里能用三角形的是加速度–位移图，加速度–时间图则是曲线。A 取隧道全长的一半。','v²/2 = A × (gA/R) / 2\nv = A/800\n红车 6,400,000 ÷ 800 = 8,000 米/秒\n蓝车 3,200,000 ÷ 800 = 4,000 米/秒']],
boom:['2.12 秒 · 飞到正上方之前 1,600 米','从发声到听见，战机飞过 2,500 米，声音传播 2,000 米。',
line('M34 36H284 M194 36V156')+line('M34 36L194 156',green)+dot(34,36)+dot(194,36)+dot(284,36)+label(34,23,'发声')+label(194,23,'正上方')+label(284,23,'听见时')+label(113,55,'1,600 m')+label(243,55,'900 m')+label(231,104,'1,200 m')+label(79,112,'2,000 m')+label(232,157,'观察者'),
['早发出的声音有优势吗？','以飞过头顶为零时刻。提前 100 秒发声时，战机还离你水平 42,500 米，光走水平距离就要 125 秒。所以这声至少迟到 25 秒。越早发出，路程也越长。'],
['比较所有发声位置','设发声点在正上方之前 x 米，飞过后则 x 为负。抵达时刻等于发声时刻加上传播耗时。','t(x) = −x/425 + √(x² + 1200²)/340'],
['不用求导找最早时刻','因为 0.8² + 0.6² = 1，斜边长度至少等于它在这个单位方向上的投影。等号要求两者同向，即 x : 1200 = 4 : 3。','√(x² + 1200²) ≥ 0.8x + 720\nt ≥ 720/340 ≈ 2.12 秒'],
['代回检查','取 x = 1,600 米，声音走了 2,000 米。到你听见时，战机已经飞过头顶 900 米。正上方发出的声音要到 3.53 秒才抵达。','2,000/340 − 1,600/425 ≈ 2.12 秒']],
luna:['7042','每行只填已经锁定的位置，短横线表示仍待确定。',
['6048','4162','8924','2907'].map((s,i)=>label(49,31+i*36,s)+label(99,31+i*36,'→')+[...['–04–','–042','–042','7042'][i]].map((n,j)=>label(139+j*32,31+i*36,n)).join('')+label(284,31+i*36,['锁两位','锁末位','排除 9','补首位'][i])).join(''),
['先用零命中消元','H 表示数字和位置都对，B 表示数字对但位置错。5618 的两项均为零，所以 5、6、1、8 全部排除。6048 还要有两个 H，只剩第二位 0、第三位 4。'],
['把 H 和 B 分开算','4162 中的 4 已在第三位，在这行只贡献一个 B。1 和 6 已排除，因此唯一的 H 必须由第四位的 2 提供。'],
['为什么首位只能是 7？','8924 中 2 和 4 已贡献两个 B，8 和 9 都不能再出现。2907 需要三个 B，排除 9 后只剩 2、0、7，故 7 补在第一位。','回代五行 (H, B)\n5618 → (0,0)　4162 → (1,1)\n8924 → (0,2)　2907 → (0,3)\n6048 → (2,0)']],
bypass:['开通前 65.0 分钟 · 免费后 80.0 分钟 · 最优收费 45.0 元/车','总用时最小时，各段每小时车流量。A 到 B 的 500 辆汇入下路。',
line('M25 83L164 28 M164 138L303 83','#2775a3')+line('M25 83L164 138 M164 28L303 83','#c5872e')+line('M164 39V123 M158 115L164 123L170 115',red)+label(14,88,'S')+label(313,88,'T')+label(164,22,'A')+label(164,155,'B')+label(195,86,'500')+label(82,39,'2,250')+label(245,39,'1,750')+label(82,136,'1,750')+label(245,136,'2,250'),
['先弄清谁在 B 汇合','这里是稳定车流。假设每小时各有 2,000 辆走 S→A→B 和 S→B。前者 20 分钟到 B，会遇到提前 25 分钟出发的后者。因此 B→T 每小时通过 4,000 辆。这个例子只说明如何加总流量。'],
['司机各自选最快的路','开通前两条路线对称。若车流不等，较慢路线就有人愿意换路，所以各走 2,000 辆。免费开通后，每条蓝路最多耗时 40 分钟，总比黄路的 45 分钟短。走捷径可用蓝路替代任一黄路。','开通前  20 + 45 = 65 分钟\n免费后  40 + 40 = 80 分钟'],
['为什么要乘以车流量？','市政府要把每小时出发的 4,000 辆车的全程时间加起来。比如 2,000 辆车各开 20 分钟，就贡献 40,000 车·分钟。车辆总数固定，最小化总和与最小化平均值等价。设两条蓝路 S→A、B→T 的小时流量为 x、y。两条黄路分别承载 4000−x、4000−y。每段用时乘通过车辆数，再求和。费用只影响选路，不计入在途时间。','总车分钟 = (x² + y²)/100 + 45(8000 − x − y)\n= [(x − 2250)² + (y − 2250)²]/100 + 258750'],
['怎样让司机自愿这样走？','两平方项同时为零时，捷径流量为 2250 + 2250 − 4000 = 500，两条老路各有 1750 辆。三条路都有人走，含通行费的出行成本必须相等。','老路  22.5 + 45 = 67.5 分钟\n捷径  22.5 + 22.5 = 45 分钟\n收费  (67.5 − 45) × 2 = 45 元\n平均用时  258750 ÷ 4000 ≈ 64.7 分钟']],
pit:['今早换新 · 146.25 元 · 临界报价 121.25 元','三天都从早晨开始决策。每格是从当下到撤店的最低期望成本，单位为元。',
['剩余天数','绿','黄','红'].map((s,i)=>label(45+i*78,25,s)).join('')+
[['1 天','0','40','110'],['2 天','10','115','120'],['3 天','36.25','146.25','146.25']].map((r,i)=>r.map((s,k)=>label(45+k*78,62+39*i,s)).join('')).join(''),
['第一步为什么从最后一天开始？','到最后一天早晨，你知道机器的状态，也无需再为明天打算。绿机免费用，黄机花 40 元继续用，红机运行要 140 元，换新只需 110 元。把这三个最小值写在第一行。','剩 1 天：绿 0，黄 40，红 110'],
['只剩两天，黄机换不换？','换新后当天运行免费，明早有四分之一的概率变黄，所以今天换的两天总成本是 120 元。沿用黄机则明早有一半概率变红。届时你仍可换机，所以红色对应 110 元。','换新：110 + ¾ × 0 + ¼ × 40 = 120\n继续：40 + ½ × 40 + ½ × 110 = 115'],
['补齐第二行','绿机无需换新，成本就是明天可能出现的 40 元乘以四分之一。红机若不换，今天就要 140 元，已超过换新后的两天总成本。因此绿、黄、红分别填 10、115、120。'],
['回到今天：多一天为什么会翻盘？','换新的机器也会磨损。今天换新，明早可能是绿或黄。继续使用，明早则可能是黄或红。直接使用第二行，因为它已经包含了明早能根据情况重新决策的价值。','换新：110 + ¾ × 10 + ¼ × 115 = 146.25\n继续：40 + ½ × 115 + ½ × 120 = 157.50'],
['只改变今早的报价','假设今天报价为 P，明后天仍是 110 元。继续使用的成本不变。让两项期望成本相等，即得到店长最多愿意付的价格。若以后每天都改价，第二行也必须重新计算。','P + 36.25 = 157.50\nP = 121.25 元'],
['从公交车发动机到喜茶去核机','1987 年，John Rust 在 Econometrica 发表了关于 Harold Zurcher 更换 GMC 公交车发动机决策的研究。研究者能观察到里程与更换记录，能否由此反推决策者所面对的成本？本题把方向倒过来，给定成本求最优决策。三天期限、颜色与价格均为教学设定。'],
['把这张表写成 Bellman 方程','用 Vₙ(s) 表示状态为 s、还剩 n 天时的最小期望成本。每次先看见状态再选择，未来成本按实际运行的机器状态取期望。这也是为什么不能先把明早的状态平均，再决定换不换。','V₀(s) = 0\nVₙ(s) = min { c(s) + E[Vₙ₋₁ | 沿用 s]，\n110 + E[Vₙ₋₁ | 新绿机] }']],
penney:['反反正 TTH · 1/2 · 不能超过','同一组对手下，六种排列的获胜概率。各条长度按概率绘制。',
['HHT','HTH','HTT','THH','TTH','TTT'].map((s,i)=>label(30,23+24*i,s)+line('M58 '+(18+i*24)+'h'+400*[5/16,2/7,2/7,7/16,1/2,7/26][i],i===4?green:'#77659f')+label(290,23+24*i,['5/16','2/7','2/7','7/16','1/2','7/26'][i])).join(''),
['只记下一轮还有用的末尾','甲等 HHH，乙等 THT。先试 TTH。若末尾是 TT，再多几个 T 也无妨，下一枚 H 就让你赢。若末尾是 HT，只需记住 T，因为 HT 不是这三个目标中任何一个的开头。'],
['从离终点最近的状态倒推','记 p(s) 为尚无赢家、有效末尾是 s 时你的最终胜率。每抛一次，H、T 各占一半。HH 再来 H 是甲赢，TH 再来 T 是乙赢。这两条分支给你的胜率都是零。','p(TT) = 1\np(HH) = p(T)/2\np(TH) = p(HH)/2\np(T) = [1 + p(TH)]/2'],
['回到第一枚硬币','代入得到 p(T) = 1/2 + p(T)/8，所以 p(T) = 4/7。第一枚为 H 时，下一步是 HH 或 HT。','p(H) = [2/7 + 4/7]/2 = 3/7\n初始胜率 = [3/7 + 4/7]/2 = 1/2'],
['如何验证这是最优选择？','对每种候选，保留能匹配任一目标开头的最长末尾。自己先命中记 1，对手先命中记 0，其他状态取两个后续状态的平均。下列每行最后两列再取平均，就得到图中胜率。最高为一半，恰与另外两人的胜率之和相等。','排列　　 p(H)　　 p(T)\nHHT　　 3/8　　 1/4\nHTH　　 3/7　　 1/7\nHTT　　 3/7　　 1/7\nTHH　　 3/8　　 1/2\nTTH　　 3/7　　 4/7\nTTT　　 3/13　　4/13']]
})[id]
return '<h3>'+answer+'</h3><svg viewBox="0 0 328 170" role="img" aria-label="'+caption+'">'+fig+'</svg><p>'+caption+'</p>'+(id==='bypass'?historyBox:'')+steps.map(([title,body,math],i)=>'<h4>0'+(i+1)+'　'+title+'</h4><p>'+body+'</p>'+(math?'<code>'+math+'</code>':'')).join('') + (id==='bypass'?costBox:id==='pit'?teaBox:'')
}
const historyBox=`<aside><h4>布雷斯悖论 · 一条没人愿意放弃的路</h4>
<p>1968 年，德国数学家 Dietrich Braess 在一篇交通规划论文里问了一个问题。假如每位司机都知道哪条路最快，给他们多一个选择，结果能有多糟？</p>
<p>原论文的算例里，总流量为 6，两条老路各分到 3，走哪条都要 83 个时间单位。此时一位司机看看新路，算出来只要 70。你会换吗？</p>
<p>人人都看到了这 13 个单位的便宜。可捷径与老路共用路段，改道的人越多，原先的时间表就越不准。等到谁也无法靠单独换路省时间时，三条路线竟然都要 92。明明还能恢复原来的分流，却没人愿意率先放弃捷径。</p>
<p>原文还考察了总流量为 2 和 20 的情形，个人选择与规划结果在这两种情况下能一致。可见负面效果取决于需求和路网。本题另设了 4,000 辆车和零秒连接线，再加入收费决策。</p>
<a href="https://homepage.rub.de/Dietrich.Braess/Paradox-BNW.pdf" target="_blank" rel="noopener">读原论文英译版 · Transportation Science，2005，§3–4 ↗</a></aside>`
const costBox=`<h4>05　平均省了时间，谁却更慢了？</h4>
<table><thead><tr><th>路网状态</th><th>合计（车·分钟）</th><th>平均（分钟）</th></tr></thead><tbody>
<tr><td>开通前</td><td>260,000</td><td>65</td></tr><tr><td>免费通行</td><td>320,000</td><td>80</td></tr><tr><td>最优收费</td><td>258,750</td><td>64.6875</td></tr></tbody></table>
<p>与没修路时相比，走捷径的 500 辆各省 20 分钟，合计省 10,000 车·分钟。走老路的 3,500 辆各多花 2.5 分钟，合计多花 8,750 车·分钟。两者相抵净省 1,250 车·分钟，摊到每辆车只有 18.75 秒。</p>
<code>(500 × 45 + 3,500 × 67.5) ÷ 4,000<br>= 64.6875 ≈ 64.7 分钟</code>
<h4>06　和公地悲剧有什么关系？</h4>
<p>共享的是两段蓝路的通行能力。最初别人还没改道时，独自抄近路只要 20 + 20 = 40 分钟。等人人都走捷径，你走要 80 分钟，单独退回老路却要 40 + 45 = 85 分钟。大家都想回到 65 分钟，但一个人做不到。</p>
<p>这就是拥堵外部性。司机会算自己的耗时，却没有把自己给其他车造成的延误算进去。布雷斯悖论还多了一步：新增连接改变了大家的选路，让原本较快的均衡消失了。</p>
<h4>07　为什么恰好收 45 元？</h4>
<p>在最优分流处，把每小时一辆车的流量从老路改到捷径，会多用一段蓝路，少用一段不拥堵的黄路。蓝路每车约多花 0.01 分钟，乘上 2,250 辆，边际外部延误约为 22.5 车·分钟。按每分钟 2 元折算，就是 45 元。</p>
<p>收费后，老路的时间成本是 135 元，捷径是 90 元加 45 元。都高于修路前的 130 元。平均在途时间下降，并不保证每位司机都受益。若要评价福利，还得说明通行费收入归谁、如何使用，以及建设和管理成本。</p>`
let shade=false
function outside(e){
 const r=modal.getBoundingClientRect()
 return e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)
}
modal.addEventListener('pointerdown',e=>{shade=outside(e)})
modal.addEventListener('click',e=>{
 if(shade&&outside(e)&&!guard.open)modal.close()
 shade=false
})

const teaBox='<aside><h4>延伸讨论 · 从决策到识别</h4><p>两家门店的设备磨损相同，甲店换得更早。仅凭更换记录，能断言甲店买新机器更便宜吗？如果你还能拿到停机时长和高峰订单数据，怎样区分换机价格与停机损失的影响？</p><a href="https://doi.org/10.2307/1911259" target="_blank" rel="noopener">John Rust (1987) · Optimal Replacement of GMC Bus Engines ↗</a></aside>'
