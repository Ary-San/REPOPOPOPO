export const isUtecEmail = (email: string) => /^[^\s@]+@utec\.edu\.pe$/i.test(email.trim());
export const isStrongPassword = (password: string) => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);
export const isPeruvianPhone = (phone: string) => /^\d{9}$/.test(phone.trim());
export const isStudentCode = (code: string) => /^U\d{9}$/.test(code.trim().toUpperCase());
export const isValidCycle = (cycle: number) => Number.isInteger(cycle) && cycle >= 1 && cycle <= 12;

export const validateRegister = (payload: {
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  studentCode: string;
  cycle: number;
}) => {
  if (!isUtecEmail(payload.email)) return "Usa tu correo institucional @utec.edu.pe.";
  if (!isStrongPassword(payload.password)) return "La contrasena debe tener minimo 8 caracteres, letras y numeros.";
  if (payload.password !== payload.confirmPassword) return "Las contrasenas no coinciden.";
  if (!isPeruvianPhone(payload.phone)) return "El telefono debe tener 9 digitos.";
  if (!isStudentCode(payload.studentCode)) return "El codigo debe tener formato U#########.";
  if (!isValidCycle(payload.cycle)) return "El ciclo debe estar entre 1 y 12.";
  return null;
};
