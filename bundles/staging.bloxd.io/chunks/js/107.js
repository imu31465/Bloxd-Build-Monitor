export const id = 107;
export const ids = [107];
export const modules = {
  9830: (kk, Rk, jk) => {
    if (jk.d(Rk, {
        b: () => ck,
        f: () => Yk,
        g: () => wk,
        h: () => Qk,
        i: () => lk,
        j: () => bk
      }), 57 == jk.j) var rk = jk(9832);
    const Yk = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Qk = ["Blade", "Guard", "Handle"],
      wk = {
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
      Tk = 4,
      ck = "Coal",
      yk = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Uk = 1.15,
      Ak = 1.35,
      Ck = .06,
      Ek = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: kk => `${nk(.06*kk)} less damage taken`
        },
        coins: {
          name: "Midas",
          amount: 4,
          describe: kk => `Mobs you slay drop ${Math.round(4*kk)}+ extra coins`
        },
        crit: {
          name: "Keen Edge",
          chance: .12,
          amount: .6,
          describe: kk => `${nk(.12*kk)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: kk => `+${nk(.2*kk)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: kk => `${nk(.15*kk)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: kk => `Heal ${nk(.06*kk)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: kk => `${nk(.1*kk)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Gk = {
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
      Lk = 57 == jk.j ? rk.e : null,
      Dk = "skyblock:forged:";

    function bk(kk, Rk) {
      return `${kk} ${Rk}`
    }
    Yk.flatMap((kk => Qk.map((Rk => bk(kk, Rk)))));

    function Bk(kk) {
      let {
        blade: Rk,
        guard: jk,
        handle: rk
      } = kk;
      return `${Dk}${Rk.toLowerCase()}-${jk.toLowerCase()}-${rk.toLowerCase()}`
    }

    function Ik(kk) {
      if (! function(kk) {
          return "string" === typeof kk && kk.startsWith(Dk)
        }(kk)) return null;
      const Rk = kk.slice(Dk.length).split("-").map((kk => Yk.find((Rk => Rk.toLowerCase() === kk))));
      return 3 !== Rk.length || Rk.includes(void 0) ? null : {
        blade: Rk[0],
        guard: Rk[1],
        handle: Rk[2]
      }
    }
    const dk = new Map;

    function lk(kk) {
      var Rk;
      let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lk;
      const rk = "string" === typeof kk ? Ik(kk) : kk;
      if (null === rk) return null;
      const Yk = Bk(rk),
        ck = jk === Lk ? dk.get(Yk) : void 0;
      if (void 0 !== ck) return ck;
      const Dk = function(kk, Rk) {
        var jk, rk, Yk, ck, Lk, Dk, bk, Ik, dk;
        const {
          blade: lk,
          guard: ak,
          handle: pk
        } = kk, zk = wk, Fk = lk === ak && ak === pk, Hk = qk((1 + zk[lk].bladeDamage) * (Fk ? 1 + Ck : 1)), Zk = null !== (jk = Rk.damageMultiplier) && void 0 !== jk ? jk : Hk, tk = null !== (rk = Rk.cooldownMultiplier) && void 0 !== rk ? rk : zk[pk].handleCooldown, Xk = null !== (Yk = Rk.knockbackMultiplier) && void 0 !== Yk ? Yk : qk(1 + zk[pk].handleKnockback), xk = null !== (ck = Rk.reachBonus) && void 0 !== ck ? ck : zk[pk].handleReach, Jk = null !== (Lk = Rk.damageReduction) && void 0 !== Lk ? Lk : zk[ak].guardReduction, Nk = null !== (Dk = Rk.traits) && void 0 !== Dk ? Dk : function(kk) {
          const Rk = {},
            jk = {};
          for (const Tk of Qk) {
            var rk, Yk;
            const Qk = wk[Sk(kk, Tk)].trait;
            null !== Qk && (Rk[Qk] = (null !== (rk = Rk[Qk]) && void 0 !== rk ? rk : 0) + yk[Tk], jk[Qk] = (null !== (Yk = jk[Qk]) && void 0 !== Yk ? Yk : 0) + 1)
          }
          for (const Qk of Object.keys(Rk)) {
            const kk = 3 === jk[Qk] ? Ak : 2 === jk[Qk] ? Uk : 1;
            Rk[Qk] = qk(Rk[Qk] * kk)
          }
          return Rk
        }(kk), vk = null !== (bk = Rk.ability) && void 0 !== bk ? bk : null, fk = void 0 !== Rk.name, ik = null !== (Ik = Rk.name) && void 0 !== Ik ? Ik : Fk ? `Pure ${lk} Sword` : `${zk[ak].epithet} ${lk} Sword`, Vk = null !== (dk = Rk.lore) && void 0 !== dk ? dk : `Forged by the Forge Mother from a ${lk.toLowerCase()} blade, ${ak.toLowerCase()} guard and ${pk.toLowerCase()} handle.`, sk = function(kk) {
          let {
            blade: Rk,
            guard: jk,
            handle: rk
          } = kk;
          const Yk = wk;
          return Tk * (Yk[Rk].value + Yk[jk].value + Yk[rk].value)
        }(kk), uk = zk[lk].value + zk[ak].value + zk[pk].value, Pk = fk ? "Tier 5" : uk <= 4 ? "Tier 1" : uk <= 8 ? "Tier 2" : uk <= 14 ? "Tier 3" : uk <= 22 ? "Tier 4" : "Tier 5", mk = [];
        1 !== Zk && mk.push(`${Kk(Zk-1)} damage`);
        1 !== tk && mk.push(`${nk(1/tk-1)} faster strikes`);
        1 !== Xk && mk.push(`${Kk(Xk-1)} knockback`);
        xk > 0 && mk.push(`+${xk} reach`);
        Jk > 0 && mk.push(`${nk(Jk)} less damage taken while held`);
        const hk = [];
        for (const Qk of Object.keys(Nk)) hk.push(`${Ek[Qk].name}: ${Ek[Qk].describe(Nk[Qk])}`);
        null !== vk && hk.push(`${Gk[vk].name}: ${Gk[vk].description}`);
        return mk.push(...hk), {
          id: Bk(kk),
          parts: kk,
          baseSword: zk[lk].baseSword,
          displayName: ik,
          lore: Vk,
          properties: mk,
          effects: hk,
          named: fk,
          damageMultiplier: Zk,
          cooldownMultiplier: tk,
          knockbackMultiplier: Xk,
          reachBonus: xk,
          damageReduction: Jk,
          traits: Nk,
          ability: vk,
          coalCost: sk,
          enchantmentTier: Pk,
          powerMultiplier: qk(Zk / tk)
        }
      }(rk, null !== (Rk = jk[Yk]) && void 0 !== Rk ? Rk : {});
      return jk === Lk && dk.set(Yk, Dk), Dk
    }

    function Sk(kk, Rk) {
      return "Blade" === Rk ? kk.blade : "Guard" === Rk ? kk.guard : kk.handle
    }

    function qk(kk) {
      return Math.round(100 * kk) / 100
    }

    function nk(kk) {
      return `${Math.round(100*kk)}%`
    }

    function Kk(kk) {
      return `${kk>=0?"+":""}${nk(kk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);