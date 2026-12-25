<script lang="ts">
	import { resolve } from "$app/paths";
	import ArrowDown from "lucide-svelte/icons/arrow-down";
	import ArrowRight from "lucide-svelte/icons/arrow-right";
	import CircleCheck from "lucide-svelte/icons/circle-check";
	import CircleMinus from "lucide-svelte/icons/circle-minus";
	import Play from "lucide-svelte/icons/play";
	import Button from "$lib/components/ui/Button.svelte";
	import Card from "$lib/components/ui/Card.svelte";
	import Logo from "$lib/components/ui/Logo.svelte";
	import { m } from "$lib/paraglide/messages";
	import { monthlyHostingPrice } from "$lib/pricing";

	const price = monthlyHostingPrice();
	const zero = m.pricing_euros({ amount: 0 });
	const monthly = m.pricing_monthly({ price });
	const alternatives = [
		{
			title: m.pricing_none(),
			risk: m.pricing_none_risk(),
			intro: m.pricing_none_intro(),
			items: [m.pricing_none_visibility(), m.pricing_none_updates(), m.pricing_none_contact()],
		},
		{
			title: m.pricing_own(),
			risk: m.pricing_own_risk(),
			intro: m.pricing_own_intro(),
			items: [m.pricing_own_setup(), m.pricing_own_updates(), m.pricing_own_contact()],
		},
	];
	const fees = [
		[m.pricing_hosting(), price],
		[m.pricing_platform(), zero],
		[m.pricing_listings(), zero],
		[m.pricing_other(), zero],
	];
	const features = [
		m.pricing_profiles(),
		m.pricing_search(),
		m.pricing_favourites(),
		m.pricing_chat(),
		m.pricing_forms(),
		m.pricing_team(),
	];
	const options = [m.brand_name(), m.pricing_own(), m.pricing_none()];
	const comparison = [
		[
			m.pricing_cost(),
			m.pricing_cost_hosted({ price }),
			m.pricing_cost_own(),
			m.pricing_cost_none(),
		],
		[m.pricing_setup(), m.pricing_setup_hosted(), m.pricing_setup_own(), m.pricing_setup_none()],
		[
			m.pricing_upkeep(),
			m.pricing_upkeep_hosted(),
			m.pricing_upkeep_own(),
			m.pricing_upkeep_none(),
		],
		[
			m.pricing_catalogue(),
			m.pricing_catalogue_hosted(),
			m.pricing_catalogue_own(),
			m.pricing_catalogue_none(),
		],
		[
			m.pricing_discovery(),
			m.pricing_discovery_hosted(),
			m.pricing_discovery_own(),
			m.pricing_discovery_none(),
		],
		[
			m.pricing_enquiries(),
			m.pricing_enquiries_hosted(),
			m.pricing_enquiries_own(),
			m.pricing_enquiries_none(),
		],
		[
			m.pricing_collaboration(),
			m.pricing_collaboration_hosted(),
			m.pricing_collaboration_own(),
			m.pricing_collaboration_none(),
		],
	];
</script>

<section class="bg-peach-50 px-4 pt-9 pb-12 text-sand-950 sm:px-8 sm:pt-14 lg:px-12">
	<h1
		class="animate-hero-in text-center text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.08] font-bold tracking-[-0.04em] text-balance"
	>
		{monthly}. <span class="inline-block text-coral-600">{m.pricing_highlight()}</span>
	</h1>
	<p class="mx-auto mt-5 max-w-2xl text-center text-lg text-balance text-sand-700">
		{m.pricing_intro()}
	</p>

	<div class="mx-auto mt-9 grid max-w-xl gap-4 sm:mt-14 lg:max-w-6xl lg:grid-cols-2 lg:grid-rows-2">
		<Card class="flex flex-col gap-6 max-sm:p-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 xl:p-7">
			<div class="grid grid-cols-[1fr_35%] items-start gap-x-3 sm:gap-x-6">
				<span
					class="justify-self-start rounded-md bg-coral-100 px-2.5 py-1 text-xs font-bold tracking-wide text-coral-700 uppercase"
				>
					{monthly}
				</span>
				<h2
					class="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-3xl xl:text-4xl"
				>
					{m.brand_name()}
				</h2>
				<p class="mt-2 mb-6 text-pretty text-sand-700 max-[28rem]:col-span-2 max-[28rem]:mt-4">
					{m.pricing_hosted_intro()}
				</p>
				<Button
					href={resolve("/#contact")}
					class="self-end justify-self-start max-sm:px-4 max-[28rem]:col-span-2"
				>
					{m.hero_cta_shelter()}
					{#snippet iconRight()}<ArrowRight class="size-4.5" />{/snippet}
				</Button>
				<img
					src="/showcase/shepherd.webp"
					alt=""
					width="696"
					height="773"
					class="col-start-2 row-[1/span_2] h-full min-h-0 w-full rounded-xl object-cover object-[57%_center] max-[28rem]:max-h-28 min-[28rem]:row-[1/span_4]"
				/>
			</div>
			<div class="border-t border-sand-200 pt-5">
				<h3 class="text-sm font-semibold tracking-wide text-sand-700 uppercase">
					{m.pricing_included()}
				</h3>
				<ul class="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm sm:text-base">
					{#each features as feature (feature)}
						<li class="flex items-start gap-2">
							<CircleCheck class="mt-0.5 size-4.5 shrink-0 text-coral-600" aria-hidden="true" />
							{feature}
						</li>
					{/each}
				</ul>
			</div>
			<div class="border-t border-sand-200 pt-5">
				<h3 class="text-sm font-semibold tracking-wide text-sand-700 uppercase">
					{m.pricing_breakdown()}
				</h3>
				<dl class="mt-3 space-y-2">
					{#each fees as [label, amount] (label)}
						<div class="flex justify-between gap-3">
							<dt class="text-sand-700">{label}</dt>
							<dd class="font-medium tabular-nums">{amount}</dd>
						</div>
					{/each}
					<div
						class="flex items-baseline justify-between gap-3 border-t border-dashed border-sand-300 pt-3 text-xl font-bold tracking-tight"
					>
						<dt>{m.pricing_total()}</dt>
						<dd class="text-2xl text-coral-600">{price}</dd>
					</div>
				</dl>
			</div>
		</Card>
		{#each alternatives as option (option.title)}
			<Card class="grid gap-5 max-sm:p-5 sm:grid-cols-2 xl:p-7">
				<div class="flex flex-col items-start">
					<span
						class="rounded-md bg-sand-100 px-2.5 py-1 text-xs font-bold tracking-wide text-sand-800 uppercase"
					>
						{option.risk}
					</span>
					<h2
						class="mt-5 text-3xl leading-tight font-semibold tracking-tight sm:mt-9 lg:text-[1.65rem] xl:text-[2rem]"
					>
						{option.title}
					</h2>
					<p class="mt-2 text-pretty text-sand-700">{option.intro}</p>
				</div>
				<ul
					class="flex flex-col justify-center gap-5 border-sand-200 text-[0.9375rem] text-pretty text-sand-800 max-sm:border-t max-sm:pt-5 sm:border-l sm:pl-5"
				>
					{#each option.items as item (item)}
						<li class="flex items-start gap-3">
							<CircleMinus class="mt-0.5 size-4.5 shrink-0 text-sand-600" aria-hidden="true" />
							{item}
						</li>
					{/each}
				</ul>
			</Card>
		{/each}
	</div>
	<div class="mt-8 text-center">
		<Button href="#compare" variant="neutral">
			{m.pricing_compare()}
			{#snippet iconRight()}<ArrowDown class="size-4" />{/snippet}
		</Button>
	</div>
</section>

<section
	id="compare"
	aria-labelledby="comparison-title"
	class="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20 lg:px-12"
>
	<div class="mx-auto max-w-6xl">
		<h2
			id="comparison-title"
			class="text-center text-3xl font-bold tracking-tight text-balance text-sand-950 sm:text-5xl"
		>
			{m.pricing_comparison_title()}
		</h2>
		<p class="mx-auto mt-4 max-w-3xl text-center text-lg text-balance text-sand-700">
			{m.pricing_comparison_intro()}
		</p>
		<table
			aria-labelledby="comparison-title"
			class="mt-8 w-full table-fixed text-left text-sand-700 max-md:block sm:mt-12"
		>
			<thead class="text-lg tracking-tight text-sand-950 max-md:sr-only lg:text-xl">
				<tr>
					<td class="w-[18%]"></td>
					{#each options as option, i (option)}
						<th
							scope="col"
							class={["px-4 py-5 lg:px-6", { "rounded-t-2xl": i === 0, "bg-peach-100": i === 0 }]}
						>
							<span class="flex items-center gap-2">
								{#if i === 0}<Logo class="size-7 shrink-0" />{/if}
								{option}
							</span>
						</th>
					{/each}
				</tr>
			</thead>
			<tbody class="max-md:block">
				{#each comparison as [topic, ...values] (topic)}
					<tr class="group border-t border-sand-200 align-top max-md:block max-md:pb-4">
						<th
							scope="row"
							class="py-4 pr-3 font-semibold text-sand-950 max-md:block max-md:text-xl md:py-6"
						>
							{topic}
						</th>
						{#each values as value, i (options[i])}
							<td
								class="px-4 py-3 leading-relaxed text-pretty max-md:block max-md:rounded-xl md:py-6 lg:px-6 {i ===
								0
									? 'bg-peach-50 text-sand-900 md:group-last:rounded-b-2xl'
									: ''}"
							>
								<span
									class={[
										"mb-1 block text-sm font-semibold md:hidden",
										{ "text-coral-700": i === 0 },
									]}
									aria-hidden="true"
								>
									{options[i]}
								</span>
								{value}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<section class="bg-peach-50 px-5 pb-14 sm:px-8 sm:py-16">
	<div
		class="mx-auto flex max-w-5xl flex-col-reverse items-center gap-8 sm:flex-row sm:justify-between sm:gap-12"
	>
		<div class="text-center sm:text-left">
			<h2 class="text-3xl font-bold tracking-tight text-sand-950 sm:text-4xl">{m.pricing_cta()}</h2>
			<p class="mt-3 max-w-md text-lg text-pretty text-sand-700">{m.tour_description()}</p>
			<div class="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
				<Button href={resolve("/#contact")}>{m.hero_cta_shelter()}</Button>
				<Button href={resolve("/#video")} variant="neutral">
					{#snippet iconLeft()}<Play class="size-4 fill-current" />{/snippet}
					{m.hero_video()}
				</Button>
			</div>
		</div>
		<img
			src="/showcase/puppy.webp"
			alt=""
			width="696"
			height="480"
			loading="lazy"
			class="aspect-[16/9] w-full rounded-3xl object-cover max-sm:mt-10 sm:w-2/5"
		/>
	</div>
</section>
