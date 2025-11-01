import { db } from "../../../lib/firebase";
import { collection, addDoc, getDocs, query, where, orderBy, serverTimestamp } from "firebase/firestore";


const col = collection(db, "plants");


export async function createPlant(data){
const now = serverTimestamp();
const ref = await addDoc(col, { ...data, createdAt: now, updatedAt: now });
return ref.id;
}


export async function listPlants({ stage } = {}){
let q = query(col, orderBy("createdAt","desc"));
if(stage){ q = query(col, where("stage","==",stage)); }
const snap = await getDocs(q);
return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}