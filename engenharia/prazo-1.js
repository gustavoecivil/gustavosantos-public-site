(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const meta = byId('meta');
  const troca = byId('cenario');
  const bars = [...byId('semanas').querySelectorAll('rect[data-area]')];
  function mostrar(){
    const m = Number(meta.value);
    let n = 0;
    for (const bar of bars) {
      const ok = Number(bar.dataset.area) >= m;
      bar.classList.toggle('atingiu',ok);
      if(ok) n++;
    }
    byId('metaOut').textContent = m + ' m²';
    meta.setAttribute('aria-valuetext',m + ' metros quadrados');
    byId('corte').setAttribute('d','M0 ' + (170 - m * 0.4) + 'H500');
    byId('leitura').textContent = n === 0 ?
      'Em nenhuma das ' + bars.length + ' semanas a equipe chegou a ' + m + ' m².' :
      'A equipe atingiu a meta de ' + m + ' m² em ' + n + ' de ' + bars.length + ' semanas.';
    troca.textContent = m === 300 ? 'Testar a entrega de 280 m²' : 'Voltar à meta de 300 m²';
    byId('decisao').textContent = m === 300 ?
      'E se um cômodo de 20 m² puder ficar para depois, sem atrapalhar a próxima equipe? Vale testar antes de pagar por uma equipe parada.' :
      m === 280 ?
      'Com 20 m² a menos, a equipe teria cumprido o combinado em oito semanas, o dobro. Antes de marcar a data, confiro se dá para liberar parte da área sem gerar retrabalho.' :
      n === 0 ?
      'Eu revisaria o prazo com o responsável pela execução antes de fechar a data. Se ela for fixa, precisamos avaliar outra sequência de trabalho.' :
      n === bars.length ?
      'Com a área livre e o material disponível, eu reservaria a data. Combinaria uma vistoria antes de liberar a próxima etapa.' :
      n >= 7 ?
      'Eu deixaria a data pré-agendada e conferiria a produção na quarta-feira, a tempo de ajustar a mobilização.' :
      'Antes de mobilizar a próxima equipe, eu verificaria quais ambientes podem ser entregues por etapas. Assim você reduz o risco de pagar por tempo de espera.';
  }
  troca.addEventListener('click', () => {
    meta.value = Number(meta.value) === 300 ? '280' : '300';
    mostrar();
  });
  troca.hidden = false;
  meta.addEventListener('input', mostrar);
  mostrar();
  meta.disabled = false;
  byId('indicacao').hidden = false;
})();
