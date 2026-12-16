import React, { useState } from 'react';
import { ActivityIndicator, Alert, Linking, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

export default function SecureWebView({
  urlInicial,
  dominiosPermitidos,
  permitirJavaScript = false,
  motivoJavaScript = '',
}) {
  const [carregando, setCarregando] = useState(true);


  const urlEhPermitida = (url) => {
  
    if (url === 'about:blank') return true;
    return dominiosPermitidos.some((dominio) => url.startsWith(dominio));
  };

 
  const handleNavigationRequest = (request) => {
    const { url } = request;

    if (urlEhPermitida(url)) {
      return true; 
    }

    // Bloqueia na WebView e redireciona para o navegador nativo
    Linking.canOpenURL(url)
      .then((suportado) => {
        if (suportado) {
          Linking.openURL(url);
        } else {
          Alert.alert('Link bloqueado', 'Não foi possível abrir o endereço externo.');
        }
      })
      .catch(() => {
        Alert.alert('Erro', 'Falha ao redirecionar para o navegador externo.');
      });

    return false; 
  };

  
  const whitelistFormatada = dominiosPermitidos.map((dominio) => `${dominio}*`);

  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: urlInicial }}
        style={styles.webview}
        // 1. Lista de Permissões (apenas domínios específicos HTTPS)
        originWhitelist={whitelistFormatada}
        // 2. Bloqueio de Redirecionamento Externo
        onShouldStartLoadWithRequest={handleNavigationRequest}
        // 3. Restrição de JavaScript (false por padrão para páginas estáticas;
        // quando true, o motivo deve ser documentado na chamada do componente)
        javaScriptEnabled={permitirJavaScript}
        // Camadas extras de proteção recomendadas
        allowFileAccess={false}
        allowUniversalAccessFromFileURLs={false}
        allowFileAccessFromFileURLs={false}
        mixedContentMode="never"
        onLoadStart={() => setCarregando(true)}
        onLoadEnd={() => setCarregando(false)}
      />

      {carregando && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#0284c7" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  webview: {
    flex: 1, 
  },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
});