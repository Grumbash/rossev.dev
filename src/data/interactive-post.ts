// Only an entire block on an opted-in post can become a widget. bodyBlocks
// keeps fenced examples intact. Everything else still goes through bodyHtml.
import { bodyBlocks, bodyHtml } from './post-body';

export const widgets = ['InterviewChecklist', 'SearchRaceSimulator'] as const;
export type Widget = typeof widgets[number];
export const article = 'javascript-interview-2027';

export function widgetName(block: string): Widget | undefined {
  return widgets.find(name => block === `:::interactive{component="${name}"}\n:::`);
}

export function articleParts(text: string): ({ html: string } | { widget: Widget })[] {
  const parts: ({html:string} | {widget:Widget})[] = [];
  const used = new Set<Widget>();
  for (const block of bodyBlocks(text)) {
    const widget = widgetName(block);
    if (widget) {
      if (used.has(widget)) throw Error('Duplicate interactive block: ' + widget);
      used.add(widget);
      parts.push({widget});
    } else {
      if (block.startsWith(':::interactive')) throw Error('Invalid interactive block: ' + block);
      parts.push({html:bodyHtml(block)});
    }
  }
  return parts;
}
