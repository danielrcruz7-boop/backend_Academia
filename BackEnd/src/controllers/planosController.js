import conexao from "../config/db.js";
import bcrypt from "bcryptjs";
import { Model } from "../models/planosModel.js"


export const listarPlano = async (req, res) => {
  try {
    const planos = await buscarPlano();

    return res.status(200).json(planos);
  } catch (error) {
    console.error("Erro ao listar plano", error);

    return res.status(500).json({
      mensagem: "Erro ao listar plano",
      erro: error.message,
    });
  }
};

export const criar = async (req, res) => {
  const { nome, descricao, valor, duracao_meses_ativo} = req.body;
  try {
    const result = await criarPlano(nome, descricao, valor, duracao_meses_ativo);

    return res.status(201).json({
      mensagem: "Plano criado com sucesso",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Erro ao criar plano:", error);

    return res.status(500).json({
      mensagem: "Erro ao criar plano",
      erro: error.message,
    });
  }
};

export const atualizarPlanoPorId = async (req, res) => {
  const { id } = req.params;
  const { nome, descricao, valor, duracao_meses_ativo } = req.body;
  try {
    await atualizarPlano(id, nome, descricao, valor, duracao_meses_ativo);
    return res.status(200).json({
      mensagem: "Plano atualizado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao atualizar plano", error);

    return res.status(500).json({
      mensagem: "Erro ao atualizar plano",
      erro: error.message,
    });
  }
};

export const deletarPlanoPorId = async (req, res) => {
  const { id } = req.params;
  try {
    await deletarPlano(id);
    return res.status(200).json({
      mensagem: "Plano deletado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao deletar plano", error);

    return res.status(500).json({
      mensagem: "Erro ao deletar plano",
      erro: error.message,
    });
  }
};
