import { FaRegMoon, FaSun } from "react-icons/fa";
import { useSettings } from "../context/settingContext";

export default function Header() {
    const { theme, toggleTheme } = useSettings();

    return (
        <header className="flex justify-between items-center px-4 py-6 md:px-20 bg-white dark:bg-blue-900 shadow-sm transition-colors duration-200">
            <h1 className="font-extrabold text-base md:text-2xl text-grey-950 dark:text-white">
                Where in the world?
            </h1>
            <button 
                onClick={toggleTheme} 
                className="flex items-center gap-2 font-semibold text-sm md:text-base text-grey-950 dark:text-white cursor-pointer select-none"
            >
                {theme === "light" ? <FaRegMoon /> : <FaSun />}
                <span>{theme === "light" ? "Dark Mode" : "Light Mode"}</span>
            </button>
        </header>
    )
}
