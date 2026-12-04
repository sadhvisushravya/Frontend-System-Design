import { useState, useEffect, useRef, useId } from "react";
import {createPortal} from 'react-dom';

function Modal({open, onClose, clickOnBackgroundClose=true, title, children, ...rest}) {
    const ref = useRef(null);
    const titleId = useId();

    useEffect(() => {
        const dlg = ref.current;
        if(open && !dlg.open) dlg.showModal();
        if(!open && dlg.open) dlg.close();
    }, [open])

    return createPortal(
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(e) => {
                if(clickOnBackgroundClose && e.target===ref.current) onClose();
            }}
            aria-labelledby={titleId}
            {...rest}
        >
            <h2 id={titleId}>
                {title}
            </h2>
            {children}
        </ dialog>,
        document.body
    )
}

function Parent() {
    const[open, setOpen] = useState(false);
    return (
        <>
            <button onClick={() => setOpen(true)}>Open</button>
            <Modal open={open} onClose={() => setOpen(false)} title="Delete for sure?">
                <p>Do you want to delete?</p>
                <button onClick={() => setOpen(false)}>Delete</button>
                <button onClick={() => setOpen(false)}>Cancel</button>
            </Modal>
        </>
    )
}