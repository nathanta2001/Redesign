
document.addEventListener('DOMContentLoaded', () => {

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);


 
    themeToggle.addEventListener('click', () => {
        const newTheme = body.classList.contains('light-mode') ? 'dark' : 'light';
        
       
        localStorage.setItem('theme', newTheme);

        applyTheme(newTheme);
    });

    function applyTheme(theme) {
        if (theme === 'light') {
            body.classList.add('light-mode');
            themeToggle.textContent = '🌙';
            themeToggle.setAttribute('aria-label', 'Mudar para o tema escuro');
        } else {
            body.classList.remove('light-mode');
            themeToggle.textContent = '☀️';
            themeToggle.setAttribute('aria-label', 'Mudar para o tema claro');
        }
    }

});