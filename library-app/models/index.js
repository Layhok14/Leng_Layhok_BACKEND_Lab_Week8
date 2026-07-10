import sequelize from '../config/database.js';
import LibraryMember from './LibraryMember.js';
import LibraryBook from './LibraryBook.js';
import Loan from './Loan.js';
import Review from './Review.js';

LibraryMember.belongsToMany(LibraryBook, { through: 'Favorites' });
LibraryBook.belongsToMany(LibraryMember, { through: 'Favorites' });

LibraryMember.belongsToMany(LibraryBook, { through: Loan, as: 'BorrowedBooks' });
LibraryBook.belongsToMany(LibraryMember, { through: Loan, as: 'Borrowers' });

LibraryMember.belongsToMany(LibraryBook, { through: Review, as: 'ReviewedBooks' });
LibraryBook.belongsToMany(LibraryMember, { through: Review, as: 'Reviewers' });

export { sequelize, LibraryMember, LibraryBook, Loan, Review };