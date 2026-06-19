document.addEventListener("DOMContentLoaded", () => {
    // Seletores Elementos do Formulário
    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    // Seletores de Fluxo/Botões
    const btnToStep2 = document.getElementById("btnToStep2");
    const btnToStep3 = document.getElementById("btnToStep3");
    const btnSubmit = document.getElementById("btnSubmit");
    
    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");
    const step3 = document.getElementById("step3");

    // Elementos Reativos / Feedback Visual
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");
    const avatarContainer = document.querySelector(".avatar-container");
    const avatarStatus = document.getElementById("avatarStatus");
    const cyberLines = document.getElementById("cyberLines");
    const scannerContainer = document.getElementById("scannerContainer");
    const systemStatus = document.querySelector(".system-status");
    const successScreen = document.getElementById("successScreen");

    // Função auxiliar para atualizar a Barra de Progresso Geral
    function updateProgress(percentage) {
        progressBar.style.width = `${percentage}%`;
        progressText.innerText = `NODES CONECTADOS: ${percentage}%`;
    }

    // ==========================================
    // INTERAÇÃO ETAPA 1: Nome de Usuário
    // ==========================================
    usernameInput.addEventListener("input", () => {
        if (usernameInput.value.length >= 3) {
            // "Acorda" o Avatar da Inteligência Artificial
            avatarContainer.classList.add("active");
            avatarStatus.innerText = "IA: ONLINE - VIGILANTE";
            avatarStatus.style.color = "var(--neon-blue)";
            systemStatus.innerText = "STATUS: AGENTE DETECTADO";
            
            btnToStep2.disabled = false;
            updateProgress(33);
        } else {
            // Reseta se apagar
            avatarContainer.classList.remove("active");
            avatarStatus.innerText = "IA: INATIVA";
            avatarStatus.style.color = "rgba(255,255,255,0.5)";
            btnToStep2.disabled = true;
            updateProgress(10);
        }
    });

    btnToStep2.addEventListener("click", () => {
        step1.classList.remove("active");
        step2.classList.add("active");
        systemStatus.innerText = "STATUS: REQUISITANDO TUNELAMENTO DE REDE...";
    });

    // ==========================================
    // INTERAÇÃO ETAPA 2: Email (Construção do Cenário)
    // ==========================================
    emailInput.addEventListener("input", () => {
        // Validação básica regex de email
        const emailValid = emailInput.value.includes("@") && emailInput.value.split("@")[1].length > 3;

        if (emailValid) {
            // Constrói os elementos visuais do cenário (as linhas de transmissão conectando)
            cyberLines.classList.add("built");
            systemStatus.innerText = "STATUS: LINK DE DADOS SEGURO E ESTÁVEL";
            
            btnToStep3.disabled = false;
            updateProgress(66);
        } else {
            cyberLines.classList.remove("built");
            btnToStep3.disabled = true;
            updateProgress(33);
        }
    });

    btnToStep3.addEventListener("click", () => {
        step2.classList.remove("active");
        step3.classList.add("active");
        systemStatus.innerText = "STATUS: AGUARDANDO AUTENTICAÇÃO CRÍTICA...";
    });

    // ==========================================
    // INTERAÇÃO ETAPA 3: Senha (Ativa Scanner Visual)
    // ==========================================
    passwordInput.addEventListener("input", () => {
        if (passwordInput.value.length >= 6) {
            // Mostra e ativa o painel de Scanner de segurança em tempo real
            scannerContainer.style.display = "flex";
            systemStatus.innerText = "STATUS: PADRÃO DE CHAVE DECRIPTADO";
            
            btnSubmit.disabled = false;
            updateProgress(90);
        } else {
            scannerContainer.style.display = "none";
            btnSubmit.disabled = true;
            updateProgress(66);
        }
    });

    // ==========================================
    // SUCESSO FINAL: Submissão do Formulário
    // ==========================================
    document.getElementById("hackerLoginForm").addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Estado de Upload/Infiltração final
        btnSubmit.innerText = "BYPASSING SECURITY...";
        systemStatus.innerText = "STATUS: QUEBRANDO CRIPTOGRAFIA...";
        updateProgress(100);

        // Delay estratégico para simular a resposta de um sistema hackeado
        setTimeout(() => {
            // Ativa o container final de transição suave
            successScreen.style.display = "flex";
            systemStatus.innerText = "STATUS: SISTEMA LIBERADO";
            
            // Aqui você pode redirecionar seu usuário após a animação se desejar:
            // window.location.href = "/dashboard";
        }, 1500);
    });
});