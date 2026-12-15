<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import imgSencilla from "../../assets/images/habitacion-hotel-sencilla.jpg";
import imgFamiliar from "../../assets/images/habitacion-hotel-familiar.jpg";
import imgPresidencial from "../../assets/images/suite-presidencial-hotel.jpg";

const habitaciones = [
  {
    id: 1,
    numero: "102",
    tipo: "Habitación sencilla",
    precio: 120000,
    imagen: imgSencilla,
    descripcionCorta: "Habitación cómoda y funcional, ideal para viajeros de negocios.",
    descripcion:
      "Habitación sencilla con cama doble, escritorio de trabajo, baño privado con ducha y una vista tranquila al jardín. Perfecta para viajeros que buscan comodidad a un precio accesible.",
    amenidades: ["Cama doble", "Escritorio", "Baño privado", "Wi-Fi", "Aire acondicionado"],
  },
  {
    id: 2,
    numero: "205",
    tipo: "Habitación familiar",
    precio: 180000,
    imagen: imgFamiliar,
    descripcionCorta: "Amplia habitación con dos camas dobles, ideal para familias.",
    descripcion:
      "Habitación amplia con dos camas dobles, espacio para hasta cuatro personas, zona de descanso y baño con amenidades para niños. Ideal para familias que viajan juntas.",
    amenidades: ["Dos camas dobles", "Capacidad para 4 personas", "Zona de descanso", "Wi-Fi", "TV por cable"],
  },
  {
    id: 3,
    numero: "301",
    tipo: "Suite presidencial",
    precio: 450000,
    imagen: imgPresidencial,
    descripcionCorta: "Suite de lujo con sala privada, jacuzzi y vista panorámica.",
    descripcion:
      "La suite presidencial ofrece el máximo confort con una amplia sala de estar, comedor privado, cama king size, jacuzzi, balcón con vista panorámica y servicio de mayordomo las 24 horas.",
    amenidades: ["Cama king size", "Jacuzzi", "Sala privada", "Minibar", "Balcón privado", "Servicio 24 h"],
  },
];

const seleccionada = ref(null);

const formatearPrecio = (valor) => `$ ${valor.toLocaleString("es-CO")}`;

const cerrar = () => {
  seleccionada.value = null;
};

const cerrarConEscape = (e) => {
  if (e.key === "Escape") cerrar();
};

onMounted(() => window.addEventListener("keydown", cerrarConEscape));
onBeforeUnmount(() => window.removeEventListener("keydown", cerrarConEscape));
</script>

<template>
  <section class="habitaciones">
    <h2>Nuestras habitaciones</h2>
    <p class="subtitulo">Haz clic en una habitación para ver su descripción</p>

    <div class="grid">
      <article
        v-for="hab in habitaciones"
        :key="hab.id"
        class="card"
        role="button"
        tabindex="0"
        @click="seleccionada = hab"
        @keydown.enter="seleccionada = hab"
      >
        <div class="card-imagen">
          <img :src="hab.imagen" :alt="hab.tipo" />
        </div>

        <div class="card-contenido">
          <div class="encabezado">
            <h3># {{ hab.numero }}</h3>
            <span class="tipo">{{ hab.tipo }}</span>
          </div>

          <p class="descripcion-corta">{{ hab.descripcionCorta }}</p>

          <p class="precio">
            {{ formatearPrecio(hab.precio) }} <span>/ noche</span>
          </p>
        </div>
      </article>
    </div>

    <div v-if="seleccionada" class="modal-fondo" @click="cerrar">
      <div class="modal" @click.stop>
        <button class="modal-cerrar" @click="cerrar" aria-label="Cerrar">✕</button>

        <img :src="seleccionada.imagen" :alt="seleccionada.tipo" class="modal-imagen" />

        <div class="modal-contenido">
          <div class="encabezado">
            <h3># {{ seleccionada.numero }}</h3>
            <span class="tipo">{{ seleccionada.tipo }}</span>
          </div>

          <p class="precio">
            {{ formatearPrecio(seleccionada.precio) }} <span>/ noche</span>
          </p>

          <p class="modal-descripcion">{{ seleccionada.descripcion }}</p>

          <h4>Incluye:</h4>
          <ul class="amenidades">
            <li v-for="a in seleccionada.amenidades" :key="a">{{ a }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.habitaciones {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  margin: 0;
  padding: 2rem clamp(1rem, 3vw, 3rem);
  background: #f8fafc;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  color: #0f172a;
  text-align: left;
}

h2 {
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
}

.subtitulo {
  margin: 0.4rem 0 1.5rem;
  color: #64748b;
}

/* Tres columnas que ocupan todo el ancho disponible */
.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  width: 100%;
}

.card {
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.08);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.card:hover,
.card:focus-visible {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.15);
  outline: none;
}

.card-imagen {
  height: 300px;
  overflow: hidden;
  background: #e2e8f0;
}

.card-imagen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.4s ease;
}

.card:hover .card-imagen img {
  transform: scale(1.05);
}

.card-contenido {
  padding: 1.1rem 1.25rem 1.4rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.encabezado h3 {
  margin: 0;
  font-size: 1.15rem;
}

.tipo {
  font-size: 0.85rem;
  color: #475569;
  background: #e2e8f0;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  white-space: nowrap;
}

.descripcion-corta {
  margin: 0.7rem 0 auto;
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.5;
}

.precio {
  margin: 0.9rem 0 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #0a6ebd;
}

.precio span {
  font-size: 0.85rem;
  font-weight: 400;
  color: #64748b;
}

/* Ventana de descripción */
.modal-fondo {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 1000;
}

.modal {
  position: relative;
  background: #fff;
  border-radius: 16px;
  max-width: 560px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
}

.modal-imagen {
  width: 100%;
  height: 260px;
  object-fit: cover;
  border-radius: 16px 16px 0 0;
  display: block;
}

.modal-contenido {
  padding: 1.25rem 1.5rem 1.5rem;
}

.modal-contenido h4 {
  margin: 1.25rem 0 0.5rem;
}

.modal-descripcion {
  color: #334155;
  line-height: 1.6;
  margin: 0.75rem 0 0;
}

.amenidades {
  padding-left: 1.2rem;
  margin: 0;
  color: #334155;
  columns: 2;
}

.modal-cerrar {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.8);
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
  z-index: 1;
}

.modal-cerrar:hover {
  background: #0f172a;
}

/* Tablet: 2 columnas */
@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Móvil: 1 columna */
@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .card-imagen {
    height: 220px;
  }

  .amenidades {
    columns: 1;
  }
}
</style>