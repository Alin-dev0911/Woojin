export const DEFAULT_PERMISSIONS = {
	products: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},
	categories: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},
	posts: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},
	feedbacks: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},
	home: {
		view: false,
		update: false,
	},
	about: {
		view: false,
		update: false,
	},
	contacts: {
		view: false,
		update: false,
		delete: false,
	},
	users: {
		view: false,
		create: false,
		update: false,
		delete: false,
	},
	analytics: {
		view: false,
	},
};

export const SUPER_ADMIN_PERMISSIONS = {
	products: {
		view: true,
		create: true,
		update: true,
		delete: true,
	},
	categories: {
		view: true,
		create: true,
		update: true,
		delete: true,
	},
	posts: {
		view: true,
		create: true,
		update: true,
		delete: true,
	},
	feedbacks: {
		view: true,
		create: true,
		update: true,
		delete: true,
	},
	home: {
		view: true,
		update: true,
	},
	about: {
		view: true,
		update: true,
	},
	contacts: {
		view: true,
		update: true,
		delete: true,
	},
	users: {
		view: true,
		create: true,
		update: true,
		delete: true,
	},
	analytics: {
		view: true,
	},
};