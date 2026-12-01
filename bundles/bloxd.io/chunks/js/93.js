export const id = 93;
export const ids = [93];
export const modules = {
  39516: (ee, Me, Pe) => {
    if (Pe.d(Me, {
        c: () => Fe,
        e: () => fe,
        h: () => Ne,
        i: () => Ee,
        j: () => re,
        n: () => Re
      }), 50 == Pe.j) var Be = Pe(39525);
    const fe = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Ee = ["Blade", "Guard", "Handle"],
      Ne = {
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
      Qe = 4,
      Fe = "Coal",
      ge = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Ue = 1.15,
      Ke = 1.35,
      ke = .06,
      ie = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: ee => `${be(.06*ee)} less damage taken`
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
          describe: ee => `${be(.12*ee)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: ee => `+${be(.2*ee)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: ee => `${be(.15*ee)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: ee => `Heal ${be(.06*ee)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: ee => `${be(.1*ee)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      de = {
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
      me = 50 == Pe.j ? Be.b : null,
      Oe = "skyblock:forged:";

    function Re(ee, Me) {
      return `${ee} ${Me}`
    }
    fe.flatMap((ee => Ee.map((Me => Re(ee, Me)))));

    function ue(ee) {
      let {
        blade: Me,
        guard: Pe,
        handle: Be
      } = ee;
      return `${Oe}${Me.toLowerCase()}-${Pe.toLowerCase()}-${Be.toLowerCase()}`
    }

    function Ze(ee) {
      if (! function(ee) {
          return "string" === typeof ee && ee.startsWith(Oe)
        }(ee)) return null;
      const Me = ee.slice(Oe.length).split("-").map((ee => fe.find((Me => Me.toLowerCase() === ee))));
      return 3 !== Me.length || Me.includes(void 0) ? null : {
        blade: Me[0],
        guard: Me[1],
        handle: Me[2]
      }
    }
    const Se = new Map;

    function re(ee) {
      var Me;
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : me;
      const Be = "string" === typeof ee ? Ze(ee) : ee;
      if (null === Be) return null;
      const fe = ue(Be),
        Fe = Pe === me ? Se.get(fe) : void 0;
      if (void 0 !== Fe) return Fe;
      const Oe = function(ee, Me) {
        var Pe, Be, fe, Fe, me, Oe, Re, Ze, Se;
        const {
          blade: re,
          guard: ne,
          handle: Ae
        } = ee, ae = Ne, oe = re === ne && ne === Ae, we = De((1 + ae[re].bladeDamage) * (oe ? 1 + ke : 1)), Je = null !== (Pe = Me.damageMultiplier) && void 0 !== Pe ? Pe : we, Xe = null !== (Be = Me.cooldownMultiplier) && void 0 !== Be ? Be : ae[Ae].handleCooldown, le = null !== (fe = Me.knockbackMultiplier) && void 0 !== fe ? fe : De(1 + ae[Ae].handleKnockback), Ge = null !== (Fe = Me.reachBonus) && void 0 !== Fe ? Fe : ae[Ae].handleReach, Ve = null !== (me = Me.damageReduction) && void 0 !== me ? me : ae[ne].guardReduction, ye = null !== (Oe = Me.traits) && void 0 !== Oe ? Oe : function(ee) {
          const Me = {},
            Pe = {};
          for (const Qe of Ee) {
            var Be, fe;
            const Ee = Ne[Ie(ee, Qe)].trait;
            null !== Ee && (Me[Ee] = (null !== (Be = Me[Ee]) && void 0 !== Be ? Be : 0) + ge[Qe], Pe[Ee] = (null !== (fe = Pe[Ee]) && void 0 !== fe ? fe : 0) + 1)
          }
          for (const Ee of Object.keys(Me)) {
            const ee = 3 === Pe[Ee] ? Ke : 2 === Pe[Ee] ? Ue : 1;
            Me[Ee] = De(Me[Ee] * ee)
          }
          return Me
        }(ee), Le = null !== (Re = Me.ability) && void 0 !== Re ? Re : null, Ce = void 0 !== Me.name, We = null !== (Ze = Me.name) && void 0 !== Ze ? Ze : oe ? `Pure ${re} Sword` : `${ae[ne].epithet} ${re} Sword`, Ye = null !== (Se = Me.lore) && void 0 !== Se ? Se : `Forged by the Forge Mother from a ${re.toLowerCase()} blade, ${ne.toLowerCase()} guard and ${Ae.toLowerCase()} handle.`, Te = function(ee) {
          let {
            blade: Me,
            guard: Pe,
            handle: Be
          } = ee;
          const fe = Ne;
          return Qe * (fe[Me].value + fe[Pe].value + fe[Be].value)
        }(ee), xe = ae[re].value + ae[ne].value + ae[Ae].value, He = Ce ? "Tier 5" : xe <= 4 ? "Tier 1" : xe <= 8 ? "Tier 2" : xe <= 14 ? "Tier 3" : xe <= 22 ? "Tier 4" : "Tier 5", qe = [];
        1 !== Je && qe.push(`${ve(Je-1)} damage`);
        1 !== Xe && qe.push(`${be(1/Xe-1)} faster strikes`);
        1 !== le && qe.push(`${ve(le-1)} knockback`);
        Ge > 0 && qe.push(`+${Ge} reach`);
        Ve > 0 && qe.push(`${be(Ve)} less damage taken while held`);
        const ze = [];
        for (const Ee of Object.keys(ye)) ze.push(`${ie[Ee].name}: ${ie[Ee].describe(ye[Ee])}`);
        null !== Le && ze.push(`${de[Le].name}: ${de[Le].description}`);
        return qe.push(...ze), {
          id: ue(ee),
          parts: ee,
          baseSword: ae[re].baseSword,
          displayName: We,
          lore: Ye,
          properties: qe,
          effects: ze,
          named: Ce,
          damageMultiplier: Je,
          cooldownMultiplier: Xe,
          knockbackMultiplier: le,
          reachBonus: Ge,
          damageReduction: Ve,
          traits: ye,
          ability: Le,
          coalCost: Te,
          enchantmentTier: He,
          powerMultiplier: De(Je / Xe)
        }
      }(Be, null !== (Me = Pe[fe]) && void 0 !== Me ? Me : {});
      return Pe === me && Se.set(fe, Oe), Oe
    }

    function Ie(ee, Me) {
      return "Blade" === Me ? ee.blade : "Guard" === Me ? ee.guard : ee.handle
    }

    function De(ee) {
      return Math.round(100 * ee) / 100
    }

    function be(ee) {
      return `${Math.round(100*ee)}%`
    }

    function ve(ee) {
      return `${ee>=0?"+":""}${be(ee)}`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);