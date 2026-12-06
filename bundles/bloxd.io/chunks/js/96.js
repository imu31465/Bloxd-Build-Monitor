export const id = 96;
export const ids = [96];
export const modules = {
  40135: (ss, Cs, ts) => {
    if (ts.d(Cs, {
        e: () => zs,
        h: () => os,
        l: () => Ps,
        o: () => Es,
        p: () => Ss,
        s: () => Ms
      }), 51 == ts.j) var ks = ts(40139);
    const os = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Es = ["Blade", "Guard", "Handle"],
      Ps = {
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
      Os = 4,
      zs = "Coal",
      hs = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      ps = 1.15,
      xs = 1.35,
      Ds = .06,
      qs = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ss => `${vs(.06*ss)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: ss => `Mobs you slay drop ${Math.round(4*ss)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: ss => `${vs(.12*ss)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ss => `+${vs(.2*ss)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ss => `${vs(.15*ss)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ss => `Heal ${vs(.06*ss)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ss => `${vs(.1*ss)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      fs = {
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
      Hs = 51 == ts.j ? ks.e : null,
      Ts = "skyblock:forged:";

    function Ms(ss, Cs) {
      return `${ss} ${Cs}`
    }
    os.flatMap((ss => Es.map((Cs => Ms(ss, Cs)))));

    function ws(ss) {
      let {
        blade: Cs,
        guard: ts,
        handle: ks
      } = ss;
      return `${Ts}${Cs.toLowerCase()}-${ts.toLowerCase()}-${ks.toLowerCase()}`
    }

    function Xs(ss) {
      if (! function(ss) {
          return "string" === typeof ss && ss.startsWith(Ts)
        }(ss)) return null;
      const Cs = ss.slice(Ts.length).split("-").map((ss => os.find((Cs => Cs.toLowerCase() === ss))));
      return 3 !== Cs.length || Cs.includes(void 0) ? null : {
        blade: Cs[0],
        guard: Cs[1],
        handle: Cs[2]
      }
    }
    const As = new Map;

    function Ss(ss) {
      var Cs;
      let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hs;
      const ks = "string" === typeof ss ? Xs(ss) : ss;
      if (null === ks) return null;
      const os = ws(ks),
        zs = ts === Hs ? As.get(os) : void 0;
      if (void 0 !== zs) return zs;
      const Ts = function(ss, Cs) {
        var ts, ks, os, zs, Hs, Ts, Ms, Xs, As;
        const {
          blade: Ss,
          guard: Vs,
          handle: Gs
        } = ss, as = Ps, Fs = Ss === Vs && Vs === Gs, Bs = ns((1 + as[Ss].bladeDamage) * (Fs ? 1 + Ds : 1)), bs = null !== (ts = Cs.damageMultiplier) && void 0 !== ts ? ts : Bs, cs = null !== (ks = Cs.cooldownMultiplier) && void 0 !== ks ? ks : as[Gs].handleCooldown, Ks = null !== (os = Cs.knockbackMultiplier) && void 0 !== os ? os : ns(1 + as[Gs].handleKnockback), Rs = null !== (zs = Cs.reachBonus) && void 0 !== zs ? zs : as[Gs].handleReach, Ls = null !== (Hs = Cs.damageReduction) && void 0 !== Hs ? Hs : as[Vs].guardReduction, gs = null !== (Ts = Cs.traits) && void 0 !== Ts ? Ts : function(ss) {
          const Cs = {},
            ts = {};
          for (const Os of Es) {
            var ks, os;
            const Es = Ps[us(ss, Os)].trait;
            null !== Es && (Cs[Es] = (null !== (ks = Cs[Es]) && void 0 !== ks ? ks : 0) + hs[Os], ts[Es] = (null !== (os = ts[Es]) && void 0 !== os ? os : 0) + 1)
          }
          for (const Es of Object.keys(Cs)) {
            const ss = 3 === ts[Es] ? xs : 2 === ts[Es] ? ps : 1;
            Cs[Es] = ns(Cs[Es] * ss)
          }
          return Cs
        }(ss), Us = null !== (Ms = Cs.ability) && void 0 !== Ms ? Ms : null, ys = void 0 !== Cs.name, Ws = null !== (Xs = Cs.name) && void 0 !== Xs ? Xs : Fs ? `Pure ${Ss} Sword` : `${as[Vs].epithet} ${Ss} Sword`, is = null !== (As = Cs.lore) && void 0 !== As ? As : `Forged by the Forge Mother from a ${Ss.toLowerCase()} blade, ${Vs.toLowerCase()} guard and ${Gs.toLowerCase()} handle.`, rs = function(ss) {
          let {
            blade: Cs,
            guard: ts,
            handle: ks
          } = ss;
          const os = Ps;
          return Os * (os[Cs].value + os[ts].value + os[ks].value)
        }(ss), Zs = as[Ss].value + as[Vs].value + as[Gs].value, Qs = ys ? "Tier 5" : Zs <= 4 ? "Tier 1" : Zs <= 8 ? "Tier 2" : Zs <= 14 ? "Tier 3" : Zs <= 22 ? "Tier 4" : "Tier 5", Is = [];
        1 !== bs && Is.push(`${ls(bs-1)} damage`);
        1 !== cs && Is.push(`${vs(1/cs-1)} faster strikes`);
        1 !== Ks && Is.push(`${ls(Ks-1)} knockback`);
        Rs > 0 && Is.push(`+${Rs} reach`);
        Ls > 0 && Is.push(`${vs(Ls)} less damage taken while held`);
        const Ys = [];
        for (const Es of Object.keys(gs)) Ys.push(`${qs[Es].name}: ${qs[Es].describe(gs[Es])}`);
        null !== Us && Ys.push(`${fs[Us].name}: ${fs[Us].description}`);
        return Is.push(...Ys), {
          id: ws(ss),
          parts: ss,
          baseSword: as[Ss].baseSword,
          displayName: Ws,
          lore: is,
          properties: Is,
          effects: Ys,
          named: ys,
          damageMultiplier: bs,
          cooldownMultiplier: cs,
          knockbackMultiplier: Ks,
          reachBonus: Rs,
          damageReduction: Ls,
          traits: gs,
          ability: Us,
          coalCost: rs,
          enchantmentTier: Qs,
          powerMultiplier: ns(bs / cs)
        }
      }(ks, null !== (Cs = ts[os]) && void 0 !== Cs ? Cs : {});
      return ts === Hs && As.set(os, Ts), Ts
    }

    function us(ss, Cs) {
      return "Blade" === Cs ? ss.blade : "Guard" === Cs ? ss.guard : ss.handle
    }

    function ns(ss) {
      return Math.round(100 * ss) / 100
    }

    function vs(ss) {
      return `${Math.round(100*ss)}%`
    }

    function ls(ss) {
      return `${ss>=0?"+":""}${vs(ss)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);