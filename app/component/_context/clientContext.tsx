
"use client";

import { createContext, useEffect, useState } from "react";

export type Client = {
  id: number;
  name: string;
  company: string;
  platform: string;
  email: string;
  phone: string;
  location: string;
  comments?: string;
};

type ClientsContextType = {
  clients: Client[];
  addClient: (client: Client) => void;
};

export const ClientsContext = createContext<ClientsContextType | null>(null);
export function ClientsProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    useEffect(() => {
  const savedClients = localStorage.getItem("client");
if(savedClients){
   const parsedClients=  JSON.parse(savedClients)
   setClients(parsedClients)
}
  setIsLoaded(true)
}, []);
    useEffect(()=>{
       if(isLoaded){
        localStorage.setItem("client", JSON.stringify(clients))
       }
       console.log("Saved:", clients);
    },[clients ,isLoaded])
    const addClient = (client: Client) => {
    setClients((prev) => [...prev, client]);
  };

  return (
    <ClientsContext.Provider value={{ clients, addClient }}>
      {children}
    </ClientsContext.Provider>
  );
}
