import React from 'react';
import SecureWebView from '../components/SecureWebView';

export default function TelaPaginaEstatica() {
  return (
    <SecureWebView
      urlInicial="https://example.com"
      dominiosPermitidos={[
        'https://example.com',
        'https://www.example.com',
      ]}
      
      permitirJavaScript={false}
    />
  );
}