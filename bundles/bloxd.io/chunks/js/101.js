export const id = 101;
export const ids = [101];
export const modules = {
  41979: (OO, yO, EO) => {
    if (EO.d(yO, {
        d: () => BO,
        e: () => LO,
        f: () => nO,
        j: () => zO,
        n: () => cO,
        r: () => DO
      }), 52 == EO.j) var kO = EO(41987);
    const LO = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      zO = ["Blade", "Guard", "Handle"],
      nO = {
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
      dO = 4,
      BO = "Coal",
      HO = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      QO = 1.15,
      hO = 1.35,
      VO = .06,
      tO = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: OO => `${GO(.06*OO)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: OO => `Mobs you slay drop ${Math.round(4*OO)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: OO => `${GO(.12*OO)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: OO => `+${GO(.2*OO)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: OO => `${GO(.15*OO)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: OO => `Heal ${GO(.06*OO)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: OO => `${GO(.1*OO)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      gO = {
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
      wO = 52 == EO.j ? kO.e : null,
      bO = "skyblock:forged:";

    function DO(OO, yO) {
      return `${OO} ${yO}`
    }
    LO.flatMap((OO => zO.map((yO => DO(OO, yO)))));

    function UO(OO) {
      let {
        blade: yO,
        guard: EO,
        handle: kO
      } = OO;
      return `${bO}${yO.toLowerCase()}-${EO.toLowerCase()}-${kO.toLowerCase()}`
    }

    function RO(OO) {
      if (! function(OO) {
          return "string" === typeof OO && OO.startsWith(bO)
        }(OO)) return null;
      const yO = OO.slice(bO.length).split("-").map((OO => LO.find((yO => yO.toLowerCase() === OO))));
      return 3 !== yO.length || yO.includes(void 0) ? null : {
        blade: yO[0],
        guard: yO[1],
        handle: yO[2]
      }
    }
    const KO = new Map;

    function cO(OO) {
      var yO;
      let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO;
      const kO = "string" === typeof OO ? RO(OO) : OO;
      if (null === kO) return null;
      const LO = UO(kO),
        BO = EO === wO ? KO.get(LO) : void 0;
      if (void 0 !== BO) return BO;
      const bO = function(OO, yO) {
        var EO, kO, LO, BO, wO, bO, DO, RO, KO;
        const {
          blade: cO,
          guard: vO,
          handle: JO
        } = OO, pO = nO, mO = cO === vO && vO === JO, jO = fO((1 + pO[cO].bladeDamage) * (mO ? 1 + VO : 1)), sO = null !== (EO = yO.damageMultiplier) && void 0 !== EO ? EO : jO, oO = null !== (kO = yO.cooldownMultiplier) && void 0 !== kO ? kO : pO[JO].handleCooldown, iO = null !== (LO = yO.knockbackMultiplier) && void 0 !== LO ? LO : fO(1 + pO[JO].handleKnockback), lO = null !== (BO = yO.reachBonus) && void 0 !== BO ? BO : pO[JO].handleReach, TO = null !== (wO = yO.damageReduction) && void 0 !== wO ? wO : pO[vO].guardReduction, uO = null !== (bO = yO.traits) && void 0 !== bO ? bO : function(OO) {
          const yO = {},
            EO = {};
          for (const dO of zO) {
            var kO, LO;
            const zO = nO[FO(OO, dO)].trait;
            null !== zO && (yO[zO] = (null !== (kO = yO[zO]) && void 0 !== kO ? kO : 0) + HO[dO], EO[zO] = (null !== (LO = EO[zO]) && void 0 !== LO ? LO : 0) + 1)
          }
          for (const zO of Object.keys(yO)) {
            const OO = 3 === EO[zO] ? hO : 2 === EO[zO] ? QO : 1;
            yO[zO] = fO(yO[zO] * OO)
          }
          return yO
        }(OO), qO = null !== (DO = yO.ability) && void 0 !== DO ? DO : null, xO = void 0 !== yO.name, NO = null !== (RO = yO.name) && void 0 !== RO ? RO : mO ? `Pure ${cO} Sword` : `${pO[vO].epithet} ${cO} Sword`, IO = null !== (KO = yO.lore) && void 0 !== KO ? KO : `Forged by the Forge Mother from a ${cO.toLowerCase()} blade, ${vO.toLowerCase()} guard and ${JO.toLowerCase()} handle.`, YO = function(OO) {
          let {
            blade: yO,
            guard: EO,
            handle: kO
          } = OO;
          const LO = nO;
          return dO * (LO[yO].value + LO[EO].value + LO[kO].value)
        }(OO), XO = pO[cO].value + pO[vO].value + pO[JO].value, aO = xO ? "Tier 5" : XO <= 4 ? "Tier 1" : XO <= 8 ? "Tier 2" : XO <= 14 ? "Tier 3" : XO <= 22 ? "Tier 4" : "Tier 5", CO = [];
        1 !== sO && CO.push(`${ZO(sO-1)} damage`);
        1 !== oO && CO.push(`${GO(1/oO-1)} faster strikes`);
        1 !== iO && CO.push(`${ZO(iO-1)} knockback`);
        lO > 0 && CO.push(`+${lO} reach`);
        TO > 0 && CO.push(`${GO(TO)} less damage taken while held`);
        const PO = [];
        for (const zO of Object.keys(uO)) PO.push(`${tO[zO].name}: ${tO[zO].describe(uO[zO])}`);
        null !== qO && PO.push(`${gO[qO].name}: ${gO[qO].description}`);
        return CO.push(...PO), {
          id: UO(OO),
          parts: OO,
          baseSword: pO[cO].baseSword,
          displayName: NO,
          lore: IO,
          properties: CO,
          effects: PO,
          named: xO,
          damageMultiplier: sO,
          cooldownMultiplier: oO,
          knockbackMultiplier: iO,
          reachBonus: lO,
          damageReduction: TO,
          traits: uO,
          ability: qO,
          coalCost: YO,
          enchantmentTier: aO,
          powerMultiplier: fO(sO / oO)
        }
      }(kO, null !== (yO = EO[LO]) && void 0 !== yO ? yO : {});
      return EO === wO && KO.set(LO, bO), bO
    }

    function FO(OO, yO) {
      return "Blade" === yO ? OO.blade : "Guard" === yO ? OO.guard : OO.handle
    }

    function fO(OO) {
      return Math.round(100 * OO) / 100
    }

    function GO(OO) {
      return `${Math.round(100*OO)}%`
    }

    function ZO(OO) {
      return `${OO>=0?"+":""}${GO(OO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);