import type React from "react"
import { useState } from "react";

interface MyButtonProps{
    title:string | number;
    onClick?:()=> void;
    isValid?:boolean;
}

interface Book{
  name:string;
  price:number;
  author:string;
}

const Buttons:React.FC<MyButtonProps> = (props) => {
    const {title, onClick, isValid} = props;
    const [value, setValue] = useState<Book>({
      name:"English",
      price: 567,
      author: "Vikas Pal"
    })
  return (
    <div>
            <button disabled={isValid} 
            onClick={()=>{
              setValue({name:"Hindi", price:670, author:"Rahul"})
            }}>{title}</button>
            <p>Name: {value.name}</p>
            <p>Price: {value.price}</p>
            <p>Author: {value.author}</p>
    </div>
  )
}

export default Buttons

