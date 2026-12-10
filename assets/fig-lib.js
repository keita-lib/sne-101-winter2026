// 図の共通部品。window.SneFig[講義番号] に { cover, coverLabel, fig:{節ID:関数}, caption:{節ID:{title,note}}, tex:{節ID:[[式の行…]…]} } を登録する。
window.SneFig=window.SneFig||{};
SneFig.u=(function(){
  var INK="#172b40",MUT="#526477",GRID="#d5dfe6",ACC="var(--acc)",ACCS="var(--acc-strong)",SOFT="var(--acc-soft)";
  var WARN="#d97706",BAD="#c2413a",GOOD="#15803d";
  function f(x,d){return Number(x).toLocaleString("ja-JP",{maximumFractionDigits:d==null?2:d})}
  function svg(w,h,inner,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+(label||"")+'" font-family="inherit">'+inner+'</svg>'}
  function t(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.size||13)+'" text-anchor="'+(o.anchor||"start")+'" style="fill:'+(o.fill||INK)+(o.bold?";font-weight:700":"")+(o.halo?";paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round":"")+'">'+s+'</text>'}
  function num(id){var e=document.getElementById(id);return e?Number(e.value):NaN}
  function on(ids,fn){ids.forEach(function(id){var e=document.getElementById(id);if(e){e.addEventListener("input",fn);e.addEventListener("change",fn)}})}
  // 誤差関数による標準正規分布の分布関数（Abramowitz–Stegun 7.1.26）
  function Phi(x){var z=Math.abs(x)/Math.SQRT2,tt=1/(1+0.3275911*z),y=1-(((((1.061405429*tt-1.453152027)*tt)+1.421413741)*tt-0.284496736)*tt+0.254829592)*tt*Math.exp(-z*z);var e=y;return x<0?0.5*(1-e):0.5*(1+e)}
  // 節の表（活動 / 分）から、時間配分の帯グラフを描く
  function timeBar(box,sec){
    var rows=[].slice.call(sec.querySelectorAll("table tr")).slice(1).map(function(tr){var td=tr.querySelectorAll("td");return [td[0].textContent.trim(),parseInt(td[1].textContent,10)]}).filter(function(r){return r[1]>0});
    var tot=rows.reduce(function(a,r){return a+r[1]},0), W=520, x=0, s="", leg="";
    rows.forEach(function(r,i){
      var w=r[1]/tot*W, op=(0.35+0.65*(i/(rows.length-1||1))).toFixed(2);
      s+='<rect x="'+x.toFixed(1)+'" y="48" width="'+(w-3).toFixed(1)+'" height="46" rx="9" style="fill:'+ACC+';opacity:'+op+'"/>';
      if(w>40)s+=t((x+(w-3)/2).toFixed(1),77,r[1],{anchor:"middle",fill:"#fff",bold:1,size:16});
      var lx=(i%2)*262, ly=150+Math.floor(i/2)*38;
      leg+='<rect x="'+lx+'" y="'+(ly-13)+'" width="14" height="14" rx="4" style="fill:'+ACC+';opacity:'+op+'"/>'+t(lx+22,ly,r[0],{size:13})+t(lx+240,ly,r[1]+"分",{anchor:"end",size:13,fill:MUT});
      x+=w;
    });
    box.innerHTML=svg(520,150+Math.ceil(rows.length/2)*38,t(0,28,tot+" 分の学習設計",{size:17,bold:1})+s+leg,"時間配分の帯グラフ");
  }
  return {INK:INK,MUT:MUT,GRID:GRID,ACC:ACC,ACCS:ACCS,SOFT:SOFT,WARN:WARN,BAD:BAD,GOOD:GOOD,f:f,svg:svg,t:t,num:num,on:on,Phi:Phi,timeBar:timeBar};
})();
