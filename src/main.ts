
const appConfig ={
    version: '1.0.0',
    env: 'development'
};

console.log('iniciando APP Angular -Baseline v1.0');
console.log('Modo: ${appConfig.env}');

function bootstrap(){
    document.body.innerHTML='<h1>HOLA MUNDO</h1>'
}
bootstrap();