// Navegación móvil
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
    
    // Simulación de funcionalidades
    simulateDashboardInteractions();
    simulateDeviceInteractions();
});

// Simulación de interacciones del dashboard
function simulateDashboardInteractions() {
    const timeRangeSelect = document.getElementById('timeRange');
    if (timeRangeSelect) {
        timeRangeSelect.addEventListener('change', function() {
            console.log('Rango de tiempo cambiado a:', this.value);
            // Aquí iría la lógica para actualizar el dashboard según el rango seleccionado
        });
    }
}

// Simulación de interacciones de dispositivos
function simulateDeviceInteractions() {
    // Simular clics en botones de dispositivos
    document.querySelectorAll('.device-actions .btn').forEach(button => {
        button.addEventListener('click', function() {
            const deviceCard = this.closest('.device-card');
            const deviceName = deviceCard.querySelector('h3').textContent;
            
            if (this.textContent.includes('Detalles')) {
                alert(`Mostrando detalles de: ${deviceName}`);
            } else if (this.textContent.includes('Configurar')) {
                alert(`Abriendo configuración de: ${deviceName}`);
            } else if (this.textContent.includes('Reconectar')) {
                alert(`Intentando reconectar: ${deviceName}`);
            } else if (this.textContent.includes('Mantenimiento')) {
                alert(`Programando mantenimiento para: ${deviceName}`);
            }
        });
    });
    
    // Simular cambio en configuración global
    const globalSchedule = document.getElementById('global-schedule');
    const energySaving = document.getElementById('energy-saving');
    const applyConfigBtn = document.querySelector('.device-controls .btn.primary');
    
    if (applyConfigBtn) {
        applyConfigBtn.addEventListener('click', function() {
            const schedule = globalSchedule ? globalSchedule.value : 'normal';
            const energyMode = energySaving ? energySaving.checked : false;
            
            alert(`Configuración aplicada:\n- Programación: ${schedule}\n- Modo ahorro: ${energyMode ? 'Activado' : 'Desactivado'}`);
        });
    }
}

// Simulación de inicio de sesión
document.querySelectorAll('.login-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (this.textContent.includes('Iniciar')) {
            const email = prompt('Ingrese su email:');
            const password = prompt('Ingrese su contraseña:');
            
            if (email && password) {
                alert('Inicio de sesión simulado correctamente');
                // Aquí redirigiríamos al dashboard en una implementación real
                window.location.href = 'dashboard.html';
            }
        } else {
            alert('Sesión cerrada');
            window.location.href = 'index.html';
        }
    });
});