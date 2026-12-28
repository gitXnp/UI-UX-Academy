import mongoose from 'mongoose';

const { Schema } = mongoose;
const Mixed = Schema.Types.Mixed;
const obj = () => ({ type: Mixed, default: () => ({}) });

/* ------------------------------------------------------------------ */
/* Content collections (seeded from src/seed/data) — flexible shape   */
/* ------------------------------------------------------------------ */
const content = (name, extra = {}) =>
  mongoose.model(name, new Schema(extra, { strict: false, versionKey: false }));

export const Level = content('Level', { n: { type: Number, index: true }, slug: { type: String, index: true } });
export const Resource = content('Resource', { id: { type: String, index: true }, custom: Boolean });
export const GlossaryTerm = content('GlossaryTerm', { id: { type: String, index: true } });
export const Project = content('Project', { id: { type: String, index: true } });
export const CaseStudy = content('CaseStudy', { id: { type: String, index: true } });
export const Skill = content('Skill', { id: { type: String, index: true } });

/* ------------------------------------------------------------------ */
/* Learner state — one document (single-learner local app)            */
/* ------------------------------------------------------------------ */
const learnerSchema = new Schema(
  {
    key: { type: String, unique: true, default: 'default' },
    checklist: obj(), // { lessonId: [bool] }  (key-point items + exercise)
    quickChecks: obj(), // { lessonId: { attempts, passed } }
    assignments: obj(), // { assignmentId: { done, evidence, at } }  (includes level practicals)
    assessments: obj(), // { "1": { best, passed, attempts: [{pct, at}] } }
    completedAt: obj(), // { lessonId: iso }  — only present when a lesson is truly complete
    reviewedAt: obj(), // { lessonId: iso }
    resourceState: obj(), // { resourceId: { bookmarked, explored, note } }
    projectProgress: obj(), // { projectId: { tasks, testing, presentation, docs, completedAt } }
    timeLog: obj(), // { 'YYYY-MM-DD': seconds }
    bookmarks: { type: [String], default: [] },
    position: {
      levelSlug: String,
      lessonId: String,
      at: Date,
    },
    settings: {
      displayName: { type: String, default: 'Learner', maxlength: 40 },
      theme: { type: String, enum: ['dark', 'light'], default: 'dark' },
      motion: { type: String, enum: ['system', 'reduce', 'full'], default: 'system' },
      dailyTargetMin: { type: Number, default: 30, min: 5, max: 600 },
      passMark: { type: Number, default: 70, min: 50, max: 100 },
      notifications: {
        reminders: { type: Boolean, default: false },
        reminderTime: { type: String, default: '19:00', match: /^\d{2}:\d{2}$/ },
        revision: { type: Boolean, default: true },
        weeklySummary: { type: Boolean, default: true },
      },
    },
    activity: {
      type: [new Schema({ at: Date, type: { type: String }, ref: String, label: String }, { _id: false })],
      default: [],
    },
  },
  { timestamps: true, versionKey: false, minimize: false }
);
export const Learner = mongoose.model('Learner', learnerSchema);

/* ------------------------------------------------------------------ */
/* User-created collections                                            */
/* ------------------------------------------------------------------ */
export const Task = mongoose.model(
  'Task',
  new Schema(
    {
      title: { type: String, required: true, maxlength: 200 },
      notes: { type: String, default: '', maxlength: 2000 },
      priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
      due: { type: String, default: null }, // YYYY-MM-DD
      done: { type: Boolean, default: false },
      doneAt: { type: Date, default: null },
      lessonId: { type: String, default: '' },
    },
    { timestamps: true, versionKey: false }
  )
);

export const Note = mongoose.model(
  'Note',
  new Schema(
    {
      kind: { type: String, enum: ['note', 'checklist', 'link'], default: 'note' },
      title: { type: String, required: true, maxlength: 160 },
      body: { type: String, default: '', maxlength: 20000 },
      url: { type: String, default: '', maxlength: 600 },
      items: { type: [{ text: { type: String, maxlength: 300 }, done: Boolean, _id: false }], default: [] },
      lessonId: { type: String, default: '' },
    },
    { timestamps: true, versionKey: false }
  )
);

export const PortfolioEntry = mongoose.model(
  'PortfolioEntry',
  new Schema(
    {
      title: { type: String, required: true, maxlength: 160 },
      role: { type: String, default: '', maxlength: 160 },
      summary: { type: String, default: '', maxlength: 1000 },
      problem: { type: String, default: '', maxlength: 4000 },
      process: { type: String, default: '', maxlength: 6000 },
      outcome: { type: String, default: '', maxlength: 4000 },
      link: { type: String, default: '', maxlength: 600 },
      projectId: { type: String, default: '' },
      status: { type: String, enum: ['draft', 'ready'], default: 'draft' },
    },
    { timestamps: true, versionKey: false }
  )
);
