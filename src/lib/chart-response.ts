import type { CollectionEntry } from 'astro:content';
import { renderDoseChartImage } from './dose-chart-image';
import { doseFigureGroup, doseFigureTimeline, type PClaim } from './protocol';

export function chartProps(data: CollectionEntry<'compounds'>['data']) {
  const claims = (data.attributes.protocol ?? []) as PClaim[];
  if (!claims.some(c => c.dose_timeline)) return;
  const timeline = doseFigureTimeline(doseFigureGroup(claims, data.sources, data.slug), data.sources);
  const source = data.sources.find(({ id }) => id === timeline?.sourceId);
  if (!timeline || !source) {
    throw new Error(`Check the study groups, weeks, amounts and cited source for ${data.slug}.`);
  }
  return { name: data.preferred_name, timeline, source, chart: data.dose_chart };
}

export function chartResponse(props: NonNullable<ReturnType<typeof chartProps>>) {
  return new Response(renderDoseChartImage(props.name, props.timeline, props.source, props.chart),
    { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
}
