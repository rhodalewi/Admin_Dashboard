import { ChakraProvider } from "@chakra-ui/react";
import { ThemeProvider } from "next-themes";
import { systemTheme } from "../theme";

export const Provider = ({children}) => {
    return (
       <ChakraProvider value={systemTheme}>
            <ThemeProvider 
                attribute="class"
                disableTransitionOnChange
                defaultTheme="light"
                enableSystem={false}
                scriptProps={{ type: "application/json" }}
            >
                {children}
            </ThemeProvider>
        </ChakraProvider>
    )
};