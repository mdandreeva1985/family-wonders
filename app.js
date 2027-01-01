(function(){
  'use strict';
  const F=window.FamilyWonders,by=id=>document.getElementById(id);
  const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!==undefined)a.textContent=text;return a};
  const moveFocus=(id)=>by(id).focus();
  let route=[],charades=[],calendar=[],checked=new Set();
  const spotSelect=by('gift-spot');
  F.spots.forEach(s=>{const option=el('option','',s.name);option.value=s.id;spotSelect.appendChild(option)});
  spotSelect.value='toys';
  function card(number,topic,icon,text,sub){
    const c=el('article','activity-card');const header=el('div','card-top');header.append(el('span','',topic),el('span','card-number',String(number)));c.append(header);
    const i=el('span','card-icon',icon);i.setAttribute('aria-hidden','true');c.append(i,el('p','',text));if(sub)c.append(el('span','card-sub',sub));return c;
  }
  function renderHunt(){
    route=F.hunt(by('hunt-age').value,spotSelect.value,Math.random,route);
    by('hunt-cards').replaceChildren();by('hunt-plan').replaceChildren();
    route.forEach((clue,i)=>{
      by('hunt-cards').append(card(clue.number,clue.last?'Финальная загадка':'Подсказка',clue.icon,clue.clue,'Семейные чудеса'));
      const li=el('li');const lead=el('strong','',i===0?'Карточка 1: ':'Карточка '+(i+1)+': ');
      li.append(lead,document.createTextNode(i===0?'вручить ребёнку.':'спрятать '+route[i-1].spot.toLowerCase()+'.'));by('hunt-plan').append(li);
    });
    const final=el('li');final.append(el('strong','','Подарок: '),document.createTextNode('оставить '+route[route.length-1].spot.toLowerCase()+'.'));by('hunt-plan').append(final);
  }
  function renderCharades(){
    charades=F.makeCharades(by('charade-age').value,Math.random,charades);
    const holder=by('charade-cards');holder.replaceChildren();
    charades.forEach((item,i)=>holder.append(card(i+1,'Фант',item.icon,item.text,'Можно пропустить или сделать вместе.')));
  }
  function renderCalendar(newWeek=true,focusIndex=-1){
    if(newWeek){calendar=F.makeCalendar(by('calendar-age').value,Math.random,calendar);checked.clear();}
    const holder=by('calendar-cards');holder.replaceChildren();
    calendar.forEach((item,i)=>{
      const c=card(i+1,'День '+(i+1),item.icon,item.title+'\n'+item.text);c.className+=' calendar-card';
      const actions=el('div','day-actions'),label=el('label','day-check'),input=el('input');input.type='checkbox';input.id='day-check-'+i;input.checked=checked.has(i);label.htmlFor=input.id;label.append(input,el('span','','Выполнено'));input.setAttribute('aria-label','День '+(i+1)+': выполнено');
      input.addEventListener('change',()=>{if(input.checked)checked.add(i);else checked.delete(i);progress()});
      const reroll=el('button','reroll','↻ Заменить');reroll.type='button';reroll.id='replace-day-'+i;reroll.setAttribute('aria-label','Заменить задание дня '+(i+1));reroll.addEventListener('click',()=>{calendar=F.replaceIdea(by('calendar-age').value,calendar,i);checked.delete(i);renderCalendar(false,i)});
      actions.append(label,reroll);c.append(actions);holder.append(c);
    });
    progress();if(focusIndex>=0)moveFocus('replace-day-'+focusIndex);
  }
  function progress(){by('progress').textContent=checked.size+' из 7 дней отмечено.'+(checked.size===7?' Все семь чудес выполнены! ✨':'')}
  const validPrint=new Set(['hunt','plan','charades','calendar']);
  let reopenPlan=null;
  function clearPrint(){delete document.body.dataset.print;if(reopenPlan!==null){reopenPlan.open=false;reopenPlan=null;}}
  function print(kind){
    if(!validPrint.has(kind))throw new Error('Unknown activity');
    if(kind==='plan'){const detail=by('plan-print').closest('details');if(detail&&!detail.open){detail.open=true;reopenPlan=detail}}
    document.body.dataset.print=kind;
    window.print();
  }
  window.addEventListener('beforeprint',()=>{if(!document.body.dataset.print)document.body.dataset.print='hunt'});
  window.addEventListener('afterprint',clearPrint);
  [['print-hunt','hunt'],['print-plan','plan'],['print-charades','charades'],['print-calendar','calendar']].forEach(([id,kind])=>by(id).addEventListener('click',()=>print(kind)));
  ['hunt-age','gift-spot'].forEach(id=>by(id).addEventListener('change',renderHunt));by('hunt-shuffle').addEventListener('click',renderHunt);
  by('charade-age').addEventListener('change',renderCharades);by('charade-shuffle').addEventListener('click',renderCharades);
  by('calendar-age').addEventListener('change',()=>renderCalendar());by('calendar-shuffle').addEventListener('click',()=>renderCalendar());
  renderHunt();renderCharades();renderCalendar();
})();
