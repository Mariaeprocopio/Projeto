import express from "express";
import sql from "./database.js";
const routes = express.Router();

routes.get("/OrdemServico", async (req, res) => {
  try {
    const rows = await sql`
      SELECT * FROM OrdemServico
    `;

    return res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao buscar ordens de serviço" });
  }
});

routes.get("/OrdemServico/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const resposta = await sql`
      SELECT * FROM OrdemServico
      WHERE id_ordem = ${id}
    `;

    return res.status(200).json(resposta[0]);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao buscar ordem de serviço" });
  }
});

routes.post("/OrdemServico", async (req, res) => {
  try {
    const { data_abertura, descricao_problema, status, id_maquina } = req.body;

    await sql`
      INSERT INTO OrdemServico (
        data_abertura,
        descricao_problema,
        status,
        id_maquina
      )
      VALUES (
        ${data_abertura},
        ${descricao_problema},
        ${status},
        ${id_maquina}
      )
    `;

    return res.status(201).json({ message: "Ordem de serviço cadastrada" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Erro interno ao cadastrar ordem de serviço",
    });
  }
});

routes.delete("/OrdemServico/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await sql`
      DELETE FROM OrdemServico
      WHERE id_ordem = ${id}
    `;

    return res.status(200).json({ message: "Ordem de serviço deletada" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao deletar ordem de serviço" });
  }
});

routes.put("/OrdemServico/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { data_abertura, descricao_problema, status, id_maquina } = req.body;

    await sql`
      UPDATE OrdemServico
      SET
        data_abertura = ${data_abertura},
        descricao_problema = ${descricao_problema},
        status = ${status},
        id_maquina = ${id_maquina}
      WHERE id_ordem = ${id}
    `;

    return res
      .status(200)
      .json({ message: "Ordem de serviço atualizada com sucesso" });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ error: "Erro ao atualizar ordem de serviço" });
  }
});

export default routes;
