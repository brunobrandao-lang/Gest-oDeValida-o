import './style.css'

export default function HomePage() {
  return (
    <main className="home-page" style={{ padding: '2rem', fontFamily: 'Arial, Helvetica, sans-serif' }}>
      <h1>Bem-vindo(a) à Gestão de Usuários</h1>
      <p>
        Esta é a página inicial do sistema de gestão de usuários. Aqui você pode cadastrar novos
        usuários, editar informações existentes e visualizar a lista completa de usuários.
      </p>
      <p>
        Use a navegação para acessar as páginas de cadastro e lista. Comece criando seu primeiro
        usuário ou revise os usuários já cadastrados.
      </p>
    </main>
  )
}