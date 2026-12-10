// ステージ表示（PC）：講義を 1 節 = 1 画面に組み替える。
// 依存：lectures.js / store.js / figures/lecNN.js（SneFig）/ katex。図の定義がない講義、1024px 未満では何もしない。
(function(){
  var D=window.SNE, F=window.SneFig; if(!D||!F) return;
  var m=location.pathname.match(/Lecture(\d\d)\.html/); if(!m) return;
  var n=parseInt(m[1],10), cfg=F[n]; if(!cfg) return;
  var mq=window.matchMedia("(min-width:1024px)");
  mq.addEventListener("change",function(){location.reload()});
  if(!mq.matches) return;

  var main=document.querySelector("main"), hero=main&&main.querySelector("header.hero");
  var sections=[].slice.call(main.querySelectorAll("section[id]"));
  if(!main||!hero||!sections.length) return;

  var L=D.lectures[n-1], phase=1;
  D.phases.forEach(function(p,i){if(n>=p[0]&&n<=p[1])phase=i+1});
  var root=document.documentElement;
  root.setAttribute("data-phase",phase); root.classList.add("sne-stage-on");
  if(main.parentElement) main.parentElement.style.maxWidth="none";

  function pad(x){return ("0"+x).slice(-2)}
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

  // ---- フェーズごとの背景モチーフ ----
  function motif(p){
    var s='<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width="1.2">',i,x,y;
    if(p===1){for(i=1;i<=9;i++)s+='<circle cx="640" cy="180" r="'+(i*46)+'"/>'}
    else if(p===2){var pts=[[520,90],[640,160],[740,80],[580,260],[700,300],[780,220],[620,420],[740,470]];
      pts.forEach(function(a,k){pts.forEach(function(b,j){if(j>k&&Math.hypot(a[0]-b[0],a[1]-b[1])<190)s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>'})});
      pts.forEach(function(a){s+='<circle cx="'+a[0]+'" cy="'+a[1]+'" r="7" fill="#fff"/>'})}
    else if(p===3){for(i=0;i<9;i++){var h=60+i*46;s+='<rect x="'+(420+i*42)+'" y="'+(560-h)+'" width="30" height="'+h+'"/>'}}
    else if(p===4){for(i=0;i<9;i++){var d='M300 '+(120+i*44);for(x=0;x<=500;x+=20)d+=' L'+(300+x)+' '+(120+i*44+Math.sin(x/38+i)*16);s+='<path d="'+d+'"/>'}}
    else{for(y=0;y<7;y++)for(x=0;x<7;x++){var cx=440+x*58+(y%2)*29,cy=70+y*50,hp='';for(i=0;i<6;i++){var a=Math.PI/3*i+Math.PI/6;hp+=(cx+28*Math.cos(a)).toFixed(1)+','+(cy+28*Math.sin(a)).toFixed(1)+' '}s+='<polygon points="'+hp+'"/>'}}
    return s+'</svg>';
  }

  // ---- 表紙 ----
  var cover=document.createElement("section"); cover.className="sne-slide sne-cover"; cover.setAttribute("data-title","表紙");
  var en=hero.querySelector("p"), who=hero.querySelectorAll("p")[1], metric=hero.querySelector(".metric");
  var chips=[];
  if(metric){
    var strong=metric.querySelector("strong"); if(strong) chips.push(strong.textContent.trim());
    var rest=(metric.textContent||"").replace(strong?strong.textContent:"","").trim();
    rest.split("/").forEach(function(t){t=t.trim(); if(t) chips.push(t)});
  }
  var art=cfg.cover?(typeof cfg.cover==="function"?cfg.cover():cfg.cover):"";
  cover.innerHTML='<div class="motif">'+motif(phase)+'</div><div class="sne-cv"><div>'+
    '<div class="eyebrow">WINTER SPECIAL LECTURE 2026 / SNE-101</div><div class="lec">'+pad(n)+'</div>'+
    '<h1>'+esc(L.t)+'</h1><p class="en">'+esc(en?en.textContent:"")+'</p><p class="who">'+esc(who?who.textContent:"")+'</p>'+
    '<div class="chips">'+chips.map(function(c){return '<span class="chip2">'+esc(c)+'</span>'}).join("")+'</div>'+
    '<button type="button" class="sne-go2" id="sne-start">はじめる　<span aria-hidden="true">→</span></button></div>'+
    (art?'<div class="art" role="img" aria-label="'+esc(cfg.coverLabel||L.t)+'">'+art+'</div>':'')+'</div>';
  if(!art) cover.classList.add("noart");

  // ---- 内容スライド ----
  function buildSection(sec,i){
    var eb=sec.querySelector(":scope>.eyebrow"), h2=sec.querySelector(":scope>h2");
    var title=h2?h2.textContent.trim():("節 "+(i+1));
    sec.classList.add("sne-slide"); sec.setAttribute("data-title",title);
    var kids=[].slice.call(sec.childNodes).filter(function(c){return c!==eb&&c!==h2});
    var inner=document.createElement("div"); inner.className="sne-inner";
    var head=document.createElement("div"); head.className="sne-head";
    var no=document.createElement("div"); no.className="sne-no"; no.textContent=pad(i+1);
    var tt=document.createElement("div"); tt.className="sne-titles";
    var e2=document.createElement("span"); e2.className="sne-eb"; e2.textContent=eb?eb.textContent:("LECTURE "+pad(n)+" / "+pad(i+1));
    tt.appendChild(e2); if(h2) tt.appendChild(h2);
    head.appendChild(no); head.appendChild(tt);
    var text=document.createElement("div"); text.className="sne-text";
    kids.forEach(function(k){text.appendChild(k)});
    // スライダー（ラベル＋range）を組にして、連続するものは2列に並べる
    [].slice.call(text.querySelectorAll("label.block")).forEach(function(lb){
      var nx=lb.nextElementSibling;
      if(nx&&nx.tagName==="INPUT"&&nx.type==="range"){
        var pr=document.createElement("div"); pr.className="pair";
        lb.parentNode.insertBefore(pr,lb); pr.appendChild(lb); pr.appendChild(nx);
      }
    });
    [].slice.call(text.querySelectorAll(".pair")).forEach(function(pr){
      if(pr.parentNode.classList.contains("sne-sliders")) return;
      var run=[pr], nx=pr.nextElementSibling;
      while(nx&&nx.classList.contains("pair")){run.push(nx);nx=nx.nextElementSibling}
      var w=document.createElement("div"); w.className="sne-sliders"+(run.length<2?" one":"");
      pr.parentNode.insertBefore(w,pr); run.forEach(function(r){w.appendChild(r)});
    });
    [].slice.call(text.querySelectorAll("ol")).forEach(function(o){if(o.children.length>=6)o.classList.add("cols2")});
    if(eb) eb.remove();

    // 数式（KaTeX）
    if(text.querySelector("#quiz,#exam")) sec.classList.add("quizslide");
    if(cfg.inline&&cfg.inline[sec.id]&&window.katex) inlineMath(text,cfg.inline[sec.id]);
    if(cfg.inlineNote&&cfg.inlineNote[sec.id]) sec.setAttribute("data-inote","1");
    var tex=cfg.tex&&cfg.tex[sec.id];
    if(tex&&window.katex){
      [].slice.call(text.querySelectorAll(".formula")).forEach(function(el,k){
        var lines=tex[k]; if(!lines) return;
        var orig=el.textContent; el.setAttribute("aria-label",orig); el.innerHTML="";
        lines.forEach(function(t){
          var d=document.createElement("div");
          try{window.katex.render(t,d,{displayMode:true,throwOnError:false,strict:"ignore",trust:false})}catch(e){d.textContent=orig}
          el.appendChild(d);
        });
      });
    }

    var cols=document.createElement("div"); cols.className="sne-cols";
    var vis=null, own=null, fn=cfg.fig&&cfg.fig[sec.id];
    if(fn){
      vis=document.createElement("figure"); vis.className="sne-visual";
      var cap=(cfg.caption&&cfg.caption[sec.id])||{};
      vis.innerHTML='<div class="cap">'+esc(cap.title||"図")+'</div><div class="fig"></div>'+(cap.note?'<p class="note">'+esc(cap.note)+'</p>':"");
      cols.appendChild(text); cols.appendChild(vis);
    }else if((own=[].slice.call(text.querySelectorAll("svg")).filter(function(v){return !v.closest(".formula")&&!v.closest(".katex")})[0])){
      // 本文側にすでに図（SVG）がある節：その図を右側へ持ち上げる（ノードは移すだけなので、講義側の描画スクリプトはそのまま動く）
      vis=document.createElement("figure"); vis.className="sne-visual";
      var cap2=(cfg.caption&&cfg.caption[sec.id])||{}, nt=own.nextElementSibling;
      vis.innerHTML='<div class="cap">'+esc(cap2.title||"図")+'</div><div class="fig"></div>';
      vis.querySelector(".fig").appendChild(own);
      own.style.maxWidth="none";
      if(nt&&nt.classList.contains("meta")){nt.className="note";vis.appendChild(nt)}
      cols.appendChild(text); cols.appendChild(vis);
    }else{
      // 図が無い節：静的な要点（callout）を右側の引用カードに持ち上げる
      var co=text.querySelector(".callout:not([id]):not([aria-live])");
      if(co){
        vis=document.createElement("figure"); vis.className="sne-visual quote";
        vis.innerHTML='<div class="q"></div><div class="cap">要点</div>';
        vis.querySelector(".q").textContent=co.textContent.trim(); co.remove();
        cols.appendChild(text); cols.appendChild(vis);
      }else{cols.className="sne-cols one"; cols.appendChild(text)}
    }
    // 初学者向けの導入：専門的な本文より先に「なぜ必要か・学ぶと何ができるか・たとえると」を置く
    var pl=cfg.plain&&cfg.plain[sec.id], intro=null;
    if(pl&&!sec.classList.contains("quizslide")){
      var card=function(cls,h,t){return t?'<div class="in-c '+cls+'"><div class="in-h">'+h+'</div><p>'+esc(t)+'</p></div>':""};
      intro=document.createElement("div"); intro.className="sne-intro";
      intro.innerHTML=card("why","なぜ必要か",pl.why)+card("can","学ぶと、できるようになること",pl.can)+card("like","たとえると",pl.like);
      if(pl.terms&&pl.terms.length){
        var pe=document.createElement("div"); pe.className="sne-plain";
        pe.innerHTML='<div class="pl-h">ことばのやさしい言い換え</div><dl class="pl-terms">'+pl.terms.map(function(t){return '<dt>'+esc(t[0])+'</dt><dd>'+esc(t[1])+'</dd>'}).join("")+'</dl>';
        var side=document.createElement("div"); side.className="sne-side";
        if(vis){cols.replaceChild(side,vis); side.appendChild(vis)}
        else{cols.className="sne-cols"; cols.appendChild(side)}
        side.appendChild(pe);
      }
    }
    inner.appendChild(head); if(intro) inner.appendChild(intro); inner.appendChild(cols); sec.appendChild(inner);
    if(fn){
      // 図を作り直した節では、元の（小さい）SVG を隠す。講義側のスクリプトは非表示のまま動き続ける
      if(cfg.hideSvg&&cfg.hideSvg.indexOf(sec.id)>=0)[].slice.call(text.querySelectorAll("svg")).forEach(function(v){if(!v.closest(".formula")&&!v.closest(".katex"))v.style.display="none"});
      try{fn(vis.querySelector(".fig"),sec)}catch(e){vis.querySelector(".fig").textContent="図を表示できません"}
      if(cfg.inlineNote&&cfg.inlineNote[sec.id]&&window.katex){var nt=vis.querySelector(".note"); if(nt) inlineMath(nt,cfg.inlineNote[sec.id])}
    }
  }
  sections.forEach(buildSection);

  // ---- 終わりのスライド（読了ボタン・前後移動） ----
  var pager=main.querySelector(".sne-pager");
  var end=document.createElement("section"); end.className="sne-slide sne-end"; end.setAttribute("data-title","完了");
  end.innerHTML='<div class="sne-inner"><h2>この講義はここまでです</h2></div>';
  if(pager) end.querySelector(".sne-inner").appendChild(pager);

  // ---- デッキ組み立て ----
  var deck=document.createElement("div"); deck.className="sne-deck";
  var slides=[cover].concat(sections,[end]);
  slides.forEach(function(s){deck.appendChild(s)});
  hero.remove(); main.appendChild(deck);

  var N=slides.length, idx=-1, maxSeen=0;
  var state=window.SneStage={on:true,idx:0,count:N,goId:null};

  // ---- 下部バー ----
  var bar=document.createElement("div"); bar.className="sne-bar";
  bar.innerHTML='<button type="button" class="sne-nav" id="sne-prev" aria-label="前へ">←</button><div class="sne-seg" role="tablist" aria-label="節"></div>'+
    '<button type="button" class="sne-nav" id="sne-next" aria-label="次へ">→</button><div class="sne-info" aria-live="polite"></div>'+
    '<button type="button" class="sne-ovb" id="sne-ov">全体 <span class="sne-keys">O</span></button>';
  main.appendChild(bar);
  var seg=bar.querySelector(".sne-seg"), info=bar.querySelector(".sne-info");
  slides.forEach(function(s,i){
    var b=document.createElement("button"); b.type="button"; b.setAttribute("aria-label",(i===0?"表紙":s.getAttribute("data-title")));
    b.title=(i===0?"表紙":i===N-1?"完了":pad(i)+" "+s.getAttribute("data-title"));
    b.addEventListener("click",function(){show(i)}); seg.appendChild(b);
  });

  // ---- 全体表示 ----
  var over=document.createElement("div"); over.className="sne-over"; over.setAttribute("role","dialog"); over.setAttribute("aria-label","全体表示");
  var og='<h2>第'+n+'講　'+esc(L.t)+'</h2><div class="sne-og">';
  slides.forEach(function(s,i){og+='<button type="button" data-i="'+i+'"><b>'+(i===0?"0":i===N-1?"✓":pad(i))+'</b><span>'+esc(i===0?"表紙":s.getAttribute("data-title"))+'</span></button>'});
  over.innerHTML=og+'</div>'; document.body.appendChild(over);
  function setOver(on){over.classList.toggle("on",on); if(on){var c=over.querySelector("[data-i=\""+idx+"\"]");if(c)c.focus()}}
  over.addEventListener("click",function(e){var b=e.target.closest("[data-i]"); if(b){show(+b.dataset.i);setOver(false)} else if(e.target===over)setOver(false)});
  bar.querySelector("#sne-ov").addEventListener("click",function(){setOver(!over.classList.contains("on"))});

  // ---- 目次との同期 ----
  var toc=document.getElementById("toc");
  function syncToc(){
    if(!toc) return;
    var id=slides[idx]&&slides[idx].id;
    [].slice.call(toc.querySelectorAll("a")).forEach(function(a){
      var on=a.hash==="#"+id; a.classList.toggle("active",on);
      if(on)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");
    });
  }
  if(toc) toc.addEventListener("click",function(e){
    var a=e.target.closest("a[href^=\"#\"]"); if(!a) return;
    var i=slides.indexOf(document.getElementById(a.hash.slice(1)));
    if(i>=0){e.preventDefault();show(i)}
  });
  addEventListener("resize",function(){setTimeout(syncToc,0)});

  // 本文中の式：[元の文字列, TeX] の組を、最初に見つかった1か所だけ KaTeX に置き換える
  function inlineMath(root,pairs){
    pairs.forEach(function(pr){
      var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), node, hit=null;
      while((node=w.nextNode())){
        if(node.parentNode.closest(".katex,.formula,script,style,svg,textarea,option")) continue;
        if(pr[2]?node.nodeValue.trim()===pr[0]:node.nodeValue.indexOf(pr[0])>=0){hit=node;break}
      }
      if(!hit) return;
      var v=hit.nodeValue, i=v.indexOf(pr[0]);
      var span=document.createElement("span"); span.className="tx"; span.setAttribute("aria-label",pr[0]);
      try{window.katex.render(pr[1],span,{throwOnError:true,strict:"ignore",trust:false})}catch(e){return}
      var after=document.createTextNode(v.slice(i+pr[0].length));
      hit.nodeValue=v.slice(0,i); hit.parentNode.insertBefore(span,hit.nextSibling); hit.parentNode.insertBefore(after,span.nextSibling);
    });
  }
  // 数式が枠からはみ出す場合は、収まるまで少しずつ縮める（スライドが表示されてから測る）
  function fitFormulas(sl){
    [].slice.call(sl.querySelectorAll(".formula")).forEach(function(el){
      var k=1.22, kx=[].slice.call(el.querySelectorAll(".katex"));
      while(el.scrollWidth>el.clientWidth+1&&k>0.62){k-=0.06;kx.forEach(function(x){x.style.fontSize=k+"em"})}
    });
  }
  // ---- 表示切替 ----
  function show(i,silent){
    i=Math.max(0,Math.min(N-1,i)); if(i===idx) return;
    var dir=i>idx?"fwd":"back", first=idx<0;
    slides.forEach(function(s){s.classList.remove("on","fwd","back")});
    var cur=slides[i]; cur.classList.add("on"); if(!first&&!silent) cur.classList.add(dir);
    var inn=cur.querySelector(".sne-inner"); if(inn) inn.scrollTop=0;
    if(!cur.getAttribute("data-fit")){cur.setAttribute("data-fit","1");fitFormulas(cur)}
    idx=i; state.idx=i; if(i>maxSeen) maxSeen=i;
    var b=seg.children; for(var k=0;k<b.length;k++){b[k].classList.toggle("cur",k===i);b[k].classList.toggle("past",k<i)}
    bar.querySelector("#sne-prev").disabled=i===0; bar.querySelector("#sne-next").disabled=i===N-1;
    info.innerHTML=i===0?"<b>表紙</b>":i===N-1?"<b>完了</b>":"<b>"+i+" / "+(N-2)+"</b>　"+esc(cur.getAttribute("data-title")).slice(0,16);
    var hash=(i===0)?"":(i===N-1?"#end":"#"+cur.id);
    try{history.replaceState(null,"",location.pathname+location.search+hash)}catch(e){}
    syncToc();
    window.dispatchEvent(new Event("sne:slide"));
  }
  state.goId=function(id){var i=slides.indexOf(document.getElementById(id)); if(i>=0)show(i)};
  bar.querySelector("#sne-prev").addEventListener("click",function(){show(idx-1)});
  bar.querySelector("#sne-next").addEventListener("click",function(){show(idx+1)});
  cover.querySelector("#sne-start").addEventListener("click",function(){show(1)});

  // ---- キー操作 ----
  addEventListener("keydown",function(e){
    var t=e.target, tag=t&&t.tagName;
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    if(over.classList.contains("on")){if(e.key==="Escape"||e.key==="o"||e.key==="O"){e.preventDefault();setOver(false)}return}
    if(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT"||(t&&t.isContentEditable)) return;
    if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault();show(idx+1)}
    else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();show(idx-1)}
    else if(e.key==="Home"){e.preventDefault();show(0)}
    else if(e.key==="End"){e.preventDefault();show(N-1)}
    else if(e.key==="o"||e.key==="O"){setOver(true)}
  });

  // ---- 初期表示：ハッシュ（#s9／#end）があればそこから ----
  function fromHash(){
    var h=location.hash.slice(1);
    if(h==="end") return N-1;
    var i=slides.indexOf(document.getElementById(h));
    return i>0?i:0;
  }
  show(fromHash(),true);
  addEventListener("hashchange",function(){show(fromHash())});
})();
