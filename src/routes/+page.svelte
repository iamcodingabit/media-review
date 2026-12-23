<script lang="ts">
import type { PageProps } from "./$types";

let {data, form}: PageProps = $props();
</script>


<div class="container">
    {#each data.media as m (m.id)}
        <div>{m.title}</div>
        <form method="POST" action="?/delete">
            <input name="id" value={m.id} type="hidden"/>
            <button>DELETE</button>
        </form>
    {/each}
    
    <form method="POST" action="?/create" class="grid">
	<label>
		Title
		<input name="title" type="text" class="text-slate-600" required>
	</label>
	<label>
		Description
		<input name="description" type="text" class="text-slate-600">
	</label>
    <label>
		Rating
		<input name="rating" type="number" class="text-slate-600">
	</label>
	<button>Submit</button>
    </form>
</div>
