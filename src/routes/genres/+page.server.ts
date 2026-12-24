import { db } from "#lib/server/db/index.ts";
import { Genre } from "#lib/server/db/schema.ts";
import { fail } from "@sveltejs/kit";
import type { PageServerLoad } from "../$types";
import { eq } from "drizzle-orm";

export const load: PageServerLoad = async() => {
    return {
        genre: await db.select().from(Genre).orderBy(Genre.name)
    };
}

export const actions = {
    create: async({request}) => {
        const data = await request.formData();
        const name = String(data.get('name')).trim();

        if(!name){
            return fail(400, {name, missing: true});
        }

        await db.insert(Genre).values({name: name});
        
        return{success:true};
    },
    delete: async({request}) => {
        const data = await request.formData();
        const id = Number(data.get('id'));

        if(!id){
            return fail(400, {id, missing: true});
        }

        await db.delete(Genre).where(eq(Genre.id, id));
    },
    update: async({request}) => {
        const data = await request.formData();
        const id = Number(data.get('id'));
        const name = String(data.get('name')).trim();

        /*
        if(!name){
            return fail(400, {name, missing: true});
        }
        */

        await db.update(Genre).set({name: name}).where(eq(Genre.id, id));
        
        return{success:true};
    }
}