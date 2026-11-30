export const id = 90;
export const ids = [90];
export const modules = {
  39117: (CC, DC, lC) => {
    if (lC.d(DC, {
        b: () => LC,
        e: () => aC,
        f: () => AC,
        j: () => PC,
        n: () => xC,
        q: () => iC
      }), 48 == lC.j) var oC = lC(39121);
    const aC = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      PC = ["Blade", "Guard", "Handle"],
      AC = {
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
      KC = 4,
      LC = "Coal",
      vC = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      bC = 1.15,
      cC = 1.35,
      hC = .06,
      kC = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: CC => `${uC(.06*CC)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: CC => `Mobs you slay drop ${Math.round(4*CC)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: CC => `${uC(.12*CC)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: CC => `+${uC(.2*CC)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: CC => `${uC(.15*CC)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: CC => `Heal ${uC(.06*CC)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: CC => `${uC(.1*CC)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      QC = {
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
      rC = 48 == lC.j ? oC.d : null,
      yC = "skyblock:forged:";

    function iC(CC, DC) {
      return `${CC} ${DC}`
    }
    aC.flatMap((CC => PC.map((DC => iC(CC, DC)))));

    function XC(CC) {
      let {
        blade: DC,
        guard: lC,
        handle: oC
      } = CC;
      return `${yC}${DC.toLowerCase()}-${lC.toLowerCase()}-${oC.toLowerCase()}`
    }

    function RC(CC) {
      if (! function(CC) {
          return "string" === typeof CC && CC.startsWith(yC)
        }(CC)) return null;
      const DC = CC.slice(yC.length).split("-").map((CC => aC.find((DC => DC.toLowerCase() === CC))));
      return 3 !== DC.length || DC.includes(void 0) ? null : {
        blade: DC[0],
        guard: DC[1],
        handle: DC[2]
      }
    }
    const EC = new Map;

    function xC(CC) {
      var DC;
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rC;
      const oC = "string" === typeof CC ? RC(CC) : CC;
      if (null === oC) return null;
      const aC = XC(oC),
        LC = lC === rC ? EC.get(aC) : void 0;
      if (void 0 !== LC) return LC;
      const yC = function(CC, DC) {
        var lC, oC, aC, LC, rC, yC, iC, RC, EC;
        const {
          blade: xC,
          guard: SC,
          handle: BC
        } = CC, sC = AC, ZC = xC === SC && SC === BC, UC = wC((1 + sC[xC].bladeDamage) * (ZC ? 1 + hC : 1)), TC = null !== (lC = DC.damageMultiplier) && void 0 !== lC ? lC : UC, dC = null !== (oC = DC.cooldownMultiplier) && void 0 !== oC ? oC : sC[BC].handleCooldown, MC = null !== (aC = DC.knockbackMultiplier) && void 0 !== aC ? aC : wC(1 + sC[BC].handleKnockback), IC = null !== (LC = DC.reachBonus) && void 0 !== LC ? LC : sC[BC].handleReach, eC = null !== (rC = DC.damageReduction) && void 0 !== rC ? rC : sC[SC].guardReduction, qC = null !== (yC = DC.traits) && void 0 !== yC ? yC : function(CC) {
          const DC = {},
            lC = {};
          for (const KC of PC) {
            var oC, aC;
            const PC = AC[nC(CC, KC)].trait;
            null !== PC && (DC[PC] = (null !== (oC = DC[PC]) && void 0 !== oC ? oC : 0) + vC[KC], lC[PC] = (null !== (aC = lC[PC]) && void 0 !== aC ? aC : 0) + 1)
          }
          for (const PC of Object.keys(DC)) {
            const CC = 3 === lC[PC] ? cC : 2 === lC[PC] ? bC : 1;
            DC[PC] = wC(DC[PC] * CC)
          }
          return DC
        }(CC), tC = null !== (iC = DC.ability) && void 0 !== iC ? iC : null, FC = void 0 !== DC.name, JC = null !== (RC = DC.name) && void 0 !== RC ? RC : ZC ? `Pure ${xC} Sword` : `${sC[SC].epithet} ${xC} Sword`, OC = null !== (EC = DC.lore) && void 0 !== EC ? EC : `Forged by the Forge Mother from a ${xC.toLowerCase()} blade, ${SC.toLowerCase()} guard and ${BC.toLowerCase()} handle.`, VC = function(CC) {
          let {
            blade: DC,
            guard: lC,
            handle: oC
          } = CC;
          const aC = AC;
          return KC * (aC[DC].value + aC[lC].value + aC[oC].value)
        }(CC), HC = sC[xC].value + sC[SC].value + sC[BC].value, WC = FC ? "Tier 5" : HC <= 4 ? "Tier 1" : HC <= 8 ? "Tier 2" : HC <= 14 ? "Tier 3" : HC <= 22 ? "Tier 4" : "Tier 5", mC = [];
        1 !== TC && mC.push(`${jC(TC-1)} damage`);
        1 !== dC && mC.push(`${uC(1/dC-1)} faster strikes`);
        1 !== MC && mC.push(`${jC(MC-1)} knockback`);
        IC > 0 && mC.push(`+${IC} reach`);
        eC > 0 && mC.push(`${uC(eC)} less damage taken while held`);
        const fC = [];
        for (const PC of Object.keys(qC)) fC.push(`${kC[PC].name}: ${kC[PC].describe(qC[PC])}`);
        null !== tC && fC.push(`${QC[tC].name}: ${QC[tC].description}`);
        return mC.push(...fC), {
          id: XC(CC),
          parts: CC,
          baseSword: sC[xC].baseSword,
          displayName: JC,
          lore: OC,
          properties: mC,
          effects: fC,
          named: FC,
          damageMultiplier: TC,
          cooldownMultiplier: dC,
          knockbackMultiplier: MC,
          reachBonus: IC,
          damageReduction: eC,
          traits: qC,
          ability: tC,
          coalCost: VC,
          enchantmentTier: WC,
          powerMultiplier: wC(TC / dC)
        }
      }(oC, null !== (DC = lC[aC]) && void 0 !== DC ? DC : {});
      return lC === rC && EC.set(aC, yC), yC
    }

    function nC(CC, DC) {
      return "Blade" === DC ? CC.blade : "Guard" === DC ? CC.guard : CC.handle
    }

    function wC(CC) {
      return Math.round(100 * CC) / 100
    }

    function uC(CC) {
      return `${Math.round(100*CC)}%`
    }

    function jC(CC) {
      return `${CC>=0?"+":""}${uC(CC)}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);