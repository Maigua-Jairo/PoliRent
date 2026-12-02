export default {
  testEnvironment: 'node',
  verbose: true,
  testMatch: ['**/tests/**/*.test.js'],
  // VALIDAR_FINES_DE_SEMANA=false, NOTIFICAR_POR_CORREO=false y Prestamo.aggregate simulado en cada prueba
  setupFilesAfterEnv: ['<rootDir>/tests/entorno.js'],
  transform: {},
};
