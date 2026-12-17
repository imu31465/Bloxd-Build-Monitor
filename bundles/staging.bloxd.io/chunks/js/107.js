export const id = 107;
export const ids = [107];
export const modules = {
  9755: (OO, DO, MO) => {
    if (MO.d(DO, {
        e: () => kO,
        i: () => SO,
        m: () => IO,
        n: () => HO,
        r: () => ZO,
        u: () => XO
      }), 57 == MO.j) var TO = MO(9758);
    const SO = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      HO = ["Blade", "Guard", "Handle"],
      IO = {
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
      uO = 4,
      kO = "Coal",
      aO = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      QO = 1.15,
      LO = 1.35,
      gO = .06,
      zO = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: OO => `${sO(.06*OO)} less damage taken`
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
          describe: OO => `${sO(.12*OO)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: OO => `+${sO(.2*OO)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: OO => `${sO(.15*OO)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: OO => `Heal ${sO(.06*OO)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: OO => `${sO(.1*OO)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      EO = {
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
      PO = 57 == MO.j ? TO.e : null,
      xO = "skyblock:forged:";

    function XO(OO, DO) {
      return `${OO} ${DO}`
    }
    SO.flatMap((OO => HO.map((DO => XO(OO, DO)))));

    function pO(OO) {
      let {
        blade: DO,
        guard: MO,
        handle: TO
      } = OO;
      return `${xO}${DO.toLowerCase()}-${MO.toLowerCase()}-${TO.toLowerCase()}`
    }

    function wO(OO) {
      if (! function(OO) {
          return "string" === typeof OO && OO.startsWith(xO)
        }(OO)) return null;
      const DO = OO.slice(xO.length).split("-").map((OO => SO.find((DO => DO.toLowerCase() === OO))));
      return 3 !== DO.length || DO.includes(void 0) ? null : {
        blade: DO[0],
        guard: DO[1],
        handle: DO[2]
      }
    }
    const CO = new Map;

    function ZO(OO) {
      var DO;
      let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PO;
      const TO = "string" === typeof OO ? wO(OO) : OO;
      if (null === TO) return null;
      const SO = pO(TO),
        kO = MO === PO ? CO.get(SO) : void 0;
      if (void 0 !== kO) return kO;
      const xO = function(OO, DO) {
        var MO, TO, SO, kO, PO, xO, XO, wO, CO;
        const {
          blade: ZO,
          guard: RO,
          handle: jO
        } = OO, eO = IO, yO = ZO === RO && RO === jO, iO = UO((1 + eO[ZO].bladeDamage) * (yO ? 1 + gO : 1)), YO = null !== (MO = DO.damageMultiplier) && void 0 !== MO ? MO : iO, WO = null !== (TO = DO.cooldownMultiplier) && void 0 !== TO ? TO : eO[jO].handleCooldown, fO = null !== (SO = DO.knockbackMultiplier) && void 0 !== SO ? SO : UO(1 + eO[jO].handleKnockback), NO = null !== (kO = DO.reachBonus) && void 0 !== kO ? kO : eO[jO].handleReach, lO = null !== (PO = DO.damageReduction) && void 0 !== PO ? PO : eO[RO].guardReduction, dO = null !== (xO = DO.traits) && void 0 !== xO ? xO : function(OO) {
          const DO = {},
            MO = {};
          for (const uO of HO) {
            var TO, SO;
            const HO = IO[KO(OO, uO)].trait;
            null !== HO && (DO[HO] = (null !== (TO = DO[HO]) && void 0 !== TO ? TO : 0) + aO[uO], MO[HO] = (null !== (SO = MO[HO]) && void 0 !== SO ? SO : 0) + 1)
          }
          for (const HO of Object.keys(DO)) {
            const OO = 3 === MO[HO] ? LO : 2 === MO[HO] ? QO : 1;
            DO[HO] = UO(DO[HO] * OO)
          }
          return DO
        }(OO), qO = null !== (XO = DO.ability) && void 0 !== XO ? XO : null, hO = void 0 !== DO.name, rO = null !== (wO = DO.name) && void 0 !== wO ? wO : yO ? `Pure ${ZO} Sword` : `${eO[RO].epithet} ${ZO} Sword`, cO = null !== (CO = DO.lore) && void 0 !== CO ? CO : `Forged by the Forge Mother from a ${ZO.toLowerCase()} blade, ${RO.toLowerCase()} guard and ${jO.toLowerCase()} handle.`, JO = function(OO) {
          let {
            blade: DO,
            guard: MO,
            handle: TO
          } = OO;
          const SO = IO;
          return uO * (SO[DO].value + SO[MO].value + SO[TO].value)
        }(OO), BO = eO[ZO].value + eO[RO].value + eO[jO].value, mO = hO ? "Tier 5" : BO <= 4 ? "Tier 1" : BO <= 8 ? "Tier 2" : BO <= 14 ? "Tier 3" : BO <= 22 ? "Tier 4" : "Tier 5", FO = [];
        1 !== YO && FO.push(`${AO(YO-1)} damage`);
        1 !== WO && FO.push(`${sO(1/WO-1)} faster strikes`);
        1 !== fO && FO.push(`${AO(fO-1)} knockback`);
        NO > 0 && FO.push(`+${NO} reach`);
        lO > 0 && FO.push(`${sO(lO)} less damage taken while held`);
        const tO = [];
        for (const HO of Object.keys(dO)) tO.push(`${zO[HO].name}: ${zO[HO].describe(dO[HO])}`);
        null !== qO && tO.push(`${EO[qO].name}: ${EO[qO].description}`);
        return FO.push(...tO), {
          id: pO(OO),
          parts: OO,
          baseSword: eO[ZO].baseSword,
          displayName: rO,
          lore: cO,
          properties: FO,
          effects: tO,
          named: hO,
          damageMultiplier: YO,
          cooldownMultiplier: WO,
          knockbackMultiplier: fO,
          reachBonus: NO,
          damageReduction: lO,
          traits: dO,
          ability: qO,
          coalCost: JO,
          enchantmentTier: mO,
          powerMultiplier: UO(YO / WO)
        }
      }(TO, null !== (DO = MO[SO]) && void 0 !== DO ? DO : {});
      return MO === PO && CO.set(SO, xO), xO
    }

    function KO(OO, DO) {
      return "Blade" === DO ? OO.blade : "Guard" === DO ? OO.guard : OO.handle
    }

    function UO(OO) {
      return Math.round(100 * OO) / 100
    }

    function sO(OO) {
      return `${Math.round(100*OO)}%`
    }

    function AO(OO) {
      return `${OO>=0?"+":""}${sO(OO)}`
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);