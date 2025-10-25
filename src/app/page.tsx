'use client';

import { Cardperfil } from "@/components/Cartview"; 
import ProfileDialog from "@/components/Dialogo";
import { usePerfilData } from "@/hooks/usePerfilData";

export default function Home() {
  const {
    perfiles,
    manejarGuardarFormu,
    manejarEliminarFormu,
  } = usePerfilData();


  return (
    <div className="p-8">
      <div className="flex justify-center items-center mb-8">
      
      <ProfileDialog onSave={manejarGuardarFormu}/>  
      </div>
      
     
      <div className="mt-12">
        
      
        {perfiles.length === 0 && (
            <p className="text-center text-gray-500">No hay perfiles guardados. ¡Crea uno!</p>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
          
            {perfiles.map(perfilIndividual => (
                <Cardperfil
                    key={perfilIndividual.id}
                    perfil={perfilIndividual}          
                    onDelete={manejarEliminarFormu}  
                />
            ))}
        </div>
      </div>
    </div>
    );
  }