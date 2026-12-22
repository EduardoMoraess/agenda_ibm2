
import './App.css';
import logoIBM from './assets/logoIBM.png';
import AgendaCard from './components/AgendaCard';
import Footer from './components/Footer';
import InfoSection from './components/InfoSection';

function App() {
  // Dados da Agenda
  const agendaData = [
    {
      dataDay: "terca",
      hora: "19:30h",
      dia: "Terça-feira",
      diretor: "Francisca",
      estudo: "Mis. Jailda"
    },
    {
      dataDay: "quarta",
      hora: "17:00h",
      dia: "Quarta-feira",
      titulo: "Bazar no Calçadão da COHAB",
      diretor: "Não haverá culto de oração à tarde. Retornaremos na primeira quarta de janeiro."
    },
    {
      dataDay: "quinta",
      hora: "17:00h",
      dia: "Quinta-feira",
      titulo: "Véspera de Natal",
      diretor: "Não haverá reunião dos ministérios."
    },
    {
      dataDay: "sexta",
      hora: "19:30h",
      dia: "Sexta-feira",
      titulo: "Culto de Oração",
      diretor: "Isabele",
      louvor: "Zenaide"
    },
    {
      dataDay: "sabado",
      hora: "",
      dia: "Sábado",
      titulo: "Não haverá culto matutino",
      matutino: "Retornaremos no 1º sábado de janeiro."
    },
    {
      dataDay: "domingo",
      hora: "9:00h",
      dia: "Domingo - Manhã",
      titulo: "EBD",
      featured: true,
      extras: [
        { label: "Dir", valor: "Alex" },
        { label: "Estudo", valor: "Júnior N." },
        { label: "Discipulado", valor: "Mis. Jailda" },
      ]
    },
    {
      dataDay: "domingo-noite",
      hora: "19:00h",
      dia: "Domingo - Noite",
      titulo: "Culto de Natal",
      featured: true,
      extras: [
        { label: "Dir", valor: "Ministério Jovem" },
        { label: "Palavra de encerramento", valor: "Mis. Jailda" }
      ]
    },
  ];

  // Aniversariantes do mês
  const aniversariantes = [
    { destaque: "15", texto: "Julia" },
    { destaque: "26", texto: "João Victor" },
  ];

  // Pedidos de oração
  const pedidosOracao = [
    { destaque: "🇧🇷", texto: "Brasil" },
    { destaque: "👨‍👩‍👦‍👦", texto: "Familia" },
    { destaque: "📖", texto: "Pastores e Missionarios" },
    { destaque: "🏥", texto: "Saúde" },
    { destaque: "⛪", texto: "Igreja" },
  ];

  return (
    <div className="app-container">
      <div className="background-overlay"></div>

      <header className="main-header">
        <div className="logo">
          <img
            src={logoIBM}
            alt="logoIBM"
            style={{ width: '300px' }}
          />
        </div>

        <h1>IBM do Ipsep</h1>
        <p className="subtitle">Agenda Semanal</p>
        <div className="date-badge">21/12 a 27/12</div>
      </header>

      <main className="container">
        <div className="agenda-grid">
          {agendaData.map((item, index) => (
            <AgendaCard key={index} {...item} />
          ))}
        </div>
      </main>

      <InfoSection
        titulo="Aniversariantes do Mês de Dezembro"
        icone="🎂"
        itens={aniversariantes}
      />

      <InfoSection
        titulo="Pedidos de Oração"
        itens={pedidosOracao}
      />

      <Footer />
    </div>
  );
}

export default App;
