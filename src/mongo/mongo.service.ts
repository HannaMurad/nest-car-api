import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { MongoClient, ServerApiVersion } from 'mongodb';

@Injectable()
export class MongoService extends MongoClient implements OnModuleInit, OnModuleDestroy {

    private mongo!: MongoClient | null;
    private logger = new Logger('Database');

    constructor(){
        super(process.env['DB_URL']!, {
            serverApi: ServerApiVersion.v1
        });
    }

    async onModuleInit() {
        await this.connect();
        this.logger.log('✅ MongoDB connected');
    }

    async onModuleDestroy() {
        await this.close();
        this.logger.log('❌ MongoDB disconnected');
    }

}
