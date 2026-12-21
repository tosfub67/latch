import { computeClassDiff, type ElementChange } from "./diffEngine";

function formatClassList(classes: string[]): string {
  return classes.length > 0
    ? classes.map((className) => `\`${className}\``).join(" ")
    : "(none)";
}

function formatElementLabel(change: ElementChange): string {
  const preview = change.textPreview || "(no text preview)";
  return `<${change.tag}> "${preview}"`;
}

export function formatSurgicalPrompt(
  changes: ElementChange[],
  templateName?: string,
): string {
  const heading = templateName
    ? `# Visual changes for ${templateName}`
    : "# Visual changes";
  const instructions = [
    "You are editing this project as a VS Code Copilot, Cursor, or other AI coding agent.",
    "Update only the elements listed below in the existing code.",
    "Do not rewrite unrelated components, styles, or application code. Preserve the current structure and behavior except for the requested Tailwind class changes.",
  ];

  const formattedChanges = changes.map((change, index) => {
    const { added, removed } = computeClassDiff(
      change.beforeClasses,
      change.afterClasses,
    );
    const classDiff = [
      ...removed.map((className) => `  - \`${className}\``),
      ...added.map((className) => `  + \`${className}\``),
    ];

    return [
      `${index + 1}. ${formatElementLabel(change)}`,
      `   Target: \`${change.selector}\``,
      `   Context: ${change.contextHint}`,
      `   Before: ${formatClassList(change.beforeClasses)}`,
      `   After: ${formatClassList(change.afterClasses)}`,
      "   Class changes:",
      ...(classDiff.length > 0 ? classDiff : ["  (no Tailwind class changes)"]),
      ...(change.intentNote ? [`   Intent: ${change.intentNote}`] : []),
    ].join("\n");
  });

  return [
    heading,
    "",
    ...instructions,
    ...(templateName ? [`Template: ${templateName}`] : []),
    "",
    formattedChanges.length > 0
      ? formattedChanges.join("\n\n")
      : "No element changes were provided.",
  ].join("\n");
}

export function formatRawDiff(changes: ElementChange[]): string {
  if (changes.length === 0) {
    return "No element changes.";
  }

  return changes
    .map((change) => {
      const { added, removed } = computeClassDiff(
        change.beforeClasses,
        change.afterClasses,
      );
      const classDiff = [
        ...removed.map((className) => `  - ${className}`),
        ...added.map((className) => `  + ${className}`),
      ];

      return [
        `${formatElementLabel(change)} — ${change.selector} (${change.contextHint})`,
        ...(classDiff.length > 0 ? classDiff : ["  (no class changes)"]),
      ].join("\n");
    })
    .join("\n\n");
}
