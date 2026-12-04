import express from 'express';
import { books } from './books.js';

export const app = express();
app.disable('x-powered-by');

app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode}`);
  });
  next();
});

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'nexus-api' }));
app.get('/books', (req, res) => res.json(books));
app.get('/books/:id', (req, res) => {
  const book = books.find((item) => item.id === req.params.id);
  if (!book) return res.status(404).json({ message: 'Libro no encontrado.' });
  res.json(book);
});
app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada.' }));
