(()=>{
const assets=new URL('.',document.currentScript.src)
const img=i=>`<img alt="" src="${assets}form-h1-${['hero-product','metal-detail','headband-detail'][i]}.webp">`
function render(a,b,lang){
 const en=lang==='en', tr=(cn,tw,eng)=>en?eng:lang==='zh-Hant'?tw:cn
 const names=tr('首屏|精选商品|价值主张|用户口碑|品牌故事|转化行动','首屏|精選商品|價值主張|用戶口碑|品牌故事|轉換行動','Hero|Featured|Benefits|Reviews|Our story|Shop now').split('|')
 const head=(k,t,d)=>`<div class="intro">${k}<h3>${t}</h3><div>${d}</div></div>`
 const title=(n,t)=>`<div class="topic"><em>0${n}</em>${t}${n===3?'<small>'+tr('已采用','已採用','Chosen')+'</small>':''}</div>`
 const hero=(on=true)=>`<div class="uxHero"><div>FORM / SOUND<b>${tr('纯粹聆听，<br>沉浸其中。','純粹聆聽，<br>沉浸其中。','Pure sound,<br>fully immersive.')}</b></div>${img(on?0:2)}</div>`
 const col=(n,t,bar,ui,v,d)=>`<div class="option">${title(n,t)}<div class="screen"><b>${bar}</b>${ui}</div><strong>${v}</strong><div>${d}</div></div>`
 a.innerHTML=head(tr('设计策略 · 方案复盘','設計策略 · 方案復盤','Design strategy · Comparing approaches'),tr('页面规划，为什么要让商家先看到整页？','頁面規劃，為什麼要讓商家先看到整頁？','Why show merchants the whole page first?'),tr('同一个新品推广任务，比较三种交互方式下，商家如何检查和调整页面顺序。','同一個新品推廣任務，比較三種互動方式下，商家如何檢查和調整頁面順序。','Three ways to review and reorder a homepage for the same product launch.'))+`
 <div class="board"><div class="choices">
 ${col(1,tr('对话式生成','對話式生成','Chat generation'),tr('建站助手','建站助手','Site assistant'),`
 <div class="bubble">${tr('把 FORM H1 新品放在首页前面','把 FORM H1 新品放在首頁前面','Put the new FORM H1 at the top')}</div>
 <div>${tr('已生成首页。首屏展示新品，接着介绍品牌故事，再展示精选商品。','已生成首頁。首屏展示新品，接著介紹品牌故事，再展示精選商品。','Homepage ready. The new release comes first, then our story and featured products.')}</div>
 <b class="pill">${tr('查看页面','查看頁面','View page')}</b><div class="send">${tr('把精选商品再往前移…','把精選商品再往前移…','Move featured products up…')}<b>↑</b></div>`,
 tr('一句话就能开始','一句話就能開始','Start with one sentence'),tr('商家需要打开预览，再回到对话里描述位置。反复调整时，容易说不清要改哪里。','商家需要打開預覽，再回到對話裡描述位置。反覆調整時，容易說不清要改哪裡。','Merchants open the preview, then return to chat to describe a position. With each revision it gets harder to explain what should move.'))}
 ${col(2,tr('分步配置','分步設定','Guided setup'),tr('首页设置','首頁設定','Homepage settings'),`
 <div>${tr('第 2 步，共 3 步','第 2 步，共 3 步','Step 2 of 3')}</div><div class="steps"><i></i><i></i><i></i></div>
 <b class="ask">${tr('新品之后展示什么？','新品之後展示什麼？','What follows the launch?')}</b>
 ${[1,4].map(i=>`<label><input type="radio" disabled ${i===1?'checked':''}>${names[i]}</label>`).join('')}
 <div class="next">${tr('上一步','上一步','Back')}<b class="pill white">${tr('下一步','下一步','Next')}</b></div>`,
 tr('每一步都有明确选项','每一步都有明確選項','Clear choices at every step'),tr('适合目标清晰的任务。想比较两种排布，商家需要返回前一步，再看一次预览。','適合目標清晰的任務。想比較兩種排布，商家需要返回前一步，再看一次預覽。','Works well for a clear goal. Comparing layouts means going back a step and opening the preview again.'))}
 ${col(3,tr('整页规划与预览联动','整頁規劃與預覽連動','Live page planning'),tr('页面规划','頁面規劃','Page plan'),`
 <div class="mini"><div>${names.map((x,i)=>`<div class="item"><small>0${i+1}</small>${x}<small>☰</small></div>`).join('')}</div>
 <div>${hero()}<div class="goods active">${names[1]}<div>${[0,1,2].map(img).join('')}</div></div></div></div>`,
 tr('调整顺序，立即看到结果','調整順序，立即看到結果','See the new order instantly'),tr('商家能直接把精选商品移到首屏下方。代价是同屏信息更多，需要突出当前分区。','商家能直接把精選商品移到首屏下方。代價是同屏資訊更多，需要突出目前分區。','Merchants can move featured products directly below the hero. With more information on screen, the active section needs a clear highlight.'))}
 </div><div class="note">${tr('方案复盘示意 · 前两种为对照方案，第三种对应当前交互演示。','方案復盤示意 · 前兩種為對照方案，第三種對應目前互動示範。','Retrospective illustration · The first two are alternatives for comparison. The third matches the interactive demo.')}</div></div>`
 const items=tr('更新首屏主图|提前展示精选商品|后移品牌故事','更新首屏主圖|提前展示精選商品|後移品牌故事','Update hero image|Move featured products up|Move our story down').split('|')
 const open=tr('查看 AI 修改案例','查看 AI 修改案例','View AI edit example')
 b.innerHTML=`<button class="toggle" aria-controls="ux-example" aria-expanded="false">${open}</button>
 <div id="ux-example" hidden>${head(tr('AI 稳定性测试 · 场景示意','AI 穩定性測試 · 場景示意','AI stability testing · Example'),tr('一句「提高新品曝光」，AI 可以改到哪里？','一句「提高新品曝光」，AI 可以改到哪裡？','“Promote the new product.” What can AI change?'),tr('商家提出了推广目标，但没有指定能改动哪些分区。应用之前，让商家逐项决定。','商家提出了推廣目標，但沒有指定能改動哪些分區。套用之前，讓商家逐項決定。','The merchant set a goal without specifying which sections AI could edit. Let them decide change by change.'))}
 <div class="board"><div class="split"><div>${title(1,tr('商家输入与 AI 建议','商家輸入與 AI 建議','Merchant request and AI suggestions'))}
 <small>${tr('商家输入','商家輸入','Merchant request')}</small><div class="request">${tr('帮我提高首页 FORM H1 的新品曝光。','幫我提高首頁 FORM H1 的新品曝光。','Give the new FORM H1 more visibility on the homepage.')}</div>
 <small>${tr('AI 建议','AI 建議','AI suggestions')}</small><ul>${tr('将首屏主图换成 FORM H1 石墨黑款。|把精选商品移到首屏下方。|将品牌故事移到用户口碑之后。','將首屏主圖換成 FORM H1 石墨黑款。|把精選商品移到首屏下方。|將品牌故事移到用戶口碑之後。','Use the graphite FORM H1 in the hero.|Move featured products below the hero.|Place our story after reviews.').split('|').map(x=>'<li>'+x+'</li>').join('')}</ul>
 <div class="why"><em>${tr('设计判断','設計判斷','Design rationale')}</em>${tr('前两项直接提升新品的可见性。第三项改变了品牌内容的顺序，需要让商家单独决定是否保留。','前兩項直接提升新品的可見性。第三項改變了品牌內容的順序，需要讓商家單獨決定是否保留。','The first two edits make the launch more visible. The third changes the brand narrative, so merchants should decide on it separately.')}</div></div>
 <div>${title(2,tr('把修改范围交给商家确认','把修改範圍交給商家確認','Merchants decide what to apply'))}
 <div class="review"><div class="bar">${tr('审查首页修改','審查首頁修改','Review homepage edits')}<output aria-live="polite"></output></div>
 <div class="pair"><div>${items.map(x=>`<label><input type="checkbox"><span>${x}<small></small></span></label>`).join('')}</div>
 <div><div>${tr('应用后预览','套用後預覽','Preview after edits')}</div><div class="preview"></div></div></div>
 <div class="actions"><span></span><button class="undo"></button><button class="apply white"></button></div></div></div></div>
 <div class="note">${tr('场景复现 · 输入与输出为演示文案，未引用原始测试记录','場景重現 · 輸入與輸出為示範文案，未引用原始測試紀錄','Illustration · Sample input and output, not original test records')}</div></div></div>`
 const q=x=>b.querySelector(x),inputs=[...b.querySelectorAll('input')]
 let applied=false,focus=1
 function update(){
 const [h,m,z]=inputs.map(x=>x.checked),n=inputs.filter(x=>x.checked).length
 const stay=tr('保留原位置','保留原位置','Keep position')
 inputs.forEach((x,i)=>{
 x.disabled=applied;x.parentNode.classList.toggle('active',focus===i)
 x.nextSibling.querySelector('small').textContent=[h?tr('首屏 · 石墨黑款','首屏 · 石墨黑款','Hero · Graphite'):tr('保留原图','保留原圖','Keep image'),m?tr('第 3 位 → 第 2 位','第 3 位 → 第 2 位','3rd → 2nd'):stay,z?tr('用户口碑之后','用戶口碑之後','After reviews'):stay][i]})
 q('output').textContent=(applied?tr('已应用','已套用','Applied'):tr('已选','已選','Selected'))+' '+n+' / 3'
 const product=`<div class="product ${focus===1?'active':''}">${img(1)}<div><b>${names[1]}</b>FORM H1 · ${tr('石墨黑','石墨黑','Graphite')}</div></div>`
 q('.preview').innerHTML=`<div class="${focus===0?'active':''}">${hero(h)}</div>${m?'':'<div>'+names[2]+'</div>'}${product}${z||focus===2?(z?[3,4]:[4,3]).map(i=>'<div class="'+(i===4?'active':'')+'">'+names[i]+'</div>').join(''):''}`
 q('.actions span').textContent=applied?tr('修改已应用','修改已套用','Changes applied'):z?tr('品牌故事已后移','品牌故事已後移','Story follows reviews'):tr('品牌故事保持不变','品牌故事保持不變','Story unchanged')
 q('.undo').textContent=applied?tr('撤销修改','撤銷修改','Undo'):tr('取消','取消','Cancel')
 q('.apply').disabled=!n||applied
 q('.apply').textContent=applied?tr('已完成','已完成','Done'):tr('应用 '+n+' 项修改','套用 '+n+' 項修改','Apply '+n+(n===1?' edit':' edits'))
 }
 function reset(){applied=false;focus=1;inputs.forEach((x,i)=>x.checked=i<2);update()}
 inputs.forEach((x,i)=>x.onchange=()=>{focus=i;update()})
 q('.apply').onclick=()=>{applied=true;update();q('.undo').focus()}
 q('.undo').onclick=reset
 const toggle=q('.toggle'),panel=q('#ux-example')
 toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',!panel.hidden);toggle.textContent=panel.hidden?open:tr('收起案例','收起案例','Hide example');reset()}
 reset()
}
let current
function mount(){
 const strategy=document.querySelector('.cd-page--sidekick-v2 .sidekick-v2-strategy-layer'),deck=document.querySelector('.cd-page--sidekick-v2 .skv-stability__deck')
 if(!strategy||!deck)return
 const lang=document.documentElement.lang
 if(current?.a.isConnected&&current.b.isConnected&&current.lang===lang)return
 current?.a.remove();current?.b.remove()
 function section(name){const s=document.createElement('section');s.id='case01-'+name;s.dataset.case01Module=name;s.className='uxproof';return s}
 const a=section('planning-comparison'),b=section('ai-test-example')
 current={a,b,lang};render(a,b,lang);strategy.after(a);deck.after(b)
 jump()
}
function jump(){
 const target=[current?.a,current?.b].find(x=>x&&location.hash==='#'+x.id)
 if(!target)return
 const btn=target.querySelector('.toggle[aria-expanded=false]');if(btn)btn.click()
 document.fonts.ready.then(()=>requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'})))
}
new MutationObserver(mount).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['lang']})
addEventListener('hashchange',jump);mount()
})()
