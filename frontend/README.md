# Projeto FER-AL - Sistema de Autenticação

Este projeto é uma aplicação React que apresenta uma experiência de usuário elegante com uma tela de loading inicial seguida por uma página de login.

## 📋 Descrição

O projeto FER-AL consiste em uma interface moderna e responsiva que inclui:

- **Tela de Loading**: Exibida por 5 segundos ao carregar a aplicação
- **Página de Login**: Formulário de autenticação com validação de campos
- **Design Responsivo**: Adaptado para desktop e dispositivos móveis
- **Tema Azul**: Interface com esquema de cores em tons de azul

## 🚀 Funcionalidades

- Animação de loading com spinner
- Formulário de login com campos para e-mail e senha
- Validação de campos obrigatórios
- Design moderno com efeitos visuais
- Interface totalmente responsiva
- Transição suave entre telas

## 🛠️ Tecnologias Utilizadas

- **React** (Framework frontend)
- **React Hooks** (useState, useEffect)
- **React Icons** (Ícones do Font Awesome)
- **CSS3** (Estilização com animações e gradientes)
- **HTML5** (Estrutura semântica)

## 📦 Estrutura do Projeto

```
src/
├── App.js                 # Componente principal da aplicação
├── App.css               # Estilos globais
├── index.js              # Ponto de entrada da aplicação
├── index.css             # Estilos base
├── assets/
│   └── img/
│       └── logo-fer-al.png  # Logo da aplicação
└── screens/
    ├── LoadingPage/
    │   ├── LoadingPage.js   # Componente da tela de loading
    │   └── LoadingPage.css  # Estilos da tela de loading
    └── LoginPage/
        ├── LoginPage.js     # Componente da tela de login
        └── LoginPage.css    # Estilos da tela de login
```

## ⚙️ Instalação e Execução

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Passos para executar o projeto

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd fer-al-project
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute a aplicação em modo de desenvolvimento**
   ```bash
   npm start
   ```

4. **Acesse a aplicação**
   Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📱 Responsividade

A aplicação foi desenvolvida para ser totalmente responsiva, com breakpoints específicos para:

- **Desktop** (1200px+)
- **Tablets** (768px - 1199px)
- **Dispositivos móveis** (até 767px)
- **Telas muito pequenas** (até 480px)

## 🎨 Personalização

### Cores
O tema principal utiliza tons de azul definidos pela cor `hsl(216, 100%, 57%)`. Para alterar o esquema de cores, modifique os valores CSS nas variáveis correspondentes.

### Logo
Para alterar a logo, substitua o arquivo `src/assets/img/logo-fer-al.png` mantendo o mesmo nome ou atualize o caminho no import do componente.

### Tempo de Loading
O tempo de exibição da tela de loading pode ser ajustado modificando o valor do `setTimeout` no arquivo `App.js` (atualmente definido para 5000ms).

## 📄 Scripts Disponíveis

- `npm start` - Executa a aplicação em modo de desenvolvimento
- `npm test` - Executa os testes em modo interativo
- `npm run build` - Constrói a aplicação para produção
- `npm run eject` - Remove as dependências do Create React App (irreversível)


### Modificando Animações
As animações são definidas usando CSS `@keyframes`. Edite os arquivos CSS correspondentes para ajustar durações e efeitos.

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Para dúvidas ou problemas relacionados ao projeto, entre em contato através dos canais oficiais da SoftHouse.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

**SoftHouse Version 1.0** - Desenvolvido com React.js