// "use server"

// import { POST } from "../utils/apiStructures"

// export async function getRoutes(email) {
//     const { data } = await POST('notesRoutes/get', { user: email }) || { data: {} }
//     return data
// }

// export async function updateFoldersAndFiles(user, folders) {
//     const data = await POST('notesRoutes/update/folders', { user, folders })
//     return data
// }

// export async function updateCurrentPath(user, current_path) {
//     const data = await POST('notesRoutes/update/current_path', { user, current_path })
//     return data
// }

// export async function addNote(id, name, note) {
//     const data = await POST('notes/add', { id, name, note })
//     return data
// }

// export async function updateNote(id, note) {
//     const data = await POST('notes/update/note', { id, note })
//     return data
// }

// export async function getNote(id) {
//     const data = await POST('notes/get', { id })
//     return data
// }