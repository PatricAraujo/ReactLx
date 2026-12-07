import { useState } from 'react'
import ButtonComponent from './ButtonComponent';
import './delete.css'


export default function Delete() {

    // const [valorNoMomento, FunçãoDeAtualizar] = useState(ValorInicial)
    const [showConfirm, setShowConfirm] = useState(false);

    //função de atualização de estado de true para false - vindo do botão Delete
    function handleOpen() {
        setShowConfirm(true);
    }

    //função de atualização de estado de true para false - vindo do botão Confirm
    function handleConfirm() {
        setShowConfirm(false);
    }

    return (
        <div>
            {/* se showConfirm for true, então mostra a div, else, retorna null (não faz nada)*/}
            {showConfirm ?
                (
                    <div data-testid="alert" id="alert">
                        <h2>Are you sure?</h2>
                        <p>These changes can't be reverted!</p>
                        <ButtonComponent functionForClick={handleConfirm}>Confirm</ButtonComponent>
                    </div>
                ) :
                <>
                    {/* ao clicar no botão delete, atualiza o valor para true e mostra a div de confirmação */}
                    <ButtonComponent functionForClick={handleOpen}>Delete</ButtonComponent>
                </>
            }


        </div>
    );
}