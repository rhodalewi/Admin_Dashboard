import {createSystem, defaultConfig, defineConfig} from "@chakra-ui/react";

const config = defineConfig({
    globalCss: {
        html: {
            boxSizing: "border-box",
            scrollBehavior: "smooth"
        },

        body: {
            bg: "bg.page",
            color: "text.primary",
            overflowX: "hidden",
            fontFamily: "body",
            minWidth: "20rem",
            width: "100%",
            height: "100%",
            position: "relative"
        },
    },

    theme: {
        tokens: {
            fonts: {
                heading: { value: "'Plus Jakarta Sans', sans-serif",},
                body: {value: "'Inter', sans-serif",},
                label: {value: "'Inter', sans-serif"},
            },

            colors: {
                white: {value: "#ffffff"},
                red: {value: "#ba1a1a"},
                green: {value: "#006e4b"},
                gray: {value: "#283044"},
                blue: {value: "#6063ee"}
            }
        },

        semanticTokens: {
            colors: {
                //Background colors
                bg: {
                    page: {value: {
                        base: "#faf8ff",
                        _dark: "#0F131C",
                    }},

                    surface: { value: {
                        base: "#ffffff",
                        _dark: /* "#181B25" */ "#1C1F29",
                    }},

                    subtles: { value: {
                        base: "#f2f3ff",
                        _dark: "#0A0E17",
                    }},

                    muted: {value: {
                        base: "#eef0ff",
                        _dark: "#262A34",
                    }},

                    hover: {value: {
                        base: "#eaedff",
                        _dark: "#31353F",
                    }},
                },

                //Text colors
                text: {
                    primary: {value: {
                        base: "#131b2e",
                        _dark: "#DFE2EF",
                    }},

                    secondary: { value: {
                        base: "#283044",
                        _dark: "#C7C4D7",
                    }},

                    muted: {value: {
                        base: "#464555",
                        _dark: "#908FA0",
                    }},

                    subtle: {value: {
                        base: "#777587",
                        _dark: "#908FA0",
                    }},
                },

                //Brand colors
                brand: {
                    primary: {value: {
                        base: "#3525cd",
                        _dark: "#8083FF",
                    }},

                    primaryLight: {value: {
                        base: "#dad7ff",
                        _dark: "#262A34",
                    }},

                    secondary: {value: {
                        base: "#4f46e5",
                        _dark: "#C0C1FF",
                    }},
                },

                //border
                border: {
                    default: {value: {
                        base: "#d2d9f4",
                        _dark: "#31353F",
                    }},

                    light: {value: {
                        base: "#e2e7ff",
                        _dark: "#262A34",
                    }},

                    subtle: {value: {
                        base: "#c7c4d8",
                        _dark: "#1C1F29",
                    }},
                },

                //success and status
                success:{
                    default: {value: {
                        base: "#006e4b",
                        _dark: "#4EDEA3",
                    }},

                    dark: {value: {
                        base: "#002113",
                        _dark: "#4edea3",
                    }},

                    light: {value: {
                        base: "#6FFBBE",
                        _dark: "#005338",
                    }},

                    soft: {value: {
                        base: "#e2fcf0",
                        _dark: "#253730",
                    }},

                },

                //Error and error
                error: {
                    default: {value: {
                        base: "#ba1a1a",
                        _dark: "#FFB4AB",
                    }},

                    dark: {value: {
                        base: "#93000a",
                        _dark: "#FFB4AB",
                    }},

                    light: { value: {
                        base: "#ffdad6",
                        _dark: "#ffb3ab32",

                    }},
                },

                //chart
                chart: {
                    primary: {value: {
                        base: "#4d44e3",
                        _dark: "#8083FF",
                    }},

                    secondary: {value: {
                        base: "#c3c0ff",
                        _dark: "#C0C1FF",
                    }},

                    accent: {value: {
                        base: "#6063ee",
                        _dark: "#89CEFF",
                    }},

                    grid: {value: {
                        base: "#e2e7ff",
                        _dark: "#31353F",
                    }},

                    label: {value: {
                        base: "#777587",
                        _dark: "#908FA0",
                    }},
                },

                //focus
                focused: {value: {
                    base: "#c3c0ff",
                    _dark: "#89CEFF",
                }}
            }
        }
    }
});

export const systemTheme = createSystem(defaultConfig, config);