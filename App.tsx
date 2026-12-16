
import React, { useEffect, useState } from 'react';
import {
  StyleSheet, Image, Text, View, ScrollView,
  TouchableOpacity, StatusBar, TextInput, Alert,
  ActivityIndicator
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Perfil = { id: string; nome: string; idade: number };
type Tela = 'perfis' | 'inicio' | 'historias' | 'quiz' | 'versiculos';

const CHAVE = '@pequenos_discipulos:perfis';
const CHAVE_ATIVO = '@pequenos_discipulos:perfil_ativo';

const perguntas = [
  {
    pergunta: 'Quem construiu uma arca para salvar os animais?',
    opcoes: ['Moisés', 'Noé', 'Davi'],
    correta: 1,
  },
  {
    pergunta: 'Quem derrotou o gigante Golias?',
    opcoes: ['Davi', 'Salomão', 'Pedro'],
    correta: 0,
  },
  {
    pergunta: 'Em que cidade Jesus nasceu?',
    opcoes: ['Jerusalém', 'Nazaré', 'Belém'],
    correta: 2,
  },
  {
    pergunta: 'Quem foi engolido por um grande peixe?',
    opcoes: ['Jonas', 'José', 'Abraão'],
    correta: 0,
  },
  {
    pergunta: 'Quantos discípulos Jesus escolheu?',
    opcoes: ['7', '12', '10'],
    correta: 1,
  },
];

const versiculos = [
  {
    texto: 'Tudo posso naquele que me fortalece.',
    referencia: 'Filipenses 4:13',
    explicacao: 'Deus nos dá força para enfrentar os desafios!',
  },
  {
    texto: 'O Senhor é o meu pastor; nada me faltará.',
    referencia: 'Salmos 23:1',
    explicacao: 'Deus cuida de nós com muito amor.',
  },
  {
    texto: 'Amem uns aos outros.',
    referencia: 'João 13:34',
    explicacao: 'Jesus nos ensina a amar e cuidar das pessoas.',
  },
  {
    texto: 'Deixai vir a mim os pequeninos.',
    referencia: 'Mateus 19:14',
    explicacao: 'Jesus ama muito as crianças!',
  },
];

export default function App() {
  const [tela, setTela] = useState<Tela>('perfis');
  const [perfis, setPerfis] = useState<Perfil[]>([]);
  const [perfilAtivo, setPerfilAtivo] = useState<Perfil | null>(null);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [carregando, setCarregando] = useState(true);

  const [numeroPergunta, setNumeroPergunta] = useState(0);
  const [pontos, setPontos] = useState(0);
  const [resposta, setResposta] = useState<number | null>(null);
  const [finalizado, setFinalizado] = useState(false);
  const [numeroVersiculo, setNumeroVersiculo] = useState(0);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await AsyncStorage.getItem(CHAVE);
        const id = await AsyncStorage.getItem(CHAVE_ATIVO);

        if (dados) {
          const lista: Perfil[] = JSON.parse(dados);
          setPerfis(lista);
          const ativo = lista.find(p => p.id === id);
          if (ativo) {
            setPerfilAtivo(ativo);
            setTela('inicio');
          }
        }
      } catch {
        Alert.alert('Ops!', 'Não foi possível carregar os perfis.');
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  async function criarPerfil() {
    const nomeLimpo = nome.trim();
    const idadeNumero = Number(idade);

    if (!nomeLimpo) {
      Alert.alert('Falta o nome', 'Digite o nome da criança.');
      return;
    }
    if (!Number.isInteger(idadeNumero) || idadeNumero < 4 || idadeNumero > 8) {
      Alert.alert('Idade inválida', 'Digite uma idade entre 4 e 8 anos.');
      return;
    }

    const novo = {
      id: Date.now().toString(),
      nome: nomeLimpo,
      idade: idadeNumero,
    };

    const lista = [...perfis, novo];

    try {
      await AsyncStorage.setItem(CHAVE, JSON.stringify(lista));
      setPerfis(lista);
      await selecionarPerfil(novo);
      setNome('');
      setIdade('');
    } catch {
      Alert.alert('Ops!', 'Não foi possível salvar o perfil.');
    }
  }

  async function selecionarPerfil(perfil: Perfil) {
    await AsyncStorage.setItem(CHAVE_ATIVO, perfil.id);
    setPerfilAtivo(perfil);
    setTela('inicio');
  }

     async function excluirPerfil(perfil: Perfil) {
    try {
      const novaLista = perfis.filter(item => item.id !== perfil.id);

      await AsyncStorage.setItem(CHAVE, JSON.stringify(novaLista));
      setPerfis(novaLista);

      if (perfilAtivo?.id === perfil.id) {
        await AsyncStorage.removeItem(CHAVE_ATIVO);
        setPerfilAtivo(null);
        setTela('perfis');
      }
    } catch {
      Alert.alert('Ops!', 'Não foi possível apagar o perfil.');
    }
  }

 

  function iniciarQuiz() {
    setNumeroPergunta(0);
    setPontos(0);
    setResposta(null);
    setFinalizado(false);
    setTela('quiz');
  }

  function responder(opcao: number) {
    if (resposta !== null) return;
    setResposta(opcao);
    if (opcao === perguntas[numeroPergunta].correta) {
      setPontos(p => p + 1);
    }
  }

  function proximaPergunta() {
    if (numeroPergunta === perguntas.length - 1) {
      setFinalizado(true);
    } else {
      setNumeroPergunta(n => n + 1);
      setResposta(null);
    }
  }

  if (carregando) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#355442" />
        <Text style={styles.subtitle}>Preparando nosso cantinho...</Text>
      </View>
    );
  }

  if (tela === 'perfis') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.profileScreen}>
          <Image source={require('./assets/leaozinho.png')} style={styles.bigMascot} resizeMode="contain" />
          <Text style={styles.logo}>Pequenos Discípulos</Text>
          <Text style={styles.greeting}>Quem vai aprender hoje?</Text>
          <Text style={styles.subtitle}>Escolha seu perfil ou cadastre uma criança.</Text>

        {perfis.map(perfil => (
  <View
    key={perfil.id}
    style={styles.profileCard}
  >
    <TouchableOpacity
      style={{ flex: 1 }}
      onPress={() => selecionarPerfil(perfil)}
    >
      <Text style={styles.profileName}>
        🦁 {perfil.nome}
      </Text>
      <Text style={styles.profileAge}>
        {perfil.idade} anos
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      onPress={() => excluirPerfil(perfil)}
      style={{ padding: 8 }}
    >
      <Text style={{ fontSize: 16, color: '#987568' }}>
        🗑
      </Text>
    </TouchableOpacity>
  </View>
))}

         <Text style={styles.sectionTitle}>Novo perfil</Text>

<Text style={{ marginLeft: 20, marginTop: 12, marginBottom: 6, color: '#304536', fontWeight: 'bold' }}>
  Nome da criança
</Text>
<TextInput
  style={styles.input}
  placeholder="Digite o nome"
  value={nome}
  onChangeText={setNome}
/>

<Text style={{ marginLeft: 20, marginTop: 12, marginBottom: 6, color: '#304536', fontWeight: 'bold' }}>
  Idade (de 4 a 8 anos)
</Text>
<TextInput
  style={styles.input}
  placeholder="Digite a idade"
  value={idade}
  onChangeText={setIdade}
  keyboardType="numeric"
/>

          <TouchableOpacity style={styles.createButton} onPress={criarPerfil}>
            <Text style={styles.createButtonText}>Criar perfil</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (tela === 'quiz') {
    const atual = perguntas[numeroPergunta];

    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => setTela('inicio')}>
            <Text style={styles.back}>‹ Voltar ao início</Text>
          </TouchableOpacity>

          <Image source={require('./assets/leaozinho.png')} style={styles.quizMascot} resizeMode="contain" />
          <Text style={styles.logo}>Quiz Bíblico 🎯</Text>

          {finalizado ? (
            <View style={styles.gameCard}>
              <Text style={styles.gameTitle}>Parabéns, {perfilAtivo?.nome}!</Text>
              <Text style={styles.score}>{pontos} de {perguntas.length} acertos!</Text>
              <Text style={styles.gameText}>
                {pontos === 5 ? 'Você acertou todas! Que demais!' : 'Muito bem! Continue aprendendo sobre a Bíblia!'}
              </Text>
              <TouchableOpacity style={styles.createButton} onPress={iniciarQuiz}>
                <Text style={styles.createButtonText}>Jogar novamente</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.secondaryButton} onPress={() => setTela('inicio')}>
                <Text style={styles.secondaryText}>Voltar ao início</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.gameCard}>
              <Text style={styles.progress}>Pergunta {numeroPergunta + 1} de {perguntas.length}</Text>
              <Text style={styles.gameTitle}>{atual.pergunta}</Text>

              {atual.opcoes.map((opcao, i) => {
                const correta = i === atual.correta;
                const escolhida = resposta === i;
                return (
                  <TouchableOpacity
                    key={i}
                    disabled={resposta !== null}
                    style={[
                      styles.answerButton,
                      resposta !== null && correta && styles.correctAnswer,
                      escolhida && !correta && styles.wrongAnswer,
                    ]}
                    onPress={() => responder(i)}
                  >
                    <Text style={styles.answerText}>{opcao}</Text>
                  </TouchableOpacity>
                );
              })}

              {resposta !== null && (
                <>
                  <Text style={styles.feedback}>
                    {resposta === atual.correta ? '🎉 Muito bem! Resposta certa!' : '💛 Quase! Vamos aprender juntos!'}
                  </Text>
                  <TouchableOpacity style={styles.createButton} onPress={proximaPergunta}>
                    <Text style={styles.createButtonText}>
                      {numeroPergunta === perguntas.length - 1 ? 'Ver resultado' : 'Próxima pergunta'}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          )}
        </ScrollView>
      </View>
    );
  }

  if (tela === 'versiculos') {
    const versiculo = versiculos[numeroVersiculo];

    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.content}>
          <TouchableOpacity onPress={() => setTela('inicio')}>
            <Text style={styles.back}>‹ Voltar ao início</Text>
          </TouchableOpacity>
          <Image source={require('./assets/leaozinho.png')} style={styles.quizMascot} resizeMode="contain" />
          <Text style={styles.logo}>Versículos Diários ❤️</Text>
          <View style={styles.verseCard}>
            <Text style={styles.cardLabel}>UMA MENSAGEM DE DEUS</Text>
            <Text style={styles.verse}>{versiculo.texto}</Text>
            <Text style={styles.reference}>{versiculo.referencia}</Text>
          </View>
          <View style={styles.gameCard}>
            <Text style={styles.gameTitle}>O que isso significa?</Text>
            <Text style={styles.gameText}>{versiculo.explicacao}</Text>
          </View>
          <TouchableOpacity
            style={styles.createButton}
            onPress={() => setNumeroVersiculo(n => (n + 1) % versiculos.length)}
          >
            <Text style={styles.createButtonText}>Ler outro versículo</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  
if (tela === 'historias') {
  const historias = [
    {
      titulo: '🌍 A Criação do Mundo',
      texto: 'No começo, não existia nada. Então Deus criou a luz, o céu, a terra, as plantas, o sol, a lua, as estrelas e todos os animais. Por último, criou o homem e a mulher. Deus olhou para tudo o que havia feito e viu que era muito bom!',
      mensagem: 'Deus criou o mundo com amor. Devemos cuidar de toda a criação!'
    },
    {
      titulo: '🚢 A Arca de Noé',
      texto: 'Deus pediu a Noé que construísse uma grande arca. Noé obedeceu e colocou sua família e muitos animais dentro dela. Quando a chuva chegou, todos ficaram protegidos. Depois que as águas baixaram, Deus colocou um lindo arco-íris no céu como sinal de sua promessa.',
      mensagem: 'Noé confiou em Deus e foi obediente. Podemos confiar em Deus também!'
    },
    {
      titulo: '⭐ O Nascimento de Jesus',
      texto: 'Maria e José viajaram até Belém. Lá, nasceu o menino Jesus. Como não havia lugar na hospedaria, ele foi colocado em uma manjedoura. Anjos anunciaram a grande notícia aos pastores, que foram conhecer o bebê. Jesus nasceu para trazer o amor e a esperança de Deus ao mundo.',
      mensagem: 'Jesus é um presente de amor de Deus para todos nós!'
    }
  ];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => setTela('inicio')}
        style={{ padding: 20 }}
      >
        <Text style={styles.back}>‹ Voltar ao início</Text>
      </TouchableOpacity>

      <View style={{ alignItems: 'center', padding: 15 }}>
        <Image
          source={require('./assets/leaozinho.png')}
          style={styles.quizMascot}
          resizeMode="contain"
        />
        <Text style={styles.logo}>Histórias Bíblicas 📖</Text>
        <Text style={styles.subtitle}>
          Vamos conhecer histórias especiais da Bíblia!
        </Text>
      </View>

      <ScrollView>
        {historias.map((historia, index) => (
          <View
            key={index}
            style={{
              backgroundColor: '#FFFFFF',
              marginHorizontal: 20,
              marginBottom: 16,
              padding: 20,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: '#E5EADD'
            }}
          >
            <Text style={styles.cardTitle}>
              {historia.titulo}
            </Text>

            <Text style={{
              color: '#555',
              fontSize: 15,
              lineHeight: 24,
              marginTop: 12
            }}>
              {historia.texto}
            </Text>

            <View style={{
              backgroundColor: '#E5EADD',
              padding: 14,
              borderRadius: 12,
              marginTop: 15
            }}>
              <Text style={{
                color: '#355442',
                fontWeight: 'bold',
                marginBottom: 5
              }}>
                💚 O que aprendemos?
              </Text>
              <Text style={{ color: '#355442', lineHeight: 22 }}>
                {historia.mensagem}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}


          return (
            <View style={styles.container}>
              <StatusBar barStyle="dark-content" />
              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                  <Image
          source={require('./assets/logo-pequenos.png')}
          style={{
            width: 440,
            height: 290,
            alignSelf: 'center',
            resizeMode: 'contain',
            marginBottom: 15,
          }}
        />
          <Text style={styles.greeting}>Olá, {perfilAtivo?.nome}! 👋</Text>
          <Text style={styles.subtitle}>Vamos aprender mais sobre Deus hoje?</Text>
          <TouchableOpacity onPress={() => setTela('perfis')} style={styles.switchButton}>
            <Text style={styles.switchButtonText}>Mudar de criança</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.verseCard}>
          <Text style={styles.cardLabel}>VERSÍCULO DO DIA</Text>
          <Text style={styles.verse}>"Tudo posso naquele que me fortalece."</Text>
          <Text style={styles.reference}>Filipenses 4:13</Text>
        </View>

        <Text style={styles.sectionTitle}>O que vamos aprender hoje?</Text>

        <TouchableOpacity style={styles.storyCard} onPress={() => setTela('historias')}>
          <Text style={styles.icon}>🎬</Text>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Histórias Bíblicas</Text>
            <Text style={styles.cardDescription}>Assista a histórias incríveis da Bíblia.</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.quizCard} onPress={iniciarQuiz}>
          <Text style={styles.icon}>🎯</Text>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Quiz Bíblico</Text>
            <Text style={styles.cardDescription}>Teste seus conhecimentos brincando.</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.verseSmallCard} onPress={() => setTela('versiculos')}>
          <Image source={require('./assets/leaozinho.png')} style={styles.mascot} resizeMode="contain" />
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Versículos Diários</Text>
            <Text style={styles.cardDescription}>Uma mensagem especial de Deus para hoje.</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>Crescendo com Deus, um dia de cada vez ❤️</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF8F2', paddingTop: 45 },
  loading: { flex: 1, backgroundColor: '#FAF8F2', justifyContent: 'center', alignItems: 'center' },
  profileScreen: { padding: 24, alignItems: 'center' },
  content: { padding: 24, paddingBottom: 50 },
  bigMascot: { width: 130, height: 130, marginBottom: 10 },
  quizMascot: { width: 110, height: 110, alignSelf: 'center', marginVertical: 15 },
  header: { padding: 24 },
  logo: { fontSize: 22, fontWeight: 'bold', color: '#355442', marginBottom: 20, textAlign: 'center' },
  greeting: { fontSize: 26, fontWeight: 'bold', color: '#304536' },
  subtitle: { fontSize: 15, color: '#777', marginTop: 8, textAlign: 'center' },
  profileCard: { backgroundColor: '#E5EADD', width: '100%', padding: 18, borderRadius: 18, marginTop: 12, flexDirection: 'row', justifyContent: 'space-between' },
  profileName: { fontSize: 18, fontWeight: 'bold', color: '#304536' },
  profileAge: { fontSize: 14, color: '#777' },
  input: { backgroundColor: '#FFF', width: '100%', padding: 16, borderRadius: 14, marginTop: 12, fontSize: 16, borderWidth: 1, borderColor: '#E5EADD' },
  createButton: { backgroundColor: '#E8873D', width: '100%', padding: 17, borderRadius: 16, alignItems: 'center', marginTop: 16 },
  createButtonText: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  switchButton: { alignSelf: 'flex-start', marginTop: 16, backgroundColor: '#E5EADD', paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12 },
  switchButtonText: { color: '#355442', fontWeight: 'bold' },
  verseCard: { backgroundColor: '#355442', marginHorizontal: 20, padding: 24, borderRadius: 20 },
  cardLabel: { color: '#D9C99B', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  verse: { color: '#FFF', fontSize: 21, fontWeight: '600', marginTop: 18, lineHeight: 30 },
  reference: { color: '#D9C99B', marginTop: 15, fontSize: 14 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#304536', marginHorizontal: 22, marginTop: 32, marginBottom: 16, alignSelf: 'flex-start' },
  storyCard: { backgroundColor: '#EEE7D9', marginHorizontal: 20, marginBottom: 12, padding: 18, borderRadius: 18, flexDirection: 'row', alignItems: 'center' },
  quizCard: { backgroundColor: '#E5EADD', marginHorizontal: 20, marginBottom: 12, padding: 18, borderRadius: 18, flexDirection: 'row', alignItems: 'center' },
  verseSmallCard: { backgroundColor: '#F1E3DA', marginHorizontal: 20, marginBottom: 12, padding: 18, borderRadius: 18, flexDirection: 'row', alignItems: 'center' },
  icon: { fontSize: 30, marginRight: 14 },
  mascot: { width: 65, height: 65, marginRight: 14 },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#304536' },
  cardDescription: { fontSize: 12, color: '#777', marginTop: 5 },
  arrow: { fontSize: 28, color: '#526B55' },
  footer: { textAlign: 'center', color: '#999', marginVertical: 30, fontSize: 12 },
  back: { fontSize: 17, color: '#355442', fontWeight: 'bold', marginBottom: 10 },
  gameCard: { backgroundColor: '#FFF', padding: 22, borderRadius: 20, marginTop: 15, borderWidth: 1, borderColor: '#E5EADD' },
  gameTitle: { fontSize: 22, fontWeight: 'bold', color: '#304536', marginVertical: 15, textAlign: 'center' },
  gameText: { fontSize: 17, color: '#555', lineHeight: 26, textAlign: 'center', marginVertical: 10 },
  progress: { color: '#E8873D', fontWeight: 'bold', textAlign: 'center' },
  answerButton: { backgroundColor: '#E5EADD', padding: 16, borderRadius: 14, marginTop: 12 },
  answerText: { fontSize: 17, color: '#304536', fontWeight: '600', textAlign: 'center' },
  correctAnswer: { backgroundColor: '#B9D9B5' },
  wrongAnswer: { backgroundColor: '#F2C7C1' },
  feedback: { color: '#355442', fontWeight: 'bold', textAlign: 'center', marginTop: 18, fontSize: 16 },
  score: { fontSize: 32, fontWeight: 'bold', color: '#E8873D', textAlign: 'center', margin: 15 },
  secondaryButton: { padding: 15, alignItems: 'center', marginTop: 8 },
  secondaryText: { color: '#355442', fontWeight: 'bold', fontSize: 16 },
});
