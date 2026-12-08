import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const posts = pgTable('post', {
  id: serial('id').primaryKey(),

  title: varchar('title', {
    length: 255,
  }).notNull(),

  content: text('content').notNull(),

  author: varchar('author', { length: 255 }).notNull(),

  createdAt: timestamp('created_at')
    .defaultNow()
    .notNull(),
});