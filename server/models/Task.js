import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:       { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  status:      { type: String, enum: ['pending','in-progress','completed'], default: 'pending' },
  priority:    { type: String, enum: ['low','medium','high'], default: 'medium' },
  dueDate:     { type: Date },
  tags:        [{ type: String }],
}, { timestamps: true });

// Compound index for user+status queries
taskSchema.index({ user: 1, status: 1 });
taskSchema.index({ user: 1, priority: 1 });

export default mongoose.model('Task', taskSchema);
