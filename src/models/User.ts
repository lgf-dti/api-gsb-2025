import mongoose, { Document, Schema } from 'mongoose';
import { IUser } from './interfaces/IUser';

export { IUser };

export type IUserDocument = IUser & Document;

const userSchema: Schema<IUserDocument> = new Schema(
  {
    email:    { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role:     { type: String, required: true },
  },
  {
    discriminatorKey: 'role',
    timestamps: true,
    versionKey: false  
  }
);

export const User = mongoose.model<IUserDocument>('User', userSchema);
