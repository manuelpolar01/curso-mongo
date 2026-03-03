import express from 'express';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import homeRouter from './routes/home.router.js';
import studentsRouter from './routes/students.router.js';
import coursesRouter from './routes/courses.router.js';
import { startMongoDB } from './config/db/connect.config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Handlebars
app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(__dirname, 'views/layouts'),
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Rutas
app.use('/', homeRouter);
app.use('/api/students', studentsRouter);
app.use('/api/courses', coursesRouter);

// 404
app.use((req, res) => {
  res.status(404).render('404');
});

// Iniciar servidor y conexión MongoDB
const startServer = async () => {
  await startMongoDB();
  app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
};

startServer();