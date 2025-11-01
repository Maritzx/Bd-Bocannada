import { useEffect, useState } from "react";
import { listPlants } from "../api/plantsApi";


export default function PlantList({ stage }){
const [rows, setRows] = useState([]);
useEffect(() => { (async () => setRows(await listPlants({ stage })))(); }, [stage]);
return (
<div className="cards">
{rows.map(p => (
<article key={p.id} className="card">
<h3>{p.name}</h3>
<p>Etapa: {p.stage}</p>
<small>Medio: {p.medium || "-"}</small>
</article>
))}
</div>
);
}