import { ClubModel } from "../models/clubs-model";
import fs from "fs/promises";

const clubsFilePath = "./src/data/clubs.json";

// Função auxiliar para ler os dados do arquivo JSON
const readClubsData = async (): Promise<ClubModel[]> => {
    try {
        const data = await fs.readFile(clubsFilePath, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Função auxiliar para escrever os dados no arquivo JSON
const writeClubsData = async (clubs: ClubModel[]): Promise<void> => {
    await fs.writeFile(clubsFilePath, JSON.stringify(clubs, null, 2), "utf-8");
};

export const findAllClubs = async (): Promise<ClubModel[]> => {
    return await readClubsData();
};

export const findClubById = async (id: number): Promise<ClubModel | undefined> => {
    const clubs = await readClubsData();
    return clubs.find(club => club.id === id);
};

export const insertClub = async (club: ClubModel): Promise<ClubModel> => {
    const clubs = await readClubsData();
    const newId = clubs.length > 0 ? Math.max(...clubs.map(c => c.id)) + 1 : 1;
    const newClub = { ...club, id: newId };
    clubs.push(newClub);
    await writeClubsData(clubs);
    return newClub;
};

export const updateClub = async (id: number, partialData: Partial<ClubModel>): Promise<ClubModel | undefined> => {
    const clubs = await readClubsData();
    const index = clubs.findIndex(club => club.id === id);
    if (index !== -1) {
        clubs[index] = { ...clubs[index], ...partialData };
        await writeClubsData(clubs);
        return clubs[index];
    }
    return undefined;
};

export const removeClub = async (id: number): Promise<boolean> => {
    const clubs = await readClubsData();
    const initialLength = clubs.length;
    const updatedClubs = clubs.filter(club => club.id !== id);
    if (updatedClubs.length < initialLength) {
        await writeClubsData(updatedClubs);
        return true; 
    }
    return false; 
};