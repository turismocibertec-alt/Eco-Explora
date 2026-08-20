import { db, storage } from "./firebase"
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
  orderBy,
} from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"

export const subirImagen = async (archivo) => {
  if (!archivo) return null

  try {
    const nombreUnico = `experiencias/\( {Date.now()}_ \){archivo.name}`
    const storageRef = ref(storage, nombreUnico)

    const promesaSubida = uploadBytes(storageRef, archivo).then(() =>
      getDownloadURL(storageRef),
    )
    const timeout = new Promise((resolve) =>
      setTimeout(() => resolve(null), 5000),
    )

    const url = await Promise.race([promesaSubida, timeout])
    return url
  } catch (error) {
    console.warn("Storage no respondió a tiempo o falló:", error)
    return null
  }
}

// CREAR EXPERIENCIA
export const crearExperiencia = async (datos) => {
  try {
    const docRef = await addDoc(collection(db, "experiencias"), {
      ...datos,
      fechaCreacion: new Date().toISOString(),
    })
    return docRef.id
  } catch (error) {
    console.error("Error al publicar la experiencia:", error)
    throw error
  }
}

// EXPERIENCIAS
export const obtenerExperiencias = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "experiencias"))
    const experiencias = []

    querySnapshot.forEach((docSnap) => {
      const data = docSnap.data()
      if (data.activo !== false) {
        experiencias.push({
          id: docSnap.id,
          ...data,
        })
      }
    })

    return experiencias.reverse()
  } catch (error) {
    console.error("Error al obtener experiencias:", error)
    return []
  }
}
// ELIMINAR PUBLICACIÓN
export async function deletePublicacion(id) {
  try {
    const docRef = doc(db, "experiencias", id)
    await updateDoc(docRef, {
      activo: false,
    })
  } catch (error) {
    console.error("Error al eliminar la publicación:", error)
    throw error
  }
}

// BITÁCORA PRIVADA

// --- NOTAS ---
export const obtenerNotas = async (userId) => {
  if (!userId) return []
  try {
    const refCol = collection(db, "usuarios", userId, "notas")
    const q = query(refCol, orderBy("creadoEn", "asc"))
    const snapshot = await getDocs(q)
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }))
  } catch (error) {
    console.error("Error al obtener notas:", error)
    return []
  }
}

export const agregarNota = async (userId, texto) => {
  if (!userId || !texto.trim()) return null
  try {
    const refCol = collection(db, "usuarios", userId, "notas")
    return await addDoc(refCol, {
      texto: texto.trim(),
      creadoEn: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error al agregar nota:", error)
    throw error
  }
}

export const eliminarNota = async (userId, notaId) => {
  if (!userId || !notaId) return
  try {
    const refDoc = doc(db, "usuarios", userId, "notas", notaId)
    await deleteDoc(refDoc)
  } catch (error) {
    console.error("Error al eliminar nota:", error)
    throw error
  }
}

// --- EVENTOS ---
export const obtenerEventos = async (userId) => {
  if (!userId) return []
  try {
    const refCol = collection(db, "usuarios", userId, "eventos")
    const snapshot = await getDocs(refCol)
    return snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }))
  } catch (error) {
    console.error("Error al obtener eventos:", error)
    return []
  }
}

export const agregarEvento = async (userId, dia, titulo) => {
  if (!userId || !titulo.trim()) return null
  try {
    const refCol = collection(db, "usuarios", userId, "eventos")
    return await addDoc(refCol, {
      dia: Number(dia),
      titulo: titulo.trim(),
      creadoEn: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error al agregar evento:", error)
    throw error
  }
}

// MENSAJES DE CONTACTO
export const guardarMensajeContacto = async (datos, usuario) => {
  try {
    const docRef = await addDoc(collection(db, "mensajesContacto"), {
      ...datos,
      uidUsuario: usuario?.uid || null,
      emailUsuario: usuario?.email || null,
      fechaCreacion: new Date().toISOString(),
    })
    return docRef.id
  } catch (error) {
    console.error("Error al guardar el mensaje de contacto:", error)
    throw error
  }
}
