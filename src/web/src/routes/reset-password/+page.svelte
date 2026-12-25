<script lang="ts">
	import { onMount } from "svelte";
	import type { PageProps } from "./$types";
	import { enhance } from "$app/forms";
	import { clearPasswordsOnFailure } from "$lib/enhance";
	import { resolve } from "$app/paths";
	import { m } from "$lib/paraglide/messages";
	import { takeLinkToken } from "$lib/link-token";
	import AuthCard from "$lib/components/auth/AuthCard.svelte";
	import Button from "$lib/components/ui/Button.svelte";
	import Input from "$lib/components/ui/Input.svelte";
	import FormStatus from "$lib/components/ui/FormStatus.svelte";

	let { data, form }: PageProps = $props();

	let token = $state("");

	onMount(() => {
		token = takeLinkToken();
	});
</script>

{#if form?.resetSuccess}
	<AuthCard title={m.auth_reset_success_title()}>
		<FormStatus type="success">{m.auth_reset_success_text()}</FormStatus>
		<Button href={resolve("/login")} fullWidth class="mt-6">{m.auth_login_submit()}</Button>
	</AuthCard>
{:else}
	<AuthCard title={m.auth_reset_title()} subtitle={m.auth_reset_subtitle()}>
		<noscript>
			<FormStatus type="error" class="mb-5">{m.link_token_noscript_code()}</FormStatus>
		</noscript>
		<form method="POST" class="flex flex-col gap-5" {@attach enhance(clearPasswordsOnFailure)}>
			{#if form?.resetError}
				<FormStatus type="error">
					{#if form.resetError === "password"}
						{m.auth_password_error()}
					{:else if form.resetError === "link"}
						{m.auth_reset_error_link()}
					{:else if form.resetError === "rate_limited"}
						{m.error_rate_limited()}
					{:else if form.resetError === "invalid"}
						{m.error_invalid_input()}
					{:else}
						{m.error_generic()}
					{/if}
				</FormStatus>
				{#if form.resetError === "link"}
					<a
						href={resolve("/forgot-password")}
						class="-mt-2 text-sm font-semibold text-coral-700 underline underline-offset-2 focus-ring hover:text-coral-800"
					>
						{m.auth_reset_new_link()}
					</a>
				{/if}
			{/if}

			<Input
				id="reset-email"
				name="email"
				type="email"
				label={m.auth_email()}
				required
				autocomplete="email"
				value={form?.email ?? data.email}
			/>
			{#if token}
				<input type="hidden" name="resetToken" value={token} />
			{:else}
				<Input
					id="reset-token"
					name="resetToken"
					label={m.auth_reset_token()}
					required
					autocomplete="one-time-code"
				/>
			{/if}
			<Input
				id="reset-new-password"
				name="newPassword"
				type="password"
				label={m.auth_reset_new_password()}
				hint={m.auth_password_hint()}
				required
				minlength={8}
				maxlength={128}
				autocomplete="new-password"
			/>

			<Button type="submit" fullWidth>{m.auth_reset_submit()}</Button>

			<p class="text-center text-sm text-sand-700">
				<a
					href={resolve("/login")}
					class="font-semibold text-coral-700 underline underline-offset-2 focus-ring hover:text-coral-800"
				>
					{m.auth_back_to_login()}
				</a>
			</p>
		</form>
	</AuthCard>
{/if}
