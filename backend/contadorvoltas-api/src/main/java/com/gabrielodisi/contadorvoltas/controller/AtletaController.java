package com.gabrielodisi.contadorvoltas.controller;

import com.gabrielodisi.contadorvoltas.dto.LoginAtletaDTO;
import com.gabrielodisi.contadorvoltas.dto.TreinoResponse;
import com.gabrielodisi.contadorvoltas.model.Atleta;
import com.gabrielodisi.contadorvoltas.model.treinos.Treino;
import com.gabrielodisi.contadorvoltas.service.AtletaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/atleta")
public class AtletaController {

    @Autowired
    private AtletaService service;

    @PostMapping
    public Atleta salvar(@RequestBody Atleta atleta){ return service.salvar(atleta); }

    @PatchMapping("/{id}/tag/update")
    public ResponseEntity<Atleta> atualizarTag(@PathVariable("id") UUID id, @RequestBody Map<String, String> payload) {
        Atleta atleta = service.atualizarTag(id, payload.get("tag"));
        return ResponseEntity.ok(atleta);
    }


    @DeleteMapping("/{id}")
    public void deletarAtleta(@PathVariable UUID id){ service.deletar(id); }

    @GetMapping("/{id}")
    public ResponseEntity<Atleta> buscarPorId(@PathVariable UUID id){
        Optional<Atleta> atleta = service.buscarPorId(id);
        return atleta.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/login")
    public ResponseEntity<Atleta> login(@RequestBody LoginAtletaDTO login) {
        Optional<Atleta> atleta = service.login(login.getNome(), login.getSenha());
        return atleta.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/treinos")
    public ResponseEntity<List<Treino>> listarTreinos(@PathVariable UUID id){
        Optional<List<Treino>> treinos = Optional.ofNullable(service.listarTreinos(id));
        return treinos.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/treinos/{inicio}/{fim}")
    public ResponseEntity<List<TreinoResponse>> listarTreinosComLimite(@PathVariable UUID id, @PathVariable Integer inicio, @PathVariable Integer fim){
        Optional<List<TreinoResponse>> treinos = Optional.ofNullable(service.listarTreinosComLimite(id, inicio, fim));
        return treinos.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/treino/ultimo_criado")
    public ResponseEntity<TreinoResponse> buscarUltimoTreinoCriado(@PathVariable UUID id){
        Optional<TreinoResponse> treino = Optional.ofNullable(service.buscarUltimoTreinoCriado(id));
        return treino.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

}
