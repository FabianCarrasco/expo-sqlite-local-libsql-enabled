import { Stack } from "expo-router";
import { useEffect } from "react";
import { initDatabase } from "@/db";

export default function RootLayout() {

    useEffect(() => {
        (async () => {
            try {
                await initDatabase()
                console.log('Database initialized')
            } catch (error) {
                console.error('Database initialization error: ', error)
            }
        })()
    })

    return <Stack/>;
}
