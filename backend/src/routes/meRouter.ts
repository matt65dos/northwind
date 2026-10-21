import { Router } from "express";
import { getAuth } from "@clerk/express";
import { getLocalUser } from "../lib/users";

const router = Router();

router.get('/', async (req, res, next) => {
	try {
		// Check if user is authenticated
		const { userId, isAuthenticated } = getAuth(req);
		if (!userId || !isAuthenticated) {
			res.status(401).json({ error: "Unauthorized" });
			return;
		}

		// If authenticated - get from DB
		const user = await getLocalUser(userId);

		res.json({ user });
	} catch (error) {
		next(error);
	}
})

export default router;