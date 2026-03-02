import { useContext, useState } from 'react';
import { CommentSection } from './Comment';
import EditPost from './EditPost';
import DeletePost from './DeletePost';
import { AuthContext } from '../contexts/AuthContext';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar } from "@heroui/react";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiServices } from '../services/Api';

export default function Post({ post, showAllComments }) {
    const { userData } = useContext(AuthContext);
    const queryClient = useQueryClient();
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const isMyPost = userData?._id === post.user?._id;
    const isLiked = post.likes?.some(user => (user._id || user) === userData?._id);

    const likeMutation = useMutation({
        mutationFn: () => apiServices.likeUnlikePost(post._id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            queryClient.invalidateQueries({ queryKey: ['post', post._id] });
            queryClient.invalidateQueries({ queryKey: ['userPosts'] });
        }
    });

    return (
        <div className='bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden'>
            {/* Post Header */}
            <div className='p-4 flex items-center gap-3'>
                <Avatar
                    src={post.user?.photo || post.user?.profileImage}
                    name={post.user?.name?.[0]}
                    isBordered
                    color="secondary"
                    size="md"
                />
                <div className='flex-1'>
                    <h3 className='font-semibold text-gray-900 dark:text-white'>
                        {post.user?.name || 'Anonymous User'}
                    </h3>
                    <p className='text-xs text-gray-500 dark:text-gray-400'>
                        {new Date(post.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </p>
                </div>
                {isMyPost && (
                    <Dropdown placement="bottom-end">
                        <DropdownTrigger>
                            <button className='text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors'>
                                <svg className='w-6 h-6' fill='currentColor' viewBox='0 0 20 20'>
                                    <path d='M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z' />
                                </svg>
                            </button>
                        </DropdownTrigger>
                        <DropdownMenu aria-label="Post Actions" variant="flat">
                            <DropdownItem key="edit" onClick={() => setIsEditModalOpen(true)}>
                                Edit Post
                            </DropdownItem>
                            <DropdownItem key="delete" color="danger" className="text-danger" onClick={() => setIsDeleteModalOpen(true)}>
                                Delete Post
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                )}
            </div>


            {/* Post Content */}
            {post.body && (
                <div className='px-4 pb-3'>
                    <p className='text-gray-800 dark:text-gray-200 whitespace-pre-wrap'>
                        {post.body}
                    </p>
                </div>
            )}

            {/* Post Image */}
            {post.image && (
                <div className='w-full'>
                    <img
                        src={post.image}
                        alt={post.title || 'Post image'}
                        className='w-full object-cover max-h-[600px]'
                    />
                </div>
            )}

            {/* Post Stats */}
            <div className='px-4 py-2 border-t border-gray-200 dark:border-gray-800'>
                <div className='flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-2'>
                    <span> {post.likesCount || 0} Likes</span>
                    <span>{post.commentsCount || 0} Comments</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className='px-4 py-2 border-t border-gray-200 dark:border-gray-800 flex items-center justify-around'>
                <button
                    onClick={() => likeMutation.mutate()}
                    disabled={likeMutation.isPending}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition ${isLiked ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                >
                    <svg
                        className={`w-5 h-5 ${isLiked ? 'fill-current' : 'fill-none'}`}
                        stroke='currentColor'
                        viewBox='0 0 24 24'
                    >
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5' />
                    </svg>
                    <span className='font-medium text-sm'>{isLiked ? 'Liked' : 'Like'}</span>
                </button>

                <button className='flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition'>
                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' />
                    </svg>
                    <span className='font-medium text-sm'>Comment</span>
                </button>

                <button className='flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition'>
                    <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z' />
                    </svg>
                    <span className='font-medium text-sm'>Share</span>
                </button>
            </div>

            <CommentSection post={post} showAllComments={showAllComments} />
            <EditPost
                post={post}
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
            />
            <DeletePost
                postId={post._id}
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
            />
        </div>
    )
}
