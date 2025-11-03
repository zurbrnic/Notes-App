


export const getUser = () => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
};

export const saveUser = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
};