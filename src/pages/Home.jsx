import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchFromAPI } from '../utils/youtubeApi';
import VideoCard from '../components/VideoCard';

const Home = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search') || 'Somali Tech & Coding';

    useEffect(() => {
        setLoading(true);
        fetchFromAPI(`search?part=snippet&q=${searchQuery}&type=video`)
            .then((data) => {
                setVideos(data.items || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [searchQuery]);

    return (
        <div className="min-h-screen bg-zinc-950 p-6 text-white">
            <h2 className="mb-6 text-xl font-bold">
                Natiijada: <span className="text-red-500">{searchQuery}</span>
            </h2>

            {loading ? (
                <p className="text-zinc-400">Muuqaallada ayaa soo degaya...</p>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {videos.map((item, idx) => (
                        <VideoCard key={idx} video={item} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;