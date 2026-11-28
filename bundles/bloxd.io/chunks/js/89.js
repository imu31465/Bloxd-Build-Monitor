export const id = 89;
export const ids = [89];
export const modules = {
  38507: (tt, jt, bt) => {
    if (bt.d(jt, {
        b: () => Qt,
        f: () => qt,
        i: () => Wt,
        k: () => Kt,
        n: () => lt,
        o: () => rt
      }), 47 == bt.j) var dt = bt(38511);
    const qt = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Kt = ["Blade", "Guard", "Handle"],
      Wt = {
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
      Dt = 4,
      Qt = "Coal",
      Ct = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Jt = 1.15,
      Vt = 1.35,
      pt = .06,
      It = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: tt => `${Nt(.06*tt)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: tt => `Mobs you slay drop ${Math.round(4*tt)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: tt => `${Nt(.12*tt)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: tt => `+${Nt(.2*tt)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: tt => `${Nt(.15*tt)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: tt => `Heal ${Nt(.06*tt)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: tt => `${Nt(.1*tt)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Tt = {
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
      nt = 47 == bt.j ? dt.d : null,
      ot = "skyblock:forged:";

    function rt(tt, jt) {
      return `${tt} ${jt}`
    }
    qt.flatMap((tt => Kt.map((jt => rt(tt, jt)))));

    function it(tt) {
      let {
        blade: jt,
        guard: bt,
        handle: dt
      } = tt;
      return `${ot}${jt.toLowerCase()}-${bt.toLowerCase()}-${dt.toLowerCase()}`
    }

    function Rt(tt) {
      if (! function(tt) {
          return "string" === typeof tt && tt.startsWith(ot)
        }(tt)) return null;
      const jt = tt.slice(ot.length).split("-").map((tt => qt.find((jt => jt.toLowerCase() === tt))));
      return 3 !== jt.length || jt.includes(void 0) ? null : {
        blade: jt[0],
        guard: jt[1],
        handle: jt[2]
      }
    }
    const zt = new Map;

    function lt(tt) {
      var jt;
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nt;
      const dt = "string" === typeof tt ? Rt(tt) : tt;
      if (null === dt) return null;
      const qt = it(dt),
        Qt = bt === nt ? zt.get(qt) : void 0;
      if (void 0 !== Qt) return Qt;
      const ot = function(tt, jt) {
        var bt, dt, qt, Qt, nt, ot, rt, Rt, zt;
        const {
          blade: lt,
          guard: Ot,
          handle: St
        } = tt, Mt = Wt, Ht = lt === Ot && Ot === St, ct = Yt((1 + Mt[lt].bladeDamage) * (Ht ? 1 + pt : 1)), st = null !== (bt = jt.damageMultiplier) && void 0 !== bt ? bt : ct, mt = null !== (dt = jt.cooldownMultiplier) && void 0 !== dt ? dt : Mt[St].handleCooldown, et = null !== (qt = jt.knockbackMultiplier) && void 0 !== qt ? qt : Yt(1 + Mt[St].handleKnockback), Ut = null !== (Qt = jt.reachBonus) && void 0 !== Qt ? Qt : Mt[St].handleReach, Gt = null !== (nt = jt.damageReduction) && void 0 !== nt ? nt : Mt[Ot].guardReduction, xt = null !== (ot = jt.traits) && void 0 !== ot ? ot : function(tt) {
          const jt = {},
            bt = {};
          for (const Dt of Kt) {
            var dt, qt;
            const Kt = Wt[Bt(tt, Dt)].trait;
            null !== Kt && (jt[Kt] = (null !== (dt = jt[Kt]) && void 0 !== dt ? dt : 0) + Ct[Dt], bt[Kt] = (null !== (qt = bt[Kt]) && void 0 !== qt ? qt : 0) + 1)
          }
          for (const Kt of Object.keys(jt)) {
            const tt = 3 === bt[Kt] ? Vt : 2 === bt[Kt] ? Jt : 1;
            jt[Kt] = Yt(jt[Kt] * tt)
          }
          return jt
        }(tt), ht = null !== (rt = jt.ability) && void 0 !== rt ? rt : null, Zt = void 0 !== jt.name, Pt = null !== (Rt = jt.name) && void 0 !== Rt ? Rt : Ht ? `Pure ${lt} Sword` : `${Mt[Ot].epithet} ${lt} Sword`, ut = null !== (zt = jt.lore) && void 0 !== zt ? zt : `Forged by the Forge Mother from a ${lt.toLowerCase()} blade, ${Ot.toLowerCase()} guard and ${St.toLowerCase()} handle.`, gt = function(tt) {
          let {
            blade: jt,
            guard: bt,
            handle: dt
          } = tt;
          const qt = Wt;
          return Dt * (qt[jt].value + qt[bt].value + qt[dt].value)
        }(tt), Xt = Mt[lt].value + Mt[Ot].value + Mt[St].value, Et = Zt ? "Tier 5" : Xt <= 4 ? "Tier 1" : Xt <= 8 ? "Tier 2" : Xt <= 14 ? "Tier 3" : Xt <= 22 ? "Tier 4" : "Tier 5", Ft = [];
        1 !== st && Ft.push(`${vt(st-1)} damage`);
        1 !== mt && Ft.push(`${Nt(1/mt-1)} faster strikes`);
        1 !== et && Ft.push(`${vt(et-1)} knockback`);
        Ut > 0 && Ft.push(`+${Ut} reach`);
        Gt > 0 && Ft.push(`${Nt(Gt)} less damage taken while held`);
        const yt = [];
        for (const Kt of Object.keys(xt)) yt.push(`${It[Kt].name}: ${It[Kt].describe(xt[Kt])}`);
        null !== ht && yt.push(`${Tt[ht].name}: ${Tt[ht].description}`);
        return Ft.push(...yt), {
          id: it(tt),
          parts: tt,
          baseSword: Mt[lt].baseSword,
          displayName: Pt,
          lore: ut,
          properties: Ft,
          effects: yt,
          named: Zt,
          damageMultiplier: st,
          cooldownMultiplier: mt,
          knockbackMultiplier: et,
          reachBonus: Ut,
          damageReduction: Gt,
          traits: xt,
          ability: ht,
          coalCost: gt,
          enchantmentTier: Et,
          powerMultiplier: Yt(st / mt)
        }
      }(dt, null !== (jt = bt[qt]) && void 0 !== jt ? jt : {});
      return bt === nt && zt.set(qt, ot), ot
    }

    function Bt(tt, jt) {
      return "Blade" === jt ? tt.blade : "Guard" === jt ? tt.guard : tt.handle
    }

    function Yt(tt) {
      return Math.round(100 * tt) / 100
    }

    function Nt(tt) {
      return `${Math.round(100*tt)}%`
    }

    function vt(tt) {
      return `${tt>=0?"+":""}${Nt(tt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);