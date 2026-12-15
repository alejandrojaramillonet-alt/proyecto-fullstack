<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { fetchRooms } from "../../services/roomService";

const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000";
const rooms = ref([]);
const isLoading = ref(false);
const errorMsg = ref("");
const seleccionada = ref(null);

const statusLabels = {
  disponible: { label: "Disponible", badge: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  ocupada: { label: "Ocupada", badge: "bg-amber-100 text-amber-700 border-amber-200" },
  mantenimiento: { label: "Mantenimiento", badge: "bg-rose-100 text-rose-700 border-rose-200" },
};

// Todas las habitaciones, ordenadas por número
const todasLasHabitaciones = computed(() =>
  [...rooms.value].sort((a, b) =>
    String(a.room_number).localeCompare(String(b.room_number), undefined, { numeric: true })
  )
);

const getImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${backendUrl}${path}`;
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const loadRooms = async () => {
  isLoading.value = true;
  errorMsg.value = "";
  try {
    const data = await fetchRooms();
    rooms.value = Array.isArray(data) ? data : [];
  } catch (error) {
    errorMsg.value =
      error.response?.data?.detail || "No se pudieron cargar las habitaciones.";
  } finally {
    isLoading.value = false;
  }
};

const cerrar = () => {
  seleccionada.value = null;
};

const cerrarConEscape = (e) => {
  if (e.key === "Escape") cerrar();
};

onMounted(() => {
  window.addEventListener("keydown", cerrarConEscape);
  loadRooms();
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", cerrarConEscape);
});
</script>

<template>
  <div class="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
    <div class="mx-auto max-w-6xl">
      <!-- Encabezado -->
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-slate-800 sm:text-3xl">Nuestras habitaciones</h1>
        <p class="mt-1 text-sm text-slate-500">Haz clic en una habitación para ver su descripción</p>
      </div>

      <!-- Loader -->
      <div v-if="isLoading" class="flex flex-col items-center py-20 text-slate-500">
        <i class="fa-solid fa-circle-notch fa-spin mb-3 text-3xl text-sky-600"></i>
        <p class="text-sm font-medium">Cargando habitaciones...</p>
      </div>

      <!-- Error -->
      <div v-else-if="errorMsg" class="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <p class="text-sm font-medium text-red-700">{{ errorMsg }}</p>
        <button
          type="button"
          @click="loadRooms"
          class="mt-4 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
        >
          Reintentar
        </button>
      </div>

      <!-- Vacío -->
      <div
        v-else-if="todasLasHabitaciones.length === 0"
        class="rounded-2xl border border-slate-100 bg-white p-12 text-center shadow-sm"
      >
        <h3 class="text-base font-semibold text-slate-700">Aún no hay habitaciones registradas</h3>
        <p class="mt-1 text-sm text-slate-500">Vuelve a consultar más tarde</p>
      </div>

      <!-- Cuadrícula -->
      <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="room in todasLasHabitaciones"
          :key="room.id"
          role="button"
          tabindex="0"
          @click="seleccionada = room"
          @keydown.enter="seleccionada = room"
          class="cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
        >
          <!-- Imagen -->
          <div class="flex h-56 items-center justify-center bg-slate-100">
            <img
              v-if="room.images && room.images.length > 0"
              :src="getImageUrl(room.images[0])"
              :alt="`Habitación ${room.room_number}`"
              class="h-full w-full object-cover"
            />
            <i v-else class="fa-solid fa-bed text-4xl text-slate-400"></i>
          </div>

          <!-- Contenido -->
          <div class="p-5">
            <div class="flex items-start justify-between gap-2">
              <h2 class="text-base font-semibold text-slate-800"># {{ room.room_number }}</h2>
              <span class="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                {{ room.type }}
              </span>
            </div>

            <p class="mt-2 line-clamp-2 text-sm text-slate-500">
              {{ room.description || "Sin descripción" }}
            </p>

            <div class="mt-3 flex items-center justify-between">
              <span
                class="rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                :class="statusLabels[room.status]?.badge || 'bg-slate-100 text-slate-700 border-slate-200'"
              >
                {{ statusLabels[room.status]?.label || room.status }}
              </span>
              <span class="text-xs text-slate-500">
                <i class="fa-solid fa-user-group mr-1 text-slate-400"></i>
                {{ room.capacity }} {{ room.capacity === 1 ? "persona" : "personas" }}
              </span>
            </div>

            <p class="mt-4 text-base font-bold text-sky-600">
              {{ formatCurrency(room.price_per_night) }}
              <span class="text-xs font-normal text-slate-500">/ noche</span>
            </p>
          </div>
        </article>
      </div>
    </div>

    <!-- Modal con la descripción -->
    <div
      v-if="seleccionada"
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
      @click="cerrar"
    >
      <div
        class="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        @click.stop
      >
        <button
          type="button"
          @click="cerrar"
          aria-label="Cerrar"
          class="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-slate-900"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="flex h-64 items-center justify-center bg-slate-100">
          <img
            v-if="seleccionada.images && seleccionada.images.length > 0"
            :src="getImageUrl(seleccionada.images[0])"
            :alt="`Habitación ${seleccionada.room_number}`"
            class="h-full w-full object-cover"
          />
          <i v-else class="fa-solid fa-bed text-5xl text-slate-400"></i>
        </div>

        <div class="p-6">
          <div class="flex items-start justify-between gap-2">
            <h3 class="text-xl font-bold text-slate-800"># {{ seleccionada.room_number }}</h3>
            <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              {{ seleccionada.type }}
            </span>
          </div>

          <p class="mt-3 text-lg font-bold text-sky-600">
            {{ formatCurrency(seleccionada.price_per_night) }}
            <span class="text-xs font-normal text-slate-500">/ noche</span>
          </p>

          <p class="mt-1 text-sm text-slate-500">
            <i class="fa-solid fa-user-group mr-1 text-slate-400"></i>
            {{ seleccionada.capacity }} {{ seleccionada.capacity === 1 ? "persona" : "personas" }}
          </p>

          <p class="mt-4 whitespace-pre-line leading-relaxed text-slate-700">
            {{ seleccionada.description || "Sin descripción" }}
          </p>

          <div v-if="seleccionada.amenities && seleccionada.amenities.length > 0" class="mt-5">
            <h4 class="mb-2 font-semibold text-slate-800">Incluye:</h4>
            <ul class="grid grid-cols-1 gap-1 text-sm text-slate-700 sm:grid-cols-2">
              <li v-for="(a, idx) in seleccionada.amenities" :key="idx">• {{ a }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>