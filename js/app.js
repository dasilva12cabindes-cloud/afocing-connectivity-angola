let usuarios = JSON.parse(localStorage.getItem('afocing_users') || 'null');
if(!usuarios){
  usuarios = { "admin@afocing.ao": {senha:"admin123", tipo:"dono"} };
  localStorage.setItem('afocing_users', JSON.stringify(usuarios));
}
function salvar(){ localStorage.setItem('afocing_users', JSON.stringify(usuarios)); }

function fazerLogin(){
  let email = document.getElementById('email').value.trim().toLowerCase();
  let senha = document.getElementById('senha').value;
  if(usuarios[email] && usuarios[email].senha === senha){
    document.getElementById('telaLogin').classList.add('hidden');
    if(usuarios[email].tipo === 'dono'){
      document.getElementById('telaDono').classList.remove('hidden');
      document.getElementById('boasDono').innerText = "Logado como: " + email;
      mostrarFuncionarios();
    } else {
      document.getElementById('telaFunc').classList.remove('hidden');
      document.getElementById('boasFunc').innerText = "Logado como: " + email;
    }
  } else { alert("Email ou senha errada!"); }
}
function criarFuncionario(){
  let email = document.getElementById('novoEmailFunc').value.trim().toLowerCase();
  if(!email){ alert("Escreve o email do funcionário"); return; }
  if(usuarios[email]){ alert("Este email já existe!"); return; }
  let senha = "AFC" + Math.floor(1000 + Math.random()*9000);
  usuarios[email] = {senha: senha, tipo:"func"};
  salvar();
  document.getElementById('resultadoSenha').classList.remove('hidden');
  document.getElementById('resultadoSenha').innerHTML = "Funcionário criado!<br>Email: "+email+"<br>Senha gerada: <b>"+senha+"</b><br><br>Copia e envia para ele.";
  document.getElementById('novoEmailFunc').value = "";
  mostrarFuncionarios();
}
function mostrarFuncionarios(){
  let html = "<h3 style='text-align:left'>Funcionários:</h3>";
  for(let e in usuarios){
    if(usuarios[e].tipo==='func'){
      html += `<div class="box"><b>${e}</b><br>Senha: ${usuarios[e].senha} <button style="padding:5px;font-size:12px;margin-top:5px" onclick="apagarFunc('${e}')">Apagar</button></div>`;
    }
  }
  document.getElementById('listaFunc').innerHTML = html;
}
function apagarFunc(email){ if(confirm("Apagar "+email+"?")){ delete usuarios[email]; salvar(); mostrarFuncionarios(); } }
function trocarSenhaDono(){
  let nova = document.getElementById('novaSenhaDono').value;
  if(!nova){ alert("Escreve a nova senha"); return; }
  let emailAtual = document.getElementById('email').value.trim().toLowerCase();
  usuarios[emailAtual].senha = nova; salvar();
  alert("Senha do dono trocada para: " + nova);
}
function sair(){ location.reload(); }
