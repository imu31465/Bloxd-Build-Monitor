export const id = 101;
export const ids = [101];
export const modules = {
  42346: (YY, QY, bY) => {
    if (bY.d(QY, {
        c: () => VY,
        d: () => HY,
        h: () => qY,
        j: () => vY,
        m: () => AY,
        o: () => KY
      }), 52 == bY.j) var lY = bY(42349);
    const HY = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      vY = ["Blade", "Guard", "Handle"],
      qY = {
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
      BY = 4,
      VY = "Coal",
      yY = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      pY = 1.15,
      ZY = 1.35,
      fY = .06,
      CY = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: YY => `${PY(.06*YY)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: YY => `Mobs you slay drop ${Math.round(4*YY)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: YY => `${PY(.12*YY)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: YY => `+${PY(.2*YY)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: YY => `${PY(.15*YY)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: YY => `Heal ${PY(.06*YY)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: YY => `${PY(.1*YY)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      oY = {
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
      FY = 52 == bY.j ? lY.d : null,
      xY = "skyblock:forged:";

    function KY(YY, QY) {
      return `${YY} ${QY}`
    }
    HY.flatMap((YY => vY.map((QY => KY(YY, QY)))));

    function eY(YY) {
      let {
        blade: QY,
        guard: bY,
        handle: lY
      } = YY;
      return `${xY}${QY.toLowerCase()}-${bY.toLowerCase()}-${lY.toLowerCase()}`
    }

    function DY(YY) {
      if (! function(YY) {
          return "string" === typeof YY && YY.startsWith(xY)
        }(YY)) return null;
      const QY = YY.slice(xY.length).split("-").map((YY => HY.find((QY => QY.toLowerCase() === YY))));
      return 3 !== QY.length || QY.includes(void 0) ? null : {
        blade: QY[0],
        guard: QY[1],
        handle: QY[2]
      }
    }
    const GY = new Map;

    function AY(YY) {
      var QY;
      let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FY;
      const lY = "string" === typeof YY ? DY(YY) : YY;
      if (null === lY) return null;
      const HY = eY(lY),
        VY = bY === FY ? GY.get(HY) : void 0;
      if (void 0 !== VY) return VY;
      const xY = function(YY, QY) {
        var bY, lY, HY, VY, FY, xY, KY, DY, GY;
        const {
          blade: AY,
          guard: jY,
          handle: cY
        } = YY, hY = qY, wY = AY === jY && jY === cY, dY = mY((1 + hY[AY].bladeDamage) * (wY ? 1 + fY : 1)), gY = null !== (bY = QY.damageMultiplier) && void 0 !== bY ? bY : dY, zY = null !== (lY = QY.cooldownMultiplier) && void 0 !== lY ? lY : hY[cY].handleCooldown, iY = null !== (HY = QY.knockbackMultiplier) && void 0 !== HY ? HY : mY(1 + hY[cY].handleKnockback), uY = null !== (VY = QY.reachBonus) && void 0 !== VY ? VY : hY[cY].handleReach, OY = null !== (FY = QY.damageReduction) && void 0 !== FY ? FY : hY[jY].guardReduction, WY = null !== (xY = QY.traits) && void 0 !== xY ? xY : function(YY) {
          const QY = {},
            bY = {};
          for (const BY of vY) {
            var lY, HY;
            const vY = qY[LY(YY, BY)].trait;
            null !== vY && (QY[vY] = (null !== (lY = QY[vY]) && void 0 !== lY ? lY : 0) + yY[BY], bY[vY] = (null !== (HY = bY[vY]) && void 0 !== HY ? HY : 0) + 1)
          }
          for (const vY of Object.keys(QY)) {
            const YY = 3 === bY[vY] ? ZY : 2 === bY[vY] ? pY : 1;
            QY[vY] = mY(QY[vY] * YY)
          }
          return QY
        }(YY), tY = null !== (KY = QY.ability) && void 0 !== KY ? KY : null, EY = void 0 !== QY.name, UY = null !== (DY = QY.name) && void 0 !== DY ? DY : wY ? `Pure ${AY} Sword` : `${hY[jY].epithet} ${AY} Sword`, NY = null !== (GY = QY.lore) && void 0 !== GY ? GY : `Forged by the Forge Mother from a ${AY.toLowerCase()} blade, ${jY.toLowerCase()} guard and ${cY.toLowerCase()} handle.`, IY = function(YY) {
          let {
            blade: QY,
            guard: bY,
            handle: lY
          } = YY;
          const HY = qY;
          return BY * (HY[QY].value + HY[bY].value + HY[lY].value)
        }(YY), sY = hY[AY].value + hY[jY].value + hY[cY].value, nY = EY ? "Tier 5" : sY <= 4 ? "Tier 1" : sY <= 8 ? "Tier 2" : sY <= 14 ? "Tier 3" : sY <= 22 ? "Tier 4" : "Tier 5", MY = [];
        1 !== gY && MY.push(`${rY(gY-1)} damage`);
        1 !== zY && MY.push(`${PY(1/zY-1)} faster strikes`);
        1 !== iY && MY.push(`${rY(iY-1)} knockback`);
        uY > 0 && MY.push(`+${uY} reach`);
        OY > 0 && MY.push(`${PY(OY)} less damage taken while held`);
        const aY = [];
        for (const vY of Object.keys(WY)) aY.push(`${CY[vY].name}: ${CY[vY].describe(WY[vY])}`);
        null !== tY && aY.push(`${oY[tY].name}: ${oY[tY].description}`);
        return MY.push(...aY), {
          id: eY(YY),
          parts: YY,
          baseSword: hY[AY].baseSword,
          displayName: UY,
          lore: NY,
          properties: MY,
          effects: aY,
          named: EY,
          damageMultiplier: gY,
          cooldownMultiplier: zY,
          knockbackMultiplier: iY,
          reachBonus: uY,
          damageReduction: OY,
          traits: WY,
          ability: tY,
          coalCost: IY,
          enchantmentTier: nY,
          powerMultiplier: mY(gY / zY)
        }
      }(lY, null !== (QY = bY[HY]) && void 0 !== QY ? QY : {});
      return bY === FY && GY.set(HY, xY), xY
    }

    function LY(YY, QY) {
      return "Blade" === QY ? YY.blade : "Guard" === QY ? YY.guard : YY.handle
    }

    function mY(YY) {
      return Math.round(100 * YY) / 100
    }

    function PY(YY) {
      return `${Math.round(100*YY)}%`
    }

    function rY(YY) {
      return `${YY>=0?"+":""}${PY(YY)}`
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);