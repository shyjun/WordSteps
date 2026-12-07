/**
 * One phrasing for "what happened when words were added", shared by the word
 * list and the add dialogs so every screen reports batches the same way.
 */

export function describeAdd({ added, skipped }, unit = 'word') {
  const addedCount = added.length;
  const skippedCount = skipped.length;
  const parts = [
    addedCount > 0
      ? `Added ${addedCount} ${addedCount === 1 ? unit : `${unit}s`}`
      : `No new ${unit}s added`,
  ];

  if (skippedCount > 0) {
    parts.push(`${skippedCount} duplicate${skippedCount === 1 ? '' : 's'} skipped`);
  }

  return `${parts.join(' · ')}.`;
}
