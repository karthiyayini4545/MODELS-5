const opportunitySchema = new Schema({
  title: { type: String, required: true },
  company: { type: Schema.Types.ObjectId, ref: 'Company' },
  contact: { type: Schema.Types.ObjectId, ref: 'Contact' },
  owner: { type: Schema.Types.ObjectId, ref: 'User' },
  amount: { type: Number, default: 0 },
  currency: { type: String, default: 'USD' },
  stage: { type: String, enum: ['Prospecting','Qualification','Proposal','Negotiation','Closed-Won','Closed-Lost'], default: 'Prospecting' },
  probability: { type: Number, min: 0, max: 100 },
  closeDate: Date,
  closedAt: Date,
  lostReason: String
}, { timestamps: true });

module.exports = mongoose.model('Opportunity', opportunitySchema);