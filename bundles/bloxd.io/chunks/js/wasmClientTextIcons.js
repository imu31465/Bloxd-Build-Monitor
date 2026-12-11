export const id = 84;
export const ids = [84];
export const modules = {
  43667: (xx, Ex, Hx) => {
    var Kx = {
      "./Air Walk.png": 43673,
      "./Antlers Bonus.png": 43681,
      "./Arrow Damage Enchantment.png": 43686,
      "./Arrow Speed Enchantment.png": 43690,
      "./Attack Speed Enchantment.png": 43697,
      "./Blindness.png": 43700,
      "./Boating.png": 43707,
      "./Bounciness.png": 43713,
      "./Brain Rot.png": 43722,
      "./Break Speed Enchantment.png": 43727,
      "./Bunny Hop.png": 43733,
      "./Critical Damage Enchantment.png": 43742,
      "./Cross.png": 43750,
      "./Damage Enchantment.png": 43755,
      "./Damage Reduction.png": 43762,
      "./Damage.png": 43770,
      "./Digging Aura Enchantment.png": 43777,
      "./Dotted Friendship.png": 43781,
      "./Double Jump.png": 43784,
      "./Double Poop.png": 43789,
      "./Draugr Knight Head.png": 43792,
      "./Draugr Warper Head.png": 43798,
      "./Empty Hunger.png": 43803,
      "./FallDamage.png": 43808,
      "./Farming Aura Enchantment.png": 43813,
      "./Farming Yield Enchantment.png": 43818,
      "./Feather Falling.png": 43825,
      "./Feed Aura.png": 43829,
      "./Firecracker Boost Enchantment.png": 43837,
      "./Firecracker Cooldown Enchantment.png": 43842,
      "./Fist.png": 43848,
      "./Friends.png": 43852,
      "./Friendship.png": 43861,
      "./Frozen.png": 43866,
      "./Gliding Speed Enchantment.png": 43869,
      "./Gliding.png": 43874,
      "./Glowing.png": 43878,
      "./Haste.png": 43883,
      "./Healing Pulse.png": 43892,
      "./Health Enchantment.png": 43900,
      "./Health Regen Enchantment.png": 43909,
      "./Health Regen.png": 43915,
      "./Health.png": 43921,
      "./HealthShield.png": 43923,
      "./Heat Resistance.png": 43932,
      "./Horizontal Knockback Enchantment.png": 43938,
      "./Hunger.png": 43947,
      "./Hydrated.png": 43955,
      "./Invisible.png": 43959,
      "./Irradiated.png": 43966,
      "./Jump Boost.png": 43973,
      "./Knockback Resist Enchantment.png": 43979,
      "./Lifesteal.png": 43984,
      "./Lumber Aura Enchantment.png": 43988,
      "./Magma Golem Head.png": 43993,
      "./Max Health.png": 44001,
      "./Mining Aura Enchantment.png": 44005,
      "./Mining Yield Enchantment.png": 44010,
      "./Mining Yield.png": 44013,
      "./Mob Slayer.png": 44019,
      "./Mob Yield.png": 44024,
      "./Momentum Enchantment.png": 44031,
      "./Mystery Fish.png": 44039,
      "./Night Vision.png": 44043,
      "./Obsidian Boating.png": 44049,
      "./Pack Leader.png": 44057,
      "./Pickpocketer.png": 44060,
      "./Pixelated Heart.png": 44068,
      "./Poison Claws.png": 44076,
      "./Poisoned.png": 44081,
      "./Poopy.png": 44085,
      "./Protection Enchantment.png": 44093,
      "./Question Mark.png": 44101,
      "./Quick Charge Enchantment.png": 44110,
      "./Rainbow Wool.png": 44113,
      "./Rested Aura.png": 44117,
      "./Rested Damage.png": 44120,
      "./Rested Farming Yield.png": 44126,
      "./Rested Haste.png": 44134,
      "./Rested Speed.png": 44138,
      "./Riding Speed.png": 44146,
      "./Riding.png": 44149,
      "./Self Yield.png": 44158,
      "./Slowness.png": 44165,
      "./Speed.png": 44174,
      "./Stomp Damage Enchantment.png": 44177,
      "./Thief.png": 44183,
      "./Thorns.png": 44185,
      "./Trader Black.png": 44189,
      "./Trader Blue.png": 44197,
      "./Trader Piggy.png": 44203,
      "./Vertical Knockback Enchantment.png": 44212,
      "./VoidJump.png": 44216,
      "./Wall Climbing.png": 44222,
      "./Weakness.png": 44230,
      "./X-Ray Vision.png": 44238
    };

    function rx(xx) {
      var Ex = vx(xx);
      return Hx(Ex)
    }

    function vx(xx) {
      if (!Hx.o(Kx, xx)) {
        var Ex = new Error("Cannot find module '" + xx + "'");
        throw Ex.code = "MODULE_NOT_FOUND", Ex
      }
      return Kx[xx]
    }
    rx.keys = function() {
      return Object.keys(Kx)
    }, rx.resolve = vx, xx.exports = rx, rx.id = 43667
  },
  44246: (xx, Ex, Hx) => {
    var Kx = {
      "./arrow.png": 44255,
      "./bubble.png": 44262,
      "./critical_hit.png": 44265,
      "./drift.png": 44274,
      "./effect_5.png": 44279,
      "./fishingFishSilhouette.png": 44282,
      "./generic_2.png": 44284,
      "./glint.png": 44290,
      "./heart.png": 44296,
      "./pixel_puff_6.png": 44299,
      "./scary_face.png": 44304,
      "./snowflake.png": 44311,
      "./soul_0.png": 44316,
      "./square_particle.png": 44320,
      "./z-particle.png": 44323
    };

    function rx(xx) {
      var Ex = vx(xx);
      return Hx(Ex)
    }

    function vx(xx) {
      if (!Hx.o(Kx, xx)) {
        var Ex = new Error("Cannot find module '" + xx + "'");
        throw Ex.code = "MODULE_NOT_FOUND", Ex
      }
      return Kx[xx]
    }
    rx.keys = function() {
      return Object.keys(Kx)
    }, rx.resolve = vx, xx.exports = rx, rx.id = 44246
  },
  43661: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      blockTextureUrl: () => Px,
      followBundledTextures: () => ox,
      ingameIconUrl: () => px,
      itemSpriteUrl: () => Tx,
      notFoundUrl: () => hx,
      particleUrl: () => Zx
    });
    var Kx = Hx(39922),
      rx = Hx(2442),
      vx = Hx(2786),
      Bx = Hx(5629);

    function ox() {
      (0, vx.s)((() => {
        (0, rx.b)()
      }))
    }

    function fx(xx, Ex) {
      const Hx = (0, vx.p)();
      if (null === Hx) return null;
      try {
        return Hx.getDefaultTexture(xx, Ex).url
      } catch {
        return null
      }
    }

    function cx(xx, Ex) {
      return `${Hx.p}${xx}${encodeURIComponent(Ex)}.png`
    }

    function Tx(xx) {
      var Ex;
      const Hx = "static/items/964ad434efb25c9d/";
      return (0, Kx.c)(xx) ? null !== (Ex = function(xx) {
        return fx(xx, Bx.g.ITEM)
      }(xx)) && void 0 !== Ex ? Ex : cx(Hx, xx) : null
    }

    function px(xx) {
      try {
        return Hx(43667)(`./${xx}.png`)
      } catch {
        return null
      }
    }

    function hx() {
      return Hx(44241)
    }

    function Px(xx) {
      var Ex;
      const Hx = "static/blocks/68d8a2bcff9f3628/";
      return xx.includes("[") ? null : null !== (Ex = function(xx) {
        return fx(xx, Bx.g.BLOCK)
      }(xx)) && void 0 !== Ex ? Ex : cx(Hx, xx)
    }

    function Zx(xx) {
      try {
        return Hx(44246)(`./${xx}.png`)
      } catch {
        return null
      }
    }
  },
  43673: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43681: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43686: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43690: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43697: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43700: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43707: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43713: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43722: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43727: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43733: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43742: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43750: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43755: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43762: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43770: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43777: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43781: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43784: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43789: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43792: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43798: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43803: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43808: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43813: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43818: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43825: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43829: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43837: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43842: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43848: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43852: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43861: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43866: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43869: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43874: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43878: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43883: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43892: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43900: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43909: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43915: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43921: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43923: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43932: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43938: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43947: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43955: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43959: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43966: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43973: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43979: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43984: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43988: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43993: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44001: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44005: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44010: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44013: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44019: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44024: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44031: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44039: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44043: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44049: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44057: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44060: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44068: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44076: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44081: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44085: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44093: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44101: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44110: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44113: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44117: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44120: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44126: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44134: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44138: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44146: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44149: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44158: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44165: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44174: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44177: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44183: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44185: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44189: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44197: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44203: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44212: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44216: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44222: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44230: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44238: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44255: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44262: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44265: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44274: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44279: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44282: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44284: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44290: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44296: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44299: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  44304: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44311: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44316: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44320: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44323: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44241: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);