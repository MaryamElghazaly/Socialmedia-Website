import { useParams, useNavigate } from 'react-router-dom'
import Post from '../components/Post';
import { apiServices } from '../services/Api';
import { useQuery } from '@tanstack/react-query';
import { Spinner } from '@heroui/react';


export default function PostDetails() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const { data: post, isLoading, isError, isFetching } = useQuery({
    queryKey: ['post', postId],
    queryFn: async () => {
      // Fetch post details and comments in parallel or sequence
      const [postRes, commentsRes] = await Promise.all([
        apiServices.getPostDetails(postId),
        apiServices.getAllComments(postId)
      ]);

      const postData = postRes.data.data.post;
      const commentsData = commentsRes.data.comments || commentsRes.data.data?.comments || [];

      return { ...postData, comments: commentsData };
    },
    enabled: !!postId,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner size="lg" label="Loading post..." />
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="flex flex-col justify-center items-center h-screen gap-4">
        <p className="text-red-500">Failed to load post details.</p>
        <button
          onClick={() => navigate('/feed')}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
        >
          Back to Feed
        </button>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-950 py-6'>
      <div className='max-w-2xl mx-auto px-4 space-y-4'>
        {isFetching && (
          <div className='flex justify-center py-2 animate-in fade-in slide-in-from-top-2'>
            <div className='px-6 py-2 bg-white dark:bg-gray-800 shadow-sm rounded-full flex items-center gap-2 border border-gray-100 dark:border-gray-700'>
              <Spinner size="sm" />
              <span className='text-xs font-medium text-gray-500'>Updating Post...</span>
            </div>
          </div>
        )}
        <Post
          post={post}
          showAllComments={true}
        />
      </div>
    </div>
  )
}
