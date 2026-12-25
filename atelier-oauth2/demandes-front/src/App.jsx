import keycloak from './keycloak.js';

export default function App() {
  const roles = keycloak.tokenParsed?.realm_access?.roles || [];

  return (
    <main>
      <h1>Gestion des demandes</h1>
      <p>Connecté : <strong>{keycloak.tokenParsed?.preferred_username}</strong></p>
      <p>Rôles : {roles.join(', ')}</p>
      <button onClick={() => keycloak.logout({ redirectUri: 'http://localhost:5173/' })}>
        Se déconnecter
      </button>
    </main>
  );
}
