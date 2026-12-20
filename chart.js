'use strict';
/* Данные по Перми из раздела «Карта края», декабрь 2026 года.
   Одна точка соответствует одному проекту. */
(()=>{
  const topics=[['Дети и семья',38],['Молодёжь',34],['Соцпомощь',44],['Инклюзия',94],['Пожилые',12],['Образование',39],['Культура',19],['Наследие',26],['Спорт',59],['Патриотика',65],['Экология',27],['Городская среда',5],['Инициативы НКО',31],['Духовность',17],['Медиа',1]];
  const svg=one('#dots'), select=one('#themes'), total=topics.reduce((s,x)=>s+x[1],0);
  const number=one('#n'),noun=one('#noun'),topicLabel=one('#topic');
  const polar=(angle,r)=>[250+r*Math.cos(angle),235+r*Math.sin(angle)];
  const make=(tag,attrs,parent=svg)=>{
    const el=document.createElementNS(svg.namespaceURI,tag);
    for(const k in attrs)el.setAttribute(k,attrs[k]);
    parent.append(el);
    return el;
  };
  const full=Math.PI*2;
  const groups=[];
  function render(t){
    const item=topics[t];
    groups.forEach((g,i)=>{g.classList.toggle('dim',t>=0 && t!==i);g.classList.toggle('on',i===t);});
    const n=item?item[1]:total;
    number.textContent=n;
    const form=n%100>=11 && n%100<=14?'проектов':n%10===1?'проект':(n%10>=2 && n%10<=4)?'проекта':'проектов';
    noun.textContent=item?(100*n/total).toLocaleString("ru-RU",{maximumFractionDigits:1})+" %":form;
    topicLabel.textContent=item?item[0]:'на карте Перми';
  }
  let pinned=-1;
  select.addEventListener('change',()=>{pinned=Number(select.value); render(pinned)});
  let index=0;
  const tracks=7;
  const groupSize=total/tracks;
  const first=-Math.PI*.67;
  for(let i=0;i<topics.length;i++){
    const [label,n]=topics[i];
    select.add(new Option(label,i));
    const g=make('g',{'data-topic':i,class:'topic-dots'});
    groups.push(g);
    for(let k=0;k<n;k++,index++){
      const lane=index%tracks, col=Math.floor(index/tracks);
      const phi=first+col*full/groupSize;
      const t=lane/(tracks-1);
      const a=phi+t*.46+.045*Math.sin(phi*2+1.6)+.012*Math.cos(3*phi-t*3);
      const r=109+16*lane + 14*Math.cos(phi*3-t*1.6+1) + 7*Math.cos(phi*2-t*3.1);
      const [x,y]=polar(a,r);
      const radius=4.2+3.45*t+.6*Math.sin(a*2+2*t);
      const strength=0.5+.5*Math.cos(a*2+t*3);
      const fill='hsl('+(225+12*t)+' 89% '+(49+17*(1-strength)+14*(1-t))+'%)';
      make('circle',{cx:x.toFixed(2),cy:y.toFixed(2),r:radius.toFixed(2),fill},g);
    }
  }
  let hover=-1;
  function detect(e){
    const rect=svg.getBoundingClientRect();
    const x=(e.clientX-rect.left)*500/rect.width,y=(e.clientY-rect.top)*470/rect.height;
    const distance=Math.hypot(x-250,y-235);
    if(distance<80||distance>240)return -1;
    let best=19*19,id=-1;
    for(let i=0;i<groups.length;i++){
      for(const dot of groups[i].children){
        const d=(dot.cx.baseVal.value-x)**2+(dot.cy.baseVal.value-y)**2;
        if(d<best){best=d;id=i;}
      }
    }
    return id;
  }
  svg.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const id=detect(e);
    if(hover!==id){hover=id;render(id<0?pinned:id);}
  });
  svg.addEventListener('pointerleave',()=>{hover=-1;render(pinned)});
  svg.addEventListener('click',e=>{
    const id=detect(e);pinned=(id===pinned)?-1:id;
    select.value=String(pinned);hover=-1;render(pinned);
  });
  render(pinned);
})();
