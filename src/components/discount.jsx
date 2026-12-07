import {useState} from "react";
import ButtonComponent from "./ButtonComponent";

export default function Discount() {

    // const [valorNoMomento, FunçãoDeAtualizar] = useState(ValorInicial)
    const [price, setPrice] = useState(100)

    return (
        <div>
            <p data-testid="initial-price">Valor initial is 100€</p>

            <ButtonComponent functionForClick={() => setPrice((prev) => prev - 25) }>Apply Discount</ButtonComponent>           

            <p data-testid="discount-price">Valor with discount is {price}€</p>
        </div>
    );
}

