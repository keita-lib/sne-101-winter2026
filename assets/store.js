// 学習記録の保存（読了・読書位置・クイズ得点）。すべてブラウザ内の localStorage のみ。
window.SneStore=(function(){
  var K={done:"sne101-done",prog:"sne101-prog",quiz:"sne101-quiz",optout:"sne101-optout"};
  function get(k,def){try{var v=JSON.parse(localStorage.getItem(k));return v==null?def:v}catch(e){return def}}
  function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  return {
    done:function(){return get(K.done,[])},
    isDone:function(n){return get(K.done,[]).indexOf(n)>=0},
    setDone:function(n,on,manual){
      var a=get(K.done,[]),i=a.indexOf(n);
      if(on&&i<0)a.push(n);
      if(!on&&i>=0)a.splice(i,1);
      set(K.done,a);
      // 手動で取り消した講義は自動読了の対象外にする
      var o=get(K.optout,[]),j=o.indexOf(n);
      if(manual&&!on&&j<0){o.push(n);set(K.optout,o)}
      if(on&&j>=0){o.splice(j,1);set(K.optout,o)}
    },
    optedOut:function(n){return get(K.optout,[]).indexOf(n)>=0},
    prog:function(){return get(K.prog,{})},
    setProg:function(n,p){var o=get(K.prog,{});o[n]=p;set(K.prog,o)},
    quiz:function(){return get(K.quiz,{})},
    setQuiz:function(n,q){var o=get(K.quiz,{});o[n]=q;set(K.quiz,o)},
    clear:function(){for(var k in K)try{localStorage.removeItem(K[k])}catch(e){}}
  };
})();
