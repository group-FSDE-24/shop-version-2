export let initialState = {
    products:[],
    searchValue:'',
    sorting:'cheap'
}

export function reducer(state, action) {
    if(action.type === "GET_PRODUCTS"){
        return {...state, products:action.payload}
    }else if(action.type === "GET_SEARCH_VALUE"){
        return {...state, searchValue:action.payload}
    }else if(action.type === "GET_SORTING_VALUE"){
        return {...state, sorting:action.payload}
    }else if(action.type === "CHANGE_PRODUCT"){
        let newArr = [...state.products]
        let productIndex = newArr.findIndex((item) => item.id  === action.payload.id)
        newArr[productIndex].product_name = action.payload.product_name
        newArr[productIndex].product_description = action.payload.product_description
        newArr[productIndex].product_price = action.payload.product_price
        if(action.payload.url){
            newArr[productIndex].url = action.payload.url
        }
        return {...state, products:newArr}
    }

    return state
}