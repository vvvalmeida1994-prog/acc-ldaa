import React from 'react';

const CHAVE_IA_GROQ = 'COLA_AQUI_A_TUA_CHAVE_GROQ'; // Obtida grátis em console.groq.com
const EMAIL_ACC = 'acc.acclda@sapo.cv';

export function BlocoContactoEIA() {
  const [enviado, setEnviado] = React.useState(false);
  const [erroEmail, setErroEmail] = React.useState(false);
  const [aEnviar, setAEnviar] = React.useState(false);

  const [perguntaIA, setPerguntaIA] = React.useState('');
  const [respostaIA, setRespostaIA] = React.useState('');
  const [aPensarIA, setAPensarIA] = React.useState(false);

  const enviarEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErroEmail(false);
    setEnviado(false);
    setAEnviar(true);

    const form = e.currentTarget;
    const dados = new FormData(form);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL_ACC}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(dados.entries())),
      });

      if (res.ok) {
        setEnviado(true);
        form.reset();
      } else {
        setErroEmail(true);
      }
    } catch {
      setErroEmail(true);
    } finally {
      setAEnviar(false);
    }
  };

  const perguntarIA = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!perguntaIA.trim()) return;

    setAPensarIA(true);
    setRespostaIA('');

    try {
      const res = await fetch(
        'https://api.groq.com/openai/v1/chat/completions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${CHAVE_IA_GROQ}`,
          },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [
              {
                role: 'system',
                content:
                  'És o assistente virtual da ACC (Auditoria, Contabilidade e Consultoria em Cabo Verde). Responde de forma curta, profissional e direta em português.',
              },
              { role: 'user', content: perguntaIA },
            ],
            max_tokens: 250,
          }),
        }
      );

      const dados = await res.json();
      setRespostaIA(
        dados.choices?.[0]?.message?.content ||
          'Não foi possível responder agora. Envie-nos uma mensagem abaixo.'
      );
    } catch {
      setRespostaIA(
        'Erro de ligação. Utilize o formulário de contacto abaixo.'
      );
    } finally {
      setAPensarIA(false);
    }
  };

  const caixa: React.CSSProperties = {
    backgroundColor: '#0a0a0a',
    border: '1px solid #dc2626',
    borderRadius: '12px',
    padding: '24px',
    color: '#ffffff',
    maxWidth: '680px',
    margin: '24px auto',
  };

  const label: React.CSSProperties = {
    display: 'block',
    color: '#ffffff',
    fontWeight: 600,
    fontSize: '14px',
  };

  const input: React.CSSProperties = {
    width: '100%',
    backgroundColor: '#141414',
    color: '#ffffff',
    border: '1px solid #333333',
    borderRadius: '8px',
    padding: '12px',
    marginTop: '6px',
    marginBottom: '16px',
    fontSize: '15px',
    boxSizing: 'border-box',
  };

  const botao: React.CSSProperties = {
    backgroundColor: '#dc2626',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    padding: '12px 24px',
    fontWeight: 'bold',
    fontSize: '15px',
    cursor: 'pointer',
    textTransform: 'uppercase',
  };

  return (
    <div id="contactos" style={{ padding: '20px 16px' }}>
      {/* SECÇÃO 1: RESPOSTAS RÁPIDAS COM IA */}
      <div style={caixa}>
        <h3
          style={{ color: '#ffffff', marginBottom: '12px', fontSize: '20px' }}
        >
          Assistente Rápido <span style={{ color: '#dc2626' }}>ACC (IA)</span>
        </h3>
        <form onSubmit={perguntarIA}>
          <input
            type="text"
            value={perguntaIA}
            onChange={(e) => setPerguntaIA(e.target.value)}
            placeholder="Tire uma dúvida rápida sobre contabilidade, impostos ou abertura de empresa..."
            style={input}
            required
          />
          <button type="submit" disabled={aPensarIA} style={botao}>
            {aPensarIA ? 'A RESPONDER...' : 'PERGUNTAR AGORA'}
          </button>
        </form>
        {respostaIA && (
          <div
            style={{
              marginTop: '16px',
              padding: '14px',
              backgroundColor: '#141414',
              borderLeft: '3px solid #dc2626',
              color: '#ffffff',
              borderRadius: '6px',
              lineHeight: 1.5,
            }}
          >
            {respostaIA}
          </div>
        )}
      </div>

      {/* SECÇÃO 2: FALAR CONNOSCO (ENVIA DIRETO PARA acc.acclda@sapo.cv) */}
      <div style={caixa}>
        <h3
          style={{ color: '#ffffff', marginBottom: '18px', fontSize: '20px' }}
        >
          Falar <span style={{ color: '#dc2626' }}>Connosco</span>
        </h3>

        <form onSubmit={enviarEmail}>
          <input
            type="hidden"
            name="_subject"
            value="Novo pedido de contacto - ACC"
          />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" style={{ display: 'none' }} />

          <label style={label}>
            Nome completo
            <input
              type="text"
              name="Nome"
              placeholder="Ex.: João Silva"
              style={input}
              required
            />
          </label>

          <label style={label}>
            Contacto (Telefone / WhatsApp ou E-mail)
            <input
              type="text"
              name="Contacto"
              placeholder="Ex.: +238 999 00 00 ou cliente@exemplo.cv"
              style={input}
              required
            />
          </label>

          <label style={label}>
            Morada / Localidade
            <input
              type="text"
              name="Morada"
              placeholder="Ex.: Tarrafal de Santiago / Cidade da Praia"
              style={input}
              required
            />
          </label>

          <label style={label}>
            Precisa de qual serviço?
            <select
              name="Servico pretendido"
              defaultValue=""
              style={input}
              required
            >
              <option value="" disabled style={{ color: '#999999' }}>
                Selecione um serviço...
              </option>
              <option value="Contabilidade e Fiscalidade">
                Contabilidade e Fiscalidade
              </option>
              <option value="Auditoria">Auditoria</option>
              <option value="Consultoria de Gestão e Financeira">
                Consultoria de Gestão e Financeira
              </option>
              <option value="Abertura / Formalização de Empresa">
                Abertura / Formalização de Empresa
              </option>
              <option value="Outro assunto">Outro assunto</option>
            </select>
          </label>

          <label style={label}>
            Mensagem / Detalhes
            <textarea
              name="Mensagem"
              placeholder="Descreva o que precisa..."
              rows={4}
              style={input}
              required
            />
          </label>

          <button type="submit" disabled={aEnviar} style={botao}>
            {aEnviar ? 'A ENVIAR...' : 'ENVIAR MENSAGEM'}
          </button>

          {enviado && (
            <p style={{ color: '#ffffff', marginTop: '14px', fontWeight: 500 }}>
              Mensagem enviada com sucesso! Entraremos em contacto brevemente.
            </p>
          )}
          {erroEmail && (
            <p style={{ color: '#ef4444', marginTop: '14px', fontWeight: 500 }}>
              Não foi possível enviar agora. Tenta novamente.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}