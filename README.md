## Sistema de Locadora de Veículos (Trabalho Acadêmico)

Projeto front-end simples, pensado como demonstração para trabalho de faculdade sobre locação de veículos.

- Tela de **login** (cliente ou funcionário)
- **Catálogo** com escolha de carro por cartões
- Tela de **contrato** com dados do cliente
- **Área do cliente** com histórico de contratos e pontuação
- **Área do funcionário** com visão de clientes e históricos
- Modelo conceitual de banco de dados em diagrama ER (Mermaid)

Tudo é salvo apenas no `localStorage` do navegador. Não há back-end real nem banco externo.

---

### 1. Estrutura de pastas

- `frontend/`
  - `index.html` → tela de login
  - `catalogo.html` → catálogo de carros (cliente escolhe o veículo)
  - `contrato.html` → preenchimento de dados do cliente e finalização do contrato
  - `area-cliente.html` → histórico de contratos e pontuação do cliente
  - `area-funcionario.html` → visão do funcionário sobre clientes e contratos
  - `css/style.css` → estilos (tema escuro com neon vermelho)
  - `js/script.js` → lógica do login, fluxo cliente/funcionário e armazenamento no `localStorage`

---

### 2. Como executar o site (passo a passo)

1. Abra a pasta `frontend/` no seu computador.
2. Dê dois cliques em `index.html` ou abra o arquivo no navegador que você preferir.
3. Você verá a tela de **login** com:
   - Nome da universidade no topo (`Universidade São Lucas Afya`)
   - Campos de **Usuário** e **Senha**
   - Assinatura “by Victor Andrade” no canto inferior direito

---

### 3. Como funciona o login

Existem dois tipos de acesso:

- **Cliente (acesso normal)**  
  - Digite qualquer usuário e qualquer senha (exemplo: `joao` / `123`).  
  - O sistema considera este usuário como **cliente** e salva no `localStorage`.
  - Você será redirecionado para `catalogo.html`.

- **Funcionário (acesso especial)**  
  - Usuário: `funcionario01`  
  - Senha: `fn01`  
  - O sistema considera este usuário como **funcionário** e abre diretamente `area-funcionario.html`.

---

### 4. Fluxo do cliente

#### 4.1. Escolhendo o carro (`catalogo.html`)

Depois de logar como cliente, você cai no **catálogo de carros**:

- A página mostra vários **cartões** (blocos com neon vermelho), um para cada carro:
  - Toyota Corolla (Sedan, R$ 180)
  - Chevrolet Onix (Hatch, R$ 120)
  - Hyundai HB20 (Hatch, R$ 115)
  - Jeep Compass (SUV, R$ 250)
  - Volkswagen T-Cross (SUV, R$ 210)
  - Fiat Argo (Hatch, R$ 110)
  - Honda Civic (Sedan, R$ 200)
- Cada cartão mostra **Marca, Modelo, Tipo e Valor da Diária**.
- Quando o cliente **clica em um cartão**:
  - O carro escolhido é salvo no `localStorage` como “reserva atual”.
  - O navegador é redirecionado para `contrato.html`.

#### 4.2. Preenchendo o contrato (`contrato.html`)

Na tela de contrato:

- O topo mostra **qual veículo foi selecionado** (ex.: “Honda Civic - Diária R$ 200”).
- Abaixo há um formulário com os campos:
  - Nome completo
  - CPF
  - E-mail
  - Telefone para contato
  - Endereço completo
- Ao clicar em **“Finalizar contrato”**:
  - Os dados do carro e do cliente são salvos como um **contrato** no `localStorage`.
  - É registrada a **data e hora** da criação do contrato.
  - Essa informação fica associada ao login do cliente.
  - O sistema redireciona para `area-cliente.html`.

#### 4.3. Área do cliente (`area-cliente.html`)

Na área do cliente, ele consegue ver:

- Um resumo com:
  - Nome de login
  - Quantidade de contratos que já fez
  - Pontuação (10 pontos por contrato)
- Um **histórico detalhado** com:
  - Data e horário da locação
  - Veículo alugado (ex.: Honda Civic)
  - CPF, e-mail, telefone
  - Endereço informado

Esses dados ficam todos no `localStorage`, permitindo navegar e recarregar a página sem perder as informações (enquanto o navegador não limpar o armazenamento).

---

### 5. Fluxo do funcionário (`area-funcionario.html`)

Para acessar a área do funcionário:

1. Saia do sistema voltando ao `index.html`.
2. Faça login com:
   - Usuário: `funcionario01`
   - Senha: `fn01`
3. Você será levado para `area-funcionario.html`.

Nesta tela, o funcionário vê:

- **Lista de clientes** (em cartões neon), cada um com:
  - Nome do cliente
  - Login utilizado
  - Quantidade de contratos
  - Pontuação (contratos × 10)
- Ao **clicar em um cartão de cliente**:
  - Abaixo aparece o **histórico completo** daquele cliente, com:
    - Data/hora de cada contrato
    - Veículo alugado
    - CPF
    - Contatos (telefone e e-mail)
    - Endereço

Isso simula a visão administrativa de um sistema de locadora, suficiente para fins acadêmicos.

---

### 6. Diagrama ER do banco de dados (Mermaid)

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

---

### 7. Como colocar no GitHub (para portfólio)

1. No GitHub, crie um novo repositório, por exemplo `locadora-veiculos-faculdade` (sem README inicial).
2. No seu computador, abra um terminal dentro da pasta do projeto (onde está este `README.md`).
3. Execute os comandos a seguir, ajustando `<seu-usuario>` para o seu usuário do GitHub:

```bash
git init
git add .
git commit -m "Projeto locadora de veículos (trabalho acadêmico)"
git branch -M main
git remote add origin https://github.com/<seu-usuario>/locadora-veiculos-faculdade.git
git push -u origin main
```

Depois disso, o projeto estará no seu GitHub e você poderá usar o link do repositório no seu portfólio ou currículo.