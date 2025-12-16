import type { PropsItem } from "../../types"

function CatalogItem({ product_name, product_price, product_description, url, id }: PropsItem) {
    return (
        <li>
            <img src={url} alt={product_name} />
            <h2>{product_name}</h2>
            <p>{product_description}</p>
            <p>{product_price}</p>
        </li>
    )
}

export default CatalogItem
