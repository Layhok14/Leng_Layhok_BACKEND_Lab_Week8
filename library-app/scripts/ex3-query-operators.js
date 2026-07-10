import { Op } from 'sequelize';
import sequelize from '../config/database.js';
import LibraryBook from '../models/LibraryBook.js';

await sequelize.sync({ force: true });
await LibraryBook.bulkCreate([
  { title: 'Dune', author: 'Frank Herbert', publishedYear: 1965, pages: 412, price: 25, stock: 3, genre: 'sci-fi' },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', publishedYear: 1937, pages: 310, price: 15, stock: 0, genre: 'fiction' },
  { title: '1984', author: 'George Orwell', publishedYear: 1949, pages: 328, price: 12, stock: 5, genre: 'fiction' },
  { title: 'A Brief History of Time', author: 'Stephen Hawking', publishedYear: 1988, pages: 256, price: 30, stock: 2, genre: 'non-fiction' },
  { title: 'Steve Jobs', author: 'Walter Isaacson', publishedYear: 2011, pages: 656, price: 35, stock: 0, genre: 'biography' },
  { title: 'The Martian', author: 'Andy Weir', publishedYear: 2011, pages: 369, price: 22, stock: 4, genre: 'sci-fi' },
]);

const expensive = await LibraryBook.findAll({
  where: { price: { [Op.gt]: 20 } },
});

const affordable = await LibraryBook.findAll({
  where: { price: { [Op.lte]: 20 } },
});

const midRange = await LibraryBook.findAll({
  where: { price: { [Op.between]: [10, 30] } },
});

const outOfStock = await LibraryBook.findAll({
  where: { stock: 0 },
});

console.log('Expensive:', expensive.length);
console.log('Affordable:', affordable.length);
console.log('Mid-range:', midRange.length);
console.log('Out of stock:', outOfStock.length);