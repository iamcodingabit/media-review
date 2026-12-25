import { db } from "#lib/server/db/index.ts";
import { Type } from "#lib/server/db/schema.ts";
import { fail } from "@sveltejs/kit";
import type { PageServerLoad } from "../$types";
import { eq } from "drizzle-orm";

export const load: PageServerLoad = async() => {
    return {
        type: await db.select().from(Type).orderBy(Type.name)
    };
}

export const actions = {
    create: async({request}) => {
        const data = await request.formData();
        const name = String(data.get('name')).trim();

        if(!name){
            return fail(400, {name, missing: true});
        }

        await db.insert(Type).values({name: name});
        
        return{success:true};
    },
    delete: async({request}) => {
        const data = await request.formData();
        const id = Number(data.get('id'));

        if(!id){
            return fail(400, {id, missing: true});
        }

        await db.delete(Type).where(eq(Type.id, id));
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

        await db.update(Type).set({name: name}).where(eq(Type.id, id));
        
        return{success:true};
    }
}