import { useState } from 'react'
import ButtonComponent from './ButtonComponent';
import './CourseGoal.css';
import { EXAMPLES } from '../data/CoreConcepts';

function CourseGoal({ title = 'Software Engineering', description = 'Não há descrição disponível' }) {

    //HOOK DO REACT: USESTATE
    const [myCourse, setMyCourse] = useState();
    //ver ser está recebendo os dados
    // console.log(EXAMPLES);

    function handleClick(message) {
        setMyCourse(message);
    }

    return (
        <div className="CourseGoal">
            <h2>Title: {title}</h2>
            <p>Description: {description}</p>
            {/* eu não tenho o myCourse? então seleciona um topico :(setiver) carrega o bloco */}
            {!myCourse ? (<p>Pf seleciona um tópico:</p>) :
                (
                    <>
                        <h2>Title: {EXAMPLES[myCourse].title}</h2>
                        <p>Description:  {EXAMPLES[myCourse].description}</p>
                    </>
                )}

            <menu>
                <ButtonComponent isActive={myCourse == 'jsx'} functionForClick={() => handleClick("jsx")}>
                    JSX
                </ButtonComponent>
                <ButtonComponent isActive={myCourse == 'props'} functionForClick={() => handleClick("props")}>
                    Props
                </ButtonComponent>
                <ButtonComponent isActive={myCourse == 'state'} functionForClick={() => handleClick("state")}>
                    State
                </ButtonComponent>
            </menu>

            <div>
                <p>{myCourse}</p>
                {/* <h2>Title: {EXAMPLES[myCourse].title}</h2>
                <p>Description:  {EXAMPLES[myCourse].description}</p> */}
            </div>
        </div>
    )
}

// function CourseGoal() {
//     return(
//     <>
//     <h2>Title: </h2>
//     <p>Description: </p>
//     </>
//     )
// }

export default CourseGoal