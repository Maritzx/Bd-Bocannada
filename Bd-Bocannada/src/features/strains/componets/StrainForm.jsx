import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { strainSchema } from "../../../lib/zodSchemas";
import { upsertStrain } from "../api/strainsApi";


export default function StrainForm(){
const { register, handleSubmit, reset, formState: { errors } } = useForm({
resolver: zodResolver(strainSchema),
defaultValues: { type: "hybrid" }
});


const onSubmit = async (data) => {
await upsertStrain(data);
reset();
alert("Genética guardada");
};


return (
<form onSubmit={handleSubmit(onSubmit)} className="form">
<input placeholder="Nombre" {...register("name")} />
<input placeholder="Criador" {...register("breeder")} />
<input placeholder="Genética (ej: Big Bud × Skunk #1)" {...register("genetics")} />
<select {...register("type")}>
<option value="indica">Indica</option>
<option value="sativa">Sativa</option>
<option value="hybrid">Híbrida</option>
</select>
<input type="number" step="1" placeholder="Días de floración" {...register("flowerDays", { valueAsNumber: true })} />
<button>Guardar</button>
{errors.name && <small>{errors.name.message}</small>}
</form>
);
}