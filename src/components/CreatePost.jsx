import React, { useState } from "react";
import { Button, Textarea, Card, CardBody } from "@heroui/react";
import { apiServices } from "../services/Api";
import { addToast } from "@heroui/toast";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../App";
import { useRef } from "react";

export default function CreatePost() {

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [caption, setCaption] = useState("");
    const fileInputRef = useRef(null);

    const { mutate, isPending } = useMutation({
        mutationFn: (formData) => apiServices.createPost(formData),
        onSuccess: () => {
            addToast({
                title: "Post Created",
                description: "Your new post is now live.",
                color: "success",
            });
            handleCancel();
            queryClient.invalidateQueries({ queryKey: ["posts"] });
        },
        onError: (error) => {
            console.error("Post Creation Error:", error);
            addToast({
                title: "Post Failed",
                description: error.response?.data?.message || "Something went wrong. Please try again.",
                color: "danger",
            });
        }
    })

    async function handleCreatePost(e) {
        e.preventDefault();

        // Basic validation
        if (!caption.trim() && !image) {
            addToast({
                title: "Warning",
                description: "Your post needs some text or a photo!",
                color: "warning",
            });
            return;
        }

        const formData = new FormData();
        if (caption.trim()) {
            formData.set("body", caption);
        }

        if (image) {
            formData.set("image", image);
        }

        mutate(formData);
    }

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleCancel = () => {
        setCaption("");
        setImage(null);
        setImagePreview(null);
        fileInputRef.current.value = "";
    };

    const removeImage = () => {
        setImage(null);
        setImagePreview(null);
        fileInputRef.current.value = null;
    };

    return (
        <Card className="shadow-sm">
            <CardBody>
                <form onSubmit={handleCreatePost} className="space-y-4">
                    <Textarea
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        placeholder="What's on your mind?"
                        variant="flat"
                        minRows={3}
                    />

                    {imagePreview && (
                        <div className="relative">
                            <img
                                src={imagePreview}
                                alt="Selected preview"
                                className="w-full h-48 object-cover rounded-lg"
                            />
                            <Button
                                size="sm"
                                color="danger"
                                variant="flat"
                                className="absolute top-2 right-2 min-w-8 h-8 rounded-full"
                                onClick={removeImage}
                            >
                                X
                            </Button>
                        </div>
                    )}

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <input
                                type="file"
                                // id="post-image"
                                ref={fileInputRef}
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageChange}
                            />
                            <label
                                htmlFor="post-image"
                                className="cursor-pointer px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            >
                                📷 Add Photo
                            </label>
                        </div>

                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant="flat"
                                color="default"
                                className="font-medium"
                                onClick={handleCancel}
                                disabled={isPending}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                color="primary"
                                isLoading={isPending}
                            >
                                Post
                            </Button>
                        </div>
                    </div>
                </form>
            </CardBody>
        </Card>
    );
}

