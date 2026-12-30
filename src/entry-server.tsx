import { renderToString } from 'react-dom/server';
import App from './App';
import { DEFAULT_PRODUCTS } from './data/catalog';
import { getIndexableRoutes, getSeoMeta, parseRoute } from './lib/seo';

export { getIndexableRoutes };

export function renderRoute(url: string) {
  const route = parseRoute(url);
  const html = renderToString(<App initialPath={url} />);
  const meta = getSeoMeta(route, DEFAULT_PRODUCTS);
  return { html, meta };
}
