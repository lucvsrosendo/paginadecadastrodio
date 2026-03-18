import { useMemo, useState } from 'react';
import Button from './Button';
import Input from './Input';
import { validateSignUpForm } from '../utils/validators';
import styles from './SignUpForm.module.css';

const initialValues = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function SignUpForm() {
  const [values, setValues] = useState(initialValues);
  const [touchedFields, setTouchedFields] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const errors = useMemo(() => validateSignUpForm(values), [values]);

  const displayErrors = {
    name: touchedFields.name ? errors.name : '',
    email: touchedFields.email ? errors.email : '',
    password: touchedFields.password ? errors.password : '',
    confirmPassword: touchedFields.confirmPassword ? errors.confirmPassword : '',
  };

  const isFormValid =
    Object.keys(errors).length === 0 &&
    Object.values(values).every((value) => value.trim() !== '');

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

    setSubmitMessage('');
  };

  const handleBlur = ({ target }) => {
    const { name } = target;

    setTouchedFields((currentFields) => ({
      ...currentFields,
      [name]: true,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setTouchedFields({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });

    if (!isFormValid) {
      return;
    }

    setIsLoading(true);
    setSubmitMessage('');

    setTimeout(() => {
      setIsLoading(false);
      setSubmitMessage('Cadastro realizado com sucesso.');
      setValues(initialValues);
      setTouchedFields({});
    }, 1500);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Nova conta</span>
        <h2 className={styles.title}>Cadastre-se</h2>
        <p className={styles.subtitle}>
          Preencha os dados abaixo para criar seu acesso.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <Input
          id="name"
          label="Nome"
          name="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Seu nome completo"
          error={displayErrors.name}
        />

        <Input
          id="email"
          label="Email"
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="voce@email.com"
          error={displayErrors.email}
        />

        <Input
          id="password"
          label="Senha"
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Minimo de 6 caracteres"
          error={displayErrors.password}
        />

        <Input
          id="confirmPassword"
          label="Confirmar senha"
          type="password"
          name="confirmPassword"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Repita sua senha"
          error={displayErrors.confirmPassword}
        />

        <Button disabled={!isFormValid} isLoading={isLoading}>
          Cadastrar
        </Button>

        <p
          className={`${styles.feedback} ${
            submitMessage ? styles.feedbackVisible : ''
          }`}
          aria-live="polite"
        >
          {submitMessage || ' '}
        </p>
      </form>
    </div>
  );
}

export default SignUpForm;
