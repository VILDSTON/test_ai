import mongoose from 'mongoose';
import Resource from '../models/Resource.js';

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const getResources = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 100);
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Resource.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Resource.countDocuments()
    ]);

    return res.json({
      success: true,
      data: {
        items,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit) || 1
        }
      }
    });
  } catch (error) {
    return next(error);
  }
};

export const getResourceById = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid resource id.' });
    }

    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    return res.json({ success: true, data: { item: resource } });
  } catch (error) {
    return next(error);
  }
};

export const createResource = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const resource = await Resource.create({ title, description });

    return res.status(201).json({ success: true, data: { item: resource } });
  } catch (error) {
    return next(error);
  }
};

export const updateResource = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid resource id.' });
    }

    const { title, description } = req.body;
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true, runValidators: true }
    );

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    return res.json({ success: true, data: { item: resource } });
  } catch (error) {
    return next(error);
  }
};

export const deleteResource = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid resource id.' });
    }

    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    return res.json({ success: true, data: { id: req.params.id } });
  } catch (error) {
    return next(error);
  }
};
