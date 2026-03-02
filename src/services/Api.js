import axios from "axios";

class ApiServices {

    #token;
    setToken(token) {
        this.#token = token;
    }

    // Change Password function (Authenticated)
    async changePassword(passwords) {
        const response = await axios.patch(import.meta.env.VITE_BASE_URL + "/users/change-password", passwords, {
            headers: {
                token: this.#token
            }
        });
        return response;
    }

    // signIn function
    async signIn(loginData) {
        const response = await axios.post(import.meta.env.VITE_BASE_URL + "/users/signin", loginData);
        return response;
    }

    // signUp function
    async signUp(registerData) {
        const response = await axios.post(import.meta.env.VITE_BASE_URL + "/users/signup", registerData);
        return response;
    }

    // getLoggedUserData function
    async getLoggedUserData() {
        const response = await axios.get(import.meta.env.VITE_BASE_URL + "/users/profile-data", {
            headers: {
                token: this.#token
            },
        });
        return response.data;
    }

    // getPosts function
    async getPosts() {
        const response = await axios.get(import.meta.env.VITE_BASE_URL + "/posts", {
            headers: {
                token: this.#token,
            },
            // params: {
            //     sort: "createdAt",
            // }
        });
        return response;
    }

    // getUserPosts function
    async getUserPosts(userId) {
        const response = await axios.get(import.meta.env.VITE_BASE_URL + `/users/${userId}/posts`, {
            headers: {
                token: this.#token,
            },
        });
        return response;
    }



    // Post details function
    async getPostDetails(postId) {
        const response = await axios.get(import.meta.env.VITE_BASE_URL + `/posts/${postId}`, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }

    // Show All comments function
    async getAllComments(postId) {
        const response = await axios.get(import.meta.env.VITE_BASE_URL + `/posts/${postId}/comments`, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }

    // Create Post function
    async createPost(formData) {
        const response = await axios.post(import.meta.env.VITE_BASE_URL + "/posts", formData, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }

    // Update Post function
    async updatePost(postId, formData) {
        const response = await axios.put(import.meta.env.VITE_BASE_URL + `/posts/${postId}`, formData, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }

    // Delete Post function
    async deletePost(postId) {
        const response = await axios.delete(import.meta.env.VITE_BASE_URL + `/posts/${postId}`, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }


    // Create a Comment function
    async createComment(postId, formData) {
        const response = await axios.post(import.meta.env.VITE_BASE_URL + `/posts/${postId}/comments`, formData, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }

    // Update a Comment function
    async updateComment(postId, commentId, formData) {
        const response = await axios.put(`${import.meta.env.VITE_BASE_URL}/posts/${postId}/comments/${commentId}`, formData, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }

    // Delete a Comment function
    async deleteComment(postId, commentId) {
        const response = await axios.delete(`${import.meta.env.VITE_BASE_URL}/posts/${postId}/comments/${commentId}`, {
            headers: {
                token: this.#token
            },
        });
        return response;
    }

    // Upload Profile Photo function
    async uploadProfilePhoto(formData) {
        const response = await axios.put(import.meta.env.VITE_BASE_URL + "/users/upload-photo", formData, {
            headers: {
                token: this.#token
            }
        });
        return response;
    }

    // Like/Unlike Post function
    async likeUnlikePost(postId) {
        const response = await axios.put(import.meta.env.VITE_BASE_URL + `/posts/${postId}/like`, {}, {
            headers: {
                token: this.#token
            }
        });
        return response;
    }



}


export const apiServices = new ApiServices();
