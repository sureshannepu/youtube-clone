const SkeletonCard = () => {
    return (
        <div className="flex flex-col gap-2 animate-pulse">
            {/* Thumbnail Skeleton */}
            <div className="relative w-full aspect-video bg-gray-200 dark:bg-gray-700 rounded-xl"></div>

            {/* Text Skeleton */}
            <div className="flex flex-col gap-2 mt-1">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
            </div>
        </div>
    );
};

const SkeletonLoader = () => {
    // Create an array of 12 items to fill the grid
    const skeletons = Array(12).fill(0);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-x-4 gap-y-8 mt-4">
            {skeletons.map((_, index) => (
                <SkeletonCard key={index} />
            ))}
        </div>
    );
};

export default SkeletonLoader;
