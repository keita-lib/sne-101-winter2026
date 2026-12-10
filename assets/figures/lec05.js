// 第5講 精密アンカリング：表紙の図、各節の図、数式（KaTeX）
(function(){
  var U=SneFig.u, f=U.f, t=U.t, svg=U.svg, INK=U.INK, MUT=U.MUT, ACC=U.ACC, GRID=U.GRID;

  // 表紙：粗い目盛と細かい目盛。15,000 と 14,980 は、細かい目盛で初めて区別できる
  function cover(){
    var a=function(v){return 40+(v-14000)/2000*480}, b=function(v){return 40+(v-14950)/100*480};
    var CC="currentColor", s="", v, i;
    s+=t(40,36,"目盛 500万円（粗い）",{size:17,fill:CC});
    s+='<line x1="40" x2="520" y1="80" y2="80" stroke="'+CC+'" stroke-width="2" opacity=".7"/>';
    [14000,14500,15000,15500,16000].forEach(function(x){
      s+='<line x1="'+a(x)+'" x2="'+a(x)+'" y1="70" y2="90" stroke="'+CC+'" stroke-width="2" opacity=".7"/>'+t(a(x),112,f(x),{anchor:"middle",size:14,fill:CC});
    });
    s+='<rect x="'+a(14950)+'" y="62" width="'+(a(15050)-a(14950))+'" height="36" rx="4" style="fill:var(--lt);opacity:.35;stroke:var(--lt)" stroke-width="1.5"/>';
    s+='<line x1="'+a(14950)+'" y1="98" x2="40" y2="214" style="stroke:var(--lt)" stroke-dasharray="5 5" opacity=".7"/>'+
       '<line x1="'+a(15050)+'" y1="98" x2="520" y2="214" style="stroke:var(--lt)" stroke-dasharray="5 5" opacity=".7"/>';
    s+=t(40,206,"拡大：目盛 10万円（細かい）",{size:17,fill:CC});
    s+='<line x1="40" x2="520" y1="262" y2="262" stroke="'+CC+'" stroke-width="2"/>';
    for(v=14950;v<=15050;v+=10){
      var major=(v%50===0);
      s+='<line x1="'+b(v)+'" x2="'+b(v)+'" y1="'+(major?250:255)+'" y2="'+(major?274:269)+'" stroke="'+CC+'" stroke-width="'+(major?2:1.5)+'" opacity="'+(major?1:.7)+'"/>';
      if(major) s+=t(b(v),294,f(v),{anchor:"middle",size:14,fill:CC});
    }
    s+='<circle cx="'+b(15000)+'" cy="262" r="10" fill="none" stroke="'+CC+'" stroke-width="3"/>'+t(b(15000),236,"15,000　丸め",{anchor:"middle",size:14,fill:CC});
    s+='<circle cx="'+b(14980)+'" cy="262" r="10" style="fill:var(--lt)"/>'+t(b(14980),236,"14,980　精密",{anchor:"middle",size:14,fill:"var(--lt)",bold:1});
    s+=t(280,352,"細かい数字は、根拠があるように見える",{anchor:"middle",size:20,fill:CC,bold:1});
    s+=t(280,384,"精度 ≠ 正確度",{anchor:"middle",size:14,fill:"var(--lt)"});
    return svg(560,410,s,"目盛の粗さと細かさの比較");
  }

  // s3：細かいが不正確（本文の例：真の原価1億円に対し1億1,283万7,420円）
  function figS3(box){
    var X=function(v){return 30+(v-9500)/2500*460}, tr=10000, es=11283.742, s="";
    s+='<line x1="30" x2="490" y1="150" y2="150" stroke="'+MUT+'" stroke-width="2"/>';
    [10000,11000,12000].forEach(function(v){s+='<line x1="'+X(v)+'" x2="'+X(v)+'" y1="144" y2="156" stroke="'+MUT+'"/>'+t(X(v),174,f(v)+(v===12000?"万円":""),{anchor:v===12000?"end":"middle",size:12,fill:MUT})});
    s+='<line x1="'+X(tr)+'" x2="'+X(tr)+'" y1="80" y2="150" stroke="'+U.GOOD+'" stroke-width="3" stroke-dasharray="6 4"/>'+t(X(tr),66,"真の原価 1億円",{anchor:"middle",size:14,bold:1,fill:U.GOOD});
    s+='<circle cx="'+X(es)+'" cy="150" r="9" style="fill:'+ACC+'"/><line x1="'+X(es)+'" x2="'+X(es)+'" y1="92" y2="141" style="stroke:'+ACC+'" stroke-width="2"/>'+t(X(es),82,"推定 1億1,283万7,420円",{anchor:"middle",size:14,bold:1,fill:U.ACCS});
    s+='<path d="M'+X(tr)+' 204 H'+X(es)+'" stroke="'+U.BAD+'" stroke-width="2.5"/><path d="M'+X(tr)+' 198 V210 M'+X(es)+' 198 V210" stroke="'+U.BAD+'" stroke-width="2.5"/>'+t((X(tr)+X(es))/2,228,"誤差 約"+f(es-tr,0)+"万円",{anchor:"middle",size:14,bold:1,fill:U.BAD});
    // 2つの尺度（定性的）
    function meter(y,label,frac,col){return t(30,y,label,{size:13})+'<rect x="230" y="'+(y-13)+'" width="260" height="14" rx="7" fill="#e2eaef"/><rect x="230" y="'+(y-13)+'" width="'+(260*frac)+'" height="14" rx="7" style="fill:'+col+'"/>'}
    s+=meter(276,"精度（表示の細かさ）",.95,ACC)+meter(306,"正確度（基準値との近さ）",.22,U.BAD);
    box.innerHTML=svg(520,326,s,"細かいが不正確な推定値の図");
  }

  // s4：丸め提示と精密提示の調整幅（教育用の仮想例）
  function figS4(box){
    var X=function(v){return 30+(v-13600)/1600*460}, s="";
    function row(y,name,init,counter){
      var d=init-counter, x1=X(init), x2=X(counter);
      return t(30,y-38,name,{size:14,bold:1})+
        '<line x1="'+x2+'" x2="'+x1+'" y1="'+y+'" y2="'+y+'" stroke="'+GRID+'" stroke-width="10" stroke-linecap="round"/>'+
        '<line x1="'+x1+'" x2="'+(x2+9)+'" y1="'+y+'" y2="'+y+'" style="stroke:'+ACC+'" stroke-width="3"/>'+
        '<path d="M'+(x2+9)+' '+y+' l9 -6 v12z" style="fill:'+ACC+'"/>'+
        '<circle cx="'+x1+'" cy="'+y+'" r="9" fill="'+INK+'"/>'+t(x1,y-18,f(init),{anchor:"middle",size:13,bold:1})+
        '<circle cx="'+x2+'" cy="'+y+'" r="9" style="fill:'+ACC+'"/>'+t(x2,y+30,f(counter),{anchor:"middle",size:13,bold:1,fill:U.ACCS})+
        '<path d="M'+x2+' '+(y-54)+' H'+x1+'" stroke="'+U.WARN+'" stroke-width="2"/><path d="M'+x2+' '+(y-59)+' v10 M'+x1+' '+(y-59)+' v10" stroke="'+U.WARN+'" stroke-width="2"/>'+
        t((x1+x2)/2,y-62,"調整幅 "+f(d),{anchor:"middle",size:14,bold:1,fill:U.WARN});
    }
    s+=row(120,"丸め提示",15000,13800)+row(240,"精密提示",14980,14380);
    s+='<line x1="30" x2="490" y1="288" y2="288" stroke="'+MUT+'"/>';
    [13800,14400,15000].forEach(function(v){s+='<line x1="'+X(v)+'" x2="'+X(v)+'" y1="284" y2="292" stroke="'+MUT+'"/>'+t(X(v),310,f(v),{anchor:"middle",size:12,fill:MUT})});
    s+=t(30,334,"単位：万円",{size:12,fill:MUT})+'<circle cx="250" cy="329" r="6" fill="'+INK+'"/>'+t(262,334,"初回提示",{size:12,fill:MUT})+'<circle cx="352" cy="329" r="6" style="fill:'+ACC+'"/>'+t(364,334,"対抗提示",{size:12,fill:MUT});
    box.innerHTML=svg(520,342,s,"丸め提示と精密提示の調整幅の比較");
  }

  // s5：調整単位 Δ と調整回数 n（入力に連動）
  function figS5(box){
    function draw(){
      var A=15000, D=U.num("step"), n=U.num("n"); if(!(D>0)) return;
      var J=A-n*D, lo=Math.floor(Math.min(13000,J-300)/500)*500, hi=15200;
      var X=function(v){return 30+(v-lo)/(hi-lo)*460}, s="", k;
      s+='<line x1="30" x2="490" y1="130" y2="130" stroke="'+MUT+'" stroke-width="2"/>';
      var tick=(hi-lo>3500)?1000:500;
      for(var v=Math.ceil(lo/tick)*tick;v<=hi;v+=tick) s+='<line x1="'+X(v)+'" x2="'+X(v)+'" y1="124" y2="136" stroke="'+MUT+'"/>'+t(X(v),156,f(v),{anchor:"middle",size:12,fill:MUT});
      for(k=1;k<=n;k++){
        var x1=X(A-(k-1)*D), x2=X(A-k*D), xm=(x1+x2)/2;
        s+='<path d="M'+x1+' 124 Q'+xm+' '+(124-Math.min(46,10+Math.abs(x1-x2)*.35))+' '+x2+' 124" fill="none" style="stroke:'+ACC+'" stroke-width="2"/>';
        if(k<n) s+='<circle cx="'+x2+'" cy="130" r="3.5" style="fill:'+ACC+'"/>';
      }
      s+='<circle cx="'+X(A)+'" cy="130" r="9" fill="'+INK+'"/>'+t(X(A),104,"提示 A",{anchor:"middle",size:13,bold:1});
      s+='<circle cx="'+X(J)+'" cy="130" r="10" style="fill:'+ACC+'"/>'+t(X(J),104,"対抗 J",{anchor:"middle",size:13,bold:1,fill:U.ACCS});
      if(n>0){
        s+='<path d="M'+X(J)+' 184 H'+X(A)+'" stroke="'+U.WARN+'" stroke-width="2.5"/><path d="M'+X(J)+' 178 v12 M'+X(A)+' 178 v12" stroke="'+U.WARN+'" stroke-width="2.5"/>';
        s+=t((X(J)+X(A))/2,210,"D = nΔ = "+f(n*D)+" 万円",{anchor:"middle",size:14,bold:1,fill:U.WARN});
      }
      s+=t(260,246,"J = "+f(J)+" 万円（Δ = "+f(D)+"、n = "+n+"）",{anchor:"middle",size:15,bold:1});
      box.innerHTML=svg(520,262,s,"調整単位と調整回数による対抗提示の位置");
    }
    draw(); U.on(["step","n"],draw);
  }

  // s9：原価の積み上げと、必要価格の分布（スライダーに連動）
  function figS9(box){
    var means=[3800,2200,1400,1650,1250,180], names=["材料","加工","設計","組立","現地","他"];
    function draw(){
      var ss=[0,1,2,3,4,5].map(function(i){return U.num("sig"+i)}), rho=U.num("rho")/100, g=U.num("margin")/100;
      if(ss.some(isNaN)||isNaN(rho)||isNaN(g)||g>=0.95) return;
      var sum2=ss.reduce(function(a,x){return a+x*x},0), sum1=ss.reduce(function(a,x){return a+x},0);
      var sd=Math.sqrt((1-rho)*sum2+rho*sum1*sum1), C=means.reduce(function(a,x){return a+x},0);
      var P=C/(1-g), sP=sd/(1-g), lo=P-1.96*sP, hi=P+1.96*sP, s="", x=20, i;
      s+=t(20,22,"原価の内訳（期待原価の合計 "+f(C)+" 万円）",{size:14,bold:1});
      means.forEach(function(m,k){
        var w=m/C*480, op=(0.4+0.6*(k/5)).toFixed(2);
        s+='<rect x="'+x.toFixed(1)+'" y="34" width="'+(w-2).toFixed(1)+'" height="40" rx="6" style="fill:'+ACC+';opacity:'+op+'"/>';
        if(w>52) s+=t((x+(w-2)/2).toFixed(1),59,names[k],{anchor:"middle",size:13,fill:"#fff",bold:1});
        x+=w;
      });
      // 必要価格の分布
      var mu=P, sg=Math.max(sP,1e-6), a=mu-4*sg, b=mu+4*sg, X=function(v){return 30+(v-a)/(b-a)*460}, base=250, H=120, pts=[], sh=[];
      for(i=0;i<=120;i++){var v=a+(b-a)*i/120, y=base-H*Math.exp(-0.5*Math.pow((v-mu)/sg,2)); pts.push(X(v).toFixed(1)+","+y.toFixed(1)); if(v>=lo&&v<=hi) sh.push(X(v).toFixed(1)+","+y.toFixed(1))}
      s+=t(20,118,"必要価格の分布（原価 ÷ (1 − g)）",{size:14,bold:1});
      if(sh.length>1) s+='<polygon points="'+X(lo).toFixed(1)+','+base+' '+sh.join(" ")+' '+X(hi).toFixed(1)+','+base+'" style="fill:'+ACC+'" opacity=".28"/>';
      s+='<polyline points="'+pts.join(" ")+'" fill="none" style="stroke:'+ACC+'" stroke-width="3"/><line x1="30" x2="490" y1="'+base+'" y2="'+base+'" stroke="'+MUT+'"/>';
      s+='<line x1="'+X(mu)+'" x2="'+X(mu)+'" y1="'+(base-H-6)+'" y2="'+base+'" stroke="'+INK+'" stroke-dasharray="4 4"/>';
      s+=t(X(mu),base+20,"基準 "+f(P,0),{anchor:"middle",size:12,bold:1});
      s+=t(X(lo),base+20,f(lo,0),{anchor:"middle",size:12,fill:U.ACCS,bold:1})+t(X(hi),base+20,f(hi,0),{anchor:"middle",size:12,fill:U.ACCS,bold:1});
      s+=t(260,base+46,"約95%範囲　"+f(lo,0)+" 〜 "+f(hi,0)+" 万円（原価標準偏差 "+f(sd,0)+"）",{anchor:"middle",size:13,fill:MUT});
      box.innerHTML=svg(520,310,s,"原価の内訳と必要価格の分布");
    }
    draw(); U.on(["sig0","sig1","sig2","sig3","sig4","sig5","rho","margin"],draw);
  }

  // s12：期待粗利益の比較（スライダーに連動）
  function figS12(box){
    var names=["概算","適度な精密","過剰精密"], price=[14300,14600,14700];
    function draw(){
      var vals=[0,1,2].map(function(i){return U.num("en"+i)*U.num("cl"+i)/10000*(price[i]-10480)-100});
      if(vals.some(isNaN)) return;
      var mx=Math.max.apply(null,vals), mn=Math.min.apply(null,vals), lo=Math.min(0,mn), hi=Math.max(mx,1)*1.12;
      var X=function(v){return 150+(v-lo)/(hi-lo)*330}, s="", best=vals.indexOf(mx);
      s+=t(20,24,"期待粗利益（万円）",{size:14,bold:1});
      vals.forEach(function(v,i){
        var y=60+i*80, x0=X(0), x1=X(v), col=(i===best)?ACC:"#a9bcc9";
        s+=t(20,y+14,names[i],{size:14,bold:1})+t(20,y+34,"参加 "+f(U.num("en"+i),0)+"% × 成約 "+f(U.num("cl"+i),0)+"%",{size:11,fill:MUT});
        s+='<rect x="'+Math.min(x0,x1)+'" y="'+y+'" width="'+Math.max(2,Math.abs(x1-x0))+'" height="30" rx="7" style="fill:'+(v<0?U.BAD:col)+'"/>';
        s+=t(x1+(v>=0?8:-8),y+21,f(v,0),{size:14,bold:1,anchor:v>=0?"start":"end",fill:(i===best)?U.ACCS:INK});
      });
      s+='<line x1="'+X(0)+'" x2="'+X(0)+'" y1="44" y2="290" stroke="'+MUT+'"/>';
      s+=t(260,316,"E = 参加率 × 成約率 ×（成約価格 − 原価10,480）− 営業費100",{anchor:"middle",size:12,fill:MUT});
      box.innerHTML=svg(520,330,s,"戦略ごとの期待粗利益の棒グラフ");
    }
    draw(); U.on(["en0","cl0","en1","cl1","en2","cl2"],draw);
  }

  SneFig[5]={
    cover:cover, coverLabel:"粗い目盛と細かい目盛で見た 15,000 と 14,980",
    fig:{s1:U.timeBar,s3:figS3,s4:figS4,s5:figS5,s9:figS9,s12:figS12},
    inline:{
      s5:[["Δ","\\Delta"],["A=15,000","A=15{,}000"]],
      s7:[["N=1,580","N=1{,}580"]],
      s8:[["z=","z="],["e=","e="],["r=","r="],["V=13,500","V=13{,}500"],["A=15,000","A=15{,}000"],["z=0.6","z=0.6"],["k=log10(|A|/Δ)","k=\\log_{10}\\!\\left(|A|/\\Delta\\right)"],["A=15,000","A=15{,}000"],["Δ=100","\\Delta=100"],["k≈2.176","k\\approx 2.176"]],
      s9:[["ρ","\\rho"],["(1−ρ)Σσᵢ²+ρ(Σσᵢ)²","(1-\\rho)\\sum_i\\sigma_i^{2}+\\rho\\left(\\sum_i\\sigma_i\\right)^{2}"],["±1.96σ","\\pm 1.96\\,\\sigma"]],
      s12:[["C=10,480","C=10{,}480"],["B=100","B=100"]]
    },
    plain:{
 "s3": {
  "like": "体重計が 65.372 kg と表示しても、その体重計の誤差が ±1 kg なら、小数点以下の数字は当てになりません。細かく書いてあることと、正しいことは別の話です。",
  "terms": [
   [
    "数値精度",
    "数字をどこまで細かく書くか（ものさしの目盛りの細かさ）"
   ],
   [
    "正確度",
    "本当の値にどれだけ近いか"
   ],
   [
    "偽精度",
    "根拠がないのに細かい数字を出して、正確そうに見せてしまうこと"
   ],
   [
    "有効桁数",
    "信頼してよい数字の桁数"
   ],
   [
    "不確実性",
    "見積りにどうしても残る「ブレ」"
   ]
  ],
  "why": "見積りを出すとき、「14,980万円」と細かく書くか「約1.5億円」と書くかで迷います。数字の細かさが何を意味するのかが曖昧なままだと、どちらにするか判断できません。",
  "can": "「細かい」と「正しい」を区別でき、見積りの数字をどこまで細かく書いてよいかを、理由をつけて説明できるようになります。"
 },
 "s4": {
  "like": "お店で「約1万5千円」より「14,980円」と書かれているほうが、細かく計算して出した値段に見えて、値引きを頼みにくくなります。",
  "terms": [
   [
    "アンカリング",
    "最初に聞いた数字が基準（錨）になり、その後の判断が引っ張られること"
   ],
   [
    "調整幅",
    "最初の数字から、どれだけ修正（値引き）するか"
   ],
   [
    "媒介",
    "間に挟まって効果を伝える要因。「細かい数字 → 詳しい人だと感じる → 値引きが小さくなる」の「詳しい人だと感じる」の部分"
   ]
  ],
  "why": "同じ内容の見積りでも、数字の細かさだけで、相手の値引きの頼み方が変わることが、研究で報告されています。知らないと、意図せず大きな値引きを許してしまいます。",
  "can": "細かい数字が相手にどう受け取られるか、その理由は何かを説明でき、自分の見積りでの値引き幅の違いを予想できるようになります。"
 },
 "s5": {
  "like": "ものさしの目盛りが 1 cm 刻みなら大きく動かせますが、1 mm 刻みだと 1 目盛りずつ小さくしか動かせません。細かい数字は、頭の中のものさしを細かくします。",
  "terms": [
   [
    "心理的数直線",
    "頭の中に思い浮かべる、数字の目盛り"
   ],
   [
    "Δ（デルタ）",
    "1 回の調整で動かす大きさ（1 目盛りの幅）"
   ],
   [
    "n",
    "調整を何回行うか。J は、最初の数字 A から n×Δ だけ下げた値"
   ]
  ],
  "why": "前の節の現象は、別の見方でも説明できます。理由が二つ分かっていると、場面に合わせて対策を選べます。",
  "can": "数字の細かさが値引きの「刻み」を小さくする仕組みを、式を使って説明できるようになります。"
 },
 "s6": {
  "like": "同じ細かい見積りでも、素人は「しっかり計算している」と感じ、詳しい人は「ここまで細かいのは不自然」と感じることがあります。見る人の経験で評価が逆になります。",
  "terms": [
   [
    "過剰精密性効果",
    "必要以上に細かい数字を出すと、かえって信頼を失うこと"
   ],
   [
    "逆U字型",
    "増やすと最初は良くなり、ある点を超えると悪くなる、山の形の関係"
   ],
   [
    "専門家／非専門家",
    "その分野の取引に慣れている人／慣れていない人"
   ]
  ],
  "why": "細かい数字は、いつも有利とは限りません。相手が詳しい人だと逆効果になることがあり、相手によって見せ方を変える必要があります。",
  "can": "相手が素人か専門家かで効果が変わることを説明でき、根拠を添えて逆効果を和らげる方法を言えるようになります。"
 },
 "s7": {
  "like": "値札があまりに細かいと、「この店は値引きしてくれなさそうだ」と感じて、そもそも交渉しようとしなくなります。",
  "terms": [
   [
    "交渉参加障壁",
    "交渉の席につく前に、相手が諦めてしまう壁"
   ],
   [
    "柔軟性",
    "条件に応じて、内容や価格を変えてもらえる余地"
   ]
  ],
  "why": "見積りが細かすぎると、相手が交渉そのものをやめてしまうことがあります。交渉の機会を失えば、価格の工夫は意味を持ちません。",
  "can": "初めての客にも交渉の席についてもらいやすい、見積りの伝え方ができるようになります。"
 },
 "s8": {
  "like": "相手の数字に引っ張られる強さを「引力」と考えます。引力が 0 なら自分の見立てのまま、1 なら相手の数字そのものになります。",
  "terms": [
   [
    "モデル",
    "現象を単純な式で表したもの。ここでは講師が教育用に作った仮の式で、実験から求めた値ではありません"
   ],
   [
    "λ（ラムダ）",
    "相手の数字にどれだけ引っ張られるか（0〜1）。専門性や根拠で変わると仮定している"
   ],
   [
    "ε（イプシロン）",
    "式で説明しきれない小さなズレ"
   ],
   [
    "log10（常用対数）",
    "10 を何回掛けると、その数になるか。おおよその桁数を表す"
   ]
  ],
  "why": "ここまでは言葉での説明でした。数字で扱えるようにすると、条件を変えたときの影響を、実際に確かめられます。",
  "can": "精度・専門性・根拠が、相手の数字に引っ張られる強さをどう変えるかを、式とスライダーで確かめられるようになります。"
 },
 "s9": {
  "like": "旅行の所要時間を区間ごとに見積もると、各区間の遅れが合わさって全体の遅れ幅になります。渋滞のように全区間が同時に遅れるなら、全体のブレはもっと大きくなります。",
  "terms": [
   [
    "標準偏差 σ",
    "ばらつきの大きさ。「予想から±どれくらい外れそうか」"
   ],
   [
    "分散",
    "標準偏差を2乗したもの"
   ],
   [
    "相関 ρ（ロー）",
    "一緒に増減する度合い（−1〜1）。1 に近いほど同時に動く"
   ],
   [
    "粗利率 g",
    "売値のうち、利益になる割合。売値 P ＝ 原価 C ÷（1−g）"
   ],
   [
    "約95%範囲",
    "ほぼ95%の確率で、この幅に収まる"
   ]
  ],
  "why": "見積価格は原価から作ります。原価には必ずブレがあり、そのブレが価格にどう伝わるかが分からないと、「どこまで細かく書いてよいか」を決められません。",
  "can": "原価の各項目のブレから、必要な価格の幅を計算できるようになります。"
 },
 "s10": {
  "like": "メニューの値段は、確定しているときだけ「1,480円」と細かく書き、まだ決まっていないときは「約1,500円」と書きます。見積りが進んで内容が固まるほど、数字を細かくします。",
  "terms": [
   [
    "有効桁数設計",
    "どこまで細かい数字で書いてよいかを、段階ごとに決めること"
   ],
   [
    "丸め",
    "端数を、切りのよい数字にそろえること"
   ],
   [
    "最近接丸め",
    "いちばん近い切りのよい数字にする丸め方"
   ]
  ],
  "why": "ここまでの知識を、実際の見積書に使える形にします。どの段階で、どこまで細かく書くかが決まっていないと、現場で判断がぶれます。",
  "can": "見積りの段階（構想から契約まで）ごとに、価格の細かさを決められるようになります。"
 },
 "s11": {
  "like": "値引きを求められたとき、すぐ金額で応じずに、数字の内訳と、比べる条件の両方を確認します。条件が違えば、金額を比べても意味がないからです。",
  "terms": [
   [
    "対抗アンカリング",
    "相手の最初の数字に、根拠のある自分の数字で応じること"
   ],
   [
    "TCO",
    "導入してから使い終えるまでにかかる総費用"
   ],
   [
    "留保価格",
    "これ以上は譲れない、という限界の価格"
   ]
  ],
  "why": "実際の交渉では、購買・技術・財務など立場の違う相手がいて、値引きの要求も来ます。その場で何を言うかを決めておかないと、数字の根拠を答えられません。",
  "can": "相手の立場に合わせた出し方と、他社の数字を示されたときの返し方を、言えるようになります。"
 },
 "s12": {
  "like": "ケーキの値段を上げると、1個あたりの儲けは増えます。しかし買う人が減りすぎると、全体の儲けは減ります。",
  "terms": [
   [
    "期待利益",
    "起こりうる結果を、確率で重みづけして平均した利益"
   ],
   [
    "参加率",
    "交渉の席についてくれる確率"
   ],
   [
    "成約率",
    "席についた後に、契約まで進む確率"
   ],
   [
    "選択バイアス",
    "うまくいった場合だけを見て、全体を見誤ること"
   ]
  ],
  "why": "細かい数字で高く売れても、交渉に来る客が減れば、全体の利益は下がります。最終的な目的は利益なので、数字の出し方は利益で比べる必要があります。",
  "can": "交渉の席につく確率と、契約に進む確率を分けて、三つの出し方を期待利益で比べられるようになります。"
 }
},
    caption:{
      s1:{title:"時間配分",note:"活動ごとの標準時間。合計180分。"},
      s3:{title:"精度と正確度は別のもの",note:"本文の例の数値を用いた図。尺度（メーター）の長さは定性的な表現。"},
      s4:{title:"精密提示で調整幅が縮む",note:"教育用の仮想例。原著の実測値ではない。"},
      s5:{title:"調整単位と調整回数",note:"nが一定という仮定は説明用であり、実証された一般則ではない。"},
      s9:{title:"原価の積み上げと必要価格の幅",note:"ρ（共通相関）と g（粗利率）、各標準偏差のスライダーに連動する。正規分布を仮定した概念図。"},
      s6:{title:"専門性と精度の関係（概念図）"},
      s8:{title:"感応度モデルの曲線",note:"青：非専門家、橙：専門家、緑：設定した条件。スライダーに連動する。"},
      s12:{title:"期待粗利益の比較",note:"確率と成約価格は仮定であり、研究から推定した値ではない。"}
    },
    tex:{
      s5:[["D = n\\Delta \\;/\\; J = A - n\\Delta"]],
      s8:[["J = V + \\lambda\\,(A-V) + \\varepsilon","\\lambda = (1-e)(0.2+0.4z)","\\qquad + e\\left[\\,0.2+1.2z-(1-0.35r)\\,z^{2}\\,\\right]"]],
      s9:[["C = \\sum C_i","\\mathrm{Var}(C) = \\sum \\sigma_i^{2} + 2\\sum \\mathrm{Cov}(C_i,C_j)","P = \\dfrac{C}{1-g},\\quad \\sigma_P = \\dfrac{\\sigma_C}{1-g}"]],
      s10:[["P_{\\text{表示}} = \\Delta \\times \\mathrm{round}\\!\\left(P_{\\text{基準}}/\\Delta\\right)","\\text{丸め誤差} \\le \\Delta/2\\quad\\text{（最近接丸め）}"]],
      s12:[["E = q_{\\text{entry}} \\times q_{\\text{close}\\mid\\text{entry}} \\times (m - C) - B"]]
    }
  };
  Object.assign(SneFig[5].plain,{"s2": {"why": "講義の前に、自分が数字の細かさをどう受け取るかを、体験しておきます。体験が先にあると、あとの理論が自分のこととして理解できます。", "can": "丸い数字と細かい数字で、自分の判断がどう変わるかを、確かめられるようになります。", "like": "「15,000円」と「14,980円」と言われると、後者の方が、根拠があるように感じる人がいます。", "terms": [["精密", "数字が細かいこと。正確とは別"]]}, "s13": {"why": "ここまでの道具を、一つの価格交渉で使い切る練習です。道具は、組み合わせて使うことで、はじめて役に立ちます。", "can": "原価の計算、目標価格と下限、提示の細かさ、相手への質問を、一つの案件で通して設計できるようになります。", "like": "家の購入で、予算・相場・交渉の順序を、全部まとめて考えるのと同じです。", "terms": []}, "s14": {"why": "理論が本当に効くかは、実験で確かめるしかありません。ただし、実際の顧客で試すのは危険なので、まず模擬の交渉で確かめます。", "can": "精度・専門性・根拠の違いを比べる実験を、偏りなく設計し、結果を正しく読めるようになります。", "like": "新しい料理の味を、本番の客に出す前に、家族で試食して確かめるのと同じです。", "terms": [["無作為割付", "偶然によって、グループ分けを決めること"], ["選択バイアス", "成約した人だけを見ることで生じる偏り"]]}});
})();
