export const id = 292;
export const ids = [292];
export const modules = {
  43941: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      getBlockFaces: () => ax,
      getIngameIconUrl: () => lx,
      getItemIconUrl: () => Nx,
      getItemTextureUrl: () => wx,
      getParticleTextureUrl: () => Ix
    });
    var Zx = gx(6026),
      Px = gx(40602),
      Ux = gx(11657),
      bx = gx(5212);
    const Fx = new Set,
      fx = new Set;
    let zx = null;

    function kx(xx) {
      Fx.has(xx) || (Fx.add(xx), fx.add(xx), zx ??= setTimeout((() => {
        console.warn(`Docs gallery: no default texture for ${fx.size} names`, [...fx]), fx.clear(), zx = null
      }), 1e3))
    }

    function sx(xx, px) {
      try {
        return (0, Ux.getDefaultTexture)(xx, px).url
      } catch {
        return kx(xx), null
      }
    }

    function ax(xx) {
      var px, gx;
      const Ux = Px.j[xx];
      if (!Ux || Ux.itemTexture || !Ux.textureInfo) return null;
      const {
        textureInfo: Fx,
        texturePerSide: fx
      } = Ux, zx = xx => {
        return "string" === typeof(px = fx && Array.isArray(Fx) ? Fx[fx[xx]] : Fx) ? sx(px, bx.i.BLOCK) : px && "object" === typeof px && "animTextures" in px ? sx((0, Zx.l)(px), bx.i.BLOCK) : null;
        var px
      }, kx = zx(2);
      return kx ? {
        top: kx,
        left: null !== (px = zx(4)) && void 0 !== px ? px : kx,
        right: null !== (gx = zx(0)) && void 0 !== gx ? gx : kx
      } : null
    }

    function wx(xx) {
      var px;
      const gx = Px.j[xx];
      return sx(null !== (px = null === gx || void 0 === gx ? void 0 : gx.itemTexture) && void 0 !== px ? px : "string" === typeof(null === gx || void 0 === gx ? void 0 : gx.textureInfo) ? gx.textureInfo : xx, bx.i.ITEM)
    }

    function Nx(xx) {
      var px, gx;
      return Px.j[xx] ? null !== (px = null === (gx = ax(xx)) || void 0 === gx ? void 0 : gx.top) && void 0 !== px ? px : wx(xx) : null
    }

    function lx(xx) {
      return sx(xx, bx.i.ICON)
    }

    function Ix(xx) {
      try {
        return gx(5364)(`./${xx}.png`)
      } catch {
        return kx(xx), null
      }
    }
  },
  40633: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = {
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