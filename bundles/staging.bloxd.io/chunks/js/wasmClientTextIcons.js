export const id = 83;
export const ids = [83];
export const modules = {
  45642: (ss, ws, Gs) => {
    var us = {
      "./Air Walk.png": 45651,
      "./Antlers Bonus.png": 45657,
      "./Arrow Damage Enchantment.png": 45660,
      "./Arrow Speed Enchantment.png": 45666,
      "./Attack Speed Enchantment.png": 45669,
      "./Blindness.png": 45672,
      "./Boating.png": 45677,
      "./Bounciness.png": 45682,
      "./Brain Rot.png": 45689,
      "./Break Speed Enchantment.png": 45694,
      "./Bunny Hop.png": 45702,
      "./Critical Damage Enchantment.png": 45708,
      "./Cross.png": 45710,
      "./Damage Enchantment.png": 45719,
      "./Damage Reduction.png": 45724,
      "./Damage.png": 45727,
      "./Digging Aura Enchantment.png": 45735,
      "./Dotted Friendship.png": 45739,
      "./Double Jump.png": 45743,
      "./Double Poop.png": 45749,
      "./Draugr Knight Head.png": 45752,
      "./Draugr Warper Head.png": 45759,
      "./Empty Hunger.png": 45761,
      "./FallDamage.png": 45764,
      "./Farming Aura Enchantment.png": 45766,
      "./Farming Yield Enchantment.png": 45768,
      "./Feather Falling.png": 45777,
      "./Feed Aura.png": 45779,
      "./Firecracker Boost Enchantment.png": 45788,
      "./Firecracker Cooldown Enchantment.png": 45792,
      "./Fist.png": 45801,
      "./Friends.png": 45804,
      "./Friendship.png": 45808,
      "./Frozen.png": 45817,
      "./Gliding Speed Enchantment.png": 45819,
      "./Gliding.png": 45827,
      "./Glowing.png": 45834,
      "./Haste.png": 45838,
      "./Healing Pulse.png": 45846,
      "./Health Enchantment.png": 45854,
      "./Health Regen Enchantment.png": 45858,
      "./Health Regen.png": 45862,
      "./Health.png": 45871,
      "./HealthShield.png": 45878,
      "./Heat Resistance.png": 45882,
      "./Horizontal Knockback Enchantment.png": 45889,
      "./Hunger.png": 45898,
      "./Hydrated.png": 45906,
      "./Invisible.png": 45914,
      "./Irradiated.png": 45921,
      "./Jump Boost.png": 45924,
      "./Knockback Resist Enchantment.png": 45933,
      "./Lifesteal.png": 45938,
      "./Lumber Aura Enchantment.png": 45942,
      "./Magma Golem Head.png": 45948,
      "./Max Health.png": 45955,
      "./Mining Aura Enchantment.png": 45962,
      "./Mining Yield Enchantment.png": 45970,
      "./Mining Yield.png": 45979,
      "./Mob Slayer.png": 45988,
      "./Mob Yield.png": 45992,
      "./Momentum Enchantment.png": 45998,
      "./Mystery Fish.png": 46004,
      "./Night Vision.png": 46013,
      "./Obsidian Boating.png": 46015,
      "./Pack Leader.png": 46021,
      "./Pickpocketer.png": 46023,
      "./Pixelated Heart.png": 46027,
      "./Poison Claws.png": 46031,
      "./Poisoned.png": 46039,
      "./Poopy.png": 46045,
      "./Protection Enchantment.png": 46054,
      "./Question Mark.png": 46056,
      "./Quick Charge Enchantment.png": 46060,
      "./Rainbow Wool.png": 46067,
      "./Rested Aura.png": 46071,
      "./Rested Damage.png": 46080,
      "./Rested Farming Yield.png": 46084,
      "./Rested Haste.png": 46090,
      "./Rested Speed.png": 46093,
      "./Riding Speed.png": 46098,
      "./Riding.png": 46103,
      "./Self Yield.png": 46108,
      "./Slowness.png": 46113,
      "./Speed.png": 46115,
      "./Stomp Damage Enchantment.png": 46118,
      "./Thief.png": 46120,
      "./Thorns.png": 46129,
      "./Trader Black.png": 46131,
      "./Trader Blue.png": 46137,
      "./Trader Piggy.png": 46143,
      "./Vertical Knockback Enchantment.png": 46151,
      "./VoidJump.png": 46153,
      "./Wall Climbing.png": 46157,
      "./Weakness.png": 46163,
      "./X-Ray Vision.png": 46172
    };

    function ns(ss) {
      var ws = cs(ss);
      return Gs(ws)
    }

    function cs(ss) {
      if (!Gs.o(us, ss)) {
        var ws = new Error("Cannot find module '" + ss + "'");
        throw ws.code = "MODULE_NOT_FOUND", ws
      }
      return us[ss]
    }
    ns.keys = function() {
      return Object.keys(us)
    }, ns.resolve = cs, ss.exports = ns, ns.id = 45642
  },
  46180: (ss, ws, Gs) => {
    var us = {
      "./arrow.png": 46184,
      "./bubble.png": 46192,
      "./critical_hit.png": 46201,
      "./drift.png": 46204,
      "./effect_5.png": 46210,
      "./fishingFishSilhouette.png": 46218,
      "./generic_2.png": 46227,
      "./glint.png": 46235,
      "./heart.png": 46237,
      "./pixel_puff_6.png": 46242,
      "./scary_face.png": 46247,
      "./snowflake.png": 46251,
      "./soul_0.png": 46259,
      "./square_particle.png": 46261,
      "./z-particle.png": 46265
    };

    function ns(ss) {
      var ws = cs(ss);
      return Gs(ws)
    }

    function cs(ss) {
      if (!Gs.o(us, ss)) {
        var ws = new Error("Cannot find module '" + ss + "'");
        throw ws.code = "MODULE_NOT_FOUND", ws
      }
      return us[ss]
    }
    ns.keys = function() {
      return Object.keys(us)
    }, ns.resolve = cs, ss.exports = ns, ns.id = 46180
  },
  45640: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      blockTextureUrl: () => xs,
      followBundledTextures: () => Ks,
      ingameIconUrl: () => Us,
      itemSpriteUrl: () => Zs,
      notFoundUrl: () => Ps,
      particleUrl: () => qs
    });
    var us = Gs(39778),
      ns = Gs(2319),
      cs = Gs(2657),
      Es = Gs(5513);

    function Ks() {
      (0, cs.p)((() => {
        (0, ns.e)()
      }))
    }

    function bs(ss, ws) {
      const Gs = (0, cs.l)();
      if (null === Gs) return null;
      try {
        return Gs.getDefaultTexture(ss, ws).url
      } catch {
        return null
      }
    }

    function os(ss, ws) {
      return `${Gs.p}${ss}${encodeURIComponent(ws)}.png`
    }

    function Zs(ss) {
      var ws;
      const Gs = "static/items/964ad434efb25c9d/";
      return (0, us.c)(ss) ? null !== (ws = function(ss) {
        return bs(ss, Es.f.ITEM)
      }(ss)) && void 0 !== ws ? ws : os(Gs, ss) : null
    }

    function Us(ss) {
      try {
        return Gs(45642)(`./${ss}.png`)
      } catch {
        return null
      }
    }

    function Ps() {
      return Gs(46174)
    }

    function xs(ss) {
      var ws;
      const Gs = "static/blocks/68d8a2bcff9f3628/";
      return ss.includes("[") ? null : null !== (ws = function(ss) {
        return bs(ss, Es.f.BLOCK)
      }(ss)) && void 0 !== ws ? ws : os(Gs, ss)
    }

    function qs(ss) {
      try {
        return Gs(46180)(`./${ss}.png`)
      } catch {
        return null
      }
    }
  },
  45651: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45657: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45660: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45666: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45669: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45672: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45677: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45682: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45689: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45694: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45702: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45708: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45710: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45719: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45724: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45727: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45735: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45739: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45743: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45749: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45752: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45759: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45761: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45764: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45766: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45768: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45777: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45779: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45788: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45792: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45801: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45804: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45808: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45817: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45819: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45827: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45834: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45838: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45846: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45854: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45858: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45862: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45871: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45878: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45882: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45889: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45898: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45906: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45914: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45921: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45924: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45933: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45938: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45942: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45948: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45955: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45962: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45970: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45979: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45988: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45992: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45998: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46004: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46013: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46015: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46021: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46023: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46027: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46031: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46039: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46045: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46054: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46056: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46060: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46067: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46071: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46080: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46084: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46090: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46093: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46098: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46103: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46108: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46113: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46115: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46118: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46120: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46129: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46131: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46137: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46143: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46151: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46153: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46157: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46163: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46172: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46184: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46192: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46201: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46204: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46210: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46218: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46227: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46235: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46237: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46242: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46247: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46251: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46259: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46261: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46265: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46174: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);