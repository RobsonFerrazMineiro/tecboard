import "./lista-suspensa.estilos.css";

export function ListaSuspensa({ itens, ...rest }) {
  return (
    <select {...rest} className="lista-suspensa" defaultValue="">
      <option value="" disabled className="opcao">
        Selecione uma opção
      </option>
      {itens.map(function (item) {
        return (
          <option key={item.id} value={item.id} className="opcao">
            {item.nome}
          </option>
        );
      })}
    </select>
  );
}
