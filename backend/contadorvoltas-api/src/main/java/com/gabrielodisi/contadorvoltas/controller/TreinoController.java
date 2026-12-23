package com.gabrielodisi.contadorvoltas.controller;

import com.gabrielodisi.contadorvoltas.dto.RegistroVoltaDTO;
import com.gabrielodisi.contadorvoltas.dto.VoltaResponse;
import com.gabrielodisi.contadorvoltas.model.treinos.Treino;
import com.gabrielodisi.contadorvoltas.model.treinos.Volta;
import com.gabrielodisi.contadorvoltas.service.TreinoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/treinos")
public class TreinoController {

    @Autowired
    private TreinoService service;

    @DeleteMapping("/{id}/del")
    public void deletar(@PathVariable Long id) { service.deletar(id); }

    @GetMapping("/{id}/buscar/voltas")
    public List<VoltaResponse> buscarVoltas(@PathVariable Long id) { return service.buscarVoltas(id); }

    @GetMapping("/{id}/buscar")
    public ResponseEntity<Treino> buscarPorId(@PathVariable Long id) {
        Optional<Treino> treinoCorrida = service.buscarPorId(id);
        return treinoCorrida.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/registrar_volta")
    public ResponseEntity<Void> registrarVolta(@RequestBody RegistroVoltaDTO dto) {
        service.registrarVolta(dto.getTreino_id(), dto.getTempoVolta());
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/concluir")
    public ResponseEntity<Void> finalizarTreino(@PathVariable Long id) {
        service.finalizarTreino(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/iniciar/{atleta_id}")
    public ResponseEntity<Void> iniciarTreino(@PathVariable Long id,  @PathVariable UUID atleta_id) {
        service.iniciarTreino(id, atleta_id);
        return ResponseEntity.ok().build();
    }

}
