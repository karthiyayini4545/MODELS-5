const Contact = require('../models/contact');

exports.list = async (req, res, next) => {
  const { page = 1, limit = 25, q, companyId } = req.query;
  const filter = { deleted: false };
  if (companyId) filter.company = companyId;
  if (q) filter.$text = { $search: q };
  const skip = (page - 1) * limit;
  const [total, items] = await Promise.all([
    Contact.countDocuments(filter),
    Contact.find(filter).skip(skip).limit(Number(limit)).populate('company owner')
  ]);
  res.json({ meta: { page, limit, total }, items });
};