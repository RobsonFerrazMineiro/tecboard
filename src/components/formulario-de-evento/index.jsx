import { Botao } from "../botao";
import { CampoDeEntrada } from "../campo-de-entrada";
import { CampoFormulario } from "../campo-formulario";
import { Label } from "../label";
import { ListaSuspensa } from "../lista-suspensa";
import { TituloFormulario } from "../titulo-fomulario";
import "./formulario-de-evento.estilo.css";

export function FormmularioDeEvento({ temas, aoSubmeter }) {
  function aoFormSubmitido(formData) {
    const evento = {
      capa: formData.get("capa"),
      tema: temas.find(function (item) {
        return item.id == formData.get("tema");
      }),
      data: new Date(formData.get("dataEvento")),
      titulo: formData.get("nomeEvento"),
    };
    aoSubmeter(evento);
  }

  return (
    <form className="form-evento" action={aoFormSubmitido}>
      <TituloFormulario> Preencha para criar um evento: </TituloFormulario>
      <div className="campos">
        <CampoFormulario>
          <Label htmlFor="nomeEvento"> Qual o nome do evento? </Label>
          <CampoDeEntrada
            type="text"
            id="nomeEvento"
            placeholder="Summer dev hits"
            name="nomeEvento"
          />
        </CampoFormulario>
        <CampoFormulario>
          <Label htmlFor="capaEvento">Qual o endereço da imagem da capa?</Label>
          <CampoDeEntrada
            type="text"
            id="capaEvento"
            placeholder="https://exemplo.com/capa.jpg"
            name="capa"
          />
        </CampoFormulario>
        <CampoFormulario>
          <Label htmlFor="dataEvento"> Data do evento? </Label>
          <CampoDeEntrada
            type="date"
            id="dataEvento"
            placeholder="01/01/2023"
            name="dataEvento"
          />
        </CampoFormulario>
        <CampoFormulario>
          <Label htmlFor="temaEvento"> Tema do evento? </Label>
          <ListaSuspensa id="temaEvento" name="tema" itens={temas} />
        </CampoFormulario>
      </div>
      <div className="acoes">
        <Botao type="submit"> Criar evento </Botao>
      </div>
    </form>
  );
}
