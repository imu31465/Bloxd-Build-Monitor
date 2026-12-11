export const id = 101;
export const ids = [101];
export const modules = {
  41281: (xx, Ex, Hx) => {
    if (Hx.d(Ex, {
        c: () => fx,
        f: () => rx,
        j: () => Bx,
        l: () => vx,
        p: () => ax,
        r: () => Sx
      }), 52 == Hx.j) var Kx = Hx(41290);
    const rx = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      vx = ["Blade", "Guard", "Handle"],
      Bx = {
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
      ox = 4,
      fx = "Coal",
      cx = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Tx = 1.15,
      px = 1.35,
      hx = .06,
      Px = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: xx => `${Ax(.06*xx)} less damage taken`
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
          describe: xx => `${Ax(.12*xx)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: xx => `+${Ax(.2*xx)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: xx => `${Ax(.15*xx)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: xx => `Heal ${Ax(.06*xx)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: xx => `${Ax(.1*xx)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Zx = {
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
      jx = 52 == Hx.j ? Kx.b : null,
      Yx = "skyblock:forged:";

    function Sx(xx, Ex) {
      return `${xx} ${Ex}`
    }
    rx.flatMap((xx => vx.map((Ex => Sx(xx, Ex)))));

    function dx(xx) {
      let {
        blade: Ex,
        guard: Hx,
        handle: Kx
      } = xx;
      return `${Yx}${Ex.toLowerCase()}-${Hx.toLowerCase()}-${Kx.toLowerCase()}`
    }

    function Gx(xx) {
      if (! function(xx) {
          return "string" === typeof xx && xx.startsWith(Yx)
        }(xx)) return null;
      const Ex = xx.slice(Yx.length).split("-").map((xx => rx.find((Ex => Ex.toLowerCase() === xx))));
      return 3 !== Ex.length || Ex.includes(void 0) ? null : {
        blade: Ex[0],
        guard: Ex[1],
        handle: Ex[2]
      }
    }
    const ux = new Map;

    function ax(xx) {
      var Ex;
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx;
      const Kx = "string" === typeof xx ? Gx(xx) : xx;
      if (null === Kx) return null;
      const rx = dx(Kx),
        fx = Hx === jx ? ux.get(rx) : void 0;
      if (void 0 !== fx) return fx;
      const Yx = function(xx, Ex) {
        var Hx, Kx, rx, fx, jx, Yx, Sx, Gx, ux;
        const {
          blade: ax,
          guard: Qx,
          handle: nx
        } = xx, wx = Bx, Dx = ax === Qx && Qx === nx, Fx = tx((1 + wx[ax].bladeDamage) * (Dx ? 1 + hx : 1)), Xx = null !== (Hx = Ex.damageMultiplier) && void 0 !== Hx ? Hx : Fx, qx = null !== (Kx = Ex.cooldownMultiplier) && void 0 !== Kx ? Kx : wx[nx].handleCooldown, gx = null !== (rx = Ex.knockbackMultiplier) && void 0 !== rx ? rx : tx(1 + wx[nx].handleKnockback), Vx = null !== (fx = Ex.reachBonus) && void 0 !== fx ? fx : wx[nx].handleReach, Ix = null !== (jx = Ex.damageReduction) && void 0 !== jx ? jx : wx[Qx].guardReduction, lx = null !== (Yx = Ex.traits) && void 0 !== Yx ? Yx : function(xx) {
          const Ex = {},
            Hx = {};
          for (const ox of vx) {
            var Kx, rx;
            const vx = Bx[Rx(xx, ox)].trait;
            null !== vx && (Ex[vx] = (null !== (Kx = Ex[vx]) && void 0 !== Kx ? Kx : 0) + cx[ox], Hx[vx] = (null !== (rx = Hx[vx]) && void 0 !== rx ? rx : 0) + 1)
          }
          for (const vx of Object.keys(Ex)) {
            const xx = 3 === Hx[vx] ? px : 2 === Hx[vx] ? Tx : 1;
            Ex[vx] = tx(Ex[vx] * xx)
          }
          return Ex
        }(xx), yx = null !== (Sx = Ex.ability) && void 0 !== Sx ? Sx : null, Ux = void 0 !== Ex.name, kx = null !== (Gx = Ex.name) && void 0 !== Gx ? Gx : Dx ? `Pure ${ax} Sword` : `${wx[Qx].epithet} ${ax} Sword`, Mx = null !== (ux = Ex.lore) && void 0 !== ux ? ux : `Forged by the Forge Mother from a ${ax.toLowerCase()} blade, ${Qx.toLowerCase()} guard and ${nx.toLowerCase()} handle.`, Jx = function(xx) {
          let {
            blade: Ex,
            guard: Hx,
            handle: Kx
          } = xx;
          const rx = Bx;
          return ox * (rx[Ex].value + rx[Hx].value + rx[Kx].value)
        }(xx), ex = wx[ax].value + wx[Qx].value + wx[nx].value, mx = Ux ? "Tier 5" : ex <= 4 ? "Tier 1" : ex <= 8 ? "Tier 2" : ex <= 14 ? "Tier 3" : ex <= 22 ? "Tier 4" : "Tier 5", Lx = [];
        1 !== Xx && Lx.push(`${bx(Xx-1)} damage`);
        1 !== qx && Lx.push(`${Ax(1/qx-1)} faster strikes`);
        1 !== gx && Lx.push(`${bx(gx-1)} knockback`);
        Vx > 0 && Lx.push(`+${Vx} reach`);
        Ix > 0 && Lx.push(`${Ax(Ix)} less damage taken while held`);
        const Ox = [];
        for (const vx of Object.keys(lx)) Ox.push(`${Px[vx].name}: ${Px[vx].describe(lx[vx])}`);
        null !== yx && Ox.push(`${Zx[yx].name}: ${Zx[yx].description}`);
        return Lx.push(...Ox), {
          id: dx(xx),
          parts: xx,
          baseSword: wx[ax].baseSword,
          displayName: kx,
          lore: Mx,
          properties: Lx,
          effects: Ox,
          named: Ux,
          damageMultiplier: Xx,
          cooldownMultiplier: qx,
          knockbackMultiplier: gx,
          reachBonus: Vx,
          damageReduction: Ix,
          traits: lx,
          ability: yx,
          coalCost: Jx,
          enchantmentTier: mx,
          powerMultiplier: tx(Xx / qx)
        }
      }(Kx, null !== (Ex = Hx[rx]) && void 0 !== Ex ? Ex : {});
      return Hx === jx && ux.set(rx, Yx), Yx
    }

    function Rx(xx, Ex) {
      return "Blade" === Ex ? xx.blade : "Guard" === Ex ? xx.guard : xx.handle
    }

    function tx(xx) {
      return Math.round(100 * xx) / 100
    }

    function Ax(xx) {
      return `${Math.round(100*xx)}%`
    }

    function bx(xx) {
      return `${xx>=0?"+":""}${Ax(xx)}`
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);