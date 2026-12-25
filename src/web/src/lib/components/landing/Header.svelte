<script lang="ts">
	import Mail from "lucide-svelte/icons/mail";
	import Menu from "lucide-svelte/icons/menu";
	import X from "lucide-svelte/icons/x";
	import { resolve } from "$app/paths";
	import { page } from "$app/state";
	import { dismissable } from "$lib/dialog";
	import { m } from "$lib/paraglide/messages";
	import Logo from "$lib/components/ui/Logo.svelte";
	import Button from "$lib/components/ui/Button.svelte";
	import AccountMenu from "$lib/components/ui/AccountMenu.svelte";
	import LocaleSwitcher from "$lib/components/ui/LocaleSwitcher.svelte";

	let { user }: { user: App.Locals["user"] } = $props();
	let menuOpen = $state(false);
	let current = $state("overview");
	let scrolled = $state(false);

	const navItems = [
		{ id: "overview", label: m.header_nav_home, href: resolve("/#overview") },
		{ id: "showcase", label: m.header_nav_features, href: resolve("/#showcase") },
		{ id: "video", label: m.header_nav_video, href: resolve("/#video") },
		{ id: "pricing", label: m.header_nav_pricing, href: resolve("/pricing") },
		{ id: "contact", label: m.header_nav_contact, href: resolve("/#contact") },
	];

	function ariaCurrent(id: string) {
		if (id === "pricing") return page.route.id === "/pricing" ? "page" : undefined;
		return page.route.id === "/" && current === id ? "location" : undefined;
	}

	$effect(() => {
		const home = page.route.id === "/";
		const sections = home ? navItems.map(({ id }) => document.getElementById(id)) : [];
		function update() {
			scrolled = window.scrollY > 8;
			current = sections.findLast((s) => s && s.getBoundingClientRect().top <= 130)?.id ?? "";
		}
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	});

	function closeMenu() {
		menuOpen = false;
	}
</script>

<a
	href="#content"
	class="sr-only z-50 rounded-full bg-coral-600 px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
>
	{m.skip_to_content()}
</a>

<header
	class="sticky top-0 z-40 bg-peach-50/95 backdrop-blur-md transition-shadow {scrolled
		? 'shadow-sm'
		: ''}"
	{@attach dismissable(closeMenu)}
>
	<div
		class="relative mx-auto flex h-17 max-w-7xl items-center justify-between gap-3 px-5 sm:h-21 sm:px-8 lg:px-12"
	>
		<a
			href={resolve("/")}
			onclick={closeMenu}
			class="flex items-center gap-2 rounded-full text-xl font-extrabold tracking-[-0.035em] text-sand-950 focus-ring sm:gap-2.5 sm:text-2xl"
		>
			<Logo class="size-9 sm:size-11" />
			{m.brand_name()}
		</a>

		<nav
			aria-label={m.brand_name()}
			class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex"
		>
			{#each navItems.slice(0, -1) as item (item.id)}
				<a
					href={item.href}
					aria-current={ariaCurrent(item.id)}
					class="relative rounded-md py-2 text-base font-medium text-sand-800 focus-ring after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full hover:text-coral-600 aria-[current]:text-coral-600 aria-[current]:after:bg-coral-500"
				>
					{item.label()}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2 sm:gap-5">
			<div class="hidden sm:block"><LocaleSwitcher variant="compact" /></div>
			<Button href={resolve("/#contact")} class="max-sm:hidden" onclick={closeMenu}>
				{#snippet iconLeft()}<Mail class="size-4.5" />{/snippet}
				{m.header_nav_contact()}
			</Button>
			{#if user}<AccountMenu {user} onNavigate={closeMenu} />{/if}
			<button
				type="button"
				class="grid size-11 cursor-pointer place-items-center rounded-full text-sand-900 focus-ring hover:bg-peach-100 lg:hidden"
				aria-expanded={menuOpen}
				aria-controls="mobile-menu"
				aria-label={menuOpen ? m.header_menu_close() : m.header_menu_open()}
				onclick={() => (menuOpen = !menuOpen)}
			>
				{#if menuOpen}<X aria-hidden="true" />{:else}<Menu aria-hidden="true" />{/if}
			</button>
		</div>
	</div>

	{#if menuOpen}
		<nav
			id="mobile-menu"
			aria-label={m.brand_name()}
			class="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-peach-100 bg-peach-50 p-4 shadow-md lg:hidden"
		>
			{#each navItems as item (item.id)}
				<a
					href={item.href}
					onclick={closeMenu}
					aria-current={ariaCurrent(item.id)}
					class="rounded-xl px-4 py-3 font-medium text-sand-800 focus-ring hover:bg-peach-100 hover:text-coral-700 aria-[current]:text-coral-700"
				>
					{item.label()}
				</a>
			{/each}
			<div class="mt-1 px-2 sm:hidden"><LocaleSwitcher variant="inline" /></div>
		</nav>
	{/if}
</header>
