import { ObjectId } from "mongodb";

export interface User {
    _id?: ObjectId;
    email: string;
    fist_name: string;
    last_name: string;
}