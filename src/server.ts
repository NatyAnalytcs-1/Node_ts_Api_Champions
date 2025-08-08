import express, { json } from "express";
import createApp from "./app";

const app = createApp();
const port = process.env.PORT;
app.use(json())

app.listen(port, ()=>{
    console.log(`🔥 Server running at port http://localhost:${port}`)
});


//npm run start:dev