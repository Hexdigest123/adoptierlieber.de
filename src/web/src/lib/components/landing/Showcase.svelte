<script lang="ts">
	import ArrowLeft from "lucide-svelte/icons/arrow-left";
	import ArrowRight from "lucide-svelte/icons/arrow-right";
	import Expand from "lucide-svelte/icons/expand";
	import X from "lucide-svelte/icons/x";
	import { m } from "$lib/paraglide/messages";
	import { getLocale } from "$lib/paraglide/runtime";
	import Button from "$lib/components/ui/Button.svelte";

	const slides = [
		{
			id: "shelter",
			title: m.showcase_manage,
			text: m.showcase_manage_text,
			color: "bg-peach-100",
		},
		{ id: "nearby", title: m.showcase_nearby, text: m.showcase_nearby_text, color: "bg-[#e4efe8]" },
		{
			id: "profile",
			title: m.showcase_profiles,
			text: m.showcase_profiles_text,
			color: "bg-[#fff1ca]",
		},
		{ id: "saved", title: m.showcase_saved, text: m.showcase_saved_text, color: "bg-coral-100" },
		{ id: "chat", title: m.showcase_chat, text: m.showcase_chat_text, color: "bg-[#e7edf7]" },
	];
	const locale = getLocale();
	let scroller: HTMLDivElement;
	let preview: HTMLDialogElement;
	let selected = $state(0);

	function move(step: number) {
		if (preview.open) {
			selected = (selected + step + slides.length) % slides.length;
			return;
		}
		const gap = parseFloat(getComputedStyle(scroller).columnGap);
		const stride = scroller.children[0].getBoundingClientRect().width + gap;
		const last = Math.round((scroller.scrollWidth - scroller.clientWidth) / stride);
		const next = Math.round(scroller.scrollLeft / stride) + step;
		scroller.scrollTo({ left: (next < 0 ? last : next > last ? 0 : next) * stride });
	}

	function openPreview(index: number) {
		selected = index;
		preview.showModal();
	}
</script>

{#snippet controls()}
	<div class="flex shrink-0 gap-2 sm:gap-3">
		<Button
			variant="neutral"
			class="w-11 px-0!"
			aria-label={m.showcase_previous()}
			onclick={() => move(-1)}
		>
			<ArrowLeft class="size-5" aria-hidden="true" />
		</Button>
		<Button
			variant="neutral"
			class="w-11 px-0!"
			aria-label={m.showcase_next_feature()}
			onclick={() => move(1)}
		>
			<ArrowRight class="size-5" aria-hidden="true" />
		</Button>
	</div>
{/snippet}

<section
	id="showcase"
	class="scroll-mt-20 bg-white px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
	aria-labelledby="showcase-title"
	aria-roledescription="carousel"
>
	<div class="mx-auto max-w-296">
		<div class="mb-9 flex items-center justify-between gap-5">
			<h2
				id="showcase-title"
				class="text-3xl font-bold tracking-tight text-balance text-sand-950 sm:text-5xl"
			>
				{m.showcase_title()}
			</h2>
			{@render controls()}
		</div>
		<div
			bind:this={scroller}
			class="grid snap-x snap-mandatory [scrollbar-width:none] auto-cols-[90%] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain scroll-smooth sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)] lg:gap-6"
		>
			{#each slides as slide, i (slide.id)}
				<article
					class="{slide.color} relative flex snap-start flex-col overflow-hidden rounded-3xl pt-7 sm:pt-8"
				>
					<div class="mb-6 px-6 sm:px-8">
						<h3 class="text-2xl font-bold tracking-tight text-sand-950">
							{slide.title()}
						</h3>
						<p class="mt-2 leading-relaxed text-sand-800">{slide.text()}</p>
					</div>
					<button
						type="button"
						aria-label={m.showcase_enlarge({ title: slide.title() })}
						class="group mt-auto h-83 w-full cursor-zoom-in overflow-hidden px-6 focus-ring after:absolute after:inset-0 focus-visible:-outline-offset-4"
						onclick={() => openPreview(i)}
					>
						<img
							src="/showcase/{locale}-{slide.id}.webp"
							alt=""
							loading="lazy"
							width="690"
							height="1352"
							class="mx-auto mt-2 w-58 max-w-full rounded-[1.8rem] border-5 border-white bg-white shadow-xl transition-transform duration-300 group-hover:-translate-y-2"
						/>
						<span
							class="absolute right-4 bottom-4 grid size-10 place-items-center rounded-full bg-white text-sand-950 shadow-sm group-hover:text-coral-600"
						>
							<Expand class="size-4.5" aria-hidden="true" />
						</span>
					</button>
				</article>
			{/each}
		</div>
	</div>
</section>

<dialog
	bind:this={preview}
	closedby="any"
	class="m-auto max-h-[95dvh] overscroll-contain rounded-3xl bg-peach-50 p-4 text-sand-950 backdrop:bg-sand-950/70"
	aria-labelledby="preview-title"
>
	<div class="mb-3 flex items-center justify-between gap-4">
		<h3 id="preview-title" aria-live="polite" class="text-xl font-bold">
			{slides[selected].title()}
		</h3>
		<Button
			variant="ghost"
			aria-label={m.dialog_close()}
			class="w-11 px-0!"
			onclick={() => preview.close()}
		>
			<X class="size-5" aria-hidden="true" />
		</Button>
	</div>
	<img
		src="/showcase/{locale}-{slides[selected].id}.webp"
		alt={slides[selected].text()}
		loading="lazy"
		width="690"
		height="1352"
		class="mx-auto h-[min(70dvh,42rem)] w-auto rounded-2xl object-contain"
	/>
	<div class="mt-4 flex items-center justify-between gap-4">
		<span class="font-medium tabular-nums">{selected + 1} / {slides.length}</span>
		{@render controls()}
	</div>
</dialog>
