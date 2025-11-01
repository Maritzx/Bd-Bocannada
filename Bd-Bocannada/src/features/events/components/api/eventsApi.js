import { db } from "../../../lib/firebase";
import { collection, addDoc, getDocs, query, where, orderBy, serverTimestamp } from "firebase/firestore";


const col = collection(db, "events");


export async function createEvent(data){
const now = serverTimestamp();
const ref = await addDoc(col, { ...data, createdAt: now, updatedAt: now });
return ref.id;
}


export async function listEvents({ plantId } = {}){
let q = query(col, orderBy("date","desc"));
if(plantId){ q = query(col, where("plantId","==", plantId), orderBy("date","desc")); }
const snap = await getDocs(q);
return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}