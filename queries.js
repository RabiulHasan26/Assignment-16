// MongoDB Students Assignment

// ==========================================
// Task 1: Insert Queries
// ==========================================

// Insert One Student
db.students.insertOne({
  name: 'Hasan',
  age: 22,
  department: 'CSE',
  cgpa: 3.7,
});

// Insert Multiple Students
db.students.insertMany([
  {
    name: 'Rafi',
    age: 21,
    department: 'EEE',
    cgpa: 3.55,
  },
  {
    name: 'Jannat',
    age: 23,
    department: 'CSE',
    cgpa: 3.85,
  },
]);

// ==========================================
// Task 2: Find Queries
// ==========================================

// Show all students
db.students.find();

// Show only one student by name
db.students.findOne({
  name: 'Karim',
});

// Show only name and department
db.students.find(
  {},
  {
    name: 1,
    department: 1,
    _id: 0,
  },
);

// ==========================================
// Task 3: Filter Queries
// ==========================================

// Age greater than 20
db.students.find({
  age: { $gt: 20 },
});

// Department is CSE
db.students.find({
  department: 'CSE',
});

// CGPA greater than or equal to 3.50
db.students.find({
  cgpa: { $gte: 3.5 },
});

// ==========================================
// Task 4: Sort & Limit
// ==========================================

// Sort by CGPA - Highest First
db.students.find().sort({
  cgpa: -1,
});

// Show only first 3 students
db.students.find().limit(3);

// Top 3 students by CGPA
db.students.find().sort({ cgpa: -1 }).limit(3);

// ==========================================
// Task 5: Update Queries
// ==========================================

// Update one student's department
db.students.updateOne(
  {
    name: 'Karim',
  },
  {
    $set: {
      department: 'EEE',
    },
  },
);

// Increase one student's CGPA
db.students.updateOne(
  {
    name: 'Karim',
  },
  {
    $inc: {
      cgpa: 0.1,
    },
  },
);

// ==========================================
// Task 6: Delete Queries
// ==========================================

// Delete one student by name
db.students.deleteOne({
  name: 'Hasan',
});

// ==========================================
// Task 7: Practice Commands
// ==========================================

// Count total number of students
db.students.countDocuments();

// Show all unique departments
db.students.distinct('department');
