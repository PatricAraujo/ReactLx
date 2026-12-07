import { Outlet } from "react-router-dom"
import NavBar from '../NavBar'


//elementos a expandir para todas as rotas
export default function FrontOffice() {
    return (
        <>
            <NavBar/>

            {/* <p>conteudo</p> */}
            <Outlet />

            <p>rodapé</p>
        </>
    )
}