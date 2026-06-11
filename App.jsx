import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform
} from 'react-native';
import { inicializarBanco } from './src/database/Banco.js';

// Importação das telas do aplicativo
import Login from './src/screens/Login';
import Cadastro from './src/screens/Cadastro';
import EsqueciSenha from './src/screens/EsqueciSenha';
import CadastroContato from './src/screens/CadastroContato';
import ListaContatos from './src/screens/ListaContatos';
import DetalhesContato from './src/screens/DetalhesContato';
import EditarContato from './src/screens/EditarContato';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('login');
  const [contatoSelecionado, setContatoSelecionado] = useState(null);

  useEffect(() => {
    inicializarBanco();
  }, []);

  const renderizarTela = () => {
    switch (telaAtual) {
      case 'login':
        return <Login aoNavegar={setTelaAtual} />;
      case 'cadastro':
        return <Cadastro aoNavegar={setTelaAtual} />;
      case 'esqueciSenha':
        return <EsqueciSenha aoNavegar={setTelaAtual} />;
      case 'cadastroContato':
        return <CadastroContato aoNavegar={setTelaAtual} />;
      case 'lista':
        return (
          <ListaContatos
            aoNavegar={setTelaAtual}
            setContatoSelecionado={setContatoSelecionado}
          />
        );
      case 'detalhes':
        return (
          <DetalhesContato
            contato={contatoSelecionado}
            aoNavegar={setTelaAtual}
          />
        );
      case 'editar':
        return (
          <EditarContato
            contato={contatoSelecionado}
            aoNavegar={setTelaAtual}
          />
        );
      case 'inicio':
        return (
          <SafeAreaView style={estilos.container}>
            <StatusBar barStyle="dark-content" />
            <View style={estilos.inicio}>
              <View style={estilos.header}>
                <Text style={estilos.boasVindas}>Sistema de Contatos</Text>
                <View style={estilos.linhaDecorativa} />
                <Text style={estilos.subtitulo}>O que vamos fazer hoje?</Text>
              </View>

              <View style={estilos.menu}>
                <TouchableOpacity
                  style={estilos.botaoMenu}
                  onPress={() => setTelaAtual('lista')}
                >
                  <Text style={estilos.textoBotaoMenu}>Ver Lista de Contatos</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[estilos.botaoMenu, estilos.botaoDestaque]}
                  onPress={() => setTelaAtual('cadastroContato')}
                >
                  <Text style={estilos.textoBotaoDestaque}>Novo Contato</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={estilos.botaoSair}
                onPress={() => setTelaAtual('login')}
              >
                <Text style={estilos.textoBotaoSair}>Sair do Sistema</Text>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        );
      default:
        return <Login aoNavegar={setTelaAtual} />;
    }
  };

  return renderizarTela();
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff9fb',
  },
  inicio: {
    flex: 1,
    justifyContent: 'center',
    padding: 35,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  boasVindas: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d81b60',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  linhaDecorativa: {
    width: 60,
    height: 4,
    backgroundColor: '#f06292',
    borderRadius: 2,
    marginVertical: 12,
  },
  subtitulo: {
    fontSize: 14,
    color: '#f48fb1',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  menu: {
    gap: 15,
    marginBottom: 40,
  },
  botaoMenu: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fce4ec',
    shadowColor: '#f06292',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  textoBotaoMenu: {
    color: '#ad1457',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  botaoDestaque: {
    backgroundColor: '#f06292',
    borderColor: '#f06292',
  },
  textoBotaoDestaque: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  botaoSair: {
    padding: 15,
    alignItems: 'center',
  },
  textoBotaoSair: {
    color: '#f48fb1',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  }
});