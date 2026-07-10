import { Op } from 'sequelize';
import { sequelize, LibraryMember, LibraryBook, Loan } from '../models/index.js';

await sequelize.sync({ force: true });

// Seed data
const alice = await LibraryMember.create({ firstName: 'Alice', lastName: 'A' });
const bob = await LibraryMember.create({ firstName: 'Bob', lastName: 'B' });
const charlie = await LibraryMember.create({ firstName: 'Charlie', lastName: 'C' });

const dune = await LibraryBook.create({ title: 'Dune', author: 'Frank Herbert', publishedYear: 1965, pages: 412 });
const hobbit = await LibraryBook.create({ title: 'The Hobbit', author: 'J.R.R. Tolkien', publishedYear: 1937, pages: 310 });
const martian = await LibraryBook.create({ title: 'The Martian', author: 'Andy Weir', publishedYear: 2011, pages: 369 });

await alice.addBorrowedBooks(dune, { through: { borrowedAt: '2025-06-01', returnedAt: null } });
await alice.addBorrowedBooks(hobbit, { through: { borrowedAt: '2025-06-10', returnedAt: null } });
await bob.addBorrowedBooks(dune, { through: { borrowedAt: '2025-06-05', returnedAt: null } });
await charlie.addBorrowedBooks(martian, { through: { borrowedAt: '2025-06-15', returnedAt: null } });

// Q2 – Eager loading fix
const members = await LibraryMember.findAll({
  include: { model: LibraryBook, as: 'BorrowedBooks' },
});

for (const member of members) {
  const books = member.BorrowedBooks;
  console.log(`${member.firstName}:`, books.map(b => b.title));
}

// Q3 – Filter on included model
const duneReaders = await LibraryMember.findAll({
  include: {
    model: LibraryBook,
    as: 'BorrowedBooks',
    where: { title: 'Dune' },
  },
});

console.log('Dune readers:', duneReaders.map(m => m.firstName));