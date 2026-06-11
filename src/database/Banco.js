import * as SQLite from 'expo-sqlite';

export const bd = SQLite.openDatabaseSync('autenticacao.db');

export const inicializarBanco = () => {
    try {
        // Tabela de Usuários (Login/Segurança)
        bd.execSync(`
            CREATE TABLE IF NOT EXISTS usuarios (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT,
                login TEXT UNIQUE,
                senha TEXT,
                perguntaSeguranca TEXT,
                respostaSeguranca TEXT
            );
        `);

        // Tabela de Contatos
        bd.execSync(`
            CREATE TABLE IF NOT EXISTS contatos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nomeCompleto TEXT,
                celular TEXT,
                email TEXT,
                cep TEXT,
                endereco TEXT,
                bairro TEXT,
                cidade TEXT,
                uf TEXT,
                numero TEXT,
                complemento TEXT
            );
        `);

        console.log('Banco de dados inicializado com sucesso!');

        // Verificar se há usuários
        const count = bd.getFirstSync('SELECT COUNT(*) as total FROM usuarios');
        console.log('Usuários no banco:', count.total);

    } catch (error) {
        console.error('Erro ao inicializar banco:', error);
    }
};

// Método para buscar um registro
export const getFirstSync = (sql, params = []) => {
    try {
        const statement = bd.prepareSync(sql);
        const result = statement.executeSync(params);
        const rows = result.getAllSync();
        statement.finalizeSync();
        return rows[0] || null;
    } catch (error) {
        console.error('Erro no getFirstSync:', error);
        return null;
    }
};

// Método para buscar todos os registros
export const getAllSync = (sql, params = []) => {
    try {
        const statement = bd.prepareSync(sql);
        const result = statement.executeSync(params);
        const rows = result.getAllSync();
        statement.finalizeSync();
        return rows;
    } catch (error) {
        console.error('Erro no getAllSync:', error);
        return [];
    }
};

// Método para executar comandos (INSERT, UPDATE, DELETE)
export const runSync = (sql, params = []) => {
    try {
        const statement = bd.prepareSync(sql);
        const result = statement.executeSync(params);
        statement.finalizeSync();
        return result;
    } catch (error) {
        console.error('Erro no runSync:', error);
        throw error;
    }
};