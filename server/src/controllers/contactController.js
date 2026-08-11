import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
	createContact as createContactService,
	deleteContact as deleteContactService,
	getContactById,
	getContactList as getContactListService,
	updateContact as updateContactService,
} from "../services/contactService.js";

import {
	createActivityLog,
} from "../services/activityLogService.js";

export const createContact = asyncHandler(
	async (req, res) => {
		const contact = await createContactService(
			req.body,
		);

		return res.status(201).json(
			new ApiResponse(
				true,
				"Contact request submitted successfully.",
				{
					contact: contact.toSafeObject(),
				},
			),
		);
	},
);

export const getContactList = asyncHandler(
	async (req, res) => {
		const result =
			await getContactListService(req.query);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Contacts retrieved successfully.",
				{
					contacts:
						result.contacts.map(
							(contact) =>
								contact.toSafeObject(),
						),
					pagination:
						result.pagination,
				},
			),
		);
	},
);

export const getContactDetail = asyncHandler(
	async (req, res) => {
		const contact = await getContactById(
			req.params.id,
		);

		return res.status(200).json(
			new ApiResponse(
				true,
				"Contact retrieved successfully.",
				{
					contact:
						contact.toSafeObject(),
				},
			),
		);
	},
);

export const updateContact = asyncHandler(
	async (req, res) => {
		const contact = await updateContactService({
			contactId: req.params.id,
			payload: req.body,
		});

		await createActivityLog({
			user: req.user.userId,
			module: "CONTACT",
			action: "UPDATE",
			targetId: contact._id,
			description: `Updated contact "${contact.subject}".`,
			ipAddress: req.ip,
		});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Contact updated successfully.",
				{
					contact:
						contact.toSafeObject(),
				},
			),
		);
	},
);

export const deleteContact = asyncHandler(
	async (req, res) => {
		const contact = await deleteContactService({
			contactId: req.params.id,
			deletedBy: req.user.userId,
		});

		await createActivityLog({
			user: req.user.userId,
			module: "CONTACT",
			action: "DELETE",
			targetId: contact._id,
			description: `Deleted contact "${contact.subject}".`,
			ipAddress: req.ip,
		});

		return res.status(200).json(
			new ApiResponse(
				true,
				"Contact deleted successfully.",
			),
		);
	},
);