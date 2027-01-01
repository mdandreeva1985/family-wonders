(function () {
  'use strict';
  const M = window.MathGames;
  const by = id => document.getElementById(id);
  const number = (n, digits = 1) => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: digits }).format(n);
  const money = n => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(n);
  function range(id, update) { by(id).addEventListener('input', update); }
  const NS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, parent) {
    const item = document.createElementNS(NS, name);
    for (const [k,v] of Object.entries(attrs)) item.setAttribute(k, String(v));
    if (parent) parent.appendChild(item);
    return item;
  }
  function label(parent,x,y,text,attrs={}) { const t = el('text',{x,y,fill:'#765541','font-size':13,'font-weight':650,'text-anchor':'middle',...attrs},parent);t.textContent=text;return t; }
  const toppings = [[-0.44,-0.46,0.12],[0.2,-0.5,0.13],[0.52,-0.06,0.11],[-0.36,0.15,0.13],[0.18,0.13,0.14],[-0.09,0.51,0.13],[0.45,0.49,0.1]];
  function pizza(svg, x, diameter, id) {
    const r = diameter * 1.6;
    const g = el('g',{transform:'translate('+x+' 86) scale('+(r/100)+')'},svg);
    el('ellipse',{cx:3,cy:5,rx:103,ry:101,fill:'#ccaa7a',opacity:'.4'},g);
    el('circle',{r:100,fill:'#a96130'},g);
    el('circle',{r:96,fill:'url(#dough)'},g);
    el('circle',{r:84,fill:'#c84e2a'},g);
    el('circle',{r:78,fill:'url(#cheese)'},g);
    for (let i=0;i<20;i++) {
      const a=i*2.39996; const dist=20+((i*37)%57);
      el('circle',{cx:Math.cos(a)*dist,cy:Math.sin(a)*dist,r:3+(i%3),fill:i%2?'#d49c47':'#fff0b0',opacity:'.5'},g);
    }
    toppings.forEach(([a,b,s], index)=>{
      el('circle',{cx:a*100,cy:b*100,r:s*100,fill:'#c64b37',stroke:'#9d3e2e','stroke-width':1.5},g);
      for(let j=0;j<4;j++) el('circle',{cx:a*100+Math.cos(j*2.1+index)*s*49,cy:b*100+Math.sin(j*2.1+index)*s*49,r:1.5,fill:'#f0ab88'},g);
    });
    for(const [x0,y0,angle] of [[-60,-14,22],[22,62,47],[0,-30,-66],[54,-38,30],[-12,16,5]]) {
      const leaf = el('g',{transform:'translate('+x0+' '+y0+') rotate('+angle+')'},g);
      el('path',{d:'M -10 0 Q0 -11 13 0 Q0 11 -10 0',fill:'#43834c',stroke:'#376f47','stroke-width':1.2},leaf);
      el('path',{d:'M-8 0H10',stroke:'#76a764','stroke-width':1},leaf);
    }
    for (let i=0;i<4;i++) {
      const a=i*Math.PI/4;
      el('line',{x1:-Math.cos(a)*84,y1:-Math.sin(a)*84,x2:Math.cos(a)*84,y2:Math.sin(a)*84,stroke:'#b7753c','stroke-width':2,opacity:.45},g);
    }
    el('line',{x1:x-r,y1:164,x2:x+r,y2:164,stroke:'#92744e','stroke-width':1.5},svg);
    el('path',{d:'M '+(x-r)+' 159v10 M '+(x+r)+' 159v10',stroke:'#92744e','stroke-width':1.5},svg);
    label(svg,x,187,diameter+' см',{'font-size':15});
  }
  function renderPizza() {
    const b = Number(by('big').value), s = Number(by('small').value);
    by('big-value').textContent = b + ' см';by('small-value').textContent = s + ' см';
    const values = M.pizzaCompare(b,s);
    by('pizza-area-big').textContent = number(values.big);
    by('pizza-area-small').textContent = number(values.small);
    const max=Math.max(values.big,values.small);
    by('pizza-bar-big').style.width=(values.big/max*100)+'%';
    by('pizza-bar-small').style.width=(values.small/max*100)+'%';
    const svg=by('pizza-svg');svg.replaceChildren();
    const defs=el('defs',{},svg);
    const dough=el('radialGradient',{id:'dough',cx:'42%',cy:'33%',r:'68%'},defs);
    [['0%','#fbe4a6'],['72%','#f2bd66'],['100%','#c68245']].forEach(([offset,color])=>el('stop',{offset,'stop-color':color},dough));
    const cheese=el('radialGradient',{id:'cheese'},defs);
    [['0%','#ffe3a2'],['70%','#f4c45f'],['100%','#e1a53b']].forEach(([offset,color])=>el('stop',{offset,'stop-color':color},cheese));
    el('rect',{x:10,y:2,width:246,height:198,rx:15,fill:'#fff2dd'},svg);
    el('rect',{x:270,y:2,width:360,height:198,rx:15,fill:'#e8f4e9'},svg);
    pizza(svg,133,b,0);pizza(svg,366,s,1);pizza(svg,532,s,2);
    svg.setAttribute('aria-label','Большая пицца диаметром '+b+' см. Две маленькие диаметром '+s+' см. Единый масштаб.');
    const result=by('pizza-result');
    if(values.winner==='equal') result.textContent='При одинаковой общей цене оба варианта одинаково выгодны.';
    else { const percent=Math.abs(values.difference)/Math.min(values.big,values.small)*100; result.textContent=(values.winner==='big'?'Одна большая':'Две маленькие')+' дают на '+number(percent)+'% больше пиццы. Разница — '+number(Math.abs(values.difference))+' см².'; }
  }
  range('big',renderPizza);range('small',renderPizza);
  by('pizza-example').addEventListener('click',()=>{by('big').value=32;by('small').value=24;renderPizza();});
  by('pizza-equal').addEventListener('click',()=>{by('big').value=28;by('small').value=28;renderPizza();});
  let chosen = new Set([0,1,2,3,4]);
  let total = 12;
  function showFraction() {
    const f=M.fraction(chosen.size,total);
    by('numerator').textContent=f.n;by('denominator').textContent=f.d;
    by('reduced-n').textContent=f.rn;by('reduced-d').textContent=f.rd;
    const reduce=f.n!==f.rn || f.d!==f.rd;
    by('fraction-equals').hidden=!reduce;by('fraction-reduced').hidden=!reduce;
    by('fraction-percentage').textContent=number(f.percent,2)+'%';
    const state=f.n===0?'Ты пока не выбрал ни одного кусочка.':f.n===f.d?'Ты выбрал всю плитку!':f.n*2===f.d?'Ровно половина шоколадки!':'Выбрано '+f.n+' из '+f.d+' равных кусочков.';
    by('chocolate-result').textContent=state;
    for (const button of by('chocolate-grid').children) {
      const pressed=chosen.has(Number(button.dataset.index));
      button.setAttribute('aria-pressed',String(pressed));
      button.textContent=pressed?'✓':'';
    }
  }
  function createChocolate(reset) {
    const [rows,cols]=by('grid-size').value.split('x').map(Number);
    total=rows*cols;if(reset)chosen.clear();
    const grid=by('chocolate-grid');grid.replaceChildren();
    grid.style.setProperty('--cols',cols);
    for(let i=0;i<total;i++) {
      const b=document.createElement('button');b.type='button';b.className='choco-piece';b.dataset.index=i;b.setAttribute('aria-label','Кусочек '+(i+1)+' из '+total);
      b.addEventListener('click',()=>{if(chosen.has(i))chosen.delete(i);else chosen.add(i);showFraction();});
      grid.appendChild(b);
    }
    showFraction();
  }
  by('grid-size').addEventListener('change',()=>createChocolate(true));
  by('half').addEventListener('click',()=>{chosen.clear();for(let i=0;i<total/2;i++)chosen.add(i);showFraction();});
  by('clear-chocolate').addEventListener('click',()=>{chosen.clear();showFraction();});
  function renderDiscounts() {
    const input=by('price'), raw=Number(input.value);
    const price=Number.isFinite(raw)? Math.min(1e6,Math.max(0,raw)):0;
    const first=Number(by('discount-one').value),second=Number(by('discount-two').value);
    by('one-value').textContent=first+'%';by('two-value').textContent=second+'%';
    const d=M.discounts(price,first,second);
    by('original-price').textContent=money(d.price);by('first-price').textContent=money(d.afterFirst);by('final-price').textContent=money(d.final);by('effective').textContent=number(d.effective,2)+'%';by('saving').textContent=money(d.saving);
    by('paid-bar').style.width=(100-d.effective)+'%';by('saved-bar').style.width=d.effective+'%';
    const result=by('discount-result');
    if(input.value==='' || !Number.isFinite(raw) || raw<0 || raw>1e6){ result.textContent='Введите цену от 0 до 1 000 000 ₽.';return; }
    const add=first+second;const difference=add-d.effective;
    if(price===0) result.textContent='При нулевой исходной цене платить нечего; процент рассчитан по правилу последовательных скидок.';
    else if(difference<1e-8)result.textContent='Итоговая скидка '+number(d.effective,2)+'%. В этом случае сложение процентов даёт тот же результат.';
    else result.textContent='Не '+number(add,2)+'%, а '+number(d.effective,2)+'%! Вторая скидка составляет '+money(d.afterFirst*second/100)+' от уже сниженной цены.';
  }
  range('discount-one',renderDiscounts);range('discount-two',renderDiscounts);
  by('price').addEventListener('input',renderDiscounts);
  by('price').addEventListener('change',()=>{const p=by('price');if(p.value===''||!Number.isFinite(Number(p.value)))p.value=0;else p.value=Math.min(1e6,Math.max(0,Number(p.value)));renderDiscounts();});
  by('sale-example').addEventListener('click',()=>{by('price').value=1000;by('discount-one').value=50;by('discount-two').value=20;renderDiscounts();});
  by('no-extra').addEventListener('click',()=>{by('discount-two').value=0;renderDiscounts();});
  renderPizza();createChocolate(false);renderDiscounts();
})();
