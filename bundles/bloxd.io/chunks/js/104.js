export const id = 104;
export const ids = [104];
export const modules = {
  42762: (DD, JD, FD) => {
    if (FD.d(JD, {
        d: () => uD,
        h: () => sD,
        j: () => xD,
        n: () => UD,
        q: () => fD,
        u: () => GD
      }), 55 == FD.j) var kD = FD(42765);
    const sD = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      UD = ["Blade", "Guard", "Handle"],
      xD = {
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
      dD = 4,
      uD = "Coal",
      pD = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      zD = 1.15,
      jD = 1.35,
      tD = .06,
      eD = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: DD => `${ID(.06*DD)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: DD => `Mobs you slay drop ${Math.round(4*DD)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: DD => `${ID(.12*DD)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: DD => `+${ID(.2*DD)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: DD => `${ID(.15*DD)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: DD => `Heal ${ID(.06*DD)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: DD => `${ID(.1*DD)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      yD = {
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
      hD = 55 == FD.j ? kD.e : null,
      rD = "skyblock:forged:";

    function GD(DD, JD) {
      return `${DD} ${JD}`
    }
    sD.flatMap((DD => UD.map((JD => GD(DD, JD)))));

    function BD(DD) {
      let {
        blade: JD,
        guard: FD,
        handle: kD
      } = DD;
      return `${rD}${JD.toLowerCase()}-${FD.toLowerCase()}-${kD.toLowerCase()}`
    }

    function LD(DD) {
      if (! function(DD) {
          return "string" === typeof DD && DD.startsWith(rD)
        }(DD)) return null;
      const JD = DD.slice(rD.length).split("-").map((DD => sD.find((JD => JD.toLowerCase() === DD))));
      return 3 !== JD.length || JD.includes(void 0) ? null : {
        blade: JD[0],
        guard: JD[1],
        handle: JD[2]
      }
    }
    const SD = new Map;

    function fD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hD;
      const kD = "string" === typeof DD ? LD(DD) : DD;
      if (null === kD) return null;
      const sD = BD(kD),
        uD = FD === hD ? SD.get(sD) : void 0;
      if (void 0 !== uD) return uD;
      const rD = function(DD, JD) {
        var FD, kD, sD, uD, hD, rD, GD, LD, SD;
        const {
          blade: fD,
          guard: CD,
          handle: ZD
        } = DD, VD = xD, bD = fD === CD && CD === ZD, TD = qD((1 + VD[fD].bladeDamage) * (bD ? 1 + tD : 1)), iD = null !== (FD = JD.damageMultiplier) && void 0 !== FD ? FD : TD, mD = null !== (kD = JD.cooldownMultiplier) && void 0 !== kD ? kD : VD[ZD].handleCooldown, KD = null !== (sD = JD.knockbackMultiplier) && void 0 !== sD ? sD : qD(1 + VD[ZD].handleKnockback), ED = null !== (uD = JD.reachBonus) && void 0 !== uD ? uD : VD[ZD].handleReach, YD = null !== (hD = JD.damageReduction) && void 0 !== hD ? hD : VD[CD].guardReduction, MD = null !== (rD = JD.traits) && void 0 !== rD ? rD : function(DD) {
          const JD = {},
            FD = {};
          for (const dD of UD) {
            var kD, sD;
            const UD = xD[nD(DD, dD)].trait;
            null !== UD && (JD[UD] = (null !== (kD = JD[UD]) && void 0 !== kD ? kD : 0) + pD[dD], FD[UD] = (null !== (sD = FD[UD]) && void 0 !== sD ? sD : 0) + 1)
          }
          for (const UD of Object.keys(JD)) {
            const DD = 3 === FD[UD] ? jD : 2 === FD[UD] ? zD : 1;
            JD[UD] = qD(JD[UD] * DD)
          }
          return JD
        }(DD), ND = null !== (GD = JD.ability) && void 0 !== GD ? GD : null, aD = void 0 !== JD.name, RD = null !== (LD = JD.name) && void 0 !== LD ? LD : bD ? `Pure ${fD} Sword` : `${VD[CD].epithet} ${fD} Sword`, HD = null !== (SD = JD.lore) && void 0 !== SD ? SD : `Forged by the Forge Mother from a ${fD.toLowerCase()} blade, ${CD.toLowerCase()} guard and ${ZD.toLowerCase()} handle.`, oD = function(DD) {
          let {
            blade: JD,
            guard: FD,
            handle: kD
          } = DD;
          const sD = xD;
          return dD * (sD[JD].value + sD[FD].value + sD[kD].value)
        }(DD), gD = VD[fD].value + VD[CD].value + VD[ZD].value, vD = aD ? "Tier 5" : gD <= 4 ? "Tier 1" : gD <= 8 ? "Tier 2" : gD <= 14 ? "Tier 3" : gD <= 22 ? "Tier 4" : "Tier 5", PD = [];
        1 !== iD && PD.push(`${cD(iD-1)} damage`);
        1 !== mD && PD.push(`${ID(1/mD-1)} faster strikes`);
        1 !== KD && PD.push(`${cD(KD-1)} knockback`);
        ED > 0 && PD.push(`+${ED} reach`);
        YD > 0 && PD.push(`${ID(YD)} less damage taken while held`);
        const lD = [];
        for (const UD of Object.keys(MD)) lD.push(`${eD[UD].name}: ${eD[UD].describe(MD[UD])}`);
        null !== ND && lD.push(`${yD[ND].name}: ${yD[ND].description}`);
        return PD.push(...lD), {
          id: BD(DD),
          parts: DD,
          baseSword: VD[fD].baseSword,
          displayName: RD,
          lore: HD,
          properties: PD,
          effects: lD,
          named: aD,
          damageMultiplier: iD,
          cooldownMultiplier: mD,
          knockbackMultiplier: KD,
          reachBonus: ED,
          damageReduction: YD,
          traits: MD,
          ability: ND,
          coalCost: oD,
          enchantmentTier: vD,
          powerMultiplier: qD(iD / mD)
        }
      }(kD, null !== (JD = FD[sD]) && void 0 !== JD ? JD : {});
      return FD === hD && SD.set(sD, rD), rD
    }

    function nD(DD, JD) {
      return "Blade" === JD ? DD.blade : "Guard" === JD ? DD.guard : DD.handle
    }

    function qD(DD) {
      return Math.round(100 * DD) / 100
    }

    function ID(DD) {
      return `${Math.round(100*DD)}%`
    }

    function cD(DD) {
      return `${DD>=0?"+":""}${ID(DD)}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);