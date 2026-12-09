export const id = 299;
export const ids = [299];
export const modules = {
  44644: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      getBlockFaces: () => Tt,
      getIngameIconUrl: () => ft,
      getItemIconUrl: () => rt,
      getItemTextureUrl: () => Ot,
      getParticleTextureUrl: () => Kt
    });
    var Lt = ht(6360),
      Rt = ht(41157),
      At = ht(11923),
      bt = ht(5546);
    const Ut = new Set,
      Gt = new Set;
    let et = null;

    function kt(tt) {
      Ut.has(tt) || (Ut.add(tt), Gt.add(tt), et ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${Gt.size} names`, [...Gt]), Gt.clear(), et = null
      }), 1e3))
    }

    function mt(tt, pt) {
      try {
        return (0, At.getDefaultTexture)(tt, pt).url
      } catch {
        return kt(tt), null
      }
    }

    function Tt(tt) {
      var pt, ht;
      const At = Rt.l[tt];
      if (!At || At.itemTexture || !At.textureInfo) return null;
      const {
        textureInfo: Ut,
        texturePerSide: Gt
      } = At, et = tt => {
        return "string" === typeof(pt = Gt && Array.isArray(Ut) ? Ut[Gt[tt]] : Ut) ? mt(pt, bt.g.BLOCK) : pt && "object" === typeof pt && "animTextures" in pt ? mt((0, Lt.l)(pt), bt.g.BLOCK) : null;
        var pt
      }, kt = et(2);
      return kt ? {
        top: kt,
        left: null !== (pt = et(4)) && void 0 !== pt ? pt : kt,
        right: null !== (ht = et(0)) && void 0 !== ht ? ht : kt
      } : null
    }

    function Ot(tt) {
      var pt;
      const ht = Rt.l[tt];
      return mt(null !== (pt = null === ht || void 0 === ht ? void 0 : ht.itemTexture) && void 0 !== pt ? pt : "string" === typeof(null === ht || void 0 === ht ? void 0 : ht.textureInfo) ? ht.textureInfo : tt, bt.g.ITEM)
    }

    function rt(tt) {
      var pt, ht;
      return Rt.l[tt] ? null !== (pt = null === (ht = Tt(tt)) || void 0 === ht ? void 0 : ht.top) && void 0 !== pt ? pt : Ot(tt) : null
    }

    function ft(tt) {
      return mt(tt, bt.g.ICON)
    }

    function Kt(tt) {
      try {
        return ht(5697)(`./${tt}.png`)
      } catch {
        return kt(tt), null
      }
    }
  },
  41186: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    const Lt = {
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
for (const tt in modules) Object.freeze(modules[tt]);