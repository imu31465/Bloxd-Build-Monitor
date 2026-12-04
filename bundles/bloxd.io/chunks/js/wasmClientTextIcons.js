export const id = 81;
export const ids = [81];
export const modules = {
  44679: (ss, Ms, qs) => {
    var Ps = {
      "./Air Walk.png": 44684,
      "./Antlers Bonus.png": 44689,
      "./Arrow Damage Enchantment.png": 44697,
      "./Arrow Speed Enchantment.png": 44703,
      "./Attack Speed Enchantment.png": 44709,
      "./Blindness.png": 44716,
      "./Boating.png": 44722,
      "./Bounciness.png": 44726,
      "./Brain Rot.png": 44734,
      "./Break Speed Enchantment.png": 44738,
      "./Bunny Hop.png": 44744,
      "./Critical Damage Enchantment.png": 44749,
      "./Cross.png": 44757,
      "./Damage Enchantment.png": 44766,
      "./Damage Reduction.png": 44772,
      "./Damage.png": 44780,
      "./Digging Aura Enchantment.png": 44783,
      "./Dotted Friendship.png": 44786,
      "./Double Jump.png": 44795,
      "./Double Poop.png": 44798,
      "./Draugr Knight Head.png": 44807,
      "./Draugr Warper Head.png": 44813,
      "./Empty Hunger.png": 44816,
      "./FallDamage.png": 44818,
      "./Farming Aura Enchantment.png": 44827,
      "./Farming Yield Enchantment.png": 44830,
      "./Feather Falling.png": 44836,
      "./Feed Aura.png": 44838,
      "./Firecracker Boost Enchantment.png": 44842,
      "./Firecracker Cooldown Enchantment.png": 44844,
      "./Fist.png": 44847,
      "./Friends.png": 44853,
      "./Friendship.png": 44855,
      "./Frozen.png": 44864,
      "./Gliding Speed Enchantment.png": 44866,
      "./Gliding.png": 44870,
      "./Glowing.png": 44873,
      "./Haste.png": 44875,
      "./Healing Pulse.png": 44877,
      "./Health Enchantment.png": 44881,
      "./Health Regen Enchantment.png": 44888,
      "./Health Regen.png": 44897,
      "./Health.png": 44903,
      "./HealthShield.png": 44912,
      "./Heat Resistance.png": 44917,
      "./Horizontal Knockback Enchantment.png": 44920,
      "./Hunger.png": 44922,
      "./Hydrated.png": 44925,
      "./Invisible.png": 44929,
      "./Irradiated.png": 44932,
      "./Jump Boost.png": 44938,
      "./Knockback Resist Enchantment.png": 44941,
      "./Lifesteal.png": 44950,
      "./Lumber Aura Enchantment.png": 44955,
      "./Magma Golem Head.png": 44959,
      "./Max Health.png": 44967,
      "./Mining Aura Enchantment.png": 44971,
      "./Mining Yield Enchantment.png": 44973,
      "./Mining Yield.png": 44976,
      "./Mob Slayer.png": 44978,
      "./Mob Yield.png": 44985,
      "./Momentum Enchantment.png": 44993,
      "./Mystery Fish.png": 45001,
      "./Night Vision.png": 45004,
      "./Obsidian Boating.png": 45012,
      "./Pack Leader.png": 45020,
      "./Pickpocketer.png": 45026,
      "./Pixelated Heart.png": 45035,
      "./Poison Claws.png": 45042,
      "./Poisoned.png": 45046,
      "./Poopy.png": 45050,
      "./Protection Enchantment.png": 45055,
      "./Question Mark.png": 45061,
      "./Quick Charge Enchantment.png": 45065,
      "./Rainbow Wool.png": 45073,
      "./Rested Aura.png": 45081,
      "./Rested Damage.png": 45090,
      "./Rested Farming Yield.png": 45094,
      "./Rested Haste.png": 45100,
      "./Rested Speed.png": 45105,
      "./Riding Speed.png": 45108,
      "./Riding.png": 45110,
      "./Self Yield.png": 45118,
      "./Slowness.png": 45123,
      "./Speed.png": 45130,
      "./Stomp Damage Enchantment.png": 45138,
      "./Thief.png": 45145,
      "./Thorns.png": 45152,
      "./Trader Black.png": 45158,
      "./Trader Blue.png": 45161,
      "./Trader Piggy.png": 45168,
      "./Vertical Knockback Enchantment.png": 45172,
      "./VoidJump.png": 45180,
      "./Wall Climbing.png": 45186,
      "./Weakness.png": 45192,
      "./X-Ray Vision.png": 45198
    };

    function as(ss) {
      var Ms = Ys(ss);
      return qs(Ms)
    }

    function Ys(ss) {
      if (!qs.o(Ps, ss)) {
        var Ms = new Error("Cannot find module '" + ss + "'");
        throw Ms.code = "MODULE_NOT_FOUND", Ms
      }
      return Ps[ss]
    }
    as.keys = function() {
      return Object.keys(Ps)
    }, as.resolve = Ys, ss.exports = as, as.id = 44679
  },
  45206: (ss, Ms, qs) => {
    var Ps = {
      "./arrow.png": 45215,
      "./bubble.png": 45218,
      "./critical_hit.png": 45225,
      "./drift.png": 45232,
      "./effect_5.png": 45239,
      "./fishingFishSilhouette.png": 45243,
      "./generic_2.png": 45246,
      "./glint.png": 45250,
      "./heart.png": 45254,
      "./scary_face.png": 45261,
      "./snowflake.png": 45268,
      "./soul_0.png": 45276,
      "./square_particle.png": 45284,
      "./z-particle.png": 45293
    };

    function as(ss) {
      var Ms = Ys(ss);
      return qs(Ms)
    }

    function Ys(ss) {
      if (!qs.o(Ps, ss)) {
        var Ms = new Error("Cannot find module '" + ss + "'");
        throw Ms.code = "MODULE_NOT_FOUND", Ms
      }
      return Ps[ss]
    }
    as.keys = function() {
      return Object.keys(Ps)
    }, as.resolve = Ys, ss.exports = as, as.id = 45206
  },
  44670: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      blockTextureUrl: () => os,
      followBundledTextures: () => gs,
      ingameIconUrl: () => Xs,
      itemSpriteUrl: () => zs,
      notFoundUrl: () => ds,
      particleUrl: () => Bs
    });
    var Ps = qs(38873),
      as = qs(2389),
      Ys = qs(2694),
      bs = qs(5012);

    function gs() {
      (0, Ys.n)((() => {
        (0, as.c)()
      }))
    }

    function vs(ss, Ms) {
      const qs = (0, Ys.m)();
      if (null === qs) return null;
      try {
        return qs.getDefaultTexture(ss, Ms).url
      } catch {
        return null
      }
    }

    function Fs(ss, Ms) {
      return `${qs.p}${ss}${encodeURIComponent(Ms)}.png`
    }

    function zs(ss) {
      var Ms;
      const qs = "static/items/e90f40ea8ae24bc8/";
      return (0, Ps.b)(ss) ? null !== (Ms = function(ss) {
        return vs(ss, bs.e.ITEM)
      }(ss)) && void 0 !== Ms ? Ms : Fs(qs, ss) : null
    }

    function Xs(ss) {
      try {
        return qs(44679)(`./${ss}.png`)
      } catch {
        return null
      }
    }

    function ds() {
      return qs(45201)
    }

    function os(ss) {
      var Ms;
      const qs = "static/blocks/68d8a2bcff9f3628/";
      return ss.includes("[") ? null : null !== (Ms = function(ss) {
        return vs(ss, bs.e.BLOCK)
      }(ss)) && void 0 !== Ms ? Ms : Fs(qs, ss)
    }

    function Bs(ss) {
      try {
        return qs(45206)(`./${ss}.png`)
      } catch {
        return null
      }
    }
  },
  44684: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44689: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44697: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44703: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44709: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44716: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44722: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44726: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44734: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44738: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44744: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44749: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44757: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44766: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44772: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44780: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44783: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44786: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44795: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44798: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44807: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44813: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44816: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44818: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44827: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44830: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44836: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44838: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44842: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44844: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44847: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44853: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44855: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44864: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44866: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44870: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44873: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44875: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44877: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44881: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44888: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44897: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44903: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44912: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44917: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44920: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44922: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44925: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44929: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44932: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44938: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44941: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44950: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44955: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44959: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44967: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44971: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44973: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44976: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44978: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44985: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44993: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45001: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45004: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45012: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45020: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45026: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45035: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45042: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45046: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45050: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45055: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45061: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45065: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45073: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45081: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45090: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45094: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45100: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45105: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45108: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45110: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45118: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45123: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45130: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45138: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45145: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45152: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45158: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45161: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45168: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45172: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45180: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45186: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45192: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45198: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45215: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45218: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45225: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45232: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45239: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45243: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45246: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45250: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45254: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45261: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45268: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45276: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45284: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45293: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45201: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);