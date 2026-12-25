<script lang="ts">
	import type { PageProps } from './$types';
	let rating = $state(0);
	let { data, form }: PageProps = $props();
</script>

<div class="container">
	<!--
		Form:
		NAME
	-->
	<form method="POST" action="?/create" class="mb-4 grid">
		<fieldset class="fieldset bg-base-200 p-4">
			<legend class="fieldset-legend">Insert Media</legend>
			<label class="flex flex-col">
				<span class="label">Title</span>
				<input name="title" type="text" class="input w-full" required />
			</label>

			<label class="flex flex-col">
				<span class="label">Rating</span>
				<div class="rating rating-lg">
					{#each { length: 6 } as _, i}
						{#if i === 0}
							<input
								type="radio"
								name="rating"
								bind:group={rating}
								class="mask bg-neutral mask-star-2"
								aria-label={`${i} star`}
								value={i}
							/>
						{:else}
							<input
								type="radio"
								name="rating"
								bind:group={rating}
								class="mask bg-orange-400 mask-star-2"
								aria-label={`${i} star`}
								value={i}
							/>
						{/if}
					{/each}
				</div>
			</label>

			<label class="flex flex-col">
				<span class="label">Review</span>
				<textarea name="review" placeholder="Primary" class="textarea w-full"></textarea>
			</label>

			<label class="flex flex-col">
				<span class="label">Type</span>
				<select class="select w-full" name="type">
					{#each data.type as t (t.id)}
						<option value={t.id}>{t.name}</option>
					{/each}
				</select>
			</label>

			<label class="flex flex-col">
				<span class="label">Genre</span>
				<select class="select w-full" name="genre">
					{#each data.genre as g (g.id)}
						<option value={g.id}>{g.name}</option>
					{/each}
				</select>
			</label>

			<button class="btn w-full btn-neutral">Submit</button>
		</fieldset>
	</form>
	<ul class="list rounded-box bg-neutral shadow-md">
		{#each data.media as m (m.id)}
			<li class="list-row items-center">
				<div class="col-span-8">{m.title}</div>
				<button class="btn btn-info">Update</button>
				<button name="id" value={m.id} type="submit" form="delete-form" class="btn btn-error">Delete</button>
				
				<form id="delete-form" method="POST" action="?/delete" class="hidden"></form>
			</li>
			
		{/each}
	</ul>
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
