import { Router, type IRouter } from "express";
import healthRouter from "./health";
import demandsRouter from "./demands";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/demands", demandsRouter);

export default router;
