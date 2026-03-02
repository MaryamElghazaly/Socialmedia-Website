import React, { useState } from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input } from "@heroui/react";
import { useMutation } from "@tanstack/react-query";
import { apiServices } from "../services/Api";
import { addToast } from "@heroui/toast";
import { EyeFilledIcon, EyeSlashFilledIcon } from "@heroui/shared-icons";

export default function ChangePassword({ isOpen, onClose }) {
    const [password, setPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [isVisible, setIsVisible] = useState(false);
    const [isNewVisible, setIsNewVisible] = useState(false);

    const toggleVisibility = () => setIsVisible(!isVisible);
    const toggleNewVisibility = () => setIsNewVisible(!isNewVisible);

    const { mutate, isPending } = useMutation({
        mutationFn: (data) => apiServices.changePassword(data),
        onSuccess: () => {
            addToast({
                title: "Success",
                description: "Password changed successfully.",
                color: "success"
            });
            handleClose();
        },
        onError: (error) => {
            console.error("Change Password Error:", error);
            const errorMsg = error.response?.data?.message || "Failed to change password. Please check your current password.";
            addToast({
                title: "Error",
                description: typeof errorMsg === 'object' ? (errorMsg.message || JSON.stringify(errorMsg)) : errorMsg,
                color: "danger"
            });
        }
    });

    const handleClose = () => {
        setPassword("");
        setNewPassword("");
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!password || !newPassword) {
            addToast({ title: "Validation Error", description: "All fields are required", color: "warning" });
            return;
        }
        mutate({ password, newPassword });
    };

    return (
        <Modal isOpen={isOpen} onClose={handleClose} size="md">
            <ModalContent>
                <form onSubmit={handleSubmit}>
                    <ModalHeader className="flex flex-col gap-1">Change Password</ModalHeader>
                    <ModalBody className="space-y-4">
                        <Input
                            label="Current Password"
                            placeholder="Enter current password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            isRequired
                            variant="bordered"
                            type={isVisible ? "text" : "password"}
                            endContent={
                                <button className="focus:outline-none" type="button" onClick={toggleVisibility}>
                                    {isVisible ? (
                                        <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                                    ) : (
                                        <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                                    )}
                                </button>
                            }
                        />
                        <Input
                            label="New Password"
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            isRequired
                            variant="bordered"
                            type={isNewVisible ? "text" : "password"}
                            endContent={
                                <button className="focus:outline-none" type="button" onClick={toggleNewVisibility}>
                                    {isNewVisible ? (
                                        <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                                    ) : (
                                        <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
                                    )}
                                </button>
                            }
                        />
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="light" onPress={handleClose} disabled={isPending}>
                            Cancel
                        </Button>
                        <Button
                            color="primary"
                            type="submit"
                            isLoading={isPending}
                        >
                            Change Password
                        </Button>
                    </ModalFooter>
                </form>
            </ModalContent>
        </Modal>
    );
}
