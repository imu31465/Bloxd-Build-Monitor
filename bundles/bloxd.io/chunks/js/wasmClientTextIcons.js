export const id = 75;
export const ids = [75];
export const modules = {
  43791: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      blockTextureUrl: () => Xx,
      followBundledTextures: () => Jx,
      ingameIconUrl: () => ox,
      itemSpriteUrl: () => Dx,
      notFoundUrl: () => ix,
      particleUrl: () => Ix
    });
    var rx = Ox(38420),
      Kx = Ox(2322),
      hx = Ox(2559),
      cx = Ox(4681);

    function Jx() {
      (0, hx.l)((() => {
        (0, Kx.e)()
      }))
    }

    function tx(xx, Hx) {
      const Ox = (0, hx.j)();
      if (null === Ox) return null;
      try {
        return Ox.getDefaultTexture(xx, Hx).url
      } catch {
        return null
      }
    }

    function Sx(xx, Hx) {
      return `${Ox.p}${xx}${encodeURIComponent(Hx)}.png`
    }

    function Dx(xx) {
      var Hx;
      const Ox = "static/items/ebe659c2e2d3ef4e/";
      return (0, rx.b)(xx) ? null !== (Hx = function(xx) {
        return tx(xx, cx.h.ITEM)
      }(xx)) && void 0 !== Hx ? Hx : Sx(Ox, xx) : null
    }

    function ox(xx) {
      try {
        return Ox(43793)(`./${xx}.png`)
      } catch {
        return null
      }
    }

    function ix() {
      return Ox(44356)
    }

    function Xx(xx) {
      var Hx;
      const Ox = "static/blocks/65207924db047842/";
      return xx.includes("[") ? null : null !== (Hx = function(xx) {
        return tx(xx, cx.h.BLOCK)
      }(xx)) && void 0 !== Hx ? Hx : Sx(Ox, xx)
    }

    function Ix(xx) {
      try {
        return Ox(44360)(`./${xx}.png`)
      } catch {
        return null
      }
    }
  },
  43793: (xx, Hx, Ox) => {
    var rx = {
      "./Air Walk.png": 43797,
      "./Antlers Bonus.png": 43800,
      "./Arrow Damage Enchantment.png": 43808,
      "./Arrow Speed Enchantment.png": 43815,
      "./Attack Speed Enchantment.png": 43822,
      "./Blindness.png": 43824,
      "./Boating.png": 43833,
      "./Bounciness.png": 43836,
      "./Brain Rot.png": 43841,
      "./Break Speed Enchantment.png": 43846,
      "./Bunny Hop.png": 43851,
      "./Critical Damage Enchantment.png": 43858,
      "./Cross.png": 43866,
      "./Damage Enchantment.png": 43875,
      "./Damage Reduction.png": 43883,
      "./Damage.png": 43886,
      "./Digging Aura Enchantment.png": 43893,
      "./Dotted Friendship.png": 43895,
      "./Double Jump.png": 43898,
      "./Double Poop.png": 43907,
      "./Draugr Knight Head.png": 43915,
      "./Draugr Warper Head.png": 43922,
      "./Empty Hunger.png": 43930,
      "./FallDamage.png": 43939,
      "./Farming Aura Enchantment.png": 43947,
      "./Farming Yield Enchantment.png": 43953,
      "./Feather Falling.png": 43961,
      "./Feed Aura.png": 43963,
      "./Firecracker Boost Enchantment.png": 43966,
      "./Firecracker Cooldown Enchantment.png": 43972,
      "./Fist.png": 43978,
      "./Friends.png": 43985,
      "./Friendship.png": 43991,
      "./Frozen.png": 43997,
      "./Gliding Speed Enchantment.png": 44006,
      "./Gliding.png": 44012,
      "./Glowing.png": 44015,
      "./Haste.png": 44022,
      "./Healing Pulse.png": 44030,
      "./Health Enchantment.png": 44034,
      "./Health Regen Enchantment.png": 44043,
      "./Health Regen.png": 44051,
      "./Health.png": 44058,
      "./HealthShield.png": 44063,
      "./Heat Resistance.png": 44072,
      "./Horizontal Knockback Enchantment.png": 44081,
      "./Hunger.png": 44086,
      "./Hydrated.png": 44090,
      "./Invisible.png": 44092,
      "./Irradiated.png": 44095,
      "./Jump Boost.png": 44100,
      "./Knockback Resist Enchantment.png": 44104,
      "./Lifesteal.png": 44113,
      "./Lumber Aura Enchantment.png": 44121,
      "./Magma Golem Head.png": 44126,
      "./Max Health.png": 44134,
      "./Mining Aura Enchantment.png": 44137,
      "./Mining Yield Enchantment.png": 44142,
      "./Mining Yield.png": 44148,
      "./Mob Slayer.png": 44152,
      "./Mob Yield.png": 44161,
      "./Momentum Enchantment.png": 44163,
      "./Mystery Fish.png": 44168,
      "./Night Vision.png": 44177,
      "./Obsidian Boating.png": 44185,
      "./Pack Leader.png": 44187,
      "./Pickpocketer.png": 44192,
      "./Pixelated Heart.png": 44199,
      "./Poison Claws.png": 44203,
      "./Poisoned.png": 44212,
      "./Poopy.png": 44220,
      "./Protection Enchantment.png": 44228,
      "./Question Mark.png": 44230,
      "./Quick Charge Enchantment.png": 44235,
      "./Rainbow Wool.png": 44237,
      "./Rested Aura.png": 44239,
      "./Rested Damage.png": 44243,
      "./Rested Farming Yield.png": 44249,
      "./Rested Haste.png": 44257,
      "./Rested Speed.png": 44260,
      "./Riding Speed.png": 44268,
      "./Riding.png": 44270,
      "./Self Yield.png": 44274,
      "./Slowness.png": 44277,
      "./Speed.png": 44282,
      "./Stomp Damage Enchantment.png": 44286,
      "./Thief.png": 44293,
      "./Thorns.png": 44302,
      "./Trader Black.png": 44309,
      "./Trader Blue.png": 44316,
      "./Trader Piggy.png": 44319,
      "./Vertical Knockback Enchantment.png": 44327,
      "./VoidJump.png": 44333,
      "./Wall Climbing.png": 44335,
      "./Weakness.png": 44342,
      "./X-Ray Vision.png": 44350
    };

    function Kx(xx) {
      var Hx = hx(xx);
      return Ox(Hx)
    }

    function hx(xx) {
      if (!Ox.o(rx, xx)) {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }
      return rx[xx]
    }
    Kx.keys = function() {
      return Object.keys(rx)
    }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 43793
  },
  44360: (xx, Hx, Ox) => {
    var rx = {
      "./arrow.png": 44369,
      "./bubble.png": 44377,
      "./critical_hit.png": 44385,
      "./drift.png": 44387,
      "./effect_5.png": 44391,
      "./fishingFishSilhouette.png": 44400,
      "./generic_2.png": 44406,
      "./glint.png": 44408,
      "./heart.png": 44415,
      "./scary_face.png": 44419,
      "./snowflake.png": 44422,
      "./soul_0.png": 44425,
      "./square_particle.png": 44431,
      "./z-particle.png": 44440
    };

    function Kx(xx) {
      var Hx = hx(xx);
      return Ox(Hx)
    }

    function hx(xx) {
      if (!Ox.o(rx, xx)) {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }
      return rx[xx]
    }
    Kx.keys = function() {
      return Object.keys(rx)
    }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 44360
  },
  43797: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43800: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43808: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43815: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43822: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43824: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43833: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43836: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43841: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43846: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43851: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43858: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43866: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43875: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43883: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43886: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43893: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43895: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43898: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43907: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43915: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43922: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43930: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43939: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43947: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43953: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43961: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43963: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43966: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43972: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43978: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43985: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43991: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43997: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44006: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44012: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44015: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44022: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44030: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44034: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44043: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44051: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44058: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44063: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44072: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44081: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44086: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44090: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44092: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44095: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44100: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44104: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44113: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44121: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44126: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44134: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44137: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44142: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44148: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44152: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44161: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44163: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44168: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44177: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44185: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44187: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44192: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44199: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44203: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44212: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44220: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44228: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44230: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44235: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44237: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44239: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44243: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44249: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44257: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44260: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44268: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44270: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44274: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44277: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44282: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44286: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44293: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44302: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44309: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44316: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44319: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44327: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44333: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44335: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44342: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44350: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44369: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44377: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44385: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44387: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44391: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44400: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44406: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44408: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44415: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44419: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44422: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44425: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44431: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44440: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44356: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);