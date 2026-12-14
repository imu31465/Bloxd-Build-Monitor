export const id = 84;
export const ids = [84];
export const modules = {
  43362: (TT, wT, NT) => {
    var dT = {
      "./Air Walk.png": 43365,
      "./Antlers Bonus.png": 43373,
      "./Arrow Damage Enchantment.png": 43380,
      "./Arrow Speed Enchantment.png": 43386,
      "./Attack Speed Enchantment.png": 43392,
      "./Blindness.png": 43399,
      "./Boating.png": 43405,
      "./Bounciness.png": 43413,
      "./Brain Rot.png": 43415,
      "./Break Speed Enchantment.png": 43424,
      "./Bunny Hop.png": 43431,
      "./Critical Damage Enchantment.png": 43435,
      "./Cross.png": 43444,
      "./Damage Enchantment.png": 43451,
      "./Damage Reduction.png": 43458,
      "./Damage.png": 43466,
      "./Digging Aura Enchantment.png": 43472,
      "./Dotted Friendship.png": 43475,
      "./Double Jump.png": 43477,
      "./Double Poop.png": 43485,
      "./Draugr Knight Head.png": 43492,
      "./Draugr Warper Head.png": 43494,
      "./Empty Hunger.png": 43500,
      "./FallDamage.png": 43507,
      "./Farming Aura Enchantment.png": 43516,
      "./Farming Yield Enchantment.png": 43521,
      "./Feather Falling.png": 43529,
      "./Feed Aura.png": 43536,
      "./Firecracker Boost Enchantment.png": 43539,
      "./Firecracker Cooldown Enchantment.png": 43545,
      "./Fist.png": 43552,
      "./Friends.png": 43556,
      "./Friendship.png": 43561,
      "./Frozen.png": 43565,
      "./Gliding Speed Enchantment.png": 43572,
      "./Gliding.png": 43580,
      "./Glowing.png": 43583,
      "./Haste.png": 43589,
      "./Healing Pulse.png": 43592,
      "./Health Enchantment.png": 43594,
      "./Health Regen Enchantment.png": 43601,
      "./Health Regen.png": 43606,
      "./Health.png": 43612,
      "./HealthShield.png": 43618,
      "./Heat Resistance.png": 43621,
      "./Horizontal Knockback Enchantment.png": 43623,
      "./Hunger.png": 43627,
      "./Hydrated.png": 43634,
      "./Invisible.png": 43636,
      "./Irradiated.png": 43641,
      "./Jump Boost.png": 43649,
      "./Knockback Resist Enchantment.png": 43658,
      "./Lifesteal.png": 43665,
      "./Lumber Aura Enchantment.png": 43674,
      "./Magma Golem Head.png": 43679,
      "./Max Health.png": 43685,
      "./Mining Aura Enchantment.png": 43689,
      "./Mining Yield Enchantment.png": 43694,
      "./Mining Yield.png": 43698,
      "./Mob Slayer.png": 43703,
      "./Mob Yield.png": 43705,
      "./Momentum Enchantment.png": 43712,
      "./Mystery Fish.png": 43721,
      "./Night Vision.png": 43723,
      "./Obsidian Boating.png": 43730,
      "./Pack Leader.png": 43738,
      "./Pickpocketer.png": 43747,
      "./Pixelated Heart.png": 43755,
      "./Poison Claws.png": 43759,
      "./Poisoned.png": 43768,
      "./Poopy.png": 43770,
      "./Protection Enchantment.png": 43776,
      "./Question Mark.png": 43784,
      "./Quick Charge Enchantment.png": 43788,
      "./Rainbow Wool.png": 43796,
      "./Rested Aura.png": 43801,
      "./Rested Damage.png": 43808,
      "./Rested Farming Yield.png": 43815,
      "./Rested Haste.png": 43822,
      "./Rested Speed.png": 43831,
      "./Riding Speed.png": 43835,
      "./Riding.png": 43837,
      "./Self Yield.png": 43840,
      "./Slowness.png": 43844,
      "./Speed.png": 43850,
      "./Stomp Damage Enchantment.png": 43854,
      "./Thief.png": 43859,
      "./Thorns.png": 43863,
      "./Trader Black.png": 43869,
      "./Trader Blue.png": 43875,
      "./Trader Piggy.png": 43884,
      "./Vertical Knockback Enchantment.png": 43893,
      "./VoidJump.png": 43896,
      "./Wall Climbing.png": 43904,
      "./Weakness.png": 43910,
      "./X-Ray Vision.png": 43914
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 43362
  },
  43925: (TT, wT, NT) => {
    var dT = {
      "./arrow.png": 43927,
      "./bubble.png": 43932,
      "./critical_hit.png": 43936,
      "./drift.png": 43940,
      "./effect_5.png": 43947,
      "./fishingFishSilhouette.png": 43954,
      "./generic_2.png": 43956,
      "./glint.png": 43959,
      "./heart.png": 43962,
      "./pixel_puff_6.png": 43971,
      "./scary_face.png": 43978,
      "./snowflake.png": 43980,
      "./soul_0.png": 43984,
      "./square_particle.png": 43990,
      "./z-particle.png": 43996
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 43925
  },
  43360: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      blockTextureUrl: () => WT,
      followBundledTextures: () => YT,
      ingameIconUrl: () => hT,
      itemSpriteUrl: () => VT,
      notFoundUrl: () => mT,
      particleUrl: () => BT
    });
    var dT = NT(39731),
      yT = NT(2502),
      rT = NT(2840),
      xT = NT(5713);

    function YT() {
      (0, rT.p)((() => {
        (0, yT.e)()
      }))
    }

    function GT(TT, wT) {
      const NT = (0, rT.m)();
      if (null === NT) return null;
      try {
        return NT.getDefaultTexture(TT, wT).url
      } catch {
        return null
      }
    }

    function oT(TT, wT) {
      return `${NT.p}${TT}${encodeURIComponent(wT)}.png`
    }

    function VT(TT) {
      var wT;
      const NT = "static/items/964ad434efb25c9d/";
      return (0, dT.e)(TT) ? null !== (wT = function(TT) {
        return GT(TT, xT.f.ITEM)
      }(TT)) && void 0 !== wT ? wT : oT(NT, TT) : null
    }

    function hT(TT) {
      try {
        return NT(43362)(`./${TT}.png`)
      } catch {
        return null
      }
    }

    function mT() {
      return NT(43923)
    }

    function WT(TT) {
      var wT;
      const NT = "static/blocks/ebe42cb89e3e31a2/";
      return TT.includes("[") ? null : null !== (wT = function(TT) {
        return GT(TT, xT.f.BLOCK)
      }(TT)) && void 0 !== wT ? wT : oT(NT, TT)
    }

    function BT(TT) {
      try {
        return NT(43925)(`./${TT}.png`)
      } catch {
        return null
      }
    }
  },
  43365: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43373: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43380: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43386: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43392: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43399: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43405: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43413: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43415: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43424: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43431: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43435: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43444: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43451: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43458: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43466: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43472: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43475: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43477: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43485: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43492: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43494: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43500: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43507: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43516: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43521: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43529: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43536: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43539: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43545: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43552: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43556: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43561: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43565: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43572: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43580: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43583: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43589: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43592: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43594: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43601: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43606: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43612: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43618: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43621: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43623: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43627: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43634: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43636: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43641: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43649: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43658: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43665: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43674: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43679: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  43685: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  43689: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  43694: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  43698: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  43703: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  43705: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  43712: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  43721: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  43723: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  43730: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  43738: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  43747: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  43755: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  43759: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  43768: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  43770: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  43776: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  43784: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  43788: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  43796: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  43801: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  43808: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  43815: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  43822: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  43831: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  43835: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  43837: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  43840: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  43844: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  43850: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  43854: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  43859: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  43863: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  43869: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  43875: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  43884: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  43893: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  43896: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  43904: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  43910: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  43914: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  43927: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  43932: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  43936: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  43940: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  43947: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  43954: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  43956: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  43959: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  43962: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  43971: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  43978: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  43980: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  43984: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  43990: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  43996: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  43923: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);