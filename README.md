# Segurança com WebViews — React Native (PSA II)

Aplicativo desenvolvido em **React Native (Expo)** com navegação via **Drawer Navigator** e componente reutilizável de **WebView Segura** (`SecureWebView.js`), aplicando políticas de controle de origem, interceptação de redirecionamentos externos e restrição de execução de scripts.

---

## Pesquisa e Fundamentação Teórica

### 1. Atributos Essenciais de Segurança (`react-native-webview`)
* **`originWhitelist`**: Define uma lista de padrões de URL (esquemas e domínios, como `https://www.ifpr.edu.br*`) autorizados a carregar dentro da WebView. Por padrão, a biblioteca aceita `['http://*', 'https://*']`, o que deve ser restringido para evitar o carregamento de origens não confiáveis.
* **`javaScriptEnabled`**: Booleano (`true` por padrão) que controla se o motor web (WebKit/Chromium) pode executar códigos JavaScript da página. Desativá-lo (`false`) em páginas puramente estáticas reduz drasticamente a superfície de ataque.
* **`onShouldStartLoadWithRequest`**: Interceptador síncrono disparado antes de cada tentativa de navegação (cliques em links, redirecionamentos HTTP ou submissões de formulário). Retorna `true` para permitir o carregamento interno ou `false` para cancelar a navegação dentro da WebView.
* **`allowFileAccess` / `allowUniversalAccessFromFileURLs` / `allowFileAccessFromFileURLs`**: Controlam o acesso ao sistema de arquivos local do dispositivo (`file://`). Devem ser mantidos como `false` para impedir a leitura e exfiltração de arquivos internos do aplicativo.
* **`mixedContentMode`**: No Android, impede que páginas carregadas via HTTPS incorporem recursos inseguros via HTTP quando configurado como `'never'`.

### 2. Interceptação de Rotas e Controle de Links Externos
O controle de navegação externa é implementado por meio da propriedade **`onShouldStartLoadWithRequest={(request) => ...}`**:
1. Antes de qualquer requisição de navegação ser concluída, o aplicativo inspeciona a URL de destino (`request.url`).
2. Verifica-se se a URL pertence à lista de domínios autorizados daquela tela.
3. Caso pertença ao domínio permitido, a função retorna **`true`**, mantendo a navegação dentro da própria WebView.
4. Caso aponte para um domínio externo, a função aciona `Linking.openURL(request.url)` — delegando a abertura ao navegador padrão do dispositivo — e retorna **`false`**, bloqueando o carregamento dentro do aplicativo.

### 3. Execução de Scripts dentro do Aplicativo
O controle de scripts ocorre em dois níveis:
* **Bloqueio Total (`javaScriptEnabled={false}`):** Impede qualquer execução de JavaScript oriundo da página web. É a configuração recomendada para documentos e páginas estáticas.
* **Habilitação Seletiva e Comunicação Segura:** Quando uma aplicação web moderna exige JavaScript (`javaScriptEnabled={true}`) para renderizar menus ou conteúdos dinâmicos, o motivo deve ser documentado e qualquer comunicação com o lado nativo (`onMessage` / `injectedJavaScript`) deve validar estritamente a origem (`event.nativeEvent.url`) antes de executar ações no app.

### 4. Riscos de Segurança da Execução Irrestrita
* **Cross-Site Scripting (XSS) e Injeção de Código:** Páginas comprometidas ou carregadas sem validação podem executar scripts maliciosos para capturar dados digitados ou manipular a interface exibida ao usuário.
* **Phishing e Redirecionamento Aberto (Open Redirect):** Sem bloqueio de domínios externos, um link dentro da página pode redirecionar o usuário para um site falso de login dentro da moldura do aplicativo oficial, explorando a confiança do usuário.
* **Abuso da Ponte Nativa (`postMessage`):** Se o aplicativo expõe listeners em `onMessage` sem validar o domínio de origem, sites externos redirecionados podem disparar comandos privilegiados no código React Native.
* **Exfiltração de Arquivos Locais (`file://`):** Permissões indevidas de acesso a arquivos permitem que scripts maliciosos leiam diretórios locais do dispositivo.
* **Interceptação de Tráfego (Man-in-the-Middle):** Permitir requisições `http://` não criptografadas expõe o tráfego a adulteração em redes públicas.

---

## Implementação no Projeto

### Estrutura de Pastas
```text
psa2-webview-seguranca/
├── App.js
├── README.md
├── package.json
└── src/
    ├── components/
    │   └── SecureWebView.js
    └── screens/
        ├── TelaIfpr.js
        ├── TelaAna.js
        └── TelaPaginaEstatica.js