export default function Color ({colonio}) {

    const boot={
        color:"gray",
        width:"100px",
        borderRadius:"6px",
        fontWeght:"400",
        padding:"8px 6px",

    }
    return(
        <>
        
        <button style={boot}>
            {colonio
            }
        </button>
        
        </>
    )
}