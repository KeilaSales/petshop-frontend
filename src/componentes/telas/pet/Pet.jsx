import { useEffect, useState } from "react";
import { getPetsAPI, deletePetPorCodigoAPI, cadastraPetAPI } from "../../../servicos/PetServico";
import { getTutoresAPI } from "../../../servicos/TutorServico";
import Tabela from "./Tabela";
import Formulario from "./Formulario";
import PetContext from "./PetContext";


function Pet() {
  const [listaObjetos, setListaObjetos] = useState([]);
  const [exibirForm, setExibirForm] = useState(false);
  const [objeto, setObjeto] = useState({ codigo: 0, nome: "", especie: "", raca: "", tutor: "" });
  const [listaTutores, setListaTutores] = useState([]);
  const [alerta, setAlerta] = useState({ status: "", message: "" });

  const recuperaPets = async () => {
    setListaObjetos(await getPetsAPI());
  };

  const recuperaTutores = async () => {
    setListaTutores(await getTutoresAPI());
  };

  const novoObjeto = () => {
    setObjeto({ codigo: 0, nome: "", especie: "", raca: "", tutor: "" });
    setExibirForm(true);
  };
  
  const editarObjeto = (pet) => {
    setObjeto(pet);
    setExibirForm(true);
  };

  const acaoCadastrar = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const metodo = objeto.codigo === 0 ? "POST" : "PUT";
    try {
      const retorno = await cadastraPetAPI(objeto, metodo);
      setAlerta({
        status: retorno.status || "success",
        message: retorno.message || (objeto.codigo === 0 ? "Pet cadastrado com sucesso!" : "Pet atualizado com sucesso!")
      });
      setExibirForm(false);
      recuperaPets();
    } catch (err) {
      setAlerta({ status: "error", message: "Erro ao salvar pet: " + err });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setObjeto({ ...objeto, [name]: value });
  };

  const remover = async (codigo) => {
    if (window.confirm("Deseja realmente remover este pet?")) {
      try {
        const retorno = await deletePetPorCodigoAPI(codigo);
        const msg = retorno.message || "";

        if (msg.includes("agendamentos_pet_fkey") || msg.includes("23503")) {
          setAlerta({
            status: "error",
            message: "Este pet não pode ser excluído pois possui agendamentos vinculados a ele. Remova os agendamentos primeiro!"
          });

        } else {
          setAlerta({
            status: retorno.status || "success",
            message: msg || "Pet removido com sucesso!"
          });
          if (retorno.status !== 'error') {
            recuperaPets();
          }
        }
      } catch (err) {
        setAlerta({ 
          status: "error", 
          message: "Erro ao remover pet!!"});
      }
          return;
       
  };

  useEffect(() => {
    recuperaPets();
    recuperaTutores();
  }, []);

  return (
    <PetContext.Provider value={{
      listaObjetos,
      listaTutores,
      remover,
      novoObjeto,
      editarObjeto,
      objeto,
      handleChange,
      acaoCadastrar,
      exibirForm,
      setExibirForm,
      alerta
    }}>
      <Tabela />
      <Formulario />
    </PetContext.Provider>
  );
}

export default Pet;