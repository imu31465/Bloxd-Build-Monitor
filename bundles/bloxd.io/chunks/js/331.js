export const id = 331;
export const ids = [331];
export const modules = {
  42732: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      getBlockFaces: () => tD,
      getBlockTextureUrl: () => eD,
      getIngameIconUrl: () => rD,
      getItemIconUrl: () => hD,
      getItemTextureUrl: () => yD,
      getParticleTextureUrl: () => GD
    });
    var kD = FD(12758),
      sD = FD(42738),
      UD = FD(12677),
      xD = FD(5916);
    const dD = new Set,
      uD = new Set;
    let pD = null;

    function zD(DD) {
      dD.has(DD) || (dD.add(DD), uD.add(DD), pD ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${uD.size} names`, [...uD]), uD.clear(), pD = null
      }), 1e3))
    }

    function jD(DD, JD) {
      try {
        return (0, UD.getDefaultTexture)(DD, JD).url
      } catch {
        return zD(DD), null
      }
    }

    function tD(DD) {
      var JD, FD;
      const UD = sD.l[DD];
      if (!UD || UD.itemTexture || !UD.textureInfo) return null;
      const {
        textureInfo: dD,
        texturePerSide: uD
      } = UD, pD = DD => {
        return "string" === typeof(JD = uD && Array.isArray(dD) ? dD[uD[DD]] : dD) ? jD(JD, xD.f.BLOCK) : JD && "object" === typeof JD && "animTextures" in JD ? jD((0, kD.j)(JD), xD.f.BLOCK) : null;
        var JD
      }, zD = pD(2);
      return zD ? {
        top: zD,
        left: null !== (JD = pD(4)) && void 0 !== JD ? JD : zD,
        right: null !== (FD = pD(0)) && void 0 !== FD ? FD : zD
      } : null
    }

    function eD(DD) {
      return jD(DD.replace(/\.png$/, ""), xD.f.BLOCK)
    }

    function yD(DD) {
      var JD;
      const FD = sD.l[DD];
      return jD(null !== (JD = null === FD || void 0 === FD ? void 0 : FD.itemTexture) && void 0 !== JD ? JD : "string" === typeof(null === FD || void 0 === FD ? void 0 : FD.textureInfo) ? FD.textureInfo : DD, xD.f.ITEM)
    }

    function hD(DD) {
      var JD, FD;
      return sD.l[DD] ? null !== (JD = null === (FD = tD(DD)) || void 0 === FD ? void 0 : FD.top) && void 0 !== JD ? JD : yD(DD) : null
    }

    function rD(DD) {
      return jD(DD, xD.f.ICON)
    }

    function GD(DD) {
      try {
        return FD(6050)(`./${DD}.png`)
      } catch {
        return zD(DD), null
      }
    }
  },
  42765: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = {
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
for (const DD in modules) Object.freeze(modules[DD]);