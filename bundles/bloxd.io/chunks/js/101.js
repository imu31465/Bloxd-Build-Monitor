export const id = 101;
export const ids = [101];
export const modules = {
  42082: (pp, op, gp) => {
    if (gp.d(op, {
        e: () => ap,
        i: () => Tp,
        j: () => Op,
        m: () => zp,
        o: () => vp,
        r: () => Up
      }), 52 == gp.j) var Zp = gp(42087);
    const Tp = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      zp = ["Blade", "Guard", "Handle"],
      Op = {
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
      Dp = 4,
      ap = "Coal",
      Bp = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Ip = 1.15,
      lp = 1.35,
      bp = .06,
      jp = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: pp => `${Fp(.06*pp)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: pp => `Mobs you slay drop ${Math.round(4*pp)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: pp => `${Fp(.12*pp)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: pp => `+${Fp(.2*pp)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: pp => `${Fp(.15*pp)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: pp => `Heal ${Fp(.06*pp)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: pp => `${Fp(.1*pp)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      qp = {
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
      Cp = 52 == gp.j ? Zp.e : null,
      ip = "skyblock:forged:";

    function Up(pp, op) {
      return `${pp} ${op}`
    }
    Tp.flatMap((pp => zp.map((op => Up(pp, op)))));

    function rp(pp) {
      let {
        blade: op,
        guard: gp,
        handle: Zp
      } = pp;
      return `${ip}${op.toLowerCase()}-${gp.toLowerCase()}-${Zp.toLowerCase()}`
    }

    function dp(pp) {
      if (! function(pp) {
          return "string" === typeof pp && pp.startsWith(ip)
        }(pp)) return null;
      const op = pp.slice(ip.length).split("-").map((pp => Tp.find((op => op.toLowerCase() === pp))));
      return 3 !== op.length || op.includes(void 0) ? null : {
        blade: op[0],
        guard: op[1],
        handle: op[2]
      }
    }
    const Vp = new Map;

    function vp(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cp;
      const Zp = "string" === typeof pp ? dp(pp) : pp;
      if (null === Zp) return null;
      const Tp = rp(Zp),
        ap = gp === Cp ? Vp.get(Tp) : void 0;
      if (void 0 !== ap) return ap;
      const ip = function(pp, op) {
        var gp, Zp, Tp, ap, Cp, ip, Up, dp, Vp;
        const {
          blade: vp,
          guard: yp,
          handle: sp
        } = pp, Jp = Op, Lp = vp === yp && yp === sp, kp = Rp((1 + Jp[vp].bladeDamage) * (Lp ? 1 + bp : 1)), Mp = null !== (gp = op.damageMultiplier) && void 0 !== gp ? gp : kp, np = null !== (Zp = op.cooldownMultiplier) && void 0 !== Zp ? Zp : Jp[sp].handleCooldown, Xp = null !== (Tp = op.knockbackMultiplier) && void 0 !== Tp ? Tp : Rp(1 + Jp[sp].handleKnockback), mp = null !== (ap = op.reachBonus) && void 0 !== ap ? ap : Jp[sp].handleReach, Wp = null !== (Cp = op.damageReduction) && void 0 !== Cp ? Cp : Jp[yp].guardReduction, cp = null !== (ip = op.traits) && void 0 !== ip ? ip : function(pp) {
          const op = {},
            gp = {};
          for (const Dp of zp) {
            var Zp, Tp;
            const zp = Op[Sp(pp, Dp)].trait;
            null !== zp && (op[zp] = (null !== (Zp = op[zp]) && void 0 !== Zp ? Zp : 0) + Bp[Dp], gp[zp] = (null !== (Tp = gp[zp]) && void 0 !== Tp ? Tp : 0) + 1)
          }
          for (const zp of Object.keys(op)) {
            const pp = 3 === gp[zp] ? lp : 2 === gp[zp] ? Ip : 1;
            op[zp] = Rp(op[zp] * pp)
          }
          return op
        }(pp), Gp = null !== (Up = op.ability) && void 0 !== Up ? Up : null, wp = void 0 !== op.name, Pp = null !== (dp = op.name) && void 0 !== dp ? dp : Lp ? `Pure ${vp} Sword` : `${Jp[yp].epithet} ${vp} Sword`, Hp = null !== (Vp = op.lore) && void 0 !== Vp ? Vp : `Forged by the Forge Mother from a ${vp.toLowerCase()} blade, ${yp.toLowerCase()} guard and ${sp.toLowerCase()} handle.`, Yp = function(pp) {
          let {
            blade: op,
            guard: gp,
            handle: Zp
          } = pp;
          const Tp = Op;
          return Dp * (Tp[op].value + Tp[gp].value + Tp[Zp].value)
        }(pp), xp = Jp[vp].value + Jp[yp].value + Jp[sp].value, Qp = wp ? "Tier 5" : xp <= 4 ? "Tier 1" : xp <= 8 ? "Tier 2" : xp <= 14 ? "Tier 3" : xp <= 22 ? "Tier 4" : "Tier 5", Ep = [];
        1 !== Mp && Ep.push(`${Ap(Mp-1)} damage`);
        1 !== np && Ep.push(`${Fp(1/np-1)} faster strikes`);
        1 !== Xp && Ep.push(`${Ap(Xp-1)} knockback`);
        mp > 0 && Ep.push(`+${mp} reach`);
        Wp > 0 && Ep.push(`${Fp(Wp)} less damage taken while held`);
        const hp = [];
        for (const zp of Object.keys(cp)) hp.push(`${jp[zp].name}: ${jp[zp].describe(cp[zp])}`);
        null !== Gp && hp.push(`${qp[Gp].name}: ${qp[Gp].description}`);
        return Ep.push(...hp), {
          id: rp(pp),
          parts: pp,
          baseSword: Jp[vp].baseSword,
          displayName: Pp,
          lore: Hp,
          properties: Ep,
          effects: hp,
          named: wp,
          damageMultiplier: Mp,
          cooldownMultiplier: np,
          knockbackMultiplier: Xp,
          reachBonus: mp,
          damageReduction: Wp,
          traits: cp,
          ability: Gp,
          coalCost: Yp,
          enchantmentTier: Qp,
          powerMultiplier: Rp(Mp / np)
        }
      }(Zp, null !== (op = gp[Tp]) && void 0 !== op ? op : {});
      return gp === Cp && Vp.set(Tp, ip), ip
    }

    function Sp(pp, op) {
      return "Blade" === op ? pp.blade : "Guard" === op ? pp.guard : pp.handle
    }

    function Rp(pp) {
      return Math.round(100 * pp) / 100
    }

    function Fp(pp) {
      return `${Math.round(100*pp)}%`
    }

    function Ap(pp) {
      return `${pp>=0?"+":""}${Fp(pp)}`
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);