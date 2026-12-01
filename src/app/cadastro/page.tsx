import CadastroForm from "@/components/CadastroForm";
import FundoCapas from "@/components/FundoCapas";

export const metadata = { title: "Cadastro | PlayLog" };

export default function PaginaCadastro() {
  return (
    <section className="relative flex min-h-[calc(100vh-72px-110px)] items-center justify-center overflow-hidden p-4">
      <FundoCapas />
      <CadastroForm />
    </section>
  );
}
