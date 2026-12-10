export const id = 83;
export const ids = [83];
export const modules = {
  45927: (NN, nN, eN) => {
    var tN = {
      "./Air Walk.png": 45936,
      "./Antlers Bonus.png": 45944,
      "./Arrow Damage Enchantment.png": 45949,
      "./Arrow Speed Enchantment.png": 45953,
      "./Attack Speed Enchantment.png": 45958,
      "./Blindness.png": 45964,
      "./Boating.png": 45967,
      "./Bounciness.png": 45970,
      "./Brain Rot.png": 45979,
      "./Break Speed Enchantment.png": 45985,
      "./Bunny Hop.png": 45988,
      "./Critical Damage Enchantment.png": 45994,
      "./Cross.png": 46002,
      "./Damage Enchantment.png": 46004,
      "./Damage Reduction.png": 46010,
      "./Damage.png": 46018,
      "./Digging Aura Enchantment.png": 46021,
      "./Dotted Friendship.png": 46024,
      "./Double Jump.png": 46033,
      "./Double Poop.png": 46036,
      "./Draugr Knight Head.png": 46040,
      "./Draugr Warper Head.png": 46045,
      "./Empty Hunger.png": 46054,
      "./FallDamage.png": 46061,
      "./Farming Aura Enchantment.png": 46066,
      "./Farming Yield Enchantment.png": 46073,
      "./Feather Falling.png": 46079,
      "./Feed Aura.png": 46085,
      "./Firecracker Boost Enchantment.png": 46094,
      "./Firecracker Cooldown Enchantment.png": 46099,
      "./Fist.png": 46107,
      "./Friends.png": 46114,
      "./Friendship.png": 46118,
      "./Frozen.png": 46126,
      "./Gliding Speed Enchantment.png": 46132,
      "./Gliding.png": 46135,
      "./Glowing.png": 46144,
      "./Haste.png": 46147,
      "./Healing Pulse.png": 46149,
      "./Health Enchantment.png": 46154,
      "./Health Regen Enchantment.png": 46162,
      "./Health Regen.png": 46167,
      "./Health.png": 46171,
      "./HealthShield.png": 46173,
      "./Heat Resistance.png": 46179,
      "./Horizontal Knockback Enchantment.png": 46184,
      "./Hunger.png": 46189,
      "./Hydrated.png": 46193,
      "./Invisible.png": 46201,
      "./Irradiated.png": 46205,
      "./Jump Boost.png": 46214,
      "./Knockback Resist Enchantment.png": 46219,
      "./Lifesteal.png": 46227,
      "./Lumber Aura Enchantment.png": 46229,
      "./Magma Golem Head.png": 46235,
      "./Max Health.png": 46237,
      "./Mining Aura Enchantment.png": 46244,
      "./Mining Yield Enchantment.png": 46249,
      "./Mining Yield.png": 46258,
      "./Mob Slayer.png": 46260,
      "./Mob Yield.png": 46265,
      "./Momentum Enchantment.png": 46273,
      "./Mystery Fish.png": 46279,
      "./Night Vision.png": 46282,
      "./Obsidian Boating.png": 46291,
      "./Pack Leader.png": 46296,
      "./Pickpocketer.png": 46299,
      "./Pixelated Heart.png": 46305,
      "./Poison Claws.png": 46309,
      "./Poisoned.png": 46314,
      "./Poopy.png": 46322,
      "./Protection Enchantment.png": 46328,
      "./Question Mark.png": 46335,
      "./Quick Charge Enchantment.png": 46338,
      "./Rainbow Wool.png": 46340,
      "./Rested Aura.png": 46348,
      "./Rested Damage.png": 46351,
      "./Rested Farming Yield.png": 46354,
      "./Rested Haste.png": 46360,
      "./Rested Speed.png": 46368,
      "./Riding Speed.png": 46372,
      "./Riding.png": 46375,
      "./Self Yield.png": 46377,
      "./Slowness.png": 46382,
      "./Speed.png": 46386,
      "./Stomp Damage Enchantment.png": 46395,
      "./Thief.png": 46400,
      "./Thorns.png": 46408,
      "./Trader Black.png": 46417,
      "./Trader Blue.png": 46426,
      "./Trader Piggy.png": 46430,
      "./Vertical Knockback Enchantment.png": 46434,
      "./VoidJump.png": 46442,
      "./Wall Climbing.png": 46448,
      "./Weakness.png": 46452,
      "./X-Ray Vision.png": 46460
    };

    function ON(NN) {
      var nN = VN(NN);
      return eN(nN)
    }

    function VN(NN) {
      if (!eN.o(tN, NN)) {
        var nN = new Error("Cannot find module '" + NN + "'");
        throw nN.code = "MODULE_NOT_FOUND", nN
      }
      return tN[NN]
    }
    ON.keys = function() {
      return Object.keys(tN)
    }, ON.resolve = VN, NN.exports = ON, ON.id = 45927
  },
  46478: (NN, nN, eN) => {
    var tN = {
      "./arrow.png": 46480,
      "./bubble.png": 46486,
      "./critical_hit.png": 46488,
      "./drift.png": 46497,
      "./effect_5.png": 46503,
      "./fishingFishSilhouette.png": 46508,
      "./generic_2.png": 46517,
      "./glint.png": 46522,
      "./heart.png": 46525,
      "./pixel_puff_6.png": 46531,
      "./scary_face.png": 46533,
      "./snowflake.png": 46537,
      "./soul_0.png": 46540,
      "./square_particle.png": 46544,
      "./z-particle.png": 46552
    };

    function ON(NN) {
      var nN = VN(NN);
      return eN(nN)
    }

    function VN(NN) {
      if (!eN.o(tN, NN)) {
        var nN = new Error("Cannot find module '" + NN + "'");
        throw nN.code = "MODULE_NOT_FOUND", nN
      }
      return tN[NN]
    }
    ON.keys = function() {
      return Object.keys(tN)
    }, ON.resolve = VN, NN.exports = ON, ON.id = 46478
  },
  45918: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      blockTextureUrl: () => LN,
      followBundledTextures: () => KN,
      ingameIconUrl: () => rN,
      itemSpriteUrl: () => fN,
      notFoundUrl: () => dN,
      particleUrl: () => BN
    });
    var tN = eN(39918),
      ON = eN(2442),
      VN = eN(2768),
      uN = eN(5645);

    function KN() {
      (0, VN.n)((() => {
        (0, ON.e)()
      }))
    }

    function HN(NN, nN) {
      const eN = (0, VN.k)();
      if (null === eN) return null;
      try {
        return eN.getDefaultTexture(NN, nN).url
      } catch {
        return null
      }
    }

    function FN(NN, nN) {
      return `${eN.p}${NN}${encodeURIComponent(nN)}.png`
    }

    function fN(NN) {
      var nN;
      const eN = "static/items/964ad434efb25c9d/";
      return (0, tN.b)(NN) ? null !== (nN = function(NN) {
        return HN(NN, uN.d.ITEM)
      }(NN)) && void 0 !== nN ? nN : FN(eN, NN) : null
    }

    function rN(NN) {
      try {
        return eN(45927)(`./${NN}.png`)
      } catch {
        return null
      }
    }

    function dN() {
      return eN(46469)
    }

    function LN(NN) {
      var nN;
      const eN = "static/blocks/68d8a2bcff9f3628/";
      return NN.includes("[") ? null : null !== (nN = function(NN) {
        return HN(NN, uN.d.BLOCK)
      }(NN)) && void 0 !== nN ? nN : FN(eN, NN)
    }

    function BN(NN) {
      try {
        return eN(46478)(`./${NN}.png`)
      } catch {
        return null
      }
    }
  },
  45936: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45944: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45949: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45953: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45958: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45964: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45967: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45970: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45979: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45985: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45988: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45994: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  46002: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  46004: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  46010: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  46018: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  46021: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  46024: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  46033: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  46036: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  46040: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  46045: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  46054: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  46061: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  46066: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  46073: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  46079: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  46085: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  46094: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  46099: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  46107: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  46114: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  46118: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  46126: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  46132: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  46135: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  46144: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  46147: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  46149: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  46154: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  46162: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  46167: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  46171: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  46173: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  46179: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  46184: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  46189: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  46193: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46201: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46205: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46214: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46219: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46227: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46229: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46235: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46237: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46244: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46249: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46258: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46260: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46265: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46273: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46279: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46282: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46291: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46296: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46299: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46305: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46309: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46314: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46322: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46328: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46335: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46338: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46340: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46348: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46351: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46354: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46360: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46368: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46372: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46375: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46377: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46382: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46386: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46395: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46400: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46408: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46417: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46426: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46430: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46434: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46442: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46448: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46452: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46460: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46480: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46486: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46488: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46497: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46503: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46508: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46517: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46522: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46525: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46531: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46533: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46537: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46540: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46544: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46552: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46469: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);