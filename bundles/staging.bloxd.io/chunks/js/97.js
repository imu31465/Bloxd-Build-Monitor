export const id = 97;
export const ids = [97];
export const modules = {
  40626: (xx, px, gx) => {
    if (gx.d(px, {
        b: () => fx,
        e: () => Px,
        i: () => bx,
        l: () => Ux,
        m: () => qx,
        q: () => cx
      }), 51 == gx.j) var Zx = gx(40633);
    const Px = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Ux = ["Blade", "Guard", "Handle"],
      bx = {
        Wood: {
          material: "Wood",
          baseSword: "Wood Sword",
          value: 1,
          epithet: "Timber",
          palette: ["#b88a52", "#7d5a32", "#3d2a14"],
          trait: null,
          bladeDamage: 0,
          guardReduction: 0,
          handleCooldown: 1,
          handleKnockback: 0,
          handleReach: 0
        },
        Stone: {
          material: "Stone",
          baseSword: "Stone Sword",
          value: 1,
          epithet: "Flint",
          palette: ["#a3a3a3", "#6e6e6e", "#333333"],
          trait: null,
          bladeDamage: .03,
          guardReduction: .02,
          handleCooldown: .98,
          handleKnockback: .05,
          handleReach: 0
        },
        Iron: {
          material: "Iron",
          baseSword: "Iron Sword",
          value: 2,
          epithet: "Ironclad",
          palette: ["#e6e6e6", "#a8a8a8", "#444444"],
          trait: "defence",
          bladeDamage: .06,
          guardReduction: .05,
          handleCooldown: .95,
          handleKnockback: .1,
          handleReach: 0
        },
        Gold: {
          material: "Gold",
          baseSword: "Gold Sword",
          value: 2,
          epithet: "Gilded",
          palette: ["#ffe766", "#e0a91d", "#6b4a07"],
          trait: "coins",
          bladeDamage: .07,
          guardReduction: .04,
          handleCooldown: .94,
          handleKnockback: .05,
          handleReach: 0
        },
        Diamond: {
          material: "Diamond",
          baseSword: "Diamond Sword",
          value: 4,
          epithet: "Brilliant",
          palette: ["#8ff5ec", "#2fbcb0", "#0d4f4a"],
          trait: "crit",
          bladeDamage: .12,
          guardReduction: .07,
          handleCooldown: .92,
          handleKnockback: .1,
          handleReach: 0
        },
        Moonstone: {
          material: "Moonstone",
          baseSword: "Moonstone Sword",
          value: 4,
          epithet: "Moonlit",
          palette: ["#d9d2ff", "#8f7fe0", "#352a73"],
          trait: "bossBane",
          bladeDamage: .15,
          guardReduction: .08,
          handleCooldown: .9,
          handleKnockback: .1,
          handleReach: .25
        },
        Magmasteel: {
          material: "Magmasteel",
          baseSword: "Magmasteel Sword",
          value: 8,
          epithet: "Molten",
          palette: ["#ffb347", "#e0461b", "#4f1208"],
          trait: "firePool",
          bladeDamage: .29,
          guardReduction: .1,
          handleCooldown: .88,
          handleKnockback: .2,
          handleReach: .35
        },
        Sanguine: {
          material: "Sanguine",
          baseSword: "Sanguine Sword",
          value: 8,
          epithet: "Crimson",
          palette: ["#ff6b7a", "#b0172f", "#45040f"],
          trait: "lifesteal",
          bladeDamage: .29,
          guardReduction: .1,
          handleCooldown: .87,
          handleKnockback: .15,
          handleReach: .35
        },
        Astral: {
          material: "Astral",
          baseSword: "Astral Sword",
          value: 10,
          epithet: "Starforged",
          palette: ["#9fd8ff", "#5a6bff", "#1c1550"],
          trait: "starfall",
          bladeDamage: .4,
          guardReduction: .12,
          handleCooldown: .83,
          handleKnockback: .2,
          handleReach: .5
        }
      },
      Fx = 4,
      fx = "Coal",
      zx = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      kx = 1.15,
      sx = 1.35,
      ax = .06,
      wx = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: xx => `${ox(.06*xx)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: xx => `Mobs you slay drop ${Math.round(4*xx)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: xx => `${ox(.12*xx)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: xx => `+${ox(.2*xx)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: xx => `${ox(.15*xx)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: xx => `Heal ${ox(.06*xx)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: xx => `${ox(.1*xx)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Nx = {
        eclipseField: {
          name: "Eclipse Field",
          description: "Right-click: slow every mob within 6 blocks for 3s",
          cooldownMs: 25e3
        },
        starfall: {
          name: "Meteor Shower",
          description: "Right-click: call five falling stars around you",
          cooldownMs: 3e4
        },
        magmaWave: {
          name: "Magma Wave",
          description: "Right-click: lay a line of fire pools ahead of you",
          cooldownMs: 2e4
        },
        bloodPact: {
          name: "Blood Pact",
          description: "Right-click: heal 30% of your health",
          cooldownMs: 4e4
        },
        moonDash: {
          name: "Moon Dash",
          description: "Right-click: dash forward, striking mobs you pass",
          cooldownMs: 12e3
        },
        warcry: {
          name: "Warcry",
          description: "Right-click: deal 30% more damage for 8s",
          cooldownMs: 35e3
        },
        quake: {
          name: "Quake",
          description: "Right-click: slam the ground, hurling mobs within 5 blocks",
          cooldownMs: 18e3
        },
        gildedEdge: {
          name: "Gilded Edge",
          description: "Right-click: your next 5 hits deal 50% more damage",
          cooldownMs: 25e3
        }
      },
      lx = 51 == gx.j ? Zx.b : null,
      Ix = "skyblock:forged:";

    function cx(xx, px) {
      return `${xx} ${px}`
    }
    Px.flatMap((xx => Ux.map((px => cx(xx, px)))));

    function vx(xx) {
      let {
        blade: px,
        guard: gx,
        handle: Zx
      } = xx;
      return `${Ix}${px.toLowerCase()}-${gx.toLowerCase()}-${Zx.toLowerCase()}`
    }

    function dx(xx) {
      if (! function(xx) {
          return "string" === typeof xx && xx.startsWith(Ix)
        }(xx)) return null;
      const px = xx.slice(Ix.length).split("-").map((xx => Px.find((px => px.toLowerCase() === xx))));
      return 3 !== px.length || px.includes(void 0) ? null : {
        blade: px[0],
        guard: px[1],
        handle: px[2]
      }
    }
    const Yx = new Map;

    function qx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lx;
      const Zx = "string" === typeof xx ? dx(xx) : xx;
      if (null === Zx) return null;
      const Px = vx(Zx),
        fx = gx === lx ? Yx.get(Px) : void 0;
      if (void 0 !== fx) return fx;
      const Ix = function(xx, px) {
        var gx, Zx, Px, fx, lx, Ix, cx, dx, Yx;
        const {
          blade: qx,
          guard: Tx,
          handle: Cx
        } = xx, Hx = bx, Bx = qx === Tx && Tx === Cx, ex = nx((1 + Hx[qx].bladeDamage) * (Bx ? 1 + ax : 1)), Xx = null !== (gx = px.damageMultiplier) && void 0 !== gx ? gx : ex, yx = null !== (Zx = px.cooldownMultiplier) && void 0 !== Zx ? Zx : Hx[Cx].handleCooldown, Dx = null !== (Px = px.knockbackMultiplier) && void 0 !== Px ? Px : nx(1 + Hx[Cx].handleKnockback), Jx = null !== (fx = px.reachBonus) && void 0 !== fx ? fx : Hx[Cx].handleReach, Qx = null !== (lx = px.damageReduction) && void 0 !== lx ? lx : Hx[Tx].guardReduction, Kx = null !== (Ix = px.traits) && void 0 !== Ix ? Ix : function(xx) {
          const px = {},
            gx = {};
          for (const Fx of Ux) {
            var Zx, Px;
            const Ux = bx[hx(xx, Fx)].trait;
            null !== Ux && (px[Ux] = (null !== (Zx = px[Ux]) && void 0 !== Zx ? Zx : 0) + zx[Fx], gx[Ux] = (null !== (Px = gx[Ux]) && void 0 !== Px ? Px : 0) + 1)
          }
          for (const Ux of Object.keys(px)) {
            const xx = 3 === gx[Ux] ? sx : 2 === gx[Ux] ? kx : 1;
            px[Ux] = nx(px[Ux] * xx)
          }
          return px
        }(xx), Wx = null !== (cx = px.ability) && void 0 !== cx ? cx : null, tx = void 0 !== px.name, Ox = null !== (dx = px.name) && void 0 !== dx ? dx : Bx ? `Pure ${qx} Sword` : `${Hx[Tx].epithet} ${qx} Sword`, Vx = null !== (Yx = px.lore) && void 0 !== Yx ? Yx : `Forged by the Forge Mother from a ${qx.toLowerCase()} blade, ${Tx.toLowerCase()} guard and ${Cx.toLowerCase()} handle.`, Mx = function(xx) {
          let {
            blade: px,
            guard: gx,
            handle: Zx
          } = xx;
          const Px = bx;
          return Fx * (Px[px].value + Px[gx].value + Px[Zx].value)
        }(xx), Gx = Hx[qx].value + Hx[Tx].value + Hx[Cx].value, Sx = tx ? "Tier 5" : Gx <= 4 ? "Tier 1" : Gx <= 8 ? "Tier 2" : Gx <= 14 ? "Tier 3" : Gx <= 22 ? "Tier 4" : "Tier 5", ux = [];
        1 !== Xx && ux.push(`${Lx(Xx-1)} damage`);
        1 !== yx && ux.push(`${ox(1/yx-1)} faster strikes`);
        1 !== Dx && ux.push(`${Lx(Dx-1)} knockback`);
        Jx > 0 && ux.push(`+${Jx} reach`);
        Qx > 0 && ux.push(`${ox(Qx)} less damage taken while held`);
        const ix = [];
        for (const Ux of Object.keys(Kx)) ix.push(`${wx[Ux].name}: ${wx[Ux].describe(Kx[Ux])}`);
        null !== Wx && ix.push(`${Nx[Wx].name}: ${Nx[Wx].description}`);
        return ux.push(...ix), {
          id: vx(xx),
          parts: xx,
          baseSword: Hx[qx].baseSword,
          displayName: Ox,
          lore: Vx,
          properties: ux,
          effects: ix,
          named: tx,
          damageMultiplier: Xx,
          cooldownMultiplier: yx,
          knockbackMultiplier: Dx,
          reachBonus: Jx,
          damageReduction: Qx,
          traits: Kx,
          ability: Wx,
          coalCost: Mx,
          enchantmentTier: Sx,
          powerMultiplier: nx(Xx / yx)
        }
      }(Zx, null !== (px = gx[Px]) && void 0 !== px ? px : {});
      return gx === lx && Yx.set(Px, Ix), Ix
    }

    function hx(xx, px) {
      return "Blade" === px ? xx.blade : "Guard" === px ? xx.guard : xx.handle
    }

    function nx(xx) {
      return Math.round(100 * xx) / 100
    }

    function ox(xx) {
      return `${Math.round(100*xx)}%`
    }

    function Lx(xx) {
      return `${xx>=0?"+":""}${ox(xx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);