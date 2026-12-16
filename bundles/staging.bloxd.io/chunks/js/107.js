export const id = 107;
export const ids = [107];
export const modules = {
  42613: (ww, Pw, Uw) => {
    if (Uw.d(Pw, {
        c: () => ow,
        d: () => Dw,
        e: () => jw,
        i: () => uw,
        j: () => aw,
        m: () => gw
      }), 57 == Uw.j) var Fw = Uw(42622);
    const Dw = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      uw = ["Blade", "Guard", "Handle"],
      jw = {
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
      pw = 4,
      ow = "Coal",
      Lw = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Kw = 1.15,
      tw = 1.35,
      ew = .06,
      Qw = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ww => `${dw(.06*ww)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: ww => `Mobs you slay drop ${Math.round(4*ww)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: ww => `${dw(.12*ww)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ww => `+${dw(.2*ww)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ww => `${dw(.15*ww)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ww => `Heal ${dw(.06*ww)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ww => `${dw(.1*ww)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      hw = {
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
      Ew = 57 == Uw.j ? Fw.b : null,
      Zw = "skyblock:forged:";

    function gw(ww, Pw) {
      return `${ww} ${Pw}`
    }
    Dw.flatMap((ww => uw.map((Pw => gw(ww, Pw)))));

    function Ww(ww) {
      let {
        blade: Pw,
        guard: Uw,
        handle: Fw
      } = ww;
      return `${Zw}${Pw.toLowerCase()}-${Uw.toLowerCase()}-${Fw.toLowerCase()}`
    }

    function nw(ww) {
      if (! function(ww) {
          return "string" === typeof ww && ww.startsWith(Zw)
        }(ww)) return null;
      const Pw = ww.slice(Zw.length).split("-").map((ww => Dw.find((Pw => Pw.toLowerCase() === ww))));
      return 3 !== Pw.length || Pw.includes(void 0) ? null : {
        blade: Pw[0],
        guard: Pw[1],
        handle: Pw[2]
      }
    }
    const sw = new Map;

    function aw(ww) {
      var Pw;
      let Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ew;
      const Fw = "string" === typeof ww ? nw(ww) : ww;
      if (null === Fw) return null;
      const Dw = Ww(Fw),
        ow = Uw === Ew ? sw.get(Dw) : void 0;
      if (void 0 !== ow) return ow;
      const Zw = function(ww, Pw) {
        var Uw, Fw, Dw, ow, Ew, Zw, gw, nw, sw;
        const {
          blade: aw,
          guard: qw,
          handle: Mw
        } = ww, mw = jw, fw = aw === qw && qw === Mw, Bw = lw((1 + mw[aw].bladeDamage) * (fw ? 1 + ew : 1)), zw = null !== (Uw = Pw.damageMultiplier) && void 0 !== Uw ? Uw : Bw, Yw = null !== (Fw = Pw.cooldownMultiplier) && void 0 !== Fw ? Fw : mw[Mw].handleCooldown, Sw = null !== (Dw = Pw.knockbackMultiplier) && void 0 !== Dw ? Dw : lw(1 + mw[Mw].handleKnockback), iw = null !== (ow = Pw.reachBonus) && void 0 !== ow ? ow : mw[Mw].handleReach, kw = null !== (Ew = Pw.damageReduction) && void 0 !== Ew ? Ew : mw[qw].guardReduction, xw = null !== (Zw = Pw.traits) && void 0 !== Zw ? Zw : function(ww) {
          const Pw = {},
            Uw = {};
          for (const pw of uw) {
            var Fw, Dw;
            const uw = jw[Aw(ww, pw)].trait;
            null !== uw && (Pw[uw] = (null !== (Fw = Pw[uw]) && void 0 !== Fw ? Fw : 0) + Lw[pw], Uw[uw] = (null !== (Dw = Uw[uw]) && void 0 !== Dw ? Dw : 0) + 1)
          }
          for (const uw of Object.keys(Pw)) {
            const ww = 3 === Uw[uw] ? tw : 2 === Uw[uw] ? Kw : 1;
            Pw[uw] = lw(Pw[uw] * ww)
          }
          return Pw
        }(ww), Gw = null !== (gw = Pw.ability) && void 0 !== gw ? gw : null, vw = void 0 !== Pw.name, Cw = null !== (nw = Pw.name) && void 0 !== nw ? nw : fw ? `Pure ${aw} Sword` : `${mw[qw].epithet} ${aw} Sword`, yw = null !== (sw = Pw.lore) && void 0 !== sw ? sw : `Forged by the Forge Mother from a ${aw.toLowerCase()} blade, ${qw.toLowerCase()} guard and ${Mw.toLowerCase()} handle.`, Rw = function(ww) {
          let {
            blade: Pw,
            guard: Uw,
            handle: Fw
          } = ww;
          const Dw = jw;
          return pw * (Dw[Pw].value + Dw[Uw].value + Dw[Fw].value)
        }(ww), Ow = mw[aw].value + mw[qw].value + mw[Mw].value, Tw = vw ? "Tier 5" : Ow <= 4 ? "Tier 1" : Ow <= 8 ? "Tier 2" : Ow <= 14 ? "Tier 3" : Ow <= 22 ? "Tier 4" : "Tier 5", Jw = [];
        1 !== zw && Jw.push(`${Hw(zw-1)} damage`);
        1 !== Yw && Jw.push(`${dw(1/Yw-1)} faster strikes`);
        1 !== Sw && Jw.push(`${Hw(Sw-1)} knockback`);
        iw > 0 && Jw.push(`+${iw} reach`);
        kw > 0 && Jw.push(`${dw(kw)} less damage taken while held`);
        const Vw = [];
        for (const uw of Object.keys(xw)) Vw.push(`${Qw[uw].name}: ${Qw[uw].describe(xw[uw])}`);
        null !== Gw && Vw.push(`${hw[Gw].name}: ${hw[Gw].description}`);
        return Jw.push(...Vw), {
          id: Ww(ww),
          parts: ww,
          baseSword: mw[aw].baseSword,
          displayName: Cw,
          lore: yw,
          properties: Jw,
          effects: Vw,
          named: vw,
          damageMultiplier: zw,
          cooldownMultiplier: Yw,
          knockbackMultiplier: Sw,
          reachBonus: iw,
          damageReduction: kw,
          traits: xw,
          ability: Gw,
          coalCost: Rw,
          enchantmentTier: Tw,
          powerMultiplier: lw(zw / Yw)
        }
      }(Fw, null !== (Pw = Uw[Dw]) && void 0 !== Pw ? Pw : {});
      return Uw === Ew && sw.set(Dw, Zw), Zw
    }

    function Aw(ww, Pw) {
      return "Blade" === Pw ? ww.blade : "Guard" === Pw ? ww.guard : ww.handle
    }

    function lw(ww) {
      return Math.round(100 * ww) / 100
    }

    function dw(ww) {
      return `${Math.round(100*ww)}%`
    }

    function Hw(ww) {
      return `${ww>=0?"+":""}${dw(ww)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);