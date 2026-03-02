import { useState, useEffect } from "react";
import { Button, Textarea, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/react";
import { apiServices } from "../services/Api";
import { addToast } from "@heroui/toast";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../App";

export default function EditPost({ post, isOpen, onClose }) {
    const [caption, setCaption] = useState(post.body || "");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(post.image || null);

    const { mutateAsync: updatePost, isPending } = useMutation({
        mutationFn: (formData) => apiServices.updatePost(post._id, formData),
        onSuccess: () => {
            addToast({
                title: "Post Updated",
                description: "Your changes have been saved.",
                color: "success",
            });
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            onClose();
        },
        onError: (error) => {
            console.error("Update Post Error:", error);
            addToast({
                title: "Update Failed",
                description: error.response?.data?.message || "Something went wrong. Please try again.",
                color: "danger",
            });
        }
    });

    useEffect(() => {
        if (isOpen) {
            setCaption(post.body || "");
            setImagePreview(post.image || null);
            setImage(null);
        }
    }, [isOpen, post]);

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setImage(null);
        setImagePreview(null);
    };

    async function handleUpdate() {
        if (!caption.trim() && !imagePreview) {
            addToast({
                title: "Warning",
                description: "Your post needs some text or a photo!",
                color: "warning",
            });
            return;
        }

        const formData = new FormData();
        formData.set("body", caption);

        if (image) {
            formData.set("image", image);
        }

        await updatePost(formData);
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg">
            <ModalContent>
                <ModalHeader>Edit Post</ModalHeader>
                <ModalBody>
                    <Textarea
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        placeholder="What's on your mind?"
                        variant="flat"
                        minRows={3}
                    />

                    {imagePreview && (
                        <div className="relative mt-4">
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

                    <div className="mt-4">
                        <input
                            type="file"
                            id="edit-post-image"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                        <label
                            htmlFor="edit-post-image"
                            className="cursor-pointer px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors inline-block"
                        >
                            📷 {imagePreview ? "Change Photo" : "Add Photo"}
                        </label>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button variant="flat" color="default" onClick={onClose} disabled={isPending}>
                        Cancel
                    </Button>
                    <Button color="primary" onClick={handleUpdate} isLoading={isPending}>
                        Save Changes
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}
