// Aldoria - objetos propios (Etapa 3)
// Las texturas son provisionales: usan texturas vanilla hasta tener las propias.

StartupEvents.registry('item', event => {
  const llamas = {
    llama_sylvar: 'minecraft:item/emerald',
    llama_maren: 'minecraft:item/heart_of_the_sea',
    llama_kharad: 'minecraft:item/gold_nugget',
    llama_hjorn: 'minecraft:item/prismarine_crystals',
    llama_brasa: 'minecraft:item/blaze_powder'
  }
  for (const id in llamas) {
    event.create('aldoria:' + id)
      .texture(llamas[id])
      .maxStackSize(1)
      .rarity('epic')
      .glow(true)
      .fireResistant(true)
  }

  event.create('aldoria:ascua_de_llama').texture('minecraft:item/fire_charge').maxStackSize(16).rarity('rare').glow(true)
  event.create('aldoria:fragmento_hueco').texture('minecraft:item/echo_shard').maxStackSize(64).rarity('uncommon')
  event.create('aldoria:mineral_celeste').texture('minecraft:item/amethyst_shard').maxStackSize(64).rarity('rare')
})
