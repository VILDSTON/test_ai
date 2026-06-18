import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [2, 'Title must be at least 2 characters long'],
    maxlength: [120, 'Title must be at most 120 characters long']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [5, 'Description must be at least 5 characters long'],
    maxlength: [2000, 'Description must be at most 2000 characters long']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  versionKey: false
});

const Resource = mongoose.model('Resource', resourceSchema);

export default Resource;
