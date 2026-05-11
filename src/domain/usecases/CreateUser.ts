import { IUser } from "../entities/IUsers";
import { IUserRepository } from "../repositories/IUserRepository";

export class CreateUser {
    constructor(private userRepository: IUserRepository){}
    execute(user: Omit<IUser, 'id'>){
        this.userRepository.createUser(user);
    }
}