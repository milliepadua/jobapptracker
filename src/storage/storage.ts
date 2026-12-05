import AsyncStorage from "@react-native-async-storage/async-storage";
import { Application } from "../schemas/applicationSchema";

const KEY = "applications";

// load the list from the device. Returns an empty list if nothing is saved yet.
export async function loadApplications(): Promise<Application[]> 
{
    try {
        const text = await AsyncStorage.getItem(KEY);
        if (text === null) {
            return []; // first time the app runs
        }
        return JSON.parse(text);
    }   catch (error) {
        console.log("Could not load applications", error);
        return [];
    }
}

// AsyncStorage only stores strings, so we use JSON.stringify
export async function saveApplications(list: Application[]) {
    try {
        await AsyncStorage.setItem(KEY, JSON.stringify(list));
    } catch (error) {
        console.log("Could not save applications", error);
    }
}