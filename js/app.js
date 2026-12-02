<!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AFOCING - Configurações</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet">
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
<style>
*{margin:0;padding:0;box-sizing:border-box;font-family:'Poppins',Arial,sans-serif}
body{background:#eef2ff;display:flex;min-height:100vh}
.sidebar{width:230px;background:#1a237e;color:white;padding:18px 0}
.sidebar .logo{text-align:center;padding:0 15px 15px}
.sidebar .logo img{width:80px;height:80px;border-radius:50%;background:#e8ddc8}
.sidebar .logo h2{font-size:18px}
.sidebar .logo p{font-size:10px;color:#ffb300;font-weight:700}
.menu a{display:block;color:white;text-decoration:none;padding:12px 20px;font-size:14px;font-weight:600}
.menu a.ativo,.menu a:hover{background:#ff6d00}
.main{flex:1;padding:18px}
.top{background:white;border-radius:14px;padding:16px;display:flex;justify-content:space-between;align-items:center}
.top h1{color:#1a237e;font-size:19px}
.card{background:white;border-radius:14px;padding:22px;margin-top:14px}
label{font-size:13px;font-weight:700;color:#1a237e;display:block;margin-top:12px;margin-bottom:4px}
input{width:100%;padding:13px;border:1px solid #ddd;border-radius:10px;font-size:14px;outline:none}
.btn{width:100%;background:#1a237e;color:white;border:0;padding:13px;border-radius:10px;font-weight:800;cursor:pointer;margin-top:12px}
.btn-laranja{background:#ff6d00}
.btn-vermelho{background:#dc2626;color:white;border:0;padding:8px 14px;border-radius:8px;font-weight:800;cursor:pointer}
.box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.msg{padding:12px;border-radius:10px;font-size:13px;font-weight:700;margin-top:12px;display:none;text-align:center}
.msg.sucesso{background:#dcfce7;color:#166534;display:block}
.msg.erro{background:#fee2e2;color:#991b1b;display:block}
.hidden{display:none}
@media(max-width:700px){.sidebar{width:70px}.sidebar .logo h2,.sidebar .logo p,.menu a span{display:none}}
</style>
</head>
<body>
<script>if(localStorage.getItem('afocing_logado')!=='sim'){window.location.href='login-admin.html';}</script>
<div class="sidebar">
<div class="logo"><img src="logo-afoncing.png"><h2>AFOCING</h2><p>CONNECTIVITY ANGOLA</p></div>
<div class="menu">
<a href="dashboard.html">📊 <span>Dashboard</span></a>
<a href="clientes.html">👥 <span>Clientes</span></a>
<a href="contratos.html">📄 <span>Contratos</span></a>
<a href="planos.html">📦 <span>Planos</span></a>
<a href="novo-cliente.html">➕ <span>Novo Cliente</span></a>
<a href="criar-contrato.html">📝 <span>Criar Contratos</span></a>
<a href="funcionarios.html">👤 <span>Funcionários</span></a>
<a href="config.html" class="ativo">⚙️ <span>Configurações</span></a>
<a href="#" onclick="sair()">🚪 <span>Sair</span></a>
</div>
</div>
<div class="main">
<div class="top"><div><h1>⚙️ Configurações - AFOCING</h1><p>Logado: <span id="emailTop"></span></p></div></div>

<div class="card">
<h3>🔐 Trocar Minha Senha (Dono)</h3>
<label>Nova Senha</label><input id="novaSenhaDono" type="password" placeholder="Nova senha">
<div id="msgSenha" class="msg"></div>
<button class="btn btn-laranja" onclick="trocarSenhaDono()">TROCAR MINHA SENHA</button>
<p style="font-size:12px;color:#666;margin-top:8px">A senha fica guardada no Firebase, não no telemóvel. Depois usa a nova senha no login.</p>
</div>

<div class="card">
<h3>👷 Funcionários Cadastrados</h3>
<p style="font-size:12px;color:#666">Estes são os funcionários da tabela. Para ele fazer login, cria também o email dele em: Firebase &gt; Authentication &gt; Users.</p>
<label>Nome do Funcionário</label><input id="novoNomeFunc" placeholder="Ex: Pedro Manuel">
<label>Email do Funcionário</label><input id="novoEmailFunc" type="email" placeholder="Ex: pedro@gmail.com">
<label>Telefone</label><input id="novoTelFunc" placeholder="Ex: 923 000 000">
<div id="msgFunc" class="msg"></div>
<button class="btn" onclick="criarFuncionario()">➕ ADICIONAR FUNCIONÁRIO</button>
<div id="listaFunc" style="margin-top:14px"><p>A carregar...</p></div>
</div>
</div>

<script>
// ==== FIREBASE AFOCING2 ====
const firebaseConfig = {
  apiKey: "AIzaSyB5y95KKZuDuBnpd6TN-_W4xmgX7d5AJe4",
  authDomain: "afocing2.firebaseapp.com",
  projectId: "afocing2",
  storageBucket: "afocing2.firebasestorage.app",
  messagingSenderId: "264229206415",
  appId: "1:264229206415:web:b6265d273f9f98c6da33fa",
  measurementId: "G-4S8V176MJ1"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
// ======================================================
let email = localStorage.getItem('afocing_user') || '';
document.getElementById('emailTop').innerText = email;
function sair(){ localStorage.removeItem('afocing_logado'); localStorage.removeItem('afocing_token'); window.location.href='login-admin.html'; }

async function trocarSenhaDono(){
  let nova = document.getElementById('novaSenhaDono').value.trim();
  let msg = document.getElementById('msgSenha');
  if(!nova || nova.length < 6){ msg.className='msg erro'; msg.innerText='⚠️ Senha tem que ter no mínimo 6 letras!'; return; }
  try{
    let user = auth.currentUser;
    if(!user){ msg.className='msg erro'; msg.innerText='❌ Faz login de novo e tenta.'; return; }
    await user.updatePassword(nova);
    msg.className='msg sucesso'; msg.innerText='✅ Senha trocada! Usa a nova senha no próximo login.';
    document.getElementById('novaSenhaDono').value='';
  }catch(error){ msg.className='msg erro'; msg.innerText='❌ Erro: '+error.message+' - Faz login de novo e tenta.'; }
}

async function criarFuncionario(){
  let nome = document.getElementById('novoNomeFunc').value.trim();
  let emailF = document.getElementById('novoEmailFunc').value.trim().toLowerCase();
  let tel = document.getElementById('novoTelFunc').value.trim();
  let msg = document.getElementById('msgFunc');
  if(!nome || !emailF){ msg.className='msg erro'; msg.innerText='⚠️ Preenche nome e email!'; return; }
  try{
    await db.collection('funcionarios').add({nome:nome, email:emailF, tel:tel, cargo:'Funcionário', criado: Date.now()});
    msg.className='msg sucesso'; msg.innerText='✅ Funcionário adicionado! Agora cria o login dele no Firebase > Authentication > Users com este email e uma senha.';
    document.getElementById('novoNomeFunc').value=''; document.getElementById('novoEmailFunc').value=''; document.getElementById('novoTelFunc').value='';
    mostrarFuncionarios();
  }catch(error){ msg.className='msg erro'; msg.innerText='❌ Erro: '+error.message; }
}

async function mostrarFuncionarios(){
  try{
    let snap = await db.collection('funcionarios').orderBy('criado','desc').get();
    if(snap.empty){ document.getElementById('listaFunc').innerHTML='<p>Nenhum funcionário ainda.</p>'; return; }
    let html = '';
    snap.forEach(doc=>{
      let x = doc.data();
      html += '<div class="box"><span><b>'+x.nome+'</b><br><small>'+(x.email||x.tel||'-')+'</small></span><button class="btn-vermelho" onclick="apagarFunc(\''+doc.id+'\')">Apagar</button></div>';
    });
    document.getElementById('listaFunc').innerHTML = html;
  }catch(error){ document.getElementById('listaFunc').innerHTML='<p style="color:red;font-size:13px">Erro: '+error.message+'</p>'; }
}

async function apagarFunc(id){ if(!confirm('Apagar este funcionário?')) return; await db.collection('funcionarios').doc(id).delete(); mostrarFuncionarios(); }

mostrarFuncionarios();
</script>
</body>
</html>