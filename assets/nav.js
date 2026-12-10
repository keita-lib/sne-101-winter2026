// 講義ページ共通ナビ：戻る・前後移動・読了（手動／自動）・続きから再開・クイズ得点の記録
// 依存：assets/lectures.js（講義データ）、assets/store.js（保存）
(function(){
  var D=window.SNE, S=window.SneStore; if(!D||!S) return;
  var m=location.pathname.match(/Lecture(\d\d)\.html/); if(!m) return;
  var n=parseInt(m[1],10), L=D.lectures;

  // ---- サイドバー上部に一覧への戻りリンク ----
  var brand=document.querySelector("aside .brand");
  if(brand){
    var a=document.createElement("a");
    a.className="sne-back"; a.href="./"; a.textContent="← 講義一覧";
    brand.parentNode.insertBefore(a,brand);
  }

  var main=document.querySelector("main"); if(!main) return;
  var sections=[].slice.call(main.querySelectorAll("section[id]"));
  function secTitle(s){var h=s.querySelector("h2");return h?h.textContent.trim():""}

  // ---- toast ----
  var toastEl=null,toastTimer=null;
  function toast(html,ms){
    if(!toastEl){toastEl=document.createElement("div");toastEl.className="sne-toast";toastEl.setAttribute("role","status");document.body.appendChild(toastEl)}
    toastEl.innerHTML=html; toastEl.classList.add("show");
    clearTimeout(toastTimer); toastTimer=setTimeout(function(){toastEl.classList.remove("show")},ms||9000);
    return toastEl;
  }

  // ---- 末尾：読了ボタン・前後移動 ----
  var box=document.createElement("nav");
  box.className="sne-pager"; box.setAttribute("aria-label","講義の移動");
  function card(l,cls,label){
    if(!l) return '<span class="sne-card empty"></span>';
    return '<a class="sne-card '+cls+'" href="'+l.f+'"><small>'+label+' / 第'+l.n+'講</small><strong>'+l.t+'</strong></a>';
  }
  box.innerHTML='<button class="sne-done" type="button" aria-pressed="false"></button>'+
    '<div class="sne-row">'+card(L[n-2],"prev","前の講義")+card(L[n],"next","次の講義")+'</div>'+
    '<a class="sne-card" href="./" style="text-align:center"><strong>講義一覧に戻る</strong></a>';
  main.appendChild(box);
  var btn=box.querySelector(".sne-done");
  function paint(){
    var on=S.isDone(n);
    btn.setAttribute("aria-pressed",on);
    btn.textContent=on?"読了済み（クリックで取り消し）":"この講義を読了にする";
  }
  btn.addEventListener("click",function(){S.setDone(n,!S.isDone(n),true);paint()});
  paint();

  // ---- 先頭へ戻る ----
  var top=document.createElement("button");
  top.className="sne-top"; top.type="button"; top.setAttribute("aria-label","ページ先頭へ"); top.textContent="↑";
  top.onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};
  document.body.appendChild(top);

  // ---- 読書位置の記録・自動読了 ----
  var visited={}, dwell={}, ticking=false, saveTimer=null, lastIdx=-1, savedCnt=0;
  (function(){var p=S.prog()[n];if(p&&p.v)p.v.forEach(function(i){visited[i]=true});savedCnt=Object.keys(visited).length})();
  function saveProg(idx){
    S.setProg(n,{id:sections[idx].id,idx:idx,total:sections.length,title:secTitle(sections[idx]),v:Object.keys(visited).map(Number),t:Date.now()});
    savedCnt=Object.keys(visited).length;
  }
  var DWELL_MS=1500; // 節が画面内に累計この時間とどまったら「読んだ」とみなす（スムーズスクロールの通過では満たさない）
  function stageOn(){return !!(window.SneStage&&window.SneStage.on)}
  function farEnough(){return stageOn()?window.SneStage.idx>=2:window.scrollY>=300}
  function inView(i,s){
    if(stageOn()) return i===window.SneStage.idx-1;
    var r=s.getBoundingClientRect();
    return r.top<window.innerHeight*0.8&&r.bottom>0;
  }
  function currentIndex(){
    if(stageOn()) return Math.max(0,Math.min(sections.length-1,window.SneStage.idx-1));
    var idx=0;
    for(var i=0;i<sections.length;i++){
      if(sections[i].getBoundingClientRect().top<=140) idx=i;
    }
    return idx;
  }
  function atBottom(){
    if(stageOn()) return window.SneStage.idx>=window.SneStage.count-1;
    return window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-80;
  }
  function track(){
    ticking=false;
    top.classList.toggle("show",window.scrollY>900);
    if(!sections.length) return;
    var idx=atBottom()?sections.length-1:currentIndex();
    if(idx!==lastIdx){
      lastIdx=idx;
      clearTimeout(saveTimer);
      saveTimer=setTimeout(function(){
        if(!farEnough()) return; // 先頭付近では上書きしない（再開位置を失わないため）
        saveProg(idx);
      },400);
    }
    // 自動読了：最終節に到達し、8割以上の節を実際に通過している
    if(atBottom()&&!S.isDone(n)&&!S.optedOut(n)){
      var cnt=Object.keys(visited).length;
      if(cnt>=Math.ceil(sections.length*0.8)){
        S.setDone(n,true,false); paint();
        var t=toast('最後まで読んだので「読了」にしました。<button type="button" class="sne-undo">取り消す</button>',7000);
        var u=t.querySelector(".sne-undo");
        if(u)u.onclick=function(){S.setDone(n,false,true);paint();toastEl.classList.remove("show")};
      }
    }
  }
  // 画面内にある節の滞在時間を数える（タブが見えている間だけ）
  setInterval(function(){
    if(document.hidden||!sections.length) return;
    sections.forEach(function(s,i){
      if(inView(i,s)){
        dwell[i]=(dwell[i]||0)+500;
        if(dwell[i]>=DWELL_MS) visited[i]=true;
      }
    });
    if(farEnough()&&Object.keys(visited).length!==savedCnt){saveProg(atBottom()?sections.length-1:currentIndex())}
    if(!ticking){ticking=true;requestAnimationFrame(track)}
  },500);
  addEventListener("sne:slide",function(){if(!ticking){ticking=true;requestAnimationFrame(track)}});
  addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(track)}},{passive:true});
  addEventListener("pagehide",function(){
    if(farEnough()&&sections.length){
      var idx=atBottom()?sections.length-1:currentIndex();
      saveProg(idx);
    }
  });

  // ---- 続きから再開の案内 ----
  setTimeout(function(){
    var p=S.prog()[n];
    if(!p||location.hash||(stageOn()?window.SneStage.idx>1:window.scrollY>300)||S.isDone(n)) return;
    if(p.idx<1||p.idx>=sections.length-1) return;
    var target=document.getElementById(p.id); if(!target) return;
    var t=toast('前回は「'+p.title+'」まで読んでいます。<button type="button" class="sne-go">続きから読む</button><button type="button" class="sne-x" aria-label="閉じる">閉じる</button>',14000);
    t.querySelector(".sne-go").onclick=function(){
      if(stageOn()) window.SneStage.goId(p.id); else target.scrollIntoView({behavior:"smooth",block:"start"});
      toastEl.classList.remove("show");
    };
    t.querySelector(".sne-x").onclick=function(){toastEl.classList.remove("show")};
  },700);

  // ---- クイズ得点の記録 ----
  // 講義ごとにクイズの実装が異なるため、採点後に「正解／不正解／正答」で始まる解説行を数える。
  (function(){
    var root=document.getElementById("quiz")||document.getElementById("exam");
    if(!root) return;
    var sec=root.closest("section")||root;
    function read(){
      var ok=0,total=0;
      [].slice.call(sec.querySelectorAll("*")).forEach(function(el){
        if(el.children.length) return;
        var t=(el.textContent||"").trim();
        if(/^(不正解|正答)/.test(t)) total++;
        else if(/^正解/.test(t)){ok++;total++}
      });
      if(total>=5){
        S.setQuiz(n,{s:ok,total:total,t:Date.now()});
        quizPaint();
      }
    }
    function later(){setTimeout(read,250);setTimeout(read,1000)}
    // 採点ボタンは講義ごとに形が違う（.grade／#grade／submit）。動的生成もあるので委譲で拾う
    document.addEventListener("click",function(e){
      var b=e.target.closest&&e.target.closest(".grade,#grade,button[type=submit]");
      if(b&&sec.contains(b)) later();
    },true);
    root.addEventListener("submit",later,true);
    if(root.form)root.form.addEventListener("submit",later,true);
  })();
  function quizPaint(){
    var q=S.quiz()[n]; if(!q) return;
    var el=document.querySelector(".sne-quizlog");
    if(!el){
      var root=document.getElementById("quiz")||document.getElementById("exam");
      if(!root) return;
      el=document.createElement("p"); el.className="sne-quizlog";
      var host=root.closest("section")||root.parentNode; host.appendChild(el);
    }
    el.textContent="記録済み：クイズ "+q.s+" / "+q.total+" 問正解（一覧ページに反映されます）";
  }
  quizPaint();

  track();
})();
