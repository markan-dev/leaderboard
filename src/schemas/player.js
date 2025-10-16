export const createPlayerSchema = {
    username: {
        in: ["body"],
        trim: true,
        escape: true,
        notEmpty: {
            errorMessage: "Username is required.",
        },
        isLength: {
            options: {
                min: 3,
                max: 20,
            },
            errorMessage: "Username must be between 3 and 20 characters long.",
        },
        matches: {
            options: /^[A-Za-z0-9\sąćęłńóśżźĄĆĘŁŃÓŚŻŹ_]+$/,
            errorMessage:
                "Username can only contain letters, numbers, and underscores.",
        },
    },
};

export const playerIdSchema = {
    id: {
        in: ["params"],
        isInt: {
            options: {
                min: 0,
            },
            errorMessage: "Invalid player ID.",
        },
        toInt: true,
    },
};

export const setPlayerScoreSchema = {
    ...playerIdSchema,
    score: {
        in: ["body"],
        trim: true,
        escape: true,
        notEmpty: {
            errorMessage: "Score is required.",
        },
        isInt: {
            options: {
                min: 0,
            },
            errorMessage: "Score must be a positive integer.",
        },
        toInt: true,
    },
};
