import SignUpForm from './components/SignUpForm';
import styles from './App.module.css';

function App() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.badge}>DIO React Challenge</div>
        <h1 className={styles.title}>Crie sua conta e comece a evoluir no React</h1>
        <p className={styles.description}>
          Tela de cadastro com validacao, feedback amigavel e experiencia moderna
          para dispositivos desktop e mobile.
        </p>

        <div className={styles.highlights}>
          <div className={styles.highlightCard}>
            <strong>Validacao em tempo real</strong>
            <span>Campos obrigatorios, email valido e confirmacao de senha.</span>
          </div>

          <div className={styles.highlightCard}>
            <strong>UX moderna</strong>
            <span>Estados visuais claros, loading no envio e layout responsivo.</span>
          </div>
        </div>
      </section>

      <section className={styles.formSection}>
        <SignUpForm />
      </section>
    </main>
  );
}

export default App;
