<script lang="ts">
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<div class="container">
	
</div>

<!--
<div class="container">
	{#each data.media as m (m.id)}
		<div class="flex gap-1 items-center mb-1">
			<div class="flex-6">
				<div class="text-lg">{m.title}</div>
				{#if m.description}
					<div class="text-sm">{m.description}</div>
				{:else}
					<div class="text-sm">No description</div>
				{/if}
			</div>
			<button name="id" form="delete-form" value={m.id} type="submit" class="btn btn-error flex-1">DELETE</button>
			
			<form id="delete-form" method="POST" action="?/delete" ></form>
			
		</div>
	{/each}
    
    <form method="POST" action="?/create" class="grid">
		<fieldset class="fieldset bg-base-200 p-4">
			<legend class="fieldset-legend">Insert Game</legend>
			<label class="flex flex-col">
				<span class="label">Title</span>
				<input name="title" type="text" class="input w-full" required>
			</label>
			<label class="flex flex-col">
				<span class="label">Description</span>
				<input name="description" type="text" class="input w-full">
			</label>
			<label class="flex flex-col mb-3">
				<span class="label">Rating</span>
				<input name="rating" type="number" class="input w-full">
			</label>
			<button class="btn btn-neutral  w-full">Submit</button>
	</fieldset>
    </form>
</div>
-->
