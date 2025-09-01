import { Link } from 'react-router-dom'
import { FaShieldAlt, FaUsers, FaBookOpen, FaChild, FaLanguage, FaDumbbell } from 'react-icons/fa'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[--color-primary-50] via-white to-[--color-surface-alt]">
        {/* Formas geométricas decorativas */}
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-gradient-to-bl from-[--color-primary]/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 sm:w-60 sm:h-60 lg:w-80 lg:h-80 bg-gradient-to-tr from-[--color-primary]/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/3 w-16 h-16 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-gradient-to-r from-[--color-primary]/20 to-transparent rounded-full blur-xl animate-pulse"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid gap-10 lg:grid-cols-2 items-center relative z-10">
          <div>
            <h1 className="heading text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight">
              Educação com <span className="text-primary">valores</span>, excelência e propósito
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink/80">
              Desde cedo, formando cidadãos responsáveis e preparados para os desafios do futuro,
              com uma proposta pedagógica acolhedora e foco no desenvolvimento integral.
            </p>
            <div className="mt-6 sm:mt-8 flex items-center gap-3">
              <Link to="/login" className="px-4 py-2 sm:px-5 sm:py-3 rounded-md bg-primary text-white font-semibold shadow-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base">
                Acessar Portal
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1200&auto=format&fit=crop"
              alt="Sala de aula com alunos aprendendo"
              loading="lazy"
              width={1200}
              height={900}
              className="aspect-[4/3] w-full object-cover rounded-2xl shadow-2xl border-4 border-white"
            />
            <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl bg-primary/20 backdrop-blur-sm border border-white/50 shadow-lg"></div>
          </div>
        </div>
      </section>

      {/* Faixa inspiracional */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[--color-primary-100] via-[--color-primary-50] to-[--color-surface-alt]">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
          <div className="rounded-2xl border border-primary/20 bg-white/80 backdrop-blur-sm p-6 sm:p-8 text-center shadow-lg">
            <p className="text-ink/70 text-xs sm:text-sm font-medium">Filipenses 4:13</p>
            <p className="script mt-2 text-ink font-semibold text-xl sm:text-2xl lg:text-3xl">"Tudo posso naquele que me fortalece"</p>
          </div>
        </div>
      </section>

      {/* Métricas */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-3">
          {[
            { n: '25+', d: 'anos de atuação' },
            { n: '1.200+', d: 'alunos impactados' },
            { n: '30+', d: 'turmas por ano' },
          ].map((s) => (
            <div key={s.d} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl transform group-hover:scale-105 transition-all duration-300"></div>
              <div className="relative rounded-2xl border border-primary/20 bg-white p-6 sm:p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{s.n}</div>
                <div className="text-ink/80 font-medium text-sm sm:text-base">{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Diferenciais */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[--color-primary-50] via-white to-[--color-surface-alt]">
        <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-primary/5 to-transparent rounded-full blur-3xl"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-4">Nossos Diferenciais</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <FaShieldAlt className="text-4xl" />,
                title: "Segurança e acolhimento",
                description: "Ambientes monitorados e turmas reduzidas para atenção personalizada.",
                color: "from-primary/10 to-primary/20"
              },
              {
                icon: <FaUsers className="text-4xl" />,
                title: "Metodologia ativa",
                description: "Aluno no centro do aprendizado, desenvolvendo competências essenciais.",
                color: "from-[--color-primary-50]/50 to-primary/20"
              },
              {
                icon: <FaBookOpen className="text-4xl" />,
                title: "Valores sólidos",
                description: "Formação ética e socioemocional em parceria com a família.",
                color: "from-[--color-surface-alt]/50 to-primary/20"
              }
            ].map((item, index) => (
              <div key={index} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl transform group-hover:scale-105 transition-all duration-300`}></div>
                <div className="relative rounded-2xl border border-primary/20 bg-white/90 backdrop-blur-sm p-6 sm:p-8 hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl">
                  <div className="text-primary mb-4 sm:mb-6 text-3xl sm:text-4xl">{item.icon}</div>
                  <h3 className="font-bold text-ink text-lg sm:text-xl mb-3 sm:mb-4">{item.title}</h3>
                  <p className="text-ink/80 leading-relaxed text-sm sm:text-base">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contatos */}
      <section className="relative overflow-hidden bg-white" id="contato">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-4">Contatos e Matrículas</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-[--color-primary-50] to-white p-6 sm:p-8 shadow-lg">
              <p className="text-ink/80 mb-4 sm:mb-6 text-sm sm:text-base">Entre em contato para mais informações ou solicitar matrícula.</p>
              <ul className="space-y-2 sm:space-y-3 text-ink text-sm sm:text-base">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Email: contato@institutosemear.edu.br
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Telefone: (31) 0000-0000
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  WhatsApp: (31) 9 0000-0000
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  Endereço: Rua Exemplo, 123 - Belo Horizonte/MG
                </li>
              </ul>
            </div>
            
            <form className="rounded-2xl border border-primary/20 bg-white p-6 sm:p-8 shadow-lg">
              <div className="grid gap-4 sm:gap-6">
                <input 
                  className="h-10 sm:h-12 rounded-lg border border-primary/20 px-3 sm:px-4 outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 text-sm sm:text-base" 
                  placeholder="Seu nome" 
                />
                <input 
                  className="h-10 sm:h-12 rounded-lg border border-primary/20 px-3 sm:px-4 outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 text-sm sm:text-base" 
                  placeholder="Seu e-mail" 
                />
                <textarea 
                  className="min-h-24 sm:min-h-32 rounded-lg border border-primary/20 px-3 sm:px-4 py-2 sm:py-3 outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 text-sm sm:text-base" 
                  placeholder="Mensagem" 
                ></textarea>
                <button 
                  type="button" 
                  className="h-10 sm:h-12 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base"
                >
                  Enviar Mensagem
                </button>
              </div>
            </form>
          </div>
          
          <div className="mt-12 sm:mt-16">
            <h3 className="heading text-xl sm:text-2xl font-semibold text-ink text-center mb-6 sm:mb-8">Aulas Extracurriculares</h3>
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: <FaLanguage />, title: "Inglês (Aula Bilíngue)" },
                { icon: <FaChild />, title: "Balé" },
                { icon: <FaDumbbell />, title: "Ginástica Artística" }
              ].map((item, index) => (
                <div key={index} className="rounded-xl border border-primary/20 bg-white p-4 sm:p-6 flex items-center gap-3 sm:gap-4 hover:shadow-lg transition-all duration-300 group">
                  <div className="text-primary text-xl sm:text-2xl group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <span className="font-medium text-ink text-sm sm:text-base">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[--color-primary-100] via-[--color-primary-50] to-[--color-surface-alt]">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
          <div className="rounded-3xl border border-primary/20 bg-white/90 backdrop-blur-sm p-8 sm:p-12 text-center shadow-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-ink mb-4">Pronto para conhecer o Instituto Semear?</h3>
            <p className="text-base sm:text-lg text-ink/80 mb-6 sm:mb-8">Agende uma visita ou inicie a matrícula do seu filho(a) hoje mesmo.</p>
            <a 
              href="/#contato" 
              className="inline-block px-6 py-3 sm:px-8 sm:py-4 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
            >
              Agendar Visita
            </a>
          </div>
        </div>
      </section>

      {/* História */}
      <section className="relative overflow-hidden bg-white" id="historia">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid gap-8 sm:gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-4 sm:mb-6">Nossa História</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-full mb-6 sm:mb-8"></div>
            <p className="text-ink/80 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              O Instituto Semear nasceu com a missão de proporcionar uma educação que vá além do conteúdo acadêmico,
              promovendo o desenvolvimento ético, moral e socioemocional de cada aluno.
            </p>
            <p className="text-ink/80 text-base sm:text-lg leading-relaxed">
              Com metodologia ativa e uma abordagem acolhedora, colocamos o estudante no centro do processo de aprendizagem, 
              em parceria com as famílias.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"
              alt="Crianças felizes em sala de aula"
              loading="lazy"
              width={1200}
              height={900}
              className="rounded-2xl w-full aspect-[4/3] object-cover shadow-2xl border-4 border-white"
            />
            <div className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-2xl bg-primary/20 backdrop-blur-sm border border-white/50 shadow-lg"></div>
          </div>
        </div>
      </section>

      {/* Segurança */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[--color-primary-50] via-white to-[--color-surface-alt]" id="seguranca">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid gap-8 sm:gap-12 lg:grid-cols-2 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1200&auto=format&fit=crop"
              alt="Controle de acesso e segurança na escola"
              loading="lazy"
              width={1200}
              height={900}
              className="rounded-2xl w-full aspect-[4/3] object-cover shadow-2xl border-4 border-white"
            />
            <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-2xl bg-primary/20 backdrop-blur-sm border border-white/50 shadow-lg"></div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-4 sm:mb-6">Segurança e Acolhimento</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-full mb-6 sm:mb-8"></div>
            <ul className="space-y-3 sm:space-y-4 text-base sm:text-lg text-ink/80">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                Ambientes monitorados e controle de acesso rigoroso
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                Protocolos de segurança e primeiros socorros
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                Equipe treinada para acolhimento e bem-estar
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Proposta Pedagógica */}
      <section className="relative overflow-hidden bg-white" id="proposta">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-4">Proposta Pedagógica</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid gap-6 sm:gap-8 grid-cols-1 lg:grid-cols-3">
            {[
              {
                title: "Metodologia Ativa",
                description: "Aluno no centro do aprendizado com projetos e resolução de problemas.",
                icon: "🎯"
              },
              {
                title: "Valores e Competências",
                description: "Desenvolvimento ético, socioemocional e competências essenciais.",
                icon: "💎"
              },
              {
                title: "Parceria com a Família",
                description: "Comunicação próxima e trabalho compartilhado no desenvolvimento do aluno.",
                icon: "🤝"
              }
            ].map((item, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl transform group-hover:scale-105 transition-all duration-300"></div>
                <div className="relative rounded-2xl border border-primary/20 bg-white p-6 sm:p-8 hover:shadow-xl transition-all duration-300 shadow-lg">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{item.icon}</div>
                  <h3 className="font-bold text-ink text-lg sm:text-xl mb-3 sm:mb-4">{item.title}</h3>
                  <p className="text-ink/80 leading-relaxed text-sm sm:text-base">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[--color-primary-50] via-white to-[--color-surface-alt]">
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative z-10">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="heading text-2xl sm:text-3xl font-bold text-ink mb-4">Depoimentos de Pais</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid gap-6 sm:gap-8 grid-cols-1 lg:grid-cols-3">
            {[
              {
                quote: 'Minha filha ama a escola! Vemos evolução acadêmica e emocional.',
                name: 'Ana Paula, mãe da Júlia',
                avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
              },
              {
                quote: 'Ambiente acolhedor e cristão, professores dedicados e atenciosos.',
                name: 'Carlos Eduardo, pai do Miguel',
                avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
              },
              {
                quote: 'A proposta pedagógica é excelente e a comunicação com a escola é clara.',
                name: 'Fernanda, mãe da Laura',
                avatar: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=200&auto=format&fit=crop',
              },
            ].map((t, index) => {
              const borderColors = [
                'border-l-4 border-l-blue-500',
                'border-l-4 border-l-green-500', 
                'border-l-4 border-l-purple-500'
              ];
              const shadowColors = [
                'shadow-blue-200',
                'shadow-green-200',
                'shadow-purple-200'
              ];
              
              return (
                <figure key={t.name} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl transform group-hover:scale-105 transition-all duration-300"></div>
                  <div className={`relative rounded-2xl border border-primary/20 bg-white p-6 sm:p-8 hover:shadow-xl transition-all duration-300 shadow-lg ${borderColors[index]} ${shadowColors[index]}`}>
                    <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                      <img src={t.avatar} alt={t.name} className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover border-2 border-primary/20" />
                      <figcaption className="font-semibold text-ink text-sm sm:text-base">{t.name}</figcaption>
                    </div>
                    <blockquote className="text-ink/80 text-base sm:text-lg leading-relaxed italic">"{t.quote}"</blockquote>
                  </div>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Infraestrutura */}
      <section className="relative overflow-hidden bg-white" id="infraestrutura">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-ink mb-4">Nossa Infraestrutura</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[ 
              'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=900&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=900&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=900&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=900&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=900&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=900&auto=format&fit=crop',
            ].map((src, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <img 
                  src={src} 
                  loading="lazy" 
                  width={900} 
                  height={675} 
                  className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extracurriculares */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[--color-primary-50] via-white to-[--color-surface-alt]" id="extracurriculares">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 to-transparent rounded-full blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-ink mb-4">Aulas Extracurriculares</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Inglês (Aula Bilíngue)",
                description: "Aulas três vezes por semana, com foco em fluência e vivências reais.",
                icon: "🌍"
              },
              {
                title: "Artes Marciais",
                description: "Disciplina, respeito e coordenação motora desenvolvidos de forma lúdica.",
                icon: "🥋"
              },
              {
                title: "Ginástica Artística",
                description: "Fortalecimento muscular, consciência corporal e autonomia.",
                icon: "🤸"
              }
            ].map((item, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl transform group-hover:scale-105 transition-all duration-300"></div>
                <div className="relative rounded-2xl border border-primary/20 bg-white p-8 hover:shadow-xl transition-all duration-300 shadow-lg">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-bold text-ink text-xl mb-4">{item.title}</h3>
                  <p className="text-ink/80 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

