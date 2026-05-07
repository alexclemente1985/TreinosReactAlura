import { useEffect, useRef } from "react";
import "./styles.css"
import { IconClose } from "../icons";

export function Dialog({isOpen, onClose, children}) {
    //const dialog = document.querySelector("dialog");
    // const showButton = document.querySelector("dialog + button");
    // const closeButton = document.querySelector("dialog button");

    const dialogRef = useRef(null) //garante a referência ao dialog para evitar erro de null
    
    useEffect(()=>{
        if(isOpen){
            openDialog()
        } else {
            closeDialog()
        }
    },[isOpen])

    useEffect(() => {
        const dialog = dialogRef.current
        //Necessário pois react não captura esse evento ao apertar o botão ESC
        dialog?.addEventListener('close', onClose)
        // Função de retorno somente é executada com o desmonte do componente Dialog (ao clicar em fechar) - Função de limpeza
        return () => {
            dialog?.removeEventListener('close', onClose)
        }
    }, [onClose])

    // "Show the dialog" button opens the dialog modally
    const openDialog = () => {
        dialogRef.current.showModal();
    };

    // "Close" button closes the dialog
    const closeDialog = () => {
        dialogRef.current.close();
    };

    return (
        <>
            <dialog className="dialog" ref={dialogRef}>
                <div className="btn-close-wrapper">
                    <button className="btn-close" autoFocus onClick={onClose}>
                        <IconClose/>
                    </button>
                </div>
                <div className="body">
                    {children}
                </div>
                
            </dialog>
            {/* <button onClick={openDialog}>Show the dialog</button> */}
        </>
    )
}