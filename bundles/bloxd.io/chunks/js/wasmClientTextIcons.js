export const id = 74;
export const ids = [74];
export const modules = {
  43018: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      blockTextureUrl: () => It,
      followBundledTextures: () => Dt,
      ingameIconUrl: () => Vt,
      itemSpriteUrl: () => Jt,
      notFoundUrl: () => pt,
      particleUrl: () => Tt
    });
    var dt = bt(37710),
      qt = bt(2067),
      Kt = bt(2293),
      Wt = bt(4398);

    function Dt() {
      (0, Kt.l)((() => {
        (0, qt.b)()
      }))
    }

    function Qt(tt, jt) {
      const bt = (0, Kt.i)();
      if (null === bt) return null;
      try {
        return bt.getDefaultTexture(tt, jt).url
      } catch {
        return null
      }
    }

    function Ct(tt, jt) {
      return `${bt.p}${tt}${encodeURIComponent(jt)}.png`
    }

    function Jt(tt) {
      var jt;
      const bt = "static/items/ebe659c2e2d3ef4e/";
      return (0, dt.d)(tt) ? null !== (jt = function(tt) {
        return Qt(tt, Wt.f.ITEM)
      }(tt)) && void 0 !== jt ? jt : Ct(bt, tt) : null
    }

    function Vt(tt) {
      try {
        return bt(43022)(`./${tt}.png`)
      } catch {
        return null
      }
    }

    function pt() {
      return bt(43555)
    }

    function It(tt) {
      var jt;
      const bt = "static/blocks/b5f33a3f7a665ddf/";
      return tt.includes("[") ? null : null !== (jt = function(tt) {
        return Qt(tt, Wt.f.BLOCK)
      }(tt)) && void 0 !== jt ? jt : Ct(bt, tt)
    }

    function Tt(tt) {
      try {
        return bt(43563)(`./${tt}.png`)
      } catch {
        return null
      }
    }
  },
  43022: (tt, jt, bt) => {
    var dt = {
      "./Air Walk.png": 43025,
      "./Antlers Bonus.png": 43032,
      "./Arrow Damage Enchantment.png": 43036,
      "./Arrow Speed Enchantment.png": 43042,
      "./Attack Speed Enchantment.png": 43046,
      "./Blindness.png": 43051,
      "./Boating.png": 43057,
      "./Bounciness.png": 43066,
      "./Brain Rot.png": 43074,
      "./Break Speed Enchantment.png": 43079,
      "./Bunny Hop.png": 43087,
      "./Critical Damage Enchantment.png": 43095,
      "./Cross.png": 43097,
      "./Damage Enchantment.png": 43102,
      "./Damage Reduction.png": 43111,
      "./Damage.png": 43116,
      "./Digging Aura Enchantment.png": 43123,
      "./Dotted Friendship.png": 43130,
      "./Double Jump.png": 43135,
      "./Double Poop.png": 43138,
      "./Draugr Knight Head.png": 43145,
      "./Draugr Warper Head.png": 43148,
      "./Empty Hunger.png": 43157,
      "./FallDamage.png": 43160,
      "./Farming Aura Enchantment.png": 43166,
      "./Farming Yield Enchantment.png": 43168,
      "./Feather Falling.png": 43172,
      "./Feed Aura.png": 43179,
      "./Firecracker Boost Enchantment.png": 43188,
      "./Firecracker Cooldown Enchantment.png": 43191,
      "./Fist.png": 43195,
      "./Friends.png": 43201,
      "./Friendship.png": 43205,
      "./Frozen.png": 43207,
      "./Gliding Speed Enchantment.png": 43211,
      "./Gliding.png": 43216,
      "./Glowing.png": 43220,
      "./Haste.png": 43226,
      "./Healing Pulse.png": 43231,
      "./Health Enchantment.png": 43238,
      "./Health Regen Enchantment.png": 43246,
      "./Health Regen.png": 43248,
      "./Health.png": 43256,
      "./HealthShield.png": 43264,
      "./Heat Resistance.png": 43272,
      "./Horizontal Knockback Enchantment.png": 43281,
      "./Hunger.png": 43283,
      "./Hydrated.png": 43285,
      "./Invisible.png": 43289,
      "./Irradiated.png": 43291,
      "./Jump Boost.png": 43296,
      "./Knockback Resist Enchantment.png": 43300,
      "./Lifesteal.png": 43304,
      "./Lumber Aura Enchantment.png": 43312,
      "./Magma Golem Head.png": 43314,
      "./Max Health.png": 43318,
      "./Mining Aura Enchantment.png": 43326,
      "./Mining Yield Enchantment.png": 43335,
      "./Mining Yield.png": 43343,
      "./Mob Slayer.png": 43351,
      "./Mob Yield.png": 43360,
      "./Momentum Enchantment.png": 43363,
      "./Mystery Fish.png": 43371,
      "./Night Vision.png": 43379,
      "./Obsidian Boating.png": 43388,
      "./Pack Leader.png": 43392,
      "./Pickpocketer.png": 43400,
      "./Pixelated Heart.png": 43403,
      "./Poison Claws.png": 43409,
      "./Poisoned.png": 43412,
      "./Poopy.png": 43415,
      "./Protection Enchantment.png": 43417,
      "./Question Mark.png": 43424,
      "./Quick Charge Enchantment.png": 43429,
      "./Rainbow Wool.png": 43438,
      "./Rested Aura.png": 43440,
      "./Rested Damage.png": 43442,
      "./Rested Farming Yield.png": 43446,
      "./Rested Haste.png": 43449,
      "./Rested Speed.png": 43456,
      "./Riding Speed.png": 43463,
      "./Riding.png": 43468,
      "./Self Yield.png": 43477,
      "./Slowness.png": 43482,
      "./Speed.png": 43491,
      "./Stomp Damage Enchantment.png": 43493,
      "./Thief.png": 43499,
      "./Thorns.png": 43507,
      "./Trader Black.png": 43511,
      "./Trader Blue.png": 43515,
      "./Trader Piggy.png": 43522,
      "./Vertical Knockback Enchantment.png": 43529,
      "./VoidJump.png": 43536,
      "./Wall Climbing.png": 43544,
      "./Weakness.png": 43546,
      "./X-Ray Vision.png": 43553
    };

    function qt(tt) {
      var jt = Kt(tt);
      return bt(jt)
    }

    function Kt(tt) {
      if (!bt.o(dt, tt)) {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }
      return dt[tt]
    }
    qt.keys = function() {
      return Object.keys(dt)
    }, qt.resolve = Kt, tt.exports = qt, qt.id = 43022
  },
  43563: (tt, jt, bt) => {
    var dt = {
      "./arrow.png": 43565,
      "./bubble.png": 43567,
      "./critical_hit.png": 43572,
      "./drift.png": 43580,
      "./effect_5.png": 43589,
      "./fishingFishSilhouette.png": 43594,
      "./generic_2.png": 43597,
      "./glint.png": 43600,
      "./heart.png": 43608,
      "./scary_face.png": 43610,
      "./snowflake.png": 43619,
      "./soul_0.png": 43623,
      "./square_particle.png": 43629,
      "./z-particle.png": 43636
    };

    function qt(tt) {
      var jt = Kt(tt);
      return bt(jt)
    }

    function Kt(tt) {
      if (!bt.o(dt, tt)) {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }
      return dt[tt]
    }
    qt.keys = function() {
      return Object.keys(dt)
    }, qt.resolve = Kt, tt.exports = qt, qt.id = 43563
  },
  43025: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43032: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43036: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43042: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43046: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43051: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43057: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43066: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43074: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43079: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43087: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43095: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43097: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43102: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43111: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43116: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43123: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43130: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43135: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43138: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43145: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43148: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43157: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43160: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43166: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43168: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43172: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43179: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43188: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43191: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43195: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43201: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43205: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43207: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43211: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43216: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43220: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43226: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43231: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43238: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43246: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43248: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43256: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43264: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43272: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43281: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43283: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43285: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43289: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43291: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43296: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43300: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43304: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43312: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43314: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  43318: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  43326: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  43335: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  43343: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  43351: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  43360: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  43363: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  43371: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  43379: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  43388: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  43392: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  43400: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  43403: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  43409: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  43412: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  43415: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  43417: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  43424: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  43429: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  43438: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  43440: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  43442: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  43446: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  43449: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  43456: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  43463: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  43468: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  43477: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  43482: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  43491: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  43493: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  43499: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  43507: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  43511: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  43515: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  43522: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  43529: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  43536: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  43544: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  43546: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  43553: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  43565: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  43567: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  43572: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  43580: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  43589: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  43594: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  43597: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  43600: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  43608: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  43610: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  43619: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  43623: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  43629: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  43636: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  43555: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);