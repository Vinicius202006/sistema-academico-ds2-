// Importa a aplicação Express configurada no app.js

import app from "./app.js";

// Utiliza a porta definida pelo ambiente
// ou(||) a porta 3000 durante o desenvolvimento.

const PORTA = Number(process.env.PORT) || 3000;

// Define o endereço em que o servidor aceitará conexões externas.
 
// 0.0.0.0 permite que o servidor seja acessível pelo ambiente de hospedagem
// Essa configuração também será útil durante o deploy no render
const HOST ="0.0.0.0";


// Listen() incia a aplicação Express

app.listen(PORTA, HOST, () =>{
    // Esta mensagem será exibida
    //  quando o servidor for iniciado corretamente.
    console.log(
        `Servidor disponível em ` + `http://localhost:${PORTA}`
    );
});

