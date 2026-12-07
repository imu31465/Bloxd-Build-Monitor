export const id = 97;
export const ids = [97];
export const modules = {
  40580: (bb, Lb, Qb) => {
    if (Qb.d(Lb, {
        c: () => fb,
        e: () => Vb,
        f: () => Sb,
        h: () => Hb,
        j: () => sb,
        l: () => ib
      }), 51 == Qb.j) var Yb = Qb(40584);
    const Vb = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Hb = ["Blade", "Guard", "Handle"],
      Sb = {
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
      rb = 4,
      fb = "Coal",
      mb = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Ab = 1.15,
      Fb = 1.35,
      wb = .06,
      Xb = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: bb => `${Pb(.06*bb)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: bb => `Mobs you slay drop ${Math.round(4*bb)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: bb => `${Pb(.12*bb)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: bb => `+${Pb(.2*bb)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: bb => `${Pb(.15*bb)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: bb => `Heal ${Pb(.06*bb)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: bb => `${Pb(.1*bb)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Gb = {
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
      Tb = 51 == Qb.j ? Yb.c : null,
      kb = "skyblock:forged:";

    function ib(bb, Lb) {
      return `${bb} ${Lb}`
    }
    Vb.flatMap((bb => Hb.map((Lb => ib(bb, Lb)))));

    function ab(bb) {
      let {
        blade: Lb,
        guard: Qb,
        handle: Yb
      } = bb;
      return `${kb}${Lb.toLowerCase()}-${Qb.toLowerCase()}-${Yb.toLowerCase()}`
    }

    function lb(bb) {
      if (! function(bb) {
          return "string" === typeof bb && bb.startsWith(kb)
        }(bb)) return null;
      const Lb = bb.slice(kb.length).split("-").map((bb => Vb.find((Lb => Lb.toLowerCase() === bb))));
      return 3 !== Lb.length || Lb.includes(void 0) ? null : {
        blade: Lb[0],
        guard: Lb[1],
        handle: Lb[2]
      }
    }
    const Nb = new Map;

    function sb(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tb;
      const Yb = "string" === typeof bb ? lb(bb) : bb;
      if (null === Yb) return null;
      const Vb = ab(Yb),
        fb = Qb === Tb ? Nb.get(Vb) : void 0;
      if (void 0 !== fb) return fb;
      const kb = function(bb, Lb) {
        var Qb, Yb, Vb, fb, Tb, kb, ib, lb, Nb;
        const {
          blade: sb,
          guard: Jb,
          handle: eb
        } = bb, Kb = Sb, pb = sb === Jb && Jb === eb, Mb = zb((1 + Kb[sb].bladeDamage) * (pb ? 1 + wb : 1)), ob = null !== (Qb = Lb.damageMultiplier) && void 0 !== Qb ? Qb : Mb, jb = null !== (Yb = Lb.cooldownMultiplier) && void 0 !== Yb ? Yb : Kb[eb].handleCooldown, Ib = null !== (Vb = Lb.knockbackMultiplier) && void 0 !== Vb ? Vb : zb(1 + Kb[eb].handleKnockback), Eb = null !== (fb = Lb.reachBonus) && void 0 !== fb ? fb : Kb[eb].handleReach, Ob = null !== (Tb = Lb.damageReduction) && void 0 !== Tb ? Tb : Kb[Jb].guardReduction, Bb = null !== (kb = Lb.traits) && void 0 !== kb ? kb : function(bb) {
          const Lb = {},
            Qb = {};
          for (const rb of Hb) {
            var Yb, Vb;
            const Hb = Sb[xb(bb, rb)].trait;
            null !== Hb && (Lb[Hb] = (null !== (Yb = Lb[Hb]) && void 0 !== Yb ? Yb : 0) + mb[rb], Qb[Hb] = (null !== (Vb = Qb[Hb]) && void 0 !== Vb ? Vb : 0) + 1)
          }
          for (const Hb of Object.keys(Lb)) {
            const bb = 3 === Qb[Hb] ? Fb : 2 === Qb[Hb] ? Ab : 1;
            Lb[Hb] = zb(Lb[Hb] * bb)
          }
          return Lb
        }(bb), hb = null !== (ib = Lb.ability) && void 0 !== ib ? ib : null, tb = void 0 !== Lb.name, Cb = null !== (lb = Lb.name) && void 0 !== lb ? lb : pb ? `Pure ${sb} Sword` : `${Kb[Jb].epithet} ${sb} Sword`, qb = null !== (Nb = Lb.lore) && void 0 !== Nb ? Nb : `Forged by the Forge Mother from a ${sb.toLowerCase()} blade, ${Jb.toLowerCase()} guard and ${eb.toLowerCase()} handle.`, ub = function(bb) {
          let {
            blade: Lb,
            guard: Qb,
            handle: Yb
          } = bb;
          const Vb = Sb;
          return rb * (Vb[Lb].value + Vb[Qb].value + Vb[Yb].value)
        }(bb), cb = Kb[sb].value + Kb[Jb].value + Kb[eb].value, yb = tb ? "Tier 5" : cb <= 4 ? "Tier 1" : cb <= 8 ? "Tier 2" : cb <= 14 ? "Tier 3" : cb <= 22 ? "Tier 4" : "Tier 5", Wb = [];
        1 !== ob && Wb.push(`${gb(ob-1)} damage`);
        1 !== jb && Wb.push(`${Pb(1/jb-1)} faster strikes`);
        1 !== Ib && Wb.push(`${gb(Ib-1)} knockback`);
        Eb > 0 && Wb.push(`+${Eb} reach`);
        Ob > 0 && Wb.push(`${Pb(Ob)} less damage taken while held`);
        const Db = [];
        for (const Hb of Object.keys(Bb)) Db.push(`${Xb[Hb].name}: ${Xb[Hb].describe(Bb[Hb])}`);
        null !== hb && Db.push(`${Gb[hb].name}: ${Gb[hb].description}`);
        return Wb.push(...Db), {
          id: ab(bb),
          parts: bb,
          baseSword: Kb[sb].baseSword,
          displayName: Cb,
          lore: qb,
          properties: Wb,
          effects: Db,
          named: tb,
          damageMultiplier: ob,
          cooldownMultiplier: jb,
          knockbackMultiplier: Ib,
          reachBonus: Eb,
          damageReduction: Ob,
          traits: Bb,
          ability: hb,
          coalCost: ub,
          enchantmentTier: yb,
          powerMultiplier: zb(ob / jb)
        }
      }(Yb, null !== (Lb = Qb[Vb]) && void 0 !== Lb ? Lb : {});
      return Qb === Tb && Nb.set(Vb, kb), kb
    }

    function xb(bb, Lb) {
      return "Blade" === Lb ? bb.blade : "Guard" === Lb ? bb.guard : bb.handle
    }

    function zb(bb) {
      return Math.round(100 * bb) / 100
    }

    function Pb(bb) {
      return `${Math.round(100*bb)}%`
    }

    function gb(bb) {
      return `${bb>=0?"+":""}${Pb(bb)}`
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);