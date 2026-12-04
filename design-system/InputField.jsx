const InputField = ({id, label, value, type='text', error, helperText, errorMessage, ...rest}) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const errId = `${inputId}-error`;
    return (
        <>
            <label htmlFor={inputId}>{label}</label>
                <input
                    id={inputId}
                    {...rest}
                    value={value}
                    type={type}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? errId : undefined}                    
                />
                <>{helperText}</>
                {error && <span id={errId}>{errorMessage}</span>}
        </>
        
    )

}