export const id = 101;
export const ids = [101];
export const modules = {
  41116: (rr, Wr, or) => {
    if (or.d(Wr, {
        e: () => Rr,
        g: () => xr,
        h: () => Zr,
        j: () => Vr,
        n: () => Lr,
        q: () => zr
      }), 52 == or.j) var mr = or(41124);
    const xr = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Vr = ["Blade", "Guard", "Handle"],
      Zr = {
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
      dr = 4,
      Rr = "Coal",
      gr = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Xr = 1.15,
      nr = 1.35,
      Sr = .06,
      Er = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: rr => `${Fr(.06*rr)} less damage taken`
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
          describe: rr => `${Fr(.12*rr)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: rr => `+${Fr(.2*rr)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: rr => `${Fr(.15*rr)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: rr => `Heal ${Fr(.06*rr)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: rr => `${Fr(.1*rr)} chance to call a falling star that hits nearby mobs and slows them`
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
      Nr = 52 == or.j ? mr.c : null,
      Ur = "skyblock:forged:";

    function zr(rr, Wr) {
      return `${rr} ${Wr}`
    }
    xr.flatMap((rr => Vr.map((Wr => zr(rr, Wr)))));

    function Dr(rr) {
      let {
        blade: Wr,
        guard: or,
        handle: mr
      } = rr;
      return `${Ur}${Wr.toLowerCase()}-${or.toLowerCase()}-${mr.toLowerCase()}`
    }

    function pr(rr) {
      if (! function(rr) {
          return "string" === typeof rr && rr.startsWith(Ur)
        }(rr)) return null;
      const Wr = rr.slice(Ur.length).split("-").map((rr => xr.find((Wr => Wr.toLowerCase() === rr))));
      return 3 !== Wr.length || Wr.includes(void 0) ? null : {
        blade: Wr[0],
        guard: Wr[1],
        handle: Wr[2]
      }
    }
    const Kr = new Map;

    function Lr(rr) {
      var Wr;
      let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nr;
      const mr = "string" === typeof rr ? pr(rr) : rr;
      if (null === mr) return null;
      const xr = Dr(mr),
        Rr = or === Nr ? Kr.get(xr) : void 0;
      if (void 0 !== Rr) return Rr;
      const Ur = function(rr, Wr) {
        var or, mr, xr, Rr, Nr, Ur, zr, pr, Kr;
        const {
          blade: Lr,
          guard: Cr,
          handle: Ar
        } = rr, fr = Zr, wr = Lr === Cr && Cr === Ar, Or = Qr((1 + fr[Lr].bladeDamage) * (wr ? 1 + Sr : 1)), kr = null !== (or = Wr.damageMultiplier) && void 0 !== or ? or : Or, hr = null !== (mr = Wr.cooldownMultiplier) && void 0 !== mr ? mr : fr[Ar].handleCooldown, cr = null !== (xr = Wr.knockbackMultiplier) && void 0 !== xr ? xr : Qr(1 + fr[Ar].handleKnockback), br = null !== (Rr = Wr.reachBonus) && void 0 !== Rr ? Rr : fr[Ar].handleReach, Gr = null !== (Nr = Wr.damageReduction) && void 0 !== Nr ? Nr : fr[Cr].guardReduction, tr = null !== (Ur = Wr.traits) && void 0 !== Ur ? Ur : function(rr) {
          const Wr = {},
            or = {};
          for (const dr of Vr) {
            var mr, xr;
            const Vr = Zr[lr(rr, dr)].trait;
            null !== Vr && (Wr[Vr] = (null !== (mr = Wr[Vr]) && void 0 !== mr ? mr : 0) + gr[dr], or[Vr] = (null !== (xr = or[Vr]) && void 0 !== xr ? xr : 0) + 1)
          }
          for (const Vr of Object.keys(Wr)) {
            const rr = 3 === or[Vr] ? nr : 2 === or[Vr] ? Xr : 1;
            Wr[Vr] = Qr(Wr[Vr] * rr)
          }
          return Wr
        }(rr), er = null !== (zr = Wr.ability) && void 0 !== zr ? zr : null, Ir = void 0 !== Wr.name, vr = null !== (pr = Wr.name) && void 0 !== pr ? pr : wr ? `Pure ${Lr} Sword` : `${fr[Cr].epithet} ${Lr} Sword`, Mr = null !== (Kr = Wr.lore) && void 0 !== Kr ? Kr : `Forged by the Forge Mother from a ${Lr.toLowerCase()} blade, ${Cr.toLowerCase()} guard and ${Ar.toLowerCase()} handle.`, Jr = function(rr) {
          let {
            blade: Wr,
            guard: or,
            handle: mr
          } = rr;
          const xr = Zr;
          return dr * (xr[Wr].value + xr[or].value + xr[mr].value)
        }(rr), qr = fr[Lr].value + fr[Cr].value + fr[Ar].value, Hr = Ir ? "Tier 5" : qr <= 4 ? "Tier 1" : qr <= 8 ? "Tier 2" : qr <= 14 ? "Tier 3" : qr <= 22 ? "Tier 4" : "Tier 5", ur = [];
        1 !== kr && ur.push(`${ar(kr-1)} damage`);
        1 !== hr && ur.push(`${Fr(1/hr-1)} faster strikes`);
        1 !== cr && ur.push(`${ar(cr-1)} knockback`);
        br > 0 && ur.push(`+${br} reach`);
        Gr > 0 && ur.push(`${Fr(Gr)} less damage taken while held`);
        const Tr = [];
        for (const Vr of Object.keys(tr)) Tr.push(`${Er[Vr].name}: ${Er[Vr].describe(tr[Vr])}`);
        null !== er && Tr.push(`${Br[er].name}: ${Br[er].description}`);
        return ur.push(...Tr), {
          id: Dr(rr),
          parts: rr,
          baseSword: fr[Lr].baseSword,
          displayName: vr,
          lore: Mr,
          properties: ur,
          effects: Tr,
          named: Ir,
          damageMultiplier: kr,
          cooldownMultiplier: hr,
          knockbackMultiplier: cr,
          reachBonus: br,
          damageReduction: Gr,
          traits: tr,
          ability: er,
          coalCost: Jr,
          enchantmentTier: Hr,
          powerMultiplier: Qr(kr / hr)
        }
      }(mr, null !== (Wr = or[xr]) && void 0 !== Wr ? Wr : {});
      return or === Nr && Kr.set(xr, Ur), Ur
    }

    function lr(rr, Wr) {
      return "Blade" === Wr ? rr.blade : "Guard" === Wr ? rr.guard : rr.handle
    }

    function Qr(rr) {
      return Math.round(100 * rr) / 100
    }

    function Fr(rr) {
      return `${Math.round(100*rr)}%`
    }

    function ar(rr) {
      return `${rr>=0?"+":""}${Fr(rr)}`
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);