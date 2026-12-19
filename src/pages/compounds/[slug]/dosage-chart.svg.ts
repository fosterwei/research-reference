import type { APIRoute } from 'astro';
import { records } from '../../../lib/collections';
import { chartResponse, chartProps } from '../../../lib/chart-response';

export async function getStaticPaths() {
  const compounds = await records('compounds');
  return compounds.flatMap(({ data }) => {
    const props = chartProps(data);
    return props ? [{ params: { slug: data.slug }, props }] : [];
  });
}

type ChartProps = Awaited<ReturnType<typeof getStaticPaths>>[number]['props'];
export const GET: APIRoute<ChartProps> = ({ props }) => chartResponse(props);
