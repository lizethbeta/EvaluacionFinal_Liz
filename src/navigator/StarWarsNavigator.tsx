import { createStackNavigator, StackScreenProps } from "@react-navigation/stack";
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStarWars } from "../screens/HomeStarWars";
import { StarWarsDetailsScreen } from "../screens/StarWarsDetailsScreen";
import { LocationScreen } from "../screens/LocationScreen";

type StarWarsNavigationProp = StackNavigationProp<RootStackParams, 'StarWarsDetails'>;

export type RootStackParams = {
    HomeStarWars: undefined;
    LocationScreen: undefined;
    StarWarsDetails: { id: string | number; name: string; img: string; url: string };
};

export const StarWarsNavigator = () => {
    const Stack = createStackNavigator<RootStackParams>();

    return (
        <Stack.Navigator
            initialRouteName="HomeStarWars"
            screenOptions={{
                headerMode: "float",
                headerShown: false,
            }}
        >
            <Stack.Screen name="HomeStarWars" component={HomeStarWars} />
            <Stack.Screen name="LocationScreen" component={LocationScreen} />
            <Stack.Screen name="StarWarsDetails" component={StarWarsDetailsScreen} />
        </Stack.Navigator>

    );

}