export const logInSchema = {
    password: {
        in: ["body"],
        notEmpty: { errorMessage: "Password is required." },
    },
};
