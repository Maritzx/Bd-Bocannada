import StrainForm from "../features/strains/components/StrainForm";
import StrainList from "../features/strains/components/StrainList";
import PlantForm from "../features/plants/components/PlantForm";
import PlantList from "../features/plants/components/PlantList";
import EventForm from "../features/events/components/EventForm";


export default function Dashboard(){
return (
<div className="grid grid-2">
<section>
<h2>Nueva genética</h2>
<StrainForm />
<h3>Genéticas</h3>
<StrainList />
</section>
<section>
<h2>Nueva planta</h2>
<PlantForm />
<h3>Plantas en vegetativo</h3>
<PlantList stage="veg" />
</section>
<section className="col-span-2">
<h2>Agregar evento</h2>
<EventForm />
</section>
</div>
);
}