import AdminItem from "./AdminItem"



function AdminList({products}) {
    return (
        <ul>{products.map((item:any) => <AdminItem key={item.id} {...item}/>)}</ul>
    )
}

export default AdminList
