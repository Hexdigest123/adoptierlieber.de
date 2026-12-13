import { m } from "$lib/paraglide/messages";

export function monthlyHostingPrice() {
	return m.pricing_euros({ amount: 5 });
}
