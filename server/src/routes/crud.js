import express from 'express';
import mongoose from 'mongoose';
import { wrap, bad, HttpError } from '../util.js';

/**
 * Small CRUD router factory.
 *  clean(body, partial)  -> validated field object (throws via bad())
 *  afterUpdate(prev, next) -> optional side effect (activity logging etc.)
 */
export function crudRouter(Model, { clean, afterUpdate } = {}) {
  const r = express.Router();
  const oid = (id) => {
    if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'Invalid id');
    return id;
  };

  r.get('/', wrap(async (_req, res) => res.json(await Model.find().sort({ createdAt: -1 }).lean())));

  r.post(
    '/',
    wrap(async (req, res) => {
      const doc = clean(req.body || {}, false);
      const created = await Model.create(doc);
      res.status(201).json(created.toObject());
    })
  );

  r.patch(
    '/:id',
    wrap(async (req, res) => {
      oid(req.params.id);
      const prev = await Model.findById(req.params.id).lean();
      if (!prev) throw new HttpError(404, 'Not found');
      const patch = clean(req.body || {}, true);
      if (!Object.keys(patch).length) bad('Nothing to update');
      const next = await Model.findByIdAndUpdate(req.params.id, patch, { new: true, runValidators: true }).lean();
      if (afterUpdate) await afterUpdate(prev, next);
      res.json(next);
    })
  );

  r.delete(
    '/:id',
    wrap(async (req, res) => {
      oid(req.params.id);
      const del = await Model.findByIdAndDelete(req.params.id);
      if (!del) throw new HttpError(404, 'Not found');
      res.json({ ok: true });
    })
  );

  return r;
}
