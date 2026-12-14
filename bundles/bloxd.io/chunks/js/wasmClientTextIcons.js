export const id = 84;
export const ids = [84];
export const modules = {
  44857: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      blockTextureUrl: () => CY,
      followBundledTextures: () => BY,
      ingameIconUrl: () => ZY,
      itemSpriteUrl: () => pY,
      notFoundUrl: () => fY,
      particleUrl: () => oY
    });
    var lY = bY(40976),
      HY = bY(2561),
      vY = bY(2879),
      qY = bY(5818);

    function BY() {
      (0, vY.q)((() => {
        (0, HY.c)()
      }))
    }

    function VY(YY, QY) {
      const bY = (0, vY.o)();
      if (null === bY) return null;
      try {
        return bY.getDefaultTexture(YY, QY).url
      } catch {
        return null
      }
    }

    function yY(YY, QY) {
      return `${bY.p}${YY}${encodeURIComponent(QY)}.png`
    }

    function pY(YY) {
      var QY;
      const bY = "static/items/964ad434efb25c9d/";
      return (0, lY.c)(YY) ? null !== (QY = function(YY) {
        return VY(YY, qY.f.ITEM)
      }(YY)) && void 0 !== QY ? QY : yY(bY, YY) : null
    }

    function ZY(YY) {
      try {
        return bY(44860)(`./${YY}.png`)
      } catch {
        return null
      }
    }

    function fY() {
      return bY(45392)
    }

    function CY(YY) {
      var QY;
      const bY = "static/blocks/ebe42cb89e3e31a2/";
      return YY.includes("[") ? null : null !== (QY = function(YY) {
        return VY(YY, qY.f.BLOCK)
      }(YY)) && void 0 !== QY ? QY : yY(bY, YY)
    }

    function oY(YY) {
      try {
        return bY(45396)(`./${YY}.png`)
      } catch {
        return null
      }
    }
  },
  44860: (YY, QY, bY) => {
    var lY = {
      "./Air Walk.png": 44867,
      "./Antlers Bonus.png": 44870,
      "./Arrow Damage Enchantment.png": 44875,
      "./Arrow Speed Enchantment.png": 44880,
      "./Attack Speed Enchantment.png": 44889,
      "./Blindness.png": 44891,
      "./Boating.png": 44896,
      "./Bounciness.png": 44900,
      "./Brain Rot.png": 44909,
      "./Break Speed Enchantment.png": 44917,
      "./Bunny Hop.png": 44922,
      "./Critical Damage Enchantment.png": 44929,
      "./Cross.png": 44935,
      "./Damage Enchantment.png": 44940,
      "./Damage Reduction.png": 44946,
      "./Damage.png": 44948,
      "./Digging Aura Enchantment.png": 44955,
      "./Dotted Friendship.png": 44957,
      "./Double Jump.png": 44965,
      "./Double Poop.png": 44970,
      "./Draugr Knight Head.png": 44974,
      "./Draugr Warper Head.png": 44983,
      "./Empty Hunger.png": 44991,
      "./FallDamage.png": 44997,
      "./Farming Aura Enchantment.png": 45003,
      "./Farming Yield Enchantment.png": 45012,
      "./Feather Falling.png": 45015,
      "./Feed Aura.png": 45021,
      "./Firecracker Boost Enchantment.png": 45029,
      "./Firecracker Cooldown Enchantment.png": 45036,
      "./Fist.png": 45039,
      "./Friends.png": 45048,
      "./Friendship.png": 45050,
      "./Frozen.png": 45055,
      "./Gliding Speed Enchantment.png": 45059,
      "./Gliding.png": 45064,
      "./Glowing.png": 45071,
      "./Haste.png": 45074,
      "./Healing Pulse.png": 45080,
      "./Health Enchantment.png": 45089,
      "./Health Regen Enchantment.png": 45098,
      "./Health Regen.png": 45101,
      "./Health.png": 45109,
      "./HealthShield.png": 45113,
      "./Heat Resistance.png": 45120,
      "./Horizontal Knockback Enchantment.png": 45124,
      "./Hunger.png": 45130,
      "./Hydrated.png": 45132,
      "./Invisible.png": 45137,
      "./Irradiated.png": 45143,
      "./Jump Boost.png": 45148,
      "./Knockback Resist Enchantment.png": 45150,
      "./Lifesteal.png": 45157,
      "./Lumber Aura Enchantment.png": 45163,
      "./Magma Golem Head.png": 45167,
      "./Max Health.png": 45170,
      "./Mining Aura Enchantment.png": 45173,
      "./Mining Yield Enchantment.png": 45175,
      "./Mining Yield.png": 45178,
      "./Mob Slayer.png": 45184,
      "./Mob Yield.png": 45188,
      "./Momentum Enchantment.png": 45194,
      "./Mystery Fish.png": 45196,
      "./Night Vision.png": 45205,
      "./Obsidian Boating.png": 45208,
      "./Pack Leader.png": 45210,
      "./Pickpocketer.png": 45216,
      "./Pixelated Heart.png": 45223,
      "./Poison Claws.png": 45232,
      "./Poisoned.png": 45234,
      "./Poopy.png": 45236,
      "./Protection Enchantment.png": 45239,
      "./Question Mark.png": 45248,
      "./Quick Charge Enchantment.png": 45250,
      "./Rainbow Wool.png": 45254,
      "./Rested Aura.png": 45263,
      "./Rested Damage.png": 45265,
      "./Rested Farming Yield.png": 45272,
      "./Rested Haste.png": 45276,
      "./Rested Speed.png": 45284,
      "./Riding Speed.png": 45289,
      "./Riding.png": 45297,
      "./Self Yield.png": 45300,
      "./Slowness.png": 45308,
      "./Speed.png": 45314,
      "./Stomp Damage Enchantment.png": 45323,
      "./Thief.png": 45327,
      "./Thorns.png": 45335,
      "./Trader Black.png": 45342,
      "./Trader Blue.png": 45349,
      "./Trader Piggy.png": 45358,
      "./Vertical Knockback Enchantment.png": 45367,
      "./VoidJump.png": 45374,
      "./Wall Climbing.png": 45377,
      "./Weakness.png": 45380,
      "./X-Ray Vision.png": 45388
    };

    function HY(YY) {
      var QY = vY(YY);
      return bY(QY)
    }

    function vY(YY) {
      if (!bY.o(lY, YY)) {
        var QY = new Error("Cannot find module '" + YY + "'");
        throw QY.code = "MODULE_NOT_FOUND", QY
      }
      return lY[YY]
    }
    HY.keys = function() {
      return Object.keys(lY)
    }, HY.resolve = vY, YY.exports = HY, HY.id = 44860
  },
  45396: (YY, QY, bY) => {
    var lY = {
      "./arrow.png": 45398,
      "./bubble.png": 45401,
      "./critical_hit.png": 45409,
      "./drift.png": 45414,
      "./effect_5.png": 45421,
      "./fishingFishSilhouette.png": 45424,
      "./generic_2.png": 45431,
      "./glint.png": 45439,
      "./heart.png": 45448,
      "./pixel_puff_6.png": 45457,
      "./scary_face.png": 45463,
      "./snowflake.png": 45466,
      "./soul_0.png": 45474,
      "./square_particle.png": 45483,
      "./z-particle.png": 45489
    };

    function HY(YY) {
      var QY = vY(YY);
      return bY(QY)
    }

    function vY(YY) {
      if (!bY.o(lY, YY)) {
        var QY = new Error("Cannot find module '" + YY + "'");
        throw QY.code = "MODULE_NOT_FOUND", QY
      }
      return lY[YY]
    }
    HY.keys = function() {
      return Object.keys(lY)
    }, HY.resolve = vY, YY.exports = HY, HY.id = 45396
  },
  44867: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44870: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44875: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44880: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44889: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44891: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44896: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44900: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44909: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44917: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44922: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44929: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44935: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44940: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44946: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44948: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44955: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44957: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44965: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44970: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44974: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44983: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44991: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44997: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45003: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45012: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45015: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45021: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45029: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45036: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45039: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45048: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45050: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45055: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45059: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45064: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45071: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45074: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45080: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45089: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45098: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45101: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45109: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45113: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45120: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45124: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45130: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45132: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45137: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45143: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45148: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45150: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45157: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45163: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45167: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45170: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45173: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45175: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45178: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45184: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45188: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45194: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45196: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45205: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45208: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45210: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45216: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45223: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45232: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45234: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45236: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45239: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45248: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45250: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45254: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45263: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45265: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45272: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45276: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45284: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45289: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45297: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45300: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45308: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45314: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45323: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45327: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45335: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45342: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45349: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45358: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45367: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45374: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45377: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45380: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45388: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45398: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45401: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45409: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45414: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45421: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45424: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45431: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45439: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45448: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45457: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45463: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45466: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45474: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45483: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45489: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45392: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);