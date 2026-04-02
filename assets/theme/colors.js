const colors = {
    grey: (opacity = 1) => `rgba(120,130,150,${opacity})`,
    blue: (opacity = 1) => `rgba(40,90,200,${opacity})`,
    white: (opacity = 1) => `rgba(250,250,250,${opacity})`,
    black: (opacity = 1) => `rgba(10,10,10,${opacity})`,
    darkModeBlack: (opacity = 1) => `rgba(20,20,20,${opacity})`,
    darkModeBlue: (opacity = 1) => `rgba(130,140,230,${opacity})`
}

export default colors