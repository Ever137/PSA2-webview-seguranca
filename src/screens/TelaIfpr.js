import React from 'react';
import SecureWebView from '../components/SecureWebView';

export default function TelaIfpr() {
  return (
    <SecureWebView
      urlInicial="https://www.ifpr.edu.br"
      dominiosPermitidos={[
        'https://www.ifpr.edu.br',
        'https://ifpr.edu.br',
      ]}
      
      permitirJavaScript={false}
    />
  );
}