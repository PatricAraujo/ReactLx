import { Link } from "react-router-dom";
import { useState } from "react";
import { prendasNatal } from "../data/prendasNatal";
import ButtonComponent from "../components/ButtonComponent";

export default function ViewPrendas() {
    // Guarda apenas o id da pessoa que está aberta (ou null quando nenhuma está)
    const [pessoaAbertaId, setPessoaAbertaId] = useState(null);

    function handleShow(pessoaId) {
        setPessoaAbertaId(pessoaId);
    }

    function handleClose() {
        setPessoaAbertaId(null);
    }

    //  1 - verifica se os dados exitem e se é um array valido 
    //  2 - pessoa.prendas.length > 0? verifica se os itens dentro do array é maior que zero  
    const dadosValidos = Array.isArray(prendasNatal) && prendasNatal.length > 0;
    if (!dadosValidos) {
        return (
            <div className="container py-4">
                <p className="fw-bold">Lista de Prendas</p>
                <div className="alert alert-danger" role="alert">
                    Erro ao carregar os dados das prendas de Natal.
                </div>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <p className="fw-bold">Lista de Prendas</p>

            <div className="row g-3">
                {/* aqui vou mapear o nome das pessoas e mostrar */}
                {/* vai mapear o obj e trazer todas as pessoas e criar um card pra cada pessoa*/}
                {/* depois, verifica se esta pessoa específica é a que está aberta no momento */}
                {prendasNatal.map((pessoa) => {
                    const isAberta = pessoaAbertaId === pessoa.id;

                    return (
                        <div key={pessoa.id} className="col-12 col-md-6">
                            <div className="card p-3 h-100">
                                {/* mostra o nome */}
                                <h5>
                                    {/* aqui vou ter q mandar o id pq tava abrindo todos os botoes quando clicava, mandar o id pra função
                                    e mostrar só ele. */}
                                    <ButtonComponent
                                        isActive={isAberta}
                                        functionForClick={() => handleShow(pessoa.id)}
                                    >
                                        {pessoa.nome}
                                    </ButtonComponent>
                                </h5>

                                {isAberta ? (
                                    <>
                                        {/* verificação se há prendas na lista usando a constante dadosValidos*/}


                                        {pessoa.prendas.length > 0 ? (
                                            <ul className="mb-0">
                                                {/* aqui vou mapear dentro de cada pessoa pra trazer as prendas relacionadas */}
                                                {pessoa.prendas.map((prenda) => (
                                                    <li key={prenda.id}>
                                                        <Link to={`/prenda-details/${pessoa.id}/${prenda.id}`}>
                                                            {prenda.titulo}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) :
                                            <p className="mb-0">não há prendas na lista</p>
                                        }

                                        <p><ButtonComponent functionForClick={handleClose}>Fechar lista</ButtonComponent></p>
                                    </>
                                ) : (
                                    <>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}