export const id = 96;
export const ids = [96];
export const modules = {
  40026: (ss, Ms, qs) => {
    if (qs.d(Ms, {
        d: () => vs,
        g: () => as,
        j: () => bs,
        m: () => Ys,
        q: () => Us,
        t: () => Ds
      }), 51 == qs.j) var Ps = qs(40030);
    const as = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Ys = ["Blade", "Guard", "Handle"],
      bs = {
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
      gs = 4,
      vs = "Coal",
      Fs = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      zs = 1.15,
      Xs = 1.35,
      ds = .06,
      os = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ss => `${Es(.06*ss)} less damage taken`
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
          describe: ss => `${Es(.12*ss)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ss => `+${Es(.2*ss)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ss => `${Es(.15*ss)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ss => `Heal ${Es(.06*ss)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ss => `${Es(.1*ss)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Bs = {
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
      Os = 51 == qs.j ? Ps.b : null,
      is = "skyblock:forged:";

    function Ds(ss, Ms) {
      return `${ss} ${Ms}`
    }
    as.flatMap((ss => Ys.map((Ms => Ds(ss, Ms)))));

    function ts(ss) {
      let {
        blade: Ms,
        guard: qs,
        handle: Ps
      } = ss;
      return `${is}${Ms.toLowerCase()}-${qs.toLowerCase()}-${Ps.toLowerCase()}`
    }

    function Gs(ss) {
      if (! function(ss) {
          return "string" === typeof ss && ss.startsWith(is)
        }(ss)) return null;
      const Ms = ss.slice(is.length).split("-").map((ss => as.find((Ms => Ms.toLowerCase() === ss))));
      return 3 !== Ms.length || Ms.includes(void 0) ? null : {
        blade: Ms[0],
        guard: Ms[1],
        handle: Ms[2]
      }
    }
    const Zs = new Map;

    function Us(ss) {
      var Ms;
      let qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os;
      const Ps = "string" === typeof ss ? Gs(ss) : ss;
      if (null === Ps) return null;
      const as = ts(Ps),
        vs = qs === Os ? Zs.get(as) : void 0;
      if (void 0 !== vs) return vs;
      const is = function(ss, Ms) {
        var qs, Ps, as, vs, Os, is, Ds, Gs, Zs;
        const {
          blade: Us,
          guard: Ss,
          handle: ps
        } = ss, Hs = bs, Ks = Us === Ss && Ss === ps, ns = Ws((1 + Hs[Us].bladeDamage) * (Ks ? 1 + ds : 1)), Is = null !== (qs = Ms.damageMultiplier) && void 0 !== qs ? qs : ns, ks = null !== (Ps = Ms.cooldownMultiplier) && void 0 !== Ps ? Ps : Hs[ps].handleCooldown, xs = null !== (as = Ms.knockbackMultiplier) && void 0 !== as ? as : Ws(1 + Hs[ps].handleKnockback), Ls = null !== (vs = Ms.reachBonus) && void 0 !== vs ? vs : Hs[ps].handleReach, Ts = null !== (Os = Ms.damageReduction) && void 0 !== Os ? Os : Hs[Ss].guardReduction, ls = null !== (is = Ms.traits) && void 0 !== is ? is : function(ss) {
          const Ms = {},
            qs = {};
          for (const gs of Ys) {
            var Ps, as;
            const Ys = bs[Qs(ss, gs)].trait;
            null !== Ys && (Ms[Ys] = (null !== (Ps = Ms[Ys]) && void 0 !== Ps ? Ps : 0) + Fs[gs], qs[Ys] = (null !== (as = qs[Ys]) && void 0 !== as ? as : 0) + 1)
          }
          for (const Ys of Object.keys(Ms)) {
            const ss = 3 === qs[Ys] ? Xs : 2 === qs[Ys] ? zs : 1;
            Ms[Ys] = Ws(Ms[Ys] * ss)
          }
          return Ms
        }(ss), As = null !== (Ds = Ms.ability) && void 0 !== Ds ? Ds : null, fs = void 0 !== Ms.name, Rs = null !== (Gs = Ms.name) && void 0 !== Gs ? Gs : Ks ? `Pure ${Us} Sword` : `${Hs[Ss].epithet} ${Us} Sword`, ys = null !== (Zs = Ms.lore) && void 0 !== Zs ? Zs : `Forged by the Forge Mother from a ${Us.toLowerCase()} blade, ${Ss.toLowerCase()} guard and ${ps.toLowerCase()} handle.`, Cs = function(ss) {
          let {
            blade: Ms,
            guard: qs,
            handle: Ps
          } = ss;
          const as = bs;
          return gs * (as[Ms].value + as[qs].value + as[Ps].value)
        }(ss), es = Hs[Us].value + Hs[Ss].value + Hs[ps].value, hs = fs ? "Tier 5" : es <= 4 ? "Tier 1" : es <= 8 ? "Tier 2" : es <= 14 ? "Tier 3" : es <= 22 ? "Tier 4" : "Tier 5", Ns = [];
        1 !== Is && Ns.push(`${cs(Is-1)} damage`);
        1 !== ks && Ns.push(`${Es(1/ks-1)} faster strikes`);
        1 !== xs && Ns.push(`${cs(xs-1)} knockback`);
        Ls > 0 && Ns.push(`+${Ls} reach`);
        Ts > 0 && Ns.push(`${Es(Ts)} less damage taken while held`);
        const us = [];
        for (const Ys of Object.keys(ls)) us.push(`${os[Ys].name}: ${os[Ys].describe(ls[Ys])}`);
        null !== As && us.push(`${Bs[As].name}: ${Bs[As].description}`);
        return Ns.push(...us), {
          id: ts(ss),
          parts: ss,
          baseSword: Hs[Us].baseSword,
          displayName: Rs,
          lore: ys,
          properties: Ns,
          effects: us,
          named: fs,
          damageMultiplier: Is,
          cooldownMultiplier: ks,
          knockbackMultiplier: xs,
          reachBonus: Ls,
          damageReduction: Ts,
          traits: ls,
          ability: As,
          coalCost: Cs,
          enchantmentTier: hs,
          powerMultiplier: Ws(Is / ks)
        }
      }(Ps, null !== (Ms = qs[as]) && void 0 !== Ms ? Ms : {});
      return qs === Os && Zs.set(as, is), is
    }

    function Qs(ss, Ms) {
      return "Blade" === Ms ? ss.blade : "Guard" === Ms ? ss.guard : ss.handle
    }

    function Ws(ss) {
      return Math.round(100 * ss) / 100
    }

    function Es(ss) {
      return `${Math.round(100*ss)}%`
    }

    function cs(ss) {
      return `${ss>=0?"+":""}${Es(ss)}`
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);