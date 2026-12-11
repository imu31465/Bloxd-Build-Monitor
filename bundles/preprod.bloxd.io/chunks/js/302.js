export const id = 302;
export const ids = [302];
export const modules = {
  41254: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      getBlockFaces: () => hx,
      getIngameIconUrl: () => jx,
      getItemIconUrl: () => Zx,
      getItemTextureUrl: () => Px,
      getParticleTextureUrl: () => Yx
    });
    var Kx = Hx(12135),
      rx = Hx(41257),
      vx = Hx(12044),
      Bx = Hx(5616);
    const ox = new Set,
      fx = new Set;
    let cx = null;

    function Tx(xx) {
      ox.has(xx) || (ox.add(xx), fx.add(xx), cx ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${fx.size} names`, [...fx]), fx.clear(), cx = null
      }), 1e3))
    }

    function px(xx, Ex) {
      try {
        return (0, vx.getDefaultTexture)(xx, Ex).url
      } catch {
        return Tx(xx), null
      }
    }

    function hx(xx) {
      var Ex, Hx;
      const vx = rx.o[xx];
      if (!vx || vx.itemTexture || !vx.textureInfo) return null;
      const {
        textureInfo: ox,
        texturePerSide: fx
      } = vx, cx = xx => {
        return "string" === typeof(Ex = fx && Array.isArray(ox) ? ox[fx[xx]] : ox) ? px(Ex, Bx.i.BLOCK) : Ex && "object" === typeof Ex && "animTextures" in Ex ? px((0, Kx.o)(Ex), Bx.i.BLOCK) : null;
        var Ex
      }, Tx = cx(2);
      return Tx ? {
        top: Tx,
        left: null !== (Ex = cx(4)) && void 0 !== Ex ? Ex : Tx,
        right: null !== (Hx = cx(0)) && void 0 !== Hx ? Hx : Tx
      } : null
    }

    function Px(xx) {
      var Ex;
      const Hx = rx.o[xx];
      return px(null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.itemTexture) && void 0 !== Ex ? Ex : "string" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.textureInfo) ? Hx.textureInfo : xx, Bx.i.ITEM)
    }

    function Zx(xx) {
      var Ex, Hx;
      return rx.o[xx] ? null !== (Ex = null === (Hx = hx(xx)) || void 0 === Hx ? void 0 : Hx.top) && void 0 !== Ex ? Ex : Px(xx) : null
    }

    function jx(xx) {
      return px(xx, Bx.i.ICON)
    }

    function Yx(xx) {
      try {
        return Hx(5765)(`./${xx}.png`)
      } catch {
        return Tx(xx), null
      }
    }
  },
  41290: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    const Kx = {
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
for (const xx in modules) Object.freeze(modules[xx]);