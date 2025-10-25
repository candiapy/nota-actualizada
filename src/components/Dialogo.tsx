'use client'
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Formudata } from "@/types";


interface ProfileDialogProps {
  onSave: (newFormu: Omit<Formudata,'id'>) => void;
}

export default function ProfileDialog({onSave}:ProfileDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [Nuevoformu, setNuevoformu ] = useState<Omit<Formudata,'id'>>({
    contenido: '',
    fecha: '',
    username: '',
    apellido: ''
  });
  

  
  const manejarCambioFormu = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNuevoformu(prevFormu => ({
      ...prevFormu,
      [name]: value,
    }));
  };
  
  const manejarGuardarFormu = (e: React.FormEvent) => {
    e.preventDefault();
  if (!Nuevoformu.contenido.trim() || !Nuevoformu.username.trim() || !Nuevoformu.apellido.trim() || !Nuevoformu.fecha.trim()) {
      alert('Por favor, complete todos los campos antes de guardar.');
      return;
  }
  if (onSave) {
      onSave(Nuevoformu);
    }
    setIsOpen(false);
    
    setNuevoformu({
      contenido: '',
      fecha: '',
      username: '',
      apellido: ''
    });

   

    
    }
  
  return (
    <div className="p-4">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        
          
            <Button className="px-3 py-6 " variant="outline" onClick={()=> setIsOpen(true)}>Open Dialog</Button>
         
          <DialogContent className="sm:max-w-[425px]"> 
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you&apos;re
                done.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={manejarGuardarFormu}>
            
            <div className="grid gap-4 py-4"> 
              
              {/* CAMPO DE CONTENIUDOOO*/}
              <div className="grid gap-3"> 
                <label htmlFor="contenido">Contenido/Nita</label>
                <textarea 
                name="contenido" 
                id="name-1"
                placeholder="Escribe algo"
                className="w-full p-4 border border-gray-300 rounded-lg "
                value={Nuevoformu.contenido}
                onChange={manejarCambioFormu}
                ></textarea>
               
              </div>
              
              {/* CAMPO DEL NOMBREEE*/}
              <div className="grid gap-3">
                <Label htmlFor="username-1">Username</Label>
                <Input id="username-1" name="username" value={Nuevoformu.username} onChange={manejarCambioFormu}/>
              </div>
              {/* CAMPO DE APELLIDOO */}
              <div className="grid gap-3"> 
                <Label htmlFor="apellido-1">Apellido</Label>
                <Input id="apellido-1" name="apellido" value={Nuevoformu.apellido} onChange={manejarCambioFormu} />
              </div>
              
              <div className="grid gap-3">
                <Label htmlFor="fechaSeleccionada">Seleccione la Fecha</Label>
                <input type="date" 
                id="fecha"
                name="fecha"
                value={Nuevoformu.fecha}
                onChange={manejarCambioFormu} />
              </div>
            </div>
            
            <DialogFooter>
             
                <Button type="button" variant="outline" onClick={()=> setIsOpen(false)}>Cancel</Button>
              
              
                <Button type="submit">Guardar</Button>
              
            </DialogFooter>
              </form>
          </DialogContent>
        
      </Dialog>
    </div>
  )
}

