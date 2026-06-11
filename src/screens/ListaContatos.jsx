import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    Alert,
    SafeAreaView,
    StatusBar
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { bd } from '../database/Banco.js';

export default function ListaContatos({ aoNavegar, setContatoSelecionado }) {
    const [contatos, setContatos] = useState([]);

    // Função para carregar os contatos do banco de dados
    const carregarContatos = () => {
        try {
            const dados = bd.getAllSync('SELECT * FROM contatos ORDER BY nomeCompleto ASC');
            setContatos(dados);
        } catch (e) {
            Alert.alert('Erro', 'Não foi possível carregar os contatos.');
        }
    };

    // Carrega os contatos ao abrir a tela
    useEffect(() => {
        carregarContatos();
    }, []);

    // Função para excluir um contato
    const excluirContato = (id) => {
        Alert.alert(
            'Excluir Contato',
            'Tem certeza que deseja remover este contato?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Excluir',
                    style: 'destructive',
                    onPress: () => {
                        try {
                            bd.runSync('DELETE FROM contatos WHERE id = ?', [id]);
                            carregarContatos(); // Atualiza a lista
                        } catch (e) {
                            Alert.alert('Erro', 'Falha ao excluir contato.');
                        }
                    }
                }
            ]
        );
    };

    // Função para ver detalhes do contato
    const verDetalhes = (contato) => {
        setContatoSelecionado(contato);
        aoNavegar('detalhes');
    };

    // Função para editar o contato
    const editarContato = (contato) => {
        setContatoSelecionado(contato);
        aoNavegar('editar');
    };

    // Renderiza cada item da lista
    const renderItem = ({ item }) => (
        <View style={estilos.cartao}>
            <TouchableOpacity 
                style={estilos.infoContainer} 
                onPress={() => verDetalhes(item)}
            >
                <View style={estilos.avatar}>
                    <Text style={estilos.avatarTexto}>
                        {item.nomeCompleto.charAt(0).toUpperCase()}
                    </Text>
                </View>
                <View style={estilos.textos}>
                    <Text style={estilos.nome}>{item.nomeCompleto}</Text>
                    <Text style={estilos.celular}>{item.celular}</Text>
                </View>
            </TouchableOpacity>

            <View style={estilos.acoes}>
                <TouchableOpacity 
                    onPress={() => editarContato(item)} 
                    style={estilos.botaoAcao}
                >
                    <MaterialIcons name="edit" size={22} color="#f06292" />
                </TouchableOpacity>
                
                <TouchableOpacity 
                    onPress={() => excluirContato(item.id)} 
                    style={estilos.botaoAcao}
                >
                    <MaterialIcons name="delete-outline" size={22} color="#d81b60" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={estilos.container}>
            <StatusBar barStyle="dark-content" />
            
            <View style={estilos.header}>
                <Text style={estilos.titulo}>Meus Contatos</Text>
                <View style={estilos.linhaDecorativa} />
            </View>

            <FlatList
                data={contatos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                contentContainerStyle={estilos.lista}
                ListEmptyComponent={
                    <View style={estilos.vazioContainer}>
                        <Text style={estilos.vazioTexto}>Sua lista está vazia</Text>
                        <Text style={estilos.vazioSubtexto}>Adicione novos contatos para começar</Text>
                    </View>
                }
            />

            <View style={estilos.footer}>
                <TouchableOpacity 
                    style={estilos.botaoVoltar} 
                    onPress={() => aoNavegar('inicio')}
                >
                    <Ionicons name="arrow-back" size={20} color="#f48fb1" />
                    <Text style={estilos.textoBotaoVoltar}>Voltar</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={estilos.botaoAdicionar} 
                    onPress={() => aoNavegar('cadastroContato')}
                >
                    <Text style={estilos.textoBotaoAdicionar}>Novo Contato</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const estilos = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff9fb',
    },
    header: {
        alignItems: 'center',
        paddingTop: 20,
        paddingBottom: 10,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#d81b60',
        letterSpacing: 0.5,
    },
    linhaDecorativa: {
        width: 40,
        height: 3,
        backgroundColor: '#f06292',
        borderRadius: 2,
        marginTop: 8,
    },
    lista: {
        padding: 20,
        paddingBottom: 100,
    },
    cartao: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#f06292',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#fce4ec',
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatar: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#fce4ec',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    avatarTexto: {
        color: '#d81b60',
        fontSize: 18,
        fontWeight: 'bold',
    },
    textos: {
        flex: 1,
    },
    nome: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#880e4f',
    },
    celular: {
        fontSize: 13,
        color: '#f48fb1',
        marginTop: 2,
    },
    acoes: {
        flexDirection: 'row',
        gap: 5,
    },
    botaoAcao: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: '#fff5f8',
    },
    vazioContainer: {
        alignItems: 'center',
        marginTop: 50,
    },
    vazioTexto: {
        fontSize: 18,
        color: '#ad1457',
        fontWeight: 'bold',
    },
    vazioSubtexto: {
        fontSize: 14,
        color: '#f48fb1',
        marginTop: 5,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#ffffff',
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#fce4ec',
    },
    botaoVoltar: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    textoBotaoVoltar: {
        color: '#f48fb1',
        fontSize: 15,
        fontWeight: 'bold',
        marginLeft: 5,
    },
    botaoAdicionar: {
        backgroundColor: '#f06292',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 18,
        shadowColor: '#d81b60',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    textoBotaoAdicionar: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold',
    }
});