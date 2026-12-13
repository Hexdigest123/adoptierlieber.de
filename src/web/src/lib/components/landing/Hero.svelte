<script lang="ts">
	import ArrowRight from "lucide-svelte/icons/arrow-right";
	import PawPrint from "lucide-svelte/icons/paw-print";
	import Play from "lucide-svelte/icons/play";
	import { resolve } from "$app/paths";
	import { m } from "$lib/paraglide/messages";
	import { monthlyHostingPrice } from "$lib/pricing";
	import Button from "$lib/components/ui/Button.svelte";

	let { onplay }: { onplay: () => void } = $props();
</script>

<section
	id="overview"
	aria-labelledby="hero-title"
	class="scroll-mt-22 overflow-hidden bg-peach-50 pt-9 pb-14 text-center sm:pt-[clamp(2rem,5vh,4rem)] sm:pb-20"
>
	<div class="relative z-10 mx-auto w-fit px-4">
		<a
			href={resolve("/pricing")}
			class="group inline-flex animate-hero-in items-center gap-2 rounded-full bg-coral-100 px-4 py-2 text-sm font-semibold text-coral-700 focus-ring hover:bg-coral-200"
		>
			<PawPrint class="size-4 -rotate-12 fill-current" aria-hidden="true" />
			{m.hero_pricing({ price: monthlyHostingPrice() })}
			<ArrowRight
				class="size-4 transition-transform group-hover:translate-x-0.5"
				aria-hidden="true"
			/>
		</a>
		<h1
			id="hero-title"
			class="relative mx-auto mt-5 w-fit animate-hero-in text-[clamp(2.25rem,11.3vw,5.375rem)] leading-[1.025] font-[780] tracking-[-0.03em] text-sand-950"
		>
			{m.hero_title()}<br />
			<span class="relative text-coral-600">
				{m.hero_highlight()}
				<svg
					viewBox="0 0 84 78"
					class="absolute top-[10%] -right-[0.93em] w-[0.76em] text-coral-400"
					fill="none"
					stroke="currentColor"
					stroke-width="5.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M25 67C16 50 2 24 11 12C23-3 39 15 38 32C50 13 73 10 76 25C80 45 42 57 25 67Z" />
				</svg>
			</span>
			<svg
				class="absolute top-[8%] -left-[0.74em] w-[0.62em] text-peach-400"
				viewBox="0 0 60 65"
				fill="none"
				stroke="currentColor"
				stroke-width="6"
				stroke-linecap="round"
				aria-hidden="true"
			>
				<path d="M48 22 38 4M32 35 6 22M30 50 9 56" />
			</svg>
		</h1>
		<p
			class="mx-auto mt-5 max-w-[38rem] animate-hero-in-delayed text-[1.0625rem] leading-normal text-balance text-sand-700 sm:text-xl"
		>
			{m.hero_subtitle()}
		</p>
		<div class="mt-7 flex animate-hero-in-late flex-wrap justify-center gap-2 sm:mt-8 sm:gap-4">
			<Button
				href="#contact"
				size="lg"
				class="max-sm:h-12 max-sm:gap-1.5 max-sm:px-3 max-sm:text-sm"
			>
				{m.hero_cta_shelter()}
				{#snippet iconRight()}<ArrowRight class="size-4 sm:size-5" />{/snippet}
			</Button>
			<Button
				href="#video"
				onclick={onplay}
				variant="neutral"
				size="lg"
				class="max-sm:h-12 max-sm:gap-1.5 max-sm:px-3 max-sm:text-sm"
			>
				{#snippet iconLeft()}<Play class="size-4 fill-current sm:size-4.5" />{/snippet}
				{m.hero_video()}
			</Button>
		</div>
	</div>
	<div class="portraits" aria-hidden="true">
		<div class="edge">
			<img src="/showcase/shepherd.webp" alt="" />
			<img src="/showcase/puppy.webp" alt="" />
		</div>
		<img class="side object-[35%_center]" src="/showcase/ginger.webp" alt="" />
		<img class="middle" src="/showcase/beagle.webp" alt="" fetchpriority="high" />
		<img class="side object-[30%_center]" src="/showcase/rabbit.webp" alt="" />
		<div class="edge">
			<img src="/showcase/tabby.webp" alt="" />
			<img src="/showcase/beach.webp" alt="" />
		</div>
	</div>
</section>

<style>
	.portraits {
		--gap: clamp(0.6rem, 1.35vw, 1.5rem);
		display: grid;
		grid-template-columns: 1fr 1.25fr 1fr;
		gap: var(--gap);
		width: min(96%, 100rem);
		margin: 2rem auto 0;
	}

	.portraits img {
		width: 100%;
		object-fit: cover;
		border-radius: clamp(1rem, 2vw, 2rem);
	}

	.edge {
		display: none;
	}

	.side {
		aspect-ratio: 0.6;
	}

	.middle {
		min-height: 0;
		height: 100%;
		aspect-ratio: 1;
		align-self: end;
		max-height: calc(100% - min(7vw, 3.25rem));
	}

	@media (min-width: 48rem) {
		.portraits {
			grid-template-columns: 1fr 1fr 1.12fr 1fr 1fr;
		}

		.edge {
			display: grid;
			gap: var(--gap);
			grid-template-rows: minmax(0, 3fr) minmax(0, 2fr);
			contain: size;
			margin-top: clamp(-14rem, 20rem - 38vw, -1.5rem);
		}

		.edge img {
			height: 100%;
			min-height: 0;
		}

		.side {
			aspect-ratio: 0.75;
		}

		.middle {
			max-height: calc(100% - min(3.2vw, 3.5rem));
		}
	}
</style>
