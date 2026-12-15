import apiClient from "../api/apiClient";

//listar habitaciones con filtros
export const fetchRooms = async (params ={}) => {
    const response = await apiClient.get("/rooms", { params} )
    return response.data;
};

//obtener una habitacion por id
export const fetchRoomById = async (roomId) => {
    const response = await apiClient.get(`/rooms/${roomId}`);
    return response.data;
};

//crear una habitacion
export const createRoom = async (roomData) => {
    const response = await apiClient.post("/rooms/", roomData);
    return response.data;
}

//actualizar una abitacion
export const updateRoom = async (roomId, roomData) => {
    const response = await apiClient.put(`/rooms/${roomId}`, roomData);
    return response.data;
};

//Eliminar una habitacion
export const deleteRoom = async () => {
    const response = await apiClient.delete(`/rooms/${roomId}`);
    return response.data;
};

export const uploadRoomImages = async (files) => {
    const formData = new FormData();
    for (const file of files){
        formData.append("files", file);
    }
    const response = await apiClient.post("gallery/upload-multiple", formData, {
        headers: {
            "Content-Type": undefined,
        },
    });
    return response.data.urls;
}