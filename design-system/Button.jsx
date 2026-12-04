const Button = ({type='button', onClick, disabled, loading, text, variant='primary', size='md', ...rest}) => {
    const handleClick = (e) => {
        if(disabled || loading) return;
        onClick?.(e);
    }
    return (
        <button
            type={type}
            disabled={disabled || loading}
            className={`${variant}-${size}`}
            onClick={handleClick}
            aria-busy={loading || undefined}
            aria-disabled={loading || undefined}
            {...rest}
        >
            {loading ? "Loading..." : text}
        </ button>
    )
}