import { Link } from "react-router-dom";
import Seo from "@/components/Seo";

const NotFound = () => (
  <main className="shell flex min-h-[80svh] flex-col items-start justify-center">
    <Seo title="Página não encontrada | Augusto Dantas" path="/" noindex />
    <h1 className="title">Esta página não existe.</h1>
    <p className="lead mt-4">O endereço pode ter mudado ou estar mal escrito.</p>
    <Link to="/" className="btn btn-primary mt-7">Ir para o início</Link>
  </main>
);

export default NotFound;
