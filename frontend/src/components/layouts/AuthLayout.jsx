import './AuthLayout.css'

const AuthLayout = ( {children} ) => {
  console.log("AuthLayout rendered");
  return (
    <div className="auth-container">
      <div className="auth-signin">
        <img src="https://i.pinimg.com/736x/dc/b3/cd/dcb3cdc7ef0a23a117c246b4ce093324.jpg" alt="logo" id='logo'/>
        {children}
      </div>
    </div>
  )
}

export default AuthLayout
