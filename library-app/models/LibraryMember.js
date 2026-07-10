import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const LibraryMember = sequelize.define('LibraryMember', {
  firstName:          DataTypes.STRING,
  lastName:           DataTypes.STRING,
  booksBorrowedCount: { type: DataTypes.INTEGER, defaultValue: 0 },
});

LibraryMember.prototype.getFullName = function () {
  return `${this.firstName} ${this.lastName}`;
};

LibraryMember.prototype.isFrequentReader = function () {
  return this.booksBorrowedCount >= 5;
};

export default LibraryMember;