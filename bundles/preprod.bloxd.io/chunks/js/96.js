export const id = 96;
export const ids = [96];
export const modules = {
  40204: (II, RI, sI) => {
    if (sI.d(RI, {
        b: () => MI,
        e: () => QI,
        i: () => eI,
        l: () => TI,
        m: () => xI,
        q: () => wI
      }), 51 == sI.j) var WI = sI(40211);
    const QI = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      TI = ["Blade", "Guard", "Handle"],
      eI = {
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
      gI = 4,
      MI = "Coal",
      OI = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      lI = 1.15,
      AI = 1.35,
      cI = .06,
      zI = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: II => `${pI(.06*II)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: II => `Mobs you slay drop ${Math.round(4*II)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: II => `${pI(.12*II)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: II => `+${pI(.2*II)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: II => `${pI(.15*II)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: II => `Heal ${pI(.06*II)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: II => `${pI(.1*II)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      JI = {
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
      qI = 51 == sI.j ? WI.c : null,
      XI = "skyblock:forged:";

    function wI(II, RI) {
      return `${II} ${RI}`
    }
    QI.flatMap((II => TI.map((RI => wI(II, RI)))));

    function EI(II) {
      let {
        blade: RI,
        guard: sI,
        handle: WI
      } = II;
      return `${XI}${RI.toLowerCase()}-${sI.toLowerCase()}-${WI.toLowerCase()}`
    }

    function kI(II) {
      if (! function(II) {
          return "string" === typeof II && II.startsWith(XI)
        }(II)) return null;
      const RI = II.slice(XI.length).split("-").map((II => QI.find((RI => RI.toLowerCase() === II))));
      return 3 !== RI.length || RI.includes(void 0) ? null : {
        blade: RI[0],
        guard: RI[1],
        handle: RI[2]
      }
    }
    const bI = new Map;

    function xI(II) {
      var RI;
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI;
      const WI = "string" === typeof II ? kI(II) : II;
      if (null === WI) return null;
      const QI = EI(WI),
        MI = sI === qI ? bI.get(QI) : void 0;
      if (void 0 !== MI) return MI;
      const XI = function(II, RI) {
        var sI, WI, QI, MI, qI, XI, wI, kI, bI;
        const {
          blade: xI,
          guard: KI,
          handle: rI
        } = II, dI = eI, jI = xI === KI && KI === rI, nI = HI((1 + dI[xI].bladeDamage) * (jI ? 1 + cI : 1)), ZI = null !== (sI = RI.damageMultiplier) && void 0 !== sI ? sI : nI, LI = null !== (WI = RI.cooldownMultiplier) && void 0 !== WI ? WI : dI[rI].handleCooldown, CI = null !== (QI = RI.knockbackMultiplier) && void 0 !== QI ? QI : HI(1 + dI[rI].handleKnockback), FI = null !== (MI = RI.reachBonus) && void 0 !== MI ? MI : dI[rI].handleReach, iI = null !== (qI = RI.damageReduction) && void 0 !== qI ? qI : dI[KI].guardReduction, mI = null !== (XI = RI.traits) && void 0 !== XI ? XI : function(II) {
          const RI = {},
            sI = {};
          for (const gI of TI) {
            var WI, QI;
            const TI = eI[SI(II, gI)].trait;
            null !== TI && (RI[TI] = (null !== (WI = RI[TI]) && void 0 !== WI ? WI : 0) + OI[gI], sI[TI] = (null !== (QI = sI[TI]) && void 0 !== QI ? QI : 0) + 1)
          }
          for (const TI of Object.keys(RI)) {
            const II = 3 === sI[TI] ? AI : 2 === sI[TI] ? lI : 1;
            RI[TI] = HI(RI[TI] * II)
          }
          return RI
        }(II), VI = null !== (wI = RI.ability) && void 0 !== wI ? wI : null, DI = void 0 !== RI.name, BI = null !== (kI = RI.name) && void 0 !== kI ? kI : jI ? `Pure ${xI} Sword` : `${dI[KI].epithet} ${xI} Sword`, tI = null !== (bI = RI.lore) && void 0 !== bI ? bI : `Forged by the Forge Mother from a ${xI.toLowerCase()} blade, ${KI.toLowerCase()} guard and ${rI.toLowerCase()} handle.`, fI = function(II) {
          let {
            blade: RI,
            guard: sI,
            handle: WI
          } = II;
          const QI = eI;
          return gI * (QI[RI].value + QI[sI].value + QI[WI].value)
        }(II), YI = dI[xI].value + dI[KI].value + dI[rI].value, UI = DI ? "Tier 5" : YI <= 4 ? "Tier 1" : YI <= 8 ? "Tier 2" : YI <= 14 ? "Tier 3" : YI <= 22 ? "Tier 4" : "Tier 5", GI = [];
        1 !== ZI && GI.push(`${vI(ZI-1)} damage`);
        1 !== LI && GI.push(`${pI(1/LI-1)} faster strikes`);
        1 !== CI && GI.push(`${vI(CI-1)} knockback`);
        FI > 0 && GI.push(`+${FI} reach`);
        iI > 0 && GI.push(`${pI(iI)} less damage taken while held`);
        const uI = [];
        for (const TI of Object.keys(mI)) uI.push(`${zI[TI].name}: ${zI[TI].describe(mI[TI])}`);
        null !== VI && uI.push(`${JI[VI].name}: ${JI[VI].description}`);
        return GI.push(...uI), {
          id: EI(II),
          parts: II,
          baseSword: dI[xI].baseSword,
          displayName: BI,
          lore: tI,
          properties: GI,
          effects: uI,
          named: DI,
          damageMultiplier: ZI,
          cooldownMultiplier: LI,
          knockbackMultiplier: CI,
          reachBonus: FI,
          damageReduction: iI,
          traits: mI,
          ability: VI,
          coalCost: fI,
          enchantmentTier: UI,
          powerMultiplier: HI(ZI / LI)
        }
      }(WI, null !== (RI = sI[QI]) && void 0 !== RI ? RI : {});
      return sI === qI && bI.set(QI, XI), XI
    }

    function SI(II, RI) {
      return "Blade" === RI ? II.blade : "Guard" === RI ? II.guard : II.handle
    }

    function HI(II) {
      return Math.round(100 * II) / 100
    }

    function pI(II) {
      return `${Math.round(100*II)}%`
    }

    function vI(II) {
      return `${II>=0?"+":""}${pI(II)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);