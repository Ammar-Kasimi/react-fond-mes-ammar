
function Rechercher(callback)
{
    let [search,setSearch]=useState('')
    return(<>
        <label htmlFor="search">rechercher</label>
        <input name='search' value={search} onChange={callback}/>
        </>
    )
}