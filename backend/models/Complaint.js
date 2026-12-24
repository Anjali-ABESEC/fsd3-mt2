const mongoose = require('mongoose');

const ALLOWED_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const ALLOWED_STATUSES = ['Pending', 'In Progress', 'Resolved'];

const complaintSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      uppercase: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ALLOWED_CATEGORIES,
        message: 'Invalid complaint category',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ALLOWED_STATUSES,
        message: 'Status must be Pending, In Progress, or Resolved',
      },
      default: 'Pending',
    },
  },
  {
    timestamps: true,
    collection: 'complaints',
  }
);

module.exports = mongoose.model('Complaint', complaintSchema);