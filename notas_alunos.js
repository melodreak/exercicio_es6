const alunos = [
    {nome: 'José', nota: 7.5},
    {nome: 'Carlos', nota: 5.8},
    {nome: 'Bruna', nota: 6.0},
    {nome: 'Diego', nota: 4.9},
    {nome: 'Eduarda', nota: 9.2}
];

const aprovados = (lista) => {
    return lista.filter(aluno => aluno.nota >= 6);
};

const alunosAprovados = aprovados(alunos);
console.log('Alunos aprovados:', alunosAprovados);