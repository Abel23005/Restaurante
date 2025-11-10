// Manejo de autenticación
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            try {
                const response = await fetch('/api/auth/signin', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username, password })
                });
                
                if (response.ok) {
                    const data = await response.json();
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('username', data.username);
                    localStorage.setItem('roles', JSON.stringify(data.roles));
                    window.location.href = '/dashboard';
                } else {
                    let errorText = 'Error al iniciar sesión';
                    try {
                        const error = await response.json();
                        errorText = error.message || error.error || 'Credenciales incorrectas';
                    } catch (e) {
                        if (response.status === 401) {
                            errorText = 'Credenciales incorrectas. Verifica tu usuario y contraseña.';
                        } else if (response.status === 403) {
                            errorText = 'Acceso denegado.';
                        }
                    }
                    errorMessage.textContent = errorText;
                    errorMessage.classList.remove('d-none');
                }
            } catch (error) {
                errorMessage.textContent = 'Error de conexión. Verifica que el servidor esté corriendo.';
                errorMessage.classList.remove('d-none');
            }
        });
    }
});

// Función global para logout
window.logout = function() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('roles');
    window.location.href = '/login';
};

function getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
    };
}

