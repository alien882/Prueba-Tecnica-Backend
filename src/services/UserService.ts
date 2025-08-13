import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { PrismaClient, users } from "../generated/prisma";
import {IUserService} from "../interfaces/IUserService";
import {CreateUserDto} from "../dtos/CreateUserDto";
import { LoginDto } from "../dtos/LoginDto";
import {envs} from "../config/envs";

class UserService implements IUserService {

    constructor(private prisma: PrismaClient) {}

    async login(loginDto: LoginDto): Promise<{ token: string; }> {
       const user = await this.getUserByName(loginDto.username);

        if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
            throw new Error('Invalid credentials');
        }

        if (user.status !== 1) {
            throw new Error('User is inactive');
        }

        const token = jwt.sign(
            { userId: user.id, role: user.role },
            envs.JWT_SECRET,
            { expiresIn: '5m' } // 5 minutes
        );

        return { token };
    }

    async register(userDto: CreateUserDto): Promise<users> {
        const userByName = await this.getUserByName(userDto.username);

        if (userByName) {
            throw new Error("Username is already registered");
        }

        const usertByEmail = await this.getUserByEmail(userDto.email);

        if (usertByEmail) {
            throw new Error("Email is already registered");
        }

        const hashedPassword = await bcrypt.hash(userDto.password, 10);
        const user = await this.prisma.users.create({
            data: {
                username: userDto.username,
                password: hashedPassword,
                email: userDto.email,
                role: userDto.role || 'user',
            },
        });
        return user;
    }

    private async getUserByName(username:string){
        const user = await this.prisma.users.findUnique({
            where: { username },
        })

        return user;
    }

    private async getUserByEmail(email:string){
        const user = await this.prisma.users.findUnique({
            where: { email },
        })
        return user;
    }
}


export default UserService;