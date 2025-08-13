import app from "./server";
import {envs} from "./config/envs";

app.listen(envs.PORT, () => {
    console.log(`REST API escuchando en el puerto ${envs.PORT}`);
});