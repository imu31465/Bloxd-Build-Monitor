export const id = 84;
export const ids = [84];
export const modules = {
  44509: (OO, yO, EO) => {
    var kO = {
      "./Air Walk.png": 44518,
      "./Antlers Bonus.png": 44527,
      "./Arrow Damage Enchantment.png": 44529,
      "./Arrow Speed Enchantment.png": 44536,
      "./Attack Speed Enchantment.png": 44544,
      "./Blindness.png": 44546,
      "./Boating.png": 44555,
      "./Bounciness.png": 44563,
      "./Brain Rot.png": 44566,
      "./Break Speed Enchantment.png": 44569,
      "./Bunny Hop.png": 44573,
      "./Critical Damage Enchantment.png": 44575,
      "./Cross.png": 44584,
      "./Damage Enchantment.png": 44590,
      "./Damage Reduction.png": 44592,
      "./Damage.png": 44594,
      "./Digging Aura Enchantment.png": 44601,
      "./Dotted Friendship.png": 44603,
      "./Double Jump.png": 44605,
      "./Double Poop.png": 44607,
      "./Draugr Knight Head.png": 44613,
      "./Draugr Warper Head.png": 44618,
      "./Empty Hunger.png": 44625,
      "./FallDamage.png": 44634,
      "./Farming Aura Enchantment.png": 44640,
      "./Farming Yield Enchantment.png": 44645,
      "./Feather Falling.png": 44653,
      "./Feed Aura.png": 44659,
      "./Firecracker Boost Enchantment.png": 44661,
      "./Firecracker Cooldown Enchantment.png": 44670,
      "./Fist.png": 44676,
      "./Friends.png": 44679,
      "./Friendship.png": 44687,
      "./Frozen.png": 44695,
      "./Gliding Speed Enchantment.png": 44703,
      "./Gliding.png": 44708,
      "./Glowing.png": 44715,
      "./Haste.png": 44723,
      "./Healing Pulse.png": 44728,
      "./Health Enchantment.png": 44735,
      "./Health Regen Enchantment.png": 44739,
      "./Health Regen.png": 44744,
      "./Health.png": 44748,
      "./HealthShield.png": 44753,
      "./Heat Resistance.png": 44758,
      "./Horizontal Knockback Enchantment.png": 44761,
      "./Hunger.png": 44767,
      "./Hydrated.png": 44770,
      "./Invisible.png": 44776,
      "./Irradiated.png": 44784,
      "./Jump Boost.png": 44788,
      "./Knockback Resist Enchantment.png": 44792,
      "./Lifesteal.png": 44798,
      "./Lumber Aura Enchantment.png": 44801,
      "./Magma Golem Head.png": 44804,
      "./Max Health.png": 44807,
      "./Mining Aura Enchantment.png": 44815,
      "./Mining Yield Enchantment.png": 44817,
      "./Mining Yield.png": 44820,
      "./Mob Slayer.png": 44828,
      "./Mob Yield.png": 44832,
      "./Momentum Enchantment.png": 44838,
      "./Mystery Fish.png": 44846,
      "./Night Vision.png": 44855,
      "./Obsidian Boating.png": 44863,
      "./Pack Leader.png": 44870,
      "./Pickpocketer.png": 44872,
      "./Pixelated Heart.png": 44874,
      "./Poison Claws.png": 44878,
      "./Poisoned.png": 44883,
      "./Poopy.png": 44889,
      "./Protection Enchantment.png": 44897,
      "./Question Mark.png": 44903,
      "./Quick Charge Enchantment.png": 44905,
      "./Rainbow Wool.png": 44911,
      "./Rested Aura.png": 44914,
      "./Rested Damage.png": 44922,
      "./Rested Farming Yield.png": 44930,
      "./Rested Haste.png": 44938,
      "./Rested Speed.png": 44947,
      "./Riding Speed.png": 44955,
      "./Riding.png": 44964,
      "./Self Yield.png": 44966,
      "./Slowness.png": 44968,
      "./Speed.png": 44973,
      "./Stomp Damage Enchantment.png": 44980,
      "./Thief.png": 44986,
      "./Thorns.png": 44988,
      "./Trader Black.png": 44990,
      "./Trader Blue.png": 44999,
      "./Trader Piggy.png": 45003,
      "./Vertical Knockback Enchantment.png": 45006,
      "./VoidJump.png": 45015,
      "./Wall Climbing.png": 45018,
      "./Weakness.png": 45025,
      "./X-Ray Vision.png": 45033
    };

    function LO(OO) {
      var yO = zO(OO);
      return EO(yO)
    }

    function zO(OO) {
      if (!EO.o(kO, OO)) {
        var yO = new Error("Cannot find module '" + OO + "'");
        throw yO.code = "MODULE_NOT_FOUND", yO
      }
      return kO[OO]
    }
    LO.keys = function() {
      return Object.keys(kO)
    }, LO.resolve = zO, OO.exports = LO, LO.id = 44509
  },
  45040: (OO, yO, EO) => {
    var kO = {
      "./arrow.png": 45047,
      "./bubble.png": 45049,
      "./critical_hit.png": 45054,
      "./drift.png": 45060,
      "./effect_5.png": 45064,
      "./fishingFishSilhouette.png": 45068,
      "./generic_2.png": 45073,
      "./glint.png": 45079,
      "./heart.png": 45082,
      "./pixel_puff_6.png": 45089,
      "./scary_face.png": 45094,
      "./snowflake.png": 45103,
      "./soul_0.png": 45105,
      "./square_particle.png": 45112,
      "./z-particle.png": 45119
    };

    function LO(OO) {
      var yO = zO(OO);
      return EO(yO)
    }

    function zO(OO) {
      if (!EO.o(kO, OO)) {
        var yO = new Error("Cannot find module '" + OO + "'");
        throw yO.code = "MODULE_NOT_FOUND", yO
      }
      return kO[OO]
    }
    LO.keys = function() {
      return Object.keys(kO)
    }, LO.resolve = zO, OO.exports = LO, LO.id = 45040
  },
  44507: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      blockTextureUrl: () => tO,
      followBundledTextures: () => dO,
      ingameIconUrl: () => hO,
      itemSpriteUrl: () => QO,
      notFoundUrl: () => VO,
      particleUrl: () => gO
    });
    var kO = EO(40638),
      LO = EO(2445),
      zO = EO(2780),
      nO = EO(5706);

    function dO() {
      (0, zO.p)((() => {
        (0, LO.b)()
      }))
    }

    function BO(OO, yO) {
      const EO = (0, zO.n)();
      if (null === EO) return null;
      try {
        return EO.getDefaultTexture(OO, yO).url
      } catch {
        return null
      }
    }

    function HO(OO, yO) {
      return `${EO.p}${OO}${encodeURIComponent(yO)}.png`
    }

    function QO(OO) {
      var yO;
      const EO = "static/items/964ad434efb25c9d/";
      return (0, kO.d)(OO) ? null !== (yO = function(OO) {
        return BO(OO, nO.h.ITEM)
      }(OO)) && void 0 !== yO ? yO : HO(EO, OO) : null
    }

    function hO(OO) {
      try {
        return EO(44509)(`./${OO}.png`)
      } catch {
        return null
      }
    }

    function VO() {
      return EO(45036)
    }

    function tO(OO) {
      var yO;
      const EO = "static/blocks/ebe42cb89e3e31a2/";
      return OO.includes("[") ? null : null !== (yO = function(OO) {
        return BO(OO, nO.h.BLOCK)
      }(OO)) && void 0 !== yO ? yO : HO(EO, OO)
    }

    function gO(OO) {
      try {
        return EO(45040)(`./${OO}.png`)
      } catch {
        return null
      }
    }
  },
  44518: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44527: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44529: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44536: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44544: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44546: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44555: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44563: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44566: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44569: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44573: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44575: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44584: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44590: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44592: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44594: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44601: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44603: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44605: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44607: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44613: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44618: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44625: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44634: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44640: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44645: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44653: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44659: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44661: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44670: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44676: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44679: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44687: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44695: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44703: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44708: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44715: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44723: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44728: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44735: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44739: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44744: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44748: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44753: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44758: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44761: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44767: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44770: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44776: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44784: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44788: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44792: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44798: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44801: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44804: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44807: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44815: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44817: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44820: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44828: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44832: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44838: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44846: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44855: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44863: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44870: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44872: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44874: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44878: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44883: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44889: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44897: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44903: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44905: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44911: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44914: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44922: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44930: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44938: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44947: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44955: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44964: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44966: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44968: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44973: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44980: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44986: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44988: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44990: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44999: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45003: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45006: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45015: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45018: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45025: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45033: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45047: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45049: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45054: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45060: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45064: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45068: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45073: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45079: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45082: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45089: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45094: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45103: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45105: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45112: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45119: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45036: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);