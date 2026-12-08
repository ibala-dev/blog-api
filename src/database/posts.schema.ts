import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
} from 'drizzle-orm/pg-core';

import {user} from './user.schema'

export const posts = pgTable('post', {
  id: serial('id').primaryKey(),

  title: varchar('title', {
    length: 255,
  }).notNull(),

  content: text('content').notNull(),

  authorId: integer('author_id')
    .notNull()
    .references(() => user.id),

  createdAt: timestamp('created_at')
    .defaultNow()
    .notNull(),
});