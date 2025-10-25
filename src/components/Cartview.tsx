"use client";
import React from "react";
import { BackgroundGradient } from "./ui/background-gradient";

 
 


import { Formudata } from "@/types";


import { CardBody } from "./ui/3d-card";
import { CardContainer } from "./ui/3d-card";
import { CardItem } from "./ui/3d-card";
import { Button } from "./ui/button";
interface CardperfilProps {
  perfil: Formudata;
  onDelete: (id: string) => void;
}
const fechaformateada = (isoString: string): string => {
  if (!isoString) return 'nada';
  return new Date(isoString).toLocaleDateString();
};

export function Cardperfil({perfil, onDelete}:CardperfilProps) {
  return (
    
      <BackgroundGradient className="rounded-[22px]  bg-white dark:bg-zinc-900">
       
        
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
        <CardItem
          translateZ="50"
          className="text-xl font-bold text-neutral-600 dark:text-white"
        >
          {perfil.username} {perfil.apellido} 
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
        >
          {perfil.contenido}
        </CardItem>
        <CardItem
          translateZ="100"
          rotateX={20}
          rotateZ={-10}
          className="w-full mt-4"
        >
          Fecha: {fechaformateada(perfil.fecha)}
        </CardItem>
        <div className="flex justify-between items-center mt-20">
          
          <CardItem
            translateZ={20}
            translateX={40}
            as="div"
          >
            <Button 
              variant="destructive"
              onClick={() => onDelete(perfil.id)}
              size="sm"
              >Eliminar
              
            </Button>
            
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
     </BackgroundGradient>
   
  );
}
