import { Db, MongoClient } from "mongodb";


let client: MongoClient;
let dB: Db;
const dbName= "Practica2"
export const connectMongoDB = async (): Promise<void> =>{
    try {
        client= new MongoClient("mongodb+srv://Rcb0263:Rcb0209.@cluster0.a4nz0xh.mongodb.net/?appName=Cluster0");
        await client.connect();
        dB= client.db(dbName)
        console.log("Connected to mongodb at db "+ dbName)

    } catch (error) {
        console.log("Error Mongo: ", error)
    }
}


export const getDb= ():Db => dB;