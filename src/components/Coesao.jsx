export default function Color ({colonio}) {

    const boot={
        color:"gray",
        width:"100px",
        borderRadius:"6px",
        fontWeght:"400",
    }
    return(
        <>
        
        <div style={boot}>
            {colonio
            }
        </div>
        
        </>
    )
}