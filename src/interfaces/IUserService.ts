import {users} from '../generated/prisma';

import {CreateUserDto} from "../dtos/CreateUserDto";
import {LoginDto} from "../dtos/LoginDto";

export interface IUserService {
    register(userDto: CreateUserDto): Promise<users>;
    login(loginDto: LoginDto): Promise<{ token: string }>;
}