import type { GradientKindDefinition } from "./kind";
import { chrome } from "./shaders/chrome";
import { mist } from "./shaders/mist";
import type { GradientKind, GradientParams } from "./types";

export type { GradientKindDefinition } from "./kind";

// Trimmed to the kinds this site uses (chrome for the contact card, mist for
// the hero): the full engine registers every shader, which would ship all of
// them to the page. Register more here if a component needs them.
const registry = new Map<string, GradientKindDefinition>();

/** Adds a kind. Re-registering a name replaces it. */
export function registerKind(definition: GradientKindDefinition): void {
  registry.set(definition.name, definition);
}

registerKind(chrome);
registerKind(mist);

/** The kind's definition, or chrome when the name is unknown. */
export function getKind(kind: GradientKind): GradientKindDefinition {
  return registry.get(kind) ?? chrome;
}

export function listKinds(): GradientKindDefinition[] {
  return [...registry.values()];
}

/** Full params tuned for a kind. */
export function kindDefaults(kind: GradientKind): GradientParams {
  const definition = getKind(kind);
  return { ...definition.defaults, kind: definition.name };
}
