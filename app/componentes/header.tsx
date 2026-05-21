import Link from "next/link";
import Nav from "./nav";

export default function Header() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="grid gap-4">
          <Link href="/" className="brand-link">
            <span className="brand-mark">TF</span>
            <span className="brand-copy">
              <small>TerraForma</small>
              <strong>Curriculos</strong>
            </span>
          </Link>
          <div className="header-note">
            <strong>Estrutura mais humana e acolhedora.</strong>
            <p>Cards e secoes com ritmo editorial.</p>
          </div>
        </div>
        <Nav />
      </div>
    </header>
  );
}
