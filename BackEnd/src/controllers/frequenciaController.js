import conexao from "../config/db.js";
import bcrypt from "bcryptjs";
import { Model } from "../models/frequenciaModel.js"


export const listarFrequencia = async (req, res) => {
  try {
    const frequencia = await buscarFrequencia();

    return res.status(200).json(frequencia);
  } catch (error) {
    console.error("Erro ao listar frequencias", error);

    return res.status(500).json({
      mensagem: "Erro ao listar frequencia",
      erro: error.message,
    });
  }
};

export const criar = async (req, res) => {
  const { aluno_id, data_frequencia, presente, observacao } = req.body;
  try {
    const result = await criarfrequencia(aluno_id, data_frequencia, presente, observacao);

    return res.status(201).json({
      mensagem: "Frequencia criado com sucesso",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Erro ao criar frequencia:", error);

    return res.status(500).json({
      mensagem: "Erro ao criar frequencia",
      erro: error.message,
    });
  }
};

export const atualizarFrequenciaPorId = async (req, res) => {
  const { id } = req.params;
  const {  aluno_id, data_frequencia, presente, observacao } = req.body;
  try {
    await atualizarFrequencia( aluno_id, data_frequencia, presente, observacao);
    return res.status(200).json({
      mensagem: "Frequencia atualizado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao atualizar frequencia", error);

    return res.status(500).json({
      mensagem: "Erro ao atualizar frequencia",
      erro: error.message,
    });
  }
};

export const deletarFrequenciaPorId = async (req, res) => {
  const { id } = req.params;
  try {
    await deletarFrequencia(id);
    return res.status(200).json({
      mensagem: "Frequencia deletado com sucesso",
    });
  } catch (error) {
    console.error("Erro ao deletar frequencia", error);

    return res.status(500).json({
      mensagem: "Erro ao deletar frequencia",
      erro: error.message,
    });
  }
};
