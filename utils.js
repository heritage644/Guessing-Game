
export default function getFarewellText(language){
const options = [
`Farewell, ${language.name}`,
`Adios, ${language.name}`,
`R.I.P, ${language.name}`,
`We'll miss you, ${language.name}`,
`Oh no , not     ${language.name}`,
`${language.name} bites the dust`,
`Gone but not forgotten, ${language.name}`,
`${language.name} It's   been real`,
`${language.name} your watch has ended`,
`The end of ${language.name} as we know it`,
`off to the sunset,${language.name}`

];

const randomIndex = Math.floor(Math.random() * options.length);
return options[randomIndex];
}
