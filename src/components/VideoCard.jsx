import { Link } from 'react-router-dom';

const VideoCard = ({ video }) => {
    const videoId = video.id?.videoId || video.id;
    const { snippet } = video;

    if (!snippet) return null;

    return (
        <Link to={`/watch/${videoId}`} className="group flex flex-col gap-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-800">
                <img
                    src={snippet?.thumbnails?.high?.url}
                    alt={snippet?.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            <div className="flex flex-col px-1">
                <h3 className="line-clamp-2 text-sm font-semibold text-white group-hover:text-red-400">
                    {snippet?.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{snippet?.channelTitle}</p>
            </div>
        </Link>
    );
};

export default VideoCard;