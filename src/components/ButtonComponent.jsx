import './ButtonComponent.css'

function ButtonComponent({children,functionForClick, isActive}) {

    return (
        <button onClick={functionForClick} className={`btn btn-primary ${isActive && 'active'}`} >{children}</button>
    )
}

export default ButtonComponent