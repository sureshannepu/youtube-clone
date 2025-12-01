import { use } from "react";
import { Link } from "react-router-dom";
import { value_converter } from '../../data'
import moment from "moment";
import { useAppStore } from "../../store/useAppStore";
import { fetchVideos } from "../../api/youtube";

const Feed = () => {
  const category = useAppStore((state) => state.category);

  // React 19 'use' API: Suspends while fetching, throws on error
  const data = use(fetchVideos(category));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-x-4 gap-y-8 mt-4">
      {data.map((item, index) => (
        <Link to={`/video/${item.snippet.categoryId}/${typeof item.id === 'object' ? item.id.videoId : item.id}`} className="flex flex-col gap-2 group cursor-pointer" key={index}>
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={item.snippet.thumbnails.medium.url}
              alt=""
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-gray-900 dark:text-white line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {item.snippet.title}
            </h2>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 font-medium hover:text-gray-900 dark:hover:text-white transition-colors">
              {item.snippet.channelTitle}
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {value_converter(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default Feed;
