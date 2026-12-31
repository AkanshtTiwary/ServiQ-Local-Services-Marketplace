import app from "./app";
import { dbConnect } from "./config/db.config";
import { rabbitMQConnect } from "./config/rabbitMQ.config";
import { profileConsumer } from "./consumer/profileConsumer";
const PORT= process.env.PORT;


const startServer = async()=>{
    for (const key of ["WEB_ADMIN_SECRET"]) {
        if (!process.env[key]?.trim()) throw new Error(`Missing required setting: ${key}`);
    }
    await dbConnect();
    await rabbitMQConnect();
    await profileConsumer();

    app.listen(PORT,()=>{
    console.log(`User service is successfully running on PORT ${PORT}`)
})
}


startServer();