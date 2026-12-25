import type { SubmitFunction } from "$app/forms";

/** Keep typed values after a failed submit but wipe password inputs. */
export const clearPasswordsOnFailure: SubmitFunction = ({ formElement }) => {
	return async ({ result, update }) => {
		await update();
		if (result.type === "failure" || result.type === "error") {
			for (const input of formElement.querySelectorAll<HTMLInputElement>(
				'input[type="password"]',
			)) {
				input.value = "";
				input.dispatchEvent(new Event("input", { bubbles: true }));
			}
		}
	};
};
