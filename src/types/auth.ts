export interface LoginPayload {
    email: string;
    password: string;
}

export interface Admin {
    id: number;
    name: string;
    email: string;

}

export interface AuthRespose {
    succes: boolean;
    message: string;
    data: {
        admin: Admin;
        token: string;
    };
}