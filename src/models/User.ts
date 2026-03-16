import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  password: string;
  role: string;
}

const userSchema: Schema<IUser> = new Schema(
  {
    email:    { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role:     { type: String, required: true },
  },
  { discriminatorKey: 'role',
    timestamps: true,
    versionKey: false  
   }
);

export const User = mongoose.model<IUser>('User', userSchema);
