import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { apiServices } from '../services/Api';
import { AuthContext } from '../contexts/AuthContext';
import { addToast } from '@heroui/toast';
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@heroui/react';
import { useMutation } from '@tanstack/react-query';
import { queryClient } from '../App';
import { Avatar } from "@heroui/react";


export default function Comment({ comment, postId }) {
    const { userData } = useContext(AuthContext);
    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(comment?.content || '');

    if (!comment) return null;

    const { commentCreator, content, likes, createdAt } = comment;
    const _id = comment._id || comment.id;
    const isOwner = userData?._id === commentCreator?._id;
    const userName = commentCreator?.name || 'Anonymous';
    const userInitial = userName[0] || 'A';
    const formattedTime = createdAt ? new Date(createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

    const { mutate: updateComment, isPending: isUpdating } = useMutation({
        mutationFn: (newContent) => apiServices.updateComment(postId, _id, { content: newContent }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            queryClient.invalidateQueries({ queryKey: ['post', postId] });
            setIsEditing(false);
            addToast({
                title: "Updated",
                description: "Comment updated successfully",
                color: "success"
            });
        },
        onError: (error) => {
            console.error("Update Comment Error:", error);
            addToast({
                title: "Error",
                description: error.response?.data?.message || "Failed to update comment",
                color: "danger"
            });
        }
    });

    const { mutate: deleteComment, isPending: isDeleting } = useMutation({
        mutationFn: () => apiServices.deleteComment(postId, _id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            queryClient.invalidateQueries({ queryKey: ['post', postId] });
            addToast({
                title: "Deleted",
                description: "Comment deleted successfully",
                color: "success"
            });
        },
        onError: (error) => {
            console.error("Delete Comment Error:", error);
            addToast({
                title: "Error",
                description: error.response?.data?.message || "Failed to delete comment",
                color: "danger"
            });
        }
    });

    const handleUpdate = () => {
        if (!editContent.trim()) return;
        updateComment(editContent);
    };

    return (
        <div className={`flex gap-2 group ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}>
            {/* User Avatar */}
            <Avatar
                src={commentCreator?.photo || commentCreator?.profileImage}
                name={userInitial}
                isBordered
                className='w-8 h-8 flex-shrink-0'
                color="secondary"
                size="sm"
            />

            {/* Comment Body */}
            <div className='flex-1'>
                <div className='bg-gray-100 dark:bg-gray-800 rounded-2xl px-3 py-2 inline-block max-w-full'>
                    <div className='flex justify-between items-start gap-4'>
                        <h4 className='font-semibold text-sm text-gray-900 dark:text-white'>{userName}</h4>
                        {isOwner && !isEditing && (
                            <Dropdown placement="bottom-end">
                                <DropdownTrigger>
                                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 hover:text-gray-600">
                                        <svg className='w-4 h-4' fill='currentColor' viewBox='0 0 20 20'>
                                            <path d='M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z' />
                                        </svg>
                                    </button>
                                </DropdownTrigger>
                                <DropdownMenu aria-label="Comment actions">
                                    <DropdownItem key="edit" onClick={() => setIsEditing(true)}>Edit</DropdownItem>
                                    <DropdownItem key="delete" color="danger" className="text-danger" onClick={() => deleteComment()}>Delete</DropdownItem>
                                </DropdownMenu>
                            </Dropdown>
                        )}
                    </div>

                    {isEditing ? (
                        <div className='mt-1 space-y-2'>
                            <textarea
                                className='w-full bg-white dark:bg-gray-700 text-sm text-gray-900 dark:text-white rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-indigo-500'
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                rows={2}
                                autoFocus
                            />
                            <div className='flex justify-end gap-2'>
                                <button
                                    onClick={() => { setIsEditing(false); setEditContent(content); }}
                                    className='px-2 py-1 text-xs text-gray-500 hover:text-gray-700'
                                    disabled={isUpdating}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdate}
                                    className='px-2 py-1 text-xs bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50'
                                    disabled={isUpdating || !editContent.trim()}
                                >
                                    {isUpdating ? 'Saving...' : 'Save'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <p className='text-sm text-gray-700 dark:text-gray-300 mt-0.5 break-words'>{content}</p>
                    )}
                </div>

                {/* Comment Actions */}
                {!isEditing && (
                    <div className='flex items-center gap-4 mt-1 px-3 text-xs text-gray-500 dark:text-gray-400'>
                        <button className='font-semibold hover:underline'>Like {likes || 0}</button>
                        <button className='font-semibold hover:underline'>Reply</button>
                        <span className='text-gray-400'>{formattedTime}</span>
                    </div>
                )}
            </div>
        </div>
    );
}



export function CommentInput({ postId }) {
    const [content, setContent] = useState('');

    const { mutate: addComment, isPending: isLoading } = useMutation({
        mutationFn: (newContent) => apiServices.createComment(postId, { content: newContent }),
        onSuccess: () => {
            console.log("Invalidating posts and post", postId);
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            queryClient.invalidateQueries({ queryKey: ["post", postId] });
            addToast({
                title: "Success",
                description: "Comment added successfully",
                color: "success"
            });
            setContent('');
        },
        onError: (error) => {
            console.error("Comment submission failed:", error);
            addToast({
                title: "Error",
                description: error.response?.data?.message || "Failed to add comment",
                color: "danger"
            });
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (content.trim()) {
            addComment(content);
        }
    };
    const { userData } = useContext(AuthContext);

    return (
        <form onSubmit={handleSubmit} className='px-4 py-3 flex items-center gap-2'>
            <Avatar
                src={userData?.photo || userData?.profileImage}
                name={userData?.name?.[0]}
                isBordered
                className='w-8 h-8 flex-shrink-0'
                color="secondary"
                size="sm"
            />

            <div className='flex-1 flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-full px-4 py-2 focus-within:ring-1 focus-within:ring-indigo-500 transition-shadow'>
                <input
                    type='text'
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder='Write a comment...'
                    disabled={isLoading}
                    className='flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none'
                />

                <button
                    type="submit"
                    disabled={!content.trim() || isLoading}
                    className={`transition-colors ${content.trim() && !isLoading ? 'text-indigo-600' : 'text-gray-300'}`}
                >
                    <svg className='w-5 h-5' fill='currentColor' viewBox='0 0 20 20'>
                        <path d='M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z' />
                    </svg>
                </button>
            </div>
        </form>
    );
}



export function CommentSection({ post, showAllComments }) {
    const { _id: postId, id, topComment, commentsCount, comments } = post;
    const finalPostId = postId || id;

    // Use comments array if showAllComments is true, otherwise use topComment if it exists
    const displayComments = showAllComments
        ? (comments || [])
        : (topComment ? [topComment] : []);

    return (
        <div className='border-t border-gray-200 dark:border-gray-800 transition-all'>
            <div className='flex flex-col gap-4 px-4 pt-4'>
                {displayComments.map(comment => (
                    <Comment
                        key={comment._id || comment.id}
                        comment={comment}
                        postId={finalPostId}
                    />
                ))}

                {/* Show all comments link (Feed Only) */}
                {!showAllComments && commentsCount > 1 && (
                    <div className='mt-2 rounded-xl mx-8 px-4 py-3 text-center bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition'>
                        <Link to={`/postdetails/${finalPostId}`} className='text-sm font-semibold text-gray-600 dark:text-gray-400'>
                            Show all {commentsCount} comments
                        </Link>
                    </div>
                )}

                {/* Empty State */}
                {!showAllComments && commentsCount === 0 && (
                    <p className='text-center text-gray-500 text-sm py-2'>No comments yet</p>
                )}
            </div>

            {/* Comment Form */}
            <CommentInput postId={finalPostId} />
        </div>
    );
}
