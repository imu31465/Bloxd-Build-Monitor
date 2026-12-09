export const id = 83;
export const ids = [83];
export const modules = {
  45605: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      blockTextureUrl: () => Ae,
      followBundledTextures: () => ne,
      ingameIconUrl: () => Ke,
      itemSpriteUrl: () => oe,
      notFoundUrl: () => ie,
      particleUrl: () => we
    });
    var le = je(39581),
      Me = je(2393),
      ae = je(2724),
      Re = je(5327);

    function ne() {
      (0, ae.u)((() => {
        (0, Me.e)()
      }))
    }

    function Ye(ee, Qe) {
      const je = (0, ae.s)();
      if (null === je) return null;
      try {
        return je.getDefaultTexture(ee, Qe).url
      } catch {
        return null
      }
    }

    function re(ee, Qe) {
      return `${je.p}${ee}${encodeURIComponent(Qe)}.png`
    }

    function oe(ee) {
      var Qe;
      const je = "static/items/964ad434efb25c9d/";
      return (0, le.e)(ee) ? null !== (Qe = function(ee) {
        return Ye(ee, Re.g.ITEM)
      }(ee)) && void 0 !== Qe ? Qe : re(je, ee) : null
    }

    function Ke(ee) {
      try {
        return je(45607)(`./${ee}.png`)
      } catch {
        return null
      }
    }

    function ie() {
      return je(46150)
    }

    function Ae(ee) {
      var Qe;
      const je = "static/blocks/68d8a2bcff9f3628/";
      return ee.includes("[") ? null : null !== (Qe = function(ee) {
        return Ye(ee, Re.g.BLOCK)
      }(ee)) && void 0 !== Qe ? Qe : re(je, ee)
    }

    function we(ee) {
      try {
        return je(46156)(`./${ee}.png`)
      } catch {
        return null
      }
    }
  },
  45607: (ee, Qe, je) => {
    var le = {
      "./Air Walk.png": 45614,
      "./Antlers Bonus.png": 45622,
      "./Arrow Damage Enchantment.png": 45624,
      "./Arrow Speed Enchantment.png": 45628,
      "./Attack Speed Enchantment.png": 45635,
      "./Blindness.png": 45642,
      "./Boating.png": 45649,
      "./Bounciness.png": 45651,
      "./Brain Rot.png": 45654,
      "./Break Speed Enchantment.png": 45659,
      "./Bunny Hop.png": 45663,
      "./Critical Damage Enchantment.png": 45669,
      "./Cross.png": 45674,
      "./Damage Enchantment.png": 45681,
      "./Damage Reduction.png": 45689,
      "./Damage.png": 45696,
      "./Digging Aura Enchantment.png": 45701,
      "./Dotted Friendship.png": 45708,
      "./Double Jump.png": 45715,
      "./Double Poop.png": 45723,
      "./Draugr Knight Head.png": 45730,
      "./Draugr Warper Head.png": 45732,
      "./Empty Hunger.png": 45740,
      "./FallDamage.png": 45745,
      "./Farming Aura Enchantment.png": 45747,
      "./Farming Yield Enchantment.png": 45750,
      "./Feather Falling.png": 45752,
      "./Feed Aura.png": 45758,
      "./Firecracker Boost Enchantment.png": 45766,
      "./Firecracker Cooldown Enchantment.png": 45773,
      "./Fist.png": 45777,
      "./Friends.png": 45780,
      "./Friendship.png": 45789,
      "./Frozen.png": 45796,
      "./Gliding Speed Enchantment.png": 45802,
      "./Gliding.png": 45805,
      "./Glowing.png": 45810,
      "./Haste.png": 45812,
      "./Healing Pulse.png": 45820,
      "./Health Enchantment.png": 45824,
      "./Health Regen Enchantment.png": 45833,
      "./Health Regen.png": 45836,
      "./Health.png": 45838,
      "./HealthShield.png": 45843,
      "./Heat Resistance.png": 45851,
      "./Horizontal Knockback Enchantment.png": 45857,
      "./Hunger.png": 45864,
      "./Hydrated.png": 45873,
      "./Invisible.png": 45881,
      "./Irradiated.png": 45883,
      "./Jump Boost.png": 45888,
      "./Knockback Resist Enchantment.png": 45895,
      "./Lifesteal.png": 45899,
      "./Lumber Aura Enchantment.png": 45903,
      "./Magma Golem Head.png": 45909,
      "./Max Health.png": 45914,
      "./Mining Aura Enchantment.png": 45920,
      "./Mining Yield Enchantment.png": 45928,
      "./Mining Yield.png": 45933,
      "./Mob Slayer.png": 45935,
      "./Mob Yield.png": 45944,
      "./Momentum Enchantment.png": 45953,
      "./Mystery Fish.png": 45957,
      "./Night Vision.png": 45960,
      "./Obsidian Boating.png": 45969,
      "./Pack Leader.png": 45977,
      "./Pickpocketer.png": 45986,
      "./Pixelated Heart.png": 45992,
      "./Poison Claws.png": 45999,
      "./Poisoned.png": 46006,
      "./Poopy.png": 46009,
      "./Protection Enchantment.png": 46013,
      "./Question Mark.png": 46021,
      "./Quick Charge Enchantment.png": 46023,
      "./Rainbow Wool.png": 46032,
      "./Rested Aura.png": 46037,
      "./Rested Damage.png": 46043,
      "./Rested Farming Yield.png": 46051,
      "./Rested Haste.png": 46059,
      "./Rested Speed.png": 46061,
      "./Riding Speed.png": 46066,
      "./Riding.png": 46070,
      "./Self Yield.png": 46072,
      "./Slowness.png": 46079,
      "./Speed.png": 46083,
      "./Stomp Damage Enchantment.png": 46089,
      "./Thief.png": 46094,
      "./Thorns.png": 46101,
      "./Trader Black.png": 46110,
      "./Trader Blue.png": 46119,
      "./Trader Piggy.png": 46123,
      "./Vertical Knockback Enchantment.png": 46129,
      "./VoidJump.png": 46135,
      "./Wall Climbing.png": 46137,
      "./Weakness.png": 46141,
      "./X-Ray Vision.png": 46144
    };

    function Me(ee) {
      var Qe = ae(ee);
      return je(Qe)
    }

    function ae(ee) {
      if (!je.o(le, ee)) {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }
      return le[ee]
    }
    Me.keys = function() {
      return Object.keys(le)
    }, Me.resolve = ae, ee.exports = Me, Me.id = 45607
  },
  46156: (ee, Qe, je) => {
    var le = {
      "./arrow.png": 46159,
      "./bubble.png": 46161,
      "./critical_hit.png": 46170,
      "./drift.png": 46178,
      "./effect_5.png": 46183,
      "./fishingFishSilhouette.png": 46188,
      "./generic_2.png": 46194,
      "./glint.png": 46197,
      "./heart.png": 46206,
      "./pixel_puff_6.png": 46210,
      "./scary_face.png": 46213,
      "./snowflake.png": 46219,
      "./soul_0.png": 46228,
      "./square_particle.png": 46233,
      "./z-particle.png": 46239
    };

    function Me(ee) {
      var Qe = ae(ee);
      return je(Qe)
    }

    function ae(ee) {
      if (!je.o(le, ee)) {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }
      return le[ee]
    }
    Me.keys = function() {
      return Object.keys(le)
    }, Me.resolve = ae, ee.exports = Me, Me.id = 46156
  },
  45614: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45622: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45624: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45628: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45635: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45642: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45649: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45651: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45654: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45659: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45663: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45669: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45674: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45681: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45689: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45696: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45701: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45708: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45715: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45723: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45730: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45732: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45740: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45745: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45747: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45750: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45752: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45758: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45766: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45773: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45777: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45780: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45789: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45796: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45802: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45805: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45810: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45812: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45820: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45824: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45833: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45836: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45838: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45843: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45851: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45857: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45864: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45873: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45881: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45883: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45888: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45895: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45899: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45903: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45909: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45914: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45920: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45928: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45933: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45935: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45944: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45953: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45957: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45960: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45969: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45977: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45986: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45992: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45999: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46006: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46009: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46013: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46021: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46023: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46032: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46037: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46043: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46051: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46059: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46061: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46066: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46070: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46072: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46079: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46083: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46089: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46094: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46101: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46110: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46119: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46123: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46129: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46135: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46137: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46141: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46144: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46159: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46161: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46170: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46178: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46183: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46188: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46194: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46197: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46206: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46210: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46213: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46219: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46228: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46233: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46239: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46150: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);