import { db } from "#lib/server/db/index.ts";
import { eq } from "drizzle-orm";
import type { Actions } from "./$types";
import type { PageServerLoad } from "./$types";
import { fail } from "@sveltejs/kit";
import { Genre, Media, Type } from "#lib/server/db/schema.ts";

export const load: PageServerLoad = async() => {
    return {
        media: await db.select().from(Media).orderBy(Media.title),
        genre: await db.select().from(Genre),
        type: await db.select().from(Type).orderBy(Type.name),
    }
}

export const actions = {
    create: async({request}) => {
        const data = await request.formData();
        const title = String(data.get("title")).trim();
        const rating = Number(data.get("rating"));
        const review = String(data.get("review")).trim();
        const genreId = Number(data.get("genre"));
        const typeId = Number(data.get("type"));

        await db.insert(Media).values({
            title: title,
            rating: rating,
            review: review,
            genreId: genreId,
            typeId: typeId,
        })

        return{success:true};
    },
    delete: async({request}) => {
        const data = await request.formData();
        const id = Number(data.get("id"));

        await db.delete(Media).where(eq(Media.id, id));

        return{success:true};
    }
} satisfies Actions
/*
export const load: PageServerLoad = async() => {
    return {
        media: await db.select().from(media).orderBy(media.title)
    }
}

export const actions = {
    create: async({request}) => {
        const data = await request.formData();
        const title = String(data.get('title')).trim();
        const description = String(data.get('description')).trim();
        const rating = Number(data.get('rating'));

        if(!title) {
            return fail(400, {title, missing: true})
        }
        
        await db
        .insert(media)
        .values({title: title, description: description, rating: rating})

        return{success: true};
    },
    delete: async({request}) => {
        const data = await request.formData();
        const id = Number(data.get('id'));

        await db.delete(media).where(eq(media.id, id));
    }
} satisfies Actions
*/