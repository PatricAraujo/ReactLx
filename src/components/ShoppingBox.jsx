import './cards/Cards.css'
import ShoppingItem from './ShoppingItem';
import { shoppingList } from '../data/CoreConcepts';

export default function ShoppingBox() {
    return (
        <div className="container">
            <div className="row">
                {/* ativar a div, single card, desativado cards separados */}
                {/* <div className='c-card'> */}
                    <h5>Lista de compras</h5>

                    {shoppingList.map((item) => (
                    <ShoppingItem className="col-3" item={item.item} quantidade={item.quantidade} key={item.id} />
                ))}

                    {/* {shoppingList.map((item) => (
                        <ShoppingItem className="col-3"
                            key={item.id}
                            item={item.item}
                            quantidade={item.quantidade}
                        />
                    ))} */}
                {/* </div> */}
            </div>
        </div>
    );
}