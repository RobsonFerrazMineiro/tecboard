import "./botao.estilos.css";

export function Botao({ children, type = "button" }) {
  return (
    <button className="botao" type={type}>
      {children}
    </button>
  );
}
