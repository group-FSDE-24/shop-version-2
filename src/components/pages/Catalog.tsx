import { useContext, useEffect, useState } from "react"
import { productsArr } from "../../data"
import CatalogList from "../Catalog/CatalogList"
import { MyContext } from "../../App"
import { fetchProduct } from "../../reducer/fetchs"

function Catalog() {
  const { state, dispatch } = useContext(MyContext)
  const { products, sorting, searchValue } = state

  useEffect(() => {
    fetchProduct(dispatch)
  }, [])

  let filtered = searchValue === '' ? products
    : products.filter((item: any) => item.product_name.startsWith(searchValue))

  let sorted = filtered.toSorted((a: any, b: any) => sorting === "cheap"
    ? parseInt(a.product_price) - parseInt(b.product_price)
    : parseInt(b.product_price) - parseInt(a.product_price))

  return (
    <main className="catalog">
      <input onChange={(ev) => dispatch({ type: "GET_SEARCH_VALUE", payload: ev.target.value })
      } type="text" placeholder="SEARCH" name="search" />
      <select onChange={(ev) => dispatch({ type: "GET_SORTING_VALUE", payload: ev.target.value })} name="sorting">
        <option value="cheap">cheap</option>
        <option value="expensive">expensive</option>
      </select>
      <CatalogList products={sorted} />
    </main>
  )
}

export default Catalog
