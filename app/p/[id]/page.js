import Layout from '../../components/Layout';

async function getShowDetails(id) {
    const response = await fetch(`https://api.tvmaze.com/shows/${id}`, {
        next: { revalidate: 3600 }
    });
    
    if (!response.ok) {
        throw new Error('Failed to fetch show details');
    }
    
    return response.json();
}

export default async function Post({ params }) {
    const show = await getShowDetails(params.id);
    
    return (
        <Layout>
            <div>
                <h1>{show.name}</h1>
                <p>{show.summary.replace(/<[/]?p>/g, '')}</p>
                {show.image && <img src={show.image.medium} alt={show.name} />}
            </div>
        </Layout>
    );
}
