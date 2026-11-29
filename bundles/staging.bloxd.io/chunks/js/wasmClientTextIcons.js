export const id = 74;
export const ids = [74];
export const modules = {
  43215: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      blockTextureUrl: () => PX,
      followBundledTextures: () => oX,
      ingameIconUrl: () => dX,
      itemSpriteUrl: () => cX,
      notFoundUrl: () => hX,
      particleUrl: () => GX
    });
    var fX = CX(37735),
      aX = CX(2150),
      nX = CX(2364),
      AX = CX(4406);

    function oX() {
      (0, nX.o)((() => {
        (0, aX.e)()
      }))
    }

    function iX(XX, RX) {
      const CX = (0, nX.n)();
      if (null === CX) return null;
      try {
        return CX.getDefaultTexture(XX, RX).url
      } catch {
        return null
      }
    }

    function LX(XX, RX) {
      return `${CX.p}${XX}${encodeURIComponent(RX)}.png`
    }

    function cX(XX) {
      var RX;
      const CX = "static/items/ebe659c2e2d3ef4e/";
      return (0, fX.e)(XX) ? null !== (RX = function(XX) {
        return iX(XX, AX.h.ITEM)
      }(XX)) && void 0 !== RX ? RX : LX(CX, XX) : null
    }

    function dX(XX) {
      try {
        return CX(43224)(`./${XX}.png`)
      } catch {
        return null
      }
    }

    function hX() {
      return CX(43749)
    }

    function PX(XX) {
      var RX;
      const CX = "static/blocks/b5f33a3f7a665ddf/";
      return XX.includes("[") ? null : null !== (RX = function(XX) {
        return iX(XX, AX.h.BLOCK)
      }(XX)) && void 0 !== RX ? RX : LX(CX, XX)
    }

    function GX(XX) {
      try {
        return CX(43755)(`./${XX}.png`)
      } catch {
        return null
      }
    }
  },
  43224: (XX, RX, CX) => {
    var fX = {
      "./Air Walk.png": 43229,
      "./Antlers Bonus.png": 43234,
      "./Arrow Damage Enchantment.png": 43241,
      "./Arrow Speed Enchantment.png": 43247,
      "./Attack Speed Enchantment.png": 43253,
      "./Blindness.png": 43260,
      "./Boating.png": 43268,
      "./Bounciness.png": 43276,
      "./Brain Rot.png": 43280,
      "./Break Speed Enchantment.png": 43285,
      "./Bunny Hop.png": 43288,
      "./Critical Damage Enchantment.png": 43290,
      "./Cross.png": 43292,
      "./Damage Enchantment.png": 43300,
      "./Damage Reduction.png": 43308,
      "./Damage.png": 43312,
      "./Digging Aura Enchantment.png": 43314,
      "./Dotted Friendship.png": 43319,
      "./Double Jump.png": 43323,
      "./Double Poop.png": 43329,
      "./Draugr Knight Head.png": 43336,
      "./Draugr Warper Head.png": 43345,
      "./Empty Hunger.png": 43351,
      "./FallDamage.png": 43354,
      "./Farming Aura Enchantment.png": 43358,
      "./Farming Yield Enchantment.png": 43366,
      "./Feather Falling.png": 43374,
      "./Feed Aura.png": 43380,
      "./Firecracker Boost Enchantment.png": 43383,
      "./Firecracker Cooldown Enchantment.png": 43386,
      "./Fist.png": 43393,
      "./Friends.png": 43402,
      "./Friendship.png": 43404,
      "./Frozen.png": 43408,
      "./Gliding Speed Enchantment.png": 43412,
      "./Gliding.png": 43415,
      "./Glowing.png": 43423,
      "./Haste.png": 43429,
      "./Healing Pulse.png": 43435,
      "./Health Enchantment.png": 43443,
      "./Health Regen Enchantment.png": 43451,
      "./Health Regen.png": 43456,
      "./Health.png": 43461,
      "./HealthShield.png": 43469,
      "./Heat Resistance.png": 43471,
      "./Horizontal Knockback Enchantment.png": 43474,
      "./Hunger.png": 43478,
      "./Hydrated.png": 43484,
      "./Invisible.png": 43486,
      "./Irradiated.png": 43488,
      "./Jump Boost.png": 43491,
      "./Knockback Resist Enchantment.png": 43495,
      "./Lifesteal.png": 43497,
      "./Lumber Aura Enchantment.png": 43505,
      "./Magma Golem Head.png": 43511,
      "./Max Health.png": 43513,
      "./Mining Aura Enchantment.png": 43516,
      "./Mining Yield Enchantment.png": 43520,
      "./Mining Yield.png": 43528,
      "./Mob Slayer.png": 43533,
      "./Mob Yield.png": 43542,
      "./Momentum Enchantment.png": 43546,
      "./Mystery Fish.png": 43553,
      "./Night Vision.png": 43560,
      "./Obsidian Boating.png": 43562,
      "./Pack Leader.png": 43567,
      "./Pickpocketer.png": 43574,
      "./Pixelated Heart.png": 43582,
      "./Poison Claws.png": 43584,
      "./Poisoned.png": 43586,
      "./Poopy.png": 43595,
      "./Protection Enchantment.png": 43602,
      "./Question Mark.png": 43604,
      "./Quick Charge Enchantment.png": 43613,
      "./Rainbow Wool.png": 43622,
      "./Rested Aura.png": 43631,
      "./Rested Damage.png": 43635,
      "./Rested Farming Yield.png": 43638,
      "./Rested Haste.png": 43644,
      "./Rested Speed.png": 43651,
      "./Riding Speed.png": 43659,
      "./Riding.png": 43663,
      "./Self Yield.png": 43665,
      "./Slowness.png": 43673,
      "./Speed.png": 43680,
      "./Stomp Damage Enchantment.png": 43687,
      "./Thief.png": 43694,
      "./Thorns.png": 43697,
      "./Trader Black.png": 43705,
      "./Trader Blue.png": 43708,
      "./Trader Piggy.png": 43710,
      "./Vertical Knockback Enchantment.png": 43715,
      "./VoidJump.png": 43723,
      "./Wall Climbing.png": 43731,
      "./Weakness.png": 43737,
      "./X-Ray Vision.png": 43746
    };

    function aX(XX) {
      var RX = nX(XX);
      return CX(RX)
    }

    function nX(XX) {
      if (!CX.o(fX, XX)) {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }
      return fX[XX]
    }
    aX.keys = function() {
      return Object.keys(fX)
    }, aX.resolve = nX, XX.exports = aX, aX.id = 43224
  },
  43755: (XX, RX, CX) => {
    var fX = {
      "./arrow.png": 43759,
      "./bubble.png": 43765,
      "./critical_hit.png": 43774,
      "./drift.png": 43781,
      "./effect_5.png": 43788,
      "./fishingFishSilhouette.png": 43794,
      "./generic_2.png": 43799,
      "./glint.png": 43803,
      "./heart.png": 43808,
      "./scary_face.png": 43814,
      "./snowflake.png": 43821,
      "./soul_0.png": 43826,
      "./square_particle.png": 43832,
      "./z-particle.png": 43839
    };

    function aX(XX) {
      var RX = nX(XX);
      return CX(RX)
    }

    function nX(XX) {
      if (!CX.o(fX, XX)) {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }
      return fX[XX]
    }
    aX.keys = function() {
      return Object.keys(fX)
    }, aX.resolve = nX, XX.exports = aX, aX.id = 43755
  },
  43229: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43234: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43241: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43247: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43253: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43260: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43268: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43276: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43280: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43285: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43288: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43290: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43292: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43300: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43308: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43312: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43314: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43319: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43323: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43329: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43336: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43345: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43351: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43354: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43358: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43366: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43374: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43380: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43383: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43386: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43393: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43402: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43404: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43408: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43412: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43415: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43423: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43429: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43435: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43443: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43451: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43456: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43461: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43469: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43471: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43474: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43478: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43484: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43486: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43488: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43491: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43495: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43497: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43505: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43511: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  43513: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  43516: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  43520: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  43528: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  43533: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  43542: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  43546: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  43553: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  43560: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  43562: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  43567: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  43574: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  43582: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  43584: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  43586: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  43595: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  43602: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  43604: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  43613: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  43622: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  43631: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  43635: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  43638: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  43644: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  43651: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  43659: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  43663: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  43665: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  43673: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  43680: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  43687: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  43694: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  43697: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  43705: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  43708: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  43710: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  43715: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  43723: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  43731: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  43737: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  43746: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  43759: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  43765: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  43774: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  43781: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  43788: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  43794: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  43799: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  43803: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  43808: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  43814: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  43821: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  43826: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  43832: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  43839: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  43749: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);