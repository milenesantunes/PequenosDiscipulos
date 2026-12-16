CREATE TABLE IF NOT EXISTS historias (
    id INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL,
    referencia TEXT NOT NULL,
    conteudo TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS versiculos (
    id INTEGER PRIMARY KEY,
    referencia TEXT NOT NULL,
    texto TEXT NOT NULL,
    explicacao TEXT
);

CREATE TABLE IF NOT EXISTS perguntas (
    id INTEGER PRIMARY KEY,
    pergunta TEXT NOT NULL,
    opcoes TEXT NOT NULL,
    correta INTEGER NOT NULL
);