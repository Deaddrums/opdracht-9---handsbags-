import './button.css'

function Button({type, label, disabled}) {
function printLabel () {
    console.log(label)
}
    return (
        <button type={type} onClick={printLabel} disabled={disabled}>{label}</button>
    );
}

export default Button;

