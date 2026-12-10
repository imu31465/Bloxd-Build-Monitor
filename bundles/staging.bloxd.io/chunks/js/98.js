export const id = 98;
export const ids = [98];
export const modules = {
  41049: (ss, ws, Gs) => {
    if (Gs.d(ws, {
        d: () => bs,
        g: () => ns,
        i: () => Es,
        m: () => cs,
        n: () => gs,
        p: () => Ms
      }), 51 == Gs.j) var us = Gs(41055);
    const ns = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      cs = ["Blade", "Guard", "Handle"],
      Es = {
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
      Ks = 4,
      bs = "Coal",
      os = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Zs = 1.15,
      Us = 1.35,
      Ps = .06,
      xs = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ss => `${ys(.06*ss)} less damage taken`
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
          describe: ss => `${ys(.12*ss)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ss => `+${ys(.2*ss)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ss => `${ys(.15*ss)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ss => `Heal ${ys(.06*ss)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ss => `${ys(.1*ss)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      qs = {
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
      ks = 51 == Gs.j ? us.e : null,
      Qs = "skyblock:forged:";

    function Ms(ss, ws) {
      return `${ss} ${ws}`
    }
    ns.flatMap((ss => cs.map((ws => Ms(ss, ws)))));

    function ls(ss) {
      let {
        blade: ws,
        guard: Gs,
        handle: us
      } = ss;
      return `${Qs}${ws.toLowerCase()}-${Gs.toLowerCase()}-${us.toLowerCase()}`
    }

    function Cs(ss) {
      if (! function(ss) {
          return "string" === typeof ss && ss.startsWith(Qs)
        }(ss)) return null;
      const ws = ss.slice(Qs.length).split("-").map((ss => ns.find((ws => ws.toLowerCase() === ss))));
      return 3 !== ws.length || ws.includes(void 0) ? null : {
        blade: ws[0],
        guard: ws[1],
        handle: ws[2]
      }
    }
    const ms = new Map;

    function gs(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks;
      const us = "string" === typeof ss ? Cs(ss) : ss;
      if (null === us) return null;
      const ns = ls(us),
        bs = Gs === ks ? ms.get(ns) : void 0;
      if (void 0 !== bs) return bs;
      const Qs = function(ss, ws) {
        var Gs, us, ns, bs, ks, Qs, Ms, Cs, ms;
        const {
          blade: gs,
          guard: zs,
          handle: Os
        } = ss, Is = Es, es = gs === zs && zs === Os, Bs = Ds((1 + Is[gs].bladeDamage) * (es ? 1 + Ps : 1)), Hs = null !== (Gs = ws.damageMultiplier) && void 0 !== Gs ? Gs : Bs, Ts = null !== (us = ws.cooldownMultiplier) && void 0 !== us ? us : Is[Os].handleCooldown, hs = null !== (ns = ws.knockbackMultiplier) && void 0 !== ns ? ns : Ds(1 + Is[Os].handleKnockback), Ss = null !== (bs = ws.reachBonus) && void 0 !== bs ? bs : Is[Os].handleReach, ts = null !== (ks = ws.damageReduction) && void 0 !== ks ? ks : Is[zs].guardReduction, Rs = null !== (Qs = ws.traits) && void 0 !== Qs ? Qs : function(ss) {
          const ws = {},
            Gs = {};
          for (const Ks of cs) {
            var us, ns;
            const cs = Es[rs(ss, Ks)].trait;
            null !== cs && (ws[cs] = (null !== (us = ws[cs]) && void 0 !== us ? us : 0) + os[Ks], Gs[cs] = (null !== (ns = Gs[cs]) && void 0 !== ns ? ns : 0) + 1)
          }
          for (const cs of Object.keys(ws)) {
            const ss = 3 === Gs[cs] ? Us : 2 === Gs[cs] ? Zs : 1;
            ws[cs] = Ds(ws[cs] * ss)
          }
          return ws
        }(ss), Ws = null !== (Ms = ws.ability) && void 0 !== Ms ? Ms : null, Vs = void 0 !== ws.name, Ls = null !== (Cs = ws.name) && void 0 !== Cs ? Cs : es ? `Pure ${gs} Sword` : `${Is[zs].epithet} ${gs} Sword`, ps = null !== (ms = ws.lore) && void 0 !== ms ? ms : `Forged by the Forge Mother from a ${gs.toLowerCase()} blade, ${zs.toLowerCase()} guard and ${Os.toLowerCase()} handle.`, vs = function(ss) {
          let {
            blade: ws,
            guard: Gs,
            handle: us
          } = ss;
          const ns = Es;
          return Ks * (ns[ws].value + ns[Gs].value + ns[us].value)
        }(ss), Ys = Is[gs].value + Is[zs].value + Is[Os].value, as = Vs ? "Tier 5" : Ys <= 4 ? "Tier 1" : Ys <= 8 ? "Tier 2" : Ys <= 14 ? "Tier 3" : Ys <= 22 ? "Tier 4" : "Tier 5", fs = [];
        1 !== Hs && fs.push(`${Fs(Hs-1)} damage`);
        1 !== Ts && fs.push(`${ys(1/Ts-1)} faster strikes`);
        1 !== hs && fs.push(`${Fs(hs-1)} knockback`);
        Ss > 0 && fs.push(`+${Ss} reach`);
        ts > 0 && fs.push(`${ys(ts)} less damage taken while held`);
        const Ns = [];
        for (const cs of Object.keys(Rs)) Ns.push(`${xs[cs].name}: ${xs[cs].describe(Rs[cs])}`);
        null !== Ws && Ns.push(`${qs[Ws].name}: ${qs[Ws].description}`);
        return fs.push(...Ns), {
          id: ls(ss),
          parts: ss,
          baseSword: Is[gs].baseSword,
          displayName: Ls,
          lore: ps,
          properties: fs,
          effects: Ns,
          named: Vs,
          damageMultiplier: Hs,
          cooldownMultiplier: Ts,
          knockbackMultiplier: hs,
          reachBonus: Ss,
          damageReduction: ts,
          traits: Rs,
          ability: Ws,
          coalCost: vs,
          enchantmentTier: as,
          powerMultiplier: Ds(Hs / Ts)
        }
      }(us, null !== (ws = Gs[ns]) && void 0 !== ws ? ws : {});
      return Gs === ks && ms.set(ns, Qs), Qs
    }

    function rs(ss, ws) {
      return "Blade" === ws ? ss.blade : "Guard" === ws ? ss.guard : ss.handle
    }

    function Ds(ss) {
      return Math.round(100 * ss) / 100
    }

    function ys(ss) {
      return `${Math.round(100*ss)}%`
    }

    function Fs(ss) {
      return `${ss>=0?"+":""}${ys(ss)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);