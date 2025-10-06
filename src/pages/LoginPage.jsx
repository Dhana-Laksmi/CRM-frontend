function LoginPage() {
  const loginUrl = "http://localhost:8080/oauth2/authorization/google";

  return (
    <a href={loginUrl}>
      <button>Login with Google</button>
    </a>
  ); 
}

export default LoginPage;
