package com.gabrielodisi.contadorvoltas.dto;

import com.gabrielodisi.contadorvoltas.model.treinos.EstadoTreino;

import java.time.LocalDateTime;

public record IntervaladoResponse(
    Long id,
    String nome,
    EstadoTreino estado,
    int voltasConcluidas,
    int distanciaCorridaMetros,
    long tempoTotalMS,
    LocalDateTime dataHora,
    int numeroTiros,
    int numeroVoltas,
    long tempoDescanso
) implements TreinoResponse {}
