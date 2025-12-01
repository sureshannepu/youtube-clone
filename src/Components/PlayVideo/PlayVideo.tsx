import { use } from 'react'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import { value_converter } from '../../data'
import moment from 'moment'
import { useParams } from 'react-router-dom'
import { fetchVideoDetails, fetchChannelDetails, fetchComments } from '../../api/youtube'

const PlayVideo = () => {
    const { videoId } = useParams();

    // Fetch video details and comments in parallel
    // We use the 'use' hook which will suspend until data is ready
    const videoDataArray = use(fetchVideoDetails(videoId!));
    const commentData = use(fetchComments(videoId!));

    const apiData = videoDataArray[0];

    // Channel data depends on video data, so we fetch it after we have the channelId
    // In a real Suspense setup, this might cause a waterfall if not careful, 
    // but 'use' makes it declarative.
    // To avoid waterfall, we'd ideally fetch everything at the route level, 
    // but for this component-level refactor:
    let channelData = null;
    if (apiData?.snippet?.channelId) {
        const channelDataArray = use(fetchChannelDetails(apiData.snippet.channelId));
        channelData = channelDataArray[0];
    }

    return (
        <div className='flex flex-col w-full p-2 md:p-4'>
            {/* Video Player */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
                <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="w-full h-full"
                ></iframe>
            </div>

            {/* Video Title */}
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-2 line-clamp-2">
                {apiData ? apiData.snippet.title : "Title Here"}
            </h3>

            {/* Video Stats & Actions Row */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-2">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {apiData ? value_converter(apiData.statistics.viewCount) : "0"} views &bull; {apiData ? moment(apiData.snippet.publishedAt).fromNow() : ""}
                </p>
                <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                    <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-2 rounded-full cursor-pointer transition-colors text-sm font-semibold text-gray-800 dark:text-white">
                        <img src={like} alt="" className="w-5 h-5 dark:invert" /> {apiData ? value_converter(apiData.statistics.likeCount) : "0"}
                    </span>
                    <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-2 rounded-full cursor-pointer transition-colors text-sm font-semibold text-gray-800 dark:text-white">
                        <img src={dislike} alt="" className="w-5 h-5 dark:invert" />
                    </span>
                    <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-2 rounded-full cursor-pointer transition-colors text-sm font-semibold text-gray-800 dark:text-white">
                        <img src={share} alt="" className="w-5 h-5 dark:invert" /> Share
                    </span>
                    <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 px-4 py-2 rounded-full cursor-pointer transition-colors text-sm font-semibold text-gray-800 dark:text-white">
                        <img src={save} alt="" className="w-5 h-5 dark:invert" /> Save
                    </span>
                </div>
            </div>

            <hr className="my-3 border-gray-200 dark:border-gray-700" />

            {/* Channel Info & Subscribe Row */}
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <img
                        src={channelData ? channelData.snippet.thumbnails.default.url : ""}
                        alt="Channel Logo"
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border border-gray-200 dark:border-gray-700"
                    />
                    <div>
                        <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white">
                            {apiData ? apiData.snippet.channelTitle : ""}
                        </h3>
                        <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
                            {channelData ? value_converter(channelData.statistics.subscriberCount ?? "") : "0"} Subscribers
                        </p>
                    </div>
                </div>
                <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full font-semibold text-sm transition-colors">
                    Subscribe
                </button>
            </div>

            <hr className="my-3 border-gray-200 dark:border-gray-700" />

            {/* Description */}
            <div className="text-sm text-gray-800 dark:text-gray-300 whitespace-pre-line">
                <p>{apiData ? apiData.snippet.description.slice(0, 250) : "Description here..."}</p>
            </div>

            <hr className="my-4 border-gray-200 dark:border-gray-700" />

            {/* Comments Section */}
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                {apiData ? value_converter(apiData.statistics.commentCount) : "0"} Comments
            </h4>

            <div className="flex flex-col gap-6">
                {commentData.map((item, index) => (
                    <div className="flex gap-3" key={index}>
                        <img
                            src={item.snippet.topLevelComment.snippet.authorProfileImageUrl}
                            alt=""
                            className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="flex flex-col gap-1">
                            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                                {item.snippet.topLevelComment.snippet.authorDisplayName}
                            </h3>
                            <p className="text-sm text-gray-800 dark:text-gray-300 leading-relaxed">
                                {item.snippet.topLevelComment.snippet.textDisplay}
                            </p>
                            <div className="flex items-center gap-4 mt-1">
                                <div className="flex items-center gap-1 cursor-pointer text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 px-2 py-1 rounded-full transition-colors">
                                    <img src={like} alt="" className="w-4 h-4 dark:invert" />
                                    <span className="text-xs font-medium">{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                </div>
                                <div className="cursor-pointer text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 px-2 py-1 rounded-full transition-colors">
                                    <img src={dislike} alt="" className="w-4 h-4 dark:invert" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PlayVideo
