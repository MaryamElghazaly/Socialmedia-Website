import React from 'react'
import { createContext, useState } from 'react';

// step 1: create context
export const CounterContext = createContext(0);

// step 2: create provider
export default function CounterContextProvider({ children }) {
    const [counter, setCounter] = useState(+localStorage.getItem("counter"));
    
    // step 3: return provider with value
    return <CounterContext.Provider value={{ counter, setCounter }}>
        {/* step 4 : wrap the app with the provider */}
        {children}
    </CounterContext.Provider>
}