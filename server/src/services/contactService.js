import Contact from "../models/Contact.js";
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

export const createContact = async (payload) => {
	return Contact.create(payload);
};

export const getContactList = async ({
	page = 1,
	limit = 20,
	search = "",
	status = "",
}) => {
	const parsedPage = Math.max(Number(page) || 1, 1);
	const parsedLimit = Math.min(
		Math.max(Number(limit) || 20, 1),
		100,
	);

	const query = {
		isDeleted: false,
	};

	if (search.trim()) {
		const regex = new RegExp(search.trim(), "i");

		query.$or = [
			{ fullName: regex },
			{ company: regex },
			{ email: regex },
			{ subject: regex },
			{ message: regex },
		];
	}

	if (
		status &&
		["NEW", "IN_PROGRESS", "DONE"].includes(status)
	) {
		query.status = status;
	}

	const [contacts, totalItems] = await Promise.all([
		Contact.find(query)
			.populate(
				"assignedTo",
				"fullName username email",
			)
			.sort({ createdAt: -1 })
			.skip((parsedPage - 1) * parsedLimit)
			.limit(parsedLimit),

		Contact.countDocuments(query),
	]);

	return {
		contacts,
		pagination: {
			page: parsedPage,
			limit: parsedLimit,
			totalItems,
			totalPages: Math.ceil(
				totalItems / parsedLimit,
			),
		},
	};
};

export const getContactById = async (contactId) => {
	const contact = await Contact.findOne({
		_id: contactId,
		isDeleted: false,
	}).populate(
		"assignedTo",
		"fullName username email",
	);

	if (!contact) {
		throw new ApiError(404, "Contact not found.");
	}

	return contact;
};

export const updateContact = async ({
	contactId,
	payload,
}) => {
	const contact = await Contact.findOne({
		_id: contactId,
		isDeleted: false,
	});

	if (!contact) {
		throw new ApiError(404, "Contact not found.");
	}

	if (payload.assignedTo) {
		const staff = await User.findOne({
			_id: payload.assignedTo,
			isDeleted: false,
			isActive: true,
		});

		if (!staff) {
			throw new ApiError(
				404,
				"Assigned user not found.",
			);
		}
	}

	Object.assign(contact, payload);

	await contact.save();

	await contact.populate(
		"assignedTo",
		"fullName username email",
	);

	return contact;
};

export const deleteContact = async ({
	contactId,
	deletedBy,
}) => {
	const contact = await Contact.findOne({
		_id: contactId,
		isDeleted: false,
	});

	if (!contact) {
		throw new ApiError(404, "Contact not found.");
	}

	contact.isDeleted = true;
	contact.deletedAt = new Date();
	contact.deletedBy = deletedBy;

	await contact.save();

	return contact;
};