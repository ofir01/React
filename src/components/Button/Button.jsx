import Buttin from './Button.css';



function Button(props) {

    return (
        <>  
        <h1>{props.textTitle}</h1>
            <button className={props.color}>{props.text}</button>
            </>

    )

}
export default Button;