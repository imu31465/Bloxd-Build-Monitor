export const id = 78;
export const ids = [78];
export const modules = {
  43997: (ee, Me, Pe) => {
    var Be = {
      "./Air Walk.png": 44004,
      "./Antlers Bonus.png": 44006,
      "./Arrow Damage Enchantment.png": 44009,
      "./Arrow Speed Enchantment.png": 44011,
      "./Attack Speed Enchantment.png": 44020,
      "./Blindness.png": 44024,
      "./Boating.png": 44028,
      "./Bounciness.png": 44037,
      "./Brain Rot.png": 44039,
      "./Break Speed Enchantment.png": 44048,
      "./Bunny Hop.png": 44057,
      "./Critical Damage Enchantment.png": 44065,
      "./Cross.png": 44071,
      "./Damage Enchantment.png": 44080,
      "./Damage Reduction.png": 44087,
      "./Damage.png": 44091,
      "./Digging Aura Enchantment.png": 44099,
      "./Dotted Friendship.png": 44104,
      "./Double Jump.png": 44113,
      "./Double Poop.png": 44119,
      "./Draugr Knight Head.png": 44122,
      "./Draugr Warper Head.png": 44129,
      "./Empty Hunger.png": 44133,
      "./FallDamage.png": 44139,
      "./Farming Aura Enchantment.png": 44148,
      "./Farming Yield Enchantment.png": 44153,
      "./Feather Falling.png": 44155,
      "./Feed Aura.png": 44160,
      "./Firecracker Boost Enchantment.png": 44169,
      "./Firecracker Cooldown Enchantment.png": 44173,
      "./Fist.png": 44177,
      "./Friends.png": 44180,
      "./Friendship.png": 44186,
      "./Frozen.png": 44193,
      "./Gliding Speed Enchantment.png": 44198,
      "./Gliding.png": 44207,
      "./Glowing.png": 44212,
      "./Haste.png": 44219,
      "./Healing Pulse.png": 44224,
      "./Health Enchantment.png": 44227,
      "./Health Regen Enchantment.png": 44234,
      "./Health Regen.png": 44239,
      "./Health.png": 44248,
      "./HealthShield.png": 44252,
      "./Heat Resistance.png": 44255,
      "./Horizontal Knockback Enchantment.png": 44264,
      "./Hunger.png": 44270,
      "./Hydrated.png": 44273,
      "./Invisible.png": 44278,
      "./Irradiated.png": 44284,
      "./Jump Boost.png": 44290,
      "./Knockback Resist Enchantment.png": 44297,
      "./Lifesteal.png": 44300,
      "./Lumber Aura Enchantment.png": 44307,
      "./Magma Golem Head.png": 44316,
      "./Max Health.png": 44319,
      "./Mining Aura Enchantment.png": 44322,
      "./Mining Yield Enchantment.png": 44329,
      "./Mining Yield.png": 44334,
      "./Mob Slayer.png": 44337,
      "./Mob Yield.png": 44343,
      "./Momentum Enchantment.png": 44350,
      "./Mystery Fish.png": 44355,
      "./Night Vision.png": 44357,
      "./Obsidian Boating.png": 44363,
      "./Pack Leader.png": 44367,
      "./Pickpocketer.png": 44370,
      "./Pixelated Heart.png": 44377,
      "./Poison Claws.png": 44385,
      "./Poisoned.png": 44391,
      "./Poopy.png": 44396,
      "./Protection Enchantment.png": 44405,
      "./Question Mark.png": 44411,
      "./Quick Charge Enchantment.png": 44419,
      "./Rainbow Wool.png": 44425,
      "./Rested Aura.png": 44430,
      "./Rested Damage.png": 44434,
      "./Rested Farming Yield.png": 44438,
      "./Rested Haste.png": 44444,
      "./Rested Speed.png": 44453,
      "./Riding Speed.png": 44456,
      "./Riding.png": 44458,
      "./Self Yield.png": 44466,
      "./Slowness.png": 44471,
      "./Speed.png": 44473,
      "./Stomp Damage Enchantment.png": 44478,
      "./Thief.png": 44484,
      "./Thorns.png": 44492,
      "./Trader Black.png": 44497,
      "./Trader Blue.png": 44501,
      "./Trader Piggy.png": 44509,
      "./Vertical Knockback Enchantment.png": 44518,
      "./VoidJump.png": 44523,
      "./Wall Climbing.png": 44529,
      "./Weakness.png": 44536,
      "./X-Ray Vision.png": 44544
    };

    function fe(ee) {
      var Me = Ee(ee);
      return Pe(Me)
    }

    function Ee(ee) {
      if (!Pe.o(Be, ee)) {
        var Me = new Error("Cannot find module '" + ee + "'");
        throw Me.code = "MODULE_NOT_FOUND", Me
      }
      return Be[ee]
    }
    fe.keys = function() {
      return Object.keys(Be)
    }, fe.resolve = Ee, ee.exports = fe, fe.id = 43997
  },
  44559: (ee, Me, Pe) => {
    var Be = {
      "./arrow.png": 44566,
      "./bubble.png": 44571,
      "./critical_hit.png": 44573,
      "./drift.png": 44576,
      "./effect_5.png": 44582,
      "./fishingFishSilhouette.png": 44586,
      "./generic_2.png": 44590,
      "./glint.png": 44597,
      "./heart.png": 44603,
      "./scary_face.png": 44607,
      "./snowflake.png": 44613,
      "./soul_0.png": 44616,
      "./square_particle.png": 44620,
      "./z-particle.png": 44624
    };

    function fe(ee) {
      var Me = Ee(ee);
      return Pe(Me)
    }

    function Ee(ee) {
      if (!Pe.o(Be, ee)) {
        var Me = new Error("Cannot find module '" + ee + "'");
        throw Me.code = "MODULE_NOT_FOUND", Me
      }
      return Be[ee]
    }
    fe.keys = function() {
      return Object.keys(Be)
    }, fe.resolve = Ee, ee.exports = fe, fe.id = 44559
  },
  43992: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      blockTextureUrl: () => ie,
      followBundledTextures: () => Qe,
      ingameIconUrl: () => Ke,
      itemSpriteUrl: () => Ue,
      notFoundUrl: () => ke,
      particleUrl: () => de
    });
    var Be = Pe(38548),
      fe = Pe(2277),
      Ee = Pe(2518),
      Ne = Pe(4616);

    function Qe() {
      (0, Ee.m)((() => {
        (0, fe.c)()
      }))
    }

    function Fe(ee, Me) {
      const Pe = (0, Ee.k)();
      if (null === Pe) return null;
      try {
        return Pe.getDefaultTexture(ee, Me).url
      } catch {
        return null
      }
    }

    function ge(ee, Me) {
      return `${Pe.p}${ee}${encodeURIComponent(Me)}.png`
    }

    function Ue(ee) {
      var Me;
      const Pe = "static/items/a6a771d136317f9e/";
      return (0, Be.e)(ee) ? null !== (Me = function(ee) {
        return Fe(ee, Ne.c.ITEM)
      }(ee)) && void 0 !== Me ? Me : ge(Pe, ee) : null
    }

    function Ke(ee) {
      try {
        return Pe(43997)(`./${ee}.png`)
      } catch {
        return null
      }
    }

    function ke() {
      return Pe(44550)
    }

    function ie(ee) {
      var Me;
      const Pe = "static/blocks/68d8a2bcff9f3628/";
      return ee.includes("[") ? null : null !== (Me = function(ee) {
        return Fe(ee, Ne.c.BLOCK)
      }(ee)) && void 0 !== Me ? Me : ge(Pe, ee)
    }

    function de(ee) {
      try {
        return Pe(44559)(`./${ee}.png`)
      } catch {
        return null
      }
    }
  },
  44004: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44006: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44009: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44011: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44020: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44024: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44028: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44037: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44039: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44048: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44057: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44065: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44071: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44080: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44087: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44091: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44099: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44104: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44113: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44119: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44122: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44129: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44133: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44139: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44148: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44153: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44155: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44160: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44169: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44173: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44177: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44180: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44186: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44193: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44198: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44207: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44212: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44219: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44224: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44227: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44234: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44239: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44248: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44252: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44255: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44264: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44270: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44273: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44278: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44284: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44290: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44297: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44300: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44307: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44316: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44319: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44322: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44329: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44334: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44337: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44343: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44350: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44355: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44357: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44363: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44367: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44370: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44377: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44385: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44391: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44396: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44405: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44411: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44419: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44425: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44430: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44434: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44438: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44444: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44453: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44456: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44458: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44466: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44471: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44473: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44478: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44484: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44492: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44497: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44501: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44509: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44518: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44523: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44529: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44536: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44544: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44566: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44571: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44573: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44576: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44582: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44586: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44590: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44597: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44603: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44607: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44613: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44616: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44620: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44624: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44550: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);