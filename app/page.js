import UnderConstruction from './UnderConstruction';

async function getTotalContents() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);

  try {
    const res = await fetch('https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1', {
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    const total = res.headers.get('x-pagination-total-rows');
    return total ? parseInt(total, 10) : null;
  } catch (error) {
    clearTimeout(timeoutId);
    console.error('Error fetching total contents:', error);
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();
  return <UnderConstruction totalContents={totalContents} />;
}
