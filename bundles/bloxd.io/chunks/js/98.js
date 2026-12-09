export const id = 98;
export const ids = [98];
export const modules = {
  41181: (tt, pt, ht) => {
    if (ht.d(pt, {
        d: () => Gt,
        g: () => Rt,
        h: () => bt,
        k: () => At,
        n: () => Qt,
        o: () => it
      }), 51 == ht.j) var Lt = ht(41186);
    const Rt = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      At = ["Blade", "Guard", "Handle"],
      bt = {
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
      Ut = 4,
      Gt = "Coal",
      et = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      kt = 1.15,
      mt = 1.35,
      Tt = .06,
      Ot = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: tt => `${Dt(.06*tt)} less damage taken`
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
          describe: tt => `${Dt(.12*tt)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: tt => `+${Dt(.2*tt)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: tt => `${Dt(.15*tt)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: tt => `Heal ${Dt(.06*tt)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: tt => `${Dt(.1*tt)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      rt = {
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
      ft = 51 == ht.j ? Lt.c : null,
      Kt = "skyblock:forged:";

    function it(tt, pt) {
      return `${tt} ${pt}`
    }
    Rt.flatMap((tt => At.map((pt => it(tt, pt)))));

    function qt(tt) {
      let {
        blade: pt,
        guard: ht,
        handle: Lt
      } = tt;
      return `${Kt}${pt.toLowerCase()}-${ht.toLowerCase()}-${Lt.toLowerCase()}`
    }

    function ot(tt) {
      if (! function(tt) {
          return "string" === typeof tt && tt.startsWith(Kt)
        }(tt)) return null;
      const pt = tt.slice(Kt.length).split("-").map((tt => Rt.find((pt => pt.toLowerCase() === tt))));
      return 3 !== pt.length || pt.includes(void 0) ? null : {
        blade: pt[0],
        guard: pt[1],
        handle: pt[2]
      }
    }
    const It = new Map;

    function Qt(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ft;
      const Lt = "string" === typeof tt ? ot(tt) : tt;
      if (null === Lt) return null;
      const Rt = qt(Lt),
        Gt = ht === ft ? It.get(Rt) : void 0;
      if (void 0 !== Gt) return Gt;
      const Kt = function(tt, pt) {
        var ht, Lt, Rt, Gt, ft, Kt, it, ot, It;
        const {
          blade: Qt,
          guard: Ct,
          handle: jt
        } = tt, lt = bt, Xt = Qt === Ct && Ct === jt, st = Bt((1 + lt[Qt].bladeDamage) * (Xt ? 1 + Tt : 1)), dt = null !== (ht = pt.damageMultiplier) && void 0 !== ht ? ht : st, Wt = null !== (Lt = pt.cooldownMultiplier) && void 0 !== Lt ? Lt : lt[jt].handleCooldown, ut = null !== (Rt = pt.knockbackMultiplier) && void 0 !== Rt ? Rt : Bt(1 + lt[jt].handleKnockback), Pt = null !== (Gt = pt.reachBonus) && void 0 !== Gt ? Gt : lt[jt].handleReach, gt = null !== (ft = pt.damageReduction) && void 0 !== ft ? ft : lt[Ct].guardReduction, Ft = null !== (Kt = pt.traits) && void 0 !== Kt ? Kt : function(tt) {
          const pt = {},
            ht = {};
          for (const Ut of At) {
            var Lt, Rt;
            const At = bt[Yt(tt, Ut)].trait;
            null !== At && (pt[At] = (null !== (Lt = pt[At]) && void 0 !== Lt ? Lt : 0) + et[Ut], ht[At] = (null !== (Rt = ht[At]) && void 0 !== Rt ? Rt : 0) + 1)
          }
          for (const At of Object.keys(pt)) {
            const tt = 3 === ht[At] ? mt : 2 === ht[At] ? kt : 1;
            pt[At] = Bt(pt[At] * tt)
          }
          return pt
        }(tt), nt = null !== (it = pt.ability) && void 0 !== it ? it : null, vt = void 0 !== pt.name, Zt = null !== (ot = pt.name) && void 0 !== ot ? ot : Xt ? `Pure ${Qt} Sword` : `${lt[Ct].epithet} ${Qt} Sword`, yt = null !== (It = pt.lore) && void 0 !== It ? It : `Forged by the Forge Mother from a ${Qt.toLowerCase()} blade, ${Ct.toLowerCase()} guard and ${jt.toLowerCase()} handle.`, Nt = function(tt) {
          let {
            blade: pt,
            guard: ht,
            handle: Lt
          } = tt;
          const Rt = bt;
          return Ut * (Rt[pt].value + Rt[ht].value + Rt[Lt].value)
        }(tt), wt = lt[Qt].value + lt[Ct].value + lt[jt].value, xt = vt ? "Tier 5" : wt <= 4 ? "Tier 1" : wt <= 8 ? "Tier 2" : wt <= 14 ? "Tier 3" : wt <= 22 ? "Tier 4" : "Tier 5", Ht = [];
        1 !== dt && Ht.push(`${Mt(dt-1)} damage`);
        1 !== Wt && Ht.push(`${Dt(1/Wt-1)} faster strikes`);
        1 !== ut && Ht.push(`${Mt(ut-1)} knockback`);
        Pt > 0 && Ht.push(`+${Pt} reach`);
        gt > 0 && Ht.push(`${Dt(gt)} less damage taken while held`);
        const Vt = [];
        for (const At of Object.keys(Ft)) Vt.push(`${Ot[At].name}: ${Ot[At].describe(Ft[At])}`);
        null !== nt && Vt.push(`${rt[nt].name}: ${rt[nt].description}`);
        return Ht.push(...Vt), {
          id: qt(tt),
          parts: tt,
          baseSword: lt[Qt].baseSword,
          displayName: Zt,
          lore: yt,
          properties: Ht,
          effects: Vt,
          named: vt,
          damageMultiplier: dt,
          cooldownMultiplier: Wt,
          knockbackMultiplier: ut,
          reachBonus: Pt,
          damageReduction: gt,
          traits: Ft,
          ability: nt,
          coalCost: Nt,
          enchantmentTier: xt,
          powerMultiplier: Bt(dt / Wt)
        }
      }(Lt, null !== (pt = ht[Rt]) && void 0 !== pt ? pt : {});
      return ht === ft && It.set(Rt, Kt), Kt
    }

    function Yt(tt, pt) {
      return "Blade" === pt ? tt.blade : "Guard" === pt ? tt.guard : tt.handle
    }

    function Bt(tt) {
      return Math.round(100 * tt) / 100
    }

    function Dt(tt) {
      return `${Math.round(100*tt)}%`
    }

    function Mt(tt) {
      return `${tt>=0?"+":""}${Dt(tt)}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);