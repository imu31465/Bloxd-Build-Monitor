export const id = 81;
export const ids = [81];
export const modules = {
  44579: (FF, cF, IF) => {
    var KF = {
      "./Air Walk.png": 44584,
      "./Antlers Bonus.png": 44587,
      "./Arrow Damage Enchantment.png": 44593,
      "./Arrow Speed Enchantment.png": 44595,
      "./Attack Speed Enchantment.png": 44604,
      "./Blindness.png": 44612,
      "./Boating.png": 44618,
      "./Bounciness.png": 44626,
      "./Brain Rot.png": 44631,
      "./Break Speed Enchantment.png": 44636,
      "./Bunny Hop.png": 44640,
      "./Critical Damage Enchantment.png": 44645,
      "./Cross.png": 44651,
      "./Damage Enchantment.png": 44653,
      "./Damage Reduction.png": 44658,
      "./Damage.png": 44665,
      "./Digging Aura Enchantment.png": 44672,
      "./Dotted Friendship.png": 44678,
      "./Double Jump.png": 44686,
      "./Double Poop.png": 44691,
      "./Draugr Knight Head.png": 44697,
      "./Draugr Warper Head.png": 44700,
      "./Empty Hunger.png": 44708,
      "./FallDamage.png": 44713,
      "./Farming Aura Enchantment.png": 44717,
      "./Farming Yield Enchantment.png": 44722,
      "./Feather Falling.png": 44727,
      "./Feed Aura.png": 44732,
      "./Firecracker Boost Enchantment.png": 44736,
      "./Firecracker Cooldown Enchantment.png": 44740,
      "./Fist.png": 44743,
      "./Friends.png": 44746,
      "./Friendship.png": 44749,
      "./Frozen.png": 44756,
      "./Gliding Speed Enchantment.png": 44765,
      "./Gliding.png": 44768,
      "./Glowing.png": 44775,
      "./Haste.png": 44780,
      "./Healing Pulse.png": 44788,
      "./Health Enchantment.png": 44791,
      "./Health Regen Enchantment.png": 44800,
      "./Health Regen.png": 44807,
      "./Health.png": 44816,
      "./HealthShield.png": 44822,
      "./Heat Resistance.png": 44828,
      "./Horizontal Knockback Enchantment.png": 44836,
      "./Hunger.png": 44842,
      "./Hydrated.png": 44847,
      "./Invisible.png": 44854,
      "./Irradiated.png": 44856,
      "./Jump Boost.png": 44861,
      "./Knockback Resist Enchantment.png": 44866,
      "./Lifesteal.png": 44874,
      "./Lumber Aura Enchantment.png": 44878,
      "./Magma Golem Head.png": 44887,
      "./Max Health.png": 44889,
      "./Mining Aura Enchantment.png": 44891,
      "./Mining Yield Enchantment.png": 44899,
      "./Mining Yield.png": 44904,
      "./Mob Slayer.png": 44908,
      "./Mob Yield.png": 44911,
      "./Momentum Enchantment.png": 44919,
      "./Mystery Fish.png": 44923,
      "./Night Vision.png": 44929,
      "./Obsidian Boating.png": 44932,
      "./Pack Leader.png": 44937,
      "./Pickpocketer.png": 44941,
      "./Pixelated Heart.png": 44948,
      "./Poison Claws.png": 44954,
      "./Poisoned.png": 44958,
      "./Poopy.png": 44966,
      "./Protection Enchantment.png": 44973,
      "./Question Mark.png": 44975,
      "./Quick Charge Enchantment.png": 44983,
      "./Rainbow Wool.png": 44991,
      "./Rested Aura.png": 44998,
      "./Rested Damage.png": 45003,
      "./Rested Farming Yield.png": 45007,
      "./Rested Haste.png": 45012,
      "./Rested Speed.png": 45019,
      "./Riding Speed.png": 45025,
      "./Riding.png": 45032,
      "./Self Yield.png": 45036,
      "./Slowness.png": 45040,
      "./Speed.png": 45048,
      "./Stomp Damage Enchantment.png": 45055,
      "./Thief.png": 45062,
      "./Thorns.png": 45065,
      "./Trader Black.png": 45067,
      "./Trader Blue.png": 45070,
      "./Trader Piggy.png": 45079,
      "./Vertical Knockback Enchantment.png": 45088,
      "./VoidJump.png": 45097,
      "./Wall Climbing.png": 45100,
      "./Weakness.png": 45102,
      "./X-Ray Vision.png": 45104
    };

    function sF(FF) {
      var cF = AF(FF);
      return IF(cF)
    }

    function AF(FF) {
      if (!IF.o(KF, FF)) {
        var cF = new Error("Cannot find module '" + FF + "'");
        throw cF.code = "MODULE_NOT_FOUND", cF
      }
      return KF[FF]
    }
    sF.keys = function() {
      return Object.keys(KF)
    }, sF.resolve = AF, FF.exports = sF, sF.id = 44579
  },
  45114: (FF, cF, IF) => {
    var KF = {
      "./arrow.png": 45123,
      "./bubble.png": 45130,
      "./critical_hit.png": 45132,
      "./drift.png": 45134,
      "./effect_5.png": 45140,
      "./fishingFishSilhouette.png": 45144,
      "./generic_2.png": 45150,
      "./glint.png": 45155,
      "./heart.png": 45160,
      "./scary_face.png": 45163,
      "./snowflake.png": 45168,
      "./soul_0.png": 45173,
      "./square_particle.png": 45178,
      "./z-particle.png": 45180
    };

    function sF(FF) {
      var cF = AF(FF);
      return IF(cF)
    }

    function AF(FF) {
      if (!IF.o(KF, FF)) {
        var cF = new Error("Cannot find module '" + FF + "'");
        throw cF.code = "MODULE_NOT_FOUND", cF
      }
      return KF[FF]
    }
    sF.keys = function() {
      return Object.keys(KF)
    }, sF.resolve = AF, FF.exports = sF, sF.id = 45114
  },
  44577: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      blockTextureUrl: () => QF,
      followBundledTextures: () => iF,
      ingameIconUrl: () => GF,
      itemSpriteUrl: () => rF,
      notFoundUrl: () => kF,
      particleUrl: () => YF
    });
    var KF = IF(38941),
      sF = IF(2313),
      AF = IF(2623),
      uF = IF(4986);

    function iF() {
      (0, AF.k)((() => {
        (0, sF.b)()
      }))
    }

    function bF(FF, cF) {
      const IF = (0, AF.i)();
      if (null === IF) return null;
      try {
        return IF.getDefaultTexture(FF, cF).url
      } catch {
        return null
      }
    }

    function oF(FF, cF) {
      return `${IF.p}${FF}${encodeURIComponent(cF)}.png`
    }

    function rF(FF) {
      var cF;
      const IF = "static/items/e90f40ea8ae24bc8/";
      return (0, KF.d)(FF) ? null !== (cF = function(FF) {
        return bF(FF, uF.h.ITEM)
      }(FF)) && void 0 !== cF ? cF : oF(IF, FF) : null
    }

    function GF(FF) {
      try {
        return IF(44579)(`./${FF}.png`)
      } catch {
        return null
      }
    }

    function kF() {
      return IF(45106)
    }

    function QF(FF) {
      var cF;
      const IF = "static/blocks/68d8a2bcff9f3628/";
      return FF.includes("[") ? null : null !== (cF = function(FF) {
        return bF(FF, uF.h.BLOCK)
      }(FF)) && void 0 !== cF ? cF : oF(IF, FF)
    }

    function YF(FF) {
      try {
        return IF(45114)(`./${FF}.png`)
      } catch {
        return null
      }
    }
  },
  44584: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44587: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44593: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44595: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44604: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44612: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44618: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44626: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44631: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44636: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44640: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44645: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44651: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44653: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44658: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44665: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44672: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44678: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44686: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44691: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44697: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44700: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44708: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44713: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44717: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44722: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44727: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44732: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44736: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44740: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44743: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44746: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44749: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44756: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44765: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44768: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44775: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44780: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44788: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44791: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44800: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44807: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44816: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44822: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44828: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44836: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44842: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44847: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44854: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44856: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44861: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44866: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44874: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44878: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44887: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44889: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44891: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44899: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44904: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44908: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44911: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44919: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44923: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44929: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44932: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44937: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44941: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44948: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44954: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44958: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44966: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44973: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44975: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44983: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44991: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44998: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45003: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45007: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45012: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45019: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45025: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45032: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45036: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45040: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45048: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45055: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45062: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45065: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45067: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45070: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45079: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45088: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45097: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45100: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45102: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45104: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45123: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45130: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45132: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45134: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45140: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45144: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45150: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45155: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45160: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45163: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45168: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45173: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45178: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45180: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45106: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);