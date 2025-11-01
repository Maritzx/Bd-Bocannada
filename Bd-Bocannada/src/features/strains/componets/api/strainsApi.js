import { db } from "../../../lib/firebase";
import { collection, addDoc, getDocs, query, where, doc, updateDoc, serverTimestamp } from "firebase/firestore";


const col = collection(db, "strains");


const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();


export async function listStrains(){
const snap = await getDocs(col);
return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}


export async function upsertStrain(data){
const now = serverTimestamp();
const q = query(col, where("nameNorm","==", norm(data.name)));
const dup = await getDocs(q);
const payload = { ...data, nameNorm: norm(data.name), updatedAt: now, createdAt: now };


if(!dup.empty){
const ref = dup.docs[0].ref;
await updateDoc(ref, payload);
return ref.id;
} else {
const ref = await addDoc(col, payload);
return ref.id;
}
}