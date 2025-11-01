import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { plantSchema } from "../../../lib/zodSchemas";
import { listStrains } from "../../strains/api/strainsApi";
import { createPlant } from "../api/plantsApi";


export default function PlantForm(){
const { register, handleSubmit, reset } = useForm({
resolver: zodResolver(plantSchema),
defaultValues: { stage: "veg", origin: "seed" }
});
const [strains, setStrains] = useState([]);
useEffect(() => { (async () => setStrains(await listStrains()))(); }, []);


const onSubmit = async (data) => {
await createPlant(data);
reset();
alert("Planta creada");
};


return (
<form onSubmit={handleSubmit(onSubmit)} className="form">
<input placeholder="Nombre de planta" {...register("name")} />
<select {...register("strainId")}>
<option value="">-- Genética --</option>
{strains.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
</select>
<select {...register("origin")}>
<option value="seed">Semilla</option>
<option value="clone">Clon</option>
</select>
<select {...register("stage")}>
<option value="seedling">Plántula</option>
<option value="veg">Vegetativo</option>
<option value="flower">Floración</option>
</select>
<button>Crear</button>
</form>
);
}