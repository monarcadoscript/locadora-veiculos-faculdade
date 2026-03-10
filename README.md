## Sistema de Locadora de Veículos (Trabalho Acadêmico)

Projeto simples para demonstrar um sistema de locação de veículos, com:

- Tela de **login** estática (front-end puro, sem back-end real)
- Página de **catálogo de carros** com tabela de exemplos
- Modelo conceitual de banco de dados usando diagrama ER (Mermaid)

### Como executar o site

1. Abra a pasta `frontend/`.
2. Dê dois cliques em `index.html` ou abra no navegador de sua escolha.
3. A tela inicial é o **login**. Informe qualquer usuário e senha e clique em **Entrar**.
4. Você será redirecionado para `catalogo.html`, que mostra a tabela de carros.

Não é necessário rodar servidor ou banco; é apenas HTML, CSS e JavaScript.

### Diagrama ER do banco de dados (Mermaid)

```mermaid
erDiagram

    CLIENTE {
        int id_cliente PK
        string nome
        string sobrenome
        string cpf
        string telefone
        string email
        string endereco
    }

    FUNCIONARIO {
        int id_funcionario PK
        string nome
        string cargo
        string telefone
        string email
    }

    CATEGORIA {
        int id_categoria PK
        string nome_categoria
        string descricao
    }

    CATALOGO_CARROS {
        int id_catalogo PK
        string marca
        string modelo
        int ano
        float valor_diaria
        int id_categoria FK
    }

    VEICULO {
        int id_veiculo PK
        string placa
        string cor
        string status
        int id_catalogo FK
    }

    CONTRATO {
        int id_contrato PK
        string numero_contrato
        date data_contrato
        date inicio
        date fim
        string tipo_pagamento
        float valor_total
        int id_cliente FK
        int id_veiculo FK
        int id_funcionario FK
    }

    RESERVA {
        int id_reserva PK
        date data_reserva
        date data_inicio
        date data_fim
        string status
        int id_cliente FK
        int id_catalogo FK
    }

    PONTOS_CLIENTE {
        int id_pontos PK
        int pontos
        string nivel
        int id_cliente FK
    }

    CONQUISTA {
        int id_conquista PK
        string nome
        string descricao
        int pontos_necessarios
    }

    HISTORICO_PONTOS {
        int id_historico PK
        int pontos_ganhos
        date data_registro
        int id_cliente FK
    }

    %% RELACIONAMENTOS PRINCIPAIS
    CLIENTE ||--o{ CONTRATO : realiza
    FUNCIONARIO ||--o{ CONTRATO : registra
    VEICULO ||--o{ CONTRATO : alugado

    %% VEICULOS
    CATEGORIA ||--o{ CATALOGO_CARROS : classifica
    CATALOGO_CARROS ||--o{ VEICULO : possui

    %% RESERVAS
    CLIENTE ||--o{ RESERVA : faz
    CATALOGO_CARROS ||--o{ RESERVA : reservado

    %% GAMIFICACAO
    CLIENTE ||--|| PONTOS_CLIENTE : possui
    CLIENTE ||--o{ HISTORICO_PONTOS : recebe
    CLIENTE ||--o{ CONQUISTA : desbloqueia
```

### Como colocar no GitHub (para portfólio)

1. Crie um novo repositório no GitHub, por exemplo `locadora-veiculos-faculdade`.
2. No seu computador, copie apenas a pasta do projeto (por exemplo, a pasta `site de aluguel de carros`) para um local separado, se quiser evitar misturar com outros arquivos.
3. No terminal, navegue até essa pasta e execute:

```bash
git init
git add .
git commit -m "Projeto locadora de veículos (trabalho acadêmico)"
git branch -M main
git remote add origin https://github.com/<seu-usuario>/locadora-veiculos-faculdade.git
git push -u origin main
```

Depois disso, o projeto estará visível no seu GitHub e você poderá colocar o link no seu portfólio.

