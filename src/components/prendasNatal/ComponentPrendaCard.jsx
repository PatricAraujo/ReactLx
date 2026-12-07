import gift from '../../assets/gift.png'
import './Prendas.css'

export default function ComponentPrendaCard({ id, titulo, paraQuem, preco, loja, descricao }) {
    return (
        <div className="c-card">
            <h3>Prenda: {titulo}</h3>
            <h6>para quem: {paraQuem}</h6>
            <h6>preço: {preco}</h6>
            <h6>loja: {loja}</h6>
            <h6>descrição: {descricao}</h6>
            <img src={gift} alt="" />
        </div>
    );
}