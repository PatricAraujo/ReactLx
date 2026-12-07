import ButtonComponent from "./ButtonComponent"
//primeiro compomente
function FirstComponent() {
    return (
        <>
            <p>Primeiro component de React!</p>
            <ButtonComponent functionForClick={() => alert('Registar clicked!')}>Registar</ButtonComponent>
        </>
    )
}

export default FirstComponent