import { create } from "zustand";
import type User from "../models/User";
import type LoginData from "@/models/LoginData";
import { loginUser, logoutUser } from "@/services/AuthService";
import type LoginResponceData from "@/models/LoginResponceData";
import { persist } from "zustand/middleware";

const LOCAL_KEY = "app_state";

// type AuthStatus = "idel" | "authenticated" | "unauthenticated" | "anonymous";



type AuthState = {
    accessToken: string | null;
    user: User | null;
    authStatus: boolean;
    authLoding: boolean;
    login: (loginData: LoginData) => Promise<LoginResponceData>;
    logout: (silent?: boolean) => void;
    checkLogin: () => boolean;

    changeLocalLoginData: (
        accessToken: string,
        user: User,
        authSatus: boolean
    )=> void;
}

const useAuth = create<AuthState>()(persist(
    (set, get) => ({
        accessToken: null,
        user: null,
        authStatus: false,
        authLoding: false,
        login: async (loginData) => {
            console.log("startes login....");
            set({ authLoding: true })
            try {
                const responce = await loginUser(loginData);
                set({
                    accessToken: responce.accessToken,
                    user: responce.user,
                    authStatus: true,
                });
                return responce;

            } catch (error) {
                console.log(error);
                throw error;
            } finally {
                set({
                    authLoding: false,
                })
            }

        },
        logout: async () => {
            // try{
            //     if(!sient){
            //         await logoutUser();
            //     }
            // }catch(error){

            // }

            try {
                set({
                    authLoding: true,
                })
                await logoutUser();
            } catch (error) {
                console.log(error);
            } finally {
                set({
                    authLoding: false,
                })
            }
            // await logoutUser();
            set({
                accessToken: null,
                user: null,
                authStatus: false,
                authLoding: false,
            })
        },

        checkLogin: () => {
            if (get().accessToken && get().authStatus) {
                return true;
            }
            return false;
        },

        changeLocalLoginData: (accessToken, user, authStatus)=>{
            set({
                accessToken,
                user,
                authStatus,
            })
        }
    }),
    {
        name: LOCAL_KEY,
    }
));

export default useAuth;