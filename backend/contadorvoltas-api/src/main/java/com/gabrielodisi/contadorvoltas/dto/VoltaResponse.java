package com.gabrielodisi.contadorvoltas.dto;

import com.gabrielodisi.contadorvoltas.model.treinos.Volta;

import java.util.List;

public record VoltaResponse(
        int  numero,
        long tempoMS
) { }
