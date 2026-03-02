import Post from '../components/Post';
import { apiServices } from '../services/Api';
import CreatePost from '../components/CreatePost';
import { useQuery } from '@tanstack/react-query';
import { Spinner } from '@heroui/react';

export default function Feed() {

  const { data: posts = [], isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ['posts'],
    queryFn: () => apiServices.getPosts(),
    select: (data) => data.data.data.posts,
    // refetchInterval: 1000 * 60 * 15,
    retry: 6,
  });

  if (isError) {
    return (
      <div className='min-h-screen bg-gray-100 dark:bg-gray-950 py-6'>
        <div className='max-w-2xl mx-auto px-4 text-center'>
          <p className='text-red-500'>Error loading posts. Please try again later.</p>
          <button
            onClick={() => refetch()}
            className='mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700'
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-950 py-6'>
      <div className='max-w-2xl mx-auto px-4 space-y-4'>

        <CreatePost />

        {isLoading ? (
          <div className='flex items-center justify-center h-64'>
            <p className='text-gray-500 dark:text-gray-400'>Loading posts...</p>
          </div>
        ) : (
          <>
            {isFetching && (
              <div className='flex justify-center py-2'>
                <div className='px-6 py-2 bg-white dark:bg-gray-800 shadow-sm rounded-full flex items-center gap-2 border border-gray-100 dark:border-gray-700'>
                  <Spinner size="sm" />
                  <span className='text-xs font-medium text-gray-500'>Updating Feed...</span>
                </div>
              </div>
            )}

            {posts?.length === 0 ? (
              <div className='flex items-center justify-center h-64'>
                <p className='text-gray-500 dark:text-gray-400'>No posts found.</p>
              </div>
            ) : (
              posts?.map((post) => (
                <Post
                  key={post._id}
                  post={post}
                />
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}