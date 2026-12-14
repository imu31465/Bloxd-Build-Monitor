export const id = 317;
export const ids = [317];
export const modules = {
  42319: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      getBlockFaces: () => fY,
      getIngameIconUrl: () => FY,
      getItemIconUrl: () => oY,
      getItemTextureUrl: () => CY,
      getParticleTextureUrl: () => xY
    });
    var lY = bY(12637),
      HY = bY(42321),
      vY = bY(12536),
      qY = bY(5805);
    const BY = new Set,
      VY = new Set;
    let yY = null;

    function pY(YY) {
      BY.has(YY) || (BY.add(YY), VY.add(YY), yY ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${VY.size} names`, [...VY]), VY.clear(), yY = null
      }), 1e3))
    }

    function ZY(YY, QY) {
      try {
        return (0, vY.getDefaultTexture)(YY, QY).url
      } catch {
        return pY(YY), null
      }
    }

    function fY(YY) {
      var QY, bY;
      const vY = HY.n[YY];
      if (!vY || vY.itemTexture || !vY.textureInfo) return null;
      const {
        textureInfo: BY,
        texturePerSide: VY
      } = vY, yY = YY => {
        return "string" === typeof(QY = VY && Array.isArray(BY) ? BY[VY[YY]] : BY) ? ZY(QY, qY.h.BLOCK) : QY && "object" === typeof QY && "animTextures" in QY ? ZY((0, lY.k)(QY), qY.h.BLOCK) : null;
        var QY
      }, pY = yY(2);
      return pY ? {
        top: pY,
        left: null !== (QY = yY(4)) && void 0 !== QY ? QY : pY,
        right: null !== (bY = yY(0)) && void 0 !== bY ? bY : pY
      } : null
    }

    function CY(YY) {
      var QY;
      const bY = HY.n[YY];
      return ZY(null !== (QY = null === bY || void 0 === bY ? void 0 : bY.itemTexture) && void 0 !== QY ? QY : "string" === typeof(null === bY || void 0 === bY ? void 0 : bY.textureInfo) ? bY.textureInfo : YY, qY.h.ITEM)
    }

    function oY(YY) {
      var QY, bY;
      return HY.n[YY] ? null !== (QY = null === (bY = fY(YY)) || void 0 === bY ? void 0 : bY.top) && void 0 !== QY ? QY : CY(YY) : null
    }

    function FY(YY) {
      return ZY(YY, qY.h.ICON)
    }

    function xY(YY) {
      try {
        return bY(5945)(`./${YY}.png`)
      } catch {
        return pY(YY), null
      }
    }
  },
  42349: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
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
for (const YY in modules) Object.freeze(modules[YY]);