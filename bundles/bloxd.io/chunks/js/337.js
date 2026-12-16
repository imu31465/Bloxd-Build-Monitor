export const id = 337;
export const ids = [337];
export const modules = {
  43091: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      getBlockFaces: () => kI,
      getBlockTextureUrl: () => eI,
      getIngameIconUrl: () => LI,
      getItemIconUrl: () => DI,
      getItemTextureUrl: () => PI,
      getParticleTextureUrl: () => XI
    });
    var pI = iI(13073),
      rI = iI(43099),
      mI = iI(12984),
      EI = iI(6179);
    const gI = new Set,
      wI = new Set;
    let MI = null;

    function uI(II) {
      gI.has(II) || (gI.add(II), wI.add(II), MI ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${wI.size} names`, [...wI]), wI.clear(), MI = null
      }), 1e3))
    }

    function xI(II, JI) {
      try {
        return (0, mI.getDefaultTexture)(II, JI).url
      } catch {
        return uI(II), null
      }
    }

    function kI(II) {
      var JI, iI;
      const mI = rI.l[II];
      if (!mI || mI.itemTexture || !mI.textureInfo) return null;
      const {
        textureInfo: gI,
        texturePerSide: wI
      } = mI, MI = II => {
        return "string" === typeof(JI = wI && Array.isArray(gI) ? gI[wI[II]] : gI) ? xI(JI, EI.g.BLOCK) : JI && "object" === typeof JI && "animTextures" in JI ? xI((0, pI.i)(JI), EI.g.BLOCK) : null;
        var JI
      }, uI = MI(2);
      return uI ? {
        top: uI,
        left: null !== (JI = MI(4)) && void 0 !== JI ? JI : uI,
        right: null !== (iI = MI(0)) && void 0 !== iI ? iI : uI
      } : null
    }

    function eI(II) {
      return xI(II.replace(/\.png$/, ""), EI.g.BLOCK)
    }

    function PI(II) {
      var JI;
      const iI = rI.l[II];
      return xI(null !== (JI = null === iI || void 0 === iI ? void 0 : iI.itemTexture) && void 0 !== JI ? JI : "string" === typeof(null === iI || void 0 === iI ? void 0 : iI.textureInfo) ? iI.textureInfo : II, EI.g.ITEM)
    }

    function DI(II) {
      var JI, iI;
      return rI.l[II] ? null !== (JI = null === (iI = kI(II)) || void 0 === iI ? void 0 : iI.top) && void 0 !== JI ? JI : PI(II) : null
    }

    function LI(II) {
      return xI(II, EI.g.ICON)
    }

    function XI(II) {
      try {
        return iI(6364)(`./${II}.png`)
      } catch {
        return uI(II), null
      }
    }
  },
  43125: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    const pI = {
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
for (const II in modules) Object.freeze(modules[II]);