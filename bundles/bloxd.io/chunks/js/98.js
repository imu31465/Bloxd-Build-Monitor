export const id = 98;
export const ids = [98];
export const modules = {
  41221: (NN, nN, eN) => {
    if (eN.d(nN, {
        d: () => HN,
        f: () => ON,
        i: () => uN,
        m: () => VN,
        p: () => gN,
        r: () => hN
      }), 51 == eN.j) var tN = eN(41224);
    const ON = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      VN = ["Blade", "Guard", "Handle"],
      uN = {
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
      KN = 4,
      HN = "Coal",
      FN = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      fN = 1.15,
      rN = 1.35,
      dN = .06,
      LN = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: NN => `${wN(.06*NN)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: NN => `Mobs you slay drop ${Math.round(4*NN)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: NN => `${wN(.12*NN)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: NN => `+${wN(.2*NN)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: NN => `${wN(.15*NN)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: NN => `Heal ${wN(.06*NN)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: NN => `${wN(.1*NN)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      BN = {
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
      jN = 51 == eN.j ? tN.d : null,
      TN = "skyblock:forged:";

    function hN(NN, nN) {
      return `${NN} ${nN}`
    }
    ON.flatMap((NN => VN.map((nN => hN(NN, nN)))));

    function RN(NN) {
      let {
        blade: nN,
        guard: eN,
        handle: tN
      } = NN;
      return `${TN}${nN.toLowerCase()}-${eN.toLowerCase()}-${tN.toLowerCase()}`
    }

    function XN(NN) {
      if (! function(NN) {
          return "string" === typeof NN && NN.startsWith(TN)
        }(NN)) return null;
      const nN = NN.slice(TN.length).split("-").map((NN => ON.find((nN => nN.toLowerCase() === NN))));
      return 3 !== nN.length || nN.includes(void 0) ? null : {
        blade: nN[0],
        guard: nN[1],
        handle: nN[2]
      }
    }
    const YN = new Map;

    function gN(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jN;
      const tN = "string" === typeof NN ? XN(NN) : NN;
      if (null === tN) return null;
      const ON = RN(tN),
        HN = eN === jN ? YN.get(ON) : void 0;
      if (void 0 !== HN) return HN;
      const TN = function(NN, nN) {
        var eN, tN, ON, HN, jN, TN, hN, XN, YN;
        const {
          blade: gN,
          guard: bN,
          handle: GN
        } = NN, sN = uN, cN = gN === bN && bN === GN, oN = iN((1 + sN[gN].bladeDamage) * (cN ? 1 + dN : 1)), yN = null !== (eN = nN.damageMultiplier) && void 0 !== eN ? eN : oN, CN = null !== (tN = nN.cooldownMultiplier) && void 0 !== tN ? tN : sN[GN].handleCooldown, MN = null !== (ON = nN.knockbackMultiplier) && void 0 !== ON ? ON : iN(1 + sN[GN].handleKnockback), DN = null !== (HN = nN.reachBonus) && void 0 !== HN ? HN : sN[GN].handleReach, pN = null !== (jN = nN.damageReduction) && void 0 !== jN ? jN : sN[bN].guardReduction, vN = null !== (TN = nN.traits) && void 0 !== TN ? TN : function(NN) {
          const nN = {},
            eN = {};
          for (const KN of VN) {
            var tN, ON;
            const VN = uN[JN(NN, KN)].trait;
            null !== VN && (nN[VN] = (null !== (tN = nN[VN]) && void 0 !== tN ? tN : 0) + FN[KN], eN[VN] = (null !== (ON = eN[VN]) && void 0 !== ON ? ON : 0) + 1)
          }
          for (const VN of Object.keys(nN)) {
            const NN = 3 === eN[VN] ? rN : 2 === eN[VN] ? fN : 1;
            nN[VN] = iN(nN[VN] * NN)
          }
          return nN
        }(NN), IN = null !== (hN = nN.ability) && void 0 !== hN ? hN : null, SN = void 0 !== nN.name, kN = null !== (XN = nN.name) && void 0 !== XN ? XN : cN ? `Pure ${gN} Sword` : `${sN[bN].epithet} ${gN} Sword`, UN = null !== (YN = nN.lore) && void 0 !== YN ? YN : `Forged by the Forge Mother from a ${gN.toLowerCase()} blade, ${bN.toLowerCase()} guard and ${GN.toLowerCase()} handle.`, QN = function(NN) {
          let {
            blade: nN,
            guard: eN,
            handle: tN
          } = NN;
          const ON = uN;
          return KN * (ON[nN].value + ON[eN].value + ON[tN].value)
        }(NN), lN = sN[gN].value + sN[bN].value + sN[GN].value, xN = SN ? "Tier 5" : lN <= 4 ? "Tier 1" : lN <= 8 ? "Tier 2" : lN <= 14 ? "Tier 3" : lN <= 22 ? "Tier 4" : "Tier 5", aN = [];
        1 !== yN && aN.push(`${ZN(yN-1)} damage`);
        1 !== CN && aN.push(`${wN(1/CN-1)} faster strikes`);
        1 !== MN && aN.push(`${ZN(MN-1)} knockback`);
        DN > 0 && aN.push(`+${DN} reach`);
        pN > 0 && aN.push(`${wN(pN)} less damage taken while held`);
        const PN = [];
        for (const VN of Object.keys(vN)) PN.push(`${LN[VN].name}: ${LN[VN].describe(vN[VN])}`);
        null !== IN && PN.push(`${BN[IN].name}: ${BN[IN].description}`);
        return aN.push(...PN), {
          id: RN(NN),
          parts: NN,
          baseSword: sN[gN].baseSword,
          displayName: kN,
          lore: UN,
          properties: aN,
          effects: PN,
          named: SN,
          damageMultiplier: yN,
          cooldownMultiplier: CN,
          knockbackMultiplier: MN,
          reachBonus: DN,
          damageReduction: pN,
          traits: vN,
          ability: IN,
          coalCost: QN,
          enchantmentTier: xN,
          powerMultiplier: iN(yN / CN)
        }
      }(tN, null !== (nN = eN[ON]) && void 0 !== nN ? nN : {});
      return eN === jN && YN.set(ON, TN), TN
    }

    function JN(NN, nN) {
      return "Blade" === nN ? NN.blade : "Guard" === nN ? NN.guard : NN.handle
    }

    function iN(NN) {
      return Math.round(100 * NN) / 100
    }

    function wN(NN) {
      return `${Math.round(100*NN)}%`
    }

    function ZN(NN) {
      return `${NN>=0?"+":""}${wN(NN)}`
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);