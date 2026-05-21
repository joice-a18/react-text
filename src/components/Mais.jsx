export default function Nota({Notastylo}){
    const Estilobotao={
        color:"blue",
        backgroundColor:"yellow",
        borderRadius:"8px",
        border:"none",

    }
    return(
    
        <button style={Estilobotao}> {Notastylo} </button>
        
    )
}