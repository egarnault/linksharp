/* LinkSharp : DA Liquid Glass. Teinte de la barre, lever de lumière, bille de verre et réfraction. */
(function(){
  var d=document, w=window;
  var calme=w.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Barre du haut : verre sombre sur le noir, verre clair sur le clair */
  var sh=d.querySelector(".sh"), noirs=[].slice.call(d.querySelectorAll(".hero,.phero,.case-hero,.art-hero,.legacy .top,.stats-band,.cta-band,.sf")), prevu=false;
  function teinte(){
    prevu=false; if(!sh) return;
    var y=44, n=noirs.some(function(e){var r=e.getBoundingClientRect(); return r.top<=y&&r.bottom>=y;});
    sh.classList.toggle("clair",!n);
  }
  function plusTard(){ if(!prevu){prevu=true; requestAnimationFrame(teinte);} }
  w.addEventListener("scroll",plusTard,{passive:true}); w.addEventListener("resize",plusTard); teinte();

  /* Menu du téléphone : se ferme quand on touche ailleurs */
  var m=d.querySelector(".sh-m");
  if(m) d.addEventListener("click",function(e){ if(m.open&&!e.target.closest(".sh-m")) m.open=false; });

  /* 2. Réfraction : la lumière se tord au bord du verre. Réservé aux navigateurs qui savent le faire (Chrome, Edge) ;
        ailleurs, le verre dépoli de glass.css suffit. */
  var ua=navigator.userAgentData, chromium=!!(ua&&ua.brands&&ua.brands.some(function(b){return /Chromium/.test(b.brand);}));
  var NS="http://www.w3.org/2000/svg", svg=null, id=0;
  function carte(W,H,r,bord){
    var c=d.createElement("canvas"); c.width=W; c.height=H; var x=c.getContext("2d"), im=x.createImageData(W,H), a=im.data;
    for(var j=0;j<H;j++) for(var i=0;i<W;i++){
      var X=i-W/2+.5, Y=j-H/2+.5, qx=Math.abs(X)-(W/2-r), qy=Math.abs(Y)-(H/2-r), nx=0, ny=0, e;
      if(qx>0&&qy>0){ var l=Math.hypot(qx,qy); e=r-l; nx=qx/l*Math.sign(X); ny=qy/l*Math.sign(Y); }
      else if(qx>qy){ e=r-qx; nx=Math.sign(X); } else { e=r-qy; ny=Math.sign(Y); }
      var k=Math.pow(Math.max(0,1-Math.max(0,e)/bord),2.2), o=(j*W+i)*4;
      a[o]=128-nx*k*127; a[o+1]=128-ny*k*127; a[o+2]=128; a[o+3]=255;
    }
    x.putImageData(im,0,0); return c.toDataURL();
  }
  function filtre(W,H,r,bord,force,flou){
    if(!svg){ svg=d.createElementNS(NS,"svg"); svg.setAttribute("width",0); svg.setAttribute("height",0); svg.setAttribute("aria-hidden","true"); svg.style.position="absolute"; d.body.appendChild(svg); }
    var n="verre"+(id++), f=d.createElementNS(NS,"filter");
    f.id=n; [["x",0],["y",0],["width",W],["height",H],["filterUnits","userSpaceOnUse"],["primitiveUnits","userSpaceOnUse"],["color-interpolation-filters","sRGB"]].forEach(function(p){f.setAttribute(p[0],p[1]);});
    f.innerHTML='<feImage href="'+carte(W,H,r,bord)+'" x="0" y="0" width="'+W+'" height="'+H+'" result="m"/><feGaussianBlur in="SourceGraphic" stdDeviation="'+flou+'" result="b"/><feDisplacementMap in="b" in2="m" scale="'+force+'" xChannelSelector="R" yChannelSelector="G" result="p"/><feGaussianBlur in="p" stdDeviation=".7"/>';
    svg.appendChild(f); return {url:"url(#"+n+")",el:f};
  }

  if(chromium&&sh){
    var barre=sh.querySelector(".sh-in"), st=d.createElement("style"), der=null, lg=0, tm;
    d.head.appendChild(st);
    var poser=function(){
      var W=Math.round(barre.offsetWidth), H=Math.round(barre.offsetHeight); if(!W||W===lg) return; lg=W;
      if(der) der.el.remove(); der=filtre(W,H,32,26,70,7);
      st.textContent=".sh-in::before{-webkit-backdrop-filter:"+der.url+" saturate(1.7);backdrop-filter:"+der.url+" saturate(1.7)}";
    };
    poser(); w.addEventListener("resize",function(){clearTimeout(tm); tm=setTimeout(poser,180);});
  }

  /* 3. La bille de verre du héros : elle flotte, et suit la souris en douceur */
  var hero=d.querySelector(".hero"), h1=hero&&hero.querySelector("h1");
  if(hero&&h1){
    var o=d.createElement("div"); o.className="orbe"; o.setAttribute("aria-hidden","true"); hero.appendChild(o);
    var D=o.offsetWidth;
    if(chromium){ var fo=filtre(D,D,D/2,D*.34,D*.26,.3); o.style.backdropFilter=fo.url+" brightness(1.1)"; }
    var x=0,y=0,cx=0,cy=0,souris=null,vu=true;
    var repos=function(){
      var a=hero.getBoundingClientRect(), b=h1.getBoundingClientRect(), petit=a.width<860;
      return petit ? {x:a.width-D*.72, y:b.top-a.top-D*.72} : {x:Math.min(a.width-D-24,b.right-a.left+10), y:b.bottom-a.top-D*.30};
    };
    var place=function(){ o.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)"; };
    var r0=repos(); x=r0.x; y=r0.y; place();
    if(d.fonts&&d.fonts.ready) d.fonts.ready.then(function(){ var r=repos(); if(!souris){x=r.x;y=r.y;place();} });
    if(!calme){
      if(matchMedia("(hover:hover) and (pointer:fine)").matches){
        hero.addEventListener("pointermove",function(e){ var a=hero.getBoundingClientRect(); souris={x:e.clientX-a.left-D/2,y:e.clientY-a.top-D/2}; if(e.target.closest("a,button,.feed")) souris=null; });
        hero.addEventListener("pointerleave",function(){souris=null;});
      }
      var boucle=function(t){
        if(!vu) return;
        var c=souris||repos(); cx=c.x+(souris?0:Math.sin(t/1700)*12); cy=c.y+(souris?0:Math.cos(t/1300)*14);
        x+=(cx-x)*.055; y+=(cy-y)*.055; place(); requestAnimationFrame(boucle);
      };
      if("IntersectionObserver" in w) new IntersectionObserver(function(es){ var avant=vu; vu=es[0].isIntersecting; if(vu&&!avant) requestAnimationFrame(boucle); }).observe(hero);
      requestAnimationFrame(boucle);
    }
  }
})();
