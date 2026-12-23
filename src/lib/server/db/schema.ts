import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

//media
export const media = sqliteTable('media', {
	id: integer().primaryKey({autoIncrement: true}),
	title: text('title').notNull(),
	description: text('description'),
	rating: integer()
});

/*
//genre
export const genre = sqliteTable('genre', {
	id: integer().primaryKey({autoIncrement: true}),
	name: text('name').notNull(),
});

//type
export const type = sqliteTable('type', {
	id: integer().primaryKey({autoIncrement: true}),
	title: text('title').notNull(),
	priority: integer('priority').notNull().default(1)
});
*/