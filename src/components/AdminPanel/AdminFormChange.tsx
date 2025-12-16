import { useContext, useRef } from "react"
import type { PropsItem } from "../../types"
import { MyContext } from "../../App"

function AdminFormChange({ product_name, product_price, product_description, url, id }: PropsItem) {
    const { dispatch } = useContext(MyContext)
    const image = useRef(null)

    async function handleChange(ev) {
        ev.preventDefault()
        let product = Object.fromEntries([...new FormData(ev.target)]);
        console.log(image)
        let file = image.current.files[0];
        const formData = new FormData();
        let fileLoad = new FileReader(file)

        if (file) {
            formData.append("file", file);
        }
        formData.append("data", JSON.stringify(product));

        
      
        if(file){
            fileLoad.onload = (ev) => {
                product.url = ev.target.result;
                console.log(product)
                dispatch({type:"CHANGE_PRODUCT", payload: {...product,id}})
            };
            fileLoad.readAsDataURL(file);
        }else{
            dispatch({type:"CHANGE_PRODUCT", payload: {...product,id}})

        }


        const res = await fetch(`http://localhost:5000/change-admin/${id}`, {
            method: "PUT",
            body: formData,
        });

        const result = await res.json();
        console.log(result);
    }
    return (
        <form onSubmit={handleChange}>
            <input ref={image} type="file" />
            <input type="text" name="product_name" defaultValue={product_name} placeholder="product name" />
            <input type="text" name="product_description" defaultValue={product_description} placeholder="product description" />
            <input type="text" name="product_price" defaultValue={product_price} placeholder="product price" />
            <button>SAVE EDIT</button>
        </form>
    )
}

export default AdminFormChange
