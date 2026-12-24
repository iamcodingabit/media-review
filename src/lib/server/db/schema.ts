
import { relations, sql } from "drizzle-orm";
import { check, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const Genre = sqliteTable("genre", {
  id: integer().primaryKey(),
  name: text().notNull(),
});

export const GenreRelations = relations(Genre, ({ many }) => ({
  mediaList: many(Media),
}));

export const Media = sqliteTable("media", {
  id: integer().primaryKey(),
  title: text().notNull(),
  // BETWEEN 1 AND 5
  rating: integer().default(1),
  review: text(),
  genreId: integer("genre_id").notNull().references(() => Genre.id),
  typeId: integer("type_id").notNull().references(() => Type.id),
},
(table) => [
	check("review_check1", sql`${table.review} BETWEEN 1 AND 5`)
]
);

export const MediaRelations = relations(Media, ({ one }) => ({
  genre: one(Genre, { fields: [Media.genreId], references: [Genre.id] }),
  type: one(Type, { fields: [Media.typeId], references: [Type.id] }),
}));

export const Type = sqliteTable("type", {
  id: integer().primaryKey(),
  name: text().notNull(),
});

export const TypeRelations = relations(Type, ({ many }) => ({
  mediaList: many(Media),
}));
