export const id = 93;
export const ids = [93];
export const modules = {
  39244: (rr, Lr, tr) => {
    if (tr.d(Lr, {
        d: () => kr,
        f: () => sr,
        h: () => Cr,
        j: () => Kr,
        l: () => jr,
        n: () => Zr
      }), 50 == tr.j) var pr = tr(39251);
    const sr = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Kr = ["Blade", "Guard", "Handle"],
      Cr = {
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
      br = 4,
      kr = "Coal",
      Sr = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Rr = 1.15,
      Nr = 1.35,
      yr = .06,
      qr = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: rr => `${lr(.06*rr)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: rr => `Mobs you slay drop ${Math.round(4*rr)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: rr => `${lr(.12*rr)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: rr => `+${lr(.2*rr)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: rr => `${lr(.15*rr)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: rr => `Heal ${lr(.06*rr)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: rr => `${lr(.1*rr)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Br = {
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
      ar = 50 == tr.j ? pr.d : null,
      er = "skyblock:forged:";

    function Zr(rr, Lr) {
      return `${rr} ${Lr}`
    }
    sr.flatMap((rr => Kr.map((Lr => Zr(rr, Lr)))));

    function vr(rr) {
      let {
        blade: Lr,
        guard: tr,
        handle: pr
      } = rr;
      return `${er}${Lr.toLowerCase()}-${tr.toLowerCase()}-${pr.toLowerCase()}`
    }

    function wr(rr) {
      if (! function(rr) {
          return "string" === typeof rr && rr.startsWith(er)
        }(rr)) return null;
      const Lr = rr.slice(er.length).split("-").map((rr => sr.find((Lr => Lr.toLowerCase() === rr))));
      return 3 !== Lr.length || Lr.includes(void 0) ? null : {
        blade: Lr[0],
        guard: Lr[1],
        handle: Lr[2]
      }
    }
    const xr = new Map;

    function jr(rr) {
      var Lr;
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ar;
      const pr = "string" === typeof rr ? wr(rr) : rr;
      if (null === pr) return null;
      const sr = vr(pr),
        kr = tr === ar ? xr.get(sr) : void 0;
      if (void 0 !== kr) return kr;
      const er = function(rr, Lr) {
        var tr, pr, sr, kr, ar, er, Zr, wr, xr;
        const {
          blade: jr,
          guard: ur,
          handle: Hr
        } = rr, Er = Cr, Yr = jr === ur && ur === Hr, Fr = cr((1 + Er[jr].bladeDamage) * (Yr ? 1 + yr : 1)), ir = null !== (tr = Lr.damageMultiplier) && void 0 !== tr ? tr : Fr, nr = null !== (pr = Lr.cooldownMultiplier) && void 0 !== pr ? pr : Er[Hr].handleCooldown, Dr = null !== (sr = Lr.knockbackMultiplier) && void 0 !== sr ? sr : cr(1 + Er[Hr].handleKnockback), Tr = null !== (kr = Lr.reachBonus) && void 0 !== kr ? kr : Er[Hr].handleReach, Jr = null !== (ar = Lr.damageReduction) && void 0 !== ar ? ar : Er[ur].guardReduction, Wr = null !== (er = Lr.traits) && void 0 !== er ? er : function(rr) {
          const Lr = {},
            tr = {};
          for (const br of Kr) {
            var pr, sr;
            const Kr = Cr[gr(rr, br)].trait;
            null !== Kr && (Lr[Kr] = (null !== (pr = Lr[Kr]) && void 0 !== pr ? pr : 0) + Sr[br], tr[Kr] = (null !== (sr = tr[Kr]) && void 0 !== sr ? sr : 0) + 1)
          }
          for (const Kr of Object.keys(Lr)) {
            const rr = 3 === tr[Kr] ? Nr : 2 === tr[Kr] ? Rr : 1;
            Lr[Kr] = cr(Lr[Kr] * rr)
          }
          return Lr
        }(rr), Pr = null !== (Zr = Lr.ability) && void 0 !== Zr ? Zr : null, or = void 0 !== Lr.name, Or = null !== (wr = Lr.name) && void 0 !== wr ? wr : Yr ? `Pure ${jr} Sword` : `${Er[ur].epithet} ${jr} Sword`, Ar = null !== (xr = Lr.lore) && void 0 !== xr ? xr : `Forged by the Forge Mother from a ${jr.toLowerCase()} blade, ${ur.toLowerCase()} guard and ${Hr.toLowerCase()} handle.`, dr = function(rr) {
          let {
            blade: Lr,
            guard: tr,
            handle: pr
          } = rr;
          const sr = Cr;
          return br * (sr[Lr].value + sr[tr].value + sr[pr].value)
        }(rr), Ir = Er[jr].value + Er[ur].value + Er[Hr].value, Xr = or ? "Tier 5" : Ir <= 4 ? "Tier 1" : Ir <= 8 ? "Tier 2" : Ir <= 14 ? "Tier 3" : Ir <= 22 ? "Tier 4" : "Tier 5", Mr = [];
        1 !== ir && Mr.push(`${fr(ir-1)} damage`);
        1 !== nr && Mr.push(`${lr(1/nr-1)} faster strikes`);
        1 !== Dr && Mr.push(`${fr(Dr-1)} knockback`);
        Tr > 0 && Mr.push(`+${Tr} reach`);
        Jr > 0 && Mr.push(`${lr(Jr)} less damage taken while held`);
        const hr = [];
        for (const Kr of Object.keys(Wr)) hr.push(`${qr[Kr].name}: ${qr[Kr].describe(Wr[Kr])}`);
        null !== Pr && hr.push(`${Br[Pr].name}: ${Br[Pr].description}`);
        return Mr.push(...hr), {
          id: vr(rr),
          parts: rr,
          baseSword: Er[jr].baseSword,
          displayName: Or,
          lore: Ar,
          properties: Mr,
          effects: hr,
          named: or,
          damageMultiplier: ir,
          cooldownMultiplier: nr,
          knockbackMultiplier: Dr,
          reachBonus: Tr,
          damageReduction: Jr,
          traits: Wr,
          ability: Pr,
          coalCost: dr,
          enchantmentTier: Xr,
          powerMultiplier: cr(ir / nr)
        }
      }(pr, null !== (Lr = tr[sr]) && void 0 !== Lr ? Lr : {});
      return tr === ar && xr.set(sr, er), er
    }

    function gr(rr, Lr) {
      return "Blade" === Lr ? rr.blade : "Guard" === Lr ? rr.guard : rr.handle
    }

    function cr(rr) {
      return Math.round(100 * rr) / 100
    }

    function lr(rr) {
      return `${Math.round(100*rr)}%`
    }

    function fr(rr) {
      return `${rr>=0?"+":""}${lr(rr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);