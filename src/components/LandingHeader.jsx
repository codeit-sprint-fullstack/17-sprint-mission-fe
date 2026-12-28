import Logo from './Logo'
import './LandingHeader.css'

function LandingHeader() {
  return (
    <header className="landing-header">
      <div className="landing-header-inner">
        <Logo className="landing-header-logo" />
        <button type="button" className="landing-header-login">
          로그인
        </button>
      </div>
    </header>
  )
}

export default LandingHeader
