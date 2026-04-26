import './Bags.css'

export function Bags ({status, label, price, image, alt}){

    return (
    <article>
        <span>{status}</span>
        <img src={image} alt={alt}/>
        <p>{label}</p>
        <h4>{price}</h4>
    </article>
    );
}
