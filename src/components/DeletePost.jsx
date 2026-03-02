import React from "react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../App";
import { apiServices } from "../services/Api";
import { addToast } from "@heroui/toast";

export default function DeletePost({ postId, isOpen, onClose }) {

    const { mutate, isPending } = useMutation({
        mutationFn: () => apiServices.deletePost(postId),
        onSuccess: () => {
            addToast({
                title: "Post Deleted",
                description: "Your post has been removed.",
                color: "success",
            });
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            onClose();
        },
        onError: (error) => {
            console.error("Delete Post Error:", error);
            addToast({
                title: "Delete Failed",
                description: error.response?.data?.message || "Failed to delete the post. Please try again.",
                color: "danger",
            });
        }
    });

    return (
        <Modal isOpen={isOpen} onClose={onClose} backdrop="blur">
            <ModalContent>
                <ModalHeader>Confirm Delete</ModalHeader>
                <ModalBody>
                    Are you sure you want to delete this post? This action cannot be undone.
                </ModalBody>
                <ModalFooter>
                    <Button variant="flat" onPress={onClose} isDisabled={isPending}>
                        Cancel
                    </Button>
                    <Button color="danger" onPress={() => mutate()} isLoading={isPending}>
                        Delete Post
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}
