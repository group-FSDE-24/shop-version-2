export async function fetchProduct(dispatch) {
    const res = await fetch("http://localhost:5000/goods")
    const data = await res.json()
    console.log(data)
    dispatch({type:"GET_PRODUCTS", payload:data})
 }