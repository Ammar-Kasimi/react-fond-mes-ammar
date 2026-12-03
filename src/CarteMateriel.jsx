
//  const [list,setList]=setState([])
function CarteMateriel({e})
{
   
    // equipements.map(e=>
    //     return <p {key=e.id}>product:{e.nom} ,category:{e.category}</p>
    // )
    
return {e.category===filter &&<p {key=e.id}>product:{e.nom} ,category:{e.category}</p>}
}
export default CarteMateriel;