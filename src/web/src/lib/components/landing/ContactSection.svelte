<script lang="ts">
	import type { ActionData } from "../../../routes/$types";
	import { enhance } from "$app/forms";
	import { resolve } from "$app/paths";
	import Send from "lucide-svelte/icons/send";
	import Mail from "lucide-svelte/icons/mail";
	import { m } from "$lib/paraglide/messages";
	import { monthlyHostingPrice } from "$lib/pricing";
	import Button from "$lib/components/ui/Button.svelte";
	import Card from "$lib/components/ui/Card.svelte";
	import Input from "$lib/components/ui/Input.svelte";
	import Textarea from "$lib/components/ui/Textarea.svelte";
	import Checkbox from "$lib/components/ui/Checkbox.svelte";
	import FormStatus from "$lib/components/ui/FormStatus.svelte";
	import Turnstile from "$lib/components/ui/Turnstile.svelte";
	import { turnstileSiteKey } from "$lib/turnstile";

	let { form }: { form: ActionData } = $props();

	// Every new submission result shows its message again until dismissed.
	let dismissed = $derived(!form);
	let timer: ReturnType<typeof setTimeout> | undefined;
	let captcha: ReturnType<typeof Turnstile> | undefined = $state();
	let captchaToken = $state("");
	const captchaPending = $derived(Boolean(turnstileSiteKey()) && !captchaToken);

	const showSuccess = $derived(Boolean(form?.contactSuccess) && !dismissed);

	$effect(() => {
		if (!form?.contactSuccess || dismissed) return;
		timer = setTimeout(() => {
			dismissed = true;
		}, 10_000);
		return () => {
			if (timer) clearTimeout(timer);
		};
	});
</script>

<section
	id="contact"
	class="scroll-mt-20 bg-white px-5 py-16 sm:px-8 sm:py-24"
	aria-labelledby="contact-title"
>
	<div class="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[4fr_5fr] lg:gap-16">
		<div class="mx-auto max-w-xl text-center lg:text-left">
			<h2
				id="contact-title"
				class="text-3xl font-bold tracking-tight text-balance text-sand-950 sm:text-5xl"
			>
				{m.contact_title()}
			</h2>
			<p class="mt-4 text-lg leading-relaxed text-pretty text-sand-700">
				{m.contact_subtitle({ price: monthlyHostingPrice() })}
				<a
					href={resolve("/pricing")}
					class="font-semibold text-coral-700 underline underline-offset-4 focus-ring hover:text-coral-800"
				>
					{m.pricing_link()}
				</a>
			</p>
			<a
				href="mailto:{m.legal_email()}"
				class="mt-4 inline-flex items-center gap-2 rounded text-base font-semibold text-coral-700 underline-offset-4 focus-ring hover:underline"
			>
				<Mail class="size-5" aria-hidden="true" />
				{m.legal_email()}
			</a>
			<img
				src="/showcase/happy.webp"
				alt=""
				width="696"
				height="580"
				loading="lazy"
				class="mt-7 hidden aspect-[5/3] w-full rounded-3xl object-cover lg:block"
			/>
		</div>

		<Card class="mx-auto w-full max-w-xl max-sm:p-5" padding="lg">
			{#if showSuccess}
				<FormStatus type="success">{m.contact_success()}</FormStatus>
			{:else}
				{#if form?.contactError}
					<FormStatus type="error" class="mb-6">
						{form.contactError === "captcha" ? m.turnstile_failed() : m.contact_error()}
					</FormStatus>
				{/if}
				<form
					method="POST"
					action="?/contact#contact"
					class="flex flex-col gap-5"
					{@attach enhance(() => {
						return async ({ result, update }) => {
							dismissed = false;
							await update({ reset: result.type === "success" });
							// Tokens are single-use; a retry needs a fresh one.
							if (result.type === "failure" || result.type === "error") captcha?.reset();
						};
					})}
				>
					<Input
						id="contact-name"
						name="name"
						label={m.contact_name()}
						required
						autocomplete="name"
						value={form?.contactValues?.name ?? ""}
					/>
					<Input
						id="contact-email"
						name="email"
						type="email"
						label={m.contact_email()}
						required
						autocomplete="email"
						value={form?.contactValues?.email ?? ""}
					/>
					<Textarea
						id="contact-message"
						name="message"
						label={m.contact_message()}
						placeholder={m.contact_placeholder()}
						required
						value={form?.contactValues?.message ?? ""}
					/>

					<!-- Honeypot: invisible to humans, bots fill it and get silently dropped. -->
					<div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
						<label for="contact-website">Website</label>
						<input
							id="contact-website"
							name="website"
							type="text"
							tabindex="-1"
							autocomplete="off"
						/>
					</div>

					<Checkbox id="contact-privacy" name="privacy" required>
						{m.contact_privacy()}
						<a
							href={resolve("/datenschutz")}
							class="inline-flex min-h-11 items-center font-semibold text-coral-700 underline underline-offset-2 focus-ring hover:text-coral-800"
						>
							{m.contact_privacy_link_text()}
						</a>.
					</Checkbox>

					<Turnstile action="contact" bind:this={captcha} bind:token={captchaToken} />

					<Button
						type="submit"
						fullWidth
						disabled={captchaPending}
						class="disabled:cursor-not-allowed disabled:opacity-60"
					>
						{m.contact_submit()}
						{#snippet iconRight()}<Send class="size-4.5" />{/snippet}
					</Button>
				</form>
			{/if}
		</Card>
	</div>
</section>
