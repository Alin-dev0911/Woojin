import axiosClient from "./axiosClient";

export const getContacts = async (params = {}) => {
	const response = await axiosClient.get(
		"/contacts",
		{
			params,
		},
	);

	return response.data;
};

export const getContactDetail = async (id) => {
	const response = await axiosClient.get(
		`/contacts/${id}`,
	);

	return response.data;
};

export const updateContact = async (
	id,
	payload,
) => {
	const response = await axiosClient.patch(
		`/contacts/${id}`,
		payload,
	);

	return response.data;
};

export const deleteContact = async (id) => {
	const response = await axiosClient.delete(
		`/contacts/${id}`,
	);

	return response.data;
};