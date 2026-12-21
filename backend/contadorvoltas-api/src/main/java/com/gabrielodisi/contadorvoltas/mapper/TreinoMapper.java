package com.gabrielodisi.contadorvoltas.mapper;

import com.gabrielodisi.contadorvoltas.dto.CorridaResponse;
import com.gabrielodisi.contadorvoltas.dto.IntervaladoResponse;
import com.gabrielodisi.contadorvoltas.dto.LivreResponse;
import com.gabrielodisi.contadorvoltas.dto.TreinoResponse;
import com.gabrielodisi.contadorvoltas.model.treinos.Treino;
import com.gabrielodisi.contadorvoltas.model.treinos.TreinoCorrida;
import com.gabrielodisi.contadorvoltas.model.treinos.TreinoIntervalado;
import com.gabrielodisi.contadorvoltas.model.treinos.TreinoLivre;

public class TreinoMapper {

    public static TreinoResponse toResponse(Treino treino) {
        return switch (treino) {
            case TreinoLivre livre -> new LivreResponse(
                    livre.getId(),
                    livre.getNome(),
                    livre.getEstado(),
                    livre.getNumeroVoltasConcluidas(),
                    livre.getDistanciaCorridaMetros(),
                    livre.getTempoTotalMS(),
                    livre.getDataHora()
            );
            case TreinoCorrida corrida -> new CorridaResponse(
                    corrida.getId(),
                    corrida.getNome(),
                    corrida.getEstado(),
                    corrida.getNumeroVoltasConcluidas(),
                    corrida.getDistanciaCorridaMetros(),
                    corrida.getTempoTotalMS(),
                    corrida.getDataHora(),
                    corrida.getNumeroVoltas()
            );
            case TreinoIntervalado intervalado -> new IntervaladoResponse(
                    intervalado.getId(),
                    intervalado.getNome(),
                    intervalado.getEstado(),
                    intervalado.getNumeroVoltasConcluidas(),
                    intervalado.getDistanciaCorridaMetros(),
                    intervalado.getTempoTotalMS(),
                    intervalado.getDataHora(),
                    intervalado.getNumeroTiros(),
                    intervalado.getNumeroVoltas(),
                    intervalado.getTempoDescanso()
            );
            default -> throw new IllegalArgumentException("Tipo de treino não suportado: ");
        };
    }
}
