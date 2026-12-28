'use strict';
const one=(selector,node=document)=>node.querySelector(selector);
const all=(selector,node=document)=>Array.from(node.querySelectorAll(selector));

const menu=one('.menu');
const nav=one('#nav');
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
  nav.classList.toggle('show',open);
}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',e=>{ if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape' && nav.classList.contains('show')){setMenu(false);menu.focus();} });

if(one('#projects')){
  const cards=all('.work');
  const filters=all('[data-filter]');
  function filter(button){
    const type=button.dataset.filter;
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    let count=0;
    for(const card of cards){
      card.hidden=type!=='all' && !card.dataset.kind.split(' ').includes(type);
      if(!card.hidden) count++;
    }
    one('#count').textContent=String(count);
    const offer=one('#service-offer');
    const services={
      apps:'Спроектирую локальное приложение для работы с библиотекой, изображениями или документами. Предусмотрю проверку данных, сохранение и экспорт.',
      service:'Спроектирую лендинг, каталог или веб-сервис под ключ. Подключу поиск, фильтры, формы заявок и рассылки.',
      data:'Соберу данные с открытых страниц или через API. Подготовлю таблицу, интерактивную карту или аналитический дашборд.',
      bots:'Спроектирую сценарии Telegram-бота, настрою меню, подбор материалов и уведомления. Свяжу бота с вашим сервисом.',
      auto:'Напишу программу на Python для повторяющейся задачи. Например, для проверки таблиц, поиска расхождений или подготовки отчёта.'
    };
    offer.hidden=type==='all';
    one('p',offer).textContent=services[type]||'';
    one('#filter-info').textContent='Показано проектов — '+count;
  }
  filters.forEach(button=>button.addEventListener('click',()=>filter(button)));
  const dialogs=all('dialog[data-case]');
  function closeProject(){
    if(history.state?.inCase){history.back();}
    else {location.hash='projects';}
  }
  function updateProject(){
    const active=dialogs.find(d=>d.dataset.case===location.hash.slice(1));
    dialogs.forEach(d=>{ if(d!==active && d.open)d.close(); });
    document.documentElement.classList.toggle('locked',!!active);
    if(!active || active.open)return;
    const link=one('[data-open="'+active.dataset.case+'"]');
    if(link.closest('article').hidden) filter(filters[0]);
    active.showModal();
    active.scrollTop=0;
    one('.dialog-shell',active).scrollTop=0;
  }
  all('.case-link').forEach(link=>link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0) return;
    e.preventDefault();
    history.pushState({inCase:true},'',link.hash);
    updateProject();
  }));
  for (const modal of dialogs){
    one('.close-case',modal).addEventListener('click',closeProject);
    modal.addEventListener('click',e=>{if(e.target===modal)closeProject();});
    modal.addEventListener('cancel',e=>{e.preventDefault();closeProject();});
    const switches=all('[data-shot]',modal);
    switches.forEach((s,i)=>s.addEventListener('click',()=>{
      switches.forEach(b=>b.setAttribute('aria-pressed',String(b===s)));
      all('figure',modal).forEach((fig,j)=>fig.hidden=i!==j);
    }));
  }
  addEventListener('hashchange',updateProject);
  addEventListener('popstate',updateProject);
  updateProject();
}
