import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// Configuração do seu Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA9VXuBsy8KsZVEsx0ezC_Ls12993uZ0nY",
  authDomain: "emebolf-61b58.firebaseapp.com",
  projectId: "emebolf-61b58",
  storageBucket: "emebolf-61b58.firebasestorage.app",
  messagingSenderId: "560433390715",
  appId: "1:560433390715:web:bf37263748b71a0995aede",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const btnSalvar = document.getElementById("btnSalvar");

// --- FUNÇÃO PARA SALVAR ---
btnSalvar.onclick = async () => {
  const dia = document.getElementById("diaSemana").value;
  const aula = document.getElementById("aulaNumero").value;
  const materia = document.getElementById("materiaInput").value;

  if (!materia) return alert("Digite a matéria!");

  try {
    await addDoc(collection(db, "horarios"), {
      dia: dia,
      aula: aula,
      materia: materia,
      timestamp: new Date(),
    });
    document.getElementById("materiaInput").value = "";
    renderizarTabela();
  } catch (e) {
    console.error("Erro ao salvar: ", e);
  }
};

// --- FUNÇÃO PARA RENDERIZAR A TABELA ---
async function renderizarTabela() {
  const corpo = document.getElementById("corpoTabela");
  corpo.innerHTML = "Carregando...";

  const dias = ["segunda", "terca", "quarta", "quinta", "sexta"];
  const aulas = ["1", "2", "3", "4", "5"];

  try {
    const q = query(collection(db, "horarios"), orderBy("timestamp", "desc"));
    const snapshot = await getDocs(q);
    const dados = [];
    snapshot.forEach((doc) => dados.push(doc.data()));

    corpo.innerHTML = "";

    // Para cada horário (linha), criamos uma TR
    aulas.forEach((numAula) => {
      const tr = document.createElement("tr");

      // Primeira coluna: Indica qual é a aula
      const tdLabel = document.createElement("td");
      tdLabel.className = "aula-label";
      tdLabel.innerText = `${numAula}ª Aula`;
      tr.appendChild(tdLabel);

      // Para cada dia (coluna), procuramos a matéria correspondente
      dias.forEach((diaNome) => {
        const td = document.createElement("td");
        // Busca no array de dados se existe algo para este dia e esta aula
        const encontrado = dados.find(
          (d) => d.dia === diaNome && d.aula === numAula
        );
        td.innerText = encontrado ? encontrado.materia : "-";
        tr.appendChild(td);
      });

      corpo.appendChild(tr);
    });
  } catch (e) {
    console.error("Erro ao ler:", e);
  }
}

// Inicia a tabela ao carregar
renderizarTabela();
