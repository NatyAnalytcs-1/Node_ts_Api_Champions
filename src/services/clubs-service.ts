import { ClubModel } from "../models/clubs-model";
import { findAllClubs, findClubById, insertClub, updateClub, removeClub } from "../repositories/clubs-repository";
import { ok, created, noContent, badRequest, notFound } from "../utils/http-helper"; // Adicionei notFound

export const getClubService = async ( ) => {
    const data = await findAllClubs();
    return data.length > 0 ? await ok(data) : await noContent();
};

export const getClubByIdService = async (id: number) => {
    const data = await findClubById(id);
    return data ? await ok(data) : await notFound({ message: "Club not found" });
};

export const createClubService = async (club: Omit<ClubModel, 'id'>) => {
    if (!club || !club.name || !club.country) {
        return await badRequest({ message: "Invalid club data. Name and country are required." });
    }
    const newClub = await insertClub(club as ClubModel);
    return await created(newClub);
};

export const updateClubService = async (id: number, partialData: Partial<ClubModel>) => {
    const updated = await updateClub(id, partialData);
    return updated ? await ok(updated) : await notFound({ message: "Club not found" });
};

export const deleteClubService = async (id: number) => {
    const wasDeleted = await removeClub(id);
    return wasDeleted ? await noContent() : await notFound({ message: "Club not found" });
};