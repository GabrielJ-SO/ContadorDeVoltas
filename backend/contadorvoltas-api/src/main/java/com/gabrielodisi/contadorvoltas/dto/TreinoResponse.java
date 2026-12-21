package com.gabrielodisi.contadorvoltas.dto;

import com.fasterxml.jackson.annotation.*;
import com.gabrielodisi.contadorvoltas.model.treinos.EstadoTreino;
import com.gabrielodisi.contadorvoltas.model.treinos.TreinoCorrida;
import com.gabrielodisi.contadorvoltas.model.treinos.TreinoIntervalado;
import com.gabrielodisi.contadorvoltas.model.treinos.TreinoLivre;

import java.time.LocalDateTime;

@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.PROPERTY, property = "tipo")
@JsonSubTypes({
        @JsonSubTypes.Type(value = TreinoLivre.class, name = "LIVRE"),
        @JsonSubTypes.Type(value = TreinoCorrida.class, name = "CORRIDA"),
        @JsonSubTypes.Type(value = TreinoIntervalado.class, name = "INTERVALADO")
})
public sealed interface TreinoResponse permits LivreResponse, CorridaResponse, IntervaladoResponse {
    Long id();
}