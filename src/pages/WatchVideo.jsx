import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchFromAPI } from '../utils/youtubeApi';

const WatchVideo = () => {
    const { id } = useParams();
    const [videoDetail, setVideoDetail] = useState(null);

    useEffect(() => {
        fetchFromAPI(`videos?part=snippet,statistics&id=${id}`)
            .then((data) => setVideoDetail(data.items?.[0]));
    }, [id]);

    return (
        <div className="min-h-screen bg-zinc-950 p-6 text-white">
            <div className="mx-auto max-w-5xl">
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
                    <iframe
                        className="h-full w-full"
                        src={`https://www.youtube.com/embed/${id}?autoplay=1`}
                        title="YouTube video player"
                        allowFullScreen
                    />
                </div>

                {videoDetail && (
                    <div className="mt-4">
                        <h1 className="text-xl font-bold">{videoDetail.snippet.title}</h1>
                        <div className="mt-2 flex items-center justify-between border-b border-zinc-800 pb-4 text-sm text-zinc-400">
                            <span className="font-semibold text-white">{videoDetail.snippet.channelTitle}</span>
                            <span>{Number(videoDetail.statistics.viewCount).toLocaleString()} daawasho</span>
                        </div>
                        <p className="mt-4 whitespace-pre-line rounded-xl bg-zinc-900 p-4 text-sm text-zinc-300">
                            {videoDetail.snippet.description}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WatchVideo;