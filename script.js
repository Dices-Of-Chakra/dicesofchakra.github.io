// Navigation entre les sections principales
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const sectionId = this.dataset.section;
        
        // Retirer la classe active de tous les onglets et sections
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        // Ajouter la classe active au bouton et à la section cliqués
        this.classList.add('active');
        document.getElementById(sectionId).classList.add('active');
        
        // Réinitialiser les sous-onglets au premier
        const firstSubTab = document.querySelector(`#${sectionId} .sub-tab-btn`);
        if (firstSubTab) {
            firstSubTab.click();
        }
    });
});

// Navigation entre les sous-onglets
document.querySelectorAll('.sub-tab-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const tabId = this.dataset.tab;
        const currentSection = this.closest('.section');
        
        // Retirer la classe active de tous les sous-onglets dans cette section
        currentSection.querySelectorAll('.sub-tab-btn').forEach(b => b.classList.remove('active'));
        currentSection.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Ajouter la classe active au bouton et au contenu cliqués
        this.classList.add('active');
        const activeTab = currentSection.querySelector(`#${tabId}`);
        if (activeTab) {
            activeTab.classList.add('active');
        }
        
        e.preventDefault();
    });
});

// Initialiser le premier onglet au chargement
window.addEventListener('DOMContentLoaded', function() {
    // S'assurer que le premier onglet principal est actif
    const firstMainTab = document.querySelector('.tab-btn');
    if (firstMainTab) {
        firstMainTab.click();
    }
});
