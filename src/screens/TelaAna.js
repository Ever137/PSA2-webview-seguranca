import React from 'react';
import SecureWebView from '../components/SecureWebView';

export default function TelaAna() {
  return (
    <SecureWebView
      urlInicial="https://www.gov.br/ana/pt-br"
      dominiosPermitidos={[
        'https://www.gov.br/ana',
      ]}
    
      permitirJavaScript={true}
      motivoJavaScript="Necessário para renderização dos componentes dinâmicos do portal gov.br."
    />
  );
}