import { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("light");

    // Load theme from localStorage on initial mount
    useEffect(() => {
        const savedTheme = localStorage.getItem("app-theme");
        if (savedTheme) {
            setTheme(savedTheme);
            document.documentElement.className = savedTheme + "-theme";
        } else {
            // Check system preference if no saved theme
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            if (prefersDark) {
                setTheme("dark");
                document.documentElement.className = "dark-theme";
            } else {
                document.documentElement.className = "light-theme";
            }
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        localStorage.setItem("app-theme", newTheme);
        document.documentElement.className = newTheme + "-theme";
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
