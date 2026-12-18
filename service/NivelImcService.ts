import { NivelesImc, NivelImc } from "../model/NivelImc";

export const NIVELES_IMC:NivelesImc = require("../data/imc.json")

export function getNivel(imc:number):NivelImc {
  const nivel = NIVELES_IMC.find(niv => imc >= niv.extremoInferior && imc < niv.extremoSuperior)

  if (!nivel) {
    throw new Error("Nivel de IMC no encontrado")
  }

  return nivel
}
