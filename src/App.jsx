```jsx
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
      titulo: "Culto de Oração",
      diretor: "Mis. Jailda"
    },
    {
      dataDay: "quarta",
      hora: "",
      dia: "Quarta-feira",
      titulo: "Não haverá culto de oração",
      diretor: "Retornaremos na próxima semana."
    },
    {
      dataDay: "quinta",
      hora: "22:00h",
      dia: "Quinta-feira",
      titulo: "Culto de Ano Novo na Sede"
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
      hora: "7:00h",
      dia: "Domingo",
      titulo: "Confraternização da Igreja",
      featured: true,
      extras: [
        { label: "Saída", valor: "7:00h" },
        { label: "Destino", valor: "Shalom" },
        { label: "Transporte", valor: "Iremos na Ducato" }
      ]
    },
    {
      dataDay: "domingo-noite",
      hora: "19:00h",
      dia: "Domingo - Noite",
      titulo: "Culto de Celebração",
      featured: true,
      extras: [
        { label: "Dir", valor: "Ministério Feminino" },
        { label: "Mensagem", valor: "Mis. Jailda" }
      ]
    },
  ];

  // Aniversariantes do mês
  const aniversariantes = [
    { destaque: "15", texto: "Julia" },
    { destaque: "26", texto: "João Victor" },
    { destaque: "30", texto: "Egleuma" },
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
        <div className="date-badge">28/12 a 03/01/27</div>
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
```
