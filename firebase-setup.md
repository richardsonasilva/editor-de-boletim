# Firebase Setup para Newsletter Editor

Este projeto usa Firebase Realtime Database para salvar newsletters criadas no editor.

## 1. Criar projeto Firebase

1. Acesse https://console.firebase.google.com/
2. Clique em **Adicionar projeto**.
3. Informe um nome para o projeto (por exemplo, `newsletter-editor`).
4. Siga os passos e aceite os termos.

## 2. Adicionar aplicativo Web

1. No console do Firebase, selecione o projeto criado.
2. Clique no ícone `</>` (Adicionar app Web).
3. Informe um apelido para o app (por exemplo, `NewsletterWebApp`).
4. Clique em **Registrar app**.
5. Copie o bloco de configuração do Firebase.

### Exemplo de configuração
```js
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "seu-projeto.firebaseapp.com",
  databaseURL: "https://seu-projeto-default-rtdb.firebaseio.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};
```

## 3. Configurar Realtime Database

1. No menu lateral do Firebase, clique em **Realtime Database**.
2. Clique em **Criar banco de dados**.
3. Escolha o modo de teste para facilitar o início, ou modo bloqueado se preferir configurar regras.
4. Se escolher modo de teste, o banco de dados ficará disponível para leitura/gravação durante 30 dias.

### Regras recomendadas para desenvolvimento
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

> Para produção, ajuste as regras para exigir autenticação ou restrições mais seguras.

## 4. Estrutura do banco de dados

O editor salva notícias em `/newsletters`.

### Exemplo de dados esperados
```json
{
  "newsletters": {
    "mensal-julho-2026": {
      "title": "Boletim Julho 2026",
      "subtitle": "Resumo das principais notícias do mês",
      "updatedAt": "2026-07-15T12:34:56.789Z",
      "sections": [
        {
          "title": "ADMINISTRATIVO",
          "badge": "ADMINISTRATIVO",
          "content": "<p>Texto da seção administrativa.</p>",
          "imageUrl": "https://...",
          "linkUrl": "https://...",
          "linkText": "Leia mais"
        },
        {
          "title": "CAMPANHAS",
          "badge": "CAMPANHAS",
          "content": "<p>Texto da seção de campanhas.</p>",
          "imageUrl": "https://..."
        }
      ]
    }
  }
}
```

## 5. Atualizar `newsletter-editor.js`

1. Abra `newsletter-editor.js`.
2. Substitua os valores de `firebaseConfig` pelas chaves do Firebase Web App.

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  databaseURL: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

## 6. Usar o editor localmente

Para evitar problemas de origem, abra o HTML a partir de um servidor local.

### Opção 1: Python
```powershell
cd c:\Users\p0127528\Documents\HTML
python -m http.server 8000
```
Acesse: http://127.0.0.1:8000/newsletter-editor.html

### Opção 2: Node (http-server)
```powershell
npm install -g http-server
cd c:\Users\p0127528\Documents\HTML
http-server -p 8000
```

## 7. Testar gravação e leitura

1. Abra `newsletter-editor.html` no navegador.
2. Crie a newsletter e salve.
3. Verifique no console do Firebase Realtime Database se os dados foram gravados em `/newsletters`.

## 8. Próximos passos

- Se quiser, posso ajudar a configurar regras de segurança mais rígidas.
- Também posso ajudar a criar um pequeno painel de autenticação para proteger quem pode editar.
