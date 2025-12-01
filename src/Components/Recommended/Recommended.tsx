import { use } from 'react'
import { value_converter } from '../../data'
import { Link } from 'react-router-dom';
import { fetchRecommendedVideos } from '../../api/youtube';

const Recommended = ({ categoryId }: { categoryId: string }) => {
  const apiData = use(fetchRecommendedVideos(categoryId));

  return (
    <div className="flex flex-col gap-2 w-full lg:w-[350px] shrink-0">
      {apiData.map((item, index) => (
        <Link to={`/video/${item.snippet.categoryId}/${typeof item.id === 'object' ? item.id.videoId : item.id}`} className="flex gap-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded-lg transition-colors group" key={index}>
          <div className="relative w-40 h-24 shrink-0 overflow-hidden rounded-lg">
            <img
              src={item.snippet.thumbnails.medium.url}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {item.snippet.title}
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
              {item.snippet.channelTitle}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {value_converter(item.statistics.viewCount)} views
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Recommended
