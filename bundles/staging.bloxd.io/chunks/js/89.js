export const id = 89;
export const ids = [89];
export const modules = {
  38507: (XX, RX, CX) => {
    if (CX.d(RX, {
        e: () => iX,
        i: () => aX,
        m: () => AX,
        o: () => nX,
        r: () => jX,
        s: () => bX
      }), 47 == CX.j) var fX = CX(38513);
    const aX = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      nX = ["Blade", "Guard", "Handle"],
      AX = {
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
      oX = 4,
      iX = "Coal",
      LX = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      cX = 1.15,
      dX = 1.35,
      hX = .06,
      PX = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: XX => `${WX(.06*XX)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: XX => `Mobs you slay drop ${Math.round(4*XX)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: XX => `${WX(.12*XX)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: XX => `+${WX(.2*XX)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: XX => `${WX(.15*XX)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: XX => `Heal ${WX(.06*XX)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: XX => `${WX(.1*XX)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      GX = {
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
      NX = 47 == CX.j ? fX.c : null,
      eX = "skyblock:forged:";

    function bX(XX, RX) {
      return `${XX} ${RX}`
    }
    aX.flatMap((XX => nX.map((RX => bX(XX, RX)))));

    function QX(XX) {
      let {
        blade: RX,
        guard: CX,
        handle: fX
      } = XX;
      return `${eX}${RX.toLowerCase()}-${CX.toLowerCase()}-${fX.toLowerCase()}`
    }

    function TX(XX) {
      if (! function(XX) {
          return "string" === typeof XX && XX.startsWith(eX)
        }(XX)) return null;
      const RX = XX.slice(eX.length).split("-").map((XX => aX.find((RX => RX.toLowerCase() === XX))));
      return 3 !== RX.length || RX.includes(void 0) ? null : {
        blade: RX[0],
        guard: RX[1],
        handle: RX[2]
      }
    }
    const uX = new Map;

    function jX(XX) {
      var RX;
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NX;
      const fX = "string" === typeof XX ? TX(XX) : XX;
      if (null === fX) return null;
      const aX = QX(fX),
        iX = CX === NX ? uX.get(aX) : void 0;
      if (void 0 !== iX) return iX;
      const eX = function(XX, RX) {
        var CX, fX, aX, iX, NX, eX, bX, TX, uX;
        const {
          blade: jX,
          guard: JX,
          handle: pX
        } = XX, BX = AX, VX = jX === JX && JX === pX, MX = zX((1 + BX[jX].bladeDamage) * (VX ? 1 + hX : 1)), UX = null !== (CX = RX.damageMultiplier) && void 0 !== CX ? CX : MX, FX = null !== (fX = RX.cooldownMultiplier) && void 0 !== fX ? fX : BX[pX].handleCooldown, xX = null !== (aX = RX.knockbackMultiplier) && void 0 !== aX ? aX : zX(1 + BX[pX].handleKnockback), yX = null !== (iX = RX.reachBonus) && void 0 !== iX ? iX : BX[pX].handleReach, kX = null !== (NX = RX.damageReduction) && void 0 !== NX ? NX : BX[JX].guardReduction, mX = null !== (eX = RX.traits) && void 0 !== eX ? eX : function(XX) {
          const RX = {},
            CX = {};
          for (const oX of nX) {
            var fX, aX;
            const nX = AX[SX(XX, oX)].trait;
            null !== nX && (RX[nX] = (null !== (fX = RX[nX]) && void 0 !== fX ? fX : 0) + LX[oX], CX[nX] = (null !== (aX = CX[nX]) && void 0 !== aX ? aX : 0) + 1)
          }
          for (const nX of Object.keys(RX)) {
            const XX = 3 === CX[nX] ? dX : 2 === CX[nX] ? cX : 1;
            RX[nX] = zX(RX[nX] * XX)
          }
          return RX
        }(XX), vX = null !== (bX = RX.ability) && void 0 !== bX ? bX : null, KX = void 0 !== RX.name, qX = null !== (TX = RX.name) && void 0 !== TX ? TX : VX ? `Pure ${jX} Sword` : `${BX[JX].epithet} ${jX} Sword`, lX = null !== (uX = RX.lore) && void 0 !== uX ? uX : `Forged by the Forge Mother from a ${jX.toLowerCase()} blade, ${JX.toLowerCase()} guard and ${pX.toLowerCase()} handle.`, YX = function(XX) {
          let {
            blade: RX,
            guard: CX,
            handle: fX
          } = XX;
          const aX = AX;
          return oX * (aX[RX].value + aX[CX].value + aX[fX].value)
        }(XX), DX = BX[jX].value + BX[JX].value + BX[pX].value, IX = KX ? "Tier 5" : DX <= 4 ? "Tier 1" : DX <= 8 ? "Tier 2" : DX <= 14 ? "Tier 3" : DX <= 22 ? "Tier 4" : "Tier 5", wX = [];
        1 !== UX && wX.push(`${ZX(UX-1)} damage`);
        1 !== FX && wX.push(`${WX(1/FX-1)} faster strikes`);
        1 !== xX && wX.push(`${ZX(xX-1)} knockback`);
        yX > 0 && wX.push(`+${yX} reach`);
        kX > 0 && wX.push(`${WX(kX)} less damage taken while held`);
        const HX = [];
        for (const nX of Object.keys(mX)) HX.push(`${PX[nX].name}: ${PX[nX].describe(mX[nX])}`);
        null !== vX && HX.push(`${GX[vX].name}: ${GX[vX].description}`);
        return wX.push(...HX), {
          id: QX(XX),
          parts: XX,
          baseSword: BX[jX].baseSword,
          displayName: qX,
          lore: lX,
          properties: wX,
          effects: HX,
          named: KX,
          damageMultiplier: UX,
          cooldownMultiplier: FX,
          knockbackMultiplier: xX,
          reachBonus: yX,
          damageReduction: kX,
          traits: mX,
          ability: vX,
          coalCost: YX,
          enchantmentTier: IX,
          powerMultiplier: zX(UX / FX)
        }
      }(fX, null !== (RX = CX[aX]) && void 0 !== RX ? RX : {});
      return CX === NX && uX.set(aX, eX), eX
    }

    function SX(XX, RX) {
      return "Blade" === RX ? XX.blade : "Guard" === RX ? XX.guard : XX.handle
    }

    function zX(XX) {
      return Math.round(100 * XX) / 100
    }

    function WX(XX) {
      return `${Math.round(100*XX)}%`
    }

    function ZX(XX) {
      return `${XX>=0?"+":""}${WX(XX)}`
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);