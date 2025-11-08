
const companySchema = new Schema({
  name: { type: String, required: true, index: true },
  website: String,
  industry: String,
  size: Number,
  address: {
    line1: String, city: String, state: String, country: String, zip: String
  },
  tags: [String],
  deleted: { type: Boolean, default: false },
}, { timestamps: true });

companySchema.index({ name: "text", industry: "text" });

module.exports = mongoose.model('Company', companySchema);