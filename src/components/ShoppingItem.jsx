import './cards/Cards.css'

export default function ShoppingItem({ item, quantidade }) {
    return (
        <div className="c-card">            
            <h6>{item} </h6> 
            <h6>{quantidade}</h6>           
        </div>
    )
}
