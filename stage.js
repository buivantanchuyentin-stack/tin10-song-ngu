// Khung trò chơi: bấm PLAY là trò chiếm cả màn hình. Dùng chung cho mọi bài.
// Tiếng bò (moo) và tiếng cừu (baa)
const voice=(moo,at=0)=>{if(S.mute)return;try{AC??=new AudioContext();AC.resume?.();const t=AC.currentTime+at,d=moo?.5:.42,o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain();
 o.type="sawtooth";f.type=moo?"lowpass":"bandpass";f.frequency.value=moo?520:1100;f.Q.value=moo?2:1.4;
 o.frequency.setValueAtTime(moo?105:390,t);o.frequency.linearRampToValueAtTime(moo?150:410,t+d*.35);o.frequency.linearRampToValueAtTime(moo?92:330,t+d);
 l.frequency.value=moo?3:15;lg.gain.value=moo?4:38;l.connect(lg).connect(o.frequency);
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.32,t+.05);g.gain.setValueAtTime(.32,t+d*.7);g.gain.linearRampToValueAtTime(.001,t+d);
 o.connect(f).connect(g).connect(AC.destination);[o,l].forEach(x=>{x.start(t);x.stop(t+d+.02)})}catch{}};
const CROSS='<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
// Tên bài bị che, lộ dần theo part (0 đến 5)
const tiles=(t,part)=>`<div class="tiles" role="img" aria-label="Tên bài học còn bị che">${t.toUpperCase().split(" ").map((w,k)=>`<span>${[...w].map((c,i)=>{const on=(i*7+k*3)%5<part;return`<i class="${on?"on":""}">${on?c:"?"}</i>`}).join("")}</span>`).join("")}</div>`;
// g.tm: tên đội riêng của một trò, nếu không có thì dùng TEAMS
const teamBox=(g,t,live)=>`<div class="tm${live&&g.t==t?" now":""}" style="--t:${(g.tm||TEAMS)[t][1]};--k:${(g.tm||TEAMS)[t][2]}"><b>${(g.tm||TEAMS)[t][0]}</b><span aria-label="Điểm">${g.s[t]}</span><small>${live&&g.t==t?"Your turn!":"&nbsp;"}</small></div>`;
const winner=g=>g.s[0]==g.s[1]?"It is a draw! Everybody wins.":`${(g.tm||TEAMS)[+(g.s[1]>g.s[0])][0]} wins! Please clap, but not too loud.`;
const clockTick=()=>{const c=$(".clk");if(!c)return;const s=S.end?Math.max(0,Math.round((S.end-Date.now())/1000)):420;c.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
// o: {el, key, title, lesson, cover(g), view(g), act(a,g), fresh()}. Trạng thái g ở S[o.key]:
// g.s điểm hai đội, g.t đội đang chơi, g.m lời của Bit [nét mặt, câu]. act trả về 1 thì bắn pháo giấy.
const game=o=>{const el=$(o.el),B=document.body,on=()=>B.classList.contains("playing");
 const draw=()=>{const f=el.contains(document.activeElement)?document.activeElement.dataset.g:null,g=S[o.key];
  if(!on())el.innerHTML=o.cover(g);
  else{const v=o.view(g);el.innerHTML=`<div class="gm"><div class="gbar"><b>${o.title}</b><span>${v.step||""}</span><span class="clk" role="timer"></span>${v.skip?`<button data-g="skip">${v.skip}</button>`:""}<button data-g="gd" aria-pressed="${!S.nogd}">Hướng dẫn</button><button data-g="mute" aria-pressed="${!!S.mute}">Tắt tiếng</button><button data-g="exit" aria-label="Thoát trò chơi">${CROSS}</button></div>${v.full||`<div class="goal"><p><b>${o.goal}</b> ${ph(o.goal)}</p><ol>${o.steps.map((x,i)=>`<li class="${i+1==v.at?"at":i+1<v.at?"ok":""}">${x}</li>`).join("")}</ol></div><div class="gtop">${teamBox(g,0,v.live)}${host(...g.m,spk(g.m[1]))}${teamBox(g,1,v.live)}</div>${v.html}<div class="gttl"><p>Today’s lesson is…</p>${tiles(o.lesson,v.part)}</div>`}</div>`;clockTick()}
  if(f)el.querySelector(`[data-g="${f}"]`)?.focus({preventScroll:true})};
 const leave=()=>{B.classList.remove("playing");if(o.fs&&document.fullscreenElement&&!B.classList.contains("show"))document.exitFullscreen().catch(()=>{});o.fs=0;draw()};
 const act=a=>{let g=S[o.key];
  if(a=="play"||a=="new"){
   if(a=="new"||!g||g.st=="end"){g=S[o.key]=o.fresh();S.end=0}
   if(!S.end||S.end<Date.now())S.end=Date.now()+42e4;
   if(!on()&&!document.fullscreenElement){o.fs=1;document.documentElement.requestFullscreen?.().catch(()=>{})}
   B.classList.add("playing");snd("buzz");draw();$(".gm").scrollTop=0;return}
  if(a=="mute"){S.mute=!S.mute;return draw()}
  if(a=="gd"){S.nogd=!S.nogd;return draw()}
  if(a=="exit")return leave();
  if(a=="go"){leave();return window.nextPart()}
  const c=o.act(a,g);draw();if(c){snd("win");confetti($(".gm"))}};
 el.onclick=e=>{const b=e.target.closest("[data-g]");if(b)act(b.dataset.g)};
 S.key=e=>{if(e.key=="Escape"&&on())leave()};
 clearInterval(S.tk);S.tk=setInterval(clockTick,500);B.classList.remove("playing");draw()};
// Lời nhắc cách chơi bằng tiếng Việt cho từng bước
const guide=(t,k="Cách chơi")=>S.nogd?"":`<p class="vi"><b>${k}:</b> ${t}</p>`;
// aim: [mục tiêu tiếng Anh, mục tiêu tiếng Việt]
const cover=(g,art,aim,steps,vi)=>`<div class="aim"><p class="big">${aim[0]}</p>${ph(aim[0])}<p><b>Mục tiêu:</b> ${aim[1]}</p></div><div class="cover"><div class="art">${art}</div><div class="stk"><button class="go xl" data-g="play">${g&&g.st!="end"?"CONTINUE":"PLAY"}</button><p class="vi"><b>Cách chơi:</b> ${vi}</p><ol>${steps.map(s=>`<li>${bi(s)}</li>`).join("")}</ol></div></div>`;
// Màn hình cuối: em vừa làm gì, máy tính gọi việc đó là gì, và đó là bài học nào. cols: [[việc của em, tên gọi]]
const reveal=(title,g,cols,vi)=>`<div class="rev"><p class="k">What did you do?</p>${ph("What did you do?")}<div class="cols">${cols.map(([a,b])=>`<div><p>${a}</p>${ph(a)}<i aria-hidden="true"></i><b>${b}</b>${ph(b)}</div>`).join("")}</div>${guide(vi,"Tóm lại")}<p class="k">Today’s lesson is:</p><h2>${title}</h2>${ph(title)}<p><b>${(g.tm||TEAMS)[0][0]} ${g.s[0]}, ${(g.tm||TEAMS)[1][0]} ${g.s[1]}.</b> ${winner(g)}</p><div class="row"><button class="go xl" data-g="go">Start the lesson</button><button data-g="new">Play again</button></div></div>`;
