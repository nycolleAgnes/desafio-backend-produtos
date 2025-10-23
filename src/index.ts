import express from "express";
import produtoRoutes from "./routes/produto.routes";
import swaggerUi from "swagger-ui-express";
import swaggerJsDoc from "swagger-jsdoc";


const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <h1> API de Produtos</h1>
    <p>Bem-vinda, Nycolle! Sua API está rodando perfeitamente </p>
    <p>Use <a href="/api/produtos">/api/produtos</a> para ver os produtos.</p>
  `);
});

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Produtos",
      version: "1.0.0",
      description: "API REST CRUD de produtos — Documentação gerada por Swagger",
    },
    servers: [
      { url: "http://localhost:3000", description: "Servidor local" }
    ],
    components: {
      schemas: {
        Produto: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nome: { type: "string", example: "Mouse Gamer" },
            preco: { type: "number", format: "float", example: 199.99 },
            categoria: { type: "string", example: "Periféricos" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" }
          },
          required: ["nome", "preco", "categoria"]
        }
      }
    }
  },
  apis: ["./src/routes/*.ts"] 
};

const swaggerSpec = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// rotas
app.use("/api/produtos", produtoRoutes);

app.listen(3000, () => {
  console.log("✅ Servidor rodando em http://localhost:3000");
});
