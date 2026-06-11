import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';
import { bd } from '../database/Banco.js';

export default function EsqueciSenha({ aoNavegar }) {
    const [login, setLogin] = useState('');
    const [user, setUser] = useState(null);
    const [resposta, setResposta] = useState('');
    const [novaSenha, setNovaSenha] = useState('');

    const buscar = () => {
        const dados = bd.getFirstSync(
            'SELECT * FROM usuarios WHERE login = ?',
            [login]
        );

        if (dados) {
            setUser(dados);
        } else {
            Alert.alert('Erro', 'Login não encontrado.');
        }
    };

    const trocarSenha = () => {
        if (resposta === user.respostaSeguranca) {
            bd.runSync(
                'UPDATE usuarios SET senha = ? WHERE id = ?',
                [novaSenha, user.id]
            );
            Alert.alert('Sucesso', 'Senha atualizada com sucesso!');
            aoNavegar('login');
        } else {
            Alert.alert('Erro', 'Resposta incorreta.');
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <ScrollView contentContainerStyle={estilos.scrollContainer}>
                <View style={estilos.container}>
                    <View style={estilos.header}>
                        <Text style={estilos.titulo}>Recuperar Senha</Text>
                        <View style={estilos.linhaDecorativa} />
                        <Text style={estilos.subtitulo}>
                            {!user ? 'Informe seu login para começar' : 'Responda sua pergunta de segurança'}
                        </Text>
                    </View>

                    <View style={estilos.cartao}>
                        {!user ? (
                            <View style={estilos.sessao}>
                                <Text style={estilos.label}>Seu Login</Text>
                                <TextInput
                                    placeholder="Digite seu nome de usuário"
                                    placeholderTextColor="#f8bbd0"
                                    style={estilos.input}
                                    onChangeText={setLogin}
                                />
                                <TouchableOpacity style={estilos.botaoPrincipal} onPress={buscar}>
                                    <Text style={estilos.textoBotao}>Verificar Login</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={estilos.sessao}>
                                <Text style={estilos.label}>Pergunta de Segurança</Text>
                                <View style={estilos.containerPergunta}>
                                    <Text style={estilos.textoPergunta}>{user.perguntaSeguranca}</Text>
                                </View>

                                <Text style={estilos.label}>Sua Resposta</Text>
                                <TextInput
                                    placeholder="Digite sua resposta secreta"
                                    placeholderTextColor="#f8bbd0"
                                    style={estilos.input}
                                    onChangeText={setResposta}
                                />

                                <Text style={estilos.label}>Nova Senha</Text>
                                <TextInput
                                    placeholder="Crie uma nova senha"
                                    placeholderTextColor="#f8bbd0"
                                    secureTextEntry
                                    style={estilos.input}
                                    onChangeText={setNovaSenha}
                                />

                                <TouchableOpacity style={estilos.botaoPrincipal} onPress={trocarSenha}>
                                    <Text style={estilos.textoBotao}>Alterar Senha</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>

                    <TouchableOpacity style={estilos.botaoVoltar} onPress={() => aoNavegar('login')}>
                        <Text style={estilos.textoBotaoVoltar}>Voltar para o Login</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const estilos = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: '#fff9fb',
    },
    container: {
        flex: 1,
        padding: 25,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    titulo: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#d81b60',
        letterSpacing: 1,
    },
    linhaDecorativa: {
        width: 50,
        height: 3,
        backgroundColor: '#f06292',
        borderRadius: 2,
        marginVertical: 8,
    },
    subtitulo: {
        fontSize: 14,
        color: '#f48fb1',
        textAlign: 'center',
        lineHeight: 20,
    },
    cartao: {
        backgroundColor: '#ffffff',
        borderRadius: 25,
        padding: 20,
        shadowColor: '#f06292',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
        borderWidth: 1,
        borderColor: '#fce4ec',
    },
    sessao: {
        width: '100%',
    },
    label: {
        fontSize: 11,
        color: '#ad1457',
        fontWeight: '700',
        marginBottom: 8,
        marginLeft: 5,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    input: {
        backgroundColor: '#fff5f8',
        borderWidth: 1,
        borderColor: '#fce4ec',
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 15,
        color: '#880e4f',
        marginBottom: 20,
    },
    containerPergunta: {
        backgroundColor: '#fdf2f7',
        padding: 15,
        borderRadius: 15,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#f06292',
    },
    textoPergunta: {
        fontSize: 16,
        color: '#ad1457',
        fontStyle: 'italic',
    },
    botaoPrincipal: {
        backgroundColor: '#f06292',
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#d81b60',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    botaoVoltar: {
        marginTop: 25,
        padding: 10,
        alignItems: 'center',
    },
    textoBotaoVoltar: {
        color: '#f48fb1',
        fontSize: 14,
        fontWeight: '600',
        textDecorationLine: 'underline',
    }
});