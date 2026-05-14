const commonService = require('../service/common_service');

exports.getInitApp = async (req, res, next) => {
  try {
    const services = commonService.getInitAppData();
    res.status(200).json({ success: true, data: services });
  } catch (err) {
    next(err);
  }
};