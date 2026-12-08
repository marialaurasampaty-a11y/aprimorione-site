// Pasta onde o site mora. Vazio = os arquivos estão ao lado (teste local).
// No site publicado, o index.html e o atividade.html definem window.RAIZ.
const RAIZ = window.RAIZ || ''
// Quantos cartões cada módulo mostra antes do "Ver mais" (deixa a página leve no celular).
const VISIVEIS = 8

// Progresso guardado no próprio aparelho (não há login).
const CHAVE = 'pequenos-anatomistas:feitas'

function lerFeitas() {
  try { return new Set(JSON.parse(localStorage.getItem(CHAVE) || '[]')) } catch { return new Set() }
}
function gravarFeitas(set) {
  try { localStorage.setItem(CHAVE, JSON.stringify([...set])) } catch {}
}

// Lista plana, na ordem, com o módulo de cada atividade.
const TODAS = []
for (const m of window.MODULOS) for (const [id, titulo] of m.atividades) TODAS.push({ id, titulo, modulo: m })
const TOTAL = TODAS.length
// Os bônus ficam fora da conta das 45: cada um tem o progresso dele.
const BONUS = window.BONUS || []
const DOS_BONUS = []
for (const m of BONUS) for (const [id, titulo] of m.atividades) DOS_BONUS.push({ id, titulo, modulo: m, bonus: true })

function recado(feitas) {
  if (feitas === 0) return 'Vamos começar a aventura pelo corpo humano? 🚀'
  if (feitas === TOTAL) return 'Você completou tudo! Você é um verdadeiro anatomista! 🏆'
  const p = feitas / TOTAL
  if (p < 0.25) return 'Ótimo começo! Continue assim! 🌟'
  if (p < 0.5) return 'Você está indo muito bem! 💪'
  if (p < 0.75) return 'Já passou da metade! Incrível! 🎉'
  return 'Falta pouquinho para terminar! 🥳'
}

function esc(t) {
  return String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
}

function confete() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const cores = ['#E8474F', '#FFD23F', '#7C5CE0', '#2BA8A0', '#FF7AA8', '#7DD3FC', '#F28C28']
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('div')
    c.className = 'confete'
    c.style.left = Math.random() * 100 + 'vw'
    c.style.background = cores[i % cores.length]
    c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'
    c.style.animationDelay = Math.random() * 0.4 + 's'
    document.body.appendChild(c)
    setTimeout(() => c.remove(), 3800)
  }
}

function avisar(texto) {
  let el = document.querySelector('.parabens')
  if (!el) {
    el = document.createElement('div')
    el.className = 'parabens'
    el.setAttribute('role', 'status')
    document.body.appendChild(el)
  }
  el.textContent = texto
  el.classList.add('mostrar')
  clearTimeout(avisar.t)
  avisar.t = setTimeout(() => el.classList.remove('mostrar'), 2600)
}

/* ---------------- página inicial ---------------- */
function montarInicio() {
  const feitas = lerFeitas()
  const n = TODAS.filter((a) => feitas.has(a.id)).length
  document.querySelector('#feitas').textContent = `${n} de ${TOTAL}`
  document.querySelector('#recado').textContent = recado(n)
  requestAnimationFrame(() => { document.querySelector('#barra').style.width = (n / TOTAL) * 100 + '%' })

  const proxima = TODAS.find((a) => !feitas.has(a.id)) || TODAS[0]
  const continuar = document.querySelector('#continuar')
  continuar.href = `${RAIZ}atividade.html?id=${proxima.id}`
  continuar.textContent = n === 0 ? '▶ Começar' : n === TOTAL ? '🔁 Ver de novo' : '▶ Continuar de onde parei'

  const desenharModulo = (m, bonus) => {
    const feitasNoModulo = m.atividades.filter(([id]) => feitas.has(id)).length
    const largura = m.largura || 612
    const altura = m.altura || 792
    return `
      <section class="modulo ${bonus ? 'modulo-bonus' : ''}" style="--cor:${m.cor}" aria-labelledby="m-${m.id}">
        <div class="modulo-cabeca">
          <div class="modulo-emoji" aria-hidden="true">${m.emoji}</div>
          <div>
            ${bonus ? `<span class="rotulo-bonus">🎁 ${esc(m.rotulo)}</span>` : ''}
            <h2 id="m-${m.id}">${esc(m.titulo)}</h2>
            <p>${esc(m.descricao)}</p>
          </div>
          <span class="modulo-conta">${feitasNoModulo}/${m.atividades.length} ${feitasNoModulo === m.atividades.length ? '⭐' : ''}</span>
        </div>
        ${bonus && m.pdfCompleto ? `<a class="botao claro baixar-bonus" href="${RAIZ}${m.pdfCompleto}" download>⬇ Baixar o ${esc(m.rotulo.toLowerCase())} completo</a>` : ''}
        <div class="grade">
          ${m.atividades.map(([id, titulo], i) => `
            <a class="cartao ${feitas.has(id) ? 'feito' : ''} ${i >= VISIVEIS ? 'extra' : ''}" href="${RAIZ}atividade.html?id=${id}" data-busca="${esc(normalizar(`${titulo} ${m.titulo} ${(window.PALAVRAS || {})[id] || ''}`))}">
              <img src="${RAIZ}miniaturas/${id}.webp" alt="" loading="lazy" decoding="async" width="${largura}" height="${altura}" style="aspect-ratio:${largura}/${altura}">
              <span class="selo" aria-hidden="true">✓</span>
              <div class="nome"><span class="numero">${bonus ? 'Página' : 'Atividade'} ${i + 1}</span>${esc(titulo)}${feitas.has(id) ? '<span class="sr-only"> (feita)</span>' : ''}</div>
            </a>`).join('')}
        </div>
        ${m.atividades.length > VISIVEIS ? `<button type="button" class="ver-mais" data-modulo="${m.id}" aria-expanded="false">Ver mais ${m.atividades.length - VISIVEIS} ${bonus ? 'páginas' : 'atividades'} ▾</button>` : ''}
      </section>`
  }

  document.querySelector('#modulos').innerHTML =
    window.MODULOS.map((m) => desenharModulo(m, false)).join('') +
    (BONUS.length ? `
      <div class="bonus-faixa" id="bonus">
        <span aria-hidden="true">🎁</span>
        <div><h2>Seus bônus</h2><p>Presentes para continuar aprendendo. Eles não entram na conta das 45 atividades.</p></div>
      </div>` + BONUS.map((m) => desenharModulo(m, true)).join('') : '')

  document.querySelector('#zerar').onclick = () => {
    if (confirm('Apagar todo o progresso deste aparelho e começar do zero?')) {
      gravarFeitas(new Set())
      montarInicio()
    }
  }

  // "Ver mais": cada módulo mostra só os primeiros cartões até a pessoa pedir o resto.
  document.querySelectorAll('.ver-mais').forEach((botao) => {
    botao.onclick = () => {
      const modulo = botao.closest('.modulo')
      const aberto = modulo.classList.toggle('aberto')
      botao.setAttribute('aria-expanded', String(aberto))
      const resto = modulo.querySelectorAll('.cartao.extra').length
      botao.textContent = aberto ? 'Mostrar menos ▴' : `Ver mais ${resto} ${modulo.classList.contains('modulo-bonus') ? 'páginas' : 'atividades'} ▾`
      if (!aberto) modulo.scrollIntoView({ block: 'start', behavior: 'smooth' })
    }
  })

  const campo = document.querySelector('#busca')
  campo.oninput = () => filtrar(campo.value)
  document.querySelector('#limpar-busca').onclick = () => { campo.value = ''; filtrar(''); campo.focus() }
  filtrar(campo.value)
}

/* ---------------- busca ---------------- */
// Sem acento e em minúsculas: "coracao" acha "Coração".
function normalizar(t) {
  return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

// Cada palavra digitada tem de achar o começo de alguma palavra do cartão.
// Palavras longas perdem o finalzinho, para "pulmao" achar "pulmões" e "olho" achar "olhos".
function filtrar(texto) {
  const termos = normalizar(texto).split(/[^a-z0-9]+/).filter(Boolean)
    .map((t) => (t.length >= 5 ? t.slice(0, -2) : t))
  const buscando = termos.length > 0
  let achados = 0
  document.querySelectorAll('#modulos .cartao').forEach((c) => {
    const palavras = c.dataset.busca.split(/[^a-z0-9]+/)
    // Palavra curta (como "pé") precisa ser a palavra inteira, senão "pe" acharia "pele" e "peito".
    const combina = !buscando || termos.every((t) => palavras.some((p) => (t.length <= 2 ? p === t || p === t + 's' : p.startsWith(t))))
    c.hidden = !combina
    if (combina) achados++
  })
  document.querySelectorAll('#modulos .modulo').forEach((m) => {
    m.hidden = buscando && !m.querySelector('.cartao:not([hidden])')
  })
  const faixa = document.querySelector('.bonus-faixa')
  if (faixa) faixa.hidden = buscando && !document.querySelector('.modulo-bonus:not([hidden])')
  document.querySelector('#limpar-busca').hidden = !buscando
  const aviso = document.querySelector('#resultado-busca')
  aviso.hidden = !buscando
  aviso.textContent = !buscando ? ''
    : achados === 0 ? `Nenhuma atividade com "${texto.trim()}". Tente outra palavra, como coração, ossos ou pulmões.`
    : achados === 1 ? '1 atividade encontrada' : `${achados} atividades encontradas`
  document.body.classList.toggle('buscando', buscando)
}

/* ---------------- tela da atividade ---------------- */
function montarAtividade() {
  const id = new URLSearchParams(location.search).get('id')
  const ehBonus = DOS_BONUS.some((a) => a.id === id)
  // No bônus, Anterior/Próxima andam só dentro daquele bônus; nas atividades, pelas 45.
  const lista = ehBonus ? DOS_BONUS.filter((a) => a.modulo === DOS_BONUS.find((b) => b.id === id).modulo) : TODAS
  const i = lista.findIndex((a) => a.id === id)
  if (i < 0) { location.replace(RAIZ + 'index.html'); return }
  const a = lista[i]
  const m = a.modulo
  const anterior = lista[i - 1]
  const proxima = lista[i + 1]
  const posNoModulo = m.atividades.findIndex(([x]) => x === id) + 1
  const textoTerminei = m.verbo ? `${m.verbo} ✓` : 'Terminei! ✓'

  document.title = `${a.titulo} · Pequenos Anatomistas`
  document.body.style.setProperty('--cor', m.cor)
  if (ehBonus) document.querySelector('.voltar').href = RAIZ + 'index.html#bonus'
  const folha = document.querySelector('#folha')
  if (m.largura) { folha.width = m.largura; folha.height = m.altura }
  document.querySelectorAll('[data-etiqueta]').forEach((el) => { el.textContent = `${ehBonus ? '🎁 ' + m.rotulo : m.emoji + ' ' + m.titulo} · ${posNoModulo}/${m.atividades.length}` })
  document.querySelectorAll('[data-titulo]').forEach((el) => { el.textContent = a.titulo })
  document.querySelectorAll('[data-descricao]').forEach((el) => { el.textContent = ehBonus ? `${m.titulo}: ${m.descricao}` : m.descricao })
  const img = document.querySelector('#folha')
  img.src = `${RAIZ}paginas/${id}.webp`
  img.alt = `Folha da atividade: ${a.titulo}`
  document.querySelectorAll('[data-pdf]').forEach((el) => {
    el.href = `${RAIZ}pdf/${id}.pdf`
    el.setAttribute('download', `pequenos-anatomistas-${id}.pdf`)
  })

  const navegar = (el, alvo, rotulo) => {
    if (alvo) { el.href = `${RAIZ}atividade.html?id=${alvo.id}`; el.removeAttribute('aria-disabled') }
    else { el.removeAttribute('href'); el.setAttribute('aria-disabled', 'true') }
    el.textContent = rotulo
  }
  document.querySelectorAll('[data-anterior]').forEach((el) => navegar(el, anterior, '← Anterior'))
  document.querySelectorAll('[data-proxima]').forEach((el) => navegar(el, proxima, 'Próxima →'))

  const atualizar = () => {
    const feitas = lerFeitas()
    const feita = feitas.has(id)
    document.querySelectorAll('[data-terminei]').forEach((b) => {
      b.classList.toggle('feito', feita)
      b.textContent = feita ? '✓ Feita! (desmarcar)' : textoTerminei
      b.setAttribute('aria-pressed', String(feita))
    })
    const n = lista.filter((x) => feitas.has(x.id)).length
    document.querySelector('#mini').textContent = ehBonus ? `🎁 ${n} de ${lista.length} no ${m.rotulo.toLowerCase()}` : `⭐ ${n} de ${TOTAL} feitas`
  }

  document.querySelectorAll('[data-terminei]').forEach((b) => b.addEventListener('click', () => {
    const feitas = lerFeitas()
    if (feitas.has(id)) { feitas.delete(id); gravarFeitas(feitas); atualizar(); return }
    feitas.add(id)
    gravarFeitas(feitas)
    atualizar()
    confete()
    const n = lista.filter((x) => feitas.has(x.id)).length
    if (ehBonus) avisar(n === lista.length ? `🏆 Você completou o ${m.rotulo.toLowerCase()}!` : `🎉 Muito bem! ${n} de ${lista.length}`)
    else avisar(n === TOTAL ? '🏆 Você completou TODAS as atividades!' : `🎉 Muito bem! ${n} de ${TOTAL} feitas`)
  }))
  atualizar()
}

if (document.body.dataset.pagina === 'inicio') montarInicio()
else montarAtividade()
