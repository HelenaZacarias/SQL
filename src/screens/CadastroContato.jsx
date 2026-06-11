import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { bd } from '../database/Banco.js';

export default function CadastroContato({ aoNavegar }) {
    const [form, setForm] = useState({
        nome: '',
        celular: '',
        email: '',
        cep: '',
        endereco: '',
        bairro: '',
        cidade: '',
        uf: '',
        numero: '',
        complemento: ''
    });

    const buscarCEP = async (cepInformado) => {
        const valorLimpo = cepInformado.replace(/\D/g, '');
        setForm({ ...form, cep: valorLimpo });

        if (valorLimpo.length === 8) {
            try {
                const resposta = await fetch(`https://viacep.com.br/ws/${valorLimpo}/json/`);
                const dados = await resposta.json();

                if (dados.erro) {
                    Alert.alert('Erro', 'CEP não encontrado.');
                } else {
                    setForm((prev) => ({
                        ...prev,
                        cep: valorLimpo,
                        endereco: dados.logradouro,
                        bairro: dados.bairro,
                        cidade: dados.localidade,
                        uf: dados.uf
                    }));
                }
            } catch (error) {
                Alert.alert('Erro', 'Falha ao buscar CEP.');
            }
        }
    };

    const salvarContato = () => {
        if (!form.nome || !form.celular || !form.cep) {
            Alert.alert('Atenção', 'Por favor, preencha os campos obrigatórios.');
            return;
        }

        try {
            bd.runSync(
                `
          INSERT INTO contatos
          (nomeCompleto, celular, email, cep, endereco, bairro, cidade, uf, numero, complemento)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
                [
                    form.nome,
                    form.celular,
                    form.email,
                    form.cep,
                    form.endereco,
                    form.bairro,
                    form.cidade,
                    form.uf,
                    form.numero,
                    form.complemento
                ]
            );

            Alert.alert('Sucesso', 'Contato cadastrado com sucesso!');
            aoNavegar('inicio');
        } catch (e) {
            Alert.alert('Erro', 'Falha ao salvar no banco de dados.');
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
                        <Text style={estilos.titulo}>Novo Contato</Text>
                        <View style={estilos.linhaDecorativa} />
                        <Text style={estilos.subtitulo}>Preencha os dados abaixo</Text>
                    </View>

                    <View style={estilos.sessao}>
                        <Text style={estilos.label}>Dados Pessoais</Text>
                        <TextInput
                            placeholder="Nome Completo"
                            placeholderTextColor="#f8bbd0"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, nome: t })}
                        />
                        <TextInput
                            placeholder="Celular"
                            placeholderTextColor="#f8bbd0"
                            keyboardType="phone-pad"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, celular: t })}
                        />
                        <TextInput
                            placeholder="E-mail"
                            placeholderTextColor="#f8bbd0"
                            keyboardType="email-address"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, email: t })}
                        />
                    </View>

                    <View style={estilos.sessao}>
                        <Text style={estilos.label}>Endereço</Text>
                        <TextInput
                            placeholder="CEP (somente números)"
                            placeholderTextColor="#f8bbd0"
                            keyboardType="numeric"
                            maxLength={8}
                            style={estilos.inputCep}
                            onChangeText={buscarCEP}
                        />

                        <TextInput
                            placeholder="Endereço"
                            value={form.endereco}
                            style={estilos.inputDesabilitado}
                            editable={false}
                        />

                        <TextInput
                            placeholder="Bairro"
                            value={form.bairro}
                            style={estilos.inputDesabilitado}
                            editable={false}
                        />

                        <View style={estilos.row}>
                            <TextInput
                                placeholder="Cidade"
                                value={form.cidade}
                                style={[estilos.inputDesabilitado, { flex: 0.7 }]}
                                editable={false}
                            />
                            <TextInput
                                placeholder="UF"
                                value={form.uf}
                                style={[estilos.inputDesabilitado, { flex: 0.25 }]}
                                editable={false}
                            />
                        </View>

                        <TextInput
                            placeholder="Número"
                            placeholderTextColor="#f8bbd0"
                            keyboardType="numeric"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, numero: t })}
                        />
                        <TextInput
                            placeholder="Complemento"
                            placeholderTextColor="#f8bbd0"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, complemento: t })}
                        />
                    </View>

                    <TouchableOpacity style={estilos.botaoSalvar} onPress={salvarContato}>
                        <Text style={estilos.textoBotao}>Cadastrar Contato</Text>
                    </TouchableOpacity>

                    {/* Corrigido: Certifique-se de que 'inicio' é a rota correta para a sua tela inicial */}
                    <TouchableOpacity style={estilos.botaoCancelar} onPress={() => aoNavegar('inicio')}>
                        <Text style={estilos.textoBotaoCancelar}>Cancelar</Text>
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
        padding: 25,
        paddingTop: 40,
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
        textTransform: 'uppercase',
        letterSpacing: 2,
    },
    sessao: {
        marginBottom: 20,
    },
    label: {
        fontSize: 12,
        color: '#ad1457',
        fontWeight: '700',
        marginBottom: 10,
        marginLeft: 5,
        textTransform: 'uppercase',
    },
    input: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#fce4ec',
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 15,
        color: '#880e4f',
        marginBottom: 12,
        shadowColor: '#f06292',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    inputCep: {
        backgroundColor: '#fff0f6',
        borderWidth: 1.5,
        borderColor: '#f8bbd0',
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 15,
        color: '#880e4f',
        marginBottom: 12,
    },
    inputDesabilitado: {
        backgroundColor: '#fdf2f7',
        borderWidth: 1,
        borderColor: '#fce4ec',
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 15,
        color: '#c2185b',
        marginBottom: 12,
        opacity: 0.8,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    botaoSalvar: {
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
    botaoCancelar: {
        marginTop: 15,
        padding: 10,
        alignItems: 'center',
    },
    textoBotaoCancelar: {
        color: '#f48fb1',
        fontSize: 14,
        fontWeight: '600',
        textDecorationLine: 'underline',
    }
});