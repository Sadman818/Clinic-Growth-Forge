import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import webhooksRouter from "./webhooks";
import blogRouter from "./blog";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(webhooksRouter);
router.use(blogRouter);

export default router;
