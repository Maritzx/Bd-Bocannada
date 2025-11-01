import { useEffect, useState } from "react";
import { listStrains } from "../api/strainsApi";


export default function StrainList(){
const [rows, setRows] = useState([]);
useEffect(() => { (async () => setRows(await listStrains()))(); }, []);
return (
<div className="cards">
{rows.map(s => (
<article key={s.id} className="card">
<h3>{s.name}</h3>
<p>{s.genetics || ""}</p>
<small>{s.breeder || ""}</small>
</article>
))}
</div>
);
}