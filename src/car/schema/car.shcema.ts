import { ObjectId } from "mongodb";

export interface Car {
    _id?: ObjectId;
    brand: string;
    model: string;
    year: number;
}

//const cars = [
//  { brand: 'Toyota', model: 'Corolla', year: 2022 },
//  { brand: 'Honda', model: 'Civic', year: 2021 },
//  { brand: 'Ford', model: 'Mustang', year: 2023 },
//  { brand: 'Tesla', model: 'Model 3', year: 2024 },
//  { brand: 'BMW', model: 'X5', year: 2020 },
//  { brand: 'Audi', model: 'A4', year: 2021 },
//  { brand: 'Volkswagen', model: 'Golf', year: 2019 },
//  { brand: 'Chevrolet', model: 'Camaro', year: 2022 },
//];