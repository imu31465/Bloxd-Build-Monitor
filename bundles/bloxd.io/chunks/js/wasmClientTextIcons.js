export const id = 89;
export const ids = [89, 357];
export const modules = {
  44292: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      iconPackKib: () => Ck,
      loadIconPack: () => ck,
      packedBlockTexture: () => Uk,
      packedItemSprite: () => Ak
    });
    let rk = null,
      Yk = null,
      Qk = null;
    const wk = new Map,
      Tk = new Set;

    function ck() {
      const kk = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return Qk ??= (async () => {
        const Rk = await fetch(`${jk.p}${kk}`, {
          priority: "low"
        });
        if (!Rk.ok) throw new Error(`HTTP ${Rk.status}`);
        const Qk = await Rk.blob(),
          wk = new DataView(await Qk.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Tk = JSON.parse(await Qk.slice(4, 4 + wk).text());
        let ck = 4 + wk;
        const yk = kk => {
            const Rk = new Map;
            for (const [jk, rk] of kk) Rk.set(jk, {
              start: ck,
              end: ck + rk
            }), ck += rk;
            return Rk
          },
          Uk = yk(Tk.blocks),
          Ak = yk(Tk.items);
        if (ck !== Qk.size) throw new Error(`its header lists ${ck} bytes of its ${Qk.size}`);
        return rk = Qk, Yk = {
          blocks: Uk,
          items: Ak
        }, !0
      })().catch((kk => (Qk = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), Qk
    }

    function yk(kk, Rk, jk) {
      if (null === jk) return null;
      const Qk = `${kk}/${Rk}`;
      if (null === rk || null === Yk) return Tk.add(Qk), jk;
      const ck = wk.get(Qk);
      if (void 0 !== ck) return ck;
      const yk = Yk[kk].get(Rk);
      if (void 0 === yk || Tk.has(Qk)) return jk;
      const Uk = URL.createObjectURL(rk.slice(yk.start, yk.end, "image/png"));
      return wk.set(Qk, Uk), Uk
    }

    function Uk(kk, Rk) {
      return yk("blocks", kk, Rk)
    }

    function Ak(kk, Rk) {
      return yk("items", kk, Rk)
    }

    function Ck() {
      return null === rk ? 0 : Math.round(rk.size / 1024)
    }
  },
  45700: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      blockTextureUrl: () => Gk,
      followBundledTextures: () => Tk,
      ingameIconUrl: () => Ck,
      itemSpriteUrl: () => Ak,
      notFoundUrl: () => Ek,
      particleUrl: () => Lk
    });
    var rk = jk(41544),
      Yk = jk(2617),
      Qk = jk(3031),
      wk = jk(6184);

    function Tk() {
      (0, Qk.t)((() => {
        (0, Yk.d)()
      }))
    }

    function ck(kk, Rk) {
      const jk = (0, Qk.p)();
      if (null === jk) return null;
      try {
        return jk.getDefaultTexture(kk, Rk).url
      } catch {
        return null
      }
    }
    var yk = jk(44292);

    function Uk(kk, Rk) {
      return `${jk.p}${kk}${encodeURIComponent(Rk)}.png`
    }

    function Ak(kk) {
      var Rk;
      const jk = "static/items/3087cc57f016910f/";
      return (0, rk.d)(kk) ? null !== (Rk = function(kk) {
        return ck(kk, wk.d.ITEM)
      }(kk)) && void 0 !== Rk ? Rk : (0, yk.packedItemSprite)(kk, Uk(jk, kk)) : null
    }

    function Ck(kk) {
      try {
        return jk(45706)(`./${kk}.png`)
      } catch {
        return null
      }
    }

    function Ek() {
      return jk(46240)
    }

    function Gk(kk) {
      var Rk;
      const jk = "static/blocks/ebe42cb89e3e31a2/";
      return kk.includes("[") ? null : null !== (Rk = function(kk) {
        return ck(kk, wk.d.BLOCK)
      }(kk)) && void 0 !== Rk ? Rk : (0, yk.packedBlockTexture)(kk, Uk(jk, kk))
    }

    function Lk(kk) {
      try {
        return jk(46246)(`./${kk}.png`)
      } catch {
        return null
      }
    }
  },
  45706: (kk, Rk, jk) => {
    var rk = {
      "./Air Walk.png": 45714,
      "./Antlers Bonus.png": 45723,
      "./Arrow Damage Enchantment.png": 45727,
      "./Arrow Speed Enchantment.png": 45729,
      "./Attack Speed Enchantment.png": 45735,
      "./Blindness.png": 45743,
      "./Boating.png": 45748,
      "./Bounciness.png": 45756,
      "./Brain Rot.png": 45758,
      "./Break Speed Enchantment.png": 45763,
      "./Bunny Hop.png": 45772,
      "./Critical Damage Enchantment.png": 45775,
      "./Cross.png": 45782,
      "./Damage Enchantment.png": 45791,
      "./Damage Reduction.png": 45793,
      "./Damage.png": 45801,
      "./Digging Aura Enchantment.png": 45804,
      "./Dotted Friendship.png": 45810,
      "./Double Jump.png": 45817,
      "./Double Poop.png": 45825,
      "./Draugr Knight Head.png": 45830,
      "./Draugr Warper Head.png": 45838,
      "./Empty Hunger.png": 45845,
      "./FallDamage.png": 45850,
      "./Farming Aura Enchantment.png": 45855,
      "./Farming Yield Enchantment.png": 45857,
      "./Feather Falling.png": 45861,
      "./Feed Aura.png": 45863,
      "./Firecracker Boost Enchantment.png": 45870,
      "./Firecracker Cooldown Enchantment.png": 45873,
      "./Fist.png": 45881,
      "./Friends.png": 45883,
      "./Friendship.png": 45890,
      "./Frozen.png": 45894,
      "./Gliding Speed Enchantment.png": 45897,
      "./Gliding.png": 45902,
      "./Glowing.png": 45910,
      "./Haste.png": 45917,
      "./Healing Pulse.png": 45921,
      "./Health Enchantment.png": 45927,
      "./Health Regen Enchantment.png": 45935,
      "./Health Regen.png": 45939,
      "./Health.png": 45942,
      "./HealthShield.png": 45948,
      "./Heat Resistance.png": 45952,
      "./Horizontal Knockback Enchantment.png": 45959,
      "./Hunger.png": 45962,
      "./Hydrated.png": 45970,
      "./Invisible.png": 45975,
      "./Irradiated.png": 45977,
      "./Jump Boost.png": 45985,
      "./Knockback Resist Enchantment.png": 45988,
      "./Lifesteal.png": 45991,
      "./Lumber Aura Enchantment.png": 45996,
      "./Magma Golem Head.png": 46004,
      "./Max Health.png": 46006,
      "./Mining Aura Enchantment.png": 46013,
      "./Mining Yield Enchantment.png": 46018,
      "./Mining Yield.png": 46025,
      "./Mob Slayer.png": 46027,
      "./Mob Yield.png": 46034,
      "./Momentum Enchantment.png": 46037,
      "./Mystery Fish.png": 46045,
      "./Night Vision.png": 46047,
      "./Obsidian Boating.png": 46051,
      "./Pack Leader.png": 46058,
      "./Pickpocketer.png": 46066,
      "./Pixelated Heart.png": 46074,
      "./Poison Claws.png": 46083,
      "./Poisoned.png": 46092,
      "./Poopy.png": 46095,
      "./Protection Enchantment.png": 46098,
      "./Question Mark.png": 46105,
      "./Quick Charge Enchantment.png": 46109,
      "./Rainbow Wool.png": 46112,
      "./Rested Aura.png": 46121,
      "./Rested Damage.png": 46126,
      "./Rested Farming Yield.png": 46131,
      "./Rested Haste.png": 46139,
      "./Rested Speed.png": 46148,
      "./Riding Speed.png": 46150,
      "./Riding.png": 46152,
      "./Self Yield.png": 46158,
      "./Slowness.png": 46161,
      "./Speed.png": 46164,
      "./Stomp Damage Enchantment.png": 46172,
      "./Thief.png": 46179,
      "./Thorns.png": 46187,
      "./Trader Black.png": 46196,
      "./Trader Blue.png": 46202,
      "./Trader Piggy.png": 46204,
      "./Vertical Knockback Enchantment.png": 46212,
      "./VoidJump.png": 46221,
      "./Wall Climbing.png": 46226,
      "./Weakness.png": 46232,
      "./X-Ray Vision.png": 46235
    };

    function Yk(kk) {
      var Rk = Qk(kk);
      return jk(Rk)
    }

    function Qk(kk) {
      if (!jk.o(rk, kk)) {
        var Rk = new Error("Cannot find module '" + kk + "'");
        throw Rk.code = "MODULE_NOT_FOUND", Rk
      }
      return rk[kk]
    }
    Yk.keys = function() {
      return Object.keys(rk)
    }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 45706
  },
  46246: (kk, Rk, jk) => {
    var rk = {
      "./arrow.png": 46250,
      "./bubble.png": 46254,
      "./critical_hit.png": 46256,
      "./drift.png": 46261,
      "./effect_5.png": 46265,
      "./fishingFishSilhouette.png": 46267,
      "./generic_2.png": 46275,
      "./glint.png": 46281,
      "./heart.png": 46290,
      "./pixel_puff_6.png": 46292,
      "./scary_face.png": 46298,
      "./snowflake.png": 46300,
      "./soul_0.png": 46302,
      "./square_particle.png": 46307,
      "./z-particle.png": 46314
    };

    function Yk(kk) {
      var Rk = Qk(kk);
      return jk(Rk)
    }

    function Qk(kk) {
      if (!jk.o(rk, kk)) {
        var Rk = new Error("Cannot find module '" + kk + "'");
        throw Rk.code = "MODULE_NOT_FOUND", Rk
      }
      return rk[kk]
    }
    Yk.keys = function() {
      return Object.keys(rk)
    }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 46246
  },
  45714: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45723: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45727: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45729: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45735: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45743: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45748: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45756: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45758: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45763: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45772: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45775: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45782: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45791: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45793: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45801: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45804: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45810: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45817: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45825: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45830: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45838: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45845: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45850: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45855: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45857: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45861: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45863: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45870: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45873: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45881: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45883: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45890: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45894: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45897: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45902: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45910: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45917: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45921: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45927: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45935: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45939: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45942: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45948: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45952: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45959: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45962: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45970: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45975: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45977: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45985: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45988: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45991: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45996: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46004: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46006: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46013: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46018: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46025: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46027: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46034: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46037: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46045: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46047: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46051: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46058: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46066: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46074: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46083: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46092: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46095: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46098: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46105: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46109: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46112: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46121: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46126: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46131: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46139: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46148: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46150: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46152: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46158: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46161: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46164: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46172: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46179: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46187: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46196: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46202: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46204: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46212: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46221: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46226: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46232: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46235: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46250: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46254: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46256: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46261: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46265: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46267: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46275: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46281: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46290: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46292: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46298: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46300: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46302: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46307: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46314: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46240: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);