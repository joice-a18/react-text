export default function Frutas(){
    const fruits= [  'banana','manga','maça']
    return(
        <ul>
            {fruits.map((fruit,index)=>
            <li key={'${fruit}-${index'}> {fruit} </li>
            )}
        </ul>
    )
}