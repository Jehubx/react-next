import Layout from '../components/Layout';
import Link from 'next/link';

async function getBatmanShows() {
    const response = await fetch('https://api.tvmaze.com/search/shows?q=batman', {
        next: { revalidate: 3600 }
    });
    
    if (!response.ok) {
        throw new Error('Failed to fetch data');
    }
    
    return response.json();
}

export default async function Home() {
    const shows = await getBatmanShows();
    
    return (
        <Layout>
            <h1>Batman TV Shows</h1>
            <ul>
                {shows.map(({ show }) => (
                    <li key={show.id}>
                        <Link href={`/p/${show.id}`}>
                            {show.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </Layout>
    );
}
