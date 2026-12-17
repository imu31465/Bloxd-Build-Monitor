export const id = 107;
export const ids = [107];
export const modules = {
  10117: (UU, jU, eU) => {
    if (eU.d(jU, {
        e: () => TU,
        f: () => FU,
        h: () => pU,
        l: () => OU,
        o: () => DU,
        r: () => zU
      }), 57 == eU.j) var nU = eU(10123);
    const FU = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      OU = ["Blade", "Guard", "Handle"],
      pU = {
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
      KU = 4,
      TU = "Coal",
      wU = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      qU = 1.15,
      uU = 1.35,
      AU = .06,
      lU = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: UU => `${SU(.06*UU)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: UU => `Mobs you slay drop ${Math.round(4*UU)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: UU => `${SU(.12*UU)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: UU => `+${SU(.2*UU)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: UU => `${SU(.15*UU)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: UU => `Heal ${SU(.06*UU)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: UU => `${SU(.1*UU)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      JU = {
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
      WU = 57 == eU.j ? nU.e : null,
      aU = "skyblock:forged:";

    function zU(UU, jU) {
      return `${UU} ${jU}`
    }
    FU.flatMap((UU => OU.map((jU => zU(UU, jU)))));

    function fU(UU) {
      let {
        blade: jU,
        guard: eU,
        handle: nU
      } = UU;
      return `${aU}${jU.toLowerCase()}-${eU.toLowerCase()}-${nU.toLowerCase()}`
    }

    function tU(UU) {
      if (! function(UU) {
          return "string" === typeof UU && UU.startsWith(aU)
        }(UU)) return null;
      const jU = UU.slice(aU.length).split("-").map((UU => FU.find((jU => jU.toLowerCase() === UU))));
      return 3 !== jU.length || jU.includes(void 0) ? null : {
        blade: jU[0],
        guard: jU[1],
        handle: jU[2]
      }
    }
    const HU = new Map;

    function DU(UU) {
      var jU;
      let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU;
      const nU = "string" === typeof UU ? tU(UU) : UU;
      if (null === nU) return null;
      const FU = fU(nU),
        TU = eU === WU ? HU.get(FU) : void 0;
      if (void 0 !== TU) return TU;
      const aU = function(UU, jU) {
        var eU, nU, FU, TU, WU, aU, zU, tU, HU;
        const {
          blade: DU,
          guard: NU,
          handle: XU
        } = UU, oU = pU, EU = DU === NU && NU === XU, BU = LU((1 + oU[DU].bladeDamage) * (EU ? 1 + AU : 1)), ZU = null !== (eU = jU.damageMultiplier) && void 0 !== eU ? eU : BU, rU = null !== (nU = jU.cooldownMultiplier) && void 0 !== nU ? nU : oU[XU].handleCooldown, YU = null !== (FU = jU.knockbackMultiplier) && void 0 !== FU ? FU : LU(1 + oU[XU].handleKnockback), IU = null !== (TU = jU.reachBonus) && void 0 !== TU ? TU : oU[XU].handleReach, GU = null !== (WU = jU.damageReduction) && void 0 !== WU ? WU : oU[NU].guardReduction, hU = null !== (aU = jU.traits) && void 0 !== aU ? aU : function(UU) {
          const jU = {},
            eU = {};
          for (const KU of OU) {
            var nU, FU;
            const OU = pU[RU(UU, KU)].trait;
            null !== OU && (jU[OU] = (null !== (nU = jU[OU]) && void 0 !== nU ? nU : 0) + wU[KU], eU[OU] = (null !== (FU = eU[OU]) && void 0 !== FU ? FU : 0) + 1)
          }
          for (const OU of Object.keys(jU)) {
            const UU = 3 === eU[OU] ? uU : 2 === eU[OU] ? qU : 1;
            jU[OU] = LU(jU[OU] * UU)
          }
          return jU
        }(UU), VU = null !== (zU = jU.ability) && void 0 !== zU ? zU : null, yU = void 0 !== jU.name, iU = null !== (tU = jU.name) && void 0 !== tU ? tU : EU ? `Pure ${DU} Sword` : `${oU[NU].epithet} ${DU} Sword`, gU = null !== (HU = jU.lore) && void 0 !== HU ? HU : `Forged by the Forge Mother from a ${DU.toLowerCase()} blade, ${NU.toLowerCase()} guard and ${XU.toLowerCase()} handle.`, QU = function(UU) {
          let {
            blade: jU,
            guard: eU,
            handle: nU
          } = UU;
          const FU = pU;
          return KU * (FU[jU].value + FU[eU].value + FU[nU].value)
        }(UU), CU = oU[DU].value + oU[NU].value + oU[XU].value, mU = yU ? "Tier 5" : CU <= 4 ? "Tier 1" : CU <= 8 ? "Tier 2" : CU <= 14 ? "Tier 3" : CU <= 22 ? "Tier 4" : "Tier 5", kU = [];
        1 !== ZU && kU.push(`${cU(ZU-1)} damage`);
        1 !== rU && kU.push(`${SU(1/rU-1)} faster strikes`);
        1 !== YU && kU.push(`${cU(YU-1)} knockback`);
        IU > 0 && kU.push(`+${IU} reach`);
        GU > 0 && kU.push(`${SU(GU)} less damage taken while held`);
        const sU = [];
        for (const OU of Object.keys(hU)) sU.push(`${lU[OU].name}: ${lU[OU].describe(hU[OU])}`);
        null !== VU && sU.push(`${JU[VU].name}: ${JU[VU].description}`);
        return kU.push(...sU), {
          id: fU(UU),
          parts: UU,
          baseSword: oU[DU].baseSword,
          displayName: iU,
          lore: gU,
          properties: kU,
          effects: sU,
          named: yU,
          damageMultiplier: ZU,
          cooldownMultiplier: rU,
          knockbackMultiplier: YU,
          reachBonus: IU,
          damageReduction: GU,
          traits: hU,
          ability: VU,
          coalCost: QU,
          enchantmentTier: mU,
          powerMultiplier: LU(ZU / rU)
        }
      }(nU, null !== (jU = eU[FU]) && void 0 !== jU ? jU : {});
      return eU === WU && HU.set(FU, aU), aU
    }

    function RU(UU, jU) {
      return "Blade" === jU ? UU.blade : "Guard" === jU ? UU.guard : UU.handle
    }

    function LU(UU) {
      return Math.round(100 * UU) / 100
    }

    function SU(UU) {
      return `${Math.round(100*UU)}%`
    }

    function cU(UU) {
      return `${UU>=0?"+":""}${SU(UU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);