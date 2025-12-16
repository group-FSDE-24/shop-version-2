import { useState } from "react"
import type { PropsItem } from "../../types"
import AdminFormChange from "./AdminFormChange"

function AdminItem({ product_name, product_price, product_description, url, id }: PropsItem) {
    const [formVisible, setFormVisible] = useState(false)

    return (
        <li>
            <img src={url} alt={product_name} />
            <h2>{product_name}</h2>
            <p>{product_description}</p>
            <p>{product_price}</p>
            <button onClick={() => setFormVisible(!formVisible)}>EDIT</button>
            {formVisible && <AdminFormChange  
            product_name={product_name}
            product_price={product_price}
            product_description={product_description}
            url={url}
            id={id}/>}
            <button>delete</button>
        </li>
    )
}

export default AdminItem
