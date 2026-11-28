export const id = 74;
export const ids = [74];
export const modules = {
  43176: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      blockTextureUrl: () => RJ,
      followBundledTextures: () => PJ,
      ingameIconUrl: () => hJ,
      itemSpriteUrl: () => iJ,
      notFoundUrl: () => SJ,
      particleUrl: () => CJ
    });
    var eJ = cJ(37775),
      sJ = cJ(2094),
      nJ = cJ(2315),
      WJ = cJ(4485);

    function PJ() {
      (0, nJ.r)((() => {
        (0, sJ.d)()
      }))
    }

    function xJ(JJ, ZJ) {
      const cJ = (0, nJ.o)();
      if (null === cJ) return null;
      try {
        return cJ.getDefaultTexture(JJ, ZJ).url
      } catch {
        return null
      }
    }

    function FJ(JJ, ZJ) {
      return `${cJ.p}${JJ}${encodeURIComponent(ZJ)}.png`
    }

    function iJ(JJ) {
      var ZJ;
      const cJ = "static/items/ebe659c2e2d3ef4e/";
      return (0, eJ.e)(JJ) ? null !== (ZJ = function(JJ) {
        return xJ(JJ, WJ.f.ITEM)
      }(JJ)) && void 0 !== ZJ ? ZJ : FJ(cJ, JJ) : null
    }

    function hJ(JJ) {
      try {
        return cJ(43184)(`./${JJ}.png`)
      } catch {
        return null
      }
    }

    function SJ() {
      return cJ(43730)
    }

    function RJ(JJ) {
      var ZJ;
      const cJ = "static/blocks/b5f33a3f7a665ddf/";
      return JJ.includes("[") ? null : null !== (ZJ = function(JJ) {
        return xJ(JJ, WJ.f.BLOCK)
      }(JJ)) && void 0 !== ZJ ? ZJ : FJ(cJ, JJ)
    }

    function CJ(JJ) {
      try {
        return cJ(43735)(`./${JJ}.png`)
      } catch {
        return null
      }
    }
  },
  43184: (JJ, ZJ, cJ) => {
    var eJ = {
      "./Air Walk.png": 43189,
      "./Antlers Bonus.png": 43192,
      "./Arrow Damage Enchantment.png": 43198,
      "./Arrow Speed Enchantment.png": 43204,
      "./Attack Speed Enchantment.png": 43207,
      "./Blindness.png": 43211,
      "./Boating.png": 43217,
      "./Bounciness.png": 43223,
      "./Brain Rot.png": 43228,
      "./Break Speed Enchantment.png": 43232,
      "./Bunny Hop.png": 43241,
      "./Critical Damage Enchantment.png": 43250,
      "./Cross.png": 43259,
      "./Damage Enchantment.png": 43267,
      "./Damage Reduction.png": 43276,
      "./Damage.png": 43278,
      "./Digging Aura Enchantment.png": 43281,
      "./Dotted Friendship.png": 43286,
      "./Double Jump.png": 43293,
      "./Double Poop.png": 43301,
      "./Draugr Knight Head.png": 43306,
      "./Draugr Warper Head.png": 43308,
      "./Empty Hunger.png": 43316,
      "./FallDamage.png": 43322,
      "./Farming Aura Enchantment.png": 43330,
      "./Farming Yield Enchantment.png": 43335,
      "./Feather Falling.png": 43341,
      "./Feed Aura.png": 43348,
      "./Firecracker Boost Enchantment.png": 43355,
      "./Firecracker Cooldown Enchantment.png": 43357,
      "./Fist.png": 43364,
      "./Friends.png": 43369,
      "./Friendship.png": 43373,
      "./Frozen.png": 43375,
      "./Gliding Speed Enchantment.png": 43383,
      "./Gliding.png": 43388,
      "./Glowing.png": 43397,
      "./Haste.png": 43399,
      "./Healing Pulse.png": 43407,
      "./Health Enchantment.png": 43414,
      "./Health Regen Enchantment.png": 43418,
      "./Health Regen.png": 43421,
      "./Health.png": 43426,
      "./HealthShield.png": 43431,
      "./Heat Resistance.png": 43438,
      "./Horizontal Knockback Enchantment.png": 43447,
      "./Hunger.png": 43450,
      "./Hydrated.png": 43457,
      "./Invisible.png": 43466,
      "./Irradiated.png": 43472,
      "./Jump Boost.png": 43481,
      "./Knockback Resist Enchantment.png": 43487,
      "./Lifesteal.png": 43493,
      "./Lumber Aura Enchantment.png": 43499,
      "./Magma Golem Head.png": 43502,
      "./Max Health.png": 43510,
      "./Mining Aura Enchantment.png": 43514,
      "./Mining Yield Enchantment.png": 43516,
      "./Mining Yield.png": 43519,
      "./Mob Slayer.png": 43524,
      "./Mob Yield.png": 43533,
      "./Momentum Enchantment.png": 43539,
      "./Mystery Fish.png": 43542,
      "./Night Vision.png": 43548,
      "./Obsidian Boating.png": 43556,
      "./Pack Leader.png": 43562,
      "./Pickpocketer.png": 43568,
      "./Pixelated Heart.png": 43571,
      "./Poison Claws.png": 43578,
      "./Poisoned.png": 43586,
      "./Poopy.png": 43592,
      "./Protection Enchantment.png": 43595,
      "./Question Mark.png": 43599,
      "./Quick Charge Enchantment.png": 43606,
      "./Rainbow Wool.png": 43609,
      "./Rested Aura.png": 43612,
      "./Rested Damage.png": 43617,
      "./Rested Farming Yield.png": 43620,
      "./Rested Haste.png": 43629,
      "./Rested Speed.png": 43632,
      "./Riding Speed.png": 43637,
      "./Riding.png": 43644,
      "./Self Yield.png": 43647,
      "./Slowness.png": 43655,
      "./Speed.png": 43664,
      "./Stomp Damage Enchantment.png": 43667,
      "./Thief.png": 43671,
      "./Thorns.png": 43675,
      "./Trader Black.png": 43683,
      "./Trader Blue.png": 43688,
      "./Trader Piggy.png": 43693,
      "./Vertical Knockback Enchantment.png": 43700,
      "./VoidJump.png": 43705,
      "./Wall Climbing.png": 43712,
      "./Weakness.png": 43720,
      "./X-Ray Vision.png": 43722
    };

    function sJ(JJ) {
      var ZJ = nJ(JJ);
      return cJ(ZJ)
    }

    function nJ(JJ) {
      if (!cJ.o(eJ, JJ)) {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }
      return eJ[JJ]
    }
    sJ.keys = function() {
      return Object.keys(eJ)
    }, sJ.resolve = nJ, JJ.exports = sJ, sJ.id = 43184
  },
  43735: (JJ, ZJ, cJ) => {
    var eJ = {
      "./arrow.png": 43741,
      "./bubble.png": 43745,
      "./critical_hit.png": 43753,
      "./drift.png": 43758,
      "./effect_5.png": 43763,
      "./fishingFishSilhouette.png": 43766,
      "./generic_2.png": 43772,
      "./glint.png": 43779,
      "./heart.png": 43783,
      "./scary_face.png": 43792,
      "./snowflake.png": 43798,
      "./soul_0.png": 43803,
      "./square_particle.png": 43805,
      "./z-particle.png": 43807
    };

    function sJ(JJ) {
      var ZJ = nJ(JJ);
      return cJ(ZJ)
    }

    function nJ(JJ) {
      if (!cJ.o(eJ, JJ)) {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }
      return eJ[JJ]
    }
    sJ.keys = function() {
      return Object.keys(eJ)
    }, sJ.resolve = nJ, JJ.exports = sJ, sJ.id = 43735
  },
  43189: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43192: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43198: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43204: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43207: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43211: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43217: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43223: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43228: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43232: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43241: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43250: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43259: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43267: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43276: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43278: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43281: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43286: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43293: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43301: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43306: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43308: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43316: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43322: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43330: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43335: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43341: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43348: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43355: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43357: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43364: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43369: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43373: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43375: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43383: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43388: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43397: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43399: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43407: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43414: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43418: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43421: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43426: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43431: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43438: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43447: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43450: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43457: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43466: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43472: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43481: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43487: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43493: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43499: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43502: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  43510: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  43514: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  43516: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  43519: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  43524: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  43533: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  43539: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  43542: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  43548: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  43556: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  43562: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  43568: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  43571: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  43578: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  43586: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  43592: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  43595: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  43599: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  43606: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  43609: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  43612: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  43617: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  43620: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  43629: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  43632: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  43637: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  43644: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  43647: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  43655: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  43664: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  43667: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  43671: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  43675: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  43683: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  43688: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  43693: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  43700: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  43705: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  43712: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  43720: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  43722: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  43741: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  43745: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  43753: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  43758: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  43763: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  43766: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  43772: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  43779: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  43783: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  43792: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  43798: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  43803: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  43805: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  43807: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  43730: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);