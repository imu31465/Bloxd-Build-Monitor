export const id = 96;
export const ids = [96];
export const modules = {
  40215: (ss, ds, xs) => {
    if (xs.d(ds, {
        b: () => rs,
        e: () => Bs,
        h: () => Ys,
        k: () => Gs,
        l: () => gs,
        n: () => is
      }), 51 == xs.j) var fs = xs(40224);
    const Bs = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Gs = ["Blade", "Guard", "Handle"],
      Ys = {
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
      Xs = 4,
      rs = "Coal",
      Es = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      qs = 1.15,
      Ns = 1.35,
      Ks = .06,
      ws = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ss => `${Ss(.06*ss)} less damage taken`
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
          describe: ss => `${Ss(.12*ss)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ss => `+${Ss(.2*ss)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ss => `${Ss(.15*ss)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ss => `Heal ${Ss(.06*ss)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ss => `${Ss(.1*ss)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Ls = {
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
      Vs = 51 == xs.j ? fs.e : null,
      Fs = "skyblock:forged:";

    function is(ss, ds) {
      return `${ss} ${ds}`
    }
    Bs.flatMap((ss => Gs.map((ds => is(ss, ds)))));

    function Os(ss) {
      let {
        blade: ds,
        guard: xs,
        handle: fs
      } = ss;
      return `${Fs}${ds.toLowerCase()}-${xs.toLowerCase()}-${fs.toLowerCase()}`
    }

    function ps(ss) {
      if (! function(ss) {
          return "string" === typeof ss && ss.startsWith(Fs)
        }(ss)) return null;
      const ds = ss.slice(Fs.length).split("-").map((ss => Bs.find((ds => ds.toLowerCase() === ss))));
      return 3 !== ds.length || ds.includes(void 0) ? null : {
        blade: ds[0],
        guard: ds[1],
        handle: ds[2]
      }
    }
    const us = new Map;

    function gs(ss) {
      var ds;
      let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vs;
      const fs = "string" === typeof ss ? ps(ss) : ss;
      if (null === fs) return null;
      const Bs = Os(fs),
        rs = xs === Vs ? us.get(Bs) : void 0;
      if (void 0 !== rs) return rs;
      const Fs = function(ss, ds) {
        var xs, fs, Bs, rs, Vs, Fs, is, ps, us;
        const {
          blade: gs,
          guard: Ws,
          handle: cs
        } = ss, Hs = Ys, vs = gs === Ws && Ws === cs, Us = Rs((1 + Hs[gs].bladeDamage) * (vs ? 1 + Ks : 1)), Ts = null !== (xs = ds.damageMultiplier) && void 0 !== xs ? xs : Us, ys = null !== (fs = ds.cooldownMultiplier) && void 0 !== fs ? fs : Hs[cs].handleCooldown, Zs = null !== (Bs = ds.knockbackMultiplier) && void 0 !== Bs ? Bs : Rs(1 + Hs[cs].handleKnockback), Cs = null !== (rs = ds.reachBonus) && void 0 !== rs ? rs : Hs[cs].handleReach, As = null !== (Vs = ds.damageReduction) && void 0 !== Vs ? Vs : Hs[Ws].guardReduction, zs = null !== (Fs = ds.traits) && void 0 !== Fs ? Fs : function(ss) {
          const ds = {},
            xs = {};
          for (const Xs of Gs) {
            var fs, Bs;
            const Gs = Ys[es(ss, Xs)].trait;
            null !== Gs && (ds[Gs] = (null !== (fs = ds[Gs]) && void 0 !== fs ? fs : 0) + Es[Xs], xs[Gs] = (null !== (Bs = xs[Gs]) && void 0 !== Bs ? Bs : 0) + 1)
          }
          for (const Gs of Object.keys(ds)) {
            const ss = 3 === xs[Gs] ? Ns : 2 === xs[Gs] ? qs : 1;
            ds[Gs] = Rs(ds[Gs] * ss)
          }
          return ds
        }(ss), as = null !== (is = ds.ability) && void 0 !== is ? is : null, ls = void 0 !== ds.name, os = null !== (ps = ds.name) && void 0 !== ps ? ps : vs ? `Pure ${gs} Sword` : `${Hs[Ws].epithet} ${gs} Sword`, ms = null !== (us = ds.lore) && void 0 !== us ? us : `Forged by the Forge Mother from a ${gs.toLowerCase()} blade, ${Ws.toLowerCase()} guard and ${cs.toLowerCase()} handle.`, Is = function(ss) {
          let {
            blade: ds,
            guard: xs,
            handle: fs
          } = ss;
          const Bs = Ys;
          return Xs * (Bs[ds].value + Bs[xs].value + Bs[fs].value)
        }(ss), Qs = Hs[gs].value + Hs[Ws].value + Hs[cs].value, ks = ls ? "Tier 5" : Qs <= 4 ? "Tier 1" : Qs <= 8 ? "Tier 2" : Qs <= 14 ? "Tier 3" : Qs <= 22 ? "Tier 4" : "Tier 5", Ps = [];
        1 !== Ts && Ps.push(`${bs(Ts-1)} damage`);
        1 !== ys && Ps.push(`${Ss(1/ys-1)} faster strikes`);
        1 !== Zs && Ps.push(`${bs(Zs-1)} knockback`);
        Cs > 0 && Ps.push(`+${Cs} reach`);
        As > 0 && Ps.push(`${Ss(As)} less damage taken while held`);
        const ns = [];
        for (const Gs of Object.keys(zs)) ns.push(`${ws[Gs].name}: ${ws[Gs].describe(zs[Gs])}`);
        null !== as && ns.push(`${Ls[as].name}: ${Ls[as].description}`);
        return Ps.push(...ns), {
          id: Os(ss),
          parts: ss,
          baseSword: Hs[gs].baseSword,
          displayName: os,
          lore: ms,
          properties: Ps,
          effects: ns,
          named: ls,
          damageMultiplier: Ts,
          cooldownMultiplier: ys,
          knockbackMultiplier: Zs,
          reachBonus: Cs,
          damageReduction: As,
          traits: zs,
          ability: as,
          coalCost: Is,
          enchantmentTier: ks,
          powerMultiplier: Rs(Ts / ys)
        }
      }(fs, null !== (ds = xs[Bs]) && void 0 !== ds ? ds : {});
      return xs === Vs && us.set(Bs, Fs), Fs
    }

    function es(ss, ds) {
      return "Blade" === ds ? ss.blade : "Guard" === ds ? ss.guard : ss.handle
    }

    function Rs(ss) {
      return Math.round(100 * ss) / 100
    }

    function Ss(ss) {
      return `${Math.round(100*ss)}%`
    }

    function bs(ss) {
      return `${ss>=0?"+":""}${Ss(ss)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);