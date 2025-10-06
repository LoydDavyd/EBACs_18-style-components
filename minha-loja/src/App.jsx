import React, { useState } from 'react';
import CardProduto from './components/CardProduto';
import styled from 'styled-components';

// Container de produtos
const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 20px;
`;

function App() {
  const produtos = [
    { id: 1, nome: 'Camiseta React', preco: 59.90 },
    { id: 2, nome: 'Caneca JavaScript', preco: 29.90 },
    { id: 3, nome: 'Mouse Gamer', preco: 149.90 },
  ];

  const [carrinho, setCarrinho] = useState([]);

  const toggleCarrinho = (id) => {
    setCarrinho(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  }

  return (
    <Container>
      {produtos.map(produto => (
        <CardProduto
          key={produto.id}
          nome={produto.nome}
          preco={produto.preco}
          adicionado={carrinho.includes(produto.id)}
          onClick={() => toggleCarrinho(produto.id)}
        />
      ))}
    </Container>
  );
}

export default App;
