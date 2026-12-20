'use strict';
const choices=all('[data-demo]');
function setDemo(){
  const target=location.hash.substring(1);
  const demo=choices.some(b=>b.dataset.demo===target)?target:'compare';
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.demo===demo)));
  all('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==demo);
}
choices.forEach(b=>b.addEventListener('click',()=>{location.hash=b.dataset.demo;}));
window.addEventListener('hashchange',setDemo);
setDemo();

function download(name,contents,type){
  const a=document.createElement('a');
  const src=URL.createObjectURL(new Blob(['\ufeff',contents],{type:type+';charset=utf-8'}));
  a.href=src;
  a.download=name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(src),10000);
}

// Суммы хранятся и сравниваются в целых копейках.
const rubles=value=>(value/100).toLocaleString('ru-RU',{maximumFractionDigits:2});
const csvAmount=value=>(value/100).toFixed(2).replace('.',',');
function inKopecks(s){
  const raw=s.trim().replace(/[\s\u00a0]/g,'').replace(',','.');
  if(!raw) return null;
  if(!/^-?\d{1,8}(\.\d{1,2})?$/.test(raw))return NaN;
  return Math.round(Number(raw)*100);
}
function reconcile(){
  let flags=0,invalid=0,total=0;
  let csv=['Документ;Акт А;Акт Б;Разница;Статус'];
  for(const row of all('.compare tbody tr')){
    const input=one('input',row), cell=one('.delta',row);
    const a=Number(row.dataset.rub)*100,b=inKopecks(input.value);
    const bad=Number.isNaN(b),missing=b===null,delta=a-(b??0);
    input.setAttribute('aria-invalid',String(bad));
    row.classList.toggle('warn',bad||missing||delta!==0);
    if(bad){invalid++;cell.textContent='Ошибка';cell.setAttribute('aria-label','Ошибка в сумме');continue;}
    const status=missing?'Нет записи':delta!==0?'Расхождение':'Совпадает';
    cell.textContent=rubles(delta);
    cell.setAttribute('aria-label',status+' — '+rubles(delta));
    flags+=Number(missing||delta!==0);
    total+=delta;
    csv.push([one('th',row).textContent,csvAmount(a),missing?'':csvAmount(b),csvAmount(delta),status].join(';'));
  }
  one('#save-money').disabled=invalid>0;
  one('#diff-title').textContent=invalid?'Проверьте ввод':flags?'Строк для проверки — '+flags:'Все суммы совпадают';
  one('#diff').textContent=invalid?'До 8 цифр и 2 знаков после запятой.':'Разница итогов — '+rubles(total)+' ₽';
  return invalid?null:csv.join('\r\n');
}
one('.compare').addEventListener('input',reconcile);
one('#reset-money').onclick=()=>{all('.compare input').forEach(x=>x.value=x.defaultValue);reconcile();};
one('#save-money').onclick=()=>{const csv=reconcile();if(csv)download('sverka.csv',csv,'text/csv');};
reconcile();

const start=one('#start');
function timeLabel(minutes){
  return String(Math.floor(minutes/60)%24).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')+(minutes>=1440?' (+1)':'');
}
function schedule(){
  const valid=!!start.value;
  const [hours,minutes]=(start.value||'00:00').split(':').map(Number);
  let t=hours*60+minutes, time=0;
  const result=[];
  for(const label of all('.block')){
    const check=one('input',label), range=one('output',label), n=Number(check.value);
    range.textContent='';
    if(!check.checked||!valid)continue;
    const entry=timeLabel(t)+' – '+timeLabel(t+n);
    range.textContent=entry;
    result.push(entry+'   '+one('span',label).firstChild.textContent);
    t+=n;time+=n;
  }
  one('#save-plan').disabled=!result.length;
  one('#total-time').textContent=!valid?'Укажите время начала':time?Math.floor(time/60)+' ч '+(time%60)+' мин':'Выберите хотя бы одну сессию';
  one('#plan-end').textContent=time?'Окончание в '+timeLabel(t)+(t>=1440?' · следующий день':''):'';
  return ['Программа дня',...result,'Общая продолжительность — '+time+' мин'].join('\r\n');
}
one('[data-panel=program]').addEventListener('input',schedule);
one('#reset-plan').onclick=()=>{start.value=start.defaultValue;all('.block input').forEach(c=>c.checked=c.defaultChecked);schedule();};
one('#save-plan').onclick=()=>download('programma.txt',schedule(),'text/plain');
schedule();

// Игра использует только локальное состояние этой страницы.
const board=one('#game-cards');
const names=['Круг','Треугольник','Звезда','Волна'];
const icons=[
  '<circle cx="30" cy="30" r="20" fill="#dc5034"/>',
  '<path fill="#116d66" d="M30 7 54 51H6z"/>',
  '<path fill="#7047bb" d="M30 3 37 22 57 23 41 36 47 56 30 44 13 56 19 36 3 23 23 22Z"/>',
  '<path d="M6 22q6-12 12 0t12 0t12 0t12 0M6 39q6-12 12 0t12 0t12 0t12 0" fill="none" stroke="#2861d5" stroke-width="6"/>'
];
let openCards=[],pairs=0,turns=0,flipTimer=null;
function gameState(){
  one('#game-status').textContent=pairs===4?(turns<=8?'Отлично, вы уложились в 8 ходов!':'Вы собрали все пары!'):'Найдено пар — '+pairs+' из 4';
  one('#game-moves').textContent='Ходов — '+turns;
}
function flipCard(card,index,value,front){
  card.innerHTML=front?'<svg viewBox="0 0 60 60" aria-hidden="true">'+icons[value]+'</svg>':'<span aria-hidden="true">?</span>';
  card.setAttribute('aria-label','Карточка '+(index+1)+(front?', '+names[value]:', закрыта'));
  card.classList.toggle('open',front);
}
function newGame(){
  clearTimeout(flipTimer);
  openCards=[];pairs=turns=0;
  board.replaceChildren();
  const deck=[0,0,1,1,2,2,3,3];
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  deck.forEach((value,i)=>{
    const card=document.createElement('button');
    flipCard(card,i,value,false);
    card.onclick=()=>{
      if(card.disabled||card.classList.contains('open')||openCards.length>=2)return;
      flipCard(card,i,value,true);
      openCards.push({card,i,value});
      if(openCards.length!==2)return;
      turns++;
      if(openCards[0].value===value){
        for(const x of openCards){x.card.disabled=true;x.card.classList.add('matched');}
        pairs++;
        openCards=[];
      }else{
        flipTimer=setTimeout(()=>{
          for(const x of openCards)flipCard(x.card,x.i,x.value,false);
          openCards=[];
        },920);
      }
      gameState();
    };
    board.append(card);
  });
  gameState();
}
one('#reset-game').onclick=newGame;
newGame();
