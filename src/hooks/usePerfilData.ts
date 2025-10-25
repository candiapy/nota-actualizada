'use client'
import { useState, useEffect } from "react"
import { Formudata } from "@/types";
import {v4 as uuidv4} from 'uuid';
const LOCAL_STORAGE_KEY_PERFIL = 'notasApp.formularioPerfilGuardado';

export function usePerfilData() {
  const [formuPerfilGuardado, setFormuPerfilGuardado] = useState<Formudata[]>([])

  useEffect(() => {
    try {
      const formuPerfilGuardadoLS = localStorage.getItem(LOCAL_STORAGE_KEY_PERFIL)
      if (formuPerfilGuardadoLS) {
        const parsedFormu: Formudata[] = JSON.parse(formuPerfilGuardadoLS)
        setFormuPerfilGuardado(parsedFormu)
      }
    } catch (error) {
      console.error('Error al cargar el formulario de perfil guardado:', error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_PERFIL, JSON.stringify(formuPerfilGuardado))
    } catch (error) {
      console.error('Error al guardar el formulario de perfil en localStorage:', error);
    }
  }, [formuPerfilGuardado]);
  const manejarGuardarFormu = (newFormu: Omit<Formudata,'id'>) => { 
    
    const formuFinal: Formudata = {
      id: uuidv4(),...newFormu
    };
      setFormuPerfilGuardado(prevFormu => [...prevFormu, formuFinal])
  };

  const manejarEliminarFormu = (idEliminar: string) => {
    setFormuPerfilGuardado(prevFormu => prevFormu.filter(formu => formu.id !== idEliminar))
  };

  return {
    perfiles: 
    formuPerfilGuardado, 
    manejarGuardarFormu,
    manejarEliminarFormu,
  };
}