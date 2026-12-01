export const id = 78;
export const ids = [78];
export const modules = {
  43802: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      blockTextureUrl: () => qr,
      followBundledTextures: () => br,
      ingameIconUrl: () => Nr,
      itemSpriteUrl: () => Rr,
      notFoundUrl: () => yr,
      particleUrl: () => Br
    });
    var pr = tr(38248),
      sr = tr(2252),
      Kr = tr(2520),
      Cr = tr(4730);

    function br() {
      (0, Kr.o)((() => {
        (0, sr.e)()
      }))
    }

    function kr(rr, Lr) {
      const tr = (0, Kr.n)();
      if (null === tr) return null;
      try {
        return tr.getDefaultTexture(rr, Lr).url
      } catch {
        return null
      }
    }

    function Sr(rr, Lr) {
      return `${tr.p}${rr}${encodeURIComponent(Lr)}.png`
    }

    function Rr(rr) {
      var Lr;
      const tr = "static/items/a6a771d136317f9e/";
      return (0, pr.e)(rr) ? null !== (Lr = function(rr) {
        return kr(rr, Cr.g.ITEM)
      }(rr)) && void 0 !== Lr ? Lr : Sr(tr, rr) : null
    }

    function Nr(rr) {
      try {
        return tr(43804)(`./${rr}.png`)
      } catch {
        return null
      }
    }

    function yr() {
      return tr(44359)
    }

    function qr(rr) {
      var Lr;
      const tr = "static/blocks/68d8a2bcff9f3628/";
      return rr.includes("[") ? null : null !== (Lr = function(rr) {
        return kr(rr, Cr.g.BLOCK)
      }(rr)) && void 0 !== Lr ? Lr : Sr(tr, rr)
    }

    function Br(rr) {
      try {
        return tr(44361)(`./${rr}.png`)
      } catch {
        return null
      }
    }
  },
  43804: (rr, Lr, tr) => {
    var pr = {
      "./Air Walk.png": 43813,
      "./Antlers Bonus.png": 43821,
      "./Arrow Damage Enchantment.png": 43828,
      "./Arrow Speed Enchantment.png": 43834,
      "./Attack Speed Enchantment.png": 43837,
      "./Blindness.png": 43846,
      "./Boating.png": 43852,
      "./Bounciness.png": 43860,
      "./Brain Rot.png": 43869,
      "./Break Speed Enchantment.png": 43876,
      "./Bunny Hop.png": 43881,
      "./Critical Damage Enchantment.png": 43890,
      "./Cross.png": 43898,
      "./Damage Enchantment.png": 43906,
      "./Damage Reduction.png": 43913,
      "./Damage.png": 43919,
      "./Digging Aura Enchantment.png": 43923,
      "./Dotted Friendship.png": 43925,
      "./Double Jump.png": 43929,
      "./Double Poop.png": 43931,
      "./Draugr Knight Head.png": 43935,
      "./Draugr Warper Head.png": 43944,
      "./Empty Hunger.png": 43946,
      "./FallDamage.png": 43953,
      "./Farming Aura Enchantment.png": 43958,
      "./Farming Yield Enchantment.png": 43963,
      "./Feather Falling.png": 43965,
      "./Feed Aura.png": 43973,
      "./Firecracker Boost Enchantment.png": 43978,
      "./Firecracker Cooldown Enchantment.png": 43981,
      "./Fist.png": 43986,
      "./Friends.png": 43990,
      "./Friendship.png": 43992,
      "./Frozen.png": 43998,
      "./Gliding Speed Enchantment.png": 44005,
      "./Gliding.png": 44014,
      "./Glowing.png": 44021,
      "./Haste.png": 44030,
      "./Healing Pulse.png": 44034,
      "./Health Enchantment.png": 44040,
      "./Health Regen Enchantment.png": 44044,
      "./Health Regen.png": 44048,
      "./Health.png": 44055,
      "./HealthShield.png": 44063,
      "./Heat Resistance.png": 44067,
      "./Horizontal Knockback Enchantment.png": 44072,
      "./Hunger.png": 44081,
      "./Hydrated.png": 44089,
      "./Invisible.png": 44096,
      "./Irradiated.png": 44105,
      "./Jump Boost.png": 44109,
      "./Knockback Resist Enchantment.png": 44113,
      "./Lifesteal.png": 44117,
      "./Lumber Aura Enchantment.png": 44126,
      "./Magma Golem Head.png": 44135,
      "./Max Health.png": 44137,
      "./Mining Aura Enchantment.png": 44139,
      "./Mining Yield Enchantment.png": 44146,
      "./Mining Yield.png": 44148,
      "./Mob Slayer.png": 44150,
      "./Mob Yield.png": 44159,
      "./Momentum Enchantment.png": 44165,
      "./Mystery Fish.png": 44168,
      "./Night Vision.png": 44176,
      "./Obsidian Boating.png": 44184,
      "./Pack Leader.png": 44193,
      "./Pickpocketer.png": 44199,
      "./Pixelated Heart.png": 44208,
      "./Poison Claws.png": 44210,
      "./Poisoned.png": 44213,
      "./Poopy.png": 44215,
      "./Protection Enchantment.png": 44219,
      "./Question Mark.png": 44221,
      "./Quick Charge Enchantment.png": 44230,
      "./Rainbow Wool.png": 44236,
      "./Rested Aura.png": 44239,
      "./Rested Damage.png": 44242,
      "./Rested Farming Yield.png": 44246,
      "./Rested Haste.png": 44254,
      "./Rested Speed.png": 44262,
      "./Riding Speed.png": 44270,
      "./Riding.png": 44272,
      "./Self Yield.png": 44281,
      "./Slowness.png": 44284,
      "./Speed.png": 44292,
      "./Stomp Damage Enchantment.png": 44300,
      "./Thief.png": 44306,
      "./Thorns.png": 44311,
      "./Trader Black.png": 44316,
      "./Trader Blue.png": 44325,
      "./Trader Piggy.png": 44329,
      "./Vertical Knockback Enchantment.png": 44333,
      "./VoidJump.png": 44337,
      "./Wall Climbing.png": 44343,
      "./Weakness.png": 44348,
      "./X-Ray Vision.png": 44353
    };

    function sr(rr) {
      var Lr = Kr(rr);
      return tr(Lr)
    }

    function Kr(rr) {
      if (!tr.o(pr, rr)) {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }
      return pr[rr]
    }
    sr.keys = function() {
      return Object.keys(pr)
    }, sr.resolve = Kr, rr.exports = sr, sr.id = 43804
  },
  44361: (rr, Lr, tr) => {
    var pr = {
      "./arrow.png": 44369,
      "./bubble.png": 44374,
      "./critical_hit.png": 44381,
      "./drift.png": 44387,
      "./effect_5.png": 44394,
      "./fishingFishSilhouette.png": 44399,
      "./generic_2.png": 44405,
      "./glint.png": 44410,
      "./heart.png": 44418,
      "./scary_face.png": 44427,
      "./snowflake.png": 44433,
      "./soul_0.png": 44440,
      "./square_particle.png": 44448,
      "./z-particle.png": 44452
    };

    function sr(rr) {
      var Lr = Kr(rr);
      return tr(Lr)
    }

    function Kr(rr) {
      if (!tr.o(pr, rr)) {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }
      return pr[rr]
    }
    sr.keys = function() {
      return Object.keys(pr)
    }, sr.resolve = Kr, rr.exports = sr, sr.id = 44361
  },
  43813: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43821: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43828: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43834: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43837: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43846: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43852: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43860: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43869: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43876: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43881: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43890: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43898: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43906: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43913: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43919: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43923: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43925: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43929: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43931: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43935: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43944: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43946: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43953: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43958: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43963: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43965: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43973: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43978: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43981: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43986: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43990: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43992: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43998: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44005: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44014: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44021: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44030: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44034: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44040: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44044: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44048: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44055: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44063: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44067: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44072: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44081: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44089: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44096: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44105: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44109: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44113: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44117: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44126: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44135: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44137: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44139: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44146: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44148: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44150: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44159: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44165: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44168: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44176: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44184: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44193: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44199: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44208: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44210: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44213: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44215: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44219: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44221: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44230: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44236: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44239: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44242: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44246: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44254: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44262: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44270: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44272: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44281: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44284: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44292: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44300: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44306: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44311: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44316: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44325: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44329: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44333: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44337: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44343: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44348: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44353: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44369: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44374: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44381: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44387: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44394: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44399: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44405: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44410: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44418: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44427: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44433: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44440: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44448: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44452: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44359: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);