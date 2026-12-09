// Aldoria - recetas (Etapa 3)
// Las mesas de Apotheosis solo estaran en las herrerias de las ciudades (Fase 6).
// Si alguna ID no existe, KubeJS lo avisa en logs/kubejs/server.log sin romper nada.

ServerEvents.recipes(event => {
  const mesasApotheosis = [
    'apotheosis:reforging_table',
    'apotheosis:salvaging_table',
    'apotheosis:gem_cutting_table',
    'apotheosis:augmenting_table'
  ]
  mesasApotheosis.forEach(id => event.remove({ output: id }))

  // Modificadores de generadores de mobs (Apothic Spawners): se quitan todos.
  event.remove({ mod: 'apothic_spawners' })
})
