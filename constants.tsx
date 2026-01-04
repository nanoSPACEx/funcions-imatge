import { FunctionType, ImageFunction, AssessmentItem } from './types';
import React from 'react';

export const FUNCTIONS_DATA: Record<FunctionType, ImageFunction> = {
  [FunctionType.Referencial]: {
    id: FunctionType.Referencial,
    title: "Funció Referencial",
    altTitle: "Informativa",
    locationLabel: "CONTEXT",
    iconChar: "📰",
    definition: "La imatge pretén informar de manera objectiva sobre la realitat. No busca embellir ni convèncer, sinó documentar un fet o una dada.",
    keyPhrase: "Això és el que hi ha",
    examples: [
      "Una fotografia de premsa d'un succés (sense retoc).",
      "Una radiografia mèdica.",
      "Un mapa del temps.",
      "Un senyal de trànsit informatiu (ex: 'Barcelona 20km')."
    ],
    color: "bg-blue-100",
    textColor: "text-blue-800",
    borderColor: "border-blue-300"
  },
  [FunctionType.Emotiva]: {
    id: FunctionType.Emotiva,
    title: "Funció Emotiva",
    altTitle: "Expressiva",
    locationLabel: "EMISSOR",
    iconChar: "🎭",
    definition: "La imatge projecta els sentiments, emocions o l'estat d'ànim de qui l'ha creat. És subjectiva i sovint distorsiona la realitat per mostrar com se sent l'autor.",
    keyPhrase: "Així em sento jo",
    examples: [
      "Un autoretrat amb filtres foscos i tristos.",
      "Pintura expressionista (ex: El Crit de Munch).",
      "Fotografia amb desenfocaments i colors irreals que transmeten angoixa o eufòria."
    ],
    color: "bg-purple-100",
    textColor: "text-purple-800",
    borderColor: "border-purple-300"
  },
  [FunctionType.Connotativa]: {
    id: FunctionType.Connotativa,
    title: "Funció Connotativa",
    altTitle: "Apel·lativa / Exhortativa",
    locationLabel: "RECEPTOR",
    iconChar: "🫵",
    definition: "L'objectiu principal és influir en l'espectador, convèncer-lo de fer alguna cosa o provocar-li una reacció directa (comprar, votar, conscienciar-se). És la reina de la publicitat.",
    keyPhrase: "Tu! Fes això / Compra això",
    examples: [
      "El cartell de l'Oncle Sam ('I Want YOU').",
      "Un anunci d'hamburguesa que et fa venir gana.",
      "Campanyes de trànsit impactants per a que condueixis a poc a poc.",
      "Cartells de propaganda política."
    ],
    color: "bg-red-100",
    textColor: "text-red-800",
    borderColor: "border-red-300"
  },
  [FunctionType.Poetica]: {
    id: FunctionType.Poetica,
    title: "Funció Poètica",
    altTitle: "Estètica",
    locationLabel: "MISSATGE",
    iconChar: "🎨",
    definition: "La forma és més important que el contingut. Es busca la bellesa, l'harmonia, la composició perfecta o l'impacte visual per si mateix. L'objectiu és el plaer visual.",
    keyPhrase: "Mira quina bellesa / Mira quin estil",
    examples: [
      "Fotografia de moda artística.",
      "Un bodegó on la llum és perfecta.",
      "Art abstracte.",
      "Focs artificials."
    ],
    color: "bg-pink-100",
    textColor: "text-pink-800",
    borderColor: "border-pink-300"
  },
  [FunctionType.Fatica]: {
    id: FunctionType.Fatica,
    title: "Funció Fàtica",
    altTitle: "De Contacte",
    locationLabel: "CANAL",
    iconChar: "👋",
    definition: "Imatges que serveixen per iniciar, mantenir o interrompre la comunicació. Busquen cridar l'atenció ('Eii, mira aquí!') o comprovar que el canal funciona. Són impactes visuals ràpids.",
    keyPhrase: "Hola? M'estàs mirant?",
    examples: [
      "Les cortinetes d'entrada d'un programa de TV.",
      "Un cartell de 'TEASER' (Pròximament...) que no explica res.",
      "Imatges que utilitzen contrastos molt forts només per atrapar la mirada."
    ],
    color: "bg-yellow-100",
    textColor: "text-yellow-800",
    borderColor: "border-yellow-300"
  },
  [FunctionType.Metalinguistica]: {
    id: FunctionType.Metalinguistica,
    title: "Funció Metalingüística",
    altTitle: "",
    locationLabel: "CODI",
    iconChar: "🎥",
    definition: "La imatge parla d'ella mateixa o del llenguatge visual. És 'cinema dins del cinema' o 'fotografia sobre la fotografia'. S'utilitza per reflexionar sobre com es creen les imatges.",
    keyPhrase: "Així és com soc feta",
    examples: [
      "El quadre Las Meninas (on es veu el pintor pintant).",
      "Una foto on es veu el reflex del fotògraf al mirall.",
      "Un 'Making of'.",
      "Una vinyeta de còmic on la mà del dibuixant esborra el personatge."
    ],
    color: "bg-indigo-100",
    textColor: "text-indigo-800",
    borderColor: "border-indigo-300"
  }
};

export const ASSESSMENT_ITEMS: AssessmentItem[] = [
  {
    id: 'item-1',
    description: "Un senyal de STOP",
    correctFunction: FunctionType.Connotativa
  },
  {
    id: 'item-2',
    description: "Una foto del DNI",
    correctFunction: FunctionType.Referencial
  },
  {
    id: 'item-3',
    description: "Un anunci de perfum on tot és oníric i bonic",
    correctFunction: FunctionType.Poetica
  },
  {
    id: 'item-4',
    description: "Un dibuix d'un ninot plorant desconsoladament",
    correctFunction: FunctionType.Emotiva
  },
  {
    id: 'item-5',
    description: "El pòster d'una pel·lícula on es veu l'equip de rodatge gravant",
    correctFunction: FunctionType.Metalinguistica
  }
];
