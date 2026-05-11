import { IUser } from "../entities/IUsers";

export interface IUserRepository {
    createUser(user: Omit<IUser, 'id'>): Promise<void>;
}