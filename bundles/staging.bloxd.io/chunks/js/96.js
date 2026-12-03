export const id = 96;
export const ids = [96];
export const modules = {
  40354: (UU, uU, FU) => {
    if (FU.d(uU, {
        e: () => NU,
        i: () => aU,
        m: () => pU,
        q: () => gU,
        r: () => iU,
        t: () => bU
      }), 51 == FU.j) var tU = FU(40361);
    const aU = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      gU = ["Blade", "Guard", "Handle"],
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
      nU = 4,
      NU = "Coal",
      dU = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      AU = 1.15,
      oU = 1.35,
      WU = .06,
      KU = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: UU => `${PU(.06*UU)} less damage taken`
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
          describe: UU => `${PU(.12*UU)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: UU => `+${PU(.2*UU)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: UU => `${PU(.15*UU)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: UU => `Heal ${PU(.06*UU)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: UU => `${PU(.1*UU)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      xU = {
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
      LU = 51 == FU.j ? tU.c : null,
      eU = "skyblock:forged:";

    function bU(UU, uU) {
      return `${UU} ${uU}`
    }
    aU.flatMap((UU => gU.map((uU => bU(UU, uU)))));

    function qU(UU) {
      let {
        blade: uU,
        guard: FU,
        handle: tU
      } = UU;
      return `${eU}${uU.toLowerCase()}-${FU.toLowerCase()}-${tU.toLowerCase()}`
    }

    function CU(UU) {
      if (! function(UU) {
          return "string" === typeof UU && UU.startsWith(eU)
        }(UU)) return null;
      const uU = UU.slice(eU.length).split("-").map((UU => aU.find((uU => uU.toLowerCase() === UU))));
      return 3 !== uU.length || uU.includes(void 0) ? null : {
        blade: uU[0],
        guard: uU[1],
        handle: uU[2]
      }
    }
    const vU = new Map;

    function iU(UU) {
      var uU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LU;
      const tU = "string" === typeof UU ? CU(UU) : UU;
      if (null === tU) return null;
      const aU = qU(tU),
        NU = FU === LU ? vU.get(aU) : void 0;
      if (void 0 !== NU) return NU;
      const eU = function(UU, uU) {
        var FU, tU, aU, NU, LU, eU, bU, CU, vU;
        const {
          blade: iU,
          guard: EU,
          handle: yU
        } = UU, cU = pU, zU = iU === EU && EU === yU, JU = GU((1 + cU[iU].bladeDamage) * (zU ? 1 + WU : 1)), SU = null !== (FU = uU.damageMultiplier) && void 0 !== FU ? FU : JU, ZU = null !== (tU = uU.cooldownMultiplier) && void 0 !== tU ? tU : cU[yU].handleCooldown, jU = null !== (aU = uU.knockbackMultiplier) && void 0 !== aU ? aU : GU(1 + cU[yU].handleKnockback), QU = null !== (NU = uU.reachBonus) && void 0 !== NU ? NU : cU[yU].handleReach, rU = null !== (LU = uU.damageReduction) && void 0 !== LU ? LU : cU[EU].guardReduction, IU = null !== (eU = uU.traits) && void 0 !== eU ? eU : function(UU) {
          const uU = {},
            FU = {};
          for (const nU of gU) {
            var tU, aU;
            const gU = pU[sU(UU, nU)].trait;
            null !== gU && (uU[gU] = (null !== (tU = uU[gU]) && void 0 !== tU ? tU : 0) + dU[nU], FU[gU] = (null !== (aU = FU[gU]) && void 0 !== aU ? aU : 0) + 1)
          }
          for (const gU of Object.keys(uU)) {
            const UU = 3 === FU[gU] ? oU : 2 === FU[gU] ? AU : 1;
            uU[gU] = GU(uU[gU] * UU)
          }
          return uU
        }(UU), kU = null !== (bU = uU.ability) && void 0 !== bU ? bU : null, BU = void 0 !== uU.name, MU = null !== (CU = uU.name) && void 0 !== CU ? CU : zU ? `Pure ${iU} Sword` : `${cU[EU].epithet} ${iU} Sword`, XU = null !== (vU = uU.lore) && void 0 !== vU ? vU : `Forged by the Forge Mother from a ${iU.toLowerCase()} blade, ${EU.toLowerCase()} guard and ${yU.toLowerCase()} handle.`, RU = function(UU) {
          let {
            blade: uU,
            guard: FU,
            handle: tU
          } = UU;
          const aU = pU;
          return nU * (aU[uU].value + aU[FU].value + aU[tU].value)
        }(UU), fU = cU[iU].value + cU[EU].value + cU[yU].value, lU = BU ? "Tier 5" : fU <= 4 ? "Tier 1" : fU <= 8 ? "Tier 2" : fU <= 14 ? "Tier 3" : fU <= 22 ? "Tier 4" : "Tier 5", OU = [];
        1 !== SU && OU.push(`${hU(SU-1)} damage`);
        1 !== ZU && OU.push(`${PU(1/ZU-1)} faster strikes`);
        1 !== jU && OU.push(`${hU(jU-1)} knockback`);
        QU > 0 && OU.push(`+${QU} reach`);
        rU > 0 && OU.push(`${PU(rU)} less damage taken while held`);
        const TU = [];
        for (const gU of Object.keys(IU)) TU.push(`${KU[gU].name}: ${KU[gU].describe(IU[gU])}`);
        null !== kU && TU.push(`${xU[kU].name}: ${xU[kU].description}`);
        return OU.push(...TU), {
          id: qU(UU),
          parts: UU,
          baseSword: cU[iU].baseSword,
          displayName: MU,
          lore: XU,
          properties: OU,
          effects: TU,
          named: BU,
          damageMultiplier: SU,
          cooldownMultiplier: ZU,
          knockbackMultiplier: jU,
          reachBonus: QU,
          damageReduction: rU,
          traits: IU,
          ability: kU,
          coalCost: RU,
          enchantmentTier: lU,
          powerMultiplier: GU(SU / ZU)
        }
      }(tU, null !== (uU = FU[aU]) && void 0 !== uU ? uU : {});
      return FU === LU && vU.set(aU, eU), eU
    }

    function sU(UU, uU) {
      return "Blade" === uU ? UU.blade : "Guard" === uU ? UU.guard : UU.handle
    }

    function GU(UU) {
      return Math.round(100 * UU) / 100
    }

    function PU(UU) {
      return `${Math.round(100*UU)}%`
    }

    function hU(UU) {
      return `${UU>=0?"+":""}${PU(UU)}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);