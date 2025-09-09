import { Router } from "express";
import MoviesController from "../controllers/movies.controller.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = Router();
const name = '/movies';

router.route(name)
    .get(MoviesController.show)
    .post(MoviesController.register);

router.route(`${name}/:id`)
    .put(MoviesController.update)
    .delete(MoviesController.delete);

export default router;