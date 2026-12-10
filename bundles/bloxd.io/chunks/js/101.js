export const id = 101;
export const ids = [101];
export const modules = {
  41086: (ff, tf, If) => {
    if (If.d(tf, {
        b: () => af,
        f: () => ef,
        j: () => nf,
        k: () => Lf,
        l: () => Tf,
        p: () => wf
      }), 52 == If.j) var bf = If(41094);
    const ef = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Lf = ["Blade", "Guard", "Handle"],
      nf = {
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
      Ef = 4,
      af = "Coal",
      df = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      sf = 1.15,
      Df = 1.35,
      zf = .06,
      uf = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ff => `${Kf(.06*ff)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: ff => `Mobs you slay drop ${Math.round(4*ff)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: ff => `${Kf(.12*ff)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ff => `+${Kf(.2*ff)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ff => `${Kf(.15*ff)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ff => `Heal ${Kf(.06*ff)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ff => `${Kf(.1*ff)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Xf = {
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
      of = 52 == If.j ? bf.c : null,
      Cf = "skyblock:forged:";

    function wf(ff, tf) {
      return `${ff} ${tf}`
    }
    ef.flatMap((ff => Lf.map((tf => wf(ff, tf)))));

    function Uf(ff) {
      let {
        blade: tf,
        guard: If,
        handle: bf
      } = ff;
      return `${Cf}${tf.toLowerCase()}-${If.toLowerCase()}-${bf.toLowerCase()}`
    }

    function Jf(ff) {
      if (! function(ff) {
          return "string" === typeof ff && ff.startsWith(Cf)
        }(ff)) return null;
      const tf = ff.slice(Cf.length).split("-").map((ff => ef.find((tf => tf.toLowerCase() === ff))));
      return 3 !== tf.length || tf.includes(void 0) ? null : {
        blade: tf[0],
        guard: tf[1],
        handle: tf[2]
      }
    }
    const rf = new Map;

    function Tf(ff) {
      var tf;
      let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : of;
      const bf = "string" === typeof ff ? Jf(ff) : ff;
      if (null === bf) return null;
      const ef = Uf(bf),
        af = If === of ? rf.get(ef) : void 0;
      if (void 0 !== af) return af;
      const Cf = function(ff, tf) {
        var If, bf, ef, af, of, Cf, wf, Jf, rf;
        const {
          blade: Tf,
          guard: Bf,
          handle: Qf
        } = ff, Yf = nf, Af = Tf === Bf && Bf === Qf, Sf = kf((1 + Yf[Tf].bladeDamage) * (Af ? 1 + zf : 1)), Vf = null !== (If = tf.damageMultiplier) && void 0 !== If ? If : Sf, jf = null !== (bf = tf.cooldownMultiplier) && void 0 !== bf ? bf : Yf[Qf].handleCooldown, Rf = null !== (ef = tf.knockbackMultiplier) && void 0 !== ef ? ef : kf(1 + Yf[Qf].handleKnockback), Pf = null !== (af = tf.reachBonus) && void 0 !== af ? af : Yf[Qf].handleReach, yf = null !== (of = tf.damageReduction) && void 0 !== of ? of : Yf[Bf].guardReduction, mf = null !== (Cf = tf.traits) && void 0 !== Cf ? Cf : function(ff) {
          const tf = {},
            If = {};
          for (const Ef of Lf) {
            var bf, ef;
            const Lf = nf[Of(ff, Ef)].trait;
            null !== Lf && (tf[Lf] = (null !== (bf = tf[Lf]) && void 0 !== bf ? bf : 0) + df[Ef], If[Lf] = (null !== (ef = If[Lf]) && void 0 !== ef ? ef : 0) + 1)
          }
          for (const Lf of Object.keys(tf)) {
            const ff = 3 === If[Lf] ? Df : 2 === If[Lf] ? sf : 1;
            tf[Lf] = kf(tf[Lf] * ff)
          }
          return tf
        }(ff), hf = null !== (wf = tf.ability) && void 0 !== wf ? wf : null, vf = void 0 !== tf.name, Nf = null !== (Jf = tf.name) && void 0 !== Jf ? Jf : Af ? `Pure ${Tf} Sword` : `${Yf[Bf].epithet} ${Tf} Sword`, Gf = null !== (rf = tf.lore) && void 0 !== rf ? rf : `Forged by the Forge Mother from a ${Tf.toLowerCase()} blade, ${Bf.toLowerCase()} guard and ${Qf.toLowerCase()} handle.`, Zf = function(ff) {
          let {
            blade: tf,
            guard: If,
            handle: bf
          } = ff;
          const ef = nf;
          return Ef * (ef[tf].value + ef[If].value + ef[bf].value)
        }(ff), xf = Yf[Tf].value + Yf[Bf].value + Yf[Qf].value, Mf = vf ? "Tier 5" : xf <= 4 ? "Tier 1" : xf <= 8 ? "Tier 2" : xf <= 14 ? "Tier 3" : xf <= 22 ? "Tier 4" : "Tier 5", Wf = [];
        1 !== Vf && Wf.push(`${lf(Vf-1)} damage`);
        1 !== jf && Wf.push(`${Kf(1/jf-1)} faster strikes`);
        1 !== Rf && Wf.push(`${lf(Rf-1)} knockback`);
        Pf > 0 && Wf.push(`+${Pf} reach`);
        yf > 0 && Wf.push(`${Kf(yf)} less damage taken while held`);
        const qf = [];
        for (const Lf of Object.keys(mf)) qf.push(`${uf[Lf].name}: ${uf[Lf].describe(mf[Lf])}`);
        null !== hf && qf.push(`${Xf[hf].name}: ${Xf[hf].description}`);
        return Wf.push(...qf), {
          id: Uf(ff),
          parts: ff,
          baseSword: Yf[Tf].baseSword,
          displayName: Nf,
          lore: Gf,
          properties: Wf,
          effects: qf,
          named: vf,
          damageMultiplier: Vf,
          cooldownMultiplier: jf,
          knockbackMultiplier: Rf,
          reachBonus: Pf,
          damageReduction: yf,
          traits: mf,
          ability: hf,
          coalCost: Zf,
          enchantmentTier: Mf,
          powerMultiplier: kf(Vf / jf)
        }
      }(bf, null !== (tf = If[ef]) && void 0 !== tf ? tf : {});
      return If === of && rf.set(ef, Cf), Cf
    }

    function Of(ff, tf) {
      return "Blade" === tf ? ff.blade : "Guard" === tf ? ff.guard : ff.handle
    }

    function kf(ff) {
      return Math.round(100 * ff) / 100
    }

    function Kf(ff) {
      return `${Math.round(100*ff)}%`
    }

    function lf(ff) {
      return `${ff>=0?"+":""}${Kf(ff)}`
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);