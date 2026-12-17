import cors, {type CorsOptions} from "cors";

const allowedOrigins=new Set((process.env.FRONTEND_URL || "http://localhost:5173").split(',').map(origin => origin.trim()).filter(Boolean));

const corsOptions: CorsOptions = {
    origin:(origin,callback)=>{
        if (!origin || allowedOrigins.has(origin)){
            return callback(null,true);
        }
        return callback(null,false);
    },
    // credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS","PATCH"],
    allowedHeaders: ["Content-Type", "Authorization","X-Requested-With"],
}

export default cors(corsOptions);