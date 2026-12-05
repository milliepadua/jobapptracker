import { createContext, useContext, useEffect, useState } from "react";
import { Application } from "../schemas/applicationSchema";
import { loadApplications, saveApplications } from "../storage/storage";

type ContextType = {
    applications: Application[];
    addApplication: (app: Application) => void;
    updateApplication: (app: Application) => void;
    removeApplication: (id: string) => void;
};

const ApplicationsContext = createContext<ContextType | null>(null);

export function ApplicationsProvider({ children }: { children: React.ReactNode }) {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loaded, setloaded] = useState(false);

    // this will load the list when the application starts
    useEffect(() => {
        loadApplications().then((list) => {
            setApplications(list);
            setloaded(true);
        });
    }, []);

    // save the list for every change, but only on the first load, otherwise 
    // it will overwrite the saved data with an empty list

    useEffect(() => {
        if (loaded) {
            saveApplications(applications);
        }
    }, [applications, loaded]);

    function addApplication(app: Application) {
        setApplications([...applications, app]);
    }

    // replace the application that has the same id
    function updateApplication(app: Application) {
        setApplications(applications.map((a) => (a.id === app.id ? app : a)));
    }

    function removeApplication(id: string) {
        setApplications(applications.filter((a) => a.id !== id));
    }

    return (
        <ApplicationsContext.Provider
            value={{ applications, addApplication, updateApplication, removeApplication }}
        >{children}</ApplicationsContext.Provider>
    );
}

export function useApplications() {
    const context = useContext(ApplicationsContext);
    if (context === null) {
        throw new Error("useApplications must be used inside ApplicationsProvider");
    }
    return context;
}