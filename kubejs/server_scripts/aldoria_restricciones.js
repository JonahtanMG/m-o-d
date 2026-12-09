// Aldoria - restricciones del mundo (Etapa 3)
// Los jugadores en creativo no se ven afectados, para poder hacer pruebas.

// --- Nether y End bloqueados hasta avanzar en la historia ---
// Las misiones dan estas etapas con: /kubejs stages add <jugador> <etapa>
const ACCESO_DIMENSION = {
  'minecraft:the_nether': { etapa: 'nether_abierto', aviso: 'El portal no responde. Necesitas reavivar al menos dos Llamas.' },
  'minecraft:the_end': { etapa: 'end_abierto', aviso: 'El sello de la Corona Hundida sigue cerrado. Necesitas las cinco Llamas.' }
}

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityTravelToDimensionEvent', event => {
  const entidad = event.getEntity()
  const destino = String(event.getDimension().location())
  const regla = ACCESO_DIMENSION[destino]
  if (!regla) return

  if (!entidad.isPlayer()) {
    // Ni mobs ni objetos cruzan antes de tiempo
    event.setCanceled(true)
    return
  }
  if (entidad.isCreative()) return
  if (entidad.stages.has(regla.etapa)) return

  event.setCanceled(true)
  entidad.tell(Text.of(regla.aviso).gold())
})

// --- Comercio con aldeanos desactivado ---
const SIN_COMERCIO = ['minecraft:villager', 'minecraft:wandering_trader']

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract', event => {
  const objetivo = event.getTarget()
  const tipo = String(objetivo.getEncodeId())
  if (SIN_COMERCIO.indexOf(tipo) === -1) return
  if (event.getEntity().isCreative()) return
  event.setCanceled(true)
})
