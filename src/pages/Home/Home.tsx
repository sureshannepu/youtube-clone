import { Suspense } from 'react';
import Feed from '../../components/Feed/Feed'
import { useAppStore } from '../../store/useAppStore';
import ErrorBoundary from '../../components/ErrorBoundary';
import SkeletonLoader from '../../components/SkeletonLoader';

const Home = () => {
  const isCollapsed = useAppStore((state) => state.isCollapsed);

  return (
    <>
      <div className={`flex w-full ${isCollapsed ? '' : ''}`}>
        <ErrorBoundary>
          <Suspense fallback={<SkeletonLoader />}>
            <Feed />
          </Suspense>
        </ErrorBoundary>
      </div>
    </>
  )
}

export default Home
