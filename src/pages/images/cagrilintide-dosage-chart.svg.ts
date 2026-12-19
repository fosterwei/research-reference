// Preserve the original image URL for existing links and bookmarks.
import { getEntry } from 'astro:content';
import { chartProps, chartResponse } from '../../lib/chart-response';

export async function GET() {
  const entry = await getEntry('compounds', 'cagrilintide');
  const props = entry && chartProps(entry.data);
  if (!props) throw new Error('Missing Cagrilintide chart data');
  return chartResponse(props);
}
