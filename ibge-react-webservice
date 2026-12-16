import { useState, useEffect } from 'react';

export default function App() {
  const [nome, setNome] = useState('Pedro');
  const [busca, setBusca] = useState('Pedro');
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    async function buscarFrequenciaIBGE() {
      if (!busca.trim()) return;
      setCarregando(true);
      try {
        // localidade=31 corresponde ao estado de Minas Gerais na base do IBGE
        const response = await fetch(`https://servicodados.ibge.gov.br/api/v2/censos/nomes/${busca.trim()}?localidade=31`);
        const json = await response.json();
        setDados(json[0]?.res || []);
      } catch (err) {
        setDados([]);
      } finally {
        setCarregando(false);
      }
    }
    buscarFrequenciaIBGE();
  }, [busca]);

  function handleSearch(e) {
    e.preventDefault();
    setBusca(nome);
  }

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif', color: '#f1f5f9' }}>
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, color: '#38bdf8' }}>Censo Histórico de Nomes — IBGE (MG)</h1>
        <p style={{ color: '#94a3b8', marginTop: 6 }}>Consumo de Web Service REST em React (Localidade: Minas Gerais - Código 31)</p>
      </header>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite um nome próprio..."
          style={{ flex: 1, padding: 12, borderRadius: 8, border: '1px solid #334155', background: '#1e293b', color: 'white' }}
        />
        <button type="submit" style={{ padding: '12px 20px', borderRadius: 8, border: 'none', background: '#38bdf8', color: '#0f172a', fontWeight: 700, cursor: 'pointer' }}>
          Consultar IBGE
        </button>
      </form>

      {carregando ? (
        <p>Consultando base censitária do IBGE...</p>
      ) : dados.length === 0 ? (
        <p style={{ color: '#f87171' }}>Nenhum registro encontrado para "{busca}" em Minas Gerais.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 12 }}>
          {dados.map((item) => (
            <div key={item.periodo} style={{ background: '#1e293b', padding: 16, borderRadius: 8, border: '1px solid #334155' }}>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Período: {item.periodo.replace(/\[/g, '').replace(/,/g, ' a ')}</span>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#38bdf8', marginTop: 6 }}>
                {item.frequencia.toLocaleString('pt-BR')} <small style={{ fontSize: '0.8rem', fontWeight: 400 }}>registros</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
