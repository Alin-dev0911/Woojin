import multer from "multer";

const allowedMimeTypes = new Set([
	"image/jpeg",
	"image/png",
	"image/webp",
]);

const upload = multer({
	storage: multer.memoryStorage(),

	limits: {
		fileSize: 5 * 1024 * 1024,
		files: 10,
	},

	fileFilter(req, file, callback) {
		if (!allowedMimeTypes.has(file.mimetype)) {
			return callback(
				new Error(
					"Only JPG, JPEG, PNG, and WebP images are allowed.",
				),
			);
		}

		return callback(null, true);
	},
});

export default upload;