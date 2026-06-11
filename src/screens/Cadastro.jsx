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
    ScrollView,
    ActivityIndicator
} from 'react-native';
import { bd } from '../database/Banco.js';

export default function Login({ aoNavegar }) {
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');
    const [tentativas, setTentativas] = useState(0);
    const [estaBloqueado, setEstaBloqueado] = useState(false);
    const [carregando, setCarregando] = useState(false);
    const [usuariosCadastrados, setUsuariosCadastrados] = useState([]);

    // Carregar lista de usuários para debug
    useEffect(() => {
        listarUsuarios();
    }, []);

    useEffect(() => {
        if (tentativas >= 3) {
            setEstaBloqueado(true);
            Alert.alert(
                'Acesso Bloqueado',
                'Muitas tentativas incorretas. Aguarde 15 minutos para tentar novamente.'
            );
            const timer = setTimeout(() => {
                setTentativas(0);
                setEstaBloqueado(false);
                Alert.alert('Acesso Liberado', 'Você já pode tentar fazer login novamente.');
            }, 15 * 60 * 1000);
            return () => clearTimeout(timer);
        }
    }, [tentativas]);

    const listarUsuarios = () => {
        try {
            const todos = bd.getAllSync('SELECT id, login, nome FROM usuarios');
            setUsuariosCadastrados(todos || []);
            console.log('Usuários cadastrados:', todos);
        } catch (error) {
            console.error('Erro ao listar usuários:', error);
        }
    };

    const tentarConectar = async () => {
        if (!usuario.trim()) {
            Alert.alert('Erro', 'Por favor, digite seu usuário.');
            return;
        }

        if (!senha.trim()) {
            Alert.alert('Erro', 'Por favor, digite sua senha.');
            return;
        }

        if (estaBloqueado) {
            Alert.alert('Acesso Bloqueado', 'Tente novamente em 15 minutos.');
            return;
        }

        setCarregando(true);

        try {
            if (!bd) {
                Alert.alert('Erro', 'Banco de dados não disponível.');
                setCarregando(false);
                return;
            }

            console.log(`Tentando login com usuário: "${usuario}", senha: "${senha}"`);

            // TENTATIVA 1: Busca exata
            let busca = bd.getFirstSync(
                'SELECT * FROM usuarios WHERE login = ? AND senha = ?',
                [usuario.trim(), senha]
            );

            // TENTATIVA 2: Se não encontrou, tenta com case insensitive
            if (!busca) {
                console.log('Tentando busca case insensitive...');
                busca = bd.getFirstSync(
                    "SELECT * FROM usuarios WHERE LOWER(login) = LOWER(?) AND senha = ?",
                    [usuario.trim(), senha]
                );
            }

            console.log('Resultado da busca:', busca);

            if (busca && busca.id) {
                // Login bem sucedido
                setTentativas(0);
                Alert.alert(
                    'Sucesso',
                    `Bem-vindo(a), ${busca.nome || usuario}!`,
                    [
                        {
                            text: 'OK',
                            onPress: () => {
                                console.log('Navegando para inicio');
                                if (aoNavegar) {
                                    aoNavegar('inicio');
                                } else {
                                    Alert.alert('Erro', 'Função de navegação não disponível');
                                }
                            }
                        }
                    ]
                );
            } else {
                // Login falhou - mostra diagnóstico
                const novasTentativas = tentativas + 1;
                setTentativas(novasTentativas);
                const tentativasRestantes = 3 - novasTentativas;

                // Verifica se o usuário existe
                const usuarioExiste = bd.getFirstSync(
                    'SELECT * FROM usuarios WHERE login = ?',
                    [usuario.trim()]
                );

                let mensagemErro = `Usuário ou senha incorretos.\n\nTentativas restantes: ${tentativasRestantes}`;

                if (!usuarioExiste) {
                    mensagemErro = `Usuário "${usuario}" não encontrado.\n\nTentativas restantes: ${tentativasRestantes}`;
                } else if (usuarioExiste && usuarioExiste.senha !== senha) {
                    mensagemErro = `Senha incorreta para o usuário "${usuario}".\n\nTentativas restantes: ${tentativasRestantes}`;
                }

                Alert.alert('Erro de Login', mensagemErro);
                setSenha('');
            }
        } catch (error) {
            console.error('Erro no login:', error);
            Alert.alert(
                'Erro',
                `Ocorreu um erro ao tentar fazer login: ${error.message}`
            );
        } finally {
            setCarregando(false);
        }
    };

    const testarBanco = () => {
        try {
            console.log('=== DIAGNÓSTICO DO BANCO ===');

            // Verificar se o banco existe
            if (!bd) {
                Alert.alert('Erro', 'Banco de dados não inicializado!');
                return;
            }

            // Verificar tabelas
            const tabelas = bd.getAllSync(
                "SELECT name FROM sqlite_master WHERE type='table'"
            );
            console.log('Tabelas encontradas:', tabelas);

            // Verificar tabela usuarios especificamente
            const tabelaUsuarios = bd.getFirstSync(
                "SELECT name FROM sqlite_master WHERE type='table' AND name='usuarios'"
            );

            if (!tabelaUsuarios) {
                Alert.alert(
                    'Erro no Banco',
                    'Tabela "usuarios" não encontrada!\n\nExecute o schema.sql primeiro.'
                );
                return;
            }

            // Contar usuários
            const count = bd.getFirstSync('SELECT COUNT(*) as total FROM usuarios');
            const usuarios = bd.getAllSync('SELECT id, login, nome, senha FROM usuarios');

            console.log('Usuários:', usuarios);

            let mensagem = `✅ Tabela de usuários encontrada!\n\n`;
            mensagem += `📊 Total de usuários: ${count.total}\n\n`;

            if (usuarios && usuarios.length > 0) {
                mensagem += `👥 Usuários cadastrados:\n`;
                usuarios.forEach((u, index) => {
                    mensagem += `${index + 1}. ${u.login} (${u.nome})\n`;
                });
                mensagem += `\n💡 Dica: Use um desses logins para testar.`;
            } else {
                mensagem += `⚠️ Nenhum usuário cadastrado!\n\n`;
                mensagem += `👉 Clique em "Criar nova conta" para se cadastrar.`;
            }

            Alert.alert('Diagnóstico do Banco', mensagem);

        } catch (error) {
            console.error('Erro ao testar banco:', error);
            Alert.alert('Erro', `Não foi possível acessar o banco de dados: ${error.message}`);
        }
    };

    const criarUsuarioTeste = () => {
        Alert.alert(
            'Criar Usuário Teste',
            'Deseja criar um usuário de teste para facilitar o login?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Criar',
                    onPress: () => {
                        try {
                            bd.runSync(
                                `INSERT INTO usuarios (nome, login, senha, perguntaSeguranca, respostaSeguranca) 
                                 VALUES (?, ?, ?, ?, ?)`,
                                ['Usuário Teste', 'teste', '123', 'Pergunta teste', 'Resposta teste']
                            );
                            Alert.alert('Sucesso', 'Usuário teste criado!\nLogin: teste\nSenha: 123');
                            listarUsuarios();
                        } catch (error) {
                            Alert.alert('Erro', `Não foi possível criar: ${error.message}`);
                        }
                    }
                }
            ]
        );
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
        >
            <ScrollView
                contentContainerStyle={estilos.scrollContainer}
                keyboardShouldPersistTaps="handled"
            >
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
                                value={usuario}
                                autoCapitalize="none"
                                editable={!carregando}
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
                                value={senha}
                                editable={!carregando}
                                onSubmitEditing={tentarConectar}
                            />
                        </View>

                        {carregando ? (
                            <ActivityIndicator size="large" color="#f06292" style={estilos.loader} />
                        ) : (
                            <TouchableOpacity
                                style={[
                                    estilos.botaoConectar,
                                    estaBloqueado && estilos.botaoDesabilitado
                                ]}
                                onPress={tentarConectar}
                                disabled={estaBloqueado || carregando}
                            >
                                <Text style={estilos.textoBotao}>Conectar</Text>
                            </TouchableOpacity>
                        )}

                        {tentativas > 0 && !estaBloqueado && (
                            <Text style={estilos.textoTentativas}>
                                Tentativas: {tentativas}/3
                            </Text>
                        )}

                        {estaBloqueado && (
                            <Text style={estilos.textoBloqueio}>
                                ⏱️ Acesso bloqueado por 15 minutos
                            </Text>
                        )}

                        <View style={estilos.linksContainer}>
                            <TouchableOpacity
                                onPress={() => aoNavegar('esqueciSenha')}
                                disabled={carregando}
                            >
                                <Text style={estilos.link}>Esqueceu a senha?</Text>
                            </TouchableOpacity>

                            <View style={estilos.divisor} />

                            <TouchableOpacity
                                onPress={() => aoNavegar('cadastro')}
                                disabled={carregando}
                            >
                                <Text style={estilos.linkDestaque}>Criar nova conta</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Botões de diagnóstico */}
                        <TouchableOpacity
                            style={estilos.botaoTeste}
                            onPress={testarBanco}
                        >
                            <Text style={estilos.textoBotaoTeste}>🔍 Diagnosticar Banco</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[estilos.botaoTeste, { marginTop: 8 }]}
                            onPress={criarUsuarioTeste}
                        >
                            <Text style={estilos.textoBotaoTeste}>➕ Criar Usuário Teste</Text>
                        </TouchableOpacity>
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
    loader: {
        marginTop: 20,
    },
    textoTentativas: {
        textAlign: 'center',
        color: '#f48fb1',
        fontSize: 12,
        marginTop: 10,
    },
    textoBloqueio: {
        textAlign: 'center',
        color: '#d81b60',
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 10,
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
    },
    botaoTeste: {
        marginTop: 12,
        padding: 10,
        backgroundColor: '#fce4ec',
        borderRadius: 10,
        alignItems: 'center',
    },
    textoBotaoTeste: {
        color: '#ad1457',
        fontSize: 12,
        fontWeight: '600',
    },
});