import type User from "./User";

export default interface LoginResponceData {
    accessToken: string;
    user: User;
    refreshToken: string;
    expiresIn: number;
};