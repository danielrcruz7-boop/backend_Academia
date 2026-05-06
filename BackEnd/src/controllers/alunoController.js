import conexao from "../config/db.js";
import bcrypt from "bcryptjs";
import { Model } from "../models/alunoModel.js"


export const listarAlunos = async (req, res) => {
  try {
    const alunos = await buscarAlunos();

    return res.status(200).json(alunos);
  } catch (error) {
    console.error("Erro ao listar alunos", error);

    return res.status(500).json({
      mensagem: "Erro ao listar alunos",
      erro: error.message,
    });
  }
};

export const criar = async (req, res) => {
  const { nome, cpf, telefone, email, data_nascimento, plano_id, status} = req.body;
  try {
    const result = await criarAlunos(nome, cpf, telefone, email, data_nascimento, plano_id, status);

    return res.status(201).json({
      mensagem: "Alunos criado com sucesso",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Erro ao criar alunos:", error);

    return res.status(500).json({
      mensagem: "Erro ao criar alunos",
      erro: error.message,
    });
  }
};

export const atualizarAlunosPorId = async (req, res) => {
  const { id } = req.params;
  const {nome, cpf, telefone, email, data_nascimento, plano_id, status} = req.body;
  try {
    await atualizarAlunos(nome, cpf, telefone, email, data_nascimento, plano_id, status);
    return res.status(200).json({
      mensagem: "Alunos atualizado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao atualizar alunos", error);

    return res.status(500).json({
      mensagem: "Erro ao atualizar alunos",
      erro: error.message,
    });
  }
};

export const deletarAlunosPorId = async (req, res) => {
  const { id } = req.params;
  try {
    await deletaralunos(id);
    return res.status(200).json({
      mensagem: "alunos deletado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao deletar alunos", error);

    return res.status(500).json({
      mensagem: "Erro ao deletar alunos",
      erro: error.message,
    });
  }
};
