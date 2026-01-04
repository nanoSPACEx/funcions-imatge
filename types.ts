import { ReactNode } from "react";

export enum FunctionType {
  Referencial = 'Referencial',
  Emotiva = 'Emotiva',
  Connotativa = 'Connotativa',
  Poetica = 'Poètica',
  Fatica = 'Fàtica',
  Metalinguistica = 'Metalingüística'
}

export interface ImageFunction {
  id: FunctionType;
  title: string;
  altTitle: string;
  locationLabel: string;
  iconChar: string;
  definition: string;
  keyPhrase: string;
  examples: string[];
  color: string;
  textColor: string;
  borderColor: string;
}

export interface AssessmentItem {
  id: string;
  description: string;
  correctFunction: FunctionType;
  imagePlaceholder?: string;
}
