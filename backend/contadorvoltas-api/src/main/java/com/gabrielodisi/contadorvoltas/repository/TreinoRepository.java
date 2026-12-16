package com.gabrielodisi.contadorvoltas.repository;

import com.gabrielodisi.contadorvoltas.model.treinos.Treino;
import com.gabrielodisi.contadorvoltas.model.treinos.Volta;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TreinoRepository extends JpaRepository<Treino, Long> {

    @Query(value = "SELECT t" +
                    " FROM Treino t" +
                    " WHERE t.estado = 2 AND t.atleta.id = :id")
    Treino verificarTreinoEmAndamento(@Param("id") UUID id);


}

