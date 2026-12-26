package com.gabrielodisi.contadorvoltas.service;

import com.gabrielodisi.contadorvoltas.dto.TreinoResponse;
import com.gabrielodisi.contadorvoltas.mapper.TreinoMapper;
import com.gabrielodisi.contadorvoltas.model.Atleta;
import com.gabrielodisi.contadorvoltas.model.treinos.Treino;
import com.gabrielodisi.contadorvoltas.repository.AtletaRepository;
import com.gabrielodisi.contadorvoltas.repository.TreinoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class AtletaService {

    @Autowired
    private AtletaRepository repository;
    @Autowired
    private TreinoRepository treinoRepository;

    public Optional<Atleta> buscarPorId(UUID id) { return repository.findById(id); }

    public Atleta salvar(Atleta atleta) { return repository.save(atleta); }

    public Atleta atualizarTag(UUID id, String tag) {
        Atleta atleta = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Atleta não encontrado"));

        atleta.setTagRFID(tag);

        return repository.save(atleta);
    }

    public void deletar(UUID id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
        }
        else {
            throw new RuntimeException("Atleta não encontrado");
        }
    }

    public Optional<Atleta> login(String nome, String senha) {
        Optional<Atleta> atleta = repository.buscarPorNomeESenha(nome, senha);

        if (atleta.isPresent()) {
            return atleta;
        }
        else {
            throw new RuntimeException("Atleta não encontrado.");
        }
    }

    public List<Treino> listarTreinos(UUID id) {
        Optional<Atleta> atleta = repository.findById(id);
        if (atleta.isPresent()) {
            return atleta.get().getTreinos();
        }
        else {
            throw new RuntimeException("Atleta não encontrado.");
        }
    }

    @Transactional(readOnly = true)
    public List<TreinoResponse> listarTreinosComLimite(UUID id, int inicio, int fim) {
        Optional<Atleta> atleta = repository.findById(id);
        if (atleta.isPresent()) {
            List<Treino> treinos = repository.listarTreinosComLimite(id, PageRequest.of(inicio, fim));
            return treinos.stream().map(TreinoMapper::toResponse).toList();
        }
        else {
            throw new RuntimeException("Atleta não encontrado.");
        }
    }

    @Transactional(readOnly = true)
    public TreinoResponse buscarUltimoTreinoCriado(UUID id) {
        Optional<Atleta> atleta = repository.findById(id);
        if (atleta.isPresent()) {
            Treino treino = repository.buscarUltimoTreinoCriado(id);
            return TreinoMapper.toResponse(treino);
        }
        else {
            throw new RuntimeException("Atleta não encontrado.");
        }
    }

}
