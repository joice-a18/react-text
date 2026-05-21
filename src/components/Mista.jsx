 export default function NOde({estilo}){
    const styleSh={
        background:"blue",
        borderRadius:"12px",
        fontWeight:"400",
    }
    return (
        <div style={styleSh} > {estilo} </div>
    );
 }