export const id = 273;
export const ids = [273];
export const modules = {
  43132: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      getBlockFaces: () => bV,
      getIngameIconUrl: () => TV,
      getItemIconUrl: () => LV,
      getItemTextureUrl: () => kV,
      getParticleTextureUrl: () => wV
    });
    var tV = PV(5768),
      pV = PV(39921),
      fV = PV(11057),
      IV = PV(4993);
    const SV = new Set,
      gV = new Set;
    let jV = null;

    function ZV(VV) {
      SV.has(VV) || (SV.add(VV), gV.add(VV), jV ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${gV.size} names`, [...gV]), gV.clear(), jV = null
      }), 1e3))
    }

    function cV(VV, XV) {
      try {
        return (0, fV.getDefaultTexture)(VV, XV).url
      } catch {
        return ZV(VV), null
      }
    }

    function bV(VV) {
      var XV, PV;
      const fV = pV.q[VV];
      if (!fV || fV.itemTexture || !fV.textureInfo) return null;
      const {
        textureInfo: SV,
        texturePerSide: gV
      } = fV, jV = VV => {
        return "string" === typeof(XV = gV && Array.isArray(SV) ? SV[gV[VV]] : SV) ? cV(XV, IV.h.BLOCK) : XV && "object" === typeof XV && "animTextures" in XV ? cV((0, tV.l)(XV), IV.h.BLOCK) : null;
        var XV
      }, ZV = jV(2);
      return ZV ? {
        top: ZV,
        left: null !== (XV = jV(4)) && void 0 !== XV ? XV : ZV,
        right: null !== (PV = jV(0)) && void 0 !== PV ? PV : ZV
      } : null
    }

    function kV(VV) {
      var XV;
      const PV = pV.q[VV];
      return cV(null !== (XV = null === PV || void 0 === PV ? void 0 : PV.itemTexture) && void 0 !== XV ? XV : "string" === typeof(null === PV || void 0 === PV ? void 0 : PV.textureInfo) ? PV.textureInfo : VV, IV.h.ITEM)
    }

    function LV(VV) {
      var XV, PV;
      return pV.q[VV] ? null !== (XV = null === (PV = bV(VV)) || void 0 === PV ? void 0 : PV.top) && void 0 !== XV ? XV : kV(VV) : null
    }

    function TV(VV) {
      return cV(VV, IV.h.ICON)
    }

    function wV(VV) {
      try {
        return PV(5129)(`./${VV}.png`)
      } catch {
        return ZV(VV), null
      }
    }
  },
  39948: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    const tV = {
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
for (const VV in modules) Object.freeze(modules[VV]);