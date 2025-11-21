interface WelcomeProps{
    name:string;
    greeting:string;
}
const Welcome=(props:WelcomeProps)=>{
    const {name,greeting} = props
    return(
            <h1>{greeting} {name}</h1>
    )
}
export default Welcome