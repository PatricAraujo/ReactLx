import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { prendasNatal } from "../data/prendasNatal";
import ComponentPrendaCard from "../components/prendasNatal/ComponentPrendaCard";
import ButtonComponent from "../components/ButtonComponent";

export default function ViewDetailsPrenda() {
    //vou pegar os 2 parametros passados para detalhes
    const { pessoaId, prendaId } = useParams();
    //uma const que vai guadar o objeto pessoa
    //find vai procurar até encontrar um item que bater com a condição
    // === usado pra exigir que ambos tenham o mesmo tipo e valor, ja que no obj é number e no url é string
    //Number usado pra converter o pessoaId que veio de string para "int/number";
    const pessoa = prendasNatal.find((pessoa) => pessoa.id === Number(pessoaId));

    const prenda = pessoa.prendas.find((prenda) => prenda.id === Number(prendaId))

    //condicional se não achar a pessoa ou prenda, mostrar erro ao inves de parar a aplicação
    if(!pessoa|| !prenda){
        return (
            <div className="container py-4">
                <p className="text-danger">Prenda não encontrada.</p>
                <Link to={'/prendas-natal'}>
                    <ButtonComponent>Voltar</ButtonComponent>
                </Link>
            </div>
        );
    }

    return (


        <div className="container py-4">
            <h4 >Responsável pela prenda: {pessoa.nome}</h4>

            <ComponentPrendaCard
                id={prenda.id}
                titulo={prenda.titulo}
                paraQuem={prenda.paraQuem}
                preco={prenda.preco}
                loja={prenda.loja}
                descricao={prenda.descricao}
            />

            <Link to={'/prendas-natal'}>
                <ButtonComponent>Voltar</ButtonComponent>
            </Link>
        </div>
    )
}