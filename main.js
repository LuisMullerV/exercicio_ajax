// script.js

async function carregarPerfilGitHub(username) {
  const url = `https://api.github.com/users/${username}`;

  try {
    console.log('Buscando dados em:', url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    const data = await response.json();
    console.log('Dados recebidos:', data);

    const avatarEl    = document.getElementById('avatar');
    const nameEl      = document.getElementById('name');
    const usernameEl  = document.getElementById('username');
    const reposEl     = document.getElementById('repos');
    const followersEl = document.getElementById('followers');
    const followingEl = document.getElementById('following');
    const linkEl      = document.getElementById('profile-link');

    avatarEl.src = data.avatar_url;
    avatarEl.alt = `Avatar de ${data.name || data.login}`;

    nameEl.textContent = data.name || 'Nome não informado';
    usernameEl.textContent = `@${data.login}`;

    reposEl.textContent     = data.public_repos;
    followersEl.textContent = data.followers;
    followingEl.textContent = data.following;

    linkEl.href = data.html_url;
    linkEl.textContent = 'Ver no Github';
  } catch (error) {
    console.error('Erro ao carregar dados do GitHub:', error);

    const nameEl     = document.getElementById('name');
    const usernameEl = document.getElementById('username');

    if (nameEl) {
      nameEl.textContent = 'Não foi possível carregar os dados 😢';
    }
    if (usernameEl) {
      usernameEl.textContent = '';
    }
  }
}

// só roda depois de o HTML estar pronto
document.addEventListener('DOMContentLoaded', () => {
  // troca aqui pelo usuário que você quiser
  carregarPerfilGitHub('LuisMullerV');
});
