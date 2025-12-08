document.addEventListener('DOMContentLoaded', () => {
    const APK_URL = 'apk/QuickPos.apk';

    // --- Menú móvil (hamburguesa) ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
        });

        // Cerrar el menú al hacer clic en cualquier enlace
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // --- Modal de Tutorial ---
    const modal = document.getElementById('tutorialModal');
    const closeModalBtn = modal ? modal.querySelector('.close-modal') : null;
    const prevStepBtn = document.getElementById('prevStep');
    const nextStepBtn = document.getElementById('nextStep');
    const steps = modal ? modal.querySelectorAll('.step') : [];
    const dots = modal ? modal.querySelectorAll('.step-indicators .dot') : [];
    let currentStep = 0;

    function openModal() {
        if (!modal) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        showStep(0);
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showStep(index) {
        if (!steps.length) return;
        currentStep = Math.max(0, Math.min(index, steps.length - 1));

        steps.forEach((step, i) => {
            step.classList.toggle('active', i === currentStep);
        });

        if (dots.length) {
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentStep);
            });
        }

        if (prevStepBtn) prevStepBtn.disabled = currentStep === 0;
        if (nextStepBtn) {
            nextStepBtn.textContent = currentStep === steps.length - 1 ? 'Finalizar' : 'Siguiente';
        }
    }

    if (prevStepBtn) {
        prevStepBtn.addEventListener('click', () => {
            showStep(currentStep - 1);
        });
    }

    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                showStep(currentStep + 1);
            } else {
                closeModal();
            }
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Botón principal del banner de descarga: abre el tutorial
    const downloadBtn = document.getElementById('downloadBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            openModal();
        });
    }

    // Botón dentro del modal de tutorial (Paso 1): descarga el APK
    const downloadApkBtn = document.getElementById('downloadApkBtn');
    if (downloadApkBtn) {
        downloadApkBtn.addEventListener('click', () => {
            window.location.href = APK_URL;
        });
    }
});
