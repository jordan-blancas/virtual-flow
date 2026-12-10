import Hero from "../components/Hero";
import AreasDeTrabajo from "../components/AreasDeTrabajo";
import Beneficios from "../components/Beneficios";
import Proceso from "../components/Proceso";
import Formulario from "../components/Formulario";
import Paquetes from "../components/Paquetes";
import Ecosistema from "../components/Ecosistema";
import StackTecnologico from "../components/StackTecnologico";
import Testimonios from "../components/Testimonios";
import Perfil from "../components/Perfil";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <AreasDeTrabajo />
      <Beneficios />
      <Proceso />
      <Formulario />
      <Paquetes />
      <Ecosistema />
      <Testimonios />
      <StackTecnologico />
      <Perfil />
      <Footer />
    </>
  );
}
