<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<nav>
	<a href="/">home</a>
	<a href="/about">about</a>
	<a href="/pokerInput">Poker Input</a>
</nav>

{@render children()}
