// 1. Importações usando CDN (mais fácil para JS puro sem instaladores)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// 2. Sua configuração (que você acabou de pegar)
const firebaseConfig = {
  apiKey: "AIzaSyA9VXuBsy8KsZVEsx0ezC_Ls12993uZ0nY",
  authDomain: "emebolf-61b58.firebaseapp.com",
  projectId: "emebolf-61b58",
  storageBucket: "emebolf-61b58.firebasestorage.app",
  messagingSenderId: "560433390715",
  appId: "1:560433390715:web:bf37263748b71a0995aede",
  measurementId: "G-DRHYXBQQTZ",
};

// 3. Inicializando o Firebase e o Banco de Dados
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// --- Lógica do Aplicativo ---

// Função para salvar no Firebase
window.salvarHorario = async function () {
  const dia = document.getElementById("diaSemana").value;
  const materia = document.getElementById("materia").value;

  if (!materia) {
    alert("Por favor, digite o nome da matéria!");
    return;
  }

  try {
    // "horarios" é o nome da pasta (coleção) que será criada no banco
    await addDoc(collection(db, "horarios"), {
      dia: dia,
      materia: materia,
      criadoEm: new Date(),
    });

    document.getElementById("materia").value = ""; // Limpa o campo
    alert("Matéria salva!");
    renderizarTabela();
  } catch (error) {
    console.error("Erro ao salvar:", error);
    alert("Erro ao salvar. Verifique se o Firestore está em 'Modo de Teste'.");
  }
};

// Função para ler os dados e mostrar na tabela
async function renderizarTabela() {
  const corpoTabela = document.getElementById("corpoTabela");
  corpoTabela.innerHTML = "<tr><td colspan='5'>Carregando...</td></tr>";

  try {
    const q = query(collection(db, "horarios"), orderBy("criadoEm", "asc"));
    const querySnapshot = await getDocs(q);

    corpoTabela.innerHTML = ""; // Limpa o carregando

    querySnapshot.forEach((doc) => {
      const dado = doc.data();
      const linha = document.createElement("tr");

      // Criando as colunas (Segunda a Sexta)
      const dias = ["segunda", "terca", "quarta", "quinta", "sexta"];
      dias.forEach((diaDaSemana) => {
        const td = document.createElement("td");
        td.innerText = dado.dia === diaDaSemana ? dado.materia : "-";
        linha.appendChild(td);
      });

      corpoTabela.appendChild(linha);
    });
  } catch (error) {
    console.error("Erro ao ler dados:", error);
  }
}

// Rodar ao abrir a página
renderizarTabela();
