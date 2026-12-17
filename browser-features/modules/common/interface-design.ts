// SPDX-License-Identifier: MPL-2.0

export const DESIGN_CONFIG_PREF = "floorp.design.configs";

/** Available before the chrome window loads and validates the full config. */
export function currentDesignInterface(): string | null {
  try {
    const config = JSON.parse(
      Services.prefs.getStringPref(DESIGN_CONFIG_PREF, ""),
    ) as { globalConfigs?: { userInterface?: unknown } } | null;
    const design = config?.globalConfigs?.userInterface;
    return typeof design === "string" ? design : null;
  } catch {
    return null;
  }
}
