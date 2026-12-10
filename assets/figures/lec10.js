// 第10講 交渉可能領域の分析：表紙の図、各節の図、数式（KaTeX）
(function(){
  var U=SneFig.u, f=U.f, t=U.t, svg=U.svg, INK=U.INK, MUT=U.MUT, ACC=U.ACC, GRID=U.GRID;

  // 表紙：売り手の許容域（L 以上）と買い手の許容域（U 以下）の重なりが ZOPA
  function cover(){
    var X=function(v){return 40+(v-12000)/3000*480}, CC="currentColor", s="";
    var L=12500, U2=14500, P=13500;
    s+=t(40,30,"例：L = 12,500　U = 14,500（万円）",{size:16,fill:CC});
    s+='<rect x="'+X(L)+'" y="52" width="'+(X(U2)-X(L))+'" height="220" rx="10" style="fill:var(--lt);opacity:.2;stroke:var(--lt)" stroke-width="1.5" stroke-dasharray="6 5"/>';
    s+=t(40,92,"売り手：L 以上なら受ける",{size:17,fill:CC});
    s+='<rect x="'+X(L)+'" y="102" width="'+(520-X(L))+'" height="26" rx="13" fill="'+CC+'" opacity=".3"/><circle cx="'+X(L)+'" cy="115" r="10" fill="'+CC+'"/>'+t(X(L),152,"L = "+f(L),{anchor:"middle",size:15,fill:CC,bold:1});
    s+=t(40,196,"買い手：U 以下なら買う",{size:17,fill:CC});
    s+='<rect x="40" y="206" width="'+(X(U2)-40)+'" height="26" rx="13" fill="'+CC+'" opacity=".3"/><circle cx="'+X(U2)+'" cy="219" r="10" style="fill:var(--lt)"/>'+t(X(U2),256,"U = "+f(U2),{anchor:"middle",size:15,fill:"var(--lt)",bold:1});
    s+=t((X(L)+X(U2))/2,176,"ZOPA",{anchor:"middle",size:30,fill:"var(--lt)",bold:1});
    s+='<path d="M'+X(L)+' 292 H'+X(U2)+'" style="stroke:var(--lt)" stroke-width="2.5"/><path d="M'+X(L)+' 286 v12 M'+X(U2)+' 286 v12" style="stroke:var(--lt)" stroke-width="2.5"/>'+t((X(L)+X(U2))/2,320,"D = U − L = "+f(U2-L)+" 万円",{anchor:"middle",size:14,fill:CC});
    s+=t(280,368,"合意できる価格の範囲を見つける",{anchor:"middle",size:20,fill:CC,bold:1});
    s+=t(280,396,"BATNA → 留保価格 → ZOPA",{anchor:"middle",size:14,fill:"var(--lt)"});
    return svg(560,414,s,"売り手と買い手の許容範囲が重なる領域 ZOPA");
  }

  // s3：代替案件の結果分布。幅=確率、高さ=利益、面積の合計=期待値
  function figS3(box){
    function draw(){
      var p=U.num("altp")/100; if(isNaN(p)) return;
      var items=[["失注",(1-p)*.25,-200],["縮小受注",(1-p)*.75,1800],["成功",p,4000]];
      var EV=items.reduce(function(a,r){return a+r[1]*r[2]},0);
      var y0=230, k=170/4000, x=30, s="";
      items.forEach(function(r,i){
        var w=r[1]*460, h=r[2]*k, y=r[2]>=0?y0-h:y0;
        s+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+Math.max(w-3,0).toFixed(1)+'" height="'+Math.abs(h).toFixed(1)+'" rx="6" style="fill:'+(r[2]<0?U.BAD:ACC)+';opacity:'+(r[2]<0?1:(0.55+0.45*(i/2))).toFixed(2)+'"/>';
        if(w>50) s+=t((x+(w-3)/2).toFixed(1),y0+(r[2]<0?34:22),r[0]+" "+f(r[1]*100,0)+"%",{anchor:"middle",size:12,fill:INK,bold:1});
        if(w>50) s+=t((x+(w-3)/2).toFixed(1),(r[2]>=0?y-8:y0+52),f(r[2],0),{anchor:"middle",size:13,fill:(r[2]<0?U.BAD:U.ACCS),bold:1});
        x+=w;
      });
      s+='<line x1="30" x2="490" y1="'+y0+'" y2="'+y0+'" stroke="'+MUT+'"/>';
      var ye=y0-EV*k;
      s+='<line x1="30" x2="490" y1="'+ye+'" y2="'+ye+'" stroke="'+U.WARN+'" stroke-width="2.5" stroke-dasharray="7 5"/>'+t(34,ye-8,"期待値 "+f(EV,0)+" 万円",{anchor:"start",size:14,bold:1,fill:U.WARN});
      s+=t(30,22,"幅 = 確率　高さ = 利益（万円）",{size:12,fill:MUT});
      box.innerHTML=svg(520,300,s,"代替案件の結果分布と期待値");
    }
    draw(); U.on(["altp"],draw);
  }

  // s4：留保価格 L = C + A_s、U = V − A_b（本文の例）。0 を起点に積み上げる
  function figS4(box){
    var X=function(v){return 30+v/17000*460}, s="";
    var C=10500, As=2000, V=16000, Ab=1500, L=C+As, Ub=V-Ab;
    s+='<rect x="'+X(L)+'" y="56" width="'+(X(Ub)-X(L))+'" height="190" rx="10" style="fill:'+ACC+'" opacity=".16"/>'+
       '<path d="M'+X(L)+' 56 V246 M'+X(Ub)+' 56 V246" style="stroke:'+ACC+'" stroke-width="1.5" stroke-dasharray="5 4"/>';
    s+=t((X(L)+X(Ub))/2,50,"ZOPA　"+f(Ub-L)+" 万円",{anchor:"middle",size:15,bold:1,fill:U.ACCS});
    // 売り手
    s+=t(30,100,"売り手",{size:14,bold:1});
    s+='<rect x="'+X(0)+'" y="110" width="'+(X(C)-X(0)-2)+'" height="34" rx="7" fill="#a9bcc9"/>'+t((X(0)+X(C))/2,132,"増分原価 C "+f(C),{anchor:"middle",size:13,fill:"#fff",bold:1});
    s+='<rect x="'+X(C)+'" y="110" width="'+(X(L)-X(C))+'" height="34" rx="7" style="fill:'+ACC+'"/>'+t(X(C)+(X(L)-X(C))/2,132,"A<tspan dy='3' font-size='10'>s</tspan>",{anchor:"middle",size:14,fill:"#fff",bold:1});
    s+=t(X(L),166,"L = "+f(L),{anchor:"middle",size:14,bold:1});
    // 買い手
    s+=t(30,200,"買い手",{size:14,bold:1});
    s+='<rect x="'+X(0)+'" y="210" width="'+(X(Ub)-X(0)-2)+'" height="34" rx="7" fill="#a9bcc9"/>'+t((X(0)+X(Ub))/2,232,"手元に残す価値",{anchor:"middle",size:13,fill:"#fff",bold:1});
    s+='<rect x="'+X(Ub)+'" y="210" width="'+(X(V)-X(Ub))+'" height="34" rx="7" fill="url(#hatch4)"/>'+t(X(Ub)+(X(V)-X(Ub))/2,232,"A<tspan dy='3' font-size='10'>b</tspan>",{anchor:"middle",size:14,fill:INK,bold:1});
    s+=t(X(Ub),266,"U = "+f(Ub),{anchor:"middle",size:14,bold:1});
    s+=t(X(V)-2,202,"V = "+f(V),{anchor:"end",size:12,fill:MUT});
    s+='<defs><pattern id="hatch4" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#e9eef2"/><rect width="3" height="8" fill="#b9c8d3"/></pattern></defs>';
    s+=t(260,300,"（単位：万円　A<tspan dy='3' font-size='10'>s</tspan>：売り手の代替純利益、A<tspan dy='3' font-size='10'>b</tspan>：買い手の代替純便益）",{anchor:"middle",size:11,fill:MUT});
    box.innerHTML=svg(520,312,s,"留保価格 L と U の組み立て");
  }

  // s5：ZOPA と交渉余剰（L・U・提示価格のスライダーに連動）
  function figS5(box){
    function draw(){
      var l=U.num("zl"), u=U.num("zu"), p=U.num("zp"); if([l,u,p].some(isNaN)) return;
      var lo=Math.floor((Math.min(l,u,p)-700)/500)*500, hi=Math.ceil((Math.max(l,u,p)+700)/500)*500;
      var X=function(v){return 30+(v-lo)/(hi-lo)*460}, s="", ok=u>=l, fit=ok&&l<=p&&p<=u;
      var tick=(hi-lo>4000)?1000:500;
      s+='<line x1="30" x2="490" y1="150" y2="150" stroke="'+MUT+'" stroke-width="2"/>';
      for(var v=Math.ceil(lo/tick)*tick;v<=hi;v+=tick) s+='<line x1="'+X(v)+'" x2="'+X(v)+'" y1="145" y2="155" stroke="'+MUT+'"/>'+t(X(v),176,f(v,0),{anchor:"middle",size:12,fill:MUT});
      if(ok){
        s+='<rect x="'+X(l)+'" y="118" width="'+(X(u)-X(l))+'" height="64" rx="8" style="fill:'+ACC+'" opacity=".2"/>'+t((X(l)+X(u))/2,106,"ZOPA　幅 "+f(u-l,0),{anchor:"middle",size:16,bold:1,fill:U.ACCS,halo:1});
      }else{
        s+=t(260,100,"ZOPAなし（U < L）",{anchor:"middle",size:16,bold:1,fill:U.BAD});
      }
      s+='<circle cx="'+X(l)+'" cy="150" r="9" fill="'+U.BAD+'"/>'+t(X(l),204,"下限 L "+f(l,0),{anchor:"middle",size:13,bold:1,fill:U.BAD});
      s+='<circle cx="'+X(u)+'" cy="150" r="9" fill="'+U.WARN+'"/>'+t(X(u),222,"上限 U "+f(u,0),{anchor:"middle",size:13,bold:1,fill:U.WARN});
      s+='<path d="M'+X(p)+' 150 V70" stroke="'+INK+'" stroke-width="2.5"/><circle cx="'+X(p)+'" cy="150" r="7" fill="'+INK+'"/>'+t(X(p),62,"提示 P "+f(p,0),{anchor:"middle",size:14,bold:1});
      if(fit){
        s+='<path d="M'+X(l)+' 250 H'+X(p)+'" style="stroke:'+ACC+'" stroke-width="10" stroke-linecap="round"/><path d="M'+X(p)+' 250 H'+X(u)+'" stroke="'+U.WARN+'" stroke-width="10" stroke-linecap="round"/>';
        s+=t((X(l)+X(p))/2,282,"売り手増分 "+f(p-l,0),{anchor:"middle",size:13,bold:1,fill:U.ACCS})+t((X(p)+X(u))/2,282,"買い手増分 "+f(u-p,0),{anchor:"middle",size:13,bold:1,fill:U.WARN});
      }else if(ok){
        s+=t(260,262,"提示価格が ZOPA の外にあるため、不適合",{anchor:"middle",size:15,bold:1,fill:U.BAD});
      }
      box.innerHTML=svg(520,300,s,"ZOPAと提示価格の位置");
    }
    draw(); U.on(["zl","zu","zp"],draw);
  }

  // s6：加重ナッシュ交渉解 P* = L + θ(U − L)（s5 の L・U と θ スライダーに連動）
  function figS6(box){
    function draw(){
      var l=U.num("zl"), u=U.num("zu"), th=U.num("theta")/100;
      if([l,u,th].some(isNaN)) return;
      if(u<l){box.innerHTML=svg(520,120,t(260,64,"正の合意可能領域がありません（U < L）",{anchor:"middle",size:15,fill:U.BAD,bold:1}),"合意可能領域なし");return}
      var X=function(v){return 40+(v-l)/Math.max(u-l,1)*440}, P=l+th*(u-l), s="";
      s+=t(40,30,"交渉力 θ = "+f(th*100,0)+"%（売り手側）",{size:14,bold:1});
      s+='<rect x="40" y="70" width="'+(X(P)-40)+'" height="46" rx="10" style="fill:'+ACC+'"/><rect x="'+X(P)+'" y="70" width="'+(480-X(P))+'" height="46" rx="10" style="fill:'+U.WARN+'"/>';
      if(X(P)-40>90) s+=t((40+X(P))/2,98,"売り手の増分 "+f(P-l,0),{anchor:"middle",size:13,fill:"#fff",bold:1});
      if(480-X(P)>90) s+=t((X(P)+480)/2,98,"買い手の増分 "+f(u-P,0),{anchor:"middle",size:13,fill:"#fff",bold:1});
      s+='<path d="M'+X(P)+' 56 V128" stroke="'+INK+'" stroke-width="3"/><path d="M'+X(P)+' 126 l-8 -12 h16z" fill="'+INK+'"/>'+t(X(P),50,"P* = "+f(P,0),{anchor:"middle",size:14,bold:1});
      s+=t(40,152,"L = "+f(l,0),{anchor:"start",size:13,fill:MUT,bold:1})+t(480,152,"U = "+f(u,0),{anchor:"end",size:13,fill:MUT,bold:1});
      s+=t(260,196,"余剰 U − L = "+f(u-l,0)+" 万円を θ : (1 − θ) で分ける",{anchor:"middle",size:14});
      box.innerHTML=svg(520,214,s,"余剰の配分");
    }
    draw(); U.on(["zl","zu","theta"],draw);
  }

  // s8：負のZOPAと価値創造 D' = D + s − b + v（スライダーに連動）
  function figS8(box){
    function draw(){
      var sv=U.num("ns"), b=U.num("nb"), v=U.num("nv"); if([sv,b,v].some(isNaN)) return;
      var Dn=-500+sv-b+v, s="";
      var X=function(x){return 30+(x-13000)/2500*460};
      s+=t(30,26,"現状：売り手下限 14,500 ＞ 買い手上限 14,000",{size:14,bold:1});
      s+='<line x1="30" x2="490" y1="92" y2="92" stroke="'+MUT+'" stroke-width="2"/>';
      s+='<rect x="'+X(14000)+'" y="78" width="'+(X(14500)-X(14000))+'" height="28" rx="6" fill="url(#hatch8)" stroke="'+U.BAD+'"/>';
      s+='<circle cx="'+X(14000)+'" cy="92" r="9" style="fill:'+U.WARN+'"/>'+t(X(14000),130,"U = 14,000",{anchor:"middle",size:13,bold:1,fill:U.WARN});
      s+='<circle cx="'+X(14500)+'" cy="92" r="9" style="fill:'+ACC+'"/>'+t(X(14500),130,"L = 14,500",{anchor:"middle",size:13,bold:1,fill:U.ACCS});
      s+=t((X(14000)+X(14500))/2,66,"不足 500",{anchor:"middle",size:13,bold:1,fill:U.BAD});
      s+='<defs><pattern id="hatch8" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fbeceb"/><rect width="3" height="8" fill="#e8b4b0"/></pattern></defs>';
      // 条件変更後
      var x0=260, k=0.32, w=Math.abs(Dn)*k, col=Dn>=0?U.GOOD:U.BAD;
      s+=t(30,186,"条件変更後：D′ = −500 + "+f(sv,0)+" − "+f(b,0)+" + "+f(v,0),{size:14,bold:1});
      s+='<line x1="'+x0+'" x2="'+x0+'" y1="200" y2="262" stroke="'+MUT+'" stroke-width="2"/>'+t(x0,278,"0",{anchor:"middle",size:12,fill:MUT});
      s+='<rect x="'+(Dn>=0?x0:x0-w)+'" y="214" width="'+Math.max(w,2)+'" height="34" rx="7" style="fill:'+col+'"/>';
      s+=t(Dn>=0?x0+w+10:x0-w-10,238,"D′ = "+f(Dn,0)+" 万円",{anchor:Dn>=0?"start":"end",size:15,bold:1,fill:col});
      s+=t(260,306,Dn>=0?"合意可能領域が生まれる":"まだ合意可能領域がない",{anchor:"middle",size:14,fill:MUT});
      box.innerHTML=svg(520,322,s,"負のZOPAを条件変更で解消する図");
    }
    draw(); U.on(["ns","nb","nv"],draw);
  }

  // s10：確率的ZOPA。D ~ N(500, 721.11²) のとき Pr(D ≥ 0)
  function figS10(box){
    var mu=14500-14000, sd=Math.sqrt(400*400+600*600), pr=1-U.Phi((0-mu)/sd);
    var a=mu-3.6*sd, b=mu+3.6*sd, X=function(v){return 30+(v-a)/(b-a)*460}, base=210, H=150, pts=[], sh=[], i;
    for(i=0;i<=120;i++){var v=a+(b-a)*i/120, y=base-H*Math.exp(-0.5*Math.pow((v-mu)/sd,2)); pts.push(X(v).toFixed(1)+","+y.toFixed(1)); if(v>=0) sh.push(X(v).toFixed(1)+","+y.toFixed(1))}
    var s='<polygon points="'+X(0).toFixed(1)+','+base+' '+sh.join(" ")+' '+X(b).toFixed(1)+','+base+'" style="fill:'+ACC+'" opacity=".3"/>';
    s+='<polyline points="'+pts.join(" ")+'" fill="none" style="stroke:'+ACC+'" stroke-width="3"/><line x1="30" x2="490" y1="'+base+'" y2="'+base+'" stroke="'+MUT+'"/>';
    s+='<line x1="'+X(0)+'" x2="'+X(0)+'" y1="40" y2="'+base+'" stroke="'+U.BAD+'" stroke-width="2.5"/>'+t(X(0),32,"D = 0",{anchor:"middle",size:13,bold:1,fill:U.BAD});
    s+='<line x1="'+X(mu)+'" x2="'+X(mu)+'" y1="'+(base-H)+'" y2="'+base+'" stroke="'+INK+'" stroke-dasharray="4 4"/>'+t(X(mu),base+22,"平均 "+f(mu,0),{anchor:"middle",size:13,bold:1});
    s+=t(488,base-110,"Pr(D ≥ 0) ≈ "+f(pr*100,1)+"%",{anchor:"end",size:20,bold:1,fill:U.ACCS});
    s+=t(X(a)+6,base-14,"ZOPAなし",{size:13,fill:U.BAD,bold:1});
    s+=t(260,264,"D = U − L ～ 正規分布（平均 "+f(mu,0)+"、標準偏差 "+f(sd,2)+"）",{anchor:"middle",size:13,fill:MUT});
    box.innerHTML=svg(520,280,s,"ZOPA幅Dの正規分布と存在確率");
  }

  // s12：経済的ZOPAと、社内制約付きの実行可能幅
  function figS12(box){
    var X=function(v){return 30+(v-12400)/2300*460}, s="";
    var pts=[[12700,"経済的下限",U.MUT,0],[14000,"社内下限＝実行下限",U.WARN,0],[14300,"提示案",INK,1],[14500,"買い手上限",U.ACCS,0]];
    s+='<path d="M'+X(12700)+' 78 H'+X(14500)+'" stroke="'+MUT+'" stroke-width="2.5"/><path d="M'+X(12700)+' 72 v12 M'+X(14500)+' 72 v12" stroke="'+MUT+'" stroke-width="2.5"/>'+t((X(12700)+X(14500))/2,62,"経済的ZOPA　幅 1,800",{anchor:"middle",size:14,bold:1,fill:MUT});
    s+='<rect x="'+X(14000)+'" y="106" width="'+(X(14500)-X(14000))+'" height="40" rx="8" style="fill:'+ACC+'" opacity=".85"/>'+t((X(14000)+X(14500))/2,131,"実行可能　500",{anchor:"middle",size:13,bold:1,fill:"#fff"});
    s+='<line x1="30" x2="490" y1="190" y2="190" stroke="'+MUT+'" stroke-width="2"/>';
    s+='<rect x="'+X(12700)+'" y="182" width="'+(X(14000)-X(12700))+'" height="16" fill="#e9eef2"/>';
    pts.forEach(function(p){
      var x=X(p[0]), dy=p[3]?64:0;
      s+='<line x1="'+x+'" x2="'+x+'" y1="150" y2="'+(p[3]?196:196)+'" stroke="'+p[2]+'" stroke-width="2"/><circle cx="'+x+'" cy="190" r="8" fill="'+p[2]+'"/>';
    });
    s+=t(X(12700),224,"12,700",{anchor:"middle",size:13,bold:1,fill:U.MUT});
    s+=t(X(14000)-4,224,"14,000",{anchor:"end",size:13,bold:1,fill:U.WARN});
    s+=t(X(14300),246,"14,300",{anchor:"middle",size:13,bold:1,fill:INK});
    s+=t(X(14500)+6,224,"14,500",{anchor:"start",size:13,bold:1,fill:U.ACCS});
    var lg=[["経済的下限",U.MUT],["社内下限＝実行下限",U.WARN],["提示案",INK],["買い手上限",U.ACCS]];
    lg.forEach(function(g,i){var lx=(i%2)*250, ly=284+Math.floor(i/2)*26; s+='<circle cx="'+(30+lx)+'" cy="'+(ly-4)+'" r="6" fill="'+g[1]+'"/>'+t(44+lx,ly,g[0],{size:13})});
    box.innerHTML=svg(520,336,s,"経済的ZOPAと実行可能幅の違い");
  }

  SneFig[10]={
    cover:cover, coverLabel:"売り手と買い手の許容範囲が重なる領域（ZOPA）",
    hideSvg:["s5"],
    fig:{s1:U.timeBar,s3:figS3,s4:figS4,s5:figS5,s6:figS6,s8:figS8,s10:figS10,s12:figS12},
    inlineNote:{
      s4:[["C=10,500","C=10{,}500"],["Aₛ=2,000","A_s=2{,}000"],["V=16,000","V=16{,}000"],["Aᵦ=1,500","A_b=1{,}500"]],
      s6:[["θ","\\theta"]],
      s10:[["μL=14,000","\\mu_L=14{,}000"],["μU=14,500","\\mu_U=14{,}500"],["σL=400","\\sigma_L=400"],["σU=600","\\sigma_U=600"],["ρ=0","\\rho=0"]]
    },
    inline:{
      s4:[["C：","C："],["Aₛ：","A_s："],["V：","V："],["Aᵦ：","A_b："],["C=10500","C=10500"],["Aₛ=2000","A_s=2000"],["V=16000","V=16000"],["Aᵦ=1500","A_b=1500"],["L=12500","L=12500"],["U=14500","U=14500"]],
      s5:[["L≤P≤U","L\\le P\\le U"],["D=U−L","D=U-L"],["D=0","D=0"],["D<0","D<0"]],
      s6:[["0<θ<1","0<\\theta<1"],["θ","\\theta"]],
      s8:[["D′=D+s−b+v","D'=D+s-b+v"]],
      s9:[["CE(X)=u⁻¹(E[u(X)])","\\mathrm{CE}(X)=u^{-1}\\!\\left(\\mathbb{E}[u(X)]\\right)"],["u(x)=−exp(−ηx)","u(x)=-\\exp(-\\eta x)"],["CE(X)=μ−ησ²/2","\\mathrm{CE}(X)=\\mu-\\eta\\sigma^{2}/2"],["η","\\eta"]],
      s10:[["D=U−L","D=U-L"],["μU−μL","\\mu_U-\\mu_L"],["σU²+σL²−2ρσUσL","\\sigma_U^{2}+\\sigma_L^{2}-2\\rho\\sigma_U\\sigma_L"],["σD=0","\\sigma_D=0"],["μL=14000","\\mu_L=14000"],["μU=14500","\\mu_U=14500"],["σL=400","\\sigma_L=400"],["σU=600","\\sigma_U=600"],["ρ=0","\\rho=0"],["σD≈721.11","\\sigma_D\\approx 721.11"],["Pr(L≤P≤U)","\\Pr(L\\le P\\le U)"]],
      s11:[["z₁,z₂","z_1,z_2"],["L=μL+σLz₁","L=\\mu_L+\\sigma_L z_1"],["U=μU+σU(ρz₁+√(1−ρ²)z₂)","U=\\mu_U+\\sigma_U\\left(\\rho z_1+\\sqrt{1-\\rho^{2}}\\,z_2\\right)"],["E[(P−L)1{L≤P≤U}]","\\mathbb{E}\\left[(P-L)\\,\\mathbf{1}\\{L\\le P\\le U\\}\\right]"]],
      s14:[["μ−ησ²/2","\\mu-\\eta\\sigma^{2}/2",1],["μ+ησ²/2","\\mu+\\eta\\sigma^{2}/2",1],["σ","\\sigma",1],["σU²−σL²","\\sigma_U^{2}-\\sigma_L^{2}",1],["σU²+σL²−2Cov(U,L)","\\sigma_U^{2}+\\sigma_L^{2}-2\\,\\mathrm{Cov}(U,L)",1],["σU+σL","\\sigma_U+\\sigma_L",1],["Pr(U≥L)","\\Pr(U\\ge L)",1]],
      s13:[["p(U|E) ∝ p(E|U)p(U)","p(U\\mid E)\\propto p(E\\mid U)\\,p(U)"]]
    },
    plain:{
 "s2": {
  "like": "就職活動で、第一志望の内定を断る決断ができるのは、他にも内定という逃げ道があるからです。この「断ったときに取れる最善の行き先」が BATNA です。",
  "terms": [
   [
    "BATNA",
    "交渉がまとまらなかったときに取れる、最善の代わりの行動"
   ],
   [
    "不合意点",
    "合意できなかったときの状態"
   ],
   [
    "argmax",
    "いちばん値が大きくなる選択肢を選ぶこと"
   ],
   [
    "phantom BATNA",
    "まだ確定していない、幻のような代替案"
   ]
  ],
  "why": "交渉でどこまで譲れるかを決めるには、「まとまらなかったら、どうするか」が分かっていなければなりません。これが決まっていないと、限界の価格を決められません。",
  "can": "BATNA が何か、限界の価格とどう違うかを説明できるようになります。"
 },
 "s3": {
  "like": "遠足の天気で考えます。いちばんありそうなのは曇り（最頻）、最悪は雨で中止、最良は快晴です。代わりの案件も同じで、結果は一つではなく、幅があります。",
  "terms": [
   [
    "WATNA",
    "合意できなかった場合の、最悪の現実的な結果"
   ],
   [
    "MLATNA",
    "合意できなかった場合の、いちばん起こりやすい結果"
   ],
   [
    "期待値 EV",
    "結果を確率で重みづけした平均。同じ状況を何度も繰り返したときの平均"
   ],
   [
    "リスク中立",
    "ばらつきは気にせず、期待値だけで選ぶ立場"
   ]
  ],
  "why": "代わりの案件の結果は一つではなく、うまくいくことも、いかないこともあります。平均だけで判断すると、悪い場合に備えられません。",
  "can": "代わりの案件を、最悪・最もありそうな場合・最良・平均の四つで評価できるようになります。"
 },
 "s4": {
  "like": "中古車を売るとき、他の店なら 90 万円で買い取ってもらえるなら、90 万円未満では売りません。この「これ以上は下げない」線が、売り手の下限です。",
  "terms": [
   [
    "留保価格",
    "合意してもしなくても同じ得になる価格。売り手は下限、買い手は上限"
   ],
   [
    "目標価格",
    "狙いたい価格。限界の価格とは別のもの"
   ],
   [
    "増分原価",
    "この案件を受けることで、新たに増える原価"
   ],
   [
    "代替純利益",
    "この案件を受けない場合に、他で得られる利益"
   ]
  ],
  "why": "「いくらまで下げてよいか」を、勘ではなく根拠で決める必要があります。根拠がないと、社内でも相手にも説明できません。",
  "can": "売り手の下限と買い手の上限を、数字から計算して求められるようになります。"
 },
 "s5": {
  "like": "中古品の売り手が「8千円以上」、買い手が「1万円以下」なら、8千円から1万円の間なら両方が納得できます。この重なりが合意できる範囲です。",
  "terms": [
   [
    "ZOPA",
    "合意可能領域。売り手の下限から買い手の上限までの重なり"
   ],
   [
    "余剰",
    "合意することで両者が得をする分の合計（U−L）"
   ],
   [
    "空集合",
    "重なりがなく、合意できる価格がないこと"
   ]
  ],
  "why": "自分の下限と相手の上限が分かれば、そもそも合意できるのか、できるならどのくらいの余地があるのかを、交渉の前に判断できます。",
  "can": "合意できる価格の範囲（ZOPA）の幅と、売り手・買い手がそれぞれどれだけ得をするかを、計算できるようになります。"
 },
 "s6": {
  "like": "2人で、合意で生まれる得を山分けします。交渉力が強いほうが、取り分を多くします。",
  "terms": [
   [
    "ナッシュ解",
    "両者の得を掛け合わせた値が、最大になる分け方"
   ],
   [
    "θ（シータ）",
    "売り手が余剰のどれだけを取るか（モデル上の値。交渉力を測ったものではありません）"
   ],
   [
    "P*",
    "分けた結果の価格。売り手の下限 L に、余剰の θ 割を足した値"
   ]
  ],
  "why": "合意できる範囲があっても、その中のどこで決まるかによって、両者の得は変わります。",
  "can": "交渉力の違いが、決まる価格にどう効くかを、簡単なモデルで確かめられるようになります。"
 },
 "s7": {
  "like": "土曜日に友人の手伝い（報酬なし）をすると、同じ日の 2 万円のアルバイトができません。この、あきらめた 2 万円が機会費用です。",
  "terms": [
   [
    "機会費用",
    "選んだことで、あきらめた最善の選択肢の価値"
   ],
   [
    "埋没費用",
    "すでに支払って戻らない費用。今の決断には含めない"
   ],
   [
    "固定費配賦",
    "共通の費用を、各案件へ割り振ったもの"
   ]
  ],
  "why": "他の案件も受けられる状況では、案件ごとの利益を足し合わせるだけの判断は、間違いになります。何をあきらめるのかを数えなければなりません。",
  "can": "機会費用を使って、どの案件を受けるべきかを比べられるようになります。"
 },
 "s8": {
  "like": "売り手が1億4,500万円以上、買い手が1億4,000万円までなら、500万円足りません。付属品や納期などの条件を変えて、この500万円を埋められないか探します。",
  "terms": [
   [
    "負のZOPA",
    "売り手の下限が、買い手の上限より高く、合意できる価格がない状態"
   ],
   [
    "価値創造",
    "取り合う得の総量そのものを増やす工夫"
   ],
   [
    "D′",
    "条件を変えた後の幅。s はコスト削減、b は顧客の追加負担、v は顧客の追加の便益"
   ]
  ],
  "why": "売り手の下限が買い手の上限より高く、そのままでは合意できないことは、よくあります。そこで諦めずに、打てる手を知っておく必要があります。",
  "can": "範囲が重ならないとき、条件を変えて合意の余地を作れるかを、数字で検討できるようになります。"
 },
 "s9": {
  "like": "確実にもらえる 5 万円と、半々で 10 万円か 0 円になるくじは、平均では同じ 5 万円です。しかし多くの人は確実な 5 万円を選びます。くじを「確実な金額に直すといくらか」と考えるのが確実性等価です。",
  "terms": [
   [
    "確実性等価 CE",
    "不確実な結果と、満足度が同じになる確実な金額"
   ],
   [
    "効用 u",
    "お金の満足度を表す関数"
   ],
   [
    "リスク回避係数 η（イータ）",
    "危険をどれだけ嫌うか。大きいほど嫌う"
   ],
   [
    "μ（ミュー）／σ",
    "平均／標準偏差（ばらつき）"
   ],
   [
    "CARA",
    "金額が増えても、危険の嫌い方が変わらないという仮定"
   ]
  ],
  "why": "原価や代わりの案件の利益は、確実ではありません。確実なお金と不確実なお金を同じ物差しで比べないと、下限を誤ります。",
  "can": "リスクを考えに入れた、売り手の下限を計算できるようになります。"
 },
 "s10": {
  "like": "天気予報の降水確率のように、「重なりがある確率は約75.6%」と表します。相手の下限と上限は、本当は正確に分かっていないからです。",
  "terms": [
   [
    "確率変数",
    "値が確率的に決まる量"
   ],
   [
    "正規分布",
    "平均のまわりに山があり、左右に広がる釣鐘型の分布"
   ],
   [
    "相関 ρ",
    "一緒に増減する度合い"
   ],
   [
    "Φ",
    "標準正規分布で、「この値以下になる確率」を返す関数"
   ],
   [
    "注意",
    "75.6% は、合意が成立する確率ではありません"
   ]
  ],
  "why": "相手の上限や下限は、本当は正確に分かりません。分からないまま「合意できる見込み」を示せないと、準備がどのくらい通用するか分かりません。",
  "can": "合意できる範囲が存在する確率を計算でき、それが「合意が成立する確率」ではないことを説明できるようになります。"
 },
 "s11": {
  "like": "サイコロを1万回振って、目の出る割合を数えるように、計算しにくい確率を、乱数で何度も試して近似します。",
  "terms": [
   [
    "モンテカルロ法",
    "乱数を使って何度も試し、結果から確率や平均を見積もる方法"
   ],
   [
    "シード",
    "乱数の出発点。同じ値なら同じ結果を再現できる"
   ],
   [
    "標準誤差",
    "試行回数による、見積もりのブレ"
   ],
   [
    "1{…}",
    "かっこの中の条件が成り立つとき 1、成り立たないとき 0"
   ]
  ],
  "why": "前の節の式で解けない場合や、価格案を複数比べたい場合に、乱数で何度も試す方法が役に立ちます。",
  "can": "価格案ごとの期待される増分利益を、シミュレーションで比べられるようになります。"
 },
 "s12": {
  "like": "家を売るとき、損得だけなら 8 千万円で売っても損はなくても、家族の決まりで「9 千万円未満では売らない」と決めていることがあります。このとき、実際の下限は高いほうの 9 千万円です。",
  "terms": [
   [
    "経済的下限",
    "損得だけから決まる、売り手の下限"
   ],
   [
    "社内下限",
    "社内の決まりで決まる下限"
   ],
   [
    "実行下限",
    "両方を満たす、高いほうの下限"
   ],
   [
    "実行可能幅",
    "実行下限から買い手上限までの幅"
   ]
  ],
  "why": "ここまでの道具を、実際の機械設備の案件に当てはめて、使い方の流れを一度通して確かめます。",
  "can": "損得だけで決まる下限と、社内の決まりで決まる下限を分けて、提案する価格を決められるようになります。"
 },
 "s13": {
  "like": "天気予報を見て傘を持つか決め直すように、新しい情報が入るたびに、見立てを更新します。",
  "terms": [
   [
    "事前分布",
    "情報を得る前の見立て"
   ],
   [
    "ベイズ更新",
    "新しい情報で、見立てを修正すること"
   ],
   [
    "p(U|E)",
    "情報 E を見たあとの、買い手上限 U の確からしさ"
   ],
   [
    "∝",
    "比例する（定数倍を除いて等しい）"
   ]
  ],
  "why": "交渉の途中で、競合の価格などの新しい情報が入ります。これを見立てに反映する方法がないと、準備した数字がすぐに古くなります。",
  "can": "新しい情報によって、相手の上限についての見立てを更新する考え方を、説明できるようになります。"
 }
},
    caption:{
      s1:{title:"時間配分",note:"活動ごとの標準時間（分）。合計180分。"},
      s3:{title:"代替案件の結果と期待値",note:"成功確率のスライダーに連動する。残りは縮小受注75%・失注25%に配分（本節の設定）。"},
      s4:{title:"L と U の組み立て",note:"本文の例（C=10,500、Aₛ=2,000、V=16,000、Aᵦ=1,500）。0を起点とした積み上げ。"},
      s5:{title:"合意可能領域と交渉余剰",note:"L・U・提示価格のスライダーに連動する。単一価格・固定仕様を仮定。"},
      s11:{title:"ZOPA幅の分布（モンテカルロ）"},
      s6:{title:"交渉力による余剰の配分",note:"前節の L・U と θ のスライダーに連動する。θ はモデルのパラメータで、交渉力の実測値ではない。"},
      s8:{title:"負のZOPAを条件変更で解消",note:"条件のスライダーに連動。代替価値は一定と仮定（本文の前提）。"},
      s10:{title:"ZOPAが存在する確率",note:"本文の数値（μL=14,000、μU=14,500、σL=400、σU=600、ρ=0）。合意成立確率ではない。"},
      s12:{title:"経済的ZOPAと実行可能幅",note:"社内制約を加えると、実行可能な幅は大きく狭まる。"}
    },
    tex:{
      s2:[["a^{*} = \\arg\\max_{a}\\; \\mathbb{E}\\left[u(X_a)\\right]"]],
      s3:[["\\mathrm{EV} = 0.4\\times4000 + 0.45\\times1800 - 0.15\\times200 = 2380"]],
      s4:[["L = C + A_s \\qquad U = V - A_b"]],
      s5:[["\\text{売り手増分} = P-L","\\text{買い手増分} = U-P","\\text{合計} = U-L"]],
      s6:[["\\max\\,(P-L)^{\\theta}(U-P)^{1-\\theta} \\;\\to\\; P^{*} = L + \\theta\\,(U-L)"]],
      s7:[["\\text{容量制約：}\\sum_j h_j x_j \\le H \\;/\\; \\max \\sum_j g_j x_j"]],
      s9:[["L = \\mathrm{CE}(A) + \\mu_C + \\eta\\sigma_C^{2}/2","\\quad = \\mu_A + \\mu_C + \\eta\\left(\\sigma_C^{2}-\\sigma_A^{2}\\right)/2"]],
      s10:[["\\Pr(\\text{ZOPA存在}) = \\Pr(D\\ge 0) = \\Phi\\!\\left(\\dfrac{\\mu_U-\\mu_L}{\\sigma_D}\\right)"]]
    }
  };
})();
