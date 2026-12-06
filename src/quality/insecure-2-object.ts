const username = "admin'; DROP TABLE Users; --";
const queryString = `SELECT * FROM Users WHERE username='${username}'`;

// XSS

const userInput = '<script>alert("XSS");</script>';
const html = `<div>${userInput}</div>`;

// CSRF

app.post('/change-password', (req, res) => {
  const newPassword = req.body.newPassword;
  // Cambiar la contraseña sin verificar el token CSRF
});

// Deserialización

const data = JSON.parse(req.body);

// Credenciales

const dbPassword = process.env.DB_PASSWORD ?? '';
// const apiSecretKey = process.env.API_SECRET_KEY; // Nunca en el codigo
const config = {
  dbUsername: process.env.DB_USERNAME ?? 'admin',
  dbPassword: process.env.DB_PASSWORD ?? '',
  apiKey: process.env.API_KEY,
};

const hashedPassword = hash('password123');

// Nunca se registra la contrasena ni el valor de un secreto en el log.
console.error('Error: la contrasena ingresada no es valida');
