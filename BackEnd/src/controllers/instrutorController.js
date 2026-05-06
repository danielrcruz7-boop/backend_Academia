import conexao from "../config/db.js";
import bcrypt from "bcryptjs";
import { Model } from "../models/instrutorModel.js"


export const listarInstrutor = async (req, res) => {
  try {
    const instrutores = await buscarInstrutor();

    return res.status(200).json(instrutores);
  } catch (error) {
    console.error("Erro ao listar instrutores", error);

    return res.status(500).json({
      mensagem: "Erro ao listar instrutor",
      erro: error.message,
    });
  }
};

export const criar = async (req, res) => {
  const { nome, especialista, telefone, email} = req.body;
  try {
    const result = await criarInstrutor(nome, especialista, telefone, email);

    return res.status(201).json({
      mensagem: "Instrutor criado com sucesso",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Erro ao criar instrutor:", error);

    return res.status(500).json({
      mensagem: "Erro ao criar instrutor",
      erro: error.message,
    });
  }
};

export const atualizarInstrutorPorId = async (req, res) => {
  const { id } = req.params;
  const { nome, especialista, telefone, email } = req.body;
  try {
    await atualizarInstrutor(nome, especialista, telefone, email);
    return res.status(200).json({
      mensagem: "Instrutor atualizado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao atualizar instrutor", error);

    return res.status(500).json({
      mensagem: "Erro ao atualizar instrutor",
      erro: error.message,
    });
  }
};

export const deletarInstrutorPorId = async (req, res) => {
  const { id } = req.params;
  try {
    await deletarInstrutor(id);
    return res.status(200).json({
      mensagem: "Instrutor deletado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao deletar instrutor", error);

    return res.status(500).json({
      mensagem: "Erro ao deletar instrutor",
      erro: error.message,
    });
  }
};
