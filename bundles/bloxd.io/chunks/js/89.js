export const id = 89;
export const ids = [89];
export const modules = {
  38551: (JJ, ZJ, cJ) => {
    if (cJ.d(ZJ, {
        e: () => xJ,
        g: () => sJ,
        h: () => WJ,
        i: () => nJ,
        k: () => wJ,
        o: () => pJ
      }), 47 == cJ.j) var eJ = cJ(38556);
    const sJ = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      nJ = ["Blade", "Guard", "Handle"],
      WJ = {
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
      PJ = 4,
      xJ = "Coal",
      FJ = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      iJ = 1.15,
      hJ = 1.35,
      SJ = .06,
      RJ = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: JJ => `${bJ(.06*JJ)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: JJ => `Mobs you slay drop ${Math.round(4*JJ)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: JJ => `${bJ(.12*JJ)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: JJ => `+${bJ(.2*JJ)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: JJ => `${bJ(.15*JJ)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: JJ => `Heal ${bJ(.06*JJ)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: JJ => `${bJ(.1*JJ)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      CJ = {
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
      tJ = 47 == cJ.j ? eJ.d : null,
      gJ = "skyblock:forged:";

    function pJ(JJ, ZJ) {
      return `${JJ} ${ZJ}`
    }
    sJ.flatMap((JJ => nJ.map((ZJ => pJ(JJ, ZJ)))));

    function qJ(JJ) {
      let {
        blade: ZJ,
        guard: cJ,
        handle: eJ
      } = JJ;
      return `${gJ}${ZJ.toLowerCase()}-${cJ.toLowerCase()}-${eJ.toLowerCase()}`
    }

    function jJ(JJ) {
      if (! function(JJ) {
          return "string" === typeof JJ && JJ.startsWith(gJ)
        }(JJ)) return null;
      const ZJ = JJ.slice(gJ.length).split("-").map((JJ => sJ.find((ZJ => ZJ.toLowerCase() === JJ))));
      return 3 !== ZJ.length || ZJ.includes(void 0) ? null : {
        blade: ZJ[0],
        guard: ZJ[1],
        handle: ZJ[2]
      }
    }
    const IJ = new Map;

    function wJ(JJ) {
      var ZJ;
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tJ;
      const eJ = "string" === typeof JJ ? jJ(JJ) : JJ;
      if (null === eJ) return null;
      const sJ = qJ(eJ),
        xJ = cJ === tJ ? IJ.get(sJ) : void 0;
      if (void 0 !== xJ) return xJ;
      const gJ = function(JJ, ZJ) {
        var cJ, eJ, sJ, xJ, tJ, gJ, pJ, jJ, IJ;
        const {
          blade: wJ,
          guard: HJ,
          handle: aJ
        } = JJ, vJ = WJ, zJ = wJ === HJ && HJ === aJ, QJ = AJ((1 + vJ[wJ].bladeDamage) * (zJ ? 1 + SJ : 1)), VJ = null !== (cJ = ZJ.damageMultiplier) && void 0 !== cJ ? cJ : QJ, GJ = null !== (eJ = ZJ.cooldownMultiplier) && void 0 !== eJ ? eJ : vJ[aJ].handleCooldown, kJ = null !== (sJ = ZJ.knockbackMultiplier) && void 0 !== sJ ? sJ : AJ(1 + vJ[aJ].handleKnockback), dJ = null !== (xJ = ZJ.reachBonus) && void 0 !== xJ ? xJ : vJ[aJ].handleReach, MJ = null !== (tJ = ZJ.damageReduction) && void 0 !== tJ ? tJ : vJ[HJ].guardReduction, YJ = null !== (gJ = ZJ.traits) && void 0 !== gJ ? gJ : function(JJ) {
          const ZJ = {},
            cJ = {};
          for (const PJ of nJ) {
            var eJ, sJ;
            const nJ = WJ[LJ(JJ, PJ)].trait;
            null !== nJ && (ZJ[nJ] = (null !== (eJ = ZJ[nJ]) && void 0 !== eJ ? eJ : 0) + FJ[PJ], cJ[nJ] = (null !== (sJ = cJ[nJ]) && void 0 !== sJ ? sJ : 0) + 1)
          }
          for (const nJ of Object.keys(ZJ)) {
            const JJ = 3 === cJ[nJ] ? hJ : 2 === cJ[nJ] ? iJ : 1;
            ZJ[nJ] = AJ(ZJ[nJ] * JJ)
          }
          return ZJ
        }(JJ), uJ = null !== (pJ = ZJ.ability) && void 0 !== pJ ? pJ : null, OJ = void 0 !== ZJ.name, KJ = null !== (jJ = ZJ.name) && void 0 !== jJ ? jJ : zJ ? `Pure ${wJ} Sword` : `${vJ[HJ].epithet} ${wJ} Sword`, lJ = null !== (IJ = ZJ.lore) && void 0 !== IJ ? IJ : `Forged by the Forge Mother from a ${wJ.toLowerCase()} blade, ${HJ.toLowerCase()} guard and ${aJ.toLowerCase()} handle.`, NJ = function(JJ) {
          let {
            blade: ZJ,
            guard: cJ,
            handle: eJ
          } = JJ;
          const sJ = WJ;
          return PJ * (sJ[ZJ].value + sJ[cJ].value + sJ[eJ].value)
        }(JJ), yJ = vJ[wJ].value + vJ[HJ].value + vJ[aJ].value, DJ = OJ ? "Tier 5" : yJ <= 4 ? "Tier 1" : yJ <= 8 ? "Tier 2" : yJ <= 14 ? "Tier 3" : yJ <= 22 ? "Tier 4" : "Tier 5", BJ = [];
        1 !== VJ && BJ.push(`${EJ(VJ-1)} damage`);
        1 !== GJ && BJ.push(`${bJ(1/GJ-1)} faster strikes`);
        1 !== kJ && BJ.push(`${EJ(kJ-1)} knockback`);
        dJ > 0 && BJ.push(`+${dJ} reach`);
        MJ > 0 && BJ.push(`${bJ(MJ)} less damage taken while held`);
        const rJ = [];
        for (const nJ of Object.keys(YJ)) rJ.push(`${RJ[nJ].name}: ${RJ[nJ].describe(YJ[nJ])}`);
        null !== uJ && rJ.push(`${CJ[uJ].name}: ${CJ[uJ].description}`);
        return BJ.push(...rJ), {
          id: qJ(JJ),
          parts: JJ,
          baseSword: vJ[wJ].baseSword,
          displayName: KJ,
          lore: lJ,
          properties: BJ,
          effects: rJ,
          named: OJ,
          damageMultiplier: VJ,
          cooldownMultiplier: GJ,
          knockbackMultiplier: kJ,
          reachBonus: dJ,
          damageReduction: MJ,
          traits: YJ,
          ability: uJ,
          coalCost: NJ,
          enchantmentTier: DJ,
          powerMultiplier: AJ(VJ / GJ)
        }
      }(eJ, null !== (ZJ = cJ[sJ]) && void 0 !== ZJ ? ZJ : {});
      return cJ === tJ && IJ.set(sJ, gJ), gJ
    }

    function LJ(JJ, ZJ) {
      return "Blade" === ZJ ? JJ.blade : "Guard" === ZJ ? JJ.guard : JJ.handle
    }

    function AJ(JJ) {
      return Math.round(100 * JJ) / 100
    }

    function bJ(JJ) {
      return `${Math.round(100*JJ)}%`
    }

    function EJ(JJ) {
      return `${JJ>=0?"+":""}${bJ(JJ)}`
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);