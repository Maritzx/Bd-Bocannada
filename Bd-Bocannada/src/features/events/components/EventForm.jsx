import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { eventSchema } from "../../../lib/zodSchemas";
import { listPlants } from "../../plants/api/plantsApi";
import { createEvent } from "../api/eventsApi";


export default function EventForm(){
const { register, handleSubmit, reset } = useForm({
resolver: zodResolver(eventSchema),
defaultValues: { type: "watering", date: new Date().toISOString() }
});
const [plants, setPlants] = useState([]);
useEffect(() => { (async () => setPlants(await listPlants()))(); }, []);


const onSubmit = async (data) => {
await createEvent(data);
reset();
alert("Evento agregado");
};


return (
<form onSubmit={handleSubmit(onSubmit)} className="form">
<select {...register("plantId")}>
<option value="">-- Planta --</option>
{plants.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
</select>
<select {...register("type")}>
<option value="watering">Riego</option>
<option value="feed">Fertilización</option>
<option value="prune">Poda</option>
<option value="transplant">Trasplante</option>
<option value="flush">Lavado</option>
<option value="measure">Medición EC/pH</option>
</select>
<input type="datetime-local" {...register("date")} />
<input type="number" placeholder="Volumen (ml)" {...register("volumeMl", { valueAsNumber: true })} />
<input type="number" step="0.1" placeholder="EC" {...register("ec", { valueAsNumber: true })} />
<input type="number" step="0.1" placeholder="pH" {...register("ph", { valueAsNumber: true })} />
<button>Agregar</button>
</form>
);
}