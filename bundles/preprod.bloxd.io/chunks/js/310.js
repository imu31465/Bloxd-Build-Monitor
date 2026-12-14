export const id = 310;
export const ids = [310];
export const modules = {
  41047: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      getBlockFaces: () => mT,
      getIngameIconUrl: () => FT,
      getItemIconUrl: () => BT,
      getItemTextureUrl: () => WT,
      getParticleTextureUrl: () => RT
    });
    var dT = NT(12145),
      yT = NT(41050),
      rT = NT(12065),
      xT = NT(5705);
    const YT = new Set,
      GT = new Set;
    let oT = null;

    function VT(TT) {
      YT.has(TT) || (YT.add(TT), GT.add(TT), oT ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${GT.size} names`, [...GT]), GT.clear(), oT = null
      }), 1e3))
    }

    function hT(TT, wT) {
      try {
        return (0, rT.getDefaultTexture)(TT, wT).url
      } catch {
        return VT(TT), null
      }
    }

    function mT(TT) {
      var wT, NT;
      const rT = yT.p[TT];
      if (!rT || rT.itemTexture || !rT.textureInfo) return null;
      const {
        textureInfo: YT,
        texturePerSide: GT
      } = rT, oT = TT => {
        return "string" === typeof(wT = GT && Array.isArray(YT) ? YT[GT[TT]] : YT) ? hT(wT, xT.i.BLOCK) : wT && "object" === typeof wT && "animTextures" in wT ? hT((0, dT.h)(wT), xT.i.BLOCK) : null;
        var wT
      }, VT = oT(2);
      return VT ? {
        top: VT,
        left: null !== (wT = oT(4)) && void 0 !== wT ? wT : VT,
        right: null !== (NT = oT(0)) && void 0 !== NT ? NT : VT
      } : null
    }

    function WT(TT) {
      var wT;
      const NT = yT.p[TT];
      return hT(null !== (wT = null === NT || void 0 === NT ? void 0 : NT.itemTexture) && void 0 !== wT ? wT : "string" === typeof(null === NT || void 0 === NT ? void 0 : NT.textureInfo) ? NT.textureInfo : TT, xT.i.ITEM)
    }

    function BT(TT) {
      var wT, NT;
      return yT.p[TT] ? null !== (wT = null === (NT = mT(TT)) || void 0 === NT ? void 0 : NT.top) && void 0 !== wT ? wT : WT(TT) : null
    }

    function FT(TT) {
      return hT(TT, xT.i.ICON)
    }

    function RT(TT) {
      try {
        return NT(5852)(`./${TT}.png`)
      } catch {
        return VT(TT), null
      }
    }
  },
  41081: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT
    });
    const dT = {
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
for (const TT in modules) Object.freeze(modules[TT]);