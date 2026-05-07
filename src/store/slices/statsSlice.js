// store/slices/statsSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Selector customizado para estatísticas
export const selectEstatisticas = (state) => {
    const tarefas = state.tasks.lista;
    const total = tarefas.length;
    const concluidas = tarefas.filter((t) => t.concluida).length;
    const porCategoria = {};

    // Conta tarefas por categoria
    tarefas.forEach(tarefa => {
        if (!porCategoria[tarefa.categoria]) {
            porCategoria[tarefa.categoria] = {
                total: 0,
                concluidas: 0
            };
        }
        porCategoria[tarefa.categoria].total++;
        if (tarefa.concluida) {
            porCategoria[tarefa.categoria].concluidas++;
        }
    });

    return {
        total,
        concluidas,
        percentual: total > 0 ? Math.round((concluidas / total) * 100) : 0,
        porCategoria
    };
};