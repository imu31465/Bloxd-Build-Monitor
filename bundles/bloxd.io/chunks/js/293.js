export const id = 293;
export const ids = [293];
export const modules = {
  44357: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      getBlockFaces: () => jP,
      getIngameIconUrl: () => zP,
      getItemIconUrl: () => yP,
      getItemTextureUrl: () => vP,
      getParticleTextureUrl: () => pP
    });
    var AP = RP(6095),
      fP = RP(40906),
      sP = RP(11643),
      SP = RP(5324);
    const GP = new Set,
      lP = new Set;
    let wP = null;

    function IP(PP) {
      GP.has(PP) || (GP.add(PP), lP.add(PP), wP ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${lP.size} names`, [...lP]), lP.clear(), wP = null
      }), 1e3))
    }

    function gP(PP, JP) {
      try {
        return (0, sP.getDefaultTexture)(PP, JP).url
      } catch {
        return IP(PP), null
      }
    }

    function jP(PP) {
      var JP, RP;
      const sP = fP.p[PP];
      if (!sP || sP.itemTexture || !sP.textureInfo) return null;
      const {
        textureInfo: GP,
        texturePerSide: lP
      } = sP, wP = PP => {
        return "string" === typeof(JP = lP && Array.isArray(GP) ? GP[lP[PP]] : GP) ? gP(JP, SP.k.BLOCK) : JP && "object" === typeof JP && "animTextures" in JP ? gP((0, AP.m)(JP), SP.k.BLOCK) : null;
        var JP
      }, IP = wP(2);
      return IP ? {
        top: IP,
        left: null !== (JP = wP(4)) && void 0 !== JP ? JP : IP,
        right: null !== (RP = wP(0)) && void 0 !== RP ? RP : IP
      } : null
    }

    function vP(PP) {
      var JP;
      const RP = fP.p[PP];
      return gP(null !== (JP = null === RP || void 0 === RP ? void 0 : RP.itemTexture) && void 0 !== JP ? JP : "string" === typeof(null === RP || void 0 === RP ? void 0 : RP.textureInfo) ? RP.textureInfo : PP, SP.k.ITEM)
    }

    function yP(PP) {
      var JP, RP;
      return fP.p[PP] ? null !== (JP = null === (RP = jP(PP)) || void 0 === RP ? void 0 : RP.top) && void 0 !== JP ? JP : vP(PP) : null
    }

    function zP(PP) {
      return gP(PP, SP.k.ICON)
    }

    function pP(PP) {
      try {
        return RP(5475)(`./${PP}.png`)
      } catch {
        return IP(PP), null
      }
    }
  },
  40934: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = {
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
for (const PP in modules) Object.freeze(modules[PP]);