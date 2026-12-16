export const id = 107;
export const ids = [107];
export const modules = {
  43119: (II, JI, iI) => {
    if (iI.d(JI, {
        d: () => wI,
        e: () => rI,
        g: () => EI,
        j: () => mI,
        n: () => ZI,
        o: () => XI
      }), 57 == iI.j) var pI = iI(43125);
    const rI = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      mI = ["Blade", "Guard", "Handle"],
      EI = {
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
      wI = "Coal",
      MI = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      uI = 1.15,
      xI = 1.35,
      kI = .06,
      eI = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: II => `${cI(.06*II)} less damage taken`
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
          describe: II => `${cI(.12*II)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: II => `+${cI(.2*II)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: II => `${cI(.15*II)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: II => `Heal ${cI(.06*II)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: II => `${cI(.1*II)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      PI = {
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
      DI = 57 == iI.j ? pI.c : null,
      LI = "skyblock:forged:";

    function XI(II, JI) {
      return `${II} ${JI}`
    }
    rI.flatMap((II => mI.map((JI => XI(II, JI)))));

    function HI(II) {
      let {
        blade: JI,
        guard: iI,
        handle: pI
      } = II;
      return `${LI}${JI.toLowerCase()}-${iI.toLowerCase()}-${pI.toLowerCase()}`
    }

    function qI(II) {
      if (! function(II) {
          return "string" === typeof II && II.startsWith(LI)
        }(II)) return null;
      const JI = II.slice(LI.length).split("-").map((II => rI.find((JI => JI.toLowerCase() === II))));
      return 3 !== JI.length || JI.includes(void 0) ? null : {
        blade: JI[0],
        guard: JI[1],
        handle: JI[2]
      }
    }
    const hI = new Map;

    function ZI(II) {
      var JI;
      let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DI;
      const pI = "string" === typeof II ? qI(II) : II;
      if (null === pI) return null;
      const rI = HI(pI),
        wI = iI === DI ? hI.get(rI) : void 0;
      if (void 0 !== wI) return wI;
      const LI = function(II, JI) {
        var iI, pI, rI, wI, DI, LI, XI, qI, hI;
        const {
          blade: ZI,
          guard: CI,
          handle: FI
        } = II, NI = EI, AI = ZI === CI && CI === FI, VI = yI((1 + NI[ZI].bladeDamage) * (AI ? 1 + kI : 1)), bI = null !== (iI = JI.damageMultiplier) && void 0 !== iI ? iI : VI, WI = null !== (pI = JI.cooldownMultiplier) && void 0 !== pI ? pI : NI[FI].handleCooldown, GI = null !== (rI = JI.knockbackMultiplier) && void 0 !== rI ? rI : yI(1 + NI[FI].handleKnockback), jI = null !== (wI = JI.reachBonus) && void 0 !== wI ? wI : NI[FI].handleReach, oI = null !== (DI = JI.damageReduction) && void 0 !== DI ? DI : NI[CI].guardReduction, fI = null !== (LI = JI.traits) && void 0 !== LI ? LI : function(II) {
          const JI = {},
            iI = {};
          for (const gI of mI) {
            var pI, rI;
            const mI = EI[KI(II, gI)].trait;
            null !== mI && (JI[mI] = (null !== (pI = JI[mI]) && void 0 !== pI ? pI : 0) + MI[gI], iI[mI] = (null !== (rI = iI[mI]) && void 0 !== rI ? rI : 0) + 1)
          }
          for (const mI of Object.keys(JI)) {
            const II = 3 === iI[mI] ? xI : 2 === iI[mI] ? uI : 1;
            JI[mI] = yI(JI[mI] * II)
          }
          return JI
        }(II), sI = null !== (XI = JI.ability) && void 0 !== XI ? XI : null, tI = void 0 !== JI.name, SI = null !== (qI = JI.name) && void 0 !== qI ? qI : AI ? `Pure ${ZI} Sword` : `${NI[CI].epithet} ${ZI} Sword`, TI = null !== (hI = JI.lore) && void 0 !== hI ? hI : `Forged by the Forge Mother from a ${ZI.toLowerCase()} blade, ${CI.toLowerCase()} guard and ${FI.toLowerCase()} handle.`, dI = function(II) {
          let {
            blade: JI,
            guard: iI,
            handle: pI
          } = II;
          const rI = EI;
          return gI * (rI[JI].value + rI[iI].value + rI[pI].value)
        }(II), aI = NI[ZI].value + NI[CI].value + NI[FI].value, OI = tI ? "Tier 5" : aI <= 4 ? "Tier 1" : aI <= 8 ? "Tier 2" : aI <= 14 ? "Tier 3" : aI <= 22 ? "Tier 4" : "Tier 5", YI = [];
        1 !== bI && YI.push(`${nI(bI-1)} damage`);
        1 !== WI && YI.push(`${cI(1/WI-1)} faster strikes`);
        1 !== GI && YI.push(`${nI(GI-1)} knockback`);
        jI > 0 && YI.push(`+${jI} reach`);
        oI > 0 && YI.push(`${cI(oI)} less damage taken while held`);
        const RI = [];
        for (const mI of Object.keys(fI)) RI.push(`${eI[mI].name}: ${eI[mI].describe(fI[mI])}`);
        null !== sI && RI.push(`${PI[sI].name}: ${PI[sI].description}`);
        return YI.push(...RI), {
          id: HI(II),
          parts: II,
          baseSword: NI[ZI].baseSword,
          displayName: SI,
          lore: TI,
          properties: YI,
          effects: RI,
          named: tI,
          damageMultiplier: bI,
          cooldownMultiplier: WI,
          knockbackMultiplier: GI,
          reachBonus: jI,
          damageReduction: oI,
          traits: fI,
          ability: sI,
          coalCost: dI,
          enchantmentTier: OI,
          powerMultiplier: yI(bI / WI)
        }
      }(pI, null !== (JI = iI[rI]) && void 0 !== JI ? JI : {});
      return iI === DI && hI.set(rI, LI), LI
    }

    function KI(II, JI) {
      return "Blade" === JI ? II.blade : "Guard" === JI ? II.guard : II.handle
    }

    function yI(II) {
      return Math.round(100 * II) / 100
    }

    function cI(II) {
      return `${Math.round(100*II)}%`
    }

    function nI(II) {
      return `${II>=0?"+":""}${cI(II)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);