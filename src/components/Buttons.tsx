import type React from "react"

interface MyButtonProps{
    title:string | number;
    onClick?:()=> void;
    isValid?:boolean;
}

const Buttons:React.FC<MyButtonProps> = (props) => {
    const {title, onClick, isValid} = props;
  return (
    <div>
            <button onClick={onClick} disabled={isValid}  >{title}</button>
    </div>
  )
}

export default Buttons

