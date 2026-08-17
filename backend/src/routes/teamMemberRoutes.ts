import { Router } from "express";
import {
  getAllTeamMembers,
  getTeamMemberById,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/teamMemberController";
import { authMiddleware } from "../middlewares/authMiddleware";

export const teamMemberRoutes = Router();

teamMemberRoutes.use(authMiddleware);

teamMemberRoutes.get("/", getAllTeamMembers);
teamMemberRoutes.get("/:id", getTeamMemberById);
teamMemberRoutes.post("/", createTeamMember);
teamMemberRoutes.put("/:id", updateTeamMember);
teamMemberRoutes.delete("/:id", deleteTeamMember);