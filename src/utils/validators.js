const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSignUpForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Informe seu nome.';
  }

  if (!values.email.trim()) {
    errors.email = 'Informe seu email.';
  } else if (!emailRegex.test(values.email)) {
    errors.email = 'Digite um email valido.';
  }

  if (!values.password) {
    errors.password = 'Informe sua senha.';
  } else if (values.password.length < 6) {
    errors.password = 'A senha deve ter pelo menos 6 caracteres.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirme sua senha.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'As senhas precisam ser iguais.';
  }

  return errors;
}
