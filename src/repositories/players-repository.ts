import { PlayerModel } from "../models/player-model";
import fs from "fs/promises";

const playersFilePath = "./src/data/players.json";

// Função auxiliar para ler os dados do arquivo JSON
const readPlayersData = async (): Promise<PlayerModel[]> => {
    try {
        const data = await fs.readFile(playersFilePath, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Função auxiliar para escrever os dados no arquivo JSON
const writePlayersData = async (players: PlayerModel[]): Promise<void> => {
    await fs.writeFile(playersFilePath, JSON.stringify(players, null, 2), "utf-8");
};

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return await readPlayersData();
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    const players = await readPlayersData();
    return players.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel): Promise<PlayerModel> => {
    const players = await readPlayersData();
    const newId = players.length > 0 ? Math.max(...players.map(p => p.id)) + 1 : 1;
    const newPlayer = { ...player, id: newId };
    players.push(newPlayer);
    await writePlayersData(players);
    return newPlayer;
};

export const removePlayer = async (id: number): Promise<boolean> => {
    const players = await readPlayersData();
    const initialLength = players.length;
    const updatedPlayers = players.filter(player => player.id !== id);
    if (updatedPlayers.length < initialLength) {
        await writePlayersData(updatedPlayers);
        return true;
    }
    return false;
};

export const updatePlayer = async (id: number, partialData: Partial<PlayerModel>): Promise<PlayerModel | undefined> => {
    const players = await readPlayersData();
    const index = players.findIndex(player => player.id === id);
    if (index !== -1) {
        players[index] = { ...players[index], ...partialData };
        await writePlayersData(players);
        return players[index];
    }
    return undefined;
};




