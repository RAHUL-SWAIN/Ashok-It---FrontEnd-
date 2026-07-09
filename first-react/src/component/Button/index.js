const Button = ({children, buttonType, size, clickHandler, type}) => {
    const getType = () => {
        if(buttonType === 'primary') {
            return 'btn-primary'
        } 
        else if(buttonType === 'secondary') {
            return 'btn-secondary'
        }
        else if(buttonType === 'tertiary') {
            return 'btn-link'
        } else {
            return 'btn-primary'
        }
    }

    const getSize = () => {
        if(size === 'large') {
            return 'btn-lg'
        } 
        else if(size === 'small') {
            return 'btn-sm'
        }else {
            return 'btn-md'
        }
    }

    return <button className={`btn ${getType()} ${getSize()}`} type={type} onClick={clickHandler}>{children}</button>
}

export default Button;