
import { Request, Response } from "express";
import { 
    getClubService, 
    getClubByIdService, 
    createClubService, 
    updateClubService, 
    deleteClubService 
} from "../services/clubs-service";

export const getClub = async (req: Request, res: Response) => {
    const httpResponse = await getClubService();
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getClubById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await getClubByIdService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const postClub = async (req: Request, res: Response) => {
    const httpResponse = await createClubService(req.body);
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const patchClub = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await updateClubService(id, req.body);
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const deleteClub = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const httpResponse = await deleteClubService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body);
};