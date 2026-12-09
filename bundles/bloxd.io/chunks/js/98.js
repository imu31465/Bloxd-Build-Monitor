export const id = 98;
export const ids = [98];
export const modules = {
  40856: (ee, Qe, je) => {
    if (je.d(Qe, {
        d: () => Ye,
        g: () => Me,
        k: () => Re,
        m: () => ae,
        q: () => ve,
        s: () => Pe
      }), 51 == je.j) var le = je(40862);
    const Me = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      ae = ["Blade", "Guard", "Handle"],
      Re = {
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
      ne = 4,
      Ye = "Coal",
      re = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      oe = 1.15,
      Ke = 1.35,
      ie = .06,
      Ae = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ee => `${Ge(.06*ee)} less damage taken`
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
          describe: ee => `${Ge(.12*ee)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ee => `+${Ge(.2*ee)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ee => `${Ge(.15*ee)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ee => `Heal ${Ge(.06*ee)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ee => `${Ge(.1*ee)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      we = {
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
      fe = 51 == je.j ? le.d : null,
      Ne = "skyblock:forged:";

    function Pe(ee, Qe) {
      return `${ee} ${Qe}`
    }
    Me.flatMap((ee => ae.map((Qe => Pe(ee, Qe)))));

    function me(ee) {
      let {
        blade: Qe,
        guard: je,
        handle: le
      } = ee;
      return `${Ne}${Qe.toLowerCase()}-${je.toLowerCase()}-${le.toLowerCase()}`
    }

    function pe(ee) {
      if (! function(ee) {
          return "string" === typeof ee && ee.startsWith(Ne)
        }(ee)) return null;
      const Qe = ee.slice(Ne.length).split("-").map((ee => Me.find((Qe => Qe.toLowerCase() === ee))));
      return 3 !== Qe.length || Qe.includes(void 0) ? null : {
        blade: Qe[0],
        guard: Qe[1],
        handle: Qe[2]
      }
    }
    const ce = new Map;

    function ve(ee) {
      var Qe;
      let je = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
      const le = "string" === typeof ee ? pe(ee) : ee;
      if (null === le) return null;
      const Me = me(le),
        Ye = je === fe ? ce.get(Me) : void 0;
      if (void 0 !== Ye) return Ye;
      const Ne = function(ee, Qe) {
        var je, le, Me, Ye, fe, Ne, Pe, pe, ce;
        const {
          blade: ve,
          guard: ge,
          handle: te
        } = ee, Be = Re, ze = ve === ge && ge === te, Le = he((1 + Be[ve].bladeDamage) * (ze ? 1 + ie : 1)), Te = null !== (je = Qe.damageMultiplier) && void 0 !== je ? je : Le, Ue = null !== (le = Qe.cooldownMultiplier) && void 0 !== le ? le : Be[te].handleCooldown, qe = null !== (Me = Qe.knockbackMultiplier) && void 0 !== Me ? Me : he(1 + Be[te].handleKnockback), Je = null !== (Ye = Qe.reachBonus) && void 0 !== Ye ? Ye : Be[te].handleReach, We = null !== (fe = Qe.damageReduction) && void 0 !== fe ? fe : Be[ge].guardReduction, Ce = null !== (Ne = Qe.traits) && void 0 !== Ne ? Ne : function(ee) {
          const Qe = {},
            je = {};
          for (const ne of ae) {
            var le, Me;
            const ae = Re[Se(ee, ne)].trait;
            null !== ae && (Qe[ae] = (null !== (le = Qe[ae]) && void 0 !== le ? le : 0) + re[ne], je[ae] = (null !== (Me = je[ae]) && void 0 !== Me ? Me : 0) + 1)
          }
          for (const ae of Object.keys(Qe)) {
            const ee = 3 === je[ae] ? Ke : 2 === je[ae] ? oe : 1;
            Qe[ae] = he(Qe[ae] * ee)
          }
          return Qe
        }(ee), ye = null !== (Pe = Qe.ability) && void 0 !== Pe ? Pe : null, Ie = void 0 !== Qe.name, He = null !== (pe = Qe.name) && void 0 !== pe ? pe : ze ? `Pure ${ve} Sword` : `${Be[ge].epithet} ${ve} Sword`, se = null !== (ce = Qe.lore) && void 0 !== ce ? ce : `Forged by the Forge Mother from a ${ve.toLowerCase()} blade, ${ge.toLowerCase()} guard and ${te.toLowerCase()} handle.`, be = function(ee) {
          let {
            blade: Qe,
            guard: je,
            handle: le
          } = ee;
          const Me = Re;
          return ne * (Me[Qe].value + Me[je].value + Me[le].value)
        }(ee), de = Be[ve].value + Be[ge].value + Be[te].value, ke = Ie ? "Tier 5" : de <= 4 ? "Tier 1" : de <= 8 ? "Tier 2" : de <= 14 ? "Tier 3" : de <= 22 ? "Tier 4" : "Tier 5", Oe = [];
        1 !== Te && Oe.push(`${Fe(Te-1)} damage`);
        1 !== Ue && Oe.push(`${Ge(1/Ue-1)} faster strikes`);
        1 !== qe && Oe.push(`${Fe(qe-1)} knockback`);
        Je > 0 && Oe.push(`+${Je} reach`);
        We > 0 && Oe.push(`${Ge(We)} less damage taken while held`);
        const Xe = [];
        for (const ae of Object.keys(Ce)) Xe.push(`${Ae[ae].name}: ${Ae[ae].describe(Ce[ae])}`);
        null !== ye && Xe.push(`${we[ye].name}: ${we[ye].description}`);
        return Oe.push(...Xe), {
          id: me(ee),
          parts: ee,
          baseSword: Be[ve].baseSword,
          displayName: He,
          lore: se,
          properties: Oe,
          effects: Xe,
          named: Ie,
          damageMultiplier: Te,
          cooldownMultiplier: Ue,
          knockbackMultiplier: qe,
          reachBonus: Je,
          damageReduction: We,
          traits: Ce,
          ability: ye,
          coalCost: be,
          enchantmentTier: ke,
          powerMultiplier: he(Te / Ue)
        }
      }(le, null !== (Qe = je[Me]) && void 0 !== Qe ? Qe : {});
      return je === fe && ce.set(Me, Ne), Ne
    }

    function Se(ee, Qe) {
      return "Blade" === Qe ? ee.blade : "Guard" === Qe ? ee.guard : ee.handle
    }

    function he(ee) {
      return Math.round(100 * ee) / 100
    }

    function Ge(ee) {
      return `${Math.round(100*ee)}%`
    }

    function Fe(ee) {
      return `${ee>=0?"+":""}${Ge(ee)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);