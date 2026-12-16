import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TelaIfpr from './src/screens/TelaIfpr';
import TelaAna from './src/screens/TelaAna';
import TelaPaginaEstatica from './src/screens/TelaPaginaEstatica';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Drawer.Navigator
          initialRouteName="IFPR"
          screenOptions={{
            headerStyle: { backgroundColor: '#0f172a' },
            headerTintColor: '#ffffff',
            drawerActiveTintColor: '#0284c7',
          }}
        >
          <Drawer.Screen
            name="IFPR"
            component={TelaIfpr}
            options={{ title: 'Portal IFPR (JS Bloqueado)' }}
          />
          <Drawer.Screen
            name="ANA"
            component={TelaAna}
            options={{ title: 'Agência Nacional de Águas' }}
          />
          <Drawer.Screen
            name="PaginaEstatica"
            component={TelaPaginaEstatica}
            options={{ title: 'Página Estática (Teste Link Externo)' }}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}