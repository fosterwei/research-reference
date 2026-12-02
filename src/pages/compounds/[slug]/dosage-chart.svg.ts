import type { APIRoute } from 'astro';
import { records } from '../../../lib/collections';
import { renderDoseChartImage } from '../../../lib/dose-chart-image';
import { doseFigureGroup, doseFigureTimeline, type PClaim } from '../../../lib/protocol';

export async function getStaticPaths() {
  const compounds = await records('compounds');
  return compounds.flatMap(({ data }) => {
    const claims = (data.attributes.protocol ?? []) as PClaim[];
    const timeline = doseFigureTimeline(doseFigureGroup(claims, data.sources), data.sources);
    if (!timeline) return [];
    const source = data.sources.find(({ id }) => id === timeline.sourceId);
    if (!source) return [];
    return [{ params: { slug: data.slug }, props: { name: data.preferred_name, timeline, source } }];
  });
}

type ChartProps = Awaited<ReturnType<typeof getStaticPaths>>[number]['props'];
export const GET: APIRoute<ChartProps> = ({ props }) => new Response(
  renderDoseChartImage(props.name, props.timeline, props.source),
  { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } },
);
