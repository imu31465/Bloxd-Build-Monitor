export const id = 101;
export const ids = [101];
export const modules = {
  41074: (TT, wT, NT) => {
    if (NT.d(wT, {
        b: () => GT,
        e: () => yT,
        i: () => xT,
        k: () => rT,
        n: () => uT,
        p: () => ST
      }), 52 == NT.j) var dT = NT(41081);
    const yT = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      rT = ["Blade", "Guard", "Handle"],
      xT = {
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
      YT = 4,
      GT = "Coal",
      oT = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      VT = 1.15,
      hT = 1.35,
      mT = .06,
      WT = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: TT => `${XT(.06*TT)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: TT => `Mobs you slay drop ${Math.round(4*TT)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: TT => `${XT(.12*TT)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: TT => `+${XT(.2*TT)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: TT => `${XT(.15*TT)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: TT => `Heal ${XT(.06*TT)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: TT => `${XT(.1*TT)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      BT = {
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
      FT = 52 == NT.j ? dT.c : null,
      RT = "skyblock:forged:";

    function ST(TT, wT) {
      return `${TT} ${wT}`
    }
    yT.flatMap((TT => rT.map((wT => ST(TT, wT)))));

    function AT(TT) {
      let {
        blade: wT,
        guard: NT,
        handle: dT
      } = TT;
      return `${RT}${wT.toLowerCase()}-${NT.toLowerCase()}-${dT.toLowerCase()}`
    }

    function DT(TT) {
      if (! function(TT) {
          return "string" === typeof TT && TT.startsWith(RT)
        }(TT)) return null;
      const wT = TT.slice(RT.length).split("-").map((TT => yT.find((wT => wT.toLowerCase() === TT))));
      return 3 !== wT.length || wT.includes(void 0) ? null : {
        blade: wT[0],
        guard: wT[1],
        handle: wT[2]
      }
    }
    const MT = new Map;

    function uT(TT) {
      var wT;
      let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FT;
      const dT = "string" === typeof TT ? DT(TT) : TT;
      if (null === dT) return null;
      const yT = AT(dT),
        GT = NT === FT ? MT.get(yT) : void 0;
      if (void 0 !== GT) return GT;
      const RT = function(TT, wT) {
        var NT, dT, yT, GT, FT, RT, ST, DT, MT;
        const {
          blade: uT,
          guard: lT,
          handle: bT
        } = TT, gT = xT, eT = uT === lT && lT === bT, LT = kT((1 + gT[uT].bladeDamage) * (eT ? 1 + mT : 1)), ET = null !== (NT = wT.damageMultiplier) && void 0 !== NT ? NT : LT, iT = null !== (dT = wT.cooldownMultiplier) && void 0 !== dT ? dT : gT[bT].handleCooldown, cT = null !== (yT = wT.knockbackMultiplier) && void 0 !== yT ? yT : kT(1 + gT[bT].handleKnockback), KT = null !== (GT = wT.reachBonus) && void 0 !== GT ? GT : gT[bT].handleReach, jT = null !== (FT = wT.damageReduction) && void 0 !== FT ? FT : gT[lT].guardReduction, PT = null !== (RT = wT.traits) && void 0 !== RT ? RT : function(TT) {
          const wT = {},
            NT = {};
          for (const YT of rT) {
            var dT, yT;
            const rT = xT[fT(TT, YT)].trait;
            null !== rT && (wT[rT] = (null !== (dT = wT[rT]) && void 0 !== dT ? dT : 0) + oT[YT], NT[rT] = (null !== (yT = NT[rT]) && void 0 !== yT ? yT : 0) + 1)
          }
          for (const rT of Object.keys(wT)) {
            const TT = 3 === NT[rT] ? hT : 2 === NT[rT] ? VT : 1;
            wT[rT] = kT(wT[rT] * TT)
          }
          return wT
        }(TT), qT = null !== (ST = wT.ability) && void 0 !== ST ? ST : null, zT = void 0 !== wT.name, sT = null !== (DT = wT.name) && void 0 !== DT ? DT : eT ? `Pure ${uT} Sword` : `${gT[lT].epithet} ${uT} Sword`, aT = null !== (MT = wT.lore) && void 0 !== MT ? MT : `Forged by the Forge Mother from a ${uT.toLowerCase()} blade, ${lT.toLowerCase()} guard and ${bT.toLowerCase()} handle.`, pT = function(TT) {
          let {
            blade: wT,
            guard: NT,
            handle: dT
          } = TT;
          const yT = xT;
          return YT * (yT[wT].value + yT[NT].value + yT[dT].value)
        }(TT), nT = gT[uT].value + gT[lT].value + gT[bT].value, vT = zT ? "Tier 5" : nT <= 4 ? "Tier 1" : nT <= 8 ? "Tier 2" : nT <= 14 ? "Tier 3" : nT <= 22 ? "Tier 4" : "Tier 5", JT = [];
        1 !== ET && JT.push(`${UT(ET-1)} damage`);
        1 !== iT && JT.push(`${XT(1/iT-1)} faster strikes`);
        1 !== cT && JT.push(`${UT(cT-1)} knockback`);
        KT > 0 && JT.push(`+${KT} reach`);
        jT > 0 && JT.push(`${XT(jT)} less damage taken while held`);
        const OT = [];
        for (const rT of Object.keys(PT)) OT.push(`${WT[rT].name}: ${WT[rT].describe(PT[rT])}`);
        null !== qT && OT.push(`${BT[qT].name}: ${BT[qT].description}`);
        return JT.push(...OT), {
          id: AT(TT),
          parts: TT,
          baseSword: gT[uT].baseSword,
          displayName: sT,
          lore: aT,
          properties: JT,
          effects: OT,
          named: zT,
          damageMultiplier: ET,
          cooldownMultiplier: iT,
          knockbackMultiplier: cT,
          reachBonus: KT,
          damageReduction: jT,
          traits: PT,
          ability: qT,
          coalCost: pT,
          enchantmentTier: vT,
          powerMultiplier: kT(ET / iT)
        }
      }(dT, null !== (wT = NT[yT]) && void 0 !== wT ? wT : {});
      return NT === FT && MT.set(yT, RT), RT
    }

    function fT(TT, wT) {
      return "Blade" === wT ? TT.blade : "Guard" === wT ? TT.guard : TT.handle
    }

    function kT(TT) {
      return Math.round(100 * TT) / 100
    }

    function XT(TT) {
      return `${Math.round(100*TT)}%`
    }

    function UT(TT) {
      return `${TT>=0?"+":""}${XT(TT)}`
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);