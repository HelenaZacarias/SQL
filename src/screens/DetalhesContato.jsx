import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    Dimensions,
    Platform
} from 'react-native';
import * as Linking from 'expo-linking';
import {
    FontAwesome,
    MaterialIcons,
    Ionicons
} from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function DetalhesContato({ contato, aoNavegar }) {
    if (!contato) return null;

    const abrirLigacao = () => Linking.openURL(`tel:${contato.celular}`);
    const abrirSMS = () => Linking.openURL(`sms:${contato.celular}`);
    const abrirEmail = () => Linking.openURL(`mailto:${contato.email}`);

    const abrirWhatsApp = () => {
        const celularLimpo = contato.celular.replace(/\D/g, '');
        const url = `whatsapp://send?phone=55${celularLimpo}`;
        Linking.openURL(url).catch(() => {
            Alert.alert('Erro', 'WhatsApp não encontrado.');
        });
    };

    return (
        <ScrollView style={estilos.tela} contentContainerStyle={estilos.scrollContent}>
            <View style={estilos.header}>
                <Text style={estilos.titulo}>Detalhes do Contato</Text>
                <View style={estilos.linhaDecorativa} />
            </View>

            <View style={estilos.cartao}>
                <View style={estilos.secao}>
                    <Text style={estilos.label}>Nome Completo</Text>
                    <Text style={estilos.infoNome}>{contato.nomeCompleto}</Text>
                </View>

                <View style={estilos.secao}>
                    <Text style={estilos.label}>E-mail</Text>
                    <View style={estilos.linhaAcao}>
                        <Text style={estilos.info} numberOfLines={1}>{contato.email}</Text>
                        <TouchableOpacity onPress={abrirEmail} style={estilos.botaoIconePrincipal}>
                            <MaterialIcons name="email" size={24} color="#ffffff" />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={estilos.secao}>
                    <Text style={estilos.label}>Celular</Text>
                    <View style={estilos.linhaAcao}>
                        <Text style={estilos.info}>{contato.celular}</Text>
                        <View style={estilos.grupoIcones}>
                            <TouchableOpacity onPress={abrirLigacao} style={[estilos.botaoIcone, { backgroundColor: '#fce4ec' }]}>
                                <Ionicons name="call" size={22} color="#d81b60" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={abrirWhatsApp} style={[estilos.botaoIcone, { backgroundColor: '#fce4ec' }]}>
                                <FontAwesome name="whatsapp" size={22} color="#d81b60" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={abrirSMS} style={[estilos.botaoIcone, { backgroundColor: '#fce4ec' }]}>
                                <MaterialIcons name="chat" size={22} color="#d81b60" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                <View style={estilos.secao}>
                    <Text style={estilos.label}>Localização</Text>
                    <View style={estilos.containerEndereco}>
                        <Text style={estilos.infoEndereco}>
                            {contato.endereco}, {contato.numero}{'\n'}
                            {contato.bairro}{'\n'}
                            {contato.cidade} - {contato.uf}{'\n'}
                            CEP: {contato.cep}
                        </Text>
                    </View>
                </View>
            </View>

            <TouchableOpacity style={estilos.botaoVoltar} onPress={() => aoNavegar('lista')}>
                <Text style={estilos.textoBotaoVoltar}>Voltar para a Lista</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const estilos = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#fff9fb',
    },
    scrollContent: {
        padding: 25,
        paddingTop: 50,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    titulo: {
        fontSize: 24,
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
    secao: {
        marginBottom: 20,
    },
    label: {
        fontSize: 11,
        color: '#f48fb1',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        marginBottom: 6,
        marginLeft: 2,
    },
    infoNome: {
        fontSize: 22,
        color: '#880e4f',
        fontWeight: 'bold',
    },
    info: {
        fontSize: 16,
        color: '#ad1457',
        flex: 1,
    },
    linhaAcao: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff5f8',
        padding: 12,
        borderRadius: 15,
        marginTop: 4,
    },
    botaoIconePrincipal: {
        backgroundColor: '#f06292',
        padding: 8,
        borderRadius: 12,
        marginLeft: 10,
    },
    grupoIcones: {
        flexDirection: 'row',
        gap: 8,
    },
    botaoIcone: {
        padding: 8,
        borderRadius: 12,
    },
    containerEndereco: {
        backgroundColor: '#fff5f8',
        padding: 15,
        borderRadius: 15,
        marginTop: 4,
    },
    infoEndereco: {
        fontSize: 15,
        color: '#ad1457',
        lineHeight: 22,
    },
    botaoVoltar: {
        marginTop: 30,
        backgroundColor: '#fce4ec',
        padding: 16,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#f8bbd0',
    },
    textoBotaoVoltar: {
        color: '#d81b60',
        fontSize: 15,
        fontWeight: 'bold',
    }
});