// ========================================
// BARBEARIA PREMIUM - JAVASCRIPT
// Funcionalidades modernas e interativas
// ========================================

// ========================================
// LOADING SCREEN
// ========================================
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1500);
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Adiciona classe quando rolar
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ========================================
// MOBILE MENU TOGGLE
// ========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Fechar menu ao clicar em link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ========================================
// SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ========================================
// PARTICLES EFFECT
// ========================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Posição aleatória
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';

        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ========================================
// SCROLL REVEAL ANIMATIONS (IntersectionObserver)
// Anima TODA VEZ que o elemento entra na tela
// ========================================
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Adiciona classe quando entra na tela
            entry.target.classList.add('active');
        } else {
            // Remove classe quando sai da tela (para reanimar depois)
            entry.target.classList.remove('active');
        }
    });
}, {
    threshold: 0.15, // Ativa quando 15% do elemento está visível
    rootMargin: '0px 0px -50px 0px' // Margem de ativação
});

// Observar todos os elementos com classes de reveal
revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Também aplicar em elementos que são adicionados dinamicamente
const observeDynamicElements = () => {
    const newElements = document.querySelectorAll('.reveal-up:not(.observed), .reveal-left:not(.observed), .reveal-right:not(.observed)');
    newElements.forEach(element => {
        element.classList.add('observed');
        revealObserver.observe(element);
    });
};

// Executar ao carregar
window.addEventListener('load', observeDynamicElements);

// ========================================
// INICIALIZAÇÃO DA PÁGINA
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Página carregada - Inicializando sistema...');

    // 1. Inicializar barbeiros padrão (se não existirem)
    inicializarBarbeirosPadrao();

    // 2. Carregar barbeiros no select do formulário
    carregarBarbeirosNoSelect();

    console.log('Sistema inicializado com sucesso!');
});

// ========================================
// SISTEMA DE AGENDAMENTO
// ========================================

// Gerar código único de ticket
function gerarCodigoTicket() {
    const prefixo = 'BARB';
    const numero = Math.floor(10000 + Math.random() * 90000);
    return `${prefixo}-${numero}`;
}

// Elementos do formulário
const agendamentoForm = document.getElementById('agendamentoForm');
const inputNome = document.getElementById('nome');
const inputTelefone = document.getElementById('telefone');
const inputServico = document.getElementById('servico');
const inputBarbeiro = document.getElementById('barbeiro');
const inputData = document.getElementById('data');
const inputHorario = document.getElementById('horario');
const horariosContainer = document.getElementById('horariosDisponiveis');

// Máscara de telefone
inputTelefone.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.slice(0, 11);

    if (value.length > 10) {
        value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    } else if (value.length > 6) {
        value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    } else if (value.length > 2) {
        value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (value.length > 0) {
        value = value.replace(/^(\d*)/, '($1');
    }

    e.target.value = value;
});

// Configurar data mínima (hoje) e desabilitar domingos
const hoje = new Date();
const dataMinima = hoje.toISOString().split('T')[0];
inputData.setAttribute('min', dataMinima);

// Validar data (não permitir domingos)
inputData.addEventListener('change', (e) => {
    const dataSelecionada = new Date(e.target.value + 'T00:00:00');
    const diaSemana = dataSelecionada.getDay();

    if (diaSemana === 0) { // Domingo
        alert('Desculpe, não abrimos aos domingos. Por favor, selecione outro dia.');
        e.target.value = '';
        horariosContainer.innerHTML = '';
        return;
    }

    gerarHorarios();
});

// Gerar horários disponíveis
function gerarHorarios() {
    const dataSelecionada = inputData.value;
    const barbeiroSelecionado = inputBarbeiro.value;

    if (!dataSelecionada || !barbeiroSelecionado) {
        horariosContainer.innerHTML = '<p style="color: var(--text-gray); text-align: center;">Selecione a data e o barbeiro primeiro</p>';
        return;
    }

    const diaSemana = new Date(dataSelecionada + 'T00:00:00').getDay();
    let horarios = [];

    // Horários de segunda a sexta: 9h às 20h
    // Horários de sábado: 9h às 18h
    const horaInicio = 9;
    const horaFim = diaSemana === 6 ? 18 : 20;

    for (let hora = horaInicio; hora < horaFim; hora++) {
        horarios.push(`${hora.toString().padStart(2, '0')}:00`);
        horarios.push(`${hora.toString().padStart(2, '0')}:30`);
    }

    // Verificar horários já agendados
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const horariosOcupados = agendamentos
        .filter(a => a.data === dataSelecionada && a.barbeiro === barbeiroSelecionado)
        .map(a => a.horario);

    // Renderizar horários
    horariosContainer.innerHTML = '';
    horarios.forEach(horario => {
        const slot = document.createElement('div');
        slot.className = 'horario-slot';
        slot.textContent = horario;

        if (horariosOcupados.includes(horario)) {
            slot.classList.add('disabled');
            slot.title = 'Horário indisponível';
        } else {
            slot.addEventListener('click', () => selecionarHorario(slot, horario));
        }

        horariosContainer.appendChild(slot);
    });
}

// Selecionar horário
function selecionarHorario(elemento, horario) {
    // Remover seleção anterior
    document.querySelectorAll('.horario-slot').forEach(slot => {
        slot.classList.remove('selected');
    });

    // Adicionar seleção
    elemento.classList.add('selected');
    inputHorario.value = horario;
}

// Atualizar horários quando barbeiro mudar
inputBarbeiro.addEventListener('change', gerarHorarios);

// Submeter formulário
agendamentoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validar campos
    if (!inputNome.value.trim()) {
        alert('Por favor, preencha seu nome.');
        inputNome.focus();
        return;
    }

    if (!inputTelefone.value.trim() || inputTelefone.value.replace(/\D/g, '').length < 10) {
        alert('Por favor, preencha um telefone válido.');
        inputTelefone.focus();
        return;
    }

    if (!inputServico.value) {
        alert('Por favor, selecione um serviço.');
        inputServico.focus();
        return;
    }

    if (!inputBarbeiro.value) {
        alert('Por favor, selecione um barbeiro.');
        inputBarbeiro.focus();
        return;
    }

    if (!inputData.value) {
        alert('Por favor, selecione uma data.');
        inputData.focus();
        return;
    }

    if (!inputHorario.value) {
        alert('Por favor, selecione um horário.');
        return;
    }

    // Criar objeto de agendamento
    const agendamento = {
        id: Date.now().toString(),
        ticket: gerarCodigoTicket(),
        status: 'pendente',
        nome: inputNome.value.trim(),
        telefone: inputTelefone.value.trim(),
        servico: inputServico.value,
        barbeiro: inputBarbeiro.value,
        data: inputData.value,
        horario: inputHorario.value,
        dataCriacao: new Date().toISOString()
    };

    // Salvar no localStorage
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    agendamentos.push(agendamento);
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));

    // Mostrar modal de confirmação
    mostrarConfirmacao(agendamento);

    // Limpar formulário
    agendamentoForm.reset();
    horariosContainer.innerHTML = '';
    inputHorario.value = '';
});

// Mostrar modal de confirmação com ticket
function mostrarConfirmacao(agendamento) {
    // Criar modal
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';

    // Formatar data
    const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        weekday: 'long'
    });

    // Obter classe de status
    const statusClass = `status-${agendamento.status}`;
    const statusTexto = {
        'pendente': 'Pendente',
        'confirmado': 'Confirmado',
        'atendido': 'Atendido',
        'cancelado': 'Cancelado'
    }[agendamento.status] || 'Pendente';

    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h2>Agendamento Confirmado!</h2>
            <p>Guarde seu código de agendamento para consultas futuras.</p>

            <div class="modal-details">
                <div class="ticket-header">
                    <div class="ticket-code" id="ticketCode">${agendamento.ticket}</div>
                    <span class="ticket-status ${statusClass}">${statusTexto}</span>
                </div>

                <div class="ticket-details">
                    <div class="ticket-field">
                        <i class="fas fa-user"></i>
                        <strong>Nome:</strong>
                        <span>${agendamento.nome}</span>
                    </div>
                    <div class="ticket-field">
                        <i class="fas fa-phone"></i>
                        <strong>Telefone:</strong>
                        <span>${agendamento.telefone}</span>
                    </div>
                    <div class="ticket-field">
                        <i class="fas fa-cut"></i>
                        <strong>Serviço:</strong>
                        <span>${agendamento.servico}</span>
                    </div>
                    <div class="ticket-field">
                        <i class="fas fa-user-tie"></i>
                        <strong>Barbeiro:</strong>
                        <span>${agendamento.barbeiro}</span>
                    </div>
                    <div class="ticket-field">
                        <i class="fas fa-calendar"></i>
                        <strong>Data:</strong>
                        <span>${dataFormatada}</span>
                    </div>
                    <div class="ticket-field">
                        <i class="fas fa-clock"></i>
                        <strong>Horário:</strong>
                        <span>${agendamento.horario}</span>
                    </div>
                </div>

                <div class="ticket-actions">
                    <button class="ticket-btn primary" onclick="copiarCodigo('${agendamento.ticket}')">
                        <i class="fas fa-copy"></i>
                        Copiar Código
                    </button>
                    <button class="ticket-btn whatsapp" onclick="enviarWhatsApp('${agendamento.ticket}')">
                        <i class="fab fa-whatsapp"></i>
                        Enviar WhatsApp
                    </button>
                    <button class="ticket-btn secondary" onclick="baixarComprovante('${agendamento.id}')">
                        <i class="fas fa-download"></i>
                        Baixar Comprovante
                    </button>
                </div>
            </div>

            <p style="font-size: 14px; color: var(--text-gray); margin-top: 20px;">
                Chegue com 5 minutos de antecedência. Use o código para consultar seu agendamento.
            </p>

            <button class="modal-btn" onclick="this.closest('.modal-overlay').remove()">
                Entendi
            </button>
        </div>
    `;

    document.body.appendChild(modal);

    // Ativar modal com animação
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);

    // Fechar ao clicar fora
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 500);
        }
    });
}

// Copiar código do ticket
window.copiarCodigo = function(codigo) {
    navigator.clipboard.writeText(codigo).then(() => {
        // Feedback visual
        const btn = event.target.closest('button');
        const textoOriginal = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copiado!';
        btn.style.background = '#4caf50';

        setTimeout(() => {
            btn.innerHTML = textoOriginal;
            btn.style.background = '';
        }, 2000);
    }).catch(err => {
        alert('Erro ao copiar código. Tente manualmente: ' + codigo);
    });
};

// Enviar por WhatsApp
window.enviarWhatsApp = function(ticket) {
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const agendamento = agendamentos.find(a => a.ticket === ticket);

    if (!agendamento) {
        alert('Agendamento não encontrado!');
        return;
    }

    const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR');

    const mensagem = `🔖 *AGENDAMENTO BARBEARIA*\n\n` +
        `📋 Código: *${agendamento.ticket}*\n` +
        `👤 Nome: ${agendamento.nome}\n` +
        `✂️ Serviço: ${agendamento.servico}\n` +
        `💈 Barbeiro: ${agendamento.barbeiro}\n` +
        `📅 Data: ${dataFormatada}\n` +
        `🕐 Horário: ${agendamento.horario}\n\n` +
        `✅ Status: ${agendamento.status.toUpperCase()}\n\n` +
        `_Guarde este código para consultas futuras._`;

    const url = `https://wa.me/?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
};

// Baixar comprovante
window.baixarComprovante = function(id) {
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const agendamento = agendamentos.find(a => a.id === id);

    if (!agendamento) {
        alert('Agendamento não encontrado!');
        return;
    }

    const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        weekday: 'long'
    });

    const statusTexto = {
        'pendente': 'Pendente',
        'confirmado': 'Confirmado',
        'atendido': 'Atendido',
        'cancelado': 'Cancelado'
    }[agendamento.status] || 'Pendente';

    const comprovante = `
═══════════════════════════════════════
        BARBEARIA PREMIUM
     COMPROVANTE DE AGENDAMENTO
═══════════════════════════════════════

CÓDIGO DO AGENDAMENTO
${agendamento.ticket}

STATUS: ${statusTexto}

───────────────────────────────────────
DADOS DO CLIENTE
───────────────────────────────────────
Nome: ${agendamento.nome}
Telefone: ${agendamento.telefone}

───────────────────────────────────────
DETALHES DO SERVIÇO
───────────────────────────────────────
Serviço: ${agendamento.servico}
Barbeiro: ${agendamento.barbeiro}
Data: ${dataFormatada}
Horário: ${agendamento.horario}

───────────────────────────────────────
IMPORTANTE
───────────────────────────────────────
• Chegue com 5 minutos de antecedência
• Guarde este código para consultas
• Cancelamentos: 2h de antecedência

═══════════════════════════════════════
Agendamento realizado em:
${new Date(agendamento.dataCriacao).toLocaleString('pt-BR')}
═══════════════════════════════════════
    `;

    // Criar blob e download
    const blob = new Blob([comprovante], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Comprovante-${agendamento.ticket}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

// ========================================
// PAINEL ADMINISTRATIVO - FUNÇÕES CORE
// ========================================

// Obter agendamentos do localStorage
function getAgendamentos() {
    return JSON.parse(localStorage.getItem('agendamentos') || '[]');
}

// Salvar agendamentos no localStorage
function salvarAgendamentos(agendamentos) {
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));
}

// Obter barbeiros do localStorage
function getBarbeiros() {
    return JSON.parse(localStorage.getItem('barbeiros') || '[]');
}

// Salvar barbeiros no localStorage
function salvarBarbeiros(barbeiros) {
    localStorage.setItem('barbeiros', JSON.stringify(barbeiros));
}

// Inicializar barbeiros padrão (apenas se não existirem)
function inicializarBarbeirosPadrao() {
    const barbeiros = getBarbeiros();

    // Só criar barbeiros padrão se não existir nenhum
    if (barbeiros.length === 0) {
        const barbeirosDefault = [
            { id: 'barbeiro-1', nome: 'Carlos Silva', ativo: true },
            { id: 'barbeiro-2', nome: 'Rafael Santos', ativo: true },
            { id: 'barbeiro-3', nome: 'Lucas Oliveira', ativo: true },
            { id: 'barbeiro-4', nome: 'Pedro Costa', ativo: true }
        ];
        salvarBarbeiros(barbeirosDefault);
        console.log('Barbeiros padrão criados:', barbeirosDefault);
    } else {
        console.log('Barbeiros já existem:', barbeiros);
    }
}

// Carregar barbeiros no select do formulário
function carregarBarbeirosNoSelect() {
    const selectBarbeiro = document.getElementById('barbeiro');
    if (!selectBarbeiro) {
        console.warn('Select de barbeiro não encontrado');
        return;
    }

    const barbeiros = getBarbeiros();
    const barbeirosAtivos = barbeiros.filter(b => b.ativo);

    // Limpar select
    selectBarbeiro.innerHTML = '<option value="">Selecione um barbeiro</option>';

    if (barbeirosAtivos.length === 0) {
        selectBarbeiro.innerHTML = '<option value="">Nenhum barbeiro disponível</option>';
        selectBarbeiro.disabled = true;
        console.warn('Nenhum barbeiro ativo encontrado');
        return;
    }

    selectBarbeiro.disabled = false;
    barbeirosAtivos.forEach(barbeiro => {
        const option = document.createElement('option');
        option.value = barbeiro.nome;
        option.textContent = barbeiro.nome;
        selectBarbeiro.appendChild(option);
    });

    console.log('Barbeiros carregados no select:', barbeirosAtivos.length);
}

// Atualizar estatísticas do admin
function atualizarEstatisticasAdmin() {
    const agendamentos = getAgendamentos();
    const stats = {
        pendente: 0,
        confirmado: 0,
        atendido: 0,
        cancelado: 0
    };

    agendamentos.forEach(a => {
        if (stats.hasOwnProperty(a.status)) {
            stats[a.status]++;
        }
    });

    document.getElementById('statPendente').textContent = stats.pendente;
    document.getElementById('statConfirmado').textContent = stats.confirmado;
    document.getElementById('statAtendido').textContent = stats.atendido;
    document.getElementById('statCancelado').textContent = stats.cancelado;
}

// Renderizar painel admin completo
function renderizarPainelAdmin() {
    const agendamentos = getAgendamentos();
    const hoje = new Date().toISOString().split('T')[0];

    // Obter filtros atuais
    const dataFiltro = adminDataFiltro.value.trim();
    const statusFiltro = document.getElementById('filtroStatus').value;
    const buscaTicket = document.getElementById('buscaTicket').value.trim().toUpperCase();
    const buscaNome = document.getElementById('buscaNome').value.trim().toLowerCase();

    // Aplicar filtros
    let agendamentosFiltrados = agendamentos;

    if (dataFiltro) {
        agendamentosFiltrados = agendamentosFiltrados.filter(a => a.data === dataFiltro);
    }

    if (statusFiltro) {
        agendamentosFiltrados = agendamentosFiltrados.filter(a => a.status === statusFiltro);
    }

    if (buscaTicket) {
        agendamentosFiltrados = agendamentosFiltrados.filter(a =>
            a.ticket.toUpperCase().includes(buscaTicket)
        );
    }

    if (buscaNome) {
        agendamentosFiltrados = agendamentosFiltrados.filter(a =>
            a.nome.toLowerCase().includes(buscaNome) ||
            a.telefone.includes(buscaNome)
        );
    }

    // Ordenar por data e horário
    agendamentosFiltrados.sort((a, b) => {
        if (a.data !== b.data) {
            return a.data.localeCompare(b.data);
        }
        return a.horario.localeCompare(b.horario);
    });

    // Atualizar estatísticas
    atualizarEstatisticasAdmin();

    // Renderizar lista
    if (agendamentosFiltrados.length === 0) {
        listaAgendamentos.innerHTML = `
            <div class="admin-empty">
                <i class="fas fa-calendar-times"></i>
                <p>Nenhum agendamento encontrado.</p>
            </div>
        `;
        return;
    }

    listaAgendamentos.innerHTML = '';
    agendamentosFiltrados.forEach(agendamento => {
        const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        const ehHoje = agendamento.data === hoje;
        const statusClass = `status-${agendamento.status}`;
        const statusTexto = {
            'pendente': 'Pendente',
            'confirmado': 'Confirmado',
            'atendido': 'Atendido',
            'cancelado': 'Cancelado'
        }[agendamento.status] || 'Pendente';

        const item = document.createElement('div');
        item.className = `agendamento-item ${ehHoje ? 'hoje' : ''}`;
        item.innerHTML = `
            <div class="agendamento-detalhes">
                <div class="agendamento-campo">
                    <i class="fas fa-ticket-alt"></i>
                    <div>
                        <strong>Código</strong>
                        <span style="color: var(--primary-gold); font-weight: 700;">${agendamento.ticket}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-info-circle"></i>
                    <div>
                        <strong>Status</strong>
                        <span class="ticket-status ${statusClass}">${statusTexto}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-clock"></i>
                    <div>
                        <strong>Horário</strong>
                        <span>${agendamento.horario}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-user"></i>
                    <div>
                        <strong>Cliente</strong>
                        <span>${agendamento.nome}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-phone"></i>
                    <div>
                        <strong>Telefone</strong>
                        <span>${agendamento.telefone}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-cut"></i>
                    <div>
                        <strong>Serviço</strong>
                        <span>${agendamento.servico}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-user-tie"></i>
                    <div>
                        <strong>Barbeiro</strong>
                        <span>${agendamento.barbeiro}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-calendar"></i>
                    <div>
                        <strong>Data</strong>
                        <span>${dataFormatada}</span>
                    </div>
                </div>
            </div>
            <div class="agendamento-actions">
                ${agendamento.status === 'pendente' ? `
                    <button class="btn-action btn-confirmar" onclick="confirmarAgendamento('${agendamento.id}')">
                        <i class="fas fa-check"></i> Confirmar
                    </button>
                ` : ''}
                ${agendamento.status === 'confirmado' ? `
                    <button class="btn-action btn-atendido" onclick="marcarAtendido('${agendamento.id}')">
                        <i class="fas fa-user-check"></i> Atendido
                    </button>
                ` : ''}
                ${agendamento.status !== 'cancelado' && agendamento.status !== 'atendido' ? `
                    <button class="btn-action btn-cancelar" onclick="cancelarAgendamento('${agendamento.id}')">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                ` : ''}
                <button class="btn-excluir" onclick="excluirAgendamento('${agendamento.id}')">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </div>
        `;

        listaAgendamentos.appendChild(item);
    });
}

// Limpar filtros do admin
function limparFiltrosAdmin() {
    adminDataFiltro.value = '';
    document.getElementById('filtroStatus').value = '';
    document.getElementById('buscaTicket').value = '';
    document.getElementById('buscaNome').value = '';
    renderizarPainelAdmin();
    mostrarNotificacaoAdmin('Filtros limpos', 'info');
}

// Mostrar notificação no painel admin
function mostrarNotificacaoAdmin(mensagem, tipo = 'success') {
    const notificacao = document.createElement('div');
    notificacao.className = 'admin-notification';
    notificacao.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 15px 25px;
        background: ${tipo === 'success' ? '#4caf50' : tipo === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        z-index: 100000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    notificacao.innerHTML = `<i class="fas fa-${tipo === 'success' ? 'check-circle' : 'info-circle'}"></i> ${mensagem}`;

    document.body.appendChild(notificacao);

    setTimeout(() => {
        notificacao.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notificacao.remove(), 300);
    }, 3000);
}

// Função central para atualizar o painel admin
function atualizarPainelAdmin() {
    renderizarPainelAdmin();
}

// ========================================
// AÇÕES DO ADMIN - AGENDAMENTOS
// ========================================

// Confirmar agendamento
window.confirmarAgendamento = function(id) {
    const agendamentos = getAgendamentos();
    const agendamento = agendamentos.find(a => a.id === id);

    if (!agendamento) {
        mostrarNotificacaoAdmin('Agendamento não encontrado!', 'error');
        return;
    }

    agendamento.status = 'confirmado';
    salvarAgendamentos(agendamentos);
    renderizarPainelAdmin();
    mostrarNotificacaoAdmin('Agendamento confirmado com sucesso', 'success');
};

// Marcar como atendido
window.marcarAtendido = function(id) {
    const agendamentos = getAgendamentos();
    const agendamento = agendamentos.find(a => a.id === id);

    if (!agendamento) {
        mostrarNotificacaoAdmin('Agendamento não encontrado!', 'error');
        return;
    }

    agendamento.status = 'atendido';
    salvarAgendamentos(agendamentos);
    renderizarPainelAdmin();
    mostrarNotificacaoAdmin('Agendamento marcado como atendido', 'success');
};

// Cancelar agendamento
window.cancelarAgendamento = function(id) {
    const agendamentos = getAgendamentos();
    const agendamento = agendamentos.find(a => a.id === id);

    if (!agendamento) {
        mostrarNotificacaoAdmin('Agendamento não encontrado!', 'error');
        return;
    }

    agendamento.status = 'cancelado';
    salvarAgendamentos(agendamentos);
    renderizarPainelAdmin();
    mostrarNotificacaoAdmin('Agendamento cancelado', 'success');
};

// Excluir agendamento (mantém a função antiga para compatibilidade)
window.excluirAgendamento = function(id) {
    if (!confirm('Tem certeza que deseja excluir este agendamento?')) {
        return;
    }

    const agendamentos = getAgendamentos();
    const agendamentosAtualizados = agendamentos.filter(a => a.id !== id);
    salvarAgendamentos(agendamentosAtualizados);
    renderizarPainelAdmin();
    mostrarNotificacaoAdmin('Agendamento excluído com sucesso', 'success');
};

// ========================================
// GERENCIAMENTO DE BARBEIROS
// ========================================

// Renderizar lista de barbeiros no admin
function renderizarListaBarbeiros() {
    const barbeiros = getBarbeiros();
    const listaBarbeiros = document.getElementById('listaBarbeiros');

    if (!listaBarbeiros) return;

    if (barbeiros.length === 0) {
        listaBarbeiros.innerHTML = `
            <div class="admin-empty">
                <i class="fas fa-user-slash"></i>
                <p>Nenhum barbeiro cadastrado.</p>
            </div>
        `;
        return;
    }

    listaBarbeiros.innerHTML = '';
    barbeiros.forEach(barbeiro => {
        const item = document.createElement('div');
        item.className = `barbeiro-item ${!barbeiro.ativo ? 'inativo' : ''}`;
        item.innerHTML = `
            <div class="barbeiro-info">
                <i class="fas fa-user-tie"></i>
                <span class="barbeiro-nome">${barbeiro.nome}</span>
                <span class="barbeiro-status ${barbeiro.ativo ? 'ativo' : 'inativo'}">
                    ${barbeiro.ativo ? 'Ativo' : 'Inativo'}
                </span>
            </div>
            <div class="barbeiro-actions">
                <button class="btn-action btn-editar" onclick="editarBarbeiro('${barbeiro.id}')" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action ${barbeiro.ativo ? 'btn-desativar' : 'btn-ativar'}"
                        onclick="toggleBarbeiroStatus('${barbeiro.id}')"
                        title="${barbeiro.ativo ? 'Desativar' : 'Ativar'}">
                    <i class="fas fa-${barbeiro.ativo ? 'eye-slash' : 'eye'}"></i>
                </button>
                <button class="btn-action btn-excluir-barbeiro" onclick="excluirBarbeiro('${barbeiro.id}')" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        listaBarbeiros.appendChild(item);
    });
}

// Adicionar novo barbeiro
window.adicionarBarbeiro = function() {
    const inputNome = document.getElementById('nomeBarbeiro');
    const nome = inputNome.value.trim();

    if (!nome) {
        mostrarNotificacaoAdmin('Digite o nome do barbeiro', 'error');
        return;
    }

    const barbeiros = getBarbeiros();
    const novoBarbeiro = {
        id: 'barbeiro-' + Date.now(),
        nome: nome,
        ativo: true
    };

    barbeiros.push(novoBarbeiro);
    salvarBarbeiros(barbeiros);
    renderizarListaBarbeiros();
    carregarBarbeirosNoSelect();
    inputNome.value = '';
    mostrarNotificacaoAdmin('Barbeiro adicionado com sucesso', 'success');
};

// Editar barbeiro
window.editarBarbeiro = function(id) {
    const barbeiros = getBarbeiros();
    const barbeiro = barbeiros.find(b => b.id === id);

    if (!barbeiro) {
        mostrarNotificacaoAdmin('Barbeiro não encontrado', 'error');
        return;
    }

    const novoNome = prompt('Digite o novo nome do barbeiro:', barbeiro.nome);

    if (novoNome && novoNome.trim()) {
        barbeiro.nome = novoNome.trim();
        salvarBarbeiros(barbeiros);
        renderizarListaBarbeiros();
        carregarBarbeirosNoSelect();
        mostrarNotificacaoAdmin('Barbeiro atualizado com sucesso', 'success');
    }
};

// Ativar/Desativar barbeiro
window.toggleBarbeiroStatus = function(id) {
    const barbeiros = getBarbeiros();
    const barbeiro = barbeiros.find(b => b.id === id);

    if (!barbeiro) {
        mostrarNotificacaoAdmin('Barbeiro não encontrado', 'error');
        return;
    }

    barbeiro.ativo = !barbeiro.ativo;
    salvarBarbeiros(barbeiros);
    renderizarListaBarbeiros();
    carregarBarbeirosNoSelect();
    mostrarNotificacaoAdmin(
        barbeiro.ativo ? 'Barbeiro ativado' : 'Barbeiro desativado',
        'success'
    );
};

// Excluir barbeiro
window.excluirBarbeiro = function(id) {
    if (!confirm('Tem certeza que deseja excluir este barbeiro?')) {
        return;
    }

    const barbeiros = getBarbeiros();
    const barbeirosAtualizados = barbeiros.filter(b => b.id !== id);
    salvarBarbeiros(barbeirosAtualizados);
    renderizarListaBarbeiros();
    carregarBarbeirosNoSelect();
    mostrarNotificacaoAdmin('Barbeiro excluído com sucesso', 'success');
};

// Abrir modal de gerenciamento de barbeiros
window.abrirGerenciamentoBarbeiros = function() {
    const modal = document.getElementById('modalBarbeiros');
    if (modal) {
        modal.style.display = 'block';
        renderizarListaBarbeiros();
    }
};

// Fechar modal de gerenciamento de barbeiros
window.fecharGerenciamentoBarbeiros = function() {
    const modal = document.getElementById('modalBarbeiros');
    if (modal) {
        modal.style.display = 'none';
    }
};

// ========================================
// ADMIN AUTH SERVICE
// Estrutura preparada para migra��o futura para Firebase Auth ou Supabase Auth
// ========================================
const AuthService = {
    _users: [
        { username: 'admin', password: '123456' }
    ],
    _sessionKey: 'barbearia_admin_session',

    login(username, password) {
        const user = this._users.find(u => u.username === username && u.password === password);
        if (user) {
            const session = {
                username: user.username,
                loggedAt: new Date().toISOString()
            };
            sessionStorage.setItem(this._sessionKey, JSON.stringify(session));
            return { success: true, user: { username: user.username } };
        }
        return { success: false, error: 'Usu�rio ou senha incorretos.' };
    },

    logout() {
        sessionStorage.removeItem(this._sessionKey);
    },

    isAuthenticated() {
        return sessionStorage.getItem(this._sessionKey) !== null;
    },

    getCurrentUser() {
        const session = sessionStorage.getItem(this._sessionKey);
        return session ? JSON.parse(session) : null;
    }
};

const adminPanel = document.getElementById('admin');
const adminAccessBtn = document.getElementById('adminAccess');
const closeAdminBtn = document.getElementById('closeAdmin');
const adminLogin = document.getElementById('adminLogin');
const closeLogin = document.getElementById('closeLogin');
const loginForm = document.getElementById('loginForm');
const loginUser = document.getElementById('loginUser');
const loginPass = document.getElementById('loginPass');
const loginError = document.getElementById('loginError');
const loginErrorMsg = document.getElementById('loginErrorMsg');
const btnLogout = document.getElementById('btnLogout');
const adminDataFiltro = document.getElementById('adminDataFiltro');
const btnFiltrar = document.getElementById('btnFiltrar');
const btnLimparAgendamentos = document.getElementById('btnLimparAgendamentos');
const listaAgendamentos = document.getElementById('listaAgendamentos');

// Abrir login ou painel se j� autenticado
adminAccessBtn.addEventListener('click', () => {
    if (AuthService.isAuthenticated()) {
        abrirAdmin();
    } else {
        abrirLogin();
    }
});

// Fechar painel admin
closeAdminBtn.addEventListener('click', () => {
    fecharAdmin();
});

// Fechar login modal
closeLogin.addEventListener('click', () => {
    fecharLogin();
});

// Fechar login ao clicar fora do modal
adminLogin.addEventListener('click', (e) => {
    if (e.target === adminLogin) {
        fecharLogin();
    }
});

// Submit login form
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = loginUser.value.trim();
    const password = loginPass.value.trim();

    if (!username || !password) {
        mostrarLoginError('Preencha todos os campos.');
        return;
    }

    const result = AuthService.login(username, password);
    if (result.success) {
        fecharLogin();
        loginUser.value = '';
        loginPass.value = '';
        loginError.style.display = 'none';
        abrirAdmin();
    } else {
        mostrarLoginError(result.error);
        loginPass.value = '';
        loginPass.focus();
    }
});

// Logout
btnLogout.addEventListener('click', () => {
    AuthService.logout();
    fecharAdmin();
});

// Fun��es auxiliares
function abrirAdmin() {
    adminPanel.style.display = 'block';
    document.body.style.overflow = 'hidden';
    adminDataFiltro.value = '';
    renderizarPainelAdmin();
}

function fecharAdmin() {
    adminPanel.style.display = 'none';
    document.body.style.overflow = '';
}

function abrirLogin() {
    adminLogin.style.display = 'flex';
    loginError.style.display = 'none';
    loginUser.value = '';
    loginPass.value = '';
    setTimeout(() => loginUser.focus(), 100);
}

function fecharLogin() {
    adminLogin.style.display = 'none';
    loginError.style.display = 'none';
}

function mostrarLoginError(msg) {
    loginErrorMsg.textContent = msg;
    loginError.style.display = 'flex';
}

// Carregar e exibir agendamentos
function carregarAgendamentos(dataFiltro = null, statusFiltro = null, buscaTicket = null, buscaNome = null) {
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const hoje = new Date().toISOString().split('T')[0];

    // Aplicar filtros
    let agendamentosFiltrados = agendamentos;

    if (dataFiltro) {
        agendamentosFiltrados = agendamentosFiltrados.filter(a => a.data === dataFiltro);
    }

    if (statusFiltro) {
        agendamentosFiltrados = agendamentosFiltrados.filter(a => a.status === statusFiltro);
    }

    if (buscaTicket) {
        agendamentosFiltrados = agendamentosFiltrados.filter(a =>
            a.ticket.toLowerCase().includes(buscaTicket.toLowerCase())
        );
    }

    if (buscaNome) {
        const termo = buscaNome.toLowerCase();
        agendamentosFiltrados = agendamentosFiltrados.filter(a =>
            a.nome.toLowerCase().includes(termo) ||
            a.telefone.includes(termo)
        );
    }

    // Ordenar por data e horário
    agendamentosFiltrados.sort((a, b) => {
        if (a.data !== b.data) {
            return a.data.localeCompare(b.data);
        }
        return a.horario.localeCompare(b.horario);
    });

    // Atualizar estatísticas
    atualizarEstatisticas(agendamentos);

    // Exibir agendamentos
    if (agendamentosFiltrados.length === 0) {
        listaAgendamentos.innerHTML = `
            <div class="admin-empty">
                <i class="fas fa-calendar-times"></i>
                <p>Nenhum agendamento encontrado.</p>
            </div>
        `;
        return;
    }

    listaAgendamentos.innerHTML = '';
    agendamentosFiltrados.forEach(agendamento => {
        const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        const ehHoje = agendamento.data === hoje;
        const statusClass = `status-${agendamento.status}`;
        const statusTexto = {
            'pendente': 'Pendente',
            'confirmado': 'Confirmado',
            'atendido': 'Atendido',
            'cancelado': 'Cancelado'
        }[agendamento.status] || 'Pendente';

        const item = document.createElement('div');
        item.className = `agendamento-item ${ehHoje ? 'hoje' : ''}`;
        item.innerHTML = `
            <div class="agendamento-detalhes">
                <div class="agendamento-campo">
                    <i class="fas fa-ticket-alt"></i>
                    <div>
                        <strong>Código</strong>
                        <span style="color: var(--primary-gold); font-weight: 700;">${agendamento.ticket}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-info-circle"></i>
                    <div>
                        <strong>Status</strong>
                        <span class="ticket-status ${statusClass}">${statusTexto}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-clock"></i>
                    <div>
                        <strong>Horário</strong>
                        <span>${agendamento.horario}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-user"></i>
                    <div>
                        <strong>Cliente</strong>
                        <span>${agendamento.nome}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-phone"></i>
                    <div>
                        <strong>Telefone</strong>
                        <span>${agendamento.telefone}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-cut"></i>
                    <div>
                        <strong>Serviço</strong>
                        <span>${agendamento.servico}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-user-tie"></i>
                    <div>
                        <strong>Barbeiro</strong>
                        <span>${agendamento.barbeiro}</span>
                    </div>
                </div>
                <div class="agendamento-campo">
                    <i class="fas fa-calendar"></i>
                    <div>
                        <strong>Data</strong>
                        <span>${dataFormatada}</span>
                    </div>
                </div>
            </div>
            <div class="agendamento-actions">
                ${agendamento.status === 'pendente' ? `
                    <button class="btn-action btn-confirmar" onclick="mudarStatus('${agendamento.id}', 'confirmado')">
                        <i class="fas fa-check"></i> Confirmar
                    </button>
                ` : ''}
                ${agendamento.status === 'confirmado' ? `
                    <button class="btn-action btn-atendido" onclick="mudarStatus('${agendamento.id}', 'atendido')">
                        <i class="fas fa-user-check"></i> Atendido
                    </button>
                ` : ''}
                ${agendamento.status !== 'cancelado' && agendamento.status !== 'atendido' ? `
                    <button class="btn-action btn-cancelar" onclick="mudarStatus('${agendamento.id}', 'cancelado')">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                ` : ''}
                <button class="btn-excluir" onclick="excluirAgendamento('${agendamento.id}')">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </div>
        `;

        listaAgendamentos.appendChild(item);
    });
}

// Atualizar estatísticas
function atualizarEstatisticas(agendamentos) {
    const stats = {
        pendente: 0,
        confirmado: 0,
        atendido: 0,
        cancelado: 0
    };

    agendamentos.forEach(a => {
        if (stats.hasOwnProperty(a.status)) {
            stats[a.status]++;
        }
    });

    document.getElementById('statPendente').textContent = stats.pendente;
    document.getElementById('statConfirmado').textContent = stats.confirmado;
    document.getElementById('statAtendido').textContent = stats.atendido;
    document.getElementById('statCancelado').textContent = stats.cancelado;
}

// Mudar status do agendamento
window.mudarStatus = function(id, novoStatus) {
    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const agendamento = agendamentos.find(a => a.id === id);

    if (!agendamento) {
        mostrarNotificacaoAdmin('Agendamento não encontrado!', 'error');
        return;
    }

    const statusTexto = {
        'pendente': 'Pendente',
        'confirmado': 'Confirmado',
        'atendido': 'Atendido',
        'cancelado': 'Cancelado'
    }[novoStatus];

    agendamento.status = novoStatus;
    localStorage.setItem('agendamentos', JSON.stringify(agendamentos));

    // Atualizar painel e mostrar notificação
    atualizarPainelAdmin();
    mostrarNotificacaoAdmin(`Status alterado para "${statusTexto}"`, 'success');
};

// Aplicar filtros
function aplicarFiltros() {
    const dataFiltro = adminDataFiltro.value || null;
    const statusFiltro = document.getElementById('filtroStatus').value || null;
    const buscaTicket = document.getElementById('buscaTicket').value.trim() || null;
    const buscaNome = document.getElementById('buscaNome').value.trim() || null;

    carregarAgendamentos(dataFiltro, statusFiltro, buscaTicket, buscaNome);
}

// Filtrar agendamentos por data
btnFiltrar.addEventListener('click', () => {
    atualizarPainelAdmin();
});

// Buscar agendamentos
document.getElementById('btnBuscar').addEventListener('click', () => {
    atualizarPainelAdmin();
});

// Limpar busca
document.getElementById('btnLimparBusca').addEventListener('click', () => {
    document.getElementById('buscaTicket').value = '';
    document.getElementById('buscaNome').value = '';
    document.getElementById('filtroStatus').value = '';
    adminDataFiltro.value = '';
    atualizarPainelAdmin();
    mostrarNotificacaoAdmin('Filtros limpos', 'info');
});

// Filtro de status
document.getElementById('filtroStatus').addEventListener('change', () => {
    atualizarPainelAdmin();
});

// Excluir agendamento
window.excluirAgendamento = function(id) {
    if (!confirm('Tem certeza que deseja excluir este agendamento?')) {
        return;
    }

    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const agendamentosAtualizados = agendamentos.filter(a => a.id !== id);
    localStorage.setItem('agendamentos', JSON.stringify(agendamentosAtualizados));

    // Atualizar painel e mostrar notificação
    atualizarPainelAdmin();
    mostrarNotificacaoAdmin('Agendamento excluído com sucesso', 'success');
};

// Limpar todos os agendamentos
btnLimparAgendamentos.addEventListener('click', () => {
    if (!confirm('ATENÇÃO: Isso irá excluir TODOS os agendamentos permanentemente. Deseja continuar?')) {
        return;
    }

    if (!confirm('Tem certeza absoluta? Esta ação não pode ser desfeita.')) {
        return;
    }

    localStorage.removeItem('agendamentos');

    // Atualizar painel e mostrar notificação
    atualizarPainelAdmin();
    mostrarNotificacaoAdmin('Todos os agendamentos foram excluídos', 'success');
});

// ========================================
// CONSULTAR AGENDAMENTO
// ========================================

const btnConsultar = document.getElementById('btnConsultar');
const inputCodigoConsulta = document.getElementById('codigoConsulta');
const resultadoConsulta = document.getElementById('resultadoConsulta');

// Formatar código enquanto digita
inputCodigoConsulta.addEventListener('input', (e) => {
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');

    // Adicionar hífen automaticamente
    if (value.length > 4 && !value.includes('-')) {
        value = value.slice(0, 4) + '-' + value.slice(4);
    }

    e.target.value = value;
});

// Consultar agendamento
btnConsultar.addEventListener('click', consultarAgendamento);

// Permitir Enter para consultar
inputCodigoConsulta.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        consultarAgendamento();
    }
});

function consultarAgendamento() {
    const codigo = inputCodigoConsulta.value.trim().toUpperCase();

    if (!codigo) {
        alert('Por favor, digite o código do agendamento.');
        return;
    }

    const agendamentos = JSON.parse(localStorage.getItem('agendamentos') || '[]');
    const agendamento = agendamentos.find(a => a.ticket === codigo);

    if (!agendamento) {
        resultadoConsulta.style.display = 'block';
        resultadoConsulta.innerHTML = `
            <div style="text-align: center; padding: 30px;">
                <i class="fas fa-exclamation-circle" style="font-size: 60px; color: #f44336; margin-bottom: 20px;"></i>
                <h3 style="color: var(--text-light); margin-bottom: 10px;">Agendamento não encontrado</h3>
                <p style="color: var(--text-gray);">
                    Verifique se o código foi digitado corretamente.<br>
                    Formato: BARB-12345
                </p>
            </div>
        `;
        return;
    }

    // Formatar data
    const dataFormatada = new Date(agendamento.data + 'T00:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        weekday: 'long'
    });

    // Obter classe e texto do status
    const statusClass = `status-${agendamento.status}`;
    const statusTexto = {
        'pendente': 'Pendente',
        'confirmado': 'Confirmado',
        'atendido': 'Atendido',
        'cancelado': 'Cancelado'
    }[agendamento.status] || 'Pendente';

    // Exibir resultado
    resultadoConsulta.style.display = 'block';
    resultadoConsulta.innerHTML = `
        <div class="ticket-header">
            <div class="ticket-code">${agendamento.ticket}</div>
            <span class="ticket-status ${statusClass}">${statusTexto}</span>
        </div>

        <div class="ticket-details">
            <div class="ticket-field">
                <i class="fas fa-user"></i>
                <strong>Nome:</strong>
                <span>${agendamento.nome}</span>
            </div>
            <div class="ticket-field">
                <i class="fas fa-phone"></i>
                <strong>Telefone:</strong>
                <span>${agendamento.telefone}</span>
            </div>
            <div class="ticket-field">
                <i class="fas fa-cut"></i>
                <strong>Serviço:</strong>
                <span>${agendamento.servico}</span>
            </div>
            <div class="ticket-field">
                <i class="fas fa-user-tie"></i>
                <strong>Barbeiro:</strong>
                <span>${agendamento.barbeiro}</span>
            </div>
            <div class="ticket-field">
                <i class="fas fa-calendar"></i>
                <strong>Data:</strong>
                <span>${dataFormatada}</span>
            </div>
            <div class="ticket-field">
                <i class="fas fa-clock"></i>
                <strong>Horário:</strong>
                <span>${agendamento.horario}</span>
            </div>
        </div>

        <div class="ticket-actions">
            <button class="ticket-btn primary" onclick="copiarCodigo('${agendamento.ticket}')">
                <i class="fas fa-copy"></i>
                Copiar Código
            </button>
            <button class="ticket-btn whatsapp" onclick="enviarWhatsApp('${agendamento.ticket}')">
                <i class="fab fa-whatsapp"></i>
                Compartilhar
            </button>
            <button class="ticket-btn secondary" onclick="baixarComprovante('${agendamento.id}')">
                <i class="fas fa-download"></i>
                Baixar Comprovante
            </button>
        </div>

        ${agendamento.status === 'cancelado' ? `
            <div style="margin-top: 20px; padding: 15px; background: rgba(244, 67, 54, 0.1); border-radius: 8px; border: 1px solid #f44336;">
                <p style="color: #f44336; margin: 0; text-align: center;">
                    <i class="fas fa-info-circle"></i>
                    Este agendamento foi cancelado.
                </p>
            </div>
        ` : ''}

        ${agendamento.status === 'atendido' ? `
            <div style="margin-top: 20px; padding: 15px; background: rgba(76, 175, 80, 0.1); border-radius: 8px; border: 1px solid #4caf50;">
                <p style="color: #4caf50; margin: 0; text-align: center;">
                    <i class="fas fa-check-circle"></i>
                    Este agendamento já foi atendido.
                </p>
            </div>
        ` : ''}
    `;

    // Scroll suave até o resultado
    resultadoConsulta.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ========================================
// GALERIA LIGHTBOX (SIMPLES)
// ========================================
const galeriaItems = document.querySelectorAll('.galeria-item');

galeriaItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.classList.add('lightbox');
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${img.src}" alt="${img.alt}">
            </div>
        `;

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        // Adicionar estilos do lightbox dinamicamente
        if (!document.getElementById('lightbox-styles')) {
            const style = document.createElement('style');
            style.id = 'lightbox-styles';
            style.textContent = `
                .lightbox {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.95);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    animation: fadeIn 0.3s ease;
                }
                .lightbox-content {
                    position: relative;
                    max-width: 90%;
                    max-height: 90%;
                    animation: zoomIn 0.3s ease;
                }
                .lightbox-content img {
                    max-width: 100%;
                    max-height: 90vh;
                    border-radius: 10px;
                    box-shadow: 0 0 50px rgba(212, 175, 55, 0.5);
                }
                .lightbox-close {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    font-size: 40px;
                    color: #d4af37;
                    cursor: pointer;
                    transition: transform 0.3s ease;
                }
                .lightbox-close:hover {
                    transform: rotate(90deg);
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes zoomIn {
                    from { transform: scale(0.8); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        // Fechar lightbox
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', () => {
            lightbox.remove();
            document.body.style.overflow = '';
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.remove();
                document.body.style.overflow = '';
            }
        });
    });
});

// ========================================
// CAROUSEL DE DEPOIMENTOS
// ========================================
const carouselTrack = document.querySelector('.carousel-track');
const carouselCards = document.querySelectorAll('.depoimento-card');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let currentIndex = 0;
const totalCards = carouselCards.length;

function updateCarousel() {
    const offset = -currentIndex * 100;
    carouselTrack.style.transform = `translateX(${offset}%)`;
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalCards;
    updateCarousel();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
    updateCarousel();
});

// Auto-play carousel
let autoplayInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % totalCards;
    updateCarousel();
}, 5000);

// Pausar autoplay ao interagir
[prevBtn, nextBtn].forEach(btn => {
    btn.addEventListener('click', () => {
        clearInterval(autoplayInterval);
        autoplayInterval = setInterval(() => {
            currentIndex = (currentIndex + 1) % totalCards;
            updateCarousel();
        }, 5000);
    });
});
