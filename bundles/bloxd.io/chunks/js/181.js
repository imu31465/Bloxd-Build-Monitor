export const id = 181;
export const ids = [181];
export const modules = {
  42633: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      getBlockFaces: () => Re,
      getBlockTextureUrl: () => Le,
      getIngameIconUrl: () => ue,
      getItemIconUrl: () => he,
      getItemTextureUrl: () => me,
      getParticleTextureUrl: () => He
    });
    var Me = Ne(9818),
      qe = Ne(9731),
      ye = Ne(13373),
      Ye = Ne(6199);
    const te = new Set,
      le = new Set;
    let se = null;

    function Qe(ee) {
      te.has(ee) || (te.add(ee), le.add(ee), se ??= setTimeout((() => {
        console.warn(`Default textures: no default texture for ${le.size} names`, [...le]), le.clear(), se = null
      }), 1e3))
    }

    function xe(ee, Pe) {
      try {
        return (0, ye.getDefaultTexture)(ee, Pe).url
      } catch {
        return Qe(ee), null
      }
    }

    function Re(ee) {
      var Pe, Ne;
      const ye = qe.t[ee];
      if (!ye || ye.itemTexture || !ye.textureInfo) return null;
      const {
        textureInfo: te,
        texturePerSide: le
      } = ye, se = ee => {
        return "string" === typeof(Pe = le && Array.isArray(te) ? te[le[ee]] : te) ? xe(Pe, Ye.f.BLOCK) : Pe && "object" === typeof Pe && "animTextures" in Pe ? xe((0, Me.k)(Pe), Ye.f.BLOCK) : null;
        var Pe
      }, Qe = se(2);
      return Qe ? {
        top: Qe,
        left: null !== (Pe = se(4)) && void 0 !== Pe ? Pe : Qe,
        right: null !== (Ne = se(0)) && void 0 !== Ne ? Ne : Qe
      } : null
    }

    function Le(ee) {
      return xe(ee.replace(/\.png$/, ""), Ye.f.BLOCK)
    }

    function me(ee) {
      var Pe;
      const Ne = qe.t[ee];
      return xe(null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.itemTexture) && void 0 !== Pe ? Pe : "string" === typeof(null === Ne || void 0 === Ne ? void 0 : Ne.textureInfo) ? Ne.textureInfo : ee, Ye.f.ITEM)
    }

    function he(ee) {
      var Pe, Ne;
      return qe.t[ee] ? null !== (Pe = null === (Ne = Re(ee)) || void 0 === Ne ? void 0 : Ne.top) && void 0 !== Pe ? Pe : me(ee) : null
    }

    function ue(ee) {
      return xe(ee, Ye.f.ICON)
    }

    function He(ee) {
      try {
        return Object(function() {
          var ee = new Error("Cannot find module 'undefined'");
          throw ee.code = "MODULE_NOT_FOUND", ee
        }())
      } catch {
        return Qe(ee), null
      }
    }
  },
  9924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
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
for (const ee in modules) Object.freeze(modules[ee]);