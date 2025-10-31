import { Document, ObjectId } from "mongodb"

export type Book = Document & {
  _id?: ObjectId,
  title: string,
  author: string,
  pages: number,
  createdAt: Date,
  updatedAt: Date
}