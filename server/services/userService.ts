import User, { IUser } from "../models/User";

export const userService = {
    async getAllUsers(): Promise<IUser[]> {
        return await User.find();
    },

    async createUser(userData: Partial<IUser>): Promise<IUser> {
        const user = new User(userData);
        return await user.save();
    },

    async getUserByEmail(email: string): Promise<IUser | null> {
        return await User.findOne({ email });
    },
};
