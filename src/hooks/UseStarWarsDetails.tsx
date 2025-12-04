import { useState, useEffect } from "react";
import { starWarsApi } from "../api/starWarsApi";
import {Result} from "../interfaces/starWarsInterfaces";




interface UseStarWarsDetails {
    isLoadingCharacter: boolean;
    character: Result;
    description: string;
}

export const useStarWarsDetails = (url: string): UseStarWarsDetails => {
    const [isLoadingCharacter, setIsLoadingCharacter] = useState<boolean>(false);
    const [character, setCharacter] = useState<Result>({} as Result);
    const [description, setDescription] = useState<string>('');

    const loadCharacter = async () => {
        setIsLoadingCharacter(true);
        
        const respuesta = await starWarsApi.get<Result>(url);
        setCharacter(respuesta.data);
        
        const desc = `${respuesta.data.name} is a character from Star Wars. Birth year: ${respuesta.data.birth_year}, Gender: ${respuesta.data.gender}`;
        setDescription(desc);

        setIsLoadingCharacter(false)
    };

    useEffect(() => {
        loadCharacter();
    }, []);

    return { isLoadingCharacter, character, description };
}