import {createContext,useContext} from 'react'
export const Cart=createContext(null)
export const useCart=()=>useContext(Cart)
