import { Types } from "mongoose";
import { Request } from "express";
import { HydratedDocument, Model } from "mongoose";

export interface UserFields {
  username: string;
  password: string;
  token: string;
}

export type UserWithoutId = Omit<UserFields, "token">;

export interface UserMethods {
  checkPassword(password: string): Promise<boolean>;
  generateToken(): void;
}

export type UserModel = Model<UserFields, {}, UserMethods>;

export interface RequestWithUser extends Request {
  user?: HydratedDocument<UserFields, UserMethods>;
}

export interface PostFields {
  user: Types.ObjectId | UserFields;
  title: string;
  description?: string;
  image?: string;
  datetime: string;
}

export type PostWithoutId = Omit<PostFields, "datetime">;

export interface CommentFields {
  user: Types.ObjectId | UserFields;
  post: Types.ObjectId;
  text: string;
}
