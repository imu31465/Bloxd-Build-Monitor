export const id = 107;
export const ids = [107];
export const modules = {
  9917: (ee, Pe, Ne) => {
    if (Ne.d(Pe, {
        c: () => le,
        e: () => qe,
        g: () => Ye,
        k: () => ye,
        m: () => Fe,
        p: () => He
      }), 57 == Ne.j) var Me = Ne(9924);
    const qe = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      ye = ["Blade", "Guard", "Handle"],
      Ye = {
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
      te = 4,
      le = "Coal",
      se = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Qe = 1.15,
      xe = 1.35,
      Re = .06,
      Le = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ee => `${je(.06*ee)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: ee => `Mobs you slay drop ${Math.round(4*ee)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: ee => `${je(.12*ee)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ee => `+${je(.2*ee)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ee => `${je(.15*ee)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ee => `Heal ${je(.06*ee)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ee => `${je(.1*ee)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      me = {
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
      he = 57 == Ne.j ? Me.e : null,
      ue = "skyblock:forged:";

    function He(ee, Pe) {
      return `${ee} ${Pe}`
    }
    qe.flatMap((ee => ye.map((Pe => He(ee, Pe)))));

    function Xe(ee) {
      let {
        blade: Pe,
        guard: Ne,
        handle: Me
      } = ee;
      return `${ue}${Pe.toLowerCase()}-${Ne.toLowerCase()}-${Me.toLowerCase()}`
    }

    function de(ee) {
      if (! function(ee) {
          return "string" === typeof ee && ee.startsWith(ue)
        }(ee)) return null;
      const Pe = ee.slice(ue.length).split("-").map((ee => qe.find((Pe => Pe.toLowerCase() === ee))));
      return 3 !== Pe.length || Pe.includes(void 0) ? null : {
        blade: Pe[0],
        guard: Pe[1],
        handle: Pe[2]
      }
    }
    const Ve = new Map;

    function Fe(ee) {
      var Pe;
      let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : he;
      const Me = "string" === typeof ee ? de(ee) : ee;
      if (null === Me) return null;
      const qe = Xe(Me),
        le = Ne === he ? Ve.get(qe) : void 0;
      if (void 0 !== le) return le;
      const ue = function(ee, Pe) {
        var Ne, Me, qe, le, he, ue, He, de, Ve;
        const {
          blade: Fe,
          guard: ze,
          handle: We
        } = ee, ke = Ye, De = Fe === ze && ze === We, Je = Ze((1 + ke[Fe].bladeDamage) * (De ? 1 + Re : 1)), ve = null !== (Ne = Pe.damageMultiplier) && void 0 !== Ne ? Ne : Je, pe = null !== (Me = Pe.cooldownMultiplier) && void 0 !== Me ? Me : ke[We].handleCooldown, Ae = null !== (qe = Pe.knockbackMultiplier) && void 0 !== qe ? qe : Ze(1 + ke[We].handleKnockback), ne = null !== (le = Pe.reachBonus) && void 0 !== le ? le : ke[We].handleReach, Ue = null !== (he = Pe.damageReduction) && void 0 !== he ? he : ke[ze].guardReduction, we = null !== (ue = Pe.traits) && void 0 !== ue ? ue : function(ee) {
          const Pe = {},
            Ne = {};
          for (const te of ye) {
            var Me, qe;
            const ye = Ye[Se(ee, te)].trait;
            null !== ye && (Pe[ye] = (null !== (Me = Pe[ye]) && void 0 !== Me ? Me : 0) + se[te], Ne[ye] = (null !== (qe = Ne[ye]) && void 0 !== qe ? qe : 0) + 1)
          }
          for (const ye of Object.keys(Pe)) {
            const ee = 3 === Ne[ye] ? xe : 2 === Ne[ye] ? Qe : 1;
            Pe[ye] = Ze(Pe[ye] * ee)
          }
          return Pe
        }(ee), Ee = null !== (He = Pe.ability) && void 0 !== He ? He : null, Te = void 0 !== Pe.name, oe = null !== (de = Pe.name) && void 0 !== de ? de : De ? `Pure ${Fe} Sword` : `${ke[ze].epithet} ${Fe} Sword`, ge = null !== (Ve = Pe.lore) && void 0 !== Ve ? Ve : `Forged by the Forge Mother from a ${Fe.toLowerCase()} blade, ${ze.toLowerCase()} guard and ${We.toLowerCase()} handle.`, Ge = function(ee) {
          let {
            blade: Pe,
            guard: Ne,
            handle: Me
          } = ee;
          const qe = Ye;
          return te * (qe[Pe].value + qe[Ne].value + qe[Me].value)
        }(ee), re = ke[Fe].value + ke[ze].value + ke[We].value, Be = Te ? "Tier 5" : re <= 4 ? "Tier 1" : re <= 8 ? "Tier 2" : re <= 14 ? "Tier 3" : re <= 22 ? "Tier 4" : "Tier 5", Ce = [];
        1 !== ve && Ce.push(`${Ke(ve-1)} damage`);
        1 !== pe && Ce.push(`${je(1/pe-1)} faster strikes`);
        1 !== Ae && Ce.push(`${Ke(Ae-1)} knockback`);
        ne > 0 && Ce.push(`+${ne} reach`);
        Ue > 0 && Ce.push(`${je(Ue)} less damage taken while held`);
        const fe = [];
        for (const ye of Object.keys(we)) fe.push(`${Le[ye].name}: ${Le[ye].describe(we[ye])}`);
        null !== Ee && fe.push(`${me[Ee].name}: ${me[Ee].description}`);
        return Ce.push(...fe), {
          id: Xe(ee),
          parts: ee,
          baseSword: ke[Fe].baseSword,
          displayName: oe,
          lore: ge,
          properties: Ce,
          effects: fe,
          named: Te,
          damageMultiplier: ve,
          cooldownMultiplier: pe,
          knockbackMultiplier: Ae,
          reachBonus: ne,
          damageReduction: Ue,
          traits: we,
          ability: Ee,
          coalCost: Ge,
          enchantmentTier: Be,
          powerMultiplier: Ze(ve / pe)
        }
      }(Me, null !== (Pe = Ne[qe]) && void 0 !== Pe ? Pe : {});
      return Ne === he && Ve.set(qe, ue), ue
    }

    function Se(ee, Pe) {
      return "Blade" === Pe ? ee.blade : "Guard" === Pe ? ee.guard : ee.handle
    }

    function Ze(ee) {
      return Math.round(100 * ee) / 100
    }

    function je(ee) {
      return `${Math.round(100*ee)}%`
    }

    function Ke(ee) {
      return `${ee>=0?"+":""}${je(ee)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);