import { createContext, useState } from "react";

 const StoreContext = createContext()

export const StoreProvider = ({children}) => {
    const [storeId, setStoreId] = useState(null);

    return (
        <StoreContext.Provider value={{storeId, setStoreId}}>
            {children}
        </StoreContext.Provider>
    )
}

export default StoreContext;