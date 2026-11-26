import { useState, useEffect, type FormEvent } from 'react';
import {
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  Lock,
  Trash2,
  CheckCircle2,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import { BlocoContactoEIA } from './FalarConnosco';
import logoAcc from './assets/logo-acc.png';

interface Artigo {
  id: string;
  titulo: string;
  data: string;
  conteudo: string;
}

const firebaseConfig = {
  apiKey: 'AIzaSyDj9g45TrlKxpQMqYkcWX_SxaEl1k57TX4',
  authDomain: 'acc-contabilidade.firebaseapp.com',
  projectId: 'acc-contabilidade',
  storageBucket: 'acc-contabilidade.firebasestorage.app',
  messagingSenderId: '69104588374',
  appId: '1:69104588374:web:9f8db8a7de0eb173228df7',
  measurementId: 'G-C3ELM0ZH6B',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const BG_EDIFICIOS =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80";

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [pin, setPin] = useState('');
  const [articles, setArticles] = useState<Artigo[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'artigos'), orderBy('data', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const arts: Artigo[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data() as Omit<Artigo, 'id'>;
        arts.push({ id: doc.id, ...data });
      });
      setArticles(arts);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (pin === '0000') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setPin('');
    } else {
      alert('PIN Incorreto');
    }
  };

  const publicarArtigo = async (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;
    try {
      await addDoc(collection(db, 'artigos'), {
        titulo: newTitle,
        conteudo: newContent,
        data: new Date().toISOString(),
      });
      setNewTitle('');
      setNewContent('');
      alert('Publicado com sucesso!');
    } catch (error) {
      alert('Erro ao publicar.');
    }
  };

  const apagarArtigo = async (id: string) => {
    if (window.confirm('Tem a certeza?')) {
      await deleteDoc(doc(db, 'artigos', id));
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-slate-950 text-white font-sans antialiased"
    >
      <div className="bg-slate-950 text-slate-300 text-xs py-2 px-6 md:px-10 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span>Sede: Tarrafal · Filial: Praia</span>
          <div className="flex items-center gap-6">
            <span>9 35 42 58 / 9 55 26 28</span>
            <span>acc.acclda@sapo.cv</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 w-full bg-slate-950/95 backdrop-blur border-b border-slate-800 z-50">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-3 flex justify-between items-center gap-4">
          <a href="#top" className="flex items-center gap-0 shrink-0">
            <img
              src={logoAcc}
              alt="ACC"
              className="h-16 md:h-20 w-auto object-contain shrink-0"
            />
            <div className="-ml-3 md:-ml-4 flex flex-col justify-center leading-[1.15] tracking-[0.14em] select-none">
              <p className="text-sm md:text-[15px] uppercase font-extrabold text-white">
                Auditoria
              </p>
              <p className="text-sm md:text-[15px] uppercase font-extrabold text-[#ef4444]">
                Contabilidade
              </p>
              <p className="text-sm md:text-[15px] uppercase font-extrabold text-white">
                Consultoria
              </p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 font-semibold text-sm text-slate-200 shrink-0">
            <a
              href="#vantagens"
              className="hover:text-[#ef4444] transition-colors whitespace-nowrap"
            >
              VANTAGENS
            </a>
            <a
              href="#novidades"
              className="hover:text-[#ef4444] transition-colors whitespace-nowrap"
            >
              NOVIDADES
            </a>
            <a
              href="#contactos"
              className="hover:text-[#ef4444] transition-colors whitespace-nowrap"
            >
              CONTACTOS
            </a>
            <a
              href="#contactos"
              className="bg-[#d32f2f] hover:bg-[#b71c1c] text-white px-4 py-2 rounded font-semibold transition-colors whitespace-nowrap"
            >
              Falar Connosco
            </a>
          </nav>
        </div>
      </header>

      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${BG_EDIFICIOS}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/80 to-slate-950/90" />

        <div className="relative z-10 py-24 md:py-32 px-6 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight text-white">
            O seu negócio tem números?
          </h2>
          <h3 className="text-2xl md:text-4xl font-bold text-[#ef4444] mb-8">
            Está a dar-lhes a devida atenção?
          </h3>
          <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            Deixe a contabilidade connosco e dedique-se ao que faz melhor:{' '}
            <strong className="text-white">fazer o seu negócio crescer!</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contactos"
              className="bg-[#d32f2f] hover:bg-[#b71c1c] text-white font-semibold px-7 py-3.5 rounded transition-colors"
            >
              Pedir Apoio Contabilístico
            </a>
            <a
              href="#vantagens"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded border border-white/25 transition-colors"
            >
              Ver Vantagens
            </a>
          </div>
        </div>
      </section>

      <section
        id="vantagens"
        className="relative py-20 bg-slate-950 border-y border-slate-800 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('${BG_EDIFICIOS}')` }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div className="flex items-center gap-6 bg-slate-900/85 p-6 rounded-lg border border-slate-800">
            <CheckCircle2 className="w-14 h-14 text-[#d32f2f] shrink-0" />
            <div>
              <h4 className="text-xl font-black uppercase text-white">
                Poupe Dinheiro
              </h4>
              <p className="text-slate-300">Otimização fiscal rigorosa</p>
            </div>
          </div>
          <div className="flex items-center gap-6 bg-slate-900/85 p-6 rounded-lg border border-slate-800">
            <Clock className="w-14 h-14 text-[#d32f2f] shrink-0" />
            <div>
              <h4 className="text-xl font-black uppercase text-white">
                Poupe Tempo
              </h4>
              <p className="text-slate-300">Mais tempo para a sua gestão</p>
            </div>
          </div>
          <div className="flex items-center gap-6 bg-slate-900/85 p-6 rounded-lg border border-slate-800">
            <TrendingUp className="w-14 h-14 text-[#d32f2f] shrink-0" />
            <div>
              <h4 className="text-xl font-black uppercase text-white">
                Decida com Confiança
              </h4>
              <p className="text-slate-300">
                Com base em informações reais e atuais
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 bg-slate-900/85 p-6 rounded-lg border border-slate-800">
            <ShieldAlert className="w-14 h-14 text-[#d32f2f] shrink-0" />
            <div>
              <h4 className="text-xl font-black uppercase text-white">
                Evite Surpresas
              </h4>
              <p className="text-slate-300">
                Prazos e obrigações cumpridos a 100%
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 bg-slate-950 border-b border-slate-800 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('${BG_EDIFICIOS}')` }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="relative h-64 rounded-lg overflow-hidden shadow-md border border-slate-700">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-slate-950/60 flex items-center justify-center p-4">
              <span className="text-white font-bold text-lg tracking-wide text-center">
                Aconselhamento Rigoroso
              </span>
            </div>
          </div>

          <div className="relative h-64 rounded-lg overflow-hidden shadow-md border border-slate-700">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-slate-950/60 flex items-center justify-center p-4">
              <span className="text-white font-bold text-lg tracking-wide text-center">
                Acompanhamento Contínuo
              </span>
            </div>
          </div>

          <div className="relative h-64 rounded-lg overflow-hidden shadow-md border border-slate-700">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-slate-950/60 flex items-center justify-center p-4">
              <span className="text-white font-bold text-lg tracking-wide text-center">
                Soluções à Medida
              </span>
            </div>
          </div>
        </div>
      </section>

      <section
        id="novidades"
        className="relative py-20 bg-slate-950 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('${BG_EDIFICIOS}')` }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center mb-12 border-b border-slate-800 pb-4">
            <h3 className="text-3xl font-black uppercase text-[#ef4444]">
              Novidades
            </h3>
            {isAdmin && (
              <button
                onClick={() => setIsAdmin(false)}
                className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded text-sm"
              >
                Sair
              </button>
            )}
          </div>

          {isAdmin && (
            <form
              onSubmit={publicarArtigo}
              className="bg-slate-900/90 p-6 border border-[#d32f2f]/60 rounded-lg mb-12 flex flex-col gap-4"
            >
              <input
                type="text"
                placeholder="Título"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-slate-950 border border-slate-800 p-3 rounded text-white"
                required
              />
              <textarea
                placeholder="Conteúdo..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="bg-slate-950 border border-slate-800 p-3 rounded h-32 text-white"
                required
              />
              <button
                type="submit"
                className="bg-[#d32f2f] hover:bg-[#b71c1c] text-white font-bold py-3 rounded transition-colors"
              >
                PUBLICAR
              </button>
            </form>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {articles.length === 0 ? (
              <p className="text-slate-400 italic">
                Nenhum artigo publicado ainda. Faça login no rodapé para publicar.
              </p>
            ) : (
              articles.map((artigo) => (
                <div
                  key={artigo.id}
                  className="bg-slate-900/85 p-6 border border-slate-800 rounded-lg relative"
                >
                  {isAdmin && (
                    <button
                      onClick={() => apagarArtigo(artigo.id)}
                      className="absolute top-4 right-4 text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                  <h4 className="text-xl font-bold mb-2 text-white">
                    {artigo.titulo}
                  </h4>
                  <p className="text-sm text-[#ef4444] font-semibold mb-4">
                    {new Date(artigo.data).toLocaleDateString('pt-PT')}
                  </p>
                  <p className="text-slate-300 whitespace-pre-wrap">
                    {artigo.conteudo}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section
        id="contactos"
        className="relative py-20 bg-slate-950 border-t border-slate-800 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('${BG_EDIFICIOS}')` }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="bg-slate-900/85 p-8 border border-slate-800 rounded-lg">
            <h4 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
              <MapPin className="text-[#ef4444]" /> Sede - Tarrafal
            </h4>
            <p className="flex items-center gap-3 mb-3 text-slate-300">
              <Phone className="text-[#ef4444] w-5 h-5" /> 9 35 42 58 / 9 55 26 28
            </p>
            <p className="flex items-center gap-3 mb-3 text-slate-300">
              <Phone className="text-[#ef4444] w-5 h-5" /> 266 10 60
            </p>
            <p className="flex items-center gap-3 text-slate-300">
              <Mail className="text-[#ef4444] w-5 h-5" /> acc.acclda@sapo.cv
            </p>
          </div>
          <div className="bg-slate-900/85 p-8 border border-slate-800 rounded-lg">
            <h4 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
              <MapPin className="text-[#ef4444]" /> Filial - Praia
            </h4>
            <p className="flex items-center gap-3 mb-3 text-slate-300">
              <Phone className="text-[#ef4444] w-5 h-5" /> 9 35 42 58 / 9 55 26 28
            </p>
            <p className="flex items-center gap-3 text-slate-300">
              <Mail className="text-[#ef4444] w-5 h-5" /> acc.acclda@sapo.cv
            </p>
          </div>
        </div>
      </section>

      <footer className="relative bg-slate-950 text-slate-300 py-10 border-t border-slate-800 text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url('${BG_EDIFICIOS}')` }}
        />
        <div className="absolute inset-0 bg-slate-950/80" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 [&_div]:!bg-slate-900/85 [&_div]:!border-slate-800 [&_input]:!bg-slate-950/90 [&_input]:!border-slate-700 [&_input]:!text-white [&_textarea]:!bg-slate-950/90 [&_textarea]:!border-slate-700 [&_textarea]:!text-white [&_select]:!bg-slate-950/90 [&_select]:!border-slate-700 [&_select]:!text-white">
          <BlocoContactoEIA />

          <p className="text-slate-400 text-sm mt-8">
            © {new Date().getFullYear()} ACC - Auditoria, Contabilidade e
            Consultoria.
          </p>
        </div>

        {!isAdmin && (
          <div className="relative z-10">
            <div className="fixed bottom-6 right-6 z-40">
              <button onClick={() => setShowAdminLogin(!showAdminLogin)}>
                <Lock className="w-5 h-5 text-slate-400 hover:text-white" />
              </button>
              {showAdminLogin && (
                <form
                  onSubmit={handleLogin}
                  className="absolute bottom-8 right-0 bg-slate-900 p-4 flex gap-2 rounded border border-slate-700 shadow-lg"
                >
                  <input
                    type="password"
                    placeholder="PIN"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="bg-slate-950 text-white p-2 w-24 text-center border border-slate-700 rounded"
                  />
                  <button
                    type="submit"
                    className="bg-[#d32f2f] text-white px-4 font-bold rounded"
                  >
                    OK
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </footer>
    </div>
  );
}