import type { LoginCredentials } from "../../../features/auth/auth.model";
import axiosClient from "../../../config/axios.client";

export async function authService (credentials : LoginCredentials){

    const response = await axiosClient.post("/login", {
        uniqueId: 'testUser',
        name: 'Test User',
        username: 'Test User',
        mail: 'testuser@test.com',
        cargo: 'Developer',
        userGroup: [ 'metallica', 'solruca' ]
    })

    return response.data;

}

