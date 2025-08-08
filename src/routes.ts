import { Router } from "express";

// Players
import { deletePlayer, getPlayer, getPlayerById, patchPlayer, postPlayer } 
    from "./controllers/players-controllers";

// Clubs
import { deleteClub, getClub, getClubById, patchClub, postClub } 
    from "./controllers/clubs-controller";

const router = Router();

// Players routes
router.get("/players", getPlayer);
router.post("/players", postPlayer);
router.get("/players/:id", getPlayerById);
router.patch("/players/:id", patchPlayer);
router.delete("/players/:id", deletePlayer);

// Clubs routes
router.get("/clubs", getClub);
router.post("/clubs", postClub);
router.get("/clubs/:id", getClubById);
router.patch("/clubs/:id", patchClub);
router.delete("/clubs/:id", deleteClub);

export default router;

