import React, { useState, useEffect } from 'react';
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

export default function EditarContato({ contato, aoNavegar }) {
    const [form, setForm] = useState({
        id: '',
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

    useEffect(() => {
        if (contato) {
            setForm({
                id: contato.id,
                nome: contato.nomeCompleto,
                celular: contato.celular,
                email: contato.email,
                cep: contato.cep,
                endereco: contato.endereco,
                bairro: contato.bairro,
                cidade: contato.cidade,
                uf: contato.uf,
                numero: contato.numero,
                complemento: contato.complemento
            });
        }
    }, [contato]);

    const buscarCEP = async (cepInformado) => {
        const valorLimpo = cepInformado.replace(/\D/g, '');
        setForm({ ...form, cep: valorLimpo });

        if (valorLimpo.length === 8) {
            try {
                const resposta = await fetch(`https://viacep.com.br/ws/${valorLimpo}/json/`);
                const dados = await resposta.json();
                if (!dados.erro) {
                    setForm((prev) => ({
                        ...prev,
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

    const salvarAlteracoes = () => {
        try {
            bd.runSync(
                `
          UPDATE contatos SET
            nomeCompleto = ?,
            celular = ?,
            email = ?,
            cep = ?,
            endereco = ?,
            bairro = ?,
            cidade = ?,
            uf = ?,
            numero = ?,
            complemento = ?
          WHERE id = ?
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
                    form.complemento,
                    form.id
                ]
            );

            Alert.alert('Sucesso', 'Contato atualizado com sucesso!');
            aoNavegar('lista');
        } catch (e) {
            Alert.alert('Erro', 'Não foi possível atualizar o contato.');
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
                        <Text style={estilos.titulo}>Editar Contato</Text>
                        <View style={estilos.linhaDecorativa} />
                        <Text style={estilos.subtitulo}>Atualize as informações</Text>
                    </View>

                    <View style={estilos.sessao}>
                        <Text style={estilos.label}>Nome Completo</Text>
                        <TextInput
                            value={form.nome}
                            placeholderTextColor="#f8bbd0"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, nome: t })}
                        />

                        <Text style={estilos.label}>Celular</Text>
                        <TextInput
                            value={form.celular}
                            placeholderTextColor="#f8bbd0"
                            keyboardType="phone-pad"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, celular: t })}
                        />

                        <Text style={estilos.label}>E-mail</Text>
                        <TextInput
                            value={form.email}
                            placeholderTextColor="#f8bbd0"
                            keyboardType="email-address"
                            style={estilos.input}
                            onChangeText={(t) => setForm({ ...form, email: t })}
                        />
                    </View>

                    <View style={estilos.sessao}>
                        <Text style={estilos.label}>Endereço</Text>
                        <TextInput
                            value={form.cep}
                            placeholder="CEP"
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

                        <View style={estilos.row}>
                            <TextInput
                                placeholder="Número"
                                value={form.numero}
                                placeholderTextColor="#f8bbd0"
                                style={[estilos.input, { flex: 0.35 }]}
                                onChangeText={(t) => setForm({ ...form, numero: t })}
                            />
                            <TextInput
                                placeholder="Complemento"
                                value={form.complemento}
                                placeholderTextColor="#f8bbd0"
                                style={[estilos.input, { flex: 0.6 }]}
                                onChangeText={(t) => setForm({ ...form, complemento: t })}
                            />
                        </View>
                    </View>

                    <TouchableOpacity style={estilos.botaoSalvar} onPress={salvarAlteracoes}>
                        <Text style={estilos.textoBotao}>Salvar Alterações</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={estilos.botaoCancelar} onPress={() => aoNavegar('lista')}>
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
        marginBottom: 15,
    },
    label: {
        fontSize: 11,
        color: '#ad1457',
        fontWeight: '700',
        marginBottom: 6,
        marginLeft: 5,
        textTransform: 'uppercase',
        letterSpacing: 1,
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
        marginBottom: 15,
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
        marginBottom: 15,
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
        marginBottom: 15,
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
    }
});