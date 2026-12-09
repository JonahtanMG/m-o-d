// Aldoria - eleccion y cambio de clase (Etapa 3)
// La mision "La marca" de FTB Quests ejecuta: /aldoria clase <jugador> <clase>
// (activar "permisos elevados" en la recompensa de comando).
// El equipo inicial es PROVISIONAL (objetos vanilla). En la Etapa 4 se cambia por
// las armas reales y se desbloquea el arbol de Pufferfish's Skills.

const CLASES = {
  espadachin: ['minecraft:iron_sword', 'minecraft:shield'],
  lancero:    ['minecraft:trident'],
  luchador:   ['minecraft:iron_axe'],
  arquero:    ['minecraft:bow', '64x minecraft:arrow'],
  mago:       ['minecraft:blaze_rod'],
  guardian:   ['minecraft:mace', 'minecraft:shield', 'minecraft:iron_chestplate'],
  asesino:    ['2x minecraft:iron_sword'],
  clerigo:    ['minecraft:golden_sword', '2x minecraft:golden_apple'],
  invocador:  ['minecraft:totem_of_undying', 'minecraft:bone'],
  berserker:  ['minecraft:iron_axe']
}
const ARMADURA_INICIAL = ['minecraft:leather_helmet', 'minecraft:leather_chestplate', 'minecraft:leather_leggings', 'minecraft:leather_boots']
const COMIDA_INICIAL = '16x minecraft:bread'

function claseActual(jugador) {
  const lista = Object.keys(CLASES)
  for (let i = 0; i < lista.length; i++) {
    if (jugador.stages.has('clase_' + lista[i])) return lista[i]
  }
  return null
}

function elegirClase(jugador, clase) {
  const actual = claseActual(jugador)
  if (actual) {
    jugador.tell(Text.of('Ya sigues el camino del ' + actual + '.').red())
    return 0
  }
  jugador.stages.add('clase_' + clase)
  CLASES[clase].forEach(item => jugador.give(Item.of(item)))
  if (clase !== 'guardian') ARMADURA_INICIAL.forEach(item => jugador.give(Item.of(item)))
  jugador.give(Item.of(COMIDA_INICIAL))
  // Etapa 4: aqui se desbloqueara el arbol de Pufferfish's Skills de la clase.
  jugador.tell(Text.of('La marca de ceniza arde: has elegido el camino del ' + clase + '.').gold())
  return 1
}

function quitarClase(jugador) {
  const actual = claseActual(jugador)
  if (!actual) {
    jugador.tell(Text.of('No tienes ninguna clase que cambiar.').red())
    return 0
  }
  if (jugador.inventory.count('aldoria:ascua_de_llama') < 1) {
    jugador.tell(Text.of('Maese Orren necesita una Ascua de Llama para cambiar tu camino.').red())
    return 0
  }
  jugador.server.runCommandSilent('clear ' + jugador.username + ' aldoria:ascua_de_llama 1')
  jugador.stages.remove('clase_' + actual)
  // Etapa 4: aqui se reiniciara el arbol de Pufferfish's Skills.
  // Fase 6: aqui se cobrara tambien el coste en monedas.
  jugador.tell(Text.of('Tu camino se borra. Habla con un maestro para elegir uno nuevo.').gold())
  return 1
}

// Se usan las clases de comandos de Minecraft directamente, que es lo mas estable.
const Comandos = Java.loadClass('net.minecraft.commands.Commands')
const ArgEntidad = Java.loadClass('net.minecraft.commands.arguments.EntityArgument')

ServerEvents.commandRegistry(event => {
  let conJugador = Comandos.argument('jugador', ArgEntidad.player())
  Object.keys(CLASES).forEach(nombre => {
    conJugador = conJugador.then(Comandos.literal(nombre).executes(ctx => {
      try {
        return elegirClase(ArgEntidad.getPlayer(ctx, 'jugador'), nombre)
      } catch (e) {
        console.error('[Aldoria] Error en /aldoria clase: ' + e)
        return 0
      }
    }))
  })

  const quitar = Comandos.argument('jugador', ArgEntidad.player()).executes(ctx => {
    try {
      return quitarClase(ArgEntidad.getPlayer(ctx, 'jugador'))
    } catch (e) {
      console.error('[Aldoria] Error en /aldoria quitarclase: ' + e)
      return 0
    }
  })

  event.register(
    Comandos.literal('aldoria')
      .requires(src => src.hasPermission(2))
      .then(Comandos.literal('clase').then(conJugador))
      .then(Comandos.literal('quitarclase').then(quitar))
  )
})
