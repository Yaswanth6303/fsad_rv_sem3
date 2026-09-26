import express from 'express';
const app = express();
const PORT = 3000;

app.use(express.json());

const books = [
  {
    id: 1,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    quantity: 10,
    price: 399,
  },
  {
    id: 2,
    title: 'Atomic Habits',
    author: 'James Clear',
    quantity: 15,
    price: 499,
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    quantity: 8,
    price: 699,
  },
  {
    id: 4,
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    quantity: 12,
    price: 799,
  },
  {
    id: 5,
    title: 'JavaScript: The Good Parts',
    author: 'Douglas Crockford',
    quantity: 6,
    price: 599,
  },
  {
    id: 6,
    title: 'Design Patterns',
    author: 'Erich Gamma',
    quantity: 5,
    price: 899,
  },
  {
    id: 7,
    title: "You Don't Know JS",
    author: 'Kyle Simpson',
    quantity: 9,
    price: 450,
  },
  {
    id: 8,
    title: 'Deep Work',
    author: 'Cal Newport',
    quantity: 7,
    price: 550,
  },
];

app.get('/', (_req, res) => {
  return res.status(200).json({
    message: 'Healthy Server',
  });
});

app.get('/books', (_req, res) => {
  return res.status(200).json({
    books,
  });
});

app.post('/book', (req, res) => {
  const book = req.body;

  books.push(book);

  return res.status(201).json({
    newBook: book,
  });
});

app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);

  const bookIndex = books.findIndex((book) => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  const updatedBook = {
    ...books[bookIndex],
    ...req.body,
    id: books[bookIndex].id,
  };

  books[bookIndex] = updatedBook;

  return res.status(200).json({
    message: 'Book updated successfully',
    book: updatedBook,
  });
});

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);

  const bookIndex = books.findIndex((book) => book.id === id);

  if (bookIndex === -1) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  const deletedBook = books.splice(bookIndex, 1);

  return res.status(200).json({
    message: 'Book deleted successfully',
    book: deletedBook[0],
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening in http://localhost:${PORT}`);
});
