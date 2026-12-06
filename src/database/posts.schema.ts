import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,integer
} from 'drizzle-orm/pg-core';
import { user } from './user.schema';
export const posts = pgTable('post',{
    id:serial('id').primaryKey(),
    title:varchar('title',{
    length:255,
    }).notNull(),
    cotent:text('content').notNull(),
    authorId: integer('author_id')
    .references(() => user.id)
    .notNull(),
     createdAt: timestamp('created_at')
    .defaultNow()
    .notNull(),
});