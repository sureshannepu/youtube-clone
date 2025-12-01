import { Suspense } from 'react';
import PlayVideo from '../../components/PlayVideo/PlayVideo';
import Recommended from '../../components/Recommended/Recommended';
import { useParams } from 'react-router-dom'
import ErrorBoundary from '../../components/ErrorBoundary';
import SkeletonLoader from '../../components/SkeletonLoader';

const Video = () => {
  const { categoryId } = useParams();
  return (
    <div className='flex flex-col lg:flex-row gap-4 w-full'>
      <div className='flex-1 min-w-0'>
        <ErrorBoundary>
          <Suspense fallback={<div className="h-[500px] bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse"></div>}>
            <PlayVideo />
          </Suspense>
        </ErrorBoundary>
      </div>
      <div className='w-full lg:w-[350px] shrink-0'>
        <ErrorBoundary>
          <Suspense fallback={<SkeletonLoader />}>
            <Recommended categoryId={categoryId ?? ""} />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  )
}

export default Video
