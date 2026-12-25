<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import { resolve } from '$app/paths';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="navbar bg-base-300 mb-4">
	<div class="flex-1">
		<a href={resolve("/")} class="btn btn-ghost text-xl">Media Review</a>
	</div>
	<ul class="menu menu-horizontal gap-2">
		<li><a href={resolve("/genres")}>Genres</a></li>
		<li><a href={resolve("/types")}>Types</a></li>
	</ul>
</nav>

{@render children()}
