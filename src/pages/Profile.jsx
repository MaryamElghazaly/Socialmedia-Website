import CreatePost from "../components/CreatePost"
import ProfileHeader from "../components/ProfileHeader"
import Post from "../components/Post"
import { useContext } from "react"
import { AuthContext } from "../contexts/AuthContext"
import { apiServices } from "../services/Api"
import { useQuery } from "@tanstack/react-query"
import { Spinner } from "@heroui/react"

export default function Profile() {
  const { userData } = useContext(AuthContext);

  const { data: postsRes, isLoading, isError, isFetching } = useQuery({
    queryKey: ['userPosts', userData?._id],
    queryFn: () => apiServices.getUserPosts(userData?._id),
    enabled: !!userData?._id,
  });

  const userPosts = postsRes?.data?.data?.posts || [];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner size="lg" label="Loading profile..." />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500 font-semibold text-lg">Failed to load posts. Please try again.</p>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-100 dark:bg-gray-950 py-6'>
      <div className='max-w-2xl mx-auto px-4 space-y-6'>

        <ProfileHeader postsCount={userPosts.length} />

        <CreatePost />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Your Posts</h2>
            {isFetching && (
              <div className='px-6 py-2 bg-white dark:bg-gray-800 shadow-sm rounded-full flex items-center gap-2 border border-gray-100 dark:border-gray-700'>
                <Spinner size="sm" />
                <span className='text-xs font-medium text-gray-500'>Updating ...</span>
              </div>
            )}
          </div>

          {userPosts.length > 0 ? (
            userPosts.map(post => (
              <Post key={post._id} post={post} />
            ))
          ) : (
            <div className="bg-white dark:bg-gray-900 p-8 rounded-xl border border-gray-200 dark:border-gray-800 text-center">
              <p className="text-gray-500 dark:text-gray-400 font-medium">
                You haven't posted anything yet.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
