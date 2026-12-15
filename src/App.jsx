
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
      diretor: "Mis. Jailda",
      estudo: "Mis. Jailda"
    },
    {
      dataDay: "quarta",
      hora: "15:30h",
      dia: "Quarta-feira",
      titulo: "🙏 Culto de Oração",
      diretor: "Dalvinha"
    },
    {
      dataDay: "quinta",
      hora: "17:00h",
      dia: "Quinta-feira",
      titulo: "Bazar no Calçadão da COHAB"
    },
    {
      dataDay: "sexta",
      hora: "19:30h",
      dia: "Sexta-feira",
      titulo: "Culto de Oração",
      diretor: "Dalvinha",
      louvor: "Zenaide"
    },
    {
      dataDay: "sabado",
      hora: "6:00h às 7:00h",
      dia: "Sábado",
      titulo: "Culto Matutino",
      matutino: "Não haverá Culto Jovem"
    },
    {
      dataDay: "domingo",
      hora: "9:00h",
      dia: "Domingo - Manhã",
      titulo: "EBD",
      featured: true,
      extras: [
        { label: "Dir", valor: "Aninha" },
        { label: "Estudo", valor: "Júnior N." },
        { label: "Discipulado", valor: "Mis. Jailda" },
      ]
    },
    {
      dataDay: "domingo-noite",
      hora: "19:00h",
      dia: "Domingo - Noite",
      titulo: "Culto de Celebração",
      featured: true,
      extras: [
        { label: "Dir", valor: "Dc° Márcio" },
        { label: "Mensagem", valor: "Mis. Jailda" }
      ]
    },
  ];

  const aniversariantes = [
    // Dias dos aniversarios das pessoas da igreja
    { destaque: "15", texto: "Julia" },
    { destaque: "26", texto: "João Victor" },
  ];

  const pedidosOracao = [
    // Pedidos de oração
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
          <img src={logoIBM} alt="logoIBM" style={{ width: '300px' }} />
        </div>
        <h1>IBM do Ipsep</h1>
        <p className="subtitle">Agenda Semanal</p>
        <div className="date-badge">14/12 a 20/12</div>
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
