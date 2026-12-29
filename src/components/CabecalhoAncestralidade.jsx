import React from 'react';

const NOMES = {
  humano: 'Humano',
  asura: 'Asura',
  charr: 'Charr',
  animus: 'Animus',
  kodan: 'Kodan',
  sylvari: 'Sylvari',
  norn: 'Norn',
  skritt: 'Skritt',
  drakan: 'Drakan',
  quaggan: 'Quaggan',
  hylek: 'Hylek',
  magnus: 'Magnus',
};

const PLURAIS = {
  humano: 'Humanos',
  drakan: 'Drakans',
  quaggan: 'Quaggans',
  hylek: 'Hyleks',
};

export default function CabecalhoAncestralidade({ ancestralId, setPaginaAtual, talentos = false }) {
  const nome = NOMES[ancestralId];
  const lista = talentos ? 'talentos-habilidades' : 'povos';
  const destino = talentos ? `povo-${ancestralId}` : `talento-${ancestralId}`;

  return (
    <header className="cabecalho-ancestralidade">
      <h1>{nome || (ancestralId === 'oficiais' ? 'Oficiais' : ancestralId)}</h1>
      <button className="botao-voltar" onClick={() => setPaginaAtual(lista)}>
        <span aria-hidden="true">←</span>
        {talentos ? 'Todas as Ancestralidades' : 'Voltar aos Povos'}
      </button>
      {nome && (
        <button className="botao-voltar" onClick={() => setPaginaAtual(destino)}>
          {talentos ? `História dos ${PLURAIS[ancestralId] || nome}` : 'Talentos e Habilidades'}
          <span aria-hidden="true">→</span>
        </button>
      )}
    </header>
  );
}
