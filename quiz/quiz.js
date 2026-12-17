const quizzes=[
['sunset','再见落日','太阳刚沉入海面，你乘电梯追上了它。离第二次日落还有多久？',5,'0:51','591 秒。设上升速度为 v，地球自转角速度 ω = 2π/86400。第二次日落时，视线恰好与地球相切，故 (R + vt) cos(ωt) = R。按题设代入余弦近似式，去掉 t = 0 这个初始解，得到 vt² + Rt − 2v/ω² = 0。取正根约 590.96 秒。'],
['orbit','宇宙跳远','在旋转的空间站里原地起跳，落地时，你会在起跳线的哪一侧？',10,'0:59','前方 57.0 米。在惯性系中，以圆心为原点，宇航员的位置为 (100 − 10t, 10t)。再次回到圆周时 t = 10 秒，他从起点沿旋转方向跨过了四分之一圈。标线转过 1 弧度，两者沿内壁相距 100 × (π/2 − 1) 米。'],
['core','地心竞速','两列车靠重力穿过地球。红车的路程是蓝车的两倍，谁先到站？',10,'0:53','同时到达，均用时 2512 秒。红车最高速度为 8000 米/秒，蓝车为 4000 米/秒。以各隧道中点为原点，将引力投影到轨道上，得到 a = −(g/R)x。两车的角频率均为 1/800 弧度每秒，穿越用时都是半个周期。最高速度等于角频率乘以各自隧道长度的一半。']
,
['boom','迟到的巨响','战机飞过头顶，天空却一片寂静。第一声巨响来自航线上的哪一点？',8,'0:54','2.12 秒，正上方之前 1,600 米。设发声点在正上方之前 x 米，声波到达时刻为 t = √(x² + 1200²)/340 − x/425。把第一项拆成直角三角形两边的投影，利用 √(x² + 1200²) ≥ 0.8x + 0.6 × 1200，得到 t ≥ 720/340。等号成立时 x : 1200 = 4 : 3。此时声音走了 2,000 米，飞机在发声后又飞了 2,500 米。'],
['luna','月面最后一试','月球基地即将断电。五条旧记录，最后一次输入机会，你能启动备用电源吗？',8,'0:50','7042。5618 排除 5、6、1、8。于是 6048 的两个 H 只能是第二位的 0 和第三位的 4。4162 中的 4 位置不对，所以另一个数字 2 必须在第四位。8924 中 2 和 4 已经占满两个 B，排除 9。最后看 2907，除了 2 和 0，还需要一个 7，只能放在第一位。'],
['bypass','零秒捷径','一条不花时间的捷径，值多少钱？先当通勤者选路，再替市政府定价。',12,'0:55','开通前 65.0 分钟，免费开通后 80.0 分钟。最优收费为每车 45.0 元。开通前两路均分车流。开通后每条蓝路最多用 40 分钟，比黄路的 45 分钟短，所以免费时人人都走两段蓝路。设两条蓝路的流量为 x、y，对应黄路的流量为 4000−x、4000−y。总车分钟为 (x²+y²)/100 + 45(8000−x−y)，配方得 x=y=2250 最优，捷径流量为 500。两条老路各用 67.5 分钟，捷径路线用 45 分钟，差额 22.5 分钟折合 45 元，正好让三条路线的出行成本相同。此时平均通勤时间为 64.7 分钟。']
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
 current=q;reset();showBoard(false);$('details').open=false
 $('#title').textContent=q[1];$('#solution').textContent=q[5]
 board.src=q[0]+'.jpg?v=duo';video.poster=q[0]+'-cover.jpg';video.src=q[0]+'.mp4?v=duo'
 modal.showModal();modal.scrollTop=0;video.play().catch(()=>{})
}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{video.pause();until=0;video.removeAttribute('src');video.load()}
quizzes.forEach(([id,title,desc,min,duration],i)=>{
 const btn=document.createElement('button');btn.className='card '+id
 btn.innerHTML='<span class="cover"><img alt="" src="'+id+'-cover.jpg"><span class="play"></span><b>'+duration+'</b></span><span class="info"><span class="meta"><span>'+(['物理','物理','物理','物理','逻辑','经济学'][i])+'</span><span>限时 '+min+' 分钟</span></span><strong>'+title+'</strong><span class="desc">'+desc+'</span></span>'
 btn.onclick=()=>play(quizzes[i]);if(i>=3) $('.grid').insertBefore(btn,$('.grid').children[i-3]||null);else $('.grid').append(btn)
})
$('#random').onclick=()=>{const pool=quizzes.filter(q=>q!==current);play(pool[Math.floor(Math.random()*pool.length)]||quizzes[0])}
