import prisma from "../config/database";
import { ProdutoDTO } from "../dtos/produto.dto"; // ✅ importando o tipo

export class ProdutoService {
  async listarTodos(): Promise<ProdutoDTO[]> {
    return await prisma.produto.findMany();
  }

  async buscarPorId(id: number): Promise<ProdutoDTO | null> {
    return await prisma.produto.findUnique({ where: { id } });
  }

  async criar(dados: Omit<ProdutoDTO, "id" | "createdAt" | "updatedAt">): Promise<ProdutoDTO> {
    return await prisma.produto.create({ data: dados });
  }

  async atualizar(
    id: number,
    dados: Partial<Omit<ProdutoDTO, "id" | "createdAt" | "updatedAt">>
  ): Promise<ProdutoDTO | null> {
    try {
      return await prisma.produto.update({ where: { id }, data: dados });
    } catch (error: any) {
      if (error.code === "P2025") return null;
      throw error;
    }
  }

  async deletar(id: number): Promise<ProdutoDTO | null> {
    try {
      return await prisma.produto.delete({ where: { id } });
    } catch (error: any) {
      if (error.code === "P2025") return null;
      throw error;
    }
  }
}

