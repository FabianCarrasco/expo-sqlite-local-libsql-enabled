import * as FileSystem from 'expo-file-system'
import { Asset } from "expo-asset";
import {drizzle} from 'drizzle-orm/expo-sqlite'
import { openDatabaseSync } from "expo-sqlite";

export const initDatabase = async () => {
    const dbName = 'sample.db'
    const dbAsset = require('../assets/database/sample.db')
    const dbDirectory = `${FileSystem.documentDirectory}SQLite`
    const dbPath = `${dbDirectory}/${dbName}`


    const dirInfo = await FileSystem.getInfoAsync(dbDirectory)

    if (!dirInfo.exists) {
        console.log('Creating database directory')
        await FileSystem.makeDirectoryAsync(dbDirectory, { intermediates: true })
    }

    const fileInfo = await FileSystem.getInfoAsync(dbPath)

    if (!fileInfo.exists) {
        console.log('Copying database file')
        const asset = await Asset.fromModule(dbAsset)
        await asset.downloadAsync()

        if (asset.localUri) {
            await FileSystem.copyAsync({
                from: asset.localUri,
                to: dbPath
            })

            console.log('Pre-populated database copied from assets')
        }
    }

    console.log(dbPath)
    const expoDb = openDatabaseSync(dbName)

    dbInstance = drizzle(expoDb)
    return dbInstance
}

let dbInstance: ReturnType<typeof drizzle> | null = null

export const getDb = async () => {
    if (!dbInstance) {
        dbInstance = await initDatabase()
    }

    return dbInstance
}
