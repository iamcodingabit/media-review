<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

    function toggleUpdate(id: Number){
        let updateForm = document.getElementById(`update-genre-${id}`);
        
        if (updateForm?.classList.contains('hidden')) {
            updateForm.classList.remove('hidden');
        } else {
            updateForm?.classList.add('hidden');
        }
    }
</script>

<div class="container">
	<form method="POST" action="?/create" class="mb-4 grid">
		<fieldset class="fieldset bg-base-200 p-4">
			<legend class="fieldset-legend">Insert Genre</legend>
			<label class="flex flex-col">
				<span class="label">Name</span>
				<input name="name" type="text" class="input w-full" required />
			</label>
			<button class="btn w-full btn-neutral">Submit</button>
		</fieldset>
	</form>

	<!--LIST OF GENRES-->
	{#if data.genre.length !== 0}
		{#each data.genre as g, i (g.id)}
			<div class="mb-1 flex items-center gap-1">
				<div class="flex-1">
					<div class="text-lg">{g.name}</div>
				</div>
				<button class="btn flex-none btn-info" onclick={() => toggleUpdate(g.id)}>Update</button>
				<button
					name="id"
					form="delete-form"
					value={g.id}
					type="submit"
					class="btn flex-none btn-error"
				>
					Delete
				</button>

				<form id="delete-form" method="POST" action="?/delete"></form>
			</div>
			
            <form id={`update-genre-${g.id}`} class="hidden" method="POST" action="?/update">
                <div class="mb-1 flex items-center gap-1">
                    <input name="name" class="input flex-1" value={g.name}/>
                    <button name="id" value={g.id} type="submit" class="btn btn-info">
                        Update
                    </button>
                </div>
            </form>
			
		{/each}
	{:else}
		<div class="bg-error p-2">No genre yet.</div>
	{/if}
</div>
