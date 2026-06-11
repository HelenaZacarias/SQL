import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView
} from 'react-native';
import { bd } from '../database/Banco.js';

export default function Login({ aoNavegar }) {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const [tentativas, setTentativas] = useState(0);
    const [estaBloqueado, setEstaBloqueado] = useState(false);

    useEffect(() => {
        if (tentativas >= 3) {
            setEstaBloqueado(true);
            const timer = setTimeout(() => {
                setTentativas(0);
                setEstaBloqueado(false);
            }, 15 * 60 * 1000);
            return () => clearTimeout(timer);
        }
    }, [tentativas]);

    const tentarConectar = () => {
        if (estaBloqueado) {
            Alert.alert('Acesso Bloqueado', 'Tente novamente em 15 minutos.');
            return;
        }

        const busca = bd.getFirstSync(
            'SELECT * FROM usuarios WHERE login = ? AND senha = ?',
            [usuario, senha]
        );

        if (busca) {
            setTentativas(0);
            aoNavegar('inicio');
        } else {
            setTentativas((t) => t + 1);
            Alert.alert('Erro', 'Login ou senha incorretos.');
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
                        <Text style={estilos.titulo}>Sistema de Contato</Text>
                        <View style={estilos.linhaDecorativa} />
                        <Text style={estilos.subtitulo}>Bem-vinda de volta</Text>
                    </View>

                    <View style={estilos.cartao}>
                        <View style={estilos.inputContainer}>
                            <Text style={estilos.label}>Usuário</Text>
                            <TextInput
                                placeholder="Seu nome de usuário"
                                placeholderTextColor="#f8bbd0"
                                style={estilos.input}
                                onChangeText={setUsuario}
                                autoCapitalize="none"
                            />
                        </View>

                        <View style={estilos.inputContainer}>
                            <Text style={estilos.label}>Senha</Text>
                            <TextInput
                                placeholder="Sua senha secreta"
                                placeholderTextColor="#f8bbd0"
                                secureTextEntry
                                style={estilos.input}
                                onChangeText={setSenha}
                            />
                        </View>

                        <TouchableOpacity
                            style={[estilos.botaoConectar, estaBloqueado && estilos.botaoDesabilitado]}
                            onPress={tentarConectar}
                            disabled={estaBloqueado}
                        >
                            <Text style={estilos.textoBotao}>Conectar</Text>
                        </TouchableOpacity>

                        <View style={estilos.linksContainer}>
                            <TouchableOpacity onPress={() => aoNavegar('esqueciSenha')}>
                                <Text style={estilos.link}>Esqueceu a senha?</Text>
                            </TouchableOpacity>

                            <View style={estilos.divisor} />

                            <TouchableOpacity onPress={() => aoNavegar('cadastro')}>
                                <Text style={estilos.linkDestaque}>Criar nova conta</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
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
        padding: 30,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    titulo: {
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
        marginVertical: 10,
    },
    subtitulo: {
        fontSize: 14,
        color: '#f48fb1',
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    cartao: {
        backgroundColor: '#ffffff',
        borderRadius: 30,
        padding: 25,
        shadowColor: '#f06292',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 1,
        borderColor: '#fce4ec',
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        fontSize: 12,
        color: '#ad1457',
        fontWeight: '700',
        marginBottom: 8,
        marginLeft: 5,
        textTransform: 'uppercase',
    },
    input: {
        backgroundColor: '#fff5f8',
        borderWidth: 1,
        borderColor: '#fce4ec',
        borderRadius: 18,
        paddingHorizontal: 18,
        paddingVertical: 14,
        fontSize: 16,
        color: '#880e4f',
    },
    botaoConectar: {
        backgroundColor: '#f06292',
        padding: 18,
        borderRadius: 22,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#d81b60',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    botaoDesabilitado: {
        backgroundColor: '#f8bbd0',
        shadowOpacity: 0,
        elevation: 0,
    },
    textoBotao: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    linksContainer: {
        marginTop: 25,
        alignItems: 'center',
    },
    link: {
        color: '#f48fb1',
        fontSize: 14,
        marginBottom: 15,
    },
    divisor: {
        width: '40%',
        height: 1,
        backgroundColor: '#fce4ec',
        marginBottom: 15,
    },
    linkDestaque: {
        color: '#d81b60',
        fontSize: 15,
        fontWeight: 'bold',
    }
});