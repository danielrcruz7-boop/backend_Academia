import conexao from "../config/db.js";
import bcrypt from "bcryptjs";
import { Model } from "../models/treinoModel.js"

export const listarTreino = async (req, res) => {
  try {
    const treinos = await buscarTreino();

    return res.status(200).json(treinos);
  } catch (error) {
    console.error("Erro ao listar treino:", error);

    return res.status(500).json({
      mensagem: "Erro ao listar treino",
      erro: error.message,
    });
  }
};

export const criar = async (req, res) => {
  const { aluno_id, instrutor_id, nome_treino, descricao, data_inicio, data_fim} = req.body;
  try {
    const result = await criarUsuario(aluno_id, instrutor_id, nome_treino, descricao, data_inicio, data_fim);

    return res.status(201).json({
      mensagem: "Treino criado com sucesso",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Erro ao criar treino:", error);

    return res.status(500).json({
      mensagem: "Erro ao criar treino",
      erro: error.message,
    });
  }
};

export const atualizarTreinoPorId = async (req, res) => {
  const { id } = req.params;
  const { aluno_id, instrutor_id, nome_treino, descricao, data_inicio, data_fim } = req.body;
  try {
    await atualizarTreino(id, aluno_id, instrutor_id, nome_treino, descricao, data_inicio, data_fim);
    return res.status(200).json({
      mensagem: "Treino atualizado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao atualizar treino", error);

    return res.status(500).json({
      mensagem: "Erro ao atualizar treino",
      erro: error.message,
    });
  }
};

export const deletarTreinoPorId = async (req, res) => {
  const { id } = req.params;
  try {
    await deletarTreino(id);
    return res.status(200).json({
      mensagem: "Treino deletado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao deletar treino", error);

    return res.status(500).json({
      mensagem: "Erro ao deletar treino",
      erro: error.message,
    });
  }
};
