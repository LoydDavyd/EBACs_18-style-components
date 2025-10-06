import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 20px;
  width: 250px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin: 10px;
`;

const NomeProduto = styled.h2`
  font-size: 1.2rem;
  color: #333;
  margin-bottom: 10px;
`;

const Preco = styled.p`
  font-size: 1rem;
  color: #666;
  margin-bottom: 15px;
`;

const Botao = styled.button`
  background-color: ${props => props.adicionado ? '#198754' : '#6c757d'};
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s;

  &:hover {
    background-color: ${props => props.adicionado ? '#146c43' : '#5a6268'};
  }
`;


export default function CardProduto({ nome, preco, adicionado, onClick }) {
  return (
    <Card>
      <NomeProduto>{nome}</NomeProduto>
      <Preco>Preço: R$ {preco}</Preco>
      <Botao adicionado={adicionado} onClick={onClick}>
        {adicionado ? 'Adicionado' : 'Adicionar ao carrinho'}
      </Botao>
    </Card>
  );
}
