
//  const [list,setList]=setState([])
function CarteMateriel({e})
{
   
    // equipements.map(e=>
    //     return <p {key=e.id}>product:{e.nom} ,category:{e.category}</p>
    // )
    
return ( {e.category===filter &&<p {key=e.id}>product:{e.nom} ,category:{e.category} {size:'compact'?'this card is compact':'this card is not compact'}</p>}
)
}
export default CarteMateriel;