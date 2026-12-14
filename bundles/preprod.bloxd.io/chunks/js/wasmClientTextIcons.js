export const id = 84;
export const ids = [84];
export const modules = {
  44620: (pp, op, gp) => {
    var Zp = {
      "./Air Walk.png": 44624,
      "./Antlers Bonus.png": 44633,
      "./Arrow Damage Enchantment.png": 44640,
      "./Arrow Speed Enchantment.png": 44647,
      "./Attack Speed Enchantment.png": 44656,
      "./Blindness.png": 44659,
      "./Boating.png": 44664,
      "./Bounciness.png": 44670,
      "./Brain Rot.png": 44674,
      "./Break Speed Enchantment.png": 44681,
      "./Bunny Hop.png": 44689,
      "./Critical Damage Enchantment.png": 44695,
      "./Cross.png": 44698,
      "./Damage Enchantment.png": 44707,
      "./Damage Reduction.png": 44714,
      "./Damage.png": 44719,
      "./Digging Aura Enchantment.png": 44723,
      "./Dotted Friendship.png": 44730,
      "./Double Jump.png": 44735,
      "./Double Poop.png": 44739,
      "./Draugr Knight Head.png": 44743,
      "./Draugr Warper Head.png": 44747,
      "./Empty Hunger.png": 44750,
      "./FallDamage.png": 44755,
      "./Farming Aura Enchantment.png": 44762,
      "./Farming Yield Enchantment.png": 44766,
      "./Feather Falling.png": 44768,
      "./Feed Aura.png": 44770,
      "./Firecracker Boost Enchantment.png": 44779,
      "./Firecracker Cooldown Enchantment.png": 44787,
      "./Fist.png": 44792,
      "./Friends.png": 44800,
      "./Friendship.png": 44802,
      "./Frozen.png": 44810,
      "./Gliding Speed Enchantment.png": 44816,
      "./Gliding.png": 44824,
      "./Glowing.png": 44833,
      "./Haste.png": 44837,
      "./Healing Pulse.png": 44839,
      "./Health Enchantment.png": 44847,
      "./Health Regen Enchantment.png": 44849,
      "./Health Regen.png": 44855,
      "./Health.png": 44859,
      "./HealthShield.png": 44867,
      "./Heat Resistance.png": 44874,
      "./Horizontal Knockback Enchantment.png": 44877,
      "./Hunger.png": 44879,
      "./Hydrated.png": 44881,
      "./Invisible.png": 44889,
      "./Irradiated.png": 44897,
      "./Jump Boost.png": 44904,
      "./Knockback Resist Enchantment.png": 44910,
      "./Lifesteal.png": 44916,
      "./Lumber Aura Enchantment.png": 44920,
      "./Magma Golem Head.png": 44927,
      "./Max Health.png": 44935,
      "./Mining Aura Enchantment.png": 44942,
      "./Mining Yield Enchantment.png": 44950,
      "./Mining Yield.png": 44958,
      "./Mob Slayer.png": 44961,
      "./Mob Yield.png": 44966,
      "./Momentum Enchantment.png": 44970,
      "./Mystery Fish.png": 44977,
      "./Night Vision.png": 44986,
      "./Obsidian Boating.png": 44989,
      "./Pack Leader.png": 44997,
      "./Pickpocketer.png": 45006,
      "./Pixelated Heart.png": 45015,
      "./Poison Claws.png": 45019,
      "./Poisoned.png": 45024,
      "./Poopy.png": 45032,
      "./Protection Enchantment.png": 45040,
      "./Question Mark.png": 45046,
      "./Quick Charge Enchantment.png": 45051,
      "./Rainbow Wool.png": 45058,
      "./Rested Aura.png": 45064,
      "./Rested Damage.png": 45070,
      "./Rested Farming Yield.png": 45078,
      "./Rested Haste.png": 45084,
      "./Rested Speed.png": 45086,
      "./Riding Speed.png": 45095,
      "./Riding.png": 45100,
      "./Self Yield.png": 45109,
      "./Slowness.png": 45113,
      "./Speed.png": 45117,
      "./Stomp Damage Enchantment.png": 45124,
      "./Thief.png": 45129,
      "./Thorns.png": 45136,
      "./Trader Black.png": 45139,
      "./Trader Blue.png": 45145,
      "./Trader Piggy.png": 45153,
      "./Vertical Knockback Enchantment.png": 45161,
      "./VoidJump.png": 45170,
      "./Wall Climbing.png": 45179,
      "./Weakness.png": 45183,
      "./X-Ray Vision.png": 45191
    };

    function Tp(pp) {
      var op = zp(pp);
      return gp(op)
    }

    function zp(pp) {
      if (!gp.o(Zp, pp)) {
        var op = new Error("Cannot find module '" + pp + "'");
        throw op.code = "MODULE_NOT_FOUND", op
      }
      return Zp[pp]
    }
    Tp.keys = function() {
      return Object.keys(Zp)
    }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 44620
  },
  45204: (pp, op, gp) => {
    var Zp = {
      "./arrow.png": 45209,
      "./bubble.png": 45215,
      "./critical_hit.png": 45218,
      "./drift.png": 45227,
      "./effect_5.png": 45229,
      "./fishingFishSilhouette.png": 45235,
      "./generic_2.png": 45237,
      "./glint.png": 45243,
      "./heart.png": 45250,
      "./pixel_puff_6.png": 45254,
      "./scary_face.png": 45263,
      "./snowflake.png": 45266,
      "./soul_0.png": 45275,
      "./square_particle.png": 45284,
      "./z-particle.png": 45290
    };

    function Tp(pp) {
      var op = zp(pp);
      return gp(op)
    }

    function zp(pp) {
      if (!gp.o(Zp, pp)) {
        var op = new Error("Cannot find module '" + pp + "'");
        throw op.code = "MODULE_NOT_FOUND", op
      }
      return Zp[pp]
    }
    Tp.keys = function() {
      return Object.keys(Zp)
    }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 45204
  },
  44617: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      blockTextureUrl: () => jp,
      followBundledTextures: () => Dp,
      ingameIconUrl: () => lp,
      itemSpriteUrl: () => Ip,
      notFoundUrl: () => bp,
      particleUrl: () => qp
    });
    var Zp = gp(40762),
      Tp = gp(2623),
      zp = gp(2977),
      Op = gp(5948);

    function Dp() {
      (0, zp.n)((() => {
        (0, Tp.d)()
      }))
    }

    function ap(pp, op) {
      const gp = (0, zp.m)();
      if (null === gp) return null;
      try {
        return gp.getDefaultTexture(pp, op).url
      } catch {
        return null
      }
    }

    function Bp(pp, op) {
      return `${gp.p}${pp}${encodeURIComponent(op)}.png`
    }

    function Ip(pp) {
      var op;
      const gp = "static/items/964ad434efb25c9d/";
      return (0, Zp.d)(pp) ? null !== (op = function(pp) {
        return ap(pp, Op.d.ITEM)
      }(pp)) && void 0 !== op ? op : Bp(gp, pp) : null
    }

    function lp(pp) {
      try {
        return gp(44620)(`./${pp}.png`)
      } catch {
        return null
      }
    }

    function bp() {
      return gp(45200)
    }

    function jp(pp) {
      var op;
      const gp = "static/blocks/ebe42cb89e3e31a2/";
      return pp.includes("[") ? null : null !== (op = function(pp) {
        return ap(pp, Op.d.BLOCK)
      }(pp)) && void 0 !== op ? op : Bp(gp, pp)
    }

    function qp(pp) {
      try {
        return gp(45204)(`./${pp}.png`)
      } catch {
        return null
      }
    }
  },
  44624: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44633: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44640: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44647: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44656: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44659: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44664: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44670: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44674: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44681: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44689: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44695: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44698: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44707: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44714: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44719: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44723: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44730: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44735: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44739: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44743: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44747: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44750: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44755: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44762: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44766: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44768: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44770: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44779: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44787: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44792: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44800: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44802: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44810: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44816: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44824: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44833: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44837: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44839: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44847: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44849: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44855: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44859: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44867: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44874: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44877: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44879: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44881: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44889: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44897: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44904: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44910: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44916: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44920: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44927: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44935: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44942: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44950: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44958: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44961: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44966: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44970: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44977: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44986: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44989: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44997: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45006: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45015: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45019: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45024: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45032: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45040: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45046: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45051: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45058: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45064: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45070: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45078: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45084: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45086: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45095: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45100: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45109: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45113: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45117: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45124: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45129: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45136: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45139: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45145: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45153: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45161: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45170: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45179: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45183: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45191: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45209: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45215: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45218: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45227: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45229: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45235: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45237: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45243: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45250: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45254: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45263: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45266: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45275: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45284: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45290: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45200: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);