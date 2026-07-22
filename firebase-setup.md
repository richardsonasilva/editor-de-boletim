# Firebase Setup para Newsletter Editor

Este projeto usa Firebase Realtime Database para salvar e carregar newsletters.

## 1. Criar o projeto no Firebase

1. Acesse https://console.firebase.google.com/
2. Clique em **Adicionar projeto**.
3. Dê um nome ao projeto, como `newsletter-editor`.
4. Conclua o assistente.

## 2. Registrar um app Web

1. No projeto criado, clique em **Adicionar app** e escolha o ícone `</>`.
2. Informe um nome para o app, como `NewsletterWebApp`.
3. Conclua o registro.
4. Copie o bloco de configuração do Firebase Web App.

O arquivo `newsletter-editor.js` já possui a estrutura esperada. Substitua os valores de exemplo pelos dados reais do seu app:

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

## 3. Criar o Realtime Database

1. No menu lateral, abra **Realtime Database**.
2. Clique em **Criar banco de dados**.
3. Escolha a região.
4. Para testar rápido, use o modo de teste.

### Regras de desenvolvimento

Se quiser começar sem autenticação durante os testes, use regras abertas apenas no ambiente de desenvolvimento:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

Para produção, restrinja leitura e escrita com autenticação ou regras mais específicas.

## 4. Conferir o caminho usado pela aplicação

A aplicação grava e lê os dados em `/newsletters`.

Cada newsletter é salva com uma chave derivada do título do cabeçalho e com esta estrutura:

```json
{
  "newsletters": {
    "boletim-julho-2026": {
      "title": "Boletim Julho 2026",
      "header": {
        "logoUrl": "https://...",
        "logoLink": "https://...",
        "headerText": "Informativo Interno - nº 947",
        "period": "29/6 a 3/7/2026",
        "noticeText": "Para acessar os links do Boletim...",
        "noticeLinkUrl": "https://...",
        "noticeLinkText": "login",
        "bannerUrl": "https://..."
      },
      "footer": {
        "text": "Texto do rodapé",
        "logoUrl": "https://..."
      },
      "sections": [
        {
          "title": "ADMINISTRATIVO",
          "badge": "ADMINISTRATIVO",
          "items": [
            {
              "title": "Título da matéria",
              "content": "<p>Texto da seção.</p>",
              "imageUrl": "https://...",
              "linkUrl": "https://...",
              "isColumn": false,
              "hideColumnDivider": false
            }
          ]
        }
      ],
      "categories": [
        "ESPECIAL",
        "PESSOAL"
      ],
      "updatedAt": "2026-07-22T12:34:56.789Z"
    }
  }
}
```

## 5. Aplicar as credenciais no código

1. Abra `newsletter-editor.js`.
2. Cole os valores reais do Firebase em `firebaseConfig`.
3. Garanta que `databaseURL` seja o URL do seu Realtime Database.
4. Salve o arquivo.

O app agora bloqueia o salvamento quando o Firebase ainda está com placeholders, então esse passo é obrigatório.

## 6. Rodar a aplicação em servidor local

Abra o HTML por um servidor local para evitar problemas de origem do navegador.

### Opção 1: Python

```powershell
cd c:\Users\p0127528\Documents\HTML
python -m http.server 8000
```

Depois acesse:
http://127.0.0.1:8000/newsletter-editor.html

### Opção 2: Node

```powershell
npm install -g http-server
cd c:\Users\p0127528\Documents\HTML
http-server -p 8000
```

## 7. Testar a conexão

1. Abra `newsletter-editor.html` no navegador.
2. Preencha alguns campos e clique em **Salvar newsletter**.
3. No console do Firebase, confira se um registro apareceu em `/newsletters`.
4. Recarregue a página e verifique se a lista de newsletters salvas foi carregada.

## 8. Quando algo der errado

1. Se aparecer aviso de configuração, revise `firebaseConfig` em `newsletter-editor.js`.
2. Se o salvamento falhar, confira as regras do Realtime Database.
3. Se o navegador bloquear a requisição, confirme que você está usando servidor local e não `file://`.
