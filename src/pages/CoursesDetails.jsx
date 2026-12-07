import { useParams } from "react-router-dom"

export default function CoursesDetails() {
    // preciso de fazer uma chamada à API para buscar o curso especifico, e para isso
    // preciso do parametro da rota
    let {name} = useParams();
    // console.log(name);

    return <>
        <p>Nome do Curso:</p>
        <p>Regime</p>
        <p>Conteudo:</p>
    </>
}