import { Injectable } from '@nestjs/common';
import { MongoService } from 'src/mongo/mongo.service';
import { Car } from './schema/car.shcema';
import { CreateCarDto } from './dto/create-car.dto';
import { Collection, ObjectId } from 'mongodb';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
export class CarService {
    private cars: Collection<Car>;

    constructor(private mongo: MongoService) {
        this.cars = this.mongo.db('cardealer').collection<Car>('cars');
    }
    
    async create(dto: CreateCarDto): Promise<Car> {
        const result = await this.cars.insertOne(dto);
        return { _id: result.insertedId, ...dto };
    }

    async findAll(): Promise<Car[]> {
        return await this.cars.find().toArray();
    }

    async findOne(id: string): Promise<Car | null> {
        return await this.cars.findOne({_id: new ObjectId(id)});
    }

    async update(id: string, dto: UpdateCarDto): Promise<boolean> {
        const result = await this.cars.updateOne(
            {_id: new ObjectId(id)},
            {$set: dto},
        );
        return result.modifiedCount > 0;
    }

    async remove(id: string): Promise<boolean> {
        const result = await this.cars.deleteOne({_id: new ObjectId(id)});
        return result.deletedCount > 0;
    }
    
}
