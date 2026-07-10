import sequelize from '../config/database.js';
import LibraryMember from '../models/LibraryMember.js';

await sequelize.sync({ force: true });

const member = await LibraryMember.create({
  firstName: 'Sokha',
  lastName: 'Chan',
  booksBorrowedCount: 7,
});

console.log(member.getFullName());
console.log(member.isFrequentReader());