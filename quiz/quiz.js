const quizzes=[
['sunset','Sunset Twice','太阳刚沉入海面，你乘电梯追上了它。离第二次日落还有多久？',5,'0:51','591 秒。设上升速度为 v，地球自转角速度 ω = 2π/86400。第二次日落时，视线恰好与地球相切，故 (R + vt) cos(ωt) = R。按题设代入余弦近似式，去掉 t = 0 这个初始解，得到 vt² + Rt − 2v/ω² = 0。取正根约 590.96 秒。'],
['orbit','A Leap in Orbit','在旋转的空间站里原地起跳，落地时，你会在起跳线的哪一侧？',10,'0:59','前方 57.0 米。在惯性系中，以圆心为原点，宇航员的位置为 (100 − 10t, 10t)。再次回到圆周时 t = 10 秒，他从起点沿旋转方向跨过了四分之一圈。标线转过 1 弧度，两者沿内壁相距 100 × (π/2 − 1) 米。'],
['core','Race Through Earth','两列车靠重力穿过地球。红车的路程是蓝车的两倍，谁先到站？',10,'0:53','同时到达，均用时 2512 秒。红车最高速度为 8000 米/秒，蓝车为 4000 米/秒。以各隧道中点为原点，将引力投影到轨道上，得到 a = −(g/R)x。两车的角频率均为 1/800 弧度每秒，穿越用时都是半个周期。最高速度等于角频率乘以各自隧道长度的一半。']
,
['boom','The Delayed Boom','战机飞过头顶，天空却一片寂静。第一声巨响来自航线上的哪一点？',8,'0:54','2.12 秒，正上方之前 1,600 米。设发声点在正上方之前 x 米，声波到达时刻为 t = √(x² + 1200²)/340 − x/425。把第一项拆成直角三角形两边的投影，利用 √(x² + 1200²) ≥ 0.8x + 0.6 × 1200，得到 t ≥ 720/340。等号成立时 x : 1200 = 4 : 3。此时声音走了 2,000 米，飞机在发声后又飞了 2,500 米。'],
['luna','One Last Attempt','月球基地即将断电。五条旧记录，最后一次输入机会，你能启动备用电源吗？',8,'0:50','7042。5618 排除 5、6、1、8。于是 6048 的两个 H 只能是第二位的 0 和第三位的 4。4162 中的 4 位置不对，所以另一个数字 2 必须在第四位。8924 中 2 和 4 已经占满两个 B，排除 9。最后看 2907，除了 2 和 0，还需要一个 7，只能放在第一位。'],
['bypass','The Zero-Second Shortcut','每小时 4,000 辆车，车流稳定。修一条零秒捷径，通勤会更快吗？',12,'0:55','开通前 65.0 分钟，免费开通后 80.0 分钟。最优收费为每车 45.0 元。各路段的 n 是每小时通过该段的总车流量，汇合时各路线流量相加。开通前两路均分车流。开通后每条蓝路最多用 40 分钟，比黄路的 45 分钟短，所以免费时人人都走两段蓝路。设两条蓝路的流量为 x、y，对应黄路的流量为 4000−x、4000−y。每小时出发车辆的总用时（车·分钟）为 (x²+y²)/100 + 45(8000−x−y)，配方得 x=y=2250 最优，捷径流量为 500。两条老路各用 67.5 分钟，捷径路线用 45 分钟，差额 22.5 分钟折合 45 元，正好让三条路线的出行成本相同。此时平均通勤时间为 64.7 分钟。'],
['penney','A Race of Coins','甲选正正正，乙选反正反。轮到你了，能让自己的胜率超过他们两人之和吗？',12,'1:00',`最佳选择是 TTH（反反正），胜率为 1/2，恰好等于另外两人的胜率之和，无法超过。甲和乙各为 1/4。
  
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
,['pit','Three Days to Closing','去核机还在运转。今天早上，你会签下换机单吗？',12,'1:14','']
,['shaft','Eighty New Jobs','矿山投产当年，镇上多了八十个制造业岗位。矿山能领几份功？',12,'1:10','']
,['home','A Ticket Home','同样补助 60 美元，购票时减免和到站后报销，能让多少户家庭踏上归途？',12,'1:10','']
,['gridx','Where the Power Goes','白天有用不完的风，夜里却要烧煤。一天的电，该留多少到夜里送？',15,'1:10','']
,['tally','The Scrambled Ledger','译数一个没少，却没人记得哪块木牌对应哪个数。你能读懂港口的新订单吗？',10,'1:10','']
,['catchsky','Midair Intercept','返回舱已经下落了两秒。地面仅剩一张网，最慢要以多快的速度射出？',12,'1:10','']
]
// Append one entry to releases per Boston date. id.mp4, id.jpg and id-cover.jpg live beside quiz.js.
// {date:'YYYY-MM-DD',id:'dYYYYMMDD',title,subject,desc,minutes,duration:'1:00',fields:[['label',12,0]],solution:'<h3>...</h3>...'}
const releases=[
{"date": "2026-12-20", "id": "d20261220", "title": "After the Blackout", "subject": "Probability", "desc": "Midnight at sea. Twelve lighthouses go dark, and one repair bot is on duty.", "minutes": 10, "duration": "0:54", "fields": [["Probability (%, two decimal places)", 2.73, 2]], "solution": "<h3>Two races around the ring</h3><p>To light 4 and then 5 last, the bot must reach 6 before 4. Otherwise, it could not light 6 without visiting 5 or passing through 4. On the way from 1 to 6 around the long side, it lights 11 through 6. Towers 2 and 3 might still be dark.</p><h4>1. Reach 6 before 4</h4><svg viewBox=\"0 0 480 80\" style=\"width:100%\"><path d=\"M20 44H460\" stroke=\"#8097ab\"/><circle cx=\"20.0\" cy=\"44\" r=\"16\" fill=\"#147366\"/><text x=\"20.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">6</text><circle cx=\"64.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"64.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">7</text><circle cx=\"108.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"108.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">8</text><circle cx=\"152.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"152.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">9</text><circle cx=\"196.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"196.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">10</text><circle cx=\"240.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"240.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">11</text><circle cx=\"284.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"284.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">0</text><circle cx=\"328.0\" cy=\"44\" r=\"16\" fill=\"#ad5811\"/><text x=\"328.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">1</text><text x=\"328.0\" y=\"19\" text-anchor=\"middle\">Start</text><circle cx=\"372.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"372.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">2</text><circle cx=\"416.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"416.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">3</text><circle cx=\"460.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"460.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">4</text></svg><p>Green marks the target. At either interior neighbor, the bot has the same rule. So the chance of reaching green first at each interior point equals the average of the chances on either side. Consecutive probabilities differ by a constant. They rise from 0 to 1 over ten gaps. Tower 1 is three gaps from the losing end, giving 3/10.</p><h4>2. From 6, reach 4 before 5</h4><svg viewBox=\"0 0 480 80\" style=\"width:100%\"><path d=\"M20 44H460\" stroke=\"#8097ab\"/><circle cx=\"20.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"20.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">5</text><circle cx=\"60.0\" cy=\"44\" r=\"16\" fill=\"#ad5811\"/><text x=\"60.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">6</text><text x=\"60.0\" y=\"19\" text-anchor=\"middle\">Start</text><circle cx=\"100.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"100.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">7</text><circle cx=\"140.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"140.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">8</text><circle cx=\"180.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"180.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">9</text><circle cx=\"220.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"220.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">10</text><circle cx=\"260.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"260.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">11</text><circle cx=\"300.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"300.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">0</text><circle cx=\"340.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"340.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">1</text><circle cx=\"380.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"380.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">2</text><circle cx=\"420.0\" cy=\"44\" r=\"16\" fill=\"#364865\"/><text x=\"420.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">3</text><circle cx=\"460.0\" cy=\"44\" r=\"16\" fill=\"#147366\"/><text x=\"460.0\" y=\"50\" text-anchor=\"middle\" fill=\"white\">4</text></svg><p>Future steps are independent of the path to 6. Now the two ends are eleven gaps apart. Starting one gap from 5 gives a chance of 1/11. This route must pass 2 and 3, so 4 really is next to last. Only 5 remains. It will light with probability one, since twelve consecutive clockwise steps would suffice and independent blocks give repeated chances.</p><h3>3/10 × 1/11 = 3/110 ≈ 2.73%</h3><p>The first move from 0 to 1 is given. It carries no additional probability factor.</p>"},
{"date":"2026-12-21","id":"d20261221","title":"The Frost Lock","subject":"Mechanics","desc":"Twelve probes circle a frozen world. The station opens only when every ID matches its dock.","minutes":12,"duration":"0:59","fields":[["Time (whole seconds)",72,0],["Pair meetings (exact count)",420,0]],"solution":"<h3>Keep the paths, swap the labels</h3><svg viewBox=\"0 0 340 132\" width=\"100%\" role=\"img\" aria-label=\"Time runs down. Real probes bounce. Unlabeled paths cross.\"><rect width=\"340\" height=\"132\" rx=\"10\" fill=\"#161938\"/><path d=\"M30 35 L80 78 30 121 M220 35 L320 121\" stroke=\"#ffca57\" stroke-width=\"5\" fill=\"none\"/><path d=\"M130 35 L80 78 130 121 M320 35 L220 121\" stroke=\"#48efdc\" stroke-width=\"5\" fill=\"none\"/><g fill=\"white\" text-anchor=\"middle\" font-size=\"13\"><text x=\"80\" y=\"20\">Real IDs</text><text x=\"265\" y=\"20\">Unlabeled paths</text><text x=\"171\" y=\"82\">Time ↓</text></g></svg><p>Read downward. At a meeting the two outgoing speeds are precisely the incoming speeds exchanged. So imaginary probes can pass through one another while occupying the same set of positions as the real probes. Real IDs, however, never pass each other.</p><h3>When could every ID be home?</h3><p>Count clockwise distance positively in dock spacings. At all times five move clockwise and seven move the other way. The sum of signed distances after t seconds is −2t. If each probe is home, each has signed distance divisible by 12, so t must be a multiple of 6 seconds.</p><p>At 6 seconds every imaginary probe is halfway around the rail. The docks are therefore all occupied. The same holds every 6 seconds. Since real IDs keep their cyclic order, the arrangement at each such instant is a rotation.</p><p>Imagine unrolling the rail, repeating the probes every 12 spacings. Adjacent real probes stay adjacent. At a full set of occupied docks, each gap is again one spacing, so all real probes have the same signed displacement, including laps. Their average is −2t/12 = −t/6.</p><div style=\"background:#161938;color:white;padding:14px;border-radius:10px;text-align:center\">Probe 1 at 6-second intervals<br><b style=\"color:#48efdc\">1 → 12 → 11 → 10 → … → 2 → 1</b></div><p>Each interval moves every ID back one dock. Exactly 12 intervals are needed for the first return, giving <b>72 seconds</b>.</p><h3>Count crossings</h3><p>Each of the 5 × 7 opposite-direction imaginary pairs closes one lap every 12/2 = 6 seconds. None starts together, so each crosses exactly 12 times in 72 seconds. Same-direction paths stay apart, ruling out triple meetings. Each crossing represents one real meeting, even when others occur elsewhere simultaneously. The total is <b>35 × 12 = 420</b>.</p>"},
{"date":"2026-12-22","id":"d20261222","title":"Six Loose Labels","subject":"Linguistics","desc":"A gust sweeps through the harbor café. Six labels come loose just before the next customer arrives.","minutes":10,"duration":"0:45","fields":[["Drink","Cocoa",["Tea","Coffee","Cocoa"]],["Milk","Soy",["Dairy","Oat","Soy"]],["Temperature","Warm",["Hot","Iced","Warm"]]],"solution":"<h3>Count before you translate</h3><p>Ignore the order of the slips. Oat appears three times, dairy twice and soy once. Only the last word has that pattern. Both other columns split evenly, two of each word.</p><svg viewBox=\"0 0 340 165\" width=\"100%\" role=\"img\" aria-label=\"Three oat orders, two dairy orders and one soy order grouped by their middle words\"><rect width=\"340\" height=\"165\" rx=\"12\" fill=\"#191740\"/><g font-size=\"15\" fill=\"#63edcf\" text-anchor=\"middle\"><text x=\"60\" y=\"24\">nu · Oat</text><text x=\"170\" y=\"24\">da · Dairy</text><text x=\"280\" y=\"24\">fe · Soy</text><g transform=\"translate(14 36)\"><rect width=\"92\" height=\"34\" rx=\"8\" fill=\"#fff2d2\"/><text x=\"46\" y=\"22\" fill=\"#191740\">vela</text></g><g transform=\"translate(14 76)\"><rect width=\"92\" height=\"34\" rx=\"8\" fill=\"#fff2d2\"/><text x=\"46\" y=\"22\" fill=\"#191740\">vela</text></g><g transform=\"translate(14 116)\"><rect width=\"92\" height=\"34\" rx=\"8\" fill=\"#ffcf54\"/><text x=\"46\" y=\"22\" fill=\"#191740\">mira</text></g><g transform=\"translate(124 36)\"><rect width=\"92\" height=\"34\" rx=\"8\" fill=\"#fff2d2\"/><text x=\"46\" y=\"22\" fill=\"#191740\">piko</text></g><g transform=\"translate(124 76)\"><rect width=\"92\" height=\"34\" rx=\"8\" fill=\"#fff2d2\"/><text x=\"46\" y=\"22\" fill=\"#191740\">piko</text></g><g transform=\"translate(234 36)\"><rect width=\"92\" height=\"34\" rx=\"8\" fill=\"#ffcf54\"/><text x=\"46\" y=\"22\" fill=\"#191740\">mira</text></g></g></svg><h3>Use the two dairy orders</h3><p>Both are cocoa, but one is hot and one iced. Their labels share piko and differ in the first word. So piko means cocoa and the first word gives temperature. The only soy order is warm coffee, fixing sa as warm and mira as coffee. That leaves vela for tea.</p><h3>Check every label</h3><p>Tea comes iced or warm. Cocoa comes hot or iced. Their only shared temperature is iced, and their only shared first word is ki. That leaves lo for hot.</p><p>In label order the slips are 5, 3, 6, 2, 4, 1. Each is used once. Reading the new label in its own order gives <b>sa → warm, piko → cocoa, fe → soy</b>.</p>"},,
{"date": "2026-12-23", "id": "d20261223", "title": "Thin Ice", "subject": "Geometry", "desc": "A night skate at Frost Valley. Part of the south rail is under repair.", "minutes": 12, "duration": "0:47", "fields": [["First rail", "South", ["North", "South"]], ["Total distance (m, one decimal place, ±0.5 m)", 146.9, 1, 0.5]], "solution": "<h3>South first · 146.9 m</h3>\n<p>A tap can be a corner of any angle. To find the best angle, unfold the ice. Reflect the part of the route after a tap across that rail. Distances stay the same, and a straight line gives a lower bound.</p>\n<h4>1. Can north first compete?</h4>\n<p>Going north first takes 45 m of vertical travel to reach the rail, 60 m to cross the rink and 35 m to finish. Unfold both turns and the vertical separation becomes 140 m. With 105 m eastward, even a straight line costs √(105² + 140²) = 175 m.</p>\n<h4>2. Where would the ideal south tap be?</h4>\n<svg viewBox=\"0 0 360 300\" width=\"100%\" role=\"img\" aria-label=\"Reflect A below the south rail and B above the north rail. The direct dashed line crosses the closed section.\"><rect width=\"360\" height=\"300\" fill=\"#111738\" rx=\"12\"/><path d=\"M10 85H350M110 205H350\" stroke=\"#78ffda\" stroke-width=\"3\"/><path d=\"M10 205H110\" stroke=\"#ff6077\" stroke-width=\"4\"/><path d=\"M50 235L260 35M50 175V235M260 135V35\" stroke=\"#afc7ea\" stroke-dasharray=\"5 4\" fill=\"none\" stroke-width=\"2\"/><path d=\"M50 235L110 205L260 35\" fill=\"none\" stroke=\"#ffda70\" stroke-width=\"3\"/><g fill=\"white\" font-size=\"13\"><text x=\"37\" y=\"170\">A</text><text x=\"32\" y=\"252\">A′</text><text x=\"266\" y=\"143\">B</text><text x=\"266\" y=\"31\">B′</text><text x=\"14\" y=\"78\">North</text><text x=\"286\" y=\"198\">South</text><text x=\"66\" y=\"193\">15.75</text><text x=\"115\" y=\"224\">30</text><text x=\"64\" y=\"282\" fill=\"#ffda70\">Gold = shortest legal route, unfolded</text></g></svg>\n<p>Reflect A across the south rail to A′ = (0, −15), and B across the north rail to B′ = (105, 85). The line between them rises 100 m. It reaches the south rail after 15% of that rise, at x = 0.15 × 105 = 15.75. That section is closed.</p>\n<h4>3. Why use the very edge?</h4>\n<p>For a south tap P, the best distance is A′P + PB′. The segment PB′ always crosses the north rail, so folding back makes this attainable. As P moves east of the ideal tap, both distances together strictly increase. Here is a geometric proof.</p>\n<p>Let C be the ideal tap and D the legal edge. For any P farther east, D lies strictly between C and P. At a fraction t of the way from C to P, the triangle inequality gives A′D ≤ (1 − t)A′C + t A′P, and likewise for B′. Adding gives a weighted average as an upper bound. Since the route via C is strictly shorter than via P, so is the route via D.</p>\n<p>Thus D = (30, 0) is the unique best legal tap. The next tap is at x = 30 + 75 × 60/85 ≈ 82.94 on the north rail. Fold back and the total is √(30² + 15²) + √(75² + 85²) = 146.89886… m, comfortably below 175 m.</p>\n"},
{"date":"2026-12-24","id":"d20261224","title":"The Missing Bid","subject":"Economics","desc":"A bidder vanishes from the winter market. What changes on the receipts?","minutes":12,"duration":"0:48","fields":[["Minimum total ($, exact)",8,0],["Maximum total ($, exact)",15,0]],"solution":"<h3>1. Reverse the VCG payment rule</h3><p>The individual bidders A, B and C win with bids of $12, $10 and $8. Their actual payments are $10, $8 and $3. The winning total bid is W = $30.</p><p>Each winner pays the loss in value that their presence imposes on the other bidders. Let W<sub>−i</sub> be the maximum total bid without bidder i, and b<sub>i</sub> their winning bid.</p><p><b>Payment = W<sub>−i</sub> − (W − b<sub>i</sub>)</b></p><p>Rearrange: W<sub>−i</sub> = payment + (W − b<sub>i</sub>).</p><p>For example, with A present, the other winners B and C contribute $18. A pays $10, so A's presence reduces the other bidders' maximum attainable value by $10. Without A, they could achieve $18 + $10 = $28.</p><table style=\"width:100%;font-size:.9em;border-collapse:collapse\"><thead><tr><th style=\"padding:6px;text-align:left\">Absent bidder</th><th style=\"padding:6px;text-align:left\">Other winners' bids</th><th style=\"padding:6px;text-align:left\">Payment</th><th style=\"padding:6px;text-align:left\">Maximum without bidder</th></tr></thead><tbody><tr><td style=\"padding:6px;border-top:1px solid #777\">A</td><td style=\"padding:6px;border-top:1px solid #777\">18</td><td style=\"padding:6px;border-top:1px solid #777\">10</td><td style=\"padding:6px;border-top:1px solid #777\">28</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">B</td><td style=\"padding:6px;border-top:1px solid #777\">20</td><td style=\"padding:6px;border-top:1px solid #777\">8</td><td style=\"padding:6px;border-top:1px solid #777\">28</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">C</td><td style=\"padding:6px;border-top:1px solid #777\">22</td><td style=\"padding:6px;border-top:1px solid #777\">3</td><td style=\"padding:6px;border-top:1px solid #777\">25</td></tr></tbody></table><h3>2. Identify the package bids</h3><p>Let x, y and z be the bids for AB, AC and BC respectively. Removing an individual bidder does not remove the item itself. Package bidders can still compete for it.</p><table style=\"width:100%;font-size:.9em;border-collapse:collapse\"><thead><tr><th style=\"padding:6px;text-align:left\">Absent bidder</th><th style=\"padding:6px;text-align:left\">Relevant allocations</th><th style=\"padding:6px;text-align:left\">Maximum</th></tr></thead><tbody><tr><td style=\"padding:6px;border-top:1px solid #777\">A</td><td style=\"padding:6px;border-top:1px solid #777\">AB + C; AC + B; B + C</td><td style=\"padding:6px;border-top:1px solid #777\">28</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">B</td><td style=\"padding:6px;border-top:1px solid #777\">AB + C; BC + A; A + C</td><td style=\"padding:6px;border-top:1px solid #777\">28</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">C</td><td style=\"padding:6px;border-top:1px solid #777\">AC + B; BC + A; A + B</td><td style=\"padding:6px;border-top:1px solid #777\">25</td></tr></tbody></table><p>Thus:</p><p>max(x + 8, y + 10, 18) = 28<br>max(x + 8, z + 12, 20) = 28<br>max(y + 10, z + 12, 22) = 25</p><p>These lists omit dominated allocations. For instance, BC alone cannot exceed BC + A in the original auction, so z ≤ 18; without A it cannot beat B + C = 18. Likewise AC alone cannot beat A + C without B, and AB alone cannot beat A + B without C.</p><p>Start with the third equation: y + 10 ≤ 25 and z + 12 ≤ 25. Hence y ≤ 15 and z ≤ 13. Since 22 is below 25, at least one of y = 15 or z = 13 must hold. Both may hold simultaneously.</p><p>In the first equation, y + 10 ≤ 25 and 18 &lt; 28. Only x + 8 can reach 28, so x = 20. The second equation is then satisfied as well.</p><p><b>Feasible bids: x = 20; 0 ≤ y ≤ 15; 0 ≤ z ≤ 13; y = 15 or z = 13 (or both).</b></p><h3>3. Remove the AB bidder</h3><p>AB originally lost, so removing it leaves A, B and C as winners, with total value $30. Their payments, however, may change.</p><table style=\"width:100%;font-size:.9em;border-collapse:collapse\"><thead><tr><th style=\"padding:6px;text-align:left\">Winner</th><th style=\"padding:6px;text-align:left\">New maximum without winner</th><th style=\"padding:6px;text-align:left\">New payment</th></tr></thead><tbody><tr><td style=\"padding:6px;border-top:1px solid #777\">A</td><td style=\"padding:6px;border-top:1px solid #777\">max(y + 10, 18)</td><td style=\"padding:6px;border-top:1px solid #777\">max(y − 8, 0)</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">B</td><td style=\"padding:6px;border-top:1px solid #777\">max(z + 12, 20)</td><td style=\"padding:6px;border-top:1px solid #777\">max(z − 8, 0)</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">C</td><td style=\"padding:6px;border-top:1px solid #777\">max(y + 10, z + 12, 22)</td><td style=\"padding:6px;border-top:1px solid #777\">25 − 22 = 3</td></tr></tbody></table><p>C's payment stays $3: AB alone was worth only $20, below the $22 available from A and B, so removing AB cannot change the maximum without C.</p><p><b>Revenue R = max(y − 8, 0) + max(z − 8, 0) + 3.</b></p><h3>4. Minimum revenue</h3><p>At least one of y = 15 and z = 13 must hold. If y = 15, A pays $7, B can pay zero, and C pays $3. The minimum in this case is $10. If z = 13, B pays $5, A can pay zero, and C pays $3. The minimum in this case is $8.</p><p>Comparing the cases gives <b>minimum revenue = $8</b>, attained at y = 8, z = 13.</p><h3>5. Maximum revenue</h3><p>Revenue is non-decreasing in both y and z. Their largest feasible values, y = 15 and z = 13, can hold together. The payments are $7, $5 and $3, giving <b>maximum revenue = $15</b>.</p><h3>6. Verify both bounds</h3><table style=\"width:100%;font-size:.9em;border-collapse:collapse\"><thead><tr><th style=\"padding:6px;text-align:left\"></th><th style=\"padding:6px;text-align:left\">Minimum</th><th style=\"padding:6px;text-align:left\">Maximum</th></tr></thead><tbody><tr><td style=\"padding:6px;border-top:1px solid #777\">Original AB bid</td><td style=\"padding:6px;border-top:1px solid #777\">20</td><td style=\"padding:6px;border-top:1px solid #777\">20</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">AC bid</td><td style=\"padding:6px;border-top:1px solid #777\">8</td><td style=\"padding:6px;border-top:1px solid #777\">15</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">BC bid</td><td style=\"padding:6px;border-top:1px solid #777\">13</td><td style=\"padding:6px;border-top:1px solid #777\">13</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">New A payment</td><td style=\"padding:6px;border-top:1px solid #777\">0</td><td style=\"padding:6px;border-top:1px solid #777\">7</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">New B payment</td><td style=\"padding:6px;border-top:1px solid #777\">5</td><td style=\"padding:6px;border-top:1px solid #777\">5</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">New C payment</td><td style=\"padding:6px;border-top:1px solid #777\">3</td><td style=\"padding:6px;border-top:1px solid #777\">3</td></tr><tr><td style=\"padding:6px;border-top:1px solid #777\">Total revenue</td><td style=\"padding:6px;border-top:1px solid #777\">8</td><td style=\"padding:6px;border-top:1px solid #777\">15</td></tr></tbody></table><p>Both examples reproduce the original payments of $10, $8 and $3 before AB withdraws, so both bounds are attainable.</p><h3>Answer: $8 minimum · $15 maximum</h3><p><b>Economic insight:</b> An unsuccessful bidder can influence auction revenue without affecting the winning allocation. Even when individual bids cannot be fully identified, the observed payments can establish exact bounds on counterfactual revenue. This illustrates partial identification and sharp bounds.</p>"},
{"date": "2026-12-25", "id": "d20261225", "title": "The Floating Crane", "subject": "Physics", "desc": "A floating crane has to pull a crate clear of a flooded dock.", "minutes": 12, "duration": "0:58", "fields": [["Water rise (cm, exact)", 4, 0], ["Cable reeled in (cm, exact)", 89, 0]], "solution": "<h3>The water rises 4 cm. Reel in 89 cm.</h3>\n<p>Measure heights from the original waterline, with upward positive. At the instant the crate clears the shelf, its position has barely changed, but the shelf has stopped supporting it. The winch and barge now carry the load.</p>\n<h4>Work out what displaces water</h4>\n<p>The resting crate occupies 200 L underwater. Once the crate hangs freely, consider the barge and crate together. The water must support the crate's entire 600 kg in addition to the barge's own weight. Fresh water has a mass of 1 kg per liter, so the crate now accounts for 600 L of combined displacement. That total stays fixed throughout the lift. As the crate emerges, the barge takes over the displacement the crate loses.</p>\n<table><thead><tr><th scope=\"col\">Stage</th><th scope=\"col\">Crate below water</th><th scope=\"col\">Extra hull displacement</th></tr></thead><tbody><tr><th scope=\"row\">On shelf</th><td>200 L</td><td>0 L</td></tr><tr><th scope=\"row\">Just clear</th><td>200 L</td><td>400 L</td></tr><tr><th scope=\"row\">In air</th><td>0 L</td><td>600 L</td></tr></tbody></table>\n<p>The final increase in combined displacement is 600 − 200 = 400 L = 0.4 m³. Over the dock's full 10 m² plan area, that raises the water by 0.4 ÷ 10 = 0.04 m. Using the full plan area already accounts for the whole displaced volume, including the barge. The water is already at this new level when the crate just clears the shelf.</p>\n<h4>Track both ends of the cable</h4>\n<p>At the start of the cable measurement, the crate bottom is 20 + 40 = 60 cm below the original waterline. At the finish, it is 4 + 15 = 19 cm above that line. The crate therefore rises 79 cm relative to the dock.</p>\n<p>During that same interval, the hull takes over 200 L = 0.2 m³ of displacement. Its vertical sides and 2 m² footprint give an extra draft of 0.2 ÷ 2 = 0.10 m. The water level stays fixed, so the winch moves down 10 cm relative to the dock.</p>\n<div style=\"display:grid;gap:6px;border:1px solid currentColor;border-radius:10px;padding:10px\"><b>Both ends move toward each other</b><span>Winch ↓ 10 cm</span><span>Crate ↑ 79 cm</span><span>Free cable shortens by 10 + 79 = <b>89 cm</b>.</span></div>\n<p>The 4 cm rise happens as the crate's weight transfers off the shelf. The cable count starts after that transfer.</p>"},
{"date": "2026-12-26", "id": "d20261226", "title": "Badge Check", "subject": "Logic", "desc": "Three fake badges have slipped into the gallery. One check remains.", "minutes": 10, "duration": "0:41", "fields": [["Already known real", 2, 0], ["Final check", "D and G", ["A and D", "B and E", "D and G"]]], "solution": "<h3>Two known real badges. Check D and G.</h3><p>Split the results into three groups. In ABC, B and C match and A differs, so the fakes are either A or BC. In DEF, D and F match and E differs, so the fakes are either E or DF. Each group needs at least one fake. That already accounts for two. If G and H were both fake, the count would be at least four, so both are real.</p><p>The first two groups must supply three fakes between them, so one group supplies one and the other supplies two.</p><table><thead><tr><th>Possible fakes</th><th>A–D</th><th>B–E</th><th>D–G</th></tr></thead><tbody><tr><td>A, D, F</td><td>Same</td><td>Same</td><td>Different</td></tr><tr><td>B, C, E</td><td>Same</td><td>Same</td><td>Same</td></tr></tbody></table><p>Both possibilities fit all five past checks. Only D–G distinguishes them.</p>"},
{"date": "2026-12-27", "id": "d20261227", "title": "The Mosaic Seam", "subject": "Mathematics", "desc": "Two rows of tiles meet edge to edge. Where do their seams line up?", "minutes": 10, "duration": "0:39", "fields": [["Row length (cm, exact)", 90, 0], ["Aligned seams (exact)", 2, 0]], "solution": "<h3>90 cm and 2 aligned seams</h3><p>The width is divisible by 6 and 10, so it comes in 30 cm blocks. A block has four top-only internal joins at 6, 12, 18 and 24 cm, and two bottom-only internal joins at 10 and 20 cm.</p><table><tr><th>Blocks</th><th>Distinct joins</th><th>Shared joins</th></tr><tr><td>1</td><td>6</td><td>0</td></tr><tr><td>2</td><td>13</td><td>1</td></tr><tr><td>3</td><td>20</td><td>2</td></tr></table><p>For n blocks, count 6n joins inside blocks plus n − 1 block boundaries. This gives 7n − 1.</p><p>Set 7n − 1 = 20 to get n = 3. The shared joins are at 30 and 60 cm.</p>"},
{"date": "2026-12-28", "id": "d20261228", "title": "The Lost Spaces", "subject": "Linguistics", "desc": "A six-letter label has lost its spaces. Is there a fox in there?", "minutes": 10, "duration": "0:37", "fields": [["Valid readings", 6, 0], ["Readings with a fox", 3, 0]], "solution": "<h3>6 valid readings. 3 include a fox.</h3><p>There is exactly one one-letter word. Since the label is six letters long and each word has at most three letters, two more words must supply five letters. So the lengths must be 1, 2 and 3 in some order. Both starting letters work for each length in this alternating string.</p><table><tr><th>Lengths</th><th>Split</th><th>Long word</th></tr><tr><td>1, 2, 3</td><td>A | BA | BAB</td><td>Seal</td></tr><tr><td>1, 3, 2</td><td>A | BAB | AB</td><td>Seal</td></tr><tr><td>2, 1, 3</td><td>AB | A | BAB</td><td>Seal</td></tr><tr><td>2, 3, 1</td><td>AB | ABA | B</td><td>Fox</td></tr><tr><td>3, 1, 2</td><td>ABA | B | AB</td><td>Fox</td></tr><tr><td>3, 2, 1</td><td>ABA | BA | B</td><td>Fox</td></tr></table><p>The three-letter word gives away the animal. It is a fox exactly when it starts in an odd-numbered position.</p>"},
{"date": "2026-12-29", "id": "d20261229", "title": "The Green Light", "subject": "Probability", "desc": "Four keys are shuffled. The tester lights up for A. What else fits?", "minutes": 10, "duration": "0:35", "fields": [["Probability (reduced fraction)", "7/15", "a/b"]], "solution": "<h3>7/15</h3><p>A must match. The remaining three keys have six arrangements. Two are three-cycles and match nothing else. Three swap a pair and leave one more key matched. One leaves every key matched. These arrangements had equal prior probabilities, but differ in how likely the tester is to report A.</p><table><tr><th>Total matches</th><th>Arrangements</th><th>Chance of reporting A</th><th>Weight</th></tr><tr><td>1</td><td>2</td><td>1</td><td>2</td></tr><tr><td>2</td><td>3</td><td>1/2</td><td>3/2</td></tr><tr><td>4</td><td>1</td><td>1/4</td><td>1/4</td></tr></table><p>Multiply each weight by 4. Seven of the total fifteen weighted outcomes have at least two matches.</p>"},
{"date": "2026-12-30", "id": "d20261230", "title": "The Empty Shuttle", "subject": "Economics", "desc": "Eight riders want a round trip. What should you charge for a pass?", "minutes": 10, "duration": "0:34", "fields": [["Price ($, exact)", 17, 0], ["Profit ($, exact)", 30, 0]], "solution": "<h3>$17 per pass. $30 profit.</h3><p>Hold the number of buyers constant and raise the price to the lowest value among them. The cost is $38 for one to four buyers and $76 for five to eight, since the shuttles run twice.</p><table><tr><th>Buyers</th><th>Price</th><th>Profit</th></tr><tr><td>1, 2, 3, 4</td><td>24, 22, 19, 17</td><td>−14, 6, 19, 30</td></tr><tr><td>5, 6, 7, 8</td><td>16, 15, 14, 13</td><td>4, 14, 22, 28</td></tr></table><p>With no sales, profit is zero. Four riders at $17 beat the full eight-rider service by $2.</p>"},
{"date": "2026-12-31", "id": "d20261231", "title": "The Last Warm Tank", "subject": "Physics", "desc": "Water travels back and forth between two tanks. Where does the heat end up?", "minutes": 10, "duration": "0:36", "fields": [["Left (°C, exact)", 46, 0], ["Right (°C, exact)", 52, 0]], "solution": "<h3>Left 46°C. Right 52°C.</h3><p>Track the volumes as well as the temperatures. The first pour sends 6 L at 22°C into 12 L at 76°C, making 18 L at 58°C. The first return joins 6 L at 58°C with 6 L at 22°C, making the left tank 40°C. The right remains at 58°C. The reversed pair starts with 6 L at 58°C joining 12 L at 40°C, giving 46°C. Return 6 L at 46°C to the remaining 6 L at 58°C. The right finishes at 52°C.</p><table><tr><th>Stage</th><th>Left</th><th>Right</th></tr><tr><td>Start</td><td>12 L · 22°C</td><td>12 L · 76°C</td></tr><tr><td>First pair</td><td>12 L · 40°C</td><td>12 L · 58°C</td></tr><tr><td>Second pair</td><td>12 L · 46°C</td><td>12 L · 52°C</td></tr></table><p>The final equal-volume average is 49°C, as it was at the start.</p>"},
{"date": "2027-01-01", "id": "d20270101", "title": "Before the Doors Open", "subject": "Scheduling", "desc": "Two setups, two cooldowns, and a deadline at the door. Which goes first?", "minutes": 10, "duration": "0:37", "fields": [["Finish time (minutes, exact)", 17, 0], ["First setup", "L", ["L", "R"]]], "solution": "<h3>17 minutes. Set up L first.</h3><p>Compare both starting choices. If L goes first, run setup L from 0 to 4 and setup R from 4 to 10. L can test from 11 to 13, and R can test from 15 to 17. R cannot finish earlier  because its setup follows the four-minute setup and it needs another five minutes of cooling and two of testing.</p><p>If R goes first, even starting L setup immediately puts its setup end at minute 10. Seven minutes of cooling and two minutes of testing put its earliest finish at 19. This bound is attainable by testing R from 11 to 13. Testing either system before setting up the other only delays the second setup.</p><table><tr><th>First setup</th><th>First test</th><th>Second test</th><th>Finish</th></tr><tr><td>L</td><td>L, 11–13</td><td>R, 15–17</td><td>17</td></tr><tr><td>R</td><td>R, 11–13</td><td>L, 17–19</td><td>19</td></tr></table>"},
{"date":"2027-01-02","id":"d20270102","title":"Ghost Signal","subject":"Physics","desc":"A sensor in deep space keeps spotting the same cargo pod. When will it go quiet?","minutes":15,"duration":"1:00","fields":[["Crossings (exact)",7,0],["Elapsed seconds (reduced fraction)","54/7","a/b"]],"solution":"<h3>7 crossings in a span of 54/7 seconds</h3><p>Take the launch point as x = 0. The sensor stays at x = 1,000 m. All velocities below are measured in its frame, with right positive.</p><h3>What recoils?</h3><p>Let u be the ship velocity and v the pod velocity. The launcher is internal, so total momentum stays at 400 kg·m/s. Dividing by 100 gives 3u + v = 4. The launch speed gives v − u = 8. Subtract to get u = −1 and v = 7 m/s.</p><p>In a one-dimensional elastic collision the relative velocity reverses. At the right end, v − u becomes −8 while 3u + v stays 4. Now u = 3 and v = −5 m/s. The next impact restores the original pair.</p><h3>Follow one round trip</h3><p>Each leg lasts 12/8 = 1.5 s. The pod travels 10.5 m right, then 7.5 m left. Every three seconds the entire pattern shifts three meters right.</p><svg viewBox=\"0 0 360 190\" role=\"img\" aria-label=\"Pod position against time. Three complete peaks cross the sensor twice each. The final rise crosses once.\" style=\"width:100%;background:#111838;border-radius:12px\"><path d=\"M24 160H345M24 160V16\" fill=\"none\" stroke=\"white\"/><path d=\"M24 68H345\" stroke=\"#ffbb58\" stroke-dasharray=\"4 3\"/><path d=\"M24 148L66 64L108 124L150 40L192 100L234 16L276 76L307.5 13\" fill=\"none\" stroke=\"#67fadc\" stroke-width=\"3\"/><g fill=\"white\" font-size=\"11\"><text x=\"30\" y=\"29\">Position (m)</text><text x=\"26\" y=\"62\">1,000</text><text x=\"23\" y=\"177\">990 s</text><text x=\"262\" y=\"177\">999 s</text><text x=\"315\" y=\"177\">Time</text></g></svg><h3>Skip straight to the sensor</h3><p>At every multiple of three seconds, the pod is back at the left end and its position in meters equals the time in seconds. Starting at 987 m, it only reaches 997.5 m. The next cycle is the first to reach the sensor.</p><table><tr><th>Start (m)</th><th>Peak (m)</th><th>End (m)</th><th>Passes</th></tr><tr><td>990</td><td>1000.5</td><td>993</td><td>2</td></tr><tr><td>993</td><td>1003.5</td><td>996</td><td>2</td></tr><tr><td>996</td><td>1006.5</td><td>999</td><td>2</td></tr><tr><td>999</td><td>1009.5</td><td>1002</td><td>1</td></tr></table><p>All later minima exceed 1,000 m. Both the first and last crossings go right at 7 m/s. The first is 10 m into its leg, the last only 1 m. Subtract their times to get (999 + 1/7) − (990 + 10/7) = 54/7 seconds.</p>"}
]
function numericMatch(value,key,tolerance=0){
 if(!tolerance)return value===key
 return Number.isFinite(value)&&value>=key-tolerance&&value<=key+tolerance
}
function boston(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date())}
const today=boston(),original=quizzes.slice(),editions=releases.filter(r=>r.date<=today)
for(const r of editions)quizzes.push([r.id,r.title,r.desc,r.minutes,r.duration,''])
const slot='quiz.show.2.'+today
const readState=()=>{try{return JSON.parse(localStorage.getItem(slot))}catch{return null}}
const scheduled=editions.find(r=>r.date===today)
const rotation=original[(Math.floor(Date.parse(today)/86400000)+1)%original.length]
const dailyQ=quizzes.find(q=>q[0]===readState()?.id)||quizzes.find(q=>q[0]===scheduled?.id)||rotation
let live=false,contest=null,ending=false

const $=s=>document.querySelector(s),modal=$('dialog'),video=$('video'),board=$('#board'),start=$('#start')
let current,remaining,until=0
function clock(){
 if(until){remaining=Math.max(0,until-Date.now());if(!remaining)until=0}
 const s=Math.ceil(remaining/1000)
 const a=$('#arena')
 a.style.setProperty('--left',remaining/(current[3]*600)+'%')
 a.dataset.phase=s<=10?'end':s<=60?'warn':'normal'
 a.classList.toggle('running',!!until)
 $('#clock').textContent=[Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')
 start.textContent=until?'Pause':!remaining?'Restart timer':remaining===current[3]*60000?'Start timer':'Resume'
}
function reset(){until=0;remaining=current[3]*60000;clock()}
setInterval(()=>{if(until)clock()},200)
start.onclick=()=>{if(until){clock();until=0}else{if(!remaining)reset();until=Date.now()+remaining}clock()}
$('#reset').onclick=reset
function showBoard(b){$('#translation').hidden=!b||current[0]!=='home';if(b)video.pause();video.hidden=b;board.hidden=!b;board.classList.remove('zoom');$('#swap').textContent=b?'Back to video':'Show problem'}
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
 current=q;reset();showBoard(false);prepare(q[0]);reviewed=false;$("#past").open=false;refresh()
 $('#title').textContent=q[1]
 const rev=q[0]==='d20261220'?'?v=english201':'?v=story2';board.src=q[0]+'.jpg'+rev;video.poster=q[0]+'-cover.jpg'+(q[0]==='d20261220'?rev:'');video.src=q[0]+'.mp4'+(q[0]==='d20261222'?'?v=voice22b':rev)
 modal.showModal();modal.scrollTop=0;if(!live)video.play().catch(()=>{})
}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{video.pause();until=0;video.removeAttribute('src');video.load()}
quizzes.forEach(([id,title,desc,min,duration],i)=>{
 const btn=document.createElement('button');btn.className='card '+id
 btn.innerHTML='<span class="cover"><img alt="" src="'+id+'-cover.jpg'+(id==='d20261220'?'?v=english201':'')+'"><span class="play"></span><b>'+duration+'</b></span><span class="info"><span class="meta"><span>'+(['Physics','Physics','Physics','Physics','Logic','Economics','Probability','Economics','Economics','Economics','Economics','Linguistics','Physics'][i]||editions.find(r=>r.id===id)?.subject)+'</span><span>'+min+' min</span></span><strong>'+title+'</strong><span class="desc">'+desc+'</span></span>'
 btn.onclick=()=>play(quizzes[i]);if(id==='penney'||i>=7) $('.grid').prepend(btn);else if(i>=3) $('.grid').insertBefore(btn,$('.grid').children[i-3]||null);else $('.grid').append(btn)
})
$('#random').onclick=()=>{const pool=quizzes.filter(q=>q!==current);play(pool[Math.floor(Math.random()*pool.length)]||quizzes[0])}

const specs={
catchsky:[['最小发射速率 · 米/秒',70.71,2],['发射后经过 · 秒',6.86,2],['相遇高度 · 米',107.76,2],['相遇点方位','西',['东','西']]],
tally:[['mi la ru',21,0],['no ti ka',29,0],['se ti mi',15,0]],
gridx:[['现方案全国排放','增加',['增加','减少']],['变化量的绝对值 · 吨',4.90,2],['排放最低时昼送 · MWh',30,2],['与基准持平时昼送 · MWh',62.69,2]],
home:[['到达后领取 · 户',50,0],['购票时减免 · 户',100,0],['方案③最多出发 · 户',80,0],['方案③最低支出 · 美元',3000,0]],
shaft:[['无矿时 A 的岗位数',275,0],['开矿使 B 减少的岗位数',30,0],['四镇净增岗位数',5,0],['能否确定转镇人数','不能',['能','不能']]],
pit:[['今早的决定','换新',['换新','继续用']],['三天最低期望总成本 · 元',146.25,2],['今早的临界报价 · 元',121.25,2]],
sunset:[['两次日落间隔 · 秒',591,0]],
orbit:[['沿旋转方向','前方',['前方','后方']],['最短弧长 · 米',57,1]],
core:[['红车用时 · 秒',2512,0],['蓝车用时 · 秒',2512,0],['红车峰值 · 米/秒',8000,0],['蓝车峰值 · 米/秒',4000,0]],
boom:[['首次抵达 · 秒',2.12,2],['发声时水平距离 · 米',1600,0]],
luna:[['四位密码','7042','四位数字']],
bypass:[['开通前 · 分钟',65,1],['免费开通后 · 分钟',80,1],['最优收费 · 元/车',45,1]],
penney:[['最高胜率','1/2','最简分数'],['能超过甲乙胜率之和吗？','不能',['能','不能']]]}
for(const r of editions)specs[r.id]=r.fields
const out=$('output'),sol=$('#solution'),guard=$('#guard')
const grade=$('#grade'),note=$('#pick em')
function clearMark(){out.textContent='';out.className=''}
$('#entry').oninput=e=>{
 clearMark()
 e.target.removeAttribute('aria-invalid')
 e.target.nextElementSibling.textContent=''
}
function prepare(id){

 clearMark();sol.replaceChildren();sol.hidden=true;$('#reveal').textContent='Show solution'
 note.textContent='';note.className='';grade.disabled=false;grade.textContent='Submit answers'
 $('#fields').innerHTML=specs[id].map(([name,key,k])=>'<label>'+name+(Array.isArray(k)?'<select><option value="">Choose</option>'+k.map(s=>'<option>'+s+'</option>').join('')+'</select>':'<input autocomplete="off" inputmode="'+(key==='1/2'?'text':k===0||key==='7042'?'numeric':'decimal')+'" placeholder="'+(typeof k==='string'?k:k?'Round to '+k+' decimal places':'Whole number')+'">')+ '<small></small></label>').join('')
}
$('#entry').onsubmit=e=>{
 e.preventDefault();if(grade.disabled)return;clearMark()
 const id=current[0],pick=$('#pick [aria-pressed=true]')

 let pass=true,blank=false
 if(id==='penney'&&!pick?.disabled){
  if(!pick){note.textContent='Choose a sequence';blank=true;pass=false}
  else if(pick.textContent.startsWith('TTH')){
   $('#pick').querySelectorAll('button').forEach(b=>b.disabled=true)
   note.className='good';note.textContent='✓ Correct sequence, locked'
  }else{pass=false;pick.setAttribute('aria-invalid','true');note.textContent='× Try another sequence'}
 }
 $('#fields').querySelectorAll('input,select').forEach((el,i)=>{
 if(el.disabled)return
 const [,key,k]=specs[id][i];let v=el.value.normalize('NFKC').trim().replace(/\s*\/\s*/g,'/')
 if(!v)blank=true
 if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)&&typeof key==='number')v=v.replaceAll(',','')
 let ok=typeof key==='number'?/^\d+(\.\d+)?$/.test(v)&&numericMatch(Number(v),key,specs[id][i][3]):v===key
 el.nextElementSibling.textContent=ok?'✓ Correct, locked':v?'× Try again':'Required'
 if(ok){el.removeAttribute('aria-invalid');el.disabled=true}
 else{pass=false;if(v)el.setAttribute('aria-invalid','true')}
 })
 grade.disabled=pass;grade.textContent=pass?'Solved':'Check again'
 if(pass){if(until){clock();until=0;clock()}out.className='ok';$('#arena').dataset.phase='done'}
 const marks=Array.from(document.querySelectorAll('#fields input,#fields select'),el=>el.disabled?'✓':el.value.trim()?'×':'—')
 if(id==='penney')marks.unshift(!pick?'—':pick.disabled?'✓':'×')
 if(!live&&marks.some(m=>m!=='—'))saveResult(pass,marks.join(' '))
 out.textContent=blank?'Complete every field':pass?'○ Perfect score!':'× Not quite. Try again.'
}
$('#reveal').onclick=()=>{if(!sol.hidden){sol.hidden=true;sol.replaceChildren();$('#reveal').textContent='Show solution';return}guard.returnValue='no';guard.showModal()}
guard.onclose=()=>{if(guard.returnValue!=='yes'||!modal.open)return;reviewed=true
 video.pause();if(until){clock();until=0;clock()}
 sol.innerHTML=explain(current[0]);sol.hidden=false;$('#reveal').textContent='Hide solution';sol.scrollIntoView({block:'start'})}
function explain(id){
 const extra=editions.find(r=>r.id===id);if(extra)return extra.solution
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
catchsky:['70.71 米/秒 · 6.86 秒 · 107.76 米 · 西','地面参考系中的轨迹。蓝线为回收网，紫线为返回舱。两者在发射台西侧相遇。',
line('M10 145H318','#a5a4bf')+line('M306 20 Q156 20 6 145')+line('M126 145 Q83.14 102.14 40.29 118.06',green)+dot(40.29,118.06)+dot(126,145)+label(40,101,'相遇')+label(126,162,'发射台')+label(271,47,'投放点')+label(57,28,'西 ←'),
['先让两只钟对齐','以网发射为零时刻，向东、向上为正。舱已向西飞了 240 米，下降 20 米。此刻它在 (480, 480)，速度为 (−120, −20)。从投放到落地共 10 秒，网只有不到 8 秒。'],
['把两条抛物线相减','设网的初速度分量为 a、b，在发射后 t 秒相遇。两者同时下落的这段时间里，重力让它们各自多下落了同样的距离。相减之后，弯曲的轨迹竟变成匀速直线相对运动。','at = 480 − 120t\nbt − 5t² = 480 − 20t − 5t²\na = 480/t − 120，b = 480/t − 20'],
['两分量永远相差 100','不论何时相遇，b − a 都是 100。让两个分量大小相等、方向相反，就能用最小的速率满足这个差。','2v² = (b − a)² + (a + b)² ≥ 100²\na = −50，b = 50 时取等号\nv = 50√2 ≈ 70.71 米/秒'],
['检查这一枪能不能打到','t = 480/70 = 48/7 秒，确实小于 8。网的竖直初速向上，回到地面需要 10 秒。两者相遇时均未触地。代入精确分数计算高度，最后才取两位小数。','高度 = 50t − 5t² ≈ 107.76 米\n水平位置 = −50t ≈ −342.86 米'],
['为什么要往反方向射？','开火时舱还在东边，但只需 4 秒就飞过发射台。想把发射速率压到最低，就得让它飞过头顶，再迎接它落下。']],
tally:['21 · 29 · 15','上排为五个词根，下排为各自的数值。两种运算乘的恰好是不同的一端。',
['ka','mi','ru','se','no'].map((a,i)=>label(40+i*62,28,a)+label(40+i*62,64,[4,2,5,1,3][i])).join('')+line('M17 82H310',green)+label(164,112,'X la Y  =  8X + Y')+label(164,145,'X ti Y  =  8Y − X'),
['从最大的数下手','即使两个数都取 5，结果也不会超过 5N + 5。要达到 43，N 至少为 8。于是加法最小为 9，乘数端若取 2 或更大，减法最小也有 2 × 8 − 5 = 11。'],
['5 和 6 必须有同一个词','它们都只能是 N × 1 减去另一个数。这两块牌的中间词相同，表示 1 的词还要出现在同一端。唯一符合的是 mi ti se 和 no ti se。所以 se 是 1，ti 是右端乘 N 后减左端。'],
['10 决定了另一种语序','减法若乘 1 至多得到 9，乘 2 又至少是 11。所以 10 是加法，且被乘的数只能是 1。含 se 的加法只有 se la mi，于是 la 乘左端，mi = 10 − N。'],
['锁定倍数','mi ti se 的值是 N − mi = 2N − 10，必为偶数。它只能是 5 和 6 中的 6，因此 N = 8，mi = 2，no = 3。再看 no la ka，24 加一个个位数只能对应 28，所以 ka = 4，剩下 ru = 5。','核验　ru la no = 43，ka ti ru = 36\nmi la ru = 2 × 8 + 5 = 21\nno ti ka = 4 × 8 − 3 = 29\nse ti mi = 2 × 8 − 1 = 15'],
['这门语言是虚构的','这里最有用的线索是词出现的位置。译数已经打乱，仍可从重复的词和它出现在哪一端推断语序。只认出数字却忽略语序，第二个数就容易算反。']],
gridx:['增加 4.90 吨 · 30.00 MWh · 62.69 MWh','横轴是白天送出量，纵轴是全国排放相对不输电的变化。折点和零点回答了两个不同的问题。',
line('M28 12V145H309 M28 80H309','#aaa')+line('M28 109L109 133L298 20',green)+dot(109,133)+dot(197,80)+label(60,18,'吨 CO₂')+label(17,84,'0')+label(109,155,'30.00')+label(191,65,'62.69')+label(274,155,'MWh')+label(259,21,'+25'),
['受端少排了多少碳？','白天送出 70，受端只拿到 63。夜里送出 30，受端拿到 24。受端少排的量，要按到电量计算。','受端少排 63 × 0.50 + 24 × 0.90 = 53.10 吨\n送端多排 (70 − 30) × 1 + 30 × 0.60 = 58.00 吨\n全国变化 58.00 − 53.10 = +4.90 吨'],
['把夜间的 1 MWh 挪到白天','夜间每送出一单位可净减排 0.12 吨。白天用余风时可减 0.45 吨，风用完后却会净增 0.55 吨。于是前 30 单位值得挪，再挪就亏了。','夜间 0.60 − 0.80 × 0.90 = −0.12\n白天 0 − 0.90 × 0.50 = −0.45\n风用完后 1 − 0.45 = +0.55'],
['两次调度目标','设白天送出 x。前一段一路下降，后一段一路上升。最低点在 x = 30，当天少排 21.90 吨。只有上升段穿过零线。','0 ≤ x ≤ 30　Δ = −12 − 0.33x\n30 ≤ x ≤ 100　Δ = 0.67x − 42\nΔ = 0 时 x = 42 ÷ 0.67 ≈ 62.69'],
['特高压的两本账','如果只看受电城市，现方案看起来相当成功。把地图拉远，才看见另一端为了送电而多发的那部分电。评估真实线路还要问，假如线路没有开通，两地各会调动哪台机组？题中系数均为教学设定。']],
home:['50 户 · 100 户 · 80 户 · 3,000 美元','四组每户刚好愿意且能够出发的最低购票减免，单位为美元。',
[['A',60],['B',45],['C',30],['D',0]].map(([g,v],i)=>label(24,31+i*36,g)+line('M45 '+(27+i*36)+'h'+v*3.5,green)+label(65+v*3.5,31+i*36,v)).join(''),
['先看售票窗口','两种普惠方案最终都只花 40 美元。四组的收益都够，但事后报销要先掏出 100 美元。只有 B 和 D 付得起。立减后最少带 40 美元就够，A 组恰好过线。','事后 40 + 10 = 50 户\n立减 30 + 40 + 20 + 10 = 100 户'],
['一笔钱同时解决两个问题','减免 s 美元后，现金和收益各自都要达到 100 − s。两道门槛取较高者即可。比如 C 缺 30 美元现金，收益又比票价低 15，减免 30 就能同时满足。','s = max(0, 100 − 现金, 100 − 收益)\nA 60　B 45　C 30　D 0'],
['先满足成本最低的家庭','每多一户都只增加一个名额。把较贵的一户换成尚未入选的较便宜一户，户数不变，支出更低。所以按 D、C、B、A 排序。','D、C、B 共 70 户，用去 0 + 600 + 1,800 = 2,400\n余下 600 可补助 10 户 A，共 80 户'],
['研究里的返乡选择','即使家庭认为返乡有益，也可能凑不出路费。观察到留下，无法单凭这一点推断其意愿。现实援助要尊重安全、自愿和有尊严的选择。最大化户数只是虚构的数学练习。']],
shaft:['275 个 · 减少 30 个 · 净增 5 个 · 不能','第三年制造业岗位。以无矿时的预计值为起点，比较开矿后的实际值。',
label(73,23,'无矿预测')+label(247,23,'实际观测')+label(63,61,'A　275')+line('M106 56H220',green)+label(162,47,'+35')+label(251,61,'310')+label(63,107,'B　185')+line('M106 102H220',red)+label(162,93,'−30')+label(251,107,'155')+label(164,148,'合计　460 → 465'),
['先看没有矿也没有铁路的 D','D 原本每年增加 10 个岗位，第三年应有 100 个，实际有 105 个。多出的 5 个就是各镇共同的变化。'],
['再看有铁路、没受矿山影响的 C','C 按原趋势应有 140 个。实际多了 15 个，扣除共同变化，还剩 10 个来自铁路。因此 A、B 在原趋势上也各加 15。','A　230 + 30 + 15 = 275\nB　160 + 10 + 15 = 185'],
['八十个岗位去了哪里？','A 的增量中，30 个来自原趋势，5 个来自共同变化，10 个来自铁路，剩下 35 个才归给矿山。B 实际只比去年少 5 个，却比没有矿山时少 30 个。','A　310 − 275 = +35\nB　155 − 185 = −30\n四镇合计　35 − 30 = 5'],
['岗位有地址，人有去向','B 的 30 名工人可以全部转到 A，也可以全部离开制造业，由 A 另聘新人。两种故事都符合表格。研究矿区就业时，若把同样受影响的邻镇当作对照，还会把邻镇的损失误算成开矿镇的额外优势。']],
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

const historyKey='charliefang.quiz.v1.'
let reviewed=false,volatile=false
const cache=new Map()
function refresh(){
 try{
  for(const key of Object.keys(localStorage)){
   if(!key.startsWith(historyKey))continue
   try{const item=JSON.parse(localStorage.getItem(key));if(item&&Number.isFinite(item.at)&&typeof item.pass==='boolean')cache.set(key,item)}catch{}
  }
 }catch{volatile=true}
 const records=[...cache.values()].sort((a,b)=>b.at-a.at)
 let done=0
 for(const [id] of quizzes){
  const card=$('.card.'+id+' .info')
  const badge=card.querySelector('.record')||card.appendChild(document.createElement('span'))
  badge.className='record'
  const list=records.filter(r=>r.id===id),last=list[0],wins=list.filter(r=>r.pass).length
  if(wins)done++
  badge.dataset.result=!last?'new':last.pass?'win':'miss'
  badge.textContent=last?((last.pass?'✓ Last attempt perfect':'× Last attempt incomplete')+' '+wins+'/'+list.length+' perfect'):'No attempts yet'
  if(current?.[0]!==id)continue
  $('#past summary').textContent='History · '+list.length+' attempts'+(volatile?' (Storage unavailable. New entries are temporary.)':'')
  $('#log').replaceChildren(...list.map(r=>{
   const row=document.createElement('div')
   row.className=r.pass?'won':'lost'
   row.textContent=new Date(r.at).toLocaleString('en-US',{hour12:false})+' '+(r.pass?'Perfect':'Not all correct')+' '+(r.official?'Official ':'')+(r.manual?'Manual entry':r.marks+(r.reviewed?' · Solution viewed':''))
   return row
  }))
 }
 $('#score').textContent='Solved '+done+' / '+quizzes.length+' · '+(volatile?'Check your browser storage permissions to save progress.':'Scores are saved in this browser. Open a quiz to review or log attempts.')
}
function saveResult(pass,marks,manual=false){
 const item={id:current[0],at:Date.now(),pass,marks,manual,reviewed}
 const key=historyKey+item.at+'.'+Math.random().toString(36).slice(2)
 cache.set(key,item)
 try{localStorage.setItem(key,JSON.stringify(item))}catch{volatile=true}
 refresh()
 $('#log').scrollTop=0
}
for(const [id,pass] of [['won',true],['lost',false]])$('#'+id).onclick=()=>{
 if(confirm('Log an attempt for “'+current[1]+'” as '+(pass?'Perfect':'Not all correct')+'?'))saveResult(pass,'',true)
}
window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith(historyKey)){if(!volatile)cache.clear();refresh()}})
refresh()

const launch=$('#launch'),pastMain=$('main'),cross=$('#cross'),again=$('#again'),resume=$('#resume')
const inputs=()=>Array.from(document.querySelectorAll('#fields input,#fields select'))
const resultKey=historyKey+'official.'+today
function writeState(s){
 try{localStorage.setItem(slot,JSON.stringify(s));return true}
 catch{alert('Could not save. Enable local storage or free up space.');return false}
}
function lobby(){
 const st=readState(),done=!!st?.result
 $('#stamp').textContent='QUIZ LAB  / '+today.replaceAll('-','.')+'  / '+(scheduled?'DAILY':'ENCORE')
 $('#lobby').classList.toggle('finished',done)
 $('#headline').textContent=done?(st.result.pass?'Perfect score!':'Challenge complete'):(st?'Challenge in progress':'Daily Challenge')
 $('#brief').textContent=done?dailyQ[1]+' · '+st.result.marks+' · '+(st.result.auto?'Time expired':'Submitted'):st?.end?'The clock is running. Resume to finish.':(scheduled?'':'From the archive · ')+'The timer starts after the video. One submission only.'
 launch.textContent=done?'Review challenge':st?'Resume challenge':'▶ Start challenge'
 pastMain.hidden=!done
}
function snapshot(){
 return {values:inputs().map(x=>x.value),choice:$('#pick [aria-pressed=true]')?.textContent.slice(0,3)}
}
function restore(s){
 inputs().forEach((el,i)=>el.value=s.values?.[i]??'')
 for(const b of document.querySelectorAll('#pick button'))b.setAttribute('aria-pressed',String(b.textContent.slice(0,3)===s.choice))
}
function draft(){
 if(!live||ending)return
 const s=readState()
 if(!s?.end||s.result||Date.now()>=s.end){syncShow();return}
 writeState({...s,...snapshot()})
}
$('#entry').addEventListener('input',draft)
$('#pick').addEventListener('click',draft)
function beginAnswers(s){
 contest=s
 modal.classList.remove('intro')
 resume.hidden=true
 showBoard(true)
 modal.scrollTop=0
 grade.textContent='Submit answers'
 until=s.end
 clock()
}
function trailerDone(){
 if(!live||!modal.classList.contains('intro'))return
 const s=readState()
 if(s?.result)return syncShow()
 if(!s)return
 if(!s.end){s.end=Date.now()+dailyQ[3]*60000;if(!writeState(s))return}
 beginAnswers(s)
}
video.onended=()=>live?trailerDone():showBoard(true)
function retryVideo(){
 if(!live||!modal.classList.contains('intro'))return
 resume.hidden=true
 video.play().catch(()=>{if(live&&modal.classList.contains('intro'))resume.hidden=false})
}
resume.onclick=()=>{if(video.error)video.load();retryVideo()}
video.addEventListener('error',()=>{if(live&&modal.classList.contains('intro')){resume.hidden=false;resume.textContent='Reload video'}})
video.addEventListener('pause',()=>{if(live&&!video.ended&&modal.classList.contains('intro'))resume.hidden=false})
video.addEventListener('playing',()=>resume.hidden=true)
function openDaily(s,expired=false){
 live=true;ending=false;contest=s
 modal.classList.add('live','intro')
 video.controls=false
 resume.textContent='▶ Resume video';resume.hidden=true;again.hidden=true
 play(dailyQ)
 restore(s)
 if(s.end){beginAnswers(s);if(expired)finish(true)}
 else retryVideo()
}
launch.onclick=async()=>{
 if(today!==boston()&&!readState()?.end)return location.reload()
 const s=readState()||{id:dailyQ[0]}
 if(s.result)return play(dailyQ)
 if(!writeState(s))return
 launch.disabled=true
 // Wait until fullscreen has entered the top layer before placing the modal above it.
 try{
  try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.()}catch{}
  const fresh=readState()||s
  if(!modal.open&&!fresh.result)openDaily(fresh)
 }finally{launch.disabled=false}
}
function finalizeUI(s){
 contest=s;ending=true;until=0
 if(cross.open)cross.close()
 modal.classList.remove('intro')
 showBoard(true);resume.hidden=true
 restore(s)
 const m=s.result.marks.split(' ')
 if(current[0]==='penney'){
  const ok=m.shift()==='✓'
  for(const b of document.querySelectorAll('#pick button')){b.disabled=true;if(!ok&&b.getAttribute('aria-pressed')==='true')b.setAttribute('aria-invalid','true')}
  note.textContent=ok?'✓ Correct':'× Incorrect'
 }
 inputs().forEach((el,i)=>{
  el.disabled=true
  const ok=m[i]==='✓'
  el.setAttribute('aria-invalid',String(!ok))
  el.nextElementSibling.className=ok?'good':''
  el.nextElementSibling.textContent=ok?'✓ Correct':m[i]==='—'?'— Unanswered':'× Incorrect'
 })
 remaining=Math.max(0,s.end-s.result.at);clock()
 $('#arena').dataset.phase=s.result.pass?'done':'end'
 grade.disabled=true;again.hidden=false
 out.className=s.result.pass?'ok':''
 out.textContent=(s.result.auto?'Time is up! ':'Submitted ')+(s.result.pass?'Perfect!':'Correct '+s.result.marks.split(' ').filter(x=>x==='✓').length+' / '+s.result.marks.split(' ').length)
 try{localStorage.setItem(resultKey,JSON.stringify(s.result))}catch{}
 cache.set(resultKey,s.result)
 refresh();lobby()
 again.scrollIntoView({block:'nearest'})
}
function finish(auto){
 if(!live||ending)return
 const s=readState()
 if(!s?.end)return
 if(s.result)return finalizeUI(s)
 const now=Date.now()
 auto=auto||now>=s.end
 if(!auto)Object.assign(s,snapshot())
 restore(s)
 ending=true;until=0
 judge({preventDefault(){}})
 const marks=inputs().map(el=>el.disabled?'✓':el.value.trim()?'×':'—')
 if(current[0]==='penney')marks.unshift(!s.choice?'—':s.choice==='TTH'?'✓':'×')
 s.result={id:s.id,at:Math.min(now,s.end),official:true,pass:marks.every(v=>v==='✓'),marks:marks.join(' '),auto}
 writeState(s);finalizeUI(s)
}
const judge=$('#entry').onsubmit
$('#entry').onsubmit=e=>{
 if(!live)return judge(e)
 e.preventDefault()
 if(!contest?.end||ending)return
 if(Date.now()>=contest.end)return finish(true)
 draft();if(!ending)cross.showModal()
}
$('#confirmFinal').onclick=()=>finish(false)
$('#keep').onclick=()=>cross.close()
again.onclick=()=>modal.close()
modal.addEventListener('close',()=>{
 if(!live)return
 live=false;ending=false;contest=null;until=0
 modal.classList.remove('intro','live')
 video.controls=true;again.hidden=true;resume.hidden=true
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 lobby()
 if(boston()!==today)location.reload()
})
function syncShow(){
 const s=readState()
 if(!s)return
 if(s.result){
  if(live&&!ending)finalizeUI(s)
  else if(!live&&pastMain.hidden)lobby()
  return
 }
 if(!s.end)return
 if(live&&!contest?.end){restore(s);beginAnswers(s)}
 if(Date.now()>=s.end&&!ending){
  if(live)finish(true)
  else if(!modal.open)openDaily(s,true)
 }
}
window.addEventListener('storage',e=>{if(e.key===slot){syncShow();lobby()}})
document.addEventListener('visibilitychange',syncShow)
window.addEventListener('pageshow',syncShow)
setInterval(()=>{if(!modal.open&&today!==boston()&&(!readState()?.end||readState()?.result))return location.reload();syncShow()},250)
lobby();syncShow()
for(const key of (()=>{
 try{return Object.keys(localStorage).filter(k=>k.startsWith('quiz.show.2.')&&k<slot)}catch{return []}
})()){
 const s=JSON.parse(localStorage.getItem(key))
 if(!s?.end||s.result||s.end>Date.now())continue
 const marks=specs[s.id]?.map(([,answer],i)=>{
  const v=(s.values?.[i]||'').normalize('NFKC').trim().replace(/\s*\/\s*/g,'/')
  if(!v)return '—'
  if(typeof answer==='string')return v===answer?'✓':'×'
  const num=/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(v)?v.replaceAll(',',''):v
  return /^\d+(\.\d+)?$/.test(num)&&numericMatch(Number(num),answer,specs[s.id][i][3])?'✓':'×'
 })
 if(!marks)continue
 if(s.id==='penney')marks.unshift(!s.choice?'—':s.choice==='TTH'?'✓':'×')
 s.result={id:s.id,at:s.end,official:true,pass:marks.every(x=>x==='✓'),marks:marks.join(' '),auto:true}
 localStorage.setItem(historyKey+'official.'+key.slice(-10),JSON.stringify(s.result))
 localStorage.setItem(key,JSON.stringify(s))
 refresh()
}

