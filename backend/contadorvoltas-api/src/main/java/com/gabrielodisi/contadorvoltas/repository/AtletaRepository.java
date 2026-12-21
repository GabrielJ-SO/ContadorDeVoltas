package com.gabrielodisi.contadorvoltas.repository;

import com.gabrielodisi.contadorvoltas.dto.TreinoResponse;
import com.gabrielodisi.contadorvoltas.model.Atleta;
import com.gabrielodisi.contadorvoltas.model.treinos.Treino;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AtletaRepository extends JpaRepository<Atleta, UUID> {


    @Query(value= "SELECT * FROM atleta" +
                  " WHERE nome LIKE :nome" +
                  " AND senha LIKE :senha", nativeQuery = true)
    Optional<Atleta> buscarPorNomeESenha(@Param("nome") String nome, @Param("senha") String senha);

    @Query("SELECT t FROM Treino t WHERE t.atleta.id = :id")
    List<Treino> listarTreinosComLimite(@Param("id") UUID id, Pageable pageable);


    @Query("SELECT t FROM Treino t WHERE t.estado = 1 AND t.atleta.id = :id" +
            " ORDER BY t.id DESC" +
            " LIMIT 1")
    Treino buscarUltimoTreinoCriado(@Param("id") UUID id);
}

