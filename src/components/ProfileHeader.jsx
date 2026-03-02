import React, { useContext, useRef } from 'react';
import { Card, CardBody, Avatar, Button, Spinner } from "@heroui/react";
import { AuthContext } from "../contexts/AuthContext";
import { useMutation } from "@tanstack/react-query";
import { apiServices } from "../services/Api";
import { addToast } from "@heroui/toast";

export default function ProfileHeader({ postsCount }) {
    const { userData, setUserData } = useContext(AuthContext);
    const fileInputRef = useRef(null);

    const { mutate: uploadPhoto, isPending } = useMutation({
        mutationFn: (formData) => apiServices.uploadProfilePhoto(formData),
        onSuccess: (response) => {
            addToast({
                title: "Success",
                description: "Profile picture updated successfully.",
                color: "success"
            });

            if (response.data?.user) {
                setUserData(response.data.user);
            } else if (response.data?.profileImage) {
                setUserData({ ...userData, profileImage: response.data.profileImage });
            }
        },
        onError: (error) => {
            console.error("Upload Error:", error);
            addToast({
                title: "Error",
                description: error.response?.data?.message || "Failed to update profile picture.",
                color: "danger"
            });
        }
    });

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const formData = new FormData();
            formData.append('photo', e.target.files[0]);
            uploadPhoto(formData);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    if (!userData) return null;

    return (
        <Card className="w-full bg-white dark:bg-gray-900 shadow-sm border border-gray-200 dark:border-gray-800">
            <CardBody className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative group">
                        <Avatar
                            src={userData.photo || userData.profileImage}
                            className="w-32 h-32 md:w-40 md:h-40 text-large border-4 border-indigo-500/20"
                            isBordered
                            color="secondary"
                        />
                        <div
                            className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            onClick={triggerFileInput}
                        >
                            {isPending ? (
                                <Spinner color="white" size="sm" />
                            ) : (
                                <span className="text-white text-xs font-medium text-center px-2">
                                    Change Photo
                                </span>
                            )}
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </div>

                    <div className="flex-1 text-center md:text-left space-y-2">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            {userData.name}
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">
                            {userData.email}
                        </p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
                            <div className="text-center md:text-left">
                                <span className="block text-xl font-bold text-gray-900 dark:text-white">
                                    {postsCount ?? (userData.posts?.length || userData.postsCount || 0)}
                                </span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">My Posts</span>
                            </div>
                            <div className="text-center md:text-left">
                                <span className="block text-xl font-bold text-gray-900 dark:text-white">
                                    {userData.followers?.length || 0}
                                </span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Followers</span>
                            </div>
                            <div className="text-center md:text-left">
                                <span className="block text-xl font-bold text-gray-900 dark:text-white">
                                    {userData.following?.length || 0}
                                </span>
                                <span className="text-xs text-gray-500 uppercase tracking-wider">Following</span>
                            </div>
                        </div>
                    </div>


                </div>
            </CardBody>
        </Card>
    );
}
