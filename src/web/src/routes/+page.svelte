<script lang="ts">
	import type { PageProps } from "./$types";
	import Hero from "$lib/components/landing/Hero.svelte";
	import Showcase from "$lib/components/landing/Showcase.svelte";
	import VideoShowcase from "$lib/components/landing/VideoShowcase.svelte";
	import ContactSection from "$lib/components/landing/ContactSection.svelte";

	let { form }: PageProps = $props();
	let tour: VideoShowcase;
</script>

<Hero onplay={() => tour.play()} />
<Showcase />
<VideoShowcase bind:this={tour} />
<ContactSection {form} />
