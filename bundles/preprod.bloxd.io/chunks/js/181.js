export const id = 181;
export const ids = [181];
export const modules = {
  42724: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      getBlockFaces: () => gO,
      getBlockTextureUrl: () => zO,
      getIngameIconUrl: () => xO,
      getItemIconUrl: () => PO,
      getItemTextureUrl: () => EO,
      getParticleTextureUrl: () => XO
    });
    var TO = MO(9668),
      SO = MO(9572),
      HO = MO(13278),
      IO = MO(6067);
    const uO = new Set,
      kO = new Set;
    let aO = null;

    function QO(OO) {
      uO.has(OO) || (uO.add(OO), kO.add(OO), aO ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${kO.size} names`, [...kO]), kO.clear(), aO = null
      }), 1e3))
    }

    function LO(OO, DO) {
      try {
        return (0, HO.getDefaultTexture)(OO, DO).url
      } catch {
        return QO(OO), null
      }
    }

    function gO(OO) {
      var DO, MO;
      const HO = SO.l[OO];
      if (!HO || HO.itemTexture || !HO.textureInfo) return null;
      const {
        textureInfo: uO,
        texturePerSide: kO
      } = HO, aO = OO => {
        return "string" === typeof(DO = kO && Array.isArray(uO) ? uO[kO[OO]] : uO) ? LO(DO, IO.k.BLOCK) : DO && "object" === typeof DO && "animTextures" in DO ? LO((0, TO.h)(DO), IO.k.BLOCK) : null;
        var DO
      }, QO = aO(2);
      return QO ? {
        top: QO,
        left: null !== (DO = aO(4)) && void 0 !== DO ? DO : QO,
        right: null !== (MO = aO(0)) && void 0 !== MO ? MO : QO
      } : null
    }

    function zO(OO) {
      return LO(OO.replace(/\.png$/, ""), IO.k.BLOCK)
    }

    function EO(OO) {
      var DO;
      const MO = SO.l[OO];
      return LO(null !== (DO = null === MO || void 0 === MO ? void 0 : MO.itemTexture) && void 0 !== DO ? DO : "string" === typeof(null === MO || void 0 === MO ? void 0 : MO.textureInfo) ? MO.textureInfo : OO, IO.k.ITEM)
    }

    function PO(OO) {
      var DO, MO;
      return SO.l[OO] ? null !== (DO = null === (MO = gO(OO)) || void 0 === MO ? void 0 : MO.top) && void 0 !== DO ? DO : EO(OO) : null
    }

    function xO(OO) {
      return LO(OO, IO.k.ICON)
    }

    function XO(OO) {
      try {
        return Object(function() {
          var OO = new Error("Cannot find module 'undefined'");
          throw OO.code = "MODULE_NOT_FOUND", OO
        }())
      } catch {
        return QO(OO), null
      }
    }
  },
  9758: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
for (const OO in modules) Object.freeze(modules[OO]);