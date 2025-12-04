import {starWarsApi} from "../api/starWarsApi";
import { useEffect, useState, useRef } from "react";
import {StarWars, Result, newStarwarsLis} from "../interfaces/starWarsInterfaces";



 interface UseStarWars {
    isLoading: boolean;
    simpleStarwarsList: newStarwarsLis[];
    LoadStarWars: () => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    filteredList: newStarwarsLis[];

 }



 export const useStarWars = (): UseStarWars => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [simpleStarwarsList, setsimpleStarwarsList]= useState<newStarwarsLis[]>([]);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const nexPageUrl = useRef("people/")

    const filteredList = simpleStarwarsList.filter(character =>
        character.name.toLowerCase().includes(searchQuery.toLowerCase())
    );


    const LoadStarWars = async() => {
        if (isLoading) return; 
        setIsLoading(true);
        const respuesta = await starWarsApi.get<StarWars>(nexPageUrl.current);
        nexPageUrl.current = respuesta.data.next;
        mapStarWarsList(respuesta.data.results);
        setIsLoading(false);


    }


    const mapStarWarsList = (characterList: Result[]) => {
        const  NewStarwarsLis: newStarwarsLis[] = characterList.map(({name,url}) => {
        const urlParts = url.split('/');
        const id = urlParts[urlParts.length - 2];
        const img = `https://vieraboschkova.github.io/swapi-gallery/static/assets/img/people/${id}.jpg`;
        return {name,url,id,img};





        });

    setsimpleStarwarsList((prevList) => [...prevList,...NewStarwarsLis]);
    setIsLoading(false);
      


    }

    useEffect(() => {
        LoadStarWars();
    },[]);

    return {
        isLoading,
        simpleStarwarsList,
        LoadStarWars,
        searchQuery,
        setSearchQuery,
        filteredList
    }

    



 



 

 }
