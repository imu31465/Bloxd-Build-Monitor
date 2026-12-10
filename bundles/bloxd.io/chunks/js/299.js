export const id = 299;
export const ids = [299];
export const modules = {
  44327: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      getBlockFaces: () => Ps,
      getIngameIconUrl: () => ks,
      getItemIconUrl: () => qs,
      getItemTextureUrl: () => xs,
      getParticleTextureUrl: () => Qs
    });
    var us = Gs(6265),
      ns = Gs(41027),
      cs = Gs(11854),
      Es = Gs(5498);
    const Ks = new Set,
      bs = new Set;
    let os = null;

    function Zs(ss) {
      Ks.has(ss) || (Ks.add(ss), bs.add(ss), os ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${bs.size} names`, [...bs]), bs.clear(), os = null
      }), 1e3))
    }

    function Us(ss, ws) {
      try {
        return (0, cs.getDefaultTexture)(ss, ws).url
      } catch {
        return Zs(ss), null
      }
    }

    function Ps(ss) {
      var ws, Gs;
      const cs = ns.m[ss];
      if (!cs || cs.itemTexture || !cs.textureInfo) return null;
      const {
        textureInfo: Ks,
        texturePerSide: bs
      } = cs, os = ss => {
        return "string" === typeof(ws = bs && Array.isArray(Ks) ? Ks[bs[ss]] : Ks) ? Us(ws, Es.g.BLOCK) : ws && "object" === typeof ws && "animTextures" in ws ? Us((0, us.l)(ws), Es.g.BLOCK) : null;
        var ws
      }, Zs = os(2);
      return Zs ? {
        top: Zs,
        left: null !== (ws = os(4)) && void 0 !== ws ? ws : Zs,
        right: null !== (Gs = os(0)) && void 0 !== Gs ? Gs : Zs
      } : null
    }

    function xs(ss) {
      var ws;
      const Gs = ns.m[ss];
      return Us(null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.itemTexture) && void 0 !== ws ? ws : "string" === typeof(null === Gs || void 0 === Gs ? void 0 : Gs.textureInfo) ? Gs.textureInfo : ss, Es.g.ITEM)
    }

    function qs(ss) {
      var ws, Gs;
      return ns.m[ss] ? null !== (ws = null === (Gs = Ps(ss)) || void 0 === Gs ? void 0 : Gs.top) && void 0 !== ws ? ws : xs(ss) : null
    }

    function ks(ss) {
      return Us(ss, Es.g.ICON)
    }

    function Qs(ss) {
      try {
        return Gs(5650)(`./${ss}.png`)
      } catch {
        return Zs(ss), null
      }
    }
  },
  41055: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    const us = {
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
for (const ss in modules) Object.freeze(modules[ss]);