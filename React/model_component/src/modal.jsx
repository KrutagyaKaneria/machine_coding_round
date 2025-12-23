import { useEffect,useRef } from "react";

function Modal({isOpen,onClose,children}){
    const modalRef = useRef(null);

    useEffect(() => {
        const handleEsc = (e) => {
            if(e.key === 'Escape'){
                onClose();
            }
        }

        document.addEventListener("keydown",handleEsc);
        return () => document.removeEventListener("keydown",handleEsc);
    },[onClose]);

    const handleOutsideClick = (e) => {
        if(modalRef.current && !modalRef.current.contains(e.target)){
            onClose();
        }
    };

    if(!isOpen){
        return null;
    }


    return (
        <>
           <div className="overlay" onClick={handleOutsideClick}>
            <div className="modal" ref={modalRef}>
                {children}
                <button onClick={onClose}>Close</button>
            </div>
           </div>
        
        </>
    )
}

export default Modal