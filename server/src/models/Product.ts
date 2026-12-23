import { Schema, model, type Model, type Types } from "mongoose";
import { STATUSES, seoSchema, type Status } from "./Service.js";

export interface IProduct {
  name: string;
  slug: string;
  tagline: string;
  category: string;
  badge: string;
  heroImage: string;
  summary: string;
  description: string;
  deployment: string;
  techStack: string[];
  highlights: string[];
  metrics: { value: string; label: string }[];
  modules: { title: string; desc: string }[];
  relatedCaseStudySlug: string;
  featured: boolean;
  order: number;
  status: Status;
  seo: Record<string, unknown>;
  createdBy: Types.ObjectId | null;
  updatedBy: Types.ObjectId | null;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct, Model<IProduct>>(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true },
    tagline: { type: String, default: "", trim: true, maxlength: 300 },
    category: { type: String, default: "Enterprise ERP", trim: true, maxlength: 80, index: true },
    badge: { type: String, default: "", trim: true, maxlength: 60 },
    heroImage: { type: String, default: "", trim: true },
    summary: { type: String, default: "", trim: true, maxlength: 500 },
    description: { type: String, default: "" },
    deployment: { type: String, default: "", trim: true, maxlength: 200 },
    techStack: [{ type: String, trim: true, maxlength: 40 }],
    highlights: [{ type: String, trim: true, maxlength: 300 }],
    metrics: [
      {
        _id: false,
        value: { type: String, required: true, trim: true, maxlength: 30 },
        label: { type: String, required: true, trim: true, maxlength: 60 },
      },
    ],
    modules: [
      {
        _id: false,
        title: { type: String, required: true, trim: true, maxlength: 120 },
        desc: { type: String, default: "", trim: true, maxlength: 400 },
      },
    ],
    relatedCaseStudySlug: { type: String, default: "", trim: true, maxlength: 160 },
    featured: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
    status: { type: String, enum: STATUSES, default: "published", index: true },
    seo: { type: seoSchema, default: () => ({}) },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User", default: null },
    deletedAt: { type: Date, default: null, index: true },
  },
  { timestamps: true, optimisticConcurrency: true }
);

export const Product = model<IProduct>("Product", productSchema);
