
let tamanho=16;
function toggleDarkMode(){document.body.classList.toggle('dark');}
function aumentarFonte(){tamanho+=2;document.body.style.fontSize=tamanho+'px';}
function diminuirFonte(){tamanho-=2;document.body.style.fontSize=tamanho+'px';}
function validarFormulario(){
const n=document.getElementById('nome').value;
const e=document.getElementById('email').value;
if(!n||!e){alert('Preencha os campos obrigatórios');return false;}
alert('Mensagem enviada!'); return true;
}
