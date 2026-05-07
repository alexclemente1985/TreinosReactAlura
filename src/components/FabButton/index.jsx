import './fab-button.style.css'

export function FabButton({ children, ...props }) {
    return (
        <button className='fab' {...props}>
            {children}
        </button>
    )
}