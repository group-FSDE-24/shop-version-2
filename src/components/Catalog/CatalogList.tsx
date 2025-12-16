import { useState } from "react"
import CatalogItem from "./CatalogItem"



function CatalogList({products}) {
    return (
        <ul>{products.map((item:any) => <CatalogItem key={item.id} {...item}/>)}</ul>
    )
}

export default CatalogList
