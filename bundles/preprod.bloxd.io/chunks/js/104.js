export const id = 104;
export const ids = [104];
export const modules = {
  10705: (kk, ek, Ck) => {
    if (Ck.d(ek, {
        d: () => Gk,
        f: () => Sk,
        g: () => wk,
        i: () => Tk,
        m: () => Uk,
        q: () => xk
      }), 56 == Ck.j) var Xk = Ck(10709);
    const Sk = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
      Tk = ["Blade", "Guard", "Handle"],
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
      ik = 4,
      Gk = "Coal",
      Vk = {
        Blade: 1,
        Guard: .6,
        Handle: .4
      },
      Yk = 1.15,
      dk = 1.35,
      uk = .06,
      Kk = {
        defence: {
          name: "Bulwark",
          amount: .06,
          describe: kk => `${pk(.06*kk)} less damage taken`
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
          describe: kk => `${pk(.12*kk)} chance to strike for +60% damage`
        },
        bossBane: {
          name: "Bossbane",
          amount: .2,
          describe: kk => `+${pk(.2*kk)} damage to bosses`
        },
        firePool: {
          name: "Magma Pool",
          chance: .15,
          amount: .12,
          cooldownMs: 3e3,
          describe: kk => `${pk(.15*kk)} chance to leave a fire pool under the mob that burns for 3s`
        },
        lifesteal: {
          name: "Bloodthirst",
          amount: .06,
          describe: kk => `Heal ${pk(.06*kk)} of the damage you deal`
        },
        starfall: {
          name: "Starfall",
          chance: .1,
          amount: .6,
          cooldownMs: 4e3,
          describe: kk => `${pk(.1*kk)} chance to call a falling star that hits nearby mobs and slows them`
        }
      },
      Qk = {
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
      Jk = 56 == Ck.j ? Xk.c : null,
      Pk = "skyblock:forged:";

    function xk(kk, ek) {
      return `${kk} ${ek}`
    }
    Sk.flatMap((kk => Tk.map((ek => xk(kk, ek)))));

    function ck(kk) {
      let {
        blade: ek,
        guard: Ck,
        handle: Xk
      } = kk;
      return `${Pk}${ek.toLowerCase()}-${Ck.toLowerCase()}-${Xk.toLowerCase()}`
    }

    function Ak(kk) {
      if (! function(kk) {
          return "string" === typeof kk && kk.startsWith(Pk)
        }(kk)) return null;
      const ek = kk.slice(Pk.length).split("-").map((kk => Sk.find((ek => ek.toLowerCase() === kk))));
      return 3 !== ek.length || ek.includes(void 0) ? null : {
        blade: ek[0],
        guard: ek[1],
        handle: ek[2]
      }
    }
    const yk = new Map;

    function Uk(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jk;
      const Xk = "string" === typeof kk ? Ak(kk) : kk;
      if (null === Xk) return null;
      const Sk = ck(Xk),
        Gk = Ck === Jk ? yk.get(Sk) : void 0;
      if (void 0 !== Gk) return Gk;
      const Pk = function(kk, ek) {
        var Ck, Xk, Sk, Gk, Jk, Pk, xk, Ak, yk;
        const {
          blade: Uk,
          guard: fk,
          handle: Zk
        } = kk, ak = wk, qk = Uk === fk && fk === Zk, bk = lk((1 + ak[Uk].bladeDamage) * (qk ? 1 + uk : 1)), rk = null !== (Ck = ek.damageMultiplier) && void 0 !== Ck ? Ck : bk, Mk = null !== (Xk = ek.cooldownMultiplier) && void 0 !== Xk ? Xk : ak[Zk].handleCooldown, jk = null !== (Sk = ek.knockbackMultiplier) && void 0 !== Sk ? Sk : lk(1 + ak[Zk].handleKnockback), Lk = null !== (Gk = ek.reachBonus) && void 0 !== Gk ? Gk : ak[Zk].handleReach, zk = null !== (Jk = ek.damageReduction) && void 0 !== Jk ? Jk : ak[fk].guardReduction, hk = null !== (Pk = ek.traits) && void 0 !== Pk ? Pk : function(kk) {
          const ek = {},
            Ck = {};
          for (const ik of Tk) {
            var Xk, Sk;
            const Tk = wk[Rk(kk, ik)].trait;
            null !== Tk && (ek[Tk] = (null !== (Xk = ek[Tk]) && void 0 !== Xk ? Xk : 0) + Vk[ik], Ck[Tk] = (null !== (Sk = Ck[Tk]) && void 0 !== Sk ? Sk : 0) + 1)
          }
          for (const Tk of Object.keys(ek)) {
            const kk = 3 === Ck[Tk] ? dk : 2 === Ck[Tk] ? Yk : 1;
            ek[Tk] = lk(ek[Tk] * kk)
          }
          return ek
        }(kk), Dk = null !== (xk = ek.ability) && void 0 !== xk ? xk : null, Ek = void 0 !== ek.name, sk = null !== (Ak = ek.name) && void 0 !== Ak ? Ak : qk ? `Pure ${Uk} Sword` : `${ak[fk].epithet} ${Uk} Sword`, Ik = null !== (yk = ek.lore) && void 0 !== yk ? yk : `Forged by the Forge Mother from a ${Uk.toLowerCase()} blade, ${fk.toLowerCase()} guard and ${Zk.toLowerCase()} handle.`, tk = function(kk) {
          let {
            blade: ek,
            guard: Ck,
            handle: Xk
          } = kk;
          const Sk = wk;
          return ik * (Sk[ek].value + Sk[Ck].value + Sk[Xk].value)
        }(kk), Wk = ak[Uk].value + ak[fk].value + ak[Zk].value, Hk = Ek ? "Tier 5" : Wk <= 4 ? "Tier 1" : Wk <= 8 ? "Tier 2" : Wk <= 14 ? "Tier 3" : Wk <= 22 ? "Tier 4" : "Tier 5", vk = [];
        1 !== rk && vk.push(`${nk(rk-1)} damage`);
        1 !== Mk && vk.push(`${pk(1/Mk-1)} faster strikes`);
        1 !== jk && vk.push(`${nk(jk-1)} knockback`);
        Lk > 0 && vk.push(`+${Lk} reach`);
        zk > 0 && vk.push(`${pk(zk)} less damage taken while held`);
        const mk = [];
        for (const Tk of Object.keys(hk)) mk.push(`${Kk[Tk].name}: ${Kk[Tk].describe(hk[Tk])}`);
        null !== Dk && mk.push(`${Qk[Dk].name}: ${Qk[Dk].description}`);
        return vk.push(...mk), {
          id: ck(kk),
          parts: kk,
          baseSword: ak[Uk].baseSword,
          displayName: sk,
          lore: Ik,
          properties: vk,
          effects: mk,
          named: Ek,
          damageMultiplier: rk,
          cooldownMultiplier: Mk,
          knockbackMultiplier: jk,
          reachBonus: Lk,
          damageReduction: zk,
          traits: hk,
          ability: Dk,
          coalCost: tk,
          enchantmentTier: Hk,
          powerMultiplier: lk(rk / Mk)
        }
      }(Xk, null !== (ek = Ck[Sk]) && void 0 !== ek ? ek : {});
      return Ck === Jk && yk.set(Sk, Pk), Pk
    }

    function Rk(kk, ek) {
      return "Blade" === ek ? kk.blade : "Guard" === ek ? kk.guard : kk.handle
    }

    function lk(kk) {
      return Math.round(100 * kk) / 100
    }

    function pk(kk) {
      return `${Math.round(100*kk)}%`
    }

    function nk(kk) {
      return `${kk>=0?"+":""}${pk(kk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);