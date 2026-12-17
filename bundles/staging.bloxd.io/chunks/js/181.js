export const id = 181;
export const ids = [181];
export const modules = {
  43080: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      getBlockFaces: () => AU,
      getBlockTextureUrl: () => lU,
      getIngameIconUrl: () => aU,
      getItemIconUrl: () => WU,
      getItemTextureUrl: () => JU,
      getParticleTextureUrl: () => zU
    });
    var nU = eU(10022),
      FU = eU(9937),
      OU = eU(13556),
      pU = eU(6260);
    const KU = new Set,
      TU = new Set;
    let wU = null;

    function qU(UU) {
      KU.has(UU) || (KU.add(UU), TU.add(UU), wU ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${TU.size} names`, [...TU]), TU.clear(), wU = null
      }), 1e3))
    }

    function uU(UU, jU) {
      try {
        return (0, OU.getDefaultTexture)(UU, jU).url
      } catch {
        return qU(UU), null
      }
    }

    function AU(UU) {
      var jU, eU;
      const OU = FU.q[UU];
      if (!OU || OU.itemTexture || !OU.textureInfo) return null;
      const {
        textureInfo: KU,
        texturePerSide: TU
      } = OU, wU = UU => {
        return "string" === typeof(jU = TU && Array.isArray(KU) ? KU[TU[UU]] : KU) ? uU(jU, pU.e.BLOCK) : jU && "object" === typeof jU && "animTextures" in jU ? uU((0, nU.j)(jU), pU.e.BLOCK) : null;
        var jU
      }, qU = wU(2);
      return qU ? {
        top: qU,
        left: null !== (jU = wU(4)) && void 0 !== jU ? jU : qU,
        right: null !== (eU = wU(0)) && void 0 !== eU ? eU : qU
      } : null
    }

    function lU(UU) {
      return uU(UU.replace(/\.png$/, ""), pU.e.BLOCK)
    }

    function JU(UU) {
      var jU;
      const eU = FU.q[UU];
      return uU(null !== (jU = null === eU || void 0 === eU ? void 0 : eU.itemTexture) && void 0 !== jU ? jU : "string" === typeof(null === eU || void 0 === eU ? void 0 : eU.textureInfo) ? eU.textureInfo : UU, pU.e.ITEM)
    }

    function WU(UU) {
      var jU, eU;
      return FU.q[UU] ? null !== (jU = null === (eU = AU(UU)) || void 0 === eU ? void 0 : eU.top) && void 0 !== jU ? jU : JU(UU) : null
    }

    function aU(UU) {
      return uU(UU, pU.e.ICON)
    }

    function zU(UU) {
      try {
        return Object(function() {
          var UU = new Error("Cannot find module 'undefined'");
          throw UU.code = "MODULE_NOT_FOUND", UU
        }())
      } catch {
        return qU(UU), null
      }
    }
  },
  10123: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);