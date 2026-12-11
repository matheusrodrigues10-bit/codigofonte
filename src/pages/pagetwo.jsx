import { useState, useEffect } from 'react';

import Cabecario from '../components/Cabecario';
import Rodape from '../components/Rodape';
import { jason, caixapequena, caixagrande, pacote } from '../assets.js';

const Pagetwo = () => {
    const [busca, setBusca] = useState('');
    const [produtos, setProdutos] = useState([]);

    useEffect(() => {
    const carregarProdutos = async () => {
        try {
            const dados = Array.isArray(jason)
                ? jason
                : jason?.default ?? await (await fetch(jason)).json();

            setProdutos(Array.isArray(dados) ? dados : []);
        } catch (erro) {
            console.error('Erro ao carregar produtos:', erro);
        }
    };

    carregarProdutos();
}, []);

    const produtosFiltrados = produtos.filter((produto) =>
        produto.nome.toLowerCase().includes(busca.toLowerCase())
    );

    const getImagemProduto = (seletor) => {
        switch (seletor) {
            case 1:
                return caixapequena;
            case 2:
                return caixagrande;
            case 3:
                return pacote;
            default:
                return '';
        }
    };

    return (
        <div id='Pagetwo'>
            <Cabecario />

            <div className='pesquisa'>
                <h1>Pesquisar produtos</h1>

                <input
                    type='text'
                    placeholder='O que você está procurando?'
                    value={busca}
                    onChange={(evento) => setBusca(evento.target.value)}
                />

                <div className='produtos'>
                    {produtosFiltrados.map((produto, contador) => {
                        const seletor = contador % 3 + 1;

                        return (
                            <div className='produto' key={produto.id}>
                                <img
                                    src={getImagemProduto(seletor)}
                                    alt={produto.nome}
                                />

                                <h2>{produto.nome}</h2>
                                <p>{produto.descricao}</p>
                                <strong>R$ {produto.preco}</strong>
                            </div>
                        );
                    })}

                    {produtosFiltrados.length === 0 && (
                        <p>Nenhum produto encontrado.</p>
                    )}
                </div>
            </div>

            <Rodape />
        </div>
    );
};

export default Pagetwo;
