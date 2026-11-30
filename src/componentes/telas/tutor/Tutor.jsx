import { useEffect, useState } from "react";
import { getTutoresAPI, deleteTutorPorCodigoAPI, cadastraTutorAPI } from "../../../servicos/TutorServico";
import TutorContext from "./TutorContext";
import Tabela from "./Tabela";
import Formulario from "./Formulario";

function Tutor() {
  const [listaObjetos, setListaObjetos] = useState([]);
  const [exibirForm, setExibirForm] = useState(false);
  const [objeto, setObjeto] = useState({ codigo: 0, nome: "", telefone: "", email: "" });
  const [alerta, setAlerta] = useState({ status: "", message: "" });


  const recuperaTutores = async () => {
    setListaObjetos(await getTutoresAPI());
  };

  const novoObjeto = () => {
    setObjeto({ codigo: 0, nome: "", telefone: "", email: "" });
    setExibirForm(true);
  };

  const editarObjeto = (tutor) => {
    setObjeto(tutor);
    setExibirForm(true);
  };

  const acaoCadastrar = async (e) => { 
   if (e && e.preventDefault) e.preventDefault();
    const metodo = objeto.codigo === 0 ? "POST" : "PUT";
    try {
      const retorno = await cadastraTutorAPI(objeto, metodo);
      setAlerta({
        status: retorno.status || "success",
        message: retorno.message || (objeto.codigo === 0 ? "Tutor cadastrado com sucesso!" : "Tutor atualizado com sucesso!")
      });
      setExibirForm(false);
      recuperaTutores();
    } catch (err) {
      setAlerta({ status: "error", message: "Erro ao salvar tutor." });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setObjeto({ ...objeto, [name]: value });
  };

  const remover = async (codigo) => {
    if (window.confirm("Deseja realmente remover este tutor?")) {
      try {
        const retorno = await deleteTutorPorCodigoAPI(codigo);
        setAlerta({
          status: retorno.status || "success",
          message: retorno.message || "Tutor removido com sucesso!"
        });
        if (retorno.status !== 'error') {
          recuperaTutores();
        }
      } catch (err) {
        setAlerta({ status: "error", message: "Erro ao remover tutor: " + err });
      }
    }
  };

  useEffect(() => {
    recuperaTutores();
  }, []);

  return (
    <TutorContext.Provider value={{
      listaObjetos,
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
    </TutorContext.Provider>
  );
}

export default Tutor;