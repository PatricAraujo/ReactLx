import LoginBox from '../components/Login'
import Discount from '../components/discount'
import Delete from '../components/delete'
import CardBox from '../components/cards/CardBox'
import ShoppingBox from '../components/ShoppingBox'
import FirstComponent from '../components/FirstComponent'
import Header from '../components/Header'
import MainGoal from '../components/MainGoal'
import CourseGoal from '../components/CourseGoal'
import { objetivos, userData, title, description, cGoal } from '../data/ourData'

export default function ContentPage() {
    return <div>
        <h6>Conteúdos</h6>

        <ShoppingBox />
        <CardBox />
        <FirstComponent />
        {/* aqui vai aparecer default, pq não demos parâmetros a função */}
        <CourseGoal
        // title={title[0]}
        // description={description[0]}
        />

        {/* aqui tu vai estar dando os valores vindo do "data" que é valores reutilizáveis, no caso 2 arrays */}
        <CourseGoal
            title={title[0]}
            description={description[0]}
        />

        {/* aqui tu ta passando o valor tbm vindo do "data" mas é um objeto que tem exatamente os mesmos parâmetros que a função pede, então se usa os ... */}
        <CourseGoal{...cGoal}
        />


        <Header />

        <MainGoal
            goal={objetivos[0]}
        />
        <MainGoal
            goal={objetivos[1]}
        />
        <MainGoal
            goal={objetivos[2]}
        />

        <Delete />
        <Discount />
        <LoginBox user="Patric Araujo" />
    </div>
}