import { Cliente } from "../model/cliente.model.js";

class ClienteController {
    static async criar(req, res) {
        try {
            const cliente = await Cliente.create(req.body);
            return res.status(201).json(cliente);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }

    static async listar(req, res) {
        try {
            const clientes = await Cliente.findAll();
            return res.status(200).json(clientes);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    static async buscarPorId(req, res) {
        try {
            const { id } = req.params;
            const cliente = await Cliente.findByPk(id);
            if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
            return res.status(200).json(cliente);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    static async atualizar(req, res) {
        try {
            const { id } = req.params;
            const cliente = await Cliente.findByPk(id);
            if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });

            await cliente.update(req.body);
            return res.status(200).json(cliente);
        } catch (error) {
            return res.status(400).json({ error: error.message });
        }
    }

    static async remover(req, res) {
        try {
            const { id } = req.params;
            const cliente = await Cliente.findByPk(id);
            if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });

            await cliente.destroy();
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}

export { ClienteController };