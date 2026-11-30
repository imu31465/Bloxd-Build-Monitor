export const id = 90;
export const ids = [90];
export const modules = {
  39022: (ss, Qs, fs) => {
    if (fs.d(Qs, {
        b: () => Fs,
        f: () => ws,
        g: () => Ks,
        h: () => Ds,
        i: () => cs,
        l: () => ys
      }), 48 == fs.j) var Ts = fs(39026);
    const ws = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Ds = ["Blade", "Guard", "Handle"],
      Ks = {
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
      ls = 4,
      Fs = "Coal",
      vs = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Us = 1.15,
      Hs = 1.35,
      as = .06,
      Bs = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ss => `${ks(.06*ss)} less damage taken`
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
          describe: ss => `${ks(.12*ss)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ss => `+${ks(.2*ss)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ss => `${ks(.15*ss)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ss => `Heal ${ks(.06*ss)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ss => `${ks(.1*ss)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Os = {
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
      As = 48 == fs.j ? Ts.c : null,
      Ms = "skyblock:forged:";

    function ys(ss, Qs) {
      return `${ss} ${Qs}`
    }
    ws.flatMap((ss => Ds.map((Qs => ys(ss, Qs)))));

    function es(ss) {
      let {
        blade: Qs,
        guard: fs,
        handle: Ts
      } = ss;
      return `${Ms}${Qs.toLowerCase()}-${fs.toLowerCase()}-${Ts.toLowerCase()}`
    }

    function ns(ss) {
      if (! function(ss) {
          return "string" === typeof ss && ss.startsWith(Ms)
        }(ss)) return null;
      const Qs = ss.slice(Ms.length).split("-").map((ss => ws.find((Qs => Qs.toLowerCase() === ss))));
      return 3 !== Qs.length || Qs.includes(void 0) ? null : {
        blade: Qs[0],
        guard: Qs[1],
        handle: Qs[2]
      }
    }
    const Ns = new Map;

    function cs(ss) {
      var Qs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : As;
      const Ts = "string" === typeof ss ? ns(ss) : ss;
      if (null === Ts) return null;
      const ws = es(Ts),
        Fs = fs === As ? Ns.get(ws) : void 0;
      if (void 0 !== Fs) return Fs;
      const Ms = function(ss, Qs) {
        var fs, Ts, ws, Fs, As, Ms, ys, ns, Ns;
        const {
          blade: cs,
          guard: Zs,
          handle: Ls
        } = ss, ds = Ks, ts = cs === Zs && Zs === Ls, rs = Cs((1 + ds[cs].bladeDamage) * (ts ? 1 + as : 1)), us = null !== (fs = Qs.damageMultiplier) && void 0 !== fs ? fs : rs, Is = null !== (Ts = Qs.cooldownMultiplier) && void 0 !== Ts ? Ts : ds[Ls].handleCooldown, ps = null !== (ws = Qs.knockbackMultiplier) && void 0 !== ws ? ws : Cs(1 + ds[Ls].handleKnockback), xs = null !== (Fs = Qs.reachBonus) && void 0 !== Fs ? Fs : ds[Ls].handleReach, qs = null !== (As = Qs.damageReduction) && void 0 !== As ? As : ds[Zs].guardReduction, ms = null !== (Ms = Qs.traits) && void 0 !== Ms ? Ms : function(ss) {
          const Qs = {},
            fs = {};
          for (const ls of Ds) {
            var Ts, ws;
            const Ds = Ks[Gs(ss, ls)].trait;
            null !== Ds && (Qs[Ds] = (null !== (Ts = Qs[Ds]) && void 0 !== Ts ? Ts : 0) + vs[ls], fs[Ds] = (null !== (ws = fs[Ds]) && void 0 !== ws ? ws : 0) + 1)
          }
          for (const Ds of Object.keys(Qs)) {
            const ss = 3 === fs[Ds] ? Hs : 2 === fs[Ds] ? Us : 1;
            Qs[Ds] = Cs(Qs[Ds] * ss)
          }
          return Qs
        }(ss), is = null !== (ys = Qs.ability) && void 0 !== ys ? ys : null, Vs = void 0 !== Qs.name, Es = null !== (ns = Qs.name) && void 0 !== ns ? ns : ts ? `Pure ${cs} Sword` : `${ds[Zs].epithet} ${cs} Sword`, zs = null !== (Ns = Qs.lore) && void 0 !== Ns ? Ns : `Forged by the Forge Mother from a ${cs.toLowerCase()} blade, ${Zs.toLowerCase()} guard and ${Ls.toLowerCase()} handle.`, Ys = function(ss) {
          let {
            blade: Qs,
            guard: fs,
            handle: Ts
          } = ss;
          const ws = Ks;
          return ls * (ws[Qs].value + ws[fs].value + ws[Ts].value)
        }(ss), gs = ds[cs].value + ds[Zs].value + ds[Ls].value, bs = Vs ? "Tier 5" : gs <= 4 ? "Tier 1" : gs <= 8 ? "Tier 2" : gs <= 14 ? "Tier 3" : gs <= 22 ? "Tier 4" : "Tier 5", Ws = [];
        1 !== us && Ws.push(`${hs(us-1)} damage`);
        1 !== Is && Ws.push(`${ks(1/Is-1)} faster strikes`);
        1 !== ps && Ws.push(`${hs(ps-1)} knockback`);
        xs > 0 && Ws.push(`+${xs} reach`);
        qs > 0 && Ws.push(`${ks(qs)} less damage taken while held`);
        const Xs = [];
        for (const Ds of Object.keys(ms)) Xs.push(`${Bs[Ds].name}: ${Bs[Ds].describe(ms[Ds])}`);
        null !== is && Xs.push(`${Os[is].name}: ${Os[is].description}`);
        return Ws.push(...Xs), {
          id: es(ss),
          parts: ss,
          baseSword: ds[cs].baseSword,
          displayName: Es,
          lore: zs,
          properties: Ws,
          effects: Xs,
          named: Vs,
          damageMultiplier: us,
          cooldownMultiplier: Is,
          knockbackMultiplier: ps,
          reachBonus: xs,
          damageReduction: qs,
          traits: ms,
          ability: is,
          coalCost: Ys,
          enchantmentTier: bs,
          powerMultiplier: Cs(us / Is)
        }
      }(Ts, null !== (Qs = fs[ws]) && void 0 !== Qs ? Qs : {});
      return fs === As && Ns.set(ws, Ms), Ms
    }

    function Gs(ss, Qs) {
      return "Blade" === Qs ? ss.blade : "Guard" === Qs ? ss.guard : ss.handle
    }

    function Cs(ss) {
      return Math.round(100 * ss) / 100
    }

    function ks(ss) {
      return `${Math.round(100*ss)}%`
    }

    function hs(ss) {
      return `${ss>=0?"+":""}${ks(ss)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);