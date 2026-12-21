export interface ElementChange {
  id: string;
  selector: string;
  tag: string;
  textPreview: string;
  contextHint: string;
  beforeClasses: string[];
  afterClasses: string[];
  intentNote?: string;
  updatedAt: number;
}

export type TailwindPropertyGroup =
  | "padding"
  | "gap"
  | "radius"
  | "shadow"
  | "flexDirection"
  | "bg"
  | "text";

export const PADDING_OPTIONS = [
  "p-0",
  "p-2",
  "p-4",
  "p-6",
  "p-8",
  "p-10",
] as const;

export const GAP_OPTIONS = ["gap-0", "gap-2", "gap-4", "gap-6", "gap-8"] as const;

export const RADIUS_OPTIONS = [
  "rounded-none",
  "rounded-md",
  "rounded-lg",
  "rounded-xl",
  "rounded-2xl",
  "rounded-full",
] as const;

export const SHADOW_OPTIONS = [
  "shadow-none",
  "shadow-sm",
  "shadow-md",
  "shadow-lg",
  "shadow-xl",
] as const;

export const FLEX_OPTIONS = ["flex-row", "flex-col"] as const;

export const BG_OPTIONS = [
  "bg-white",
  "bg-zinc-50",
  "bg-zinc-100",
  "bg-zinc-900",
  "bg-indigo-600",
] as const;

export const TEXT_OPTIONS = [
  "text-zinc-900",
  "text-zinc-600",
  "text-zinc-400",
  "text-white",
  "text-indigo-600",
] as const;

export function computeClassDiff(
  before: string[],
  after: string[],
): { added: string[]; removed: string[] } {
  const beforeSet = new Set(before);
  const afterSet = new Set(after);

  return {
    added: after.filter((className) => !beforeSet.has(className)),
    removed: before.filter((className) => !afterSet.has(className)),
  };
}

export function replaceTailwindClass(
  currentClasses: string[],
  newClass: string,
  groupOptions: string[],
): string[] {
  return [
    ...currentClasses.filter((className) => !groupOptions.includes(className)),
    newClass,
  ];
}

export function getActiveClassForGroup(
  classes: string[],
  groupOptions: string[],
): string | null {
  return classes.find((className) => groupOptions.includes(className)) ?? null;
}
