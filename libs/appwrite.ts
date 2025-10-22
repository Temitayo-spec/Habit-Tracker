import { Account, Client, Databases, TablesDB } from 'react-native-appwrite';

if (
  !process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ||
  !process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ||
  !process.env.EXPO_PUBLIC_APPWRITE_PLATFORM
) {
  throw new Error('Missing Appwrite environment variables');
}

export const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT as string)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID as string)
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM as string);

export const account = new Account(client);
export const databases = new Databases(client);
export const tablesDB = new TablesDB(client);

export const DATABASE_ID = process.env.EXPO_PUBLIC_DB_ID!;
export const HABITS_COLLECTION_ID =
  process.env.EXPO_PUBLIC_HABITS_COLLECTION_ID!;
export const COMPLETIONS_COLLECTION_ID =
  process.env.EXPO_PUBLIC_COMPLETIONS_COLLECTION_ID!;
export interface RealtimeResponse {
  events: string[];
  payload: any;
}