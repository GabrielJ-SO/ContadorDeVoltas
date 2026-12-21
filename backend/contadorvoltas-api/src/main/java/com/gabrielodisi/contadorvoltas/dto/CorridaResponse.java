package com.gabrielodisi.contadorvoltas.dto;

import com.gabrielodisi.contadorvoltas.model.treinos.EstadoTreino;

import java.time.LocalDateTime;

public record CorridaResponse(
     Long id,
     String nome,
     EstadoTreino estado,
     int voltasConcluidas,
     int distanciaCorridaMetros,
     long tempoTotalMS,
     LocalDateTime dataHora,
     int numeroVoltas
) implements TreinoResponse {}
