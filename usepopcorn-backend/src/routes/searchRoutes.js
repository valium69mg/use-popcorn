import express from "express";
import { handleSearch, handleSearchById } from "../controllers/searchController.js";

const router = express.Router();

router.get("/search", handleSearch);
router.get("/search/by-id", handleSearchById);

export default router;
