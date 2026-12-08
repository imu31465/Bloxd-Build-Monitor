export const id = 98;
export const ids = [98];
export const modules = {
  40930: (PP, JP, RP) => {
    if (RP.d(JP, {
        c: () => lP,
        g: () => fP,
        h: () => SP,
        i: () => sP,
        j: () => nP,
        n: () => xP
      }), 51 == RP.j) var AP = RP(40934);
    const fP = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      sP = ["Blade", "Guard", "Handle"],
      SP = {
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
      GP = 4,
      lP = "Coal",
      wP = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      IP = 1.15,
      gP = 1.35,
      jP = .06,
      vP = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: PP => `${hP(.06*PP)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: PP => `Mobs you slay drop ${Math.round(4*PP)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: PP => `${hP(.12*PP)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: PP => `+${hP(.2*PP)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: PP => `${hP(.15*PP)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: PP => `Heal ${hP(.06*PP)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: PP => `${hP(.1*PP)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      yP = {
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
      zP = 51 == RP.j ? AP.b : null,
      pP = "skyblock:forged:";

    function xP(PP, JP) {
      return `${PP} ${JP}`
    }
    fP.flatMap((PP => sP.map((JP => xP(PP, JP)))));

    function LP(PP) {
      let {
        blade: JP,
        guard: RP,
        handle: AP
      } = PP;
      return `${pP}${JP.toLowerCase()}-${RP.toLowerCase()}-${AP.toLowerCase()}`
    }

    function HP(PP) {
      if (! function(PP) {
          return "string" === typeof PP && PP.startsWith(pP)
        }(PP)) return null;
      const JP = PP.slice(pP.length).split("-").map((PP => fP.find((JP => JP.toLowerCase() === PP))));
      return 3 !== JP.length || JP.includes(void 0) ? null : {
        blade: JP[0],
        guard: JP[1],
        handle: JP[2]
      }
    }
    const ZP = new Map;

    function nP(PP) {
      var JP;
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zP;
      const AP = "string" === typeof PP ? HP(PP) : PP;
      if (null === AP) return null;
      const fP = LP(AP),
        lP = RP === zP ? ZP.get(fP) : void 0;
      if (void 0 !== lP) return lP;
      const pP = function(PP, JP) {
        var RP, AP, fP, lP, zP, pP, xP, HP, ZP;
        const {
          blade: nP,
          guard: YP,
          handle: iP
        } = PP, WP = SP, mP = nP === YP && YP === iP, OP = TP((1 + WP[nP].bladeDamage) * (mP ? 1 + jP : 1)), rP = null !== (RP = JP.damageMultiplier) && void 0 !== RP ? RP : OP, XP = null !== (AP = JP.cooldownMultiplier) && void 0 !== AP ? AP : WP[iP].handleCooldown, oP = null !== (fP = JP.knockbackMultiplier) && void 0 !== fP ? fP : TP(1 + WP[iP].handleKnockback), NP = null !== (lP = JP.reachBonus) && void 0 !== lP ? lP : WP[iP].handleReach, cP = null !== (zP = JP.damageReduction) && void 0 !== zP ? zP : WP[YP].guardReduction, FP = null !== (pP = JP.traits) && void 0 !== pP ? pP : function(PP) {
          const JP = {},
            RP = {};
          for (const GP of sP) {
            var AP, fP;
            const sP = SP[DP(PP, GP)].trait;
            null !== sP && (JP[sP] = (null !== (AP = JP[sP]) && void 0 !== AP ? AP : 0) + wP[GP], RP[sP] = (null !== (fP = RP[sP]) && void 0 !== fP ? fP : 0) + 1)
          }
          for (const sP of Object.keys(JP)) {
            const PP = 3 === RP[sP] ? gP : 2 === RP[sP] ? IP : 1;
            JP[sP] = TP(JP[sP] * PP)
          }
          return JP
        }(PP), kP = null !== (xP = JP.ability) && void 0 !== xP ? xP : null, qP = void 0 !== JP.name, eP = null !== (HP = JP.name) && void 0 !== HP ? HP : mP ? `Pure ${nP} Sword` : `${WP[YP].epithet} ${nP} Sword`, dP = null !== (ZP = JP.lore) && void 0 !== ZP ? ZP : `Forged by the Forge Mother from a ${nP.toLowerCase()} blade, ${YP.toLowerCase()} guard and ${iP.toLowerCase()} handle.`, KP = function(PP) {
          let {
            blade: JP,
            guard: RP,
            handle: AP
          } = PP;
          const fP = SP;
          return GP * (fP[JP].value + fP[RP].value + fP[AP].value)
        }(PP), BP = WP[nP].value + WP[YP].value + WP[iP].value, QP = qP ? "Tier 5" : BP <= 4 ? "Tier 1" : BP <= 8 ? "Tier 2" : BP <= 14 ? "Tier 3" : BP <= 22 ? "Tier 4" : "Tier 5", CP = [];
        1 !== rP && CP.push(`${aP(rP-1)} damage`);
        1 !== XP && CP.push(`${hP(1/XP-1)} faster strikes`);
        1 !== oP && CP.push(`${aP(oP-1)} knockback`);
        NP > 0 && CP.push(`+${NP} reach`);
        cP > 0 && CP.push(`${hP(cP)} less damage taken while held`);
        const MP = [];
        for (const sP of Object.keys(FP)) MP.push(`${vP[sP].name}: ${vP[sP].describe(FP[sP])}`);
        null !== kP && MP.push(`${yP[kP].name}: ${yP[kP].description}`);
        return CP.push(...MP), {
          id: LP(PP),
          parts: PP,
          baseSword: WP[nP].baseSword,
          displayName: eP,
          lore: dP,
          properties: CP,
          effects: MP,
          named: qP,
          damageMultiplier: rP,
          cooldownMultiplier: XP,
          knockbackMultiplier: oP,
          reachBonus: NP,
          damageReduction: cP,
          traits: FP,
          ability: kP,
          coalCost: KP,
          enchantmentTier: QP,
          powerMultiplier: TP(rP / XP)
        }
      }(AP, null !== (JP = RP[fP]) && void 0 !== JP ? JP : {});
      return RP === zP && ZP.set(fP, pP), pP
    }

    function DP(PP, JP) {
      return "Blade" === JP ? PP.blade : "Guard" === JP ? PP.guard : PP.handle
    }

    function TP(PP) {
      return Math.round(100 * PP) / 100
    }

    function hP(PP) {
      return `${Math.round(100*PP)}%`
    }

    function aP(PP) {
      return `${PP>=0?"+":""}${hP(PP)}`
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);