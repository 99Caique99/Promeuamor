
        // Script para criar os corações flutuantes
        document.addEventListener('DOMContentLoaded', () => {
            const heartContainer = document.getElementById('heart-container');

            function createHeart() {
                const heart = document.createElement('div');
                heart.classList.add('heart');
                
                // Define uma posição horizontal e duração de animação aleatórias
                heart.style.left = Math.random() * 100 + 'vw';
                heart.style.animationDuration = (Math.random() * 5 + 5) + 's'; // Duração entre 5s e 10s
                
                // Tamanhos variados
                const size = Math.random() * 1.5 + 0.5; // Tamanho entre 0.5rem e 2rem
                heart.style.fontSize = size + 'rem';

                // Corações diferentes (opcional, mas mantive o clássico para tons neutros)
                const hearts = ['🤍', '🌸', '💖']; // Usei corações brancos, florais e o rosa claro para complementar os neutros
                heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
                
                heartContainer.appendChild(heart);

                // Remove o coração depois que a animação termina
                setTimeout(() => {
                    heart.remove();
                }, 10000); // 10s (duração máxima da animação)
            }

            // Cria um novo coração a cada 500ms
            setInterval(createHeart, 500);
        });
