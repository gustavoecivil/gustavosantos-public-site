(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id,text) => { el(id).textContent=text; };
  const value = id => Number(el(id).value);
  const fmt = v => v.toLocaleString('pt-BR',{maximumFractionDigits:2});
  const money = v => 'R$ '+fmt(v);
  const menu = document.querySelector('.choose');
  const buttons = [...menu.querySelectorAll('button')];
  function choose(button){
    buttons.forEach(b=>{
      const active=b===button;
      b.setAttribute('aria-pressed',String(active));
      el(b.getAttribute('aria-controls')).hidden=!active;
    });
  }
  buttons.forEach(b=>b.addEventListener('click',()=>choose(b)));
  function medicao(){
    const a=value('lev'),b=value('bol'),gap=b-a;
    set('levOut',fmt(a)+' m²');set('bolOut',fmt(b)+' m²');
    set('vl',money(80*a));set('vb',money(80*b));set('gap',money(Math.abs(gap)*80));
    set('medText',gap===0?'As quantidades coincidem. Verifique também a qualidade do serviço e os critérios de aceite.':
      gap>0?'A cobrança supera o levantamento em '+fmt(gap)+' m². Confira a memória de cálculo antes de aprovar o boletim.':
        'O boletim registra '+fmt(-gap)+' m² a menos que o levantamento. Confira se a diferença ficou para a próxima medição.');
  }
  function agua(){
    const q=value('flux'),h=value('horas');
    set('fluxOut',q+' L/h');set('horasOut',h+' h');
    set('vol',fmt(q*h)+' L');set('projecao',fmt(q*24)+' L');
    set('aviso',q?'Confira boias, torneiras e o horário da irrigação antes de atribuir a causa a um vazamento.':'Não há fluxo registrado nesse intervalo. Verifique se o sensor permanece ativo.');
  }
  function energia(){
    const b=value('bat'),p=value('pot');
    const need=p*12/1000,minutes=Math.round(b*60000/p);
    set('batOut',fmt(b)+' kWh');set('potOut',fmt(p)+' W');set('reserva',fmt(need)+' kWh');
    set('autonomia',Math.floor(minutes/60)+' h'+(minutes%60?' '+(minutes%60)+' min':''));
    set('nota',b===need?'A reserva cobre as 12 horas sem folga.':b>need?'Após 12 horas de uso, restariam '+fmt(b-need)+' kWh úteis.':'Faltariam '+fmt(need-b)+' kWh úteis para completar as 12 horas.');
  }
  const meses=['Jun','Jul','Ago','Set','Out','Nov','Dez','Jan'],nome=['junho','julho','agosto','setembro','outubro','novembro'];
  // Medição acumulada a preços unitários fixos. Valores financeiros em milhares de reais.
  const plano=[6,16,27,42,59,75,92.5,100],real=[5.5,14,25,38.5,54,68],med=[50,130,230,355,490,640],pago=[35,95,180,280,420,580];
  function curva(){
    const i=value('mes'),dev=plano[i]-real[i];
    set('dif','−'+fmt(dev)+' p.p.');
    set('brief','Em '+nome[i]+', a obra chegou a '+fmt(real[i])+'% diante dos '+fmt(plano[i])+'% previstos. '+money(real[i]*10000-med[i]*1000)+' em serviços ainda aguardam medição aprovada.');
    set('produzido',money(real[i]*10000));set('medido',money(med[i]*1000));set('pago',money(pago[i]*1000));
    const X=j=>46+46*j,Y=n=>156-n*1.4;
    const axis=[0,25,50,75,100].map(v=>'<path d="M46 '+Y(v)+'H368" stroke="#414141"/><text y="'+(Y(v)+4)+'" x="37" text-anchor="end">'+v+'%</text>').join('');
    const labels=meses.map((m,j)=>'<text x="'+X(j)+'" y="179" text-anchor="middle">'+m+'</text>').join('');
    const series=(s,c,d)=>'<polyline fill="none" stroke="'+c+'" stroke-width="2.5" '+(d?'stroke-dasharray="6 4"':'')+' points="'+s.map((v,j)=>X(j)+','+Y(v)).join(' ')+'"/><circle cx="'+X(i)+'" cy="'+Y(s[i])+'" r="3.5" fill="'+c+'"/>';
    const desc=meses.map((m,j)=>m+' previsto '+fmt(plano[j])+'%'+(j<=i?', realizado '+fmt(real[j])+'%':'')).join('. ');
    el('lineChart').innerHTML='<svg viewBox="0 0 390 190" role="img" aria-label="Avanço físico de junho de 2026 a janeiro de 2027. '+desc+'"><g font-size="12" fill="#dedbd4">'+axis+labels+'<path d="M'+X(i)+' 12 V156" stroke="#999" stroke-dasharray="2 4"/>'+series(plano,'#d3d0c9',true)+series(real.slice(0,i+1),'#b88b4f',false)+'</g></svg>';
  }
  for(const [id,fn] of [['lev',medicao],['bol',medicao],['flux',agua],['horas',agua],['bat',energia],['pot',energia]])el(id).addEventListener('input',fn);
  el('mes').addEventListener('change',curva);
  function openLink(){
    const target=document.getElementById(location.hash.slice(1));
    const tab=buttons.find(b=>b.getAttribute('aria-controls')===target?.id);
    if(tab){choose(tab);el('paineis').scrollIntoView();}
    if(target?.tagName==='DETAILS')target.open=true;
  }
  medicao();agua();energia();curva();choose(buttons[0]);menu.hidden=false;
  window.addEventListener('hashchange',openLink);openLink();
})();
