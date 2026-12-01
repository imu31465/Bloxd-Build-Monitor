export const id = 93;
export const ids = [93];
export const modules = {
  39384: (FF, jF, pF) => {
    if (pF.d(jF, {
        c: () => KF,
        f: () => oF,
        j: () => WF,
        m: () => vF,
        p: () => hF,
        q: () => yF
      }), 50 == pF.j) var HF = pF(39390);
    const oF = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      vF = ["Blade", "Guard", "Handle"],
      WF = {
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
      tF = 4,
      KF = "Coal",
      zF = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      CF = 1.15,
      qF = 1.35,
      gF = .06,
      iF = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: FF => `${YF(.06*FF)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: FF => `Mobs you slay drop ${Math.round(4*FF)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: FF => `${YF(.12*FF)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: FF => `+${YF(.2*FF)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: FF => `${YF(.15*FF)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: FF => `Heal ${YF(.06*FF)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: FF => `${YF(.1*FF)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      lF = {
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
      sF = 50 == pF.j ? HF.d : null,
      ZF = "skyblock:forged:";

    function yF(FF, jF) {
      return `${FF} ${jF}`
    }
    oF.flatMap((FF => vF.map((jF => yF(FF, jF)))));

    function JF(FF) {
      let {
        blade: jF,
        guard: pF,
        handle: HF
      } = FF;
      return `${ZF}${jF.toLowerCase()}-${pF.toLowerCase()}-${HF.toLowerCase()}`
    }

    function RF(FF) {
      if (! function(FF) {
          return "string" === typeof FF && FF.startsWith(ZF)
        }(FF)) return null;
      const jF = FF.slice(ZF.length).split("-").map((FF => oF.find((jF => jF.toLowerCase() === FF))));
      return 3 !== jF.length || jF.includes(void 0) ? null : {
        blade: jF[0],
        guard: jF[1],
        handle: jF[2]
      }
    }
    const DF = new Map;

    function hF(FF) {
      var jF;
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
      const HF = "string" === typeof FF ? RF(FF) : FF;
      if (null === HF) return null;
      const oF = JF(HF),
        KF = pF === sF ? DF.get(oF) : void 0;
      if (void 0 !== KF) return KF;
      const ZF = function(FF, jF) {
        var pF, HF, oF, KF, sF, ZF, yF, RF, DF;
        const {
          blade: hF,
          guard: QF,
          handle: mF
        } = FF, IF = WF, MF = hF === QF && QF === mF, TF = OF((1 + IF[hF].bladeDamage) * (MF ? 1 + gF : 1)), LF = null !== (pF = jF.damageMultiplier) && void 0 !== pF ? pF : TF, xF = null !== (HF = jF.cooldownMultiplier) && void 0 !== HF ? HF : IF[mF].handleCooldown, fF = null !== (oF = jF.knockbackMultiplier) && void 0 !== oF ? oF : OF(1 + IF[mF].handleKnockback), aF = null !== (KF = jF.reachBonus) && void 0 !== KF ? KF : IF[mF].handleReach, VF = null !== (sF = jF.damageReduction) && void 0 !== sF ? sF : IF[QF].guardReduction, EF = null !== (ZF = jF.traits) && void 0 !== ZF ? ZF : function(FF) {
          const jF = {},
            pF = {};
          for (const tF of vF) {
            var HF, oF;
            const vF = WF[bF(FF, tF)].trait;
            null !== vF && (jF[vF] = (null !== (HF = jF[vF]) && void 0 !== HF ? HF : 0) + zF[tF], pF[vF] = (null !== (oF = pF[vF]) && void 0 !== oF ? oF : 0) + 1)
          }
          for (const vF of Object.keys(jF)) {
            const FF = 3 === pF[vF] ? qF : 2 === pF[vF] ? CF : 1;
            jF[vF] = OF(jF[vF] * FF)
          }
          return jF
        }(FF), dF = null !== (yF = jF.ability) && void 0 !== yF ? yF : null, nF = void 0 !== jF.name, BF = null !== (RF = jF.name) && void 0 !== RF ? RF : MF ? `Pure ${hF} Sword` : `${IF[QF].epithet} ${hF} Sword`, AF = null !== (DF = jF.lore) && void 0 !== DF ? DF : `Forged by the Forge Mother from a ${hF.toLowerCase()} blade, ${QF.toLowerCase()} guard and ${mF.toLowerCase()} handle.`, UF = function(FF) {
          let {
            blade: jF,
            guard: pF,
            handle: HF
          } = FF;
          const oF = WF;
          return tF * (oF[jF].value + oF[pF].value + oF[HF].value)
        }(FF), eF = IF[hF].value + IF[QF].value + IF[mF].value, GF = nF ? "Tier 5" : eF <= 4 ? "Tier 1" : eF <= 8 ? "Tier 2" : eF <= 14 ? "Tier 3" : eF <= 22 ? "Tier 4" : "Tier 5", SF = [];
        1 !== LF && SF.push(`${XF(LF-1)} damage`);
        1 !== xF && SF.push(`${YF(1/xF-1)} faster strikes`);
        1 !== fF && SF.push(`${XF(fF-1)} knockback`);
        aF > 0 && SF.push(`+${aF} reach`);
        VF > 0 && SF.push(`${YF(VF)} less damage taken while held`);
        const wF = [];
        for (const vF of Object.keys(EF)) wF.push(`${iF[vF].name}: ${iF[vF].describe(EF[vF])}`);
        null !== dF && wF.push(`${lF[dF].name}: ${lF[dF].description}`);
        return SF.push(...wF), {
          id: JF(FF),
          parts: FF,
          baseSword: IF[hF].baseSword,
          displayName: BF,
          lore: AF,
          properties: SF,
          effects: wF,
          named: nF,
          damageMultiplier: LF,
          cooldownMultiplier: xF,
          knockbackMultiplier: fF,
          reachBonus: aF,
          damageReduction: VF,
          traits: EF,
          ability: dF,
          coalCost: UF,
          enchantmentTier: GF,
          powerMultiplier: OF(LF / xF)
        }
      }(HF, null !== (jF = pF[oF]) && void 0 !== jF ? jF : {});
      return pF === sF && DF.set(oF, ZF), ZF
    }

    function bF(FF, jF) {
      return "Blade" === jF ? FF.blade : "Guard" === jF ? FF.guard : FF.handle
    }

    function OF(FF) {
      return Math.round(100 * FF) / 100
    }

    function YF(FF) {
      return `${Math.round(100*FF)}%`
    }

    function XF(FF) {
      return `${FF>=0?"+":""}${YF(FF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);