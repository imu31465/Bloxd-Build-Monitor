export const id = 93;
export const ids = [93];
export const modules = {
  39942: (VV, XV, PV) => {
    if (PV.d(XV, {
        d: () => gV,
        e: () => pV,
        g: () => IV,
        h: () => fV,
        i: () => UV,
        m: () => nV
      }), 50 == PV.j) var tV = PV(39948);
    const pV = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      fV = ["Blade", "Guard", "Handle"],
      IV = {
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
      SV = 4,
      gV = "Coal",
      jV = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      ZV = 1.15,
      cV = 1.35,
      bV = .06,
      kV = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: VV => `${EV(.06*VV)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: VV => `Mobs you slay drop ${Math.round(4*VV)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: VV => `${EV(.12*VV)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: VV => `+${EV(.2*VV)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: VV => `${EV(.15*VV)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: VV => `Heal ${EV(.06*VV)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: VV => `${EV(.1*VV)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      LV = {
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
      TV = 50 == PV.j ? tV.e : null,
      wV = "skyblock:forged:";

    function nV(VV, XV) {
      return `${VV} ${XV}`
    }
    pV.flatMap((VV => fV.map((XV => nV(VV, XV)))));

    function eV(VV) {
      let {
        blade: XV,
        guard: PV,
        handle: tV
      } = VV;
      return `${wV}${XV.toLowerCase()}-${PV.toLowerCase()}-${tV.toLowerCase()}`
    }

    function sV(VV) {
      if (! function(VV) {
          return "string" === typeof VV && VV.startsWith(wV)
        }(VV)) return null;
      const XV = VV.slice(wV.length).split("-").map((VV => pV.find((XV => XV.toLowerCase() === VV))));
      return 3 !== XV.length || XV.includes(void 0) ? null : {
        blade: XV[0],
        guard: XV[1],
        handle: XV[2]
      }
    }
    const YV = new Map;

    function UV(VV) {
      var XV;
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TV;
      const tV = "string" === typeof VV ? sV(VV) : VV;
      if (null === tV) return null;
      const pV = eV(tV),
        gV = PV === TV ? YV.get(pV) : void 0;
      if (void 0 !== gV) return gV;
      const wV = function(VV, XV) {
        var PV, tV, pV, gV, TV, wV, nV, sV, YV;
        const {
          blade: UV,
          guard: FV,
          handle: KV
        } = VV, rV = IV, WV = UV === FV && FV === KV, dV = lV((1 + rV[UV].bladeDamage) * (WV ? 1 + bV : 1)), aV = null !== (PV = XV.damageMultiplier) && void 0 !== PV ? PV : dV, iV = null !== (tV = XV.cooldownMultiplier) && void 0 !== tV ? tV : rV[KV].handleCooldown, zV = null !== (pV = XV.knockbackMultiplier) && void 0 !== pV ? pV : lV(1 + rV[KV].handleKnockback), uV = null !== (gV = XV.reachBonus) && void 0 !== gV ? gV : rV[KV].handleReach, vV = null !== (TV = XV.damageReduction) && void 0 !== TV ? TV : rV[FV].guardReduction, DV = null !== (wV = XV.traits) && void 0 !== wV ? wV : function(VV) {
          const XV = {},
            PV = {};
          for (const SV of fV) {
            var tV, pV;
            const fV = IV[CV(VV, SV)].trait;
            null !== fV && (XV[fV] = (null !== (tV = XV[fV]) && void 0 !== tV ? tV : 0) + jV[SV], PV[fV] = (null !== (pV = PV[fV]) && void 0 !== pV ? pV : 0) + 1)
          }
          for (const fV of Object.keys(XV)) {
            const VV = 3 === PV[fV] ? cV : 2 === PV[fV] ? ZV : 1;
            XV[fV] = lV(XV[fV] * VV)
          }
          return XV
        }(VV), BV = null !== (nV = XV.ability) && void 0 !== nV ? nV : null, QV = void 0 !== XV.name, oV = null !== (sV = XV.name) && void 0 !== sV ? sV : WV ? `Pure ${UV} Sword` : `${rV[FV].epithet} ${UV} Sword`, hV = null !== (YV = XV.lore) && void 0 !== YV ? YV : `Forged by the Forge Mother from a ${UV.toLowerCase()} blade, ${FV.toLowerCase()} guard and ${KV.toLowerCase()} handle.`, qV = function(VV) {
          let {
            blade: XV,
            guard: PV,
            handle: tV
          } = VV;
          const pV = IV;
          return SV * (pV[XV].value + pV[PV].value + pV[tV].value)
        }(VV), GV = rV[UV].value + rV[FV].value + rV[KV].value, JV = QV ? "Tier 5" : GV <= 4 ? "Tier 1" : GV <= 8 ? "Tier 2" : GV <= 14 ? "Tier 3" : GV <= 22 ? "Tier 4" : "Tier 5", NV = [];
        1 !== aV && NV.push(`${OV(aV-1)} damage`);
        1 !== iV && NV.push(`${EV(1/iV-1)} faster strikes`);
        1 !== zV && NV.push(`${OV(zV-1)} knockback`);
        uV > 0 && NV.push(`+${uV} reach`);
        vV > 0 && NV.push(`${EV(vV)} less damage taken while held`);
        const RV = [];
        for (const fV of Object.keys(DV)) RV.push(`${kV[fV].name}: ${kV[fV].describe(DV[fV])}`);
        null !== BV && RV.push(`${LV[BV].name}: ${LV[BV].description}`);
        return NV.push(...RV), {
          id: eV(VV),
          parts: VV,
          baseSword: rV[UV].baseSword,
          displayName: oV,
          lore: hV,
          properties: NV,
          effects: RV,
          named: QV,
          damageMultiplier: aV,
          cooldownMultiplier: iV,
          knockbackMultiplier: zV,
          reachBonus: uV,
          damageReduction: vV,
          traits: DV,
          ability: BV,
          coalCost: qV,
          enchantmentTier: JV,
          powerMultiplier: lV(aV / iV)
        }
      }(tV, null !== (XV = PV[pV]) && void 0 !== XV ? XV : {});
      return PV === TV && YV.set(pV, wV), wV
    }

    function CV(VV, XV) {
      return "Blade" === XV ? VV.blade : "Guard" === XV ? VV.guard : VV.handle
    }

    function lV(VV) {
      return Math.round(100 * VV) / 100
    }

    function EV(VV) {
      return `${Math.round(100*VV)}%`
    }

    function OV(VV) {
      return `${VV>=0?"+":""}${EV(VV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);