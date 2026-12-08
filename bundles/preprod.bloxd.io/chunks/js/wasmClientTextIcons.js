export const id = 83;
export const ids = [83];
export const modules = {
  45724: (PP, JP, RP) => {
    var AP = {
      "./Air Walk.png": 45733,
      "./Antlers Bonus.png": 45736,
      "./Arrow Damage Enchantment.png": 45742,
      "./Arrow Speed Enchantment.png": 45744,
      "./Attack Speed Enchantment.png": 45753,
      "./Blindness.png": 45759,
      "./Boating.png": 45763,
      "./Bounciness.png": 45768,
      "./Brain Rot.png": 45774,
      "./Break Speed Enchantment.png": 45777,
      "./Bunny Hop.png": 45785,
      "./Critical Damage Enchantment.png": 45791,
      "./Cross.png": 45800,
      "./Damage Enchantment.png": 45808,
      "./Damage Reduction.png": 45815,
      "./Damage.png": 45822,
      "./Digging Aura Enchantment.png": 45830,
      "./Dotted Friendship.png": 45834,
      "./Double Jump.png": 45841,
      "./Double Poop.png": 45846,
      "./Draugr Knight Head.png": 45853,
      "./Draugr Warper Head.png": 45856,
      "./Empty Hunger.png": 45858,
      "./FallDamage.png": 45867,
      "./Farming Aura Enchantment.png": 45874,
      "./Farming Yield Enchantment.png": 45878,
      "./Feather Falling.png": 45882,
      "./Feed Aura.png": 45889,
      "./Firecracker Boost Enchantment.png": 45895,
      "./Firecracker Cooldown Enchantment.png": 45902,
      "./Fist.png": 45905,
      "./Friends.png": 45909,
      "./Friendship.png": 45911,
      "./Frozen.png": 45916,
      "./Gliding Speed Enchantment.png": 45919,
      "./Gliding.png": 45927,
      "./Glowing.png": 45932,
      "./Haste.png": 45941,
      "./Healing Pulse.png": 45948,
      "./Health Enchantment.png": 45950,
      "./Health Regen Enchantment.png": 45959,
      "./Health Regen.png": 45968,
      "./Health.png": 45972,
      "./HealthShield.png": 45977,
      "./Heat Resistance.png": 45983,
      "./Horizontal Knockback Enchantment.png": 45990,
      "./Hunger.png": 45999,
      "./Hydrated.png": 46008,
      "./Invisible.png": 46017,
      "./Irradiated.png": 46026,
      "./Jump Boost.png": 46031,
      "./Knockback Resist Enchantment.png": 46035,
      "./Lifesteal.png": 46037,
      "./Lumber Aura Enchantment.png": 46039,
      "./Magma Golem Head.png": 46045,
      "./Max Health.png": 46049,
      "./Mining Aura Enchantment.png": 46052,
      "./Mining Yield Enchantment.png": 46055,
      "./Mining Yield.png": 46060,
      "./Mob Slayer.png": 46067,
      "./Mob Yield.png": 46069,
      "./Momentum Enchantment.png": 46078,
      "./Mystery Fish.png": 46081,
      "./Night Vision.png": 46083,
      "./Obsidian Boating.png": 46088,
      "./Pack Leader.png": 46092,
      "./Pickpocketer.png": 46100,
      "./Pixelated Heart.png": 46102,
      "./Poison Claws.png": 46106,
      "./Poisoned.png": 46114,
      "./Poopy.png": 46117,
      "./Protection Enchantment.png": 46124,
      "./Question Mark.png": 46127,
      "./Quick Charge Enchantment.png": 46132,
      "./Rainbow Wool.png": 46134,
      "./Rested Aura.png": 46136,
      "./Rested Damage.png": 46142,
      "./Rested Farming Yield.png": 46150,
      "./Rested Haste.png": 46153,
      "./Rested Speed.png": 46161,
      "./Riding Speed.png": 46165,
      "./Riding.png": 46173,
      "./Self Yield.png": 46178,
      "./Slowness.png": 46185,
      "./Speed.png": 46188,
      "./Stomp Damage Enchantment.png": 46197,
      "./Thief.png": 46201,
      "./Thorns.png": 46208,
      "./Trader Black.png": 46216,
      "./Trader Blue.png": 46221,
      "./Trader Piggy.png": 46226,
      "./Vertical Knockback Enchantment.png": 46235,
      "./VoidJump.png": 46239,
      "./Wall Climbing.png": 46247,
      "./Weakness.png": 46251,
      "./X-Ray Vision.png": 46260
    };

    function fP(PP) {
      var JP = sP(PP);
      return RP(JP)
    }

    function sP(PP) {
      if (!RP.o(AP, PP)) {
        var JP = new Error("Cannot find module '" + PP + "'");
        throw JP.code = "MODULE_NOT_FOUND", JP
      }
      return AP[PP]
    }
    fP.keys = function() {
      return Object.keys(AP)
    }, fP.resolve = sP, PP.exports = fP, fP.id = 45724
  },
  46269: (PP, JP, RP) => {
    var AP = {
      "./arrow.png": 46275,
      "./bubble.png": 46279,
      "./critical_hit.png": 46283,
      "./drift.png": 46287,
      "./effect_5.png": 46294,
      "./fishingFishSilhouette.png": 46300,
      "./generic_2.png": 46302,
      "./glint.png": 46306,
      "./heart.png": 46312,
      "./pixel_puff_6.png": 46317,
      "./scary_face.png": 46323,
      "./snowflake.png": 46330,
      "./soul_0.png": 46334,
      "./square_particle.png": 46340,
      "./z-particle.png": 46343
    };

    function fP(PP) {
      var JP = sP(PP);
      return RP(JP)
    }

    function sP(PP) {
      if (!RP.o(AP, PP)) {
        var JP = new Error("Cannot find module '" + PP + "'");
        throw JP.code = "MODULE_NOT_FOUND", JP
      }
      return AP[PP]
    }
    fP.keys = function() {
      return Object.keys(AP)
    }, fP.resolve = sP, PP.exports = fP, fP.id = 46269
  },
  45717: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      blockTextureUrl: () => vP,
      followBundledTextures: () => GP,
      ingameIconUrl: () => gP,
      itemSpriteUrl: () => IP,
      notFoundUrl: () => jP,
      particleUrl: () => yP
    });
    var AP = RP(39649),
      fP = RP(2419),
      sP = RP(2772),
      SP = RP(5337);

    function GP() {
      (0, sP.p)((() => {
        (0, fP.d)()
      }))
    }

    function lP(PP, JP) {
      const RP = (0, sP.l)();
      if (null === RP) return null;
      try {
        return RP.getDefaultTexture(PP, JP).url
      } catch {
        return null
      }
    }

    function wP(PP, JP) {
      return `${RP.p}${PP}${encodeURIComponent(JP)}.png`
    }

    function IP(PP) {
      var JP;
      const RP = "static/items/964ad434efb25c9d/";
      return (0, AP.d)(PP) ? null !== (JP = function(PP) {
        return lP(PP, SP.h.ITEM)
      }(PP)) && void 0 !== JP ? JP : wP(RP, PP) : null
    }

    function gP(PP) {
      try {
        return RP(45724)(`./${PP}.png`)
      } catch {
        return null
      }
    }

    function jP() {
      return RP(46267)
    }

    function vP(PP) {
      var JP;
      const RP = "static/blocks/68d8a2bcff9f3628/";
      return PP.includes("[") ? null : null !== (JP = function(PP) {
        return lP(PP, SP.h.BLOCK)
      }(PP)) && void 0 !== JP ? JP : wP(RP, PP)
    }

    function yP(PP) {
      try {
        return RP(46269)(`./${PP}.png`)
      } catch {
        return null
      }
    }
  },
  45733: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45736: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45742: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45744: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45753: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45759: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45763: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45768: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45774: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45777: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45785: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45791: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45800: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45808: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45815: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45822: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45830: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45834: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45841: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45846: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45853: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45856: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45858: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45867: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45874: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45878: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45882: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45889: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45895: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45902: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45905: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45909: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45911: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45916: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45919: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45927: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45932: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45941: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45948: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45950: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45959: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45968: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45972: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45977: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45983: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45990: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45999: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  46008: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46017: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46026: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46031: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46035: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46037: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46039: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46045: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46049: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46052: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46055: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46060: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46067: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46069: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46078: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46081: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46083: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46088: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46092: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46100: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46102: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46106: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46114: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46117: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46124: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46127: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46132: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46134: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46136: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46142: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46150: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46153: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46161: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46165: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46173: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46178: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46185: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46188: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46197: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46201: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46208: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46216: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46221: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46226: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46235: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46239: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46247: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46251: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46260: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46275: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46279: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46283: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46287: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46294: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46300: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46302: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46306: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46312: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46317: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46323: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46330: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46334: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46340: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46343: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46267: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);