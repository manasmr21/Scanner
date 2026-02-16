import {DataSource} from "typeorm"
import dotenv from "dotenv"
import path from "path";

dotenv.config()

const dburl = process.env.DATABASE_URL

if(!dburl) throw new Error("Database url not found")

const dataSource = new DataSource({
    type:"postgres",
    url: dburl,
    entities:[
        path.join(__dirname, "../modules/**/entities/*.entity{.ts,.js}")
    ],
    synchronize: false, //Change to false in production,
    ssl:{
        rejectUnauthorized: false,
    },
    extra:{
        keepAlive: true,
    },
    logging: true
})

export default dataSource;