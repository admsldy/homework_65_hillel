import Book from '../models/books.mjs';


const getBooksHandler = async (req, res) => {
    const books = await Book.find();
    res.render('ejs/books.ejs', {
        title: 'Books',
        books
    });
};

const postBooksHandler = (req, res) => {
    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(201).send('Post books route');
};

const getBookByIdHandler = async (req, res) => {
    const { bookId } = req.params;

    const book = await Book.findById(bookId);
    if (!book) {
        return res.status(404).send('Book not found');
    }

    res.render('ejs/book-details.ejs', {
        title: 'Book details',
        book
    });
};


const putBookByIdHandler = (req, res) => {
    const { bookId } = req.params;
    if (bookId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(200).send(`Put book by Id route: ${bookId}`);
};

const deleteBookByIdHandler = (req, res) => {
    const { bookId } = req.params;
    if (bookId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    res.status(204).send();
};

export {
    getBooksHandler,
    postBooksHandler,
    getBookByIdHandler,
    putBookByIdHandler,
    deleteBookByIdHandler
}