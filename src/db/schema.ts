import {
	index,
	integer,
	pgTable,
	primaryKey,
	serial,
	text,
	timestamp,
	uuid,
	varchar,
} from "drizzle-orm/pg-core";

export const projectTable = pgTable(
	"project",
	{
		id: uuid().primaryKey().defaultRandom(),
		slug: varchar({ length: 255 }).notNull(),
		displayName: varchar("display_name", { length: 255 }).notNull(),
		createdAt: timestamp("created_at").notNull().defaultNow(),
		updatedAt: timestamp("updated_at").notNull().defaultNow(),
	},
	(t) => [index("project_id_idx").on(t.id)],
);

export const genreTable = pgTable(
	"genre",
	{ id: serial().primaryKey(), genre: varchar({ length: 255 }).notNull() },
	(t) => [index("genre_id_idx").on(t.id)],
);

export const projectGenreTable = pgTable(
	"project_genre",
	{
		projectId: uuid("project_id")
			.notNull()
			.references(() => projectTable.id),
		genreId: integer("genre_id")
			.notNull()
			.references(() => genreTable.id),
	},
	(t) => [
		primaryKey({ name: "project_genre_pkey", columns: [t.projectId, t.genreId] }),
		index("project_genre_wid_gid_idx").on(t.projectId, t.genreId),
		index("project_genre_genre_id_idx").on(t.genreId),
	],
);

export const assetTable = pgTable(
	"asset",
	{
		id: uuid().primaryKey().defaultRandom(),
		projectId: uuid("project_id")
			.notNull()
			.references(() => projectTable.id),
		slug: varchar({ length: 255 }).notNull(),
		displayName: varchar("display_name", { length: 255 }).notNull(),
		createdAt: timestamp("created_at").notNull().defaultNow(),
		updatedAt: timestamp("updated_at").notNull().defaultNow(),
	},
	(t) => [index("asset_id_idx").on(t.id)],
);

export const tagTable = pgTable(
	"tag",
	{ id: serial().primaryKey(), name: varchar({ length: 255 }).notNull() },
	(t) => [index("tag_id_idx").on(t.id), index("tag_name_idx").on(t.name)],
);

export const assetTagTable = pgTable(
	"asset_tag",
	{
		assetId: uuid("asset_id")
			.notNull()
			.references(() => assetTable.id),
		tagId: integer("tag_id")
			.notNull()
			.references(() => tagTable.id),
	},
	(t) => [
		primaryKey({ name: "asset_tag_pkey", columns: [t.assetId, t.tagId] }),
		index("asset_tag_aid_tid_idx").on(t.assetId, t.tagId),
		index("asset_tag_tag_id_idx").on(t.tagId),
	],
);

export const assetHierarchyTable = pgTable(
	"asset_hierarchy",
	{
		parentAssetId: uuid("parent_asset_id")
			.notNull()
			.references(() => assetTable.id),
		childAssetId: uuid("child_asset_id")
			.notNull()
			.references(() => assetTable.id),
	},
	(t) => [
		primaryKey({
			name: "parent_asset_child_asset_pkey",
			columns: [t.parentAssetId, t.childAssetId],
		}),
		index("asset_hierarchy_pid_cid_idx").on(t.parentAssetId, t.childAssetId),
		index("asset_hierarchy_child_id_idx").on(t.childAssetId),
	],
);

export const resourceTable = pgTable(
	"resource",
	{
		id: uuid().primaryKey().defaultRandom(),
		assetId: uuid("asset_id")
			.notNull()
			.references(() => assetTable.id),
		path: text().notNull(),
		createdAt: timestamp("created_at").notNull().defaultNow(),
		updatedAt: timestamp("updated_at").notNull().defaultNow(),
	},
	(t) => [index("resource_id_idx").on(t.id)],
);
