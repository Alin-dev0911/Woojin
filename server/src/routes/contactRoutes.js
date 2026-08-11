import express from "express";

import {
	createContact,
	deleteContact,
	getContactDetail,
	getContactList,
	updateContact,
} from "../controllers/contactController.js";

import { authenticate } from "../middlewares/authMiddleware.js";
import { requirePermission } from "../middlewares/permissionMiddleware.js";
import validate from "../middlewares/validateMiddleware.js";

import {
	createContactSchema,
	updateContactSchema,
} from "../validators/contactValidator.js";

const router = express.Router();

// Public website form
router.post(
	"/",
	validate(createContactSchema),
	createContact,
);

// Admin
router.get(
	"/",
	authenticate,
	requirePermission("contacts", "view"),
	getContactList,
);

router.get(
	"/:id",
	authenticate,
	requirePermission("contacts", "view"),
	getContactDetail,
);

router.patch(
	"/:id",
	authenticate,
	requirePermission("contacts", "update"),
	validate(updateContactSchema),
	updateContact,
);

router.delete(
	"/:id",
	authenticate,
	requirePermission("contacts", "delete"),
	deleteContact,
);

export default router;