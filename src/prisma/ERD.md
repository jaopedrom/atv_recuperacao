```mermaid
erDiagram

  "tb_usuario" {
    String id "🗝️"
    String nome 
    String email 
    String cpf 
    String telefone "❓"
    String senha 
    String role 
    }
  

  "tb_categoria" {
    String id "🗝️"
    String nome 
    }
  

  "tb_produto" {
    String id "🗝️"
    String nome 
    String descricao 
    Float preco 
    Int estoque 
    String foto "❓"
    Float mediaAvaliacao 
    }
  

  "tb_avaliacao" {
    String id "🗝️"
    Int nota 
    String comentario "❓"
    }
  

  "tb_cupom" {
    String id "🗝️"
    String codigo 
    Float desconto 
    DateTime dataValidade 
    }
  

  "tb_carrinho" {
    String id "🗝️"
    }
  

  "tb_item_carrinho" {
    String id "🗝️"
    Int quantidade 
    }
  

  "tb_pedido" {
    String id "🗝️"
    Float valorTotal 
    String status 
    DateTime dataCriacao 
    }
  

  "tb_item_pedido" {
    String id "🗝️"
    Int quantidade 
    Float preco 
    }
  

  "tb_endereco" {
    String id "🗝️"
    String rua 
    String numero 
    String bairro 
    String cidade 
    String estado 
    String cep 
    String complemento "❓"
    }
  

  "tb_metodo_pagamento" {
    String id "🗝️"
    String nome 
    Boolean disponivel 
    }
  
    "tb_produto" }o--|| tb_categoria : "categoria"
    "tb_avaliacao" }o--|| tb_usuario : "usuario"
    "tb_avaliacao" }o--|| tb_produto : "produto"
    "tb_avaliacao" |o--|o tb_pedido : "pedido"
    "tb_carrinho" |o--|| tb_usuario : "usuario"
    "tb_item_carrinho" }o--|| tb_carrinho : "carrinho"
    "tb_item_carrinho" }o--|| tb_produto : "produto"
    "tb_pedido" }o--|| tb_usuario : "usuario"
    "tb_pedido" }o--|o tb_cupom : "cupom"
    "tb_item_pedido" }o--|| tb_pedido : "pedido"
    "tb_item_pedido" }o--|| tb_produto : "produto"
    "tb_endereco" |o--|| tb_usuario : "usuario"
```
