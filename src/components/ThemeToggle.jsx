import { IconButton } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { LuSun, LuMoon } from "react-icons/lu";

const ThemeToggle = () => {
    const {theme, setTheme} = useTheme();

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

  return (
    <IconButton
        onClick={toggleTheme}
        variant="subtle"
        bg="bg.subtle" border="1px solid" borderColor="transparent"
        size="sm"
        w="9" h="9" minW="9" borderRadius="lg"
        _hover={{borderColor: "text.subtle"}}
        transition="border-color 0.5s ease-in-out"
    >
        {theme === "dark" ? <LuSun /> : <LuMoon />}
    </IconButton>
  )
};

export default ThemeToggle;