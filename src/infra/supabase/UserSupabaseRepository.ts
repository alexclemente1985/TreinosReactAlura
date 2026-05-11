import { IUser } from "../../domain/entities/IUsers";
import { IUserRepository } from "../../domain/repositories/IUserRepository";
import { supabase } from "./config";

export class UserSupabaseRepository implements IUserRepository {
   async createUser(user: Omit<IUser, "id">) {
        const {error} = await supabase.auth.signUp({
            email: user.email,
            password: user.password,
            options: {
                emailRedirectTo: import.meta.env.VITE_HOST,
            },
        });
        if(error){
            throw error;
        }
    }    
}