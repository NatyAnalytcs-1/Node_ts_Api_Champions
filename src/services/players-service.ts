import { PlayerModel } from "../models/player-model";
import { findAllPlayers, findPlayerById, insertPlayer, removePlayer, updatePlayer } from "../repositories/players-repository";
import { badRequest, created, noContent, ok } from "../utils/http-helper";

export const getPlayerService = async () => {
    const data = await findAllPlayers();
    let response = null;

    if (data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    return response;
}

export const getPlayerByIdService = async (id: number) => {
    const data = await findPlayerById(id);
    let response = null;

    if (data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }
    return response;
}

export const createPlayerService = async (player: PlayerModel) => {
    let response = null;

    if (Object.keys(player).length !== 0) {
        await insertPlayer(player);
        response = await created();
    } else {
        console.log("bad request");
        response = await badRequest();
    }
    return response;
}

export const deletePlayerService = async (id: number) => {
    const player = await findPlayerById(id);
    let response = null;

    if (player) {
        // Aqui você precisa ter uma função para remover do "database"
        await removePlayer(id);
        response = await noContent();
    } else {
        response = await badRequest({ message: "Player not found" });
    }
    return response;
};

export const updatePlayerService = async (id: number, partialData: Partial<PlayerModel>) => {
    const player = await updatePlayer(id, partialData);
    let response = null;

    if (player) {
        response = await ok(player);
    } else {
        response = await badRequest({ message: "Player not found" });
    }
    return response;
};