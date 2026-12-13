<script lang="ts">
	import Play from "lucide-svelte/icons/play";
	import { m } from "$lib/paraglide/messages";
	import { getLocale } from "$lib/paraglide/runtime";

	const locale = getLocale();
	let video: HTMLVideoElement;
	let started = $state(false);

	export function play() {
		void video.play().catch(() => {
			started = true;
		});
	}
</script>

<section
	id="video"
	aria-labelledby="video-title"
	class="scroll-mt-12 bg-peach-50 px-5 py-16 text-center sm:px-8 sm:py-20"
>
	<h2
		id="video-title"
		class="text-3xl font-bold tracking-tight text-balance text-sand-950 sm:text-5xl"
	>
		{m.tour_title()}
	</h2>
	<p class="mt-4 text-lg text-balance text-sand-700">{m.tour_description()}</p>
	<div
		class="relative mx-auto mt-9 max-w-[clamp(32rem,(100svh-17rem)*16/9,64rem)] overflow-hidden rounded-3xl"
	>
		<video
			bind:this={video}
			aria-labelledby="video-title"
			aria-describedby="tour-text"
			muted
			playsinline
			preload="none"
			controls={started}
			onplay={() => (started = true)}
			onended={() => (started = false)}
			width="1440"
			height="810"
			poster="/showcase/{locale}-poster.webp"
			src="/showcase/{locale}-tour.mp4"
			class="aspect-video w-full"
		></video>
		{#if !started}
			<button
				type="button"
				class="group absolute inset-0 grid cursor-pointer place-items-center rounded-3xl bg-sand-950/10 focus-ring hover:bg-transparent focus-visible:-outline-offset-4"
				aria-label={m.hero_video()}
				onclick={play}
			>
				<span
					class="grid size-16 place-items-center rounded-full bg-coral-600 text-white shadow-xl transition-transform group-hover:scale-105 sm:size-22"
				>
					<Play class="ml-1 size-6 fill-current sm:size-8" aria-hidden="true" />
				</span>
			</button>
		{/if}
	</div>
	<details class="mx-auto mt-5 max-w-2xl text-sand-700">
		<summary
			class="mx-auto w-fit cursor-pointer rounded font-medium focus-ring hover:text-coral-700"
		>
			{m.tour_transcript()}
		</summary>
		<p class="mt-3 text-left leading-relaxed" id="tour-text">{m.tour_text()}</p>
	</details>
</section>
