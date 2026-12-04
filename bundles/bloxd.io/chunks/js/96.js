export const id = 96;
export const ids = [96];
export const modules = {
  40036: (FF, cF, IF) => {
    if (IF.d(cF, {
        b: () => bF,
        c: () => sF,
        g: () => uF,
        i: () => AF,
        m: () => RF,
        p: () => JF
      }), 51 == IF.j) var KF = IF(40040);
    const sF = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      AF = ["Blade", "Guard", "Handle"],
      uF = {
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
      iF = 4,
      bF = "Coal",
      oF = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      rF = 1.15,
      GF = 1.35,
      kF = .06,
      QF = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: FF => `${MF(.06*FF)} less damage taken`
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
          describe: FF => `${MF(.12*FF)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: FF => `+${MF(.2*FF)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: FF => `${MF(.15*FF)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: FF => `Heal ${MF(.06*FF)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: FF => `${MF(.1*FF)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      YF = {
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
      zF = 51 == IF.j ? KF.b : null,
      BF = "skyblock:forged:";

    function JF(FF, cF) {
      return `${FF} ${cF}`
    }
    sF.flatMap((FF => AF.map((cF => JF(FF, cF)))));

    function SF(FF) {
      let {
        blade: cF,
        guard: IF,
        handle: KF
      } = FF;
      return `${BF}${cF.toLowerCase()}-${IF.toLowerCase()}-${KF.toLowerCase()}`
    }

    function VF(FF) {
      if (! function(FF) {
          return "string" === typeof FF && FF.startsWith(BF)
        }(FF)) return null;
      const cF = FF.slice(BF.length).split("-").map((FF => sF.find((cF => cF.toLowerCase() === FF))));
      return 3 !== cF.length || cF.includes(void 0) ? null : {
        blade: cF[0],
        guard: cF[1],
        handle: cF[2]
      }
    }
    const tF = new Map;

    function RF(FF) {
      var cF;
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zF;
      const KF = "string" === typeof FF ? VF(FF) : FF;
      if (null === KF) return null;
      const sF = SF(KF),
        bF = IF === zF ? tF.get(sF) : void 0;
      if (void 0 !== bF) return bF;
      const BF = function(FF, cF) {
        var IF, KF, sF, bF, zF, BF, JF, VF, tF;
        const {
          blade: RF,
          guard: DF,
          handle: LF
        } = FF, CF = uF, xF = RF === DF && DF === LF, aF = fF((1 + CF[RF].bladeDamage) * (xF ? 1 + kF : 1)), qF = null !== (IF = cF.damageMultiplier) && void 0 !== IF ? IF : aF, PF = null !== (KF = cF.cooldownMultiplier) && void 0 !== KF ? KF : CF[LF].handleCooldown, TF = null !== (sF = cF.knockbackMultiplier) && void 0 !== sF ? sF : fF(1 + CF[LF].handleKnockback), dF = null !== (bF = cF.reachBonus) && void 0 !== bF ? bF : CF[LF].handleReach, XF = null !== (zF = cF.damageReduction) && void 0 !== zF ? zF : CF[DF].guardReduction, yF = null !== (BF = cF.traits) && void 0 !== BF ? BF : function(FF) {
          const cF = {},
            IF = {};
          for (const iF of AF) {
            var KF, sF;
            const AF = uF[pF(FF, iF)].trait;
            null !== AF && (cF[AF] = (null !== (KF = cF[AF]) && void 0 !== KF ? KF : 0) + oF[iF], IF[AF] = (null !== (sF = IF[AF]) && void 0 !== sF ? sF : 0) + 1)
          }
          for (const AF of Object.keys(cF)) {
            const FF = 3 === IF[AF] ? GF : 2 === IF[AF] ? rF : 1;
            cF[AF] = fF(cF[AF] * FF)
          }
          return cF
        }(FF), lF = null !== (JF = cF.ability) && void 0 !== JF ? JF : null, HF = void 0 !== cF.name, OF = null !== (VF = cF.name) && void 0 !== VF ? VF : xF ? `Pure ${RF} Sword` : `${CF[DF].epithet} ${RF} Sword`, UF = null !== (tF = cF.lore) && void 0 !== tF ? tF : `Forged by the Forge Mother from a ${RF.toLowerCase()} blade, ${DF.toLowerCase()} guard and ${LF.toLowerCase()} handle.`, hF = function(FF) {
          let {
            blade: cF,
            guard: IF,
            handle: KF
          } = FF;
          const sF = uF;
          return iF * (sF[cF].value + sF[IF].value + sF[KF].value)
        }(FF), mF = CF[RF].value + CF[DF].value + CF[LF].value, nF = HF ? "Tier 5" : mF <= 4 ? "Tier 1" : mF <= 8 ? "Tier 2" : mF <= 14 ? "Tier 3" : mF <= 22 ? "Tier 4" : "Tier 5", ZF = [];
        1 !== qF && ZF.push(`${eF(qF-1)} damage`);
        1 !== PF && ZF.push(`${MF(1/PF-1)} faster strikes`);
        1 !== TF && ZF.push(`${eF(TF-1)} knockback`);
        dF > 0 && ZF.push(`+${dF} reach`);
        XF > 0 && ZF.push(`${MF(XF)} less damage taken while held`);
        const jF = [];
        for (const AF of Object.keys(yF)) jF.push(`${QF[AF].name}: ${QF[AF].describe(yF[AF])}`);
        null !== lF && jF.push(`${YF[lF].name}: ${YF[lF].description}`);
        return ZF.push(...jF), {
          id: SF(FF),
          parts: FF,
          baseSword: CF[RF].baseSword,
          displayName: OF,
          lore: UF,
          properties: ZF,
          effects: jF,
          named: HF,
          damageMultiplier: qF,
          cooldownMultiplier: PF,
          knockbackMultiplier: TF,
          reachBonus: dF,
          damageReduction: XF,
          traits: yF,
          ability: lF,
          coalCost: hF,
          enchantmentTier: nF,
          powerMultiplier: fF(qF / PF)
        }
      }(KF, null !== (cF = IF[sF]) && void 0 !== cF ? cF : {});
      return IF === zF && tF.set(sF, BF), BF
    }

    function pF(FF, cF) {
      return "Blade" === cF ? FF.blade : "Guard" === cF ? FF.guard : FF.handle
    }

    function fF(FF) {
      return Math.round(100 * FF) / 100
    }

    function MF(FF) {
      return `${Math.round(100*FF)}%`
    }

    function eF(FF) {
      return `${FF>=0?"+":""}${MF(FF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);