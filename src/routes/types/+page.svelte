<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

    function toggleUpdate(id: Number){
        let updateForm = document.getElementById(`update-${id}`);
        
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
			<legend class="fieldset-legend">Insert Type</legend>
			<label class="flex flex-col">
				<span class="label">Name</span>
				<input name="name" type="text" class="input w-full" required />
			</label>
			<button class="btn w-full btn-neutral">Submit</button>
		</fieldset>
	</form>

	<!--LIST OF GENRES-->
	{#if data.type.length !== 0}
		{#each data.type as t (t.id)}
			<div class="mb-1 flex items-center gap-1">
				<div class="flex-1">
					<div class="text-lg">{t.name}</div>
				</div>
				<button class="btn flex-none btn-info" onclick={() => toggleUpdate(t.id)}>Update</button>
				<button
					name="id"
					form="delete-form"
					value={t.id}
					type="submit"
					class="btn flex-none btn-error"
				>
					Delete
				</button>

				<form id="delete-form" method="POST" action="?/delete"></form>
			</div>
			
            <form id={`update-${t.id}`} class="hidden" method="POST" action="?/update">
                <div class="mb-1 flex items-center gap-1">
                    <input name="name" class="input flex-1" value={t.name}/>
                    <button name="id" value={t.id} type="submit" class="btn btn-info">
                        Update
                    </button>
                </div>
            </form>
			
		{/each}
	{:else}
		<div class="bg-error p-2">No genre yet.</div>
	{/if}
</div>
