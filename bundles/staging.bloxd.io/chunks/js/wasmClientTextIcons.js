export const id = 84;
export const ids = [84];
export const modules = {
  43502: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      blockTextureUrl: () => uf,
      followBundledTextures: () => Ef,
      ingameIconUrl: () => Df,
      itemSpriteUrl: () => sf,
      notFoundUrl: () => zf,
      particleUrl: () => Xf
    });
    var bf = If(39730),
      ef = If(2426),
      Lf = If(2746),
      nf = If(5479);

    function Ef() {
      (0, Lf.t)((() => {
        (0, ef.c)()
      }))
    }

    function af(ff, tf) {
      const If = (0, Lf.p)();
      if (null === If) return null;
      try {
        return If.getDefaultTexture(ff, tf).url
      } catch {
        return null
      }
    }

    function df(ff, tf) {
      return `${If.p}${ff}${encodeURIComponent(tf)}.png`
    }

    function sf(ff) {
      var tf;
      const If = "static/items/964ad434efb25c9d/";
      return (0, bf.e)(ff) ? null !== (tf = function(ff) {
        return af(ff, nf.f.ITEM)
      }(ff)) && void 0 !== tf ? tf : df(If, ff) : null
    }

    function Df(ff) {
      try {
        return If(43508)(`./${ff}.png`)
      } catch {
        return null
      }
    }

    function zf() {
      return If(44043)
    }

    function uf(ff) {
      var tf;
      const If = "static/blocks/68d8a2bcff9f3628/";
      return ff.includes("[") ? null : null !== (tf = function(ff) {
        return af(ff, nf.f.BLOCK)
      }(ff)) && void 0 !== tf ? tf : df(If, ff)
    }

    function Xf(ff) {
      try {
        return If(44048)(`./${ff}.png`)
      } catch {
        return null
      }
    }
  },
  43508: (ff, tf, If) => {
    var bf = {
      "./Air Walk.png": 43514,
      "./Antlers Bonus.png": 43518,
      "./Arrow Damage Enchantment.png": 43526,
      "./Arrow Speed Enchantment.png": 43531,
      "./Attack Speed Enchantment.png": 43535,
      "./Blindness.png": 43539,
      "./Boating.png": 43547,
      "./Bounciness.png": 43553,
      "./Brain Rot.png": 43557,
      "./Break Speed Enchantment.png": 43561,
      "./Bunny Hop.png": 43569,
      "./Critical Damage Enchantment.png": 43574,
      "./Cross.png": 43577,
      "./Damage Enchantment.png": 43581,
      "./Damage Reduction.png": 43586,
      "./Damage.png": 43594,
      "./Digging Aura Enchantment.png": 43598,
      "./Dotted Friendship.png": 43606,
      "./Double Jump.png": 43611,
      "./Double Poop.png": 43614,
      "./Draugr Knight Head.png": 43622,
      "./Draugr Warper Head.png": 43627,
      "./Empty Hunger.png": 43631,
      "./FallDamage.png": 43634,
      "./Farming Aura Enchantment.png": 43637,
      "./Farming Yield Enchantment.png": 43643,
      "./Feather Falling.png": 43649,
      "./Feed Aura.png": 43656,
      "./Firecracker Boost Enchantment.png": 43658,
      "./Firecracker Cooldown Enchantment.png": 43664,
      "./Fist.png": 43670,
      "./Friends.png": 43672,
      "./Friendship.png": 43677,
      "./Frozen.png": 43679,
      "./Gliding Speed Enchantment.png": 43681,
      "./Gliding.png": 43683,
      "./Glowing.png": 43688,
      "./Haste.png": 43693,
      "./Healing Pulse.png": 43698,
      "./Health Enchantment.png": 43704,
      "./Health Regen Enchantment.png": 43713,
      "./Health Regen.png": 43715,
      "./Health.png": 43719,
      "./HealthShield.png": 43728,
      "./Heat Resistance.png": 43737,
      "./Horizontal Knockback Enchantment.png": 43743,
      "./Hunger.png": 43750,
      "./Hydrated.png": 43753,
      "./Invisible.png": 43757,
      "./Irradiated.png": 43761,
      "./Jump Boost.png": 43765,
      "./Knockback Resist Enchantment.png": 43771,
      "./Lifesteal.png": 43779,
      "./Lumber Aura Enchantment.png": 43782,
      "./Magma Golem Head.png": 43791,
      "./Max Health.png": 43800,
      "./Mining Aura Enchantment.png": 43809,
      "./Mining Yield Enchantment.png": 43813,
      "./Mining Yield.png": 43818,
      "./Mob Slayer.png": 43826,
      "./Mob Yield.png": 43829,
      "./Momentum Enchantment.png": 43835,
      "./Mystery Fish.png": 43842,
      "./Night Vision.png": 43848,
      "./Obsidian Boating.png": 43857,
      "./Pack Leader.png": 43866,
      "./Pickpocketer.png": 43872,
      "./Pixelated Heart.png": 43876,
      "./Poison Claws.png": 43880,
      "./Poisoned.png": 43887,
      "./Poopy.png": 43891,
      "./Protection Enchantment.png": 43896,
      "./Question Mark.png": 43902,
      "./Quick Charge Enchantment.png": 43909,
      "./Rainbow Wool.png": 43911,
      "./Rested Aura.png": 43915,
      "./Rested Damage.png": 43917,
      "./Rested Farming Yield.png": 43923,
      "./Rested Haste.png": 43932,
      "./Rested Speed.png": 43941,
      "./Riding Speed.png": 43948,
      "./Riding.png": 43953,
      "./Self Yield.png": 43957,
      "./Slowness.png": 43964,
      "./Speed.png": 43966,
      "./Stomp Damage Enchantment.png": 43974,
      "./Thief.png": 43983,
      "./Thorns.png": 43986,
      "./Trader Black.png": 43990,
      "./Trader Blue.png": 43995,
      "./Trader Piggy.png": 44e3,
      "./Vertical Knockback Enchantment.png": 44006,
      "./VoidJump.png": 44015,
      "./Wall Climbing.png": 44022,
      "./Weakness.png": 44030,
      "./X-Ray Vision.png": 44038
    };

    function ef(ff) {
      var tf = Lf(ff);
      return If(tf)
    }

    function Lf(ff) {
      if (!If.o(bf, ff)) {
        var tf = new Error("Cannot find module '" + ff + "'");
        throw tf.code = "MODULE_NOT_FOUND", tf
      }
      return bf[ff]
    }
    ef.keys = function() {
      return Object.keys(bf)
    }, ef.resolve = Lf, ff.exports = ef, ef.id = 43508
  },
  44048: (ff, tf, If) => {
    var bf = {
      "./arrow.png": 44055,
      "./bubble.png": 44060,
      "./critical_hit.png": 44065,
      "./drift.png": 44074,
      "./effect_5.png": 44083,
      "./fishingFishSilhouette.png": 44085,
      "./generic_2.png": 44088,
      "./glint.png": 44091,
      "./heart.png": 44099,
      "./pixel_puff_6.png": 44103,
      "./scary_face.png": 44112,
      "./snowflake.png": 44117,
      "./soul_0.png": 44124,
      "./square_particle.png": 44128,
      "./z-particle.png": 44137
    };

    function ef(ff) {
      var tf = Lf(ff);
      return If(tf)
    }

    function Lf(ff) {
      if (!If.o(bf, ff)) {
        var tf = new Error("Cannot find module '" + ff + "'");
        throw tf.code = "MODULE_NOT_FOUND", tf
      }
      return bf[ff]
    }
    ef.keys = function() {
      return Object.keys(bf)
    }, ef.resolve = Lf, ff.exports = ef, ef.id = 44048
  },
  43514: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43518: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43526: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43531: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43535: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43539: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43547: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43553: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43557: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43561: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43569: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43574: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43577: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43581: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43586: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43594: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43598: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43606: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43611: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43614: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43622: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43627: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43631: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43634: (ff, tf, If) => {
    ff.exports = If.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43637: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43643: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43649: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43656: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43658: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43664: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43670: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43672: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43677: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43679: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43681: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43683: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43688: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43693: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43698: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43704: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43713: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43715: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43719: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43728: (ff, tf, If) => {
    ff.exports = If.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43737: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43743: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43750: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43753: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43757: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43761: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43765: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43771: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43779: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43782: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43791: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  43800: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  43809: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  43813: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  43818: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  43826: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  43829: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  43835: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  43842: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  43848: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  43857: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  43866: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  43872: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  43876: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  43880: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  43887: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  43891: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  43896: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  43902: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  43909: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  43911: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  43915: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  43917: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  43923: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  43932: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  43941: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  43948: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  43953: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  43957: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  43964: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  43966: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  43974: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  43983: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  43986: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  43990: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  43995: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44e3: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44006: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44015: (ff, tf, If) => {
    ff.exports = If.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44022: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44030: (ff, tf, If) => {
    ff.exports = If.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44038: (ff, tf, If) => {
    ff.exports = If.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44055: (ff, tf, If) => {
    ff.exports = If.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44060: (ff, tf, If) => {
    ff.exports = If.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44065: (ff, tf, If) => {
    ff.exports = If.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44074: (ff, tf, If) => {
    ff.exports = If.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44083: (ff, tf, If) => {
    ff.exports = If.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44085: (ff, tf, If) => {
    ff.exports = If.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44088: (ff, tf, If) => {
    ff.exports = If.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44091: (ff, tf, If) => {
    ff.exports = If.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44099: (ff, tf, If) => {
    ff.exports = If.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44103: (ff, tf, If) => {
    ff.exports = If.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  44112: (ff, tf, If) => {
    ff.exports = If.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44117: (ff, tf, If) => {
    ff.exports = If.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44124: (ff, tf, If) => {
    ff.exports = If.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44128: (ff, tf, If) => {
    ff.exports = If.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44137: (ff, tf, If) => {
    ff.exports = If.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44043: (ff, tf, If) => {
    ff.exports = If.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);