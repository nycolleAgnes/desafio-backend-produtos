import { Request, Response } from "express";
import { ProdutoService } from "../services/produto.service";

const service = new ProdutoService();

export class ProdutoController {
  async listar(req: Request, res: Response) {
    const produtos = await service.listarTodos();
    res.json(produtos);
  }

  async buscarPorId(req: Request, res: Response) {
    const id = Number(req.params.id);
    const produto = await service.buscarPorId(id);
    if (!produto) {
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }
    res.json(produto);
  }

  async criar(req: Request, res: Response) {
  const { nome, preco, categoria } = req.body;
  const novoProduto = await service.criar({
    nome,
    preco: Number(preco),
    categoria,
  });

  res.status(201).json({
    mensagem: "Produto criado com sucesso",
    data: novoProduto,
  });
}


  async atualizar(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { nome, preco, categoria } = req.body;
    const produtoAtualizado = await service.atualizar(id, {
      nome,
      preco: Number(preco),
      categoria,
    });
    res.json(produtoAtualizado);
  } catch (error: any) {
    if (error.code === "P2025") { // Erro Prisma: registro não encontrado
      return res.status(404).json({ mensagem: "Produto não encontrado" });
    }
    res.status(500).json({ mensagem: "Erro ao atualizar produto", erro: error.message });
  }
}


  async deletar(req: Request, res: Response) {
  const id = Number(req.params.id);
  const produto = await service.deletar(id);
  if (!produto) return res.status(404).json({ mensagem: "Produto não encontrado" });
  res.status(204).send();
}

}
