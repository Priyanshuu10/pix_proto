import mongoose from 'mongoose';
import { ALL_PERMISSIONS } from '../constants/permissions.js';

const { Schema } = mongoose;

const roleSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Role name is required'],
      trim: true,
      unique: true,
      minlength: 2,
      maxlength: 60,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    permissions: {
      type: [String],
      default: [],
      validate: {
        validator: (perms) => perms.every((p) => ALL_PERMISSIONS.includes(p)),
        message: 'One or more permissions are not recognized',
      },
    },
    // System roles (Super Admin, Store Manager, Support) are seeded on
    // boot and cannot be deleted or have their permissions edited via
    // the API, guaranteeing there is always at least one full-access role.
    isSystem: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);


const Role = mongoose.model('Role', roleSchema);

export default Role;
