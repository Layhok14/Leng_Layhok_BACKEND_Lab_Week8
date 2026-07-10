import { LibraryMember, LibraryBook } from '../models/index.js';

export async function borrowBook(req, res) {
  const { memberId, bookId } = req.query;

  try {
    const member = await LibraryMember.findByPk(memberId);
    const book   = await LibraryBook.findByPk(bookId);

    await member.addBorrowedBooks(book, {
      through: { borrowedAt: new Date(), returnedAt: null },
    });

    res.status(201).json({ message: 'Book borrowed' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function returnLoan(req, res) {
  const { id } = req.params;

  try {
    const member = await LibraryMember.findByPk(id);
    const books = await member.getBorrowedBooks();
    for (const book of books) {
      if (!book.Loan.returnedAt) {
        await book.Loan.update({ returnedAt: new Date() });
      }
    }
    res.json({ message: 'Loan returned' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getMemberLoans(req, res) {
  const { id } = req.params;

  try {
    const member = await LibraryMember.findByPk(id, {
      include: { model: LibraryBook, as: 'BorrowedBooks' },
    });
    res.json(member.BorrowedBooks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function rateBook(req, res) {
  const { memberId, bookId } = req.query;
  const { rating } = req.body;

  try {
    const member = await LibraryMember.findByPk(memberId);
    const book   = await LibraryBook.findByPk(bookId);

    await member.addReviewedBooks(book, {
      through: { rating },
    });

    res.status(201).json({ message: 'Book rated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAverageRating(req, res) {
  const { id } = req.params;

  try {
    const book = await LibraryBook.findByPk(id, {
      include: { model: LibraryMember, as: 'Reviewers' },
    });

    let sum = 0;
    for (const reviewer of book.Reviewers) {
      sum += reviewer.Review.rating;
    }
    const average = sum / book.Reviewers.length;

    res.json({ title: book.title, averageRating: average });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}