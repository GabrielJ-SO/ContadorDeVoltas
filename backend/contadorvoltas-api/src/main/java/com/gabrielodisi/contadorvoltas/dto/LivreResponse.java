package com.gabrielodisi.contadorvoltas.dto;

import com.gabrielodisi.contadorvoltas.model.treinos.EstadoTreino;

import java.time.LocalDateTime;

public record LivreResponse(
    Long id,
    String nome,
    EstadoTreino estado,
    int voltasConcluidas,
    int distanciaCorridaMetros,
    long tempoTotalMS,
    LocalDateTime dataHora
) implements TreinoResponse {}
