import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {

    getAll() {
        return { users: ["user1", "user2", "user3"]}; 
    }
}
