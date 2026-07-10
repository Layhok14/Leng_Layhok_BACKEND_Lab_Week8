import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';

class LibraryBook extends Model {
  getAgeInYears() {
    return new Date().getFullYear() - this.publishedYear;
  }

  isLongRead() {
    return this.pages > 400;
  }
}

LibraryBook.init(
  {
    title:         { type: DataTypes.STRING, allowNull: false },
    author:        { type: DataTypes.STRING, allowNull: false },
    publishedYear: DataTypes.INTEGER,
    pages:         DataTypes.INTEGER,
    price:         { type: DataTypes.FLOAT, defaultValue: 0 },
    stock:         { type: DataTypes.INTEGER, defaultValue: 0 },
    genre:         DataTypes.ENUM('fiction', 'non-fiction', 'sci-fi', 'biography'),
  },
  { sequelize, modelName: 'LibraryBook' }
);

export default LibraryBook;