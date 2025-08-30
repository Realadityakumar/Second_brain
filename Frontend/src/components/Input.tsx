export function Input({placeholder,reference}: {placeholder: string, reference: any}){
    return <div>
        <input  ref={reference} placeholder={placeholder} type={"text"} className="px-4 py-2 border-gray-500 border-2 rounded m-2" />
    </div>
}
