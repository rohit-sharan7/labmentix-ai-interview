// Base64 embedded logo (same as original)
const LOGO_SRC = "/j.png"

export default function NavLogo() {
  return (
    <div className="nav-logo">
      <img src={LOGO_SRC} alt="Labmentix" />
      <span>LABMENTIX</span>
    </div>
  )
}
