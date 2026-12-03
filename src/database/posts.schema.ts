import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const posts = pgTable('post',{
    id:serial('id').primaryKey(),
    title:varchar('title',{
    length:255,
    }).notNull(),
    cotent:text('content').notNull(),
    author:varchar('author').notNull(),
     createdAt: timestamp('created_at')
    .defaultNow()
    .notNull(),
});