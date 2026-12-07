import '../cards/Cards.css';
import ComponentPrendaCard from './ComponentPrendaCard';
import { prendasNatal } from '../../data/prendasNatal';


export default function PrendasBox() {
    return (
        <div className="container">
            <div className="row">
                <h5>Carregamento de Listas</h5>

                {prendasNatal.map((item) => (
                    <ComponentPrendaCard className="col-3" {...item} key={item.id} />
                ))}
            </div>
        </div>
    );
}
