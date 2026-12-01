export const id = 90;
export const ids = [90];
export const modules = {
  39403: (xx, Hx, Ox) => {
    if (Ox.d(Hx, {
        d: () => tx,
        h: () => Kx,
        j: () => cx,
        m: () => hx,
        p: () => Px,
        r: () => Ax
      }), 48 == Ox.j) var rx = Ox(39406);
    const Kx = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      hx = ["Blade", "Guard", "Handle"],
      cx = {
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
      Jx = 4,
      tx = "Coal",
      Sx = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Dx = 1.15,
      ox = 1.35,
      ix = .06,
      Xx = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: xx => `${Yx(.06*xx)} less damage taken`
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
          describe: xx => `${Yx(.12*xx)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: xx => `+${Yx(.2*xx)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: xx => `${Yx(.15*xx)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: xx => `Heal ${Yx(.06*xx)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: xx => `${Yx(.1*xx)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Ix = {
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
      jx = 48 == Ox.j ? rx.b : null,
      Nx = "skyblock:forged:";

    function Ax(xx, Hx) {
      return `${xx} ${Hx}`
    }
    Kx.flatMap((xx => hx.map((Hx => Ax(xx, Hx)))));

    function fx(xx) {
      let {
        blade: Hx,
        guard: Ox,
        handle: rx
      } = xx;
      return `${Nx}${Hx.toLowerCase()}-${Ox.toLowerCase()}-${rx.toLowerCase()}`
    }

    function Tx(xx) {
      if (! function(xx) {
          return "string" === typeof xx && xx.startsWith(Nx)
        }(xx)) return null;
      const Hx = xx.slice(Nx.length).split("-").map((xx => Kx.find((Hx => Hx.toLowerCase() === xx))));
      return 3 !== Hx.length || Hx.includes(void 0) ? null : {
        blade: Hx[0],
        guard: Hx[1],
        handle: Hx[2]
      }
    }
    const ax = new Map;

    function Px(xx) {
      var Hx;
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx;
      const rx = "string" === typeof xx ? Tx(xx) : xx;
      if (null === rx) return null;
      const Kx = fx(rx),
        tx = Ox === jx ? ax.get(Kx) : void 0;
      if (void 0 !== tx) return tx;
      const Nx = function(xx, Hx) {
        var Ox, rx, Kx, tx, jx, Nx, Ax, Tx, ax;
        const {
          blade: Px,
          guard: ux,
          handle: dx
        } = xx, Gx = cx, bx = Px === ux && ux === dx, Mx = Wx((1 + Gx[Px].bladeDamage) * (bx ? 1 + ix : 1)), Qx = null !== (Ox = Hx.damageMultiplier) && void 0 !== Ox ? Ox : Mx, mx = null !== (rx = Hx.cooldownMultiplier) && void 0 !== rx ? rx : Gx[dx].handleCooldown, sx = null !== (Kx = Hx.knockbackMultiplier) && void 0 !== Kx ? Kx : Wx(1 + Gx[dx].handleKnockback), nx = null !== (tx = Hx.reachBonus) && void 0 !== tx ? tx : Gx[dx].handleReach, lx = null !== (jx = Hx.damageReduction) && void 0 !== jx ? jx : Gx[ux].guardReduction, ex = null !== (Nx = Hx.traits) && void 0 !== Nx ? Nx : function(xx) {
          const Hx = {},
            Ox = {};
          for (const Jx of hx) {
            var rx, Kx;
            const hx = cx[zx(xx, Jx)].trait;
            null !== hx && (Hx[hx] = (null !== (rx = Hx[hx]) && void 0 !== rx ? rx : 0) + Sx[Jx], Ox[hx] = (null !== (Kx = Ox[hx]) && void 0 !== Kx ? Kx : 0) + 1)
          }
          for (const hx of Object.keys(Hx)) {
            const xx = 3 === Ox[hx] ? ox : 2 === Ox[hx] ? Dx : 1;
            Hx[hx] = Wx(Hx[hx] * xx)
          }
          return Hx
        }(xx), px = null !== (Ax = Hx.ability) && void 0 !== Ax ? Ax : null, Ex = void 0 !== Hx.name, Rx = null !== (Tx = Hx.name) && void 0 !== Tx ? Tx : bx ? `Pure ${Px} Sword` : `${Gx[ux].epithet} ${Px} Sword`, Ux = null !== (ax = Hx.lore) && void 0 !== ax ? ax : `Forged by the Forge Mother from a ${Px.toLowerCase()} blade, ${ux.toLowerCase()} guard and ${dx.toLowerCase()} handle.`, qx = function(xx) {
          let {
            blade: Hx,
            guard: Ox,
            handle: rx
          } = xx;
          const Kx = cx;
          return Jx * (Kx[Hx].value + Kx[Ox].value + Kx[rx].value)
        }(xx), Lx = Gx[Px].value + Gx[ux].value + Gx[dx].value, Vx = Ex ? "Tier 5" : Lx <= 4 ? "Tier 1" : Lx <= 8 ? "Tier 2" : Lx <= 14 ? "Tier 3" : Lx <= 22 ? "Tier 4" : "Tier 5", wx = [];
        1 !== Qx && wx.push(`${Fx(Qx-1)} damage`);
        1 !== mx && wx.push(`${Yx(1/mx-1)} faster strikes`);
        1 !== sx && wx.push(`${Fx(sx-1)} knockback`);
        nx > 0 && wx.push(`+${nx} reach`);
        lx > 0 && wx.push(`${Yx(lx)} less damage taken while held`);
        const Bx = [];
        for (const hx of Object.keys(ex)) Bx.push(`${Xx[hx].name}: ${Xx[hx].describe(ex[hx])}`);
        null !== px && Bx.push(`${Ix[px].name}: ${Ix[px].description}`);
        return wx.push(...Bx), {
          id: fx(xx),
          parts: xx,
          baseSword: Gx[Px].baseSword,
          displayName: Rx,
          lore: Ux,
          properties: wx,
          effects: Bx,
          named: Ex,
          damageMultiplier: Qx,
          cooldownMultiplier: mx,
          knockbackMultiplier: sx,
          reachBonus: nx,
          damageReduction: lx,
          traits: ex,
          ability: px,
          coalCost: qx,
          enchantmentTier: Vx,
          powerMultiplier: Wx(Qx / mx)
        }
      }(rx, null !== (Hx = Ox[Kx]) && void 0 !== Hx ? Hx : {});
      return Ox === jx && ax.set(Kx, Nx), Nx
    }

    function zx(xx, Hx) {
      return "Blade" === Hx ? xx.blade : "Guard" === Hx ? xx.guard : xx.handle
    }

    function Wx(xx) {
      return Math.round(100 * xx) / 100
    }

    function Yx(xx) {
      return `${Math.round(100*xx)}%`
    }

    function Fx(xx) {
      return `${xx>=0?"+":""}${Yx(xx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);