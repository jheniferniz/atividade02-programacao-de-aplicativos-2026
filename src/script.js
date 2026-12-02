let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];

let id = 3;


function cadastrar() {
var nome = document.getElementById("nome").value;
var categoria = document.getElementById("categoria").value;
var vagas = document.getElementById("vagas").value;
var data = document.getElementById("data").value;
var turno = document.getElementById("turno").value;
var cargaHoraria = document.getElementById("carga horaria").value;
var descricao = document.getElementById("descricao").value;

 if (!nome || !vagas || !categoria || !data || !turno || !cargaHoraria || !descricao ) {
        alert(" preenchimento obrigatorio")
        return;

}

var novoObjeto = {
  nome : nome,
  categoria : categoria,
  vagas : vagas,
  data : data,
  turno : turno,
  cargaHoraria : cargaHoraria,
  descricao : descricao
}

objetos.push(novoObjeto);

mostrarObjetos();

//limpar inputs 
document.getElementById("nome").value = "";
document.getElementById("categoria").value = "";
document.getElementById("vagas").value = "";
document.getElementById("data").value = "";
document.getElementById("turno").value = "";
document.getElementById("carga horaria ").value = "";
document.getElementById("descricao").value = "";


}

function atualizar () {
      var i = objetos.findIndex(item => item.nome === nome);

    document.getElementById("nome").value = objetos[i].nome
    document.getElementById("categoria").value = objetos[i].categoria
    document.getElementById("descricao").value = objetos[i].descricao
    document.getElementById("vagas").value = objetos[i].vagas
    document.getElementById("data").value = objetos[i].data;
    document.getElementById("carga horaria").value = objetos[i].cargaHoraria
    document.getElementById("turno").value = objetos[i].turno;
  
    document.getElementById("btn-cadastrar").innerText = "Salvar";

}
















function deletar(nome) {
    var querDeletar = confirm("DESEJA MESMO APAGAR O OBJETO " + nome);
    if (querDeletar === false) {
        return;
    }
  }