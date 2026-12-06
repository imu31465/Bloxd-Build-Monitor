export const id = 81;
export const ids = [81];
export const modules = {
  44733: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      blockTextureUrl: () => qs,
      followBundledTextures: () => Os,
      ingameIconUrl: () => xs,
      itemSpriteUrl: () => ps,
      notFoundUrl: () => Ds,
      particleUrl: () => fs
    });
    var ks = ts(39032),
      os = ts(2360),
      Es = ts(2708),
      Ps = ts(5114);

    function Os() {
      (0, Es.p)((() => {
        (0, os.d)()
      }))
    }

    function zs(ss, Cs) {
      const ts = (0, Es.o)();
      if (null === ts) return null;
      try {
        return ts.getDefaultTexture(ss, Cs).url
      } catch {
        return null
      }
    }

    function hs(ss, Cs) {
      return `${ts.p}${ss}${encodeURIComponent(Cs)}.png`
    }

    function ps(ss) {
      var Cs;
      const ts = "static/items/e90f40ea8ae24bc8/";
      return (0, ks.d)(ss) ? null !== (Cs = function(ss) {
        return zs(ss, Ps.e.ITEM)
      }(ss)) && void 0 !== Cs ? Cs : hs(ts, ss) : null
    }

    function xs(ss) {
      try {
        return ts(44741)(`./${ss}.png`)
      } catch {
        return null
      }
    }

    function Ds() {
      return ts(45273)
    }

    function qs(ss) {
      var Cs;
      const ts = "static/blocks/68d8a2bcff9f3628/";
      return ss.includes("[") ? null : null !== (Cs = function(ss) {
        return zs(ss, Ps.e.BLOCK)
      }(ss)) && void 0 !== Cs ? Cs : hs(ts, ss)
    }

    function fs(ss) {
      try {
        return ts(45277)(`./${ss}.png`)
      } catch {
        return null
      }
    }
  },
  44741: (ss, Cs, ts) => {
    var ks = {
      "./Air Walk.png": 44744,
      "./Antlers Bonus.png": 44753,
      "./Arrow Damage Enchantment.png": 44757,
      "./Arrow Speed Enchantment.png": 44761,
      "./Attack Speed Enchantment.png": 44769,
      "./Blindness.png": 44773,
      "./Boating.png": 44780,
      "./Bounciness.png": 44787,
      "./Brain Rot.png": 44790,
      "./Break Speed Enchantment.png": 44799,
      "./Bunny Hop.png": 44805,
      "./Critical Damage Enchantment.png": 44811,
      "./Cross.png": 44818,
      "./Damage Enchantment.png": 44825,
      "./Damage Reduction.png": 44831,
      "./Damage.png": 44833,
      "./Digging Aura Enchantment.png": 44838,
      "./Dotted Friendship.png": 44843,
      "./Double Jump.png": 44846,
      "./Double Poop.png": 44848,
      "./Draugr Knight Head.png": 44854,
      "./Draugr Warper Head.png": 44862,
      "./Empty Hunger.png": 44869,
      "./FallDamage.png": 44871,
      "./Farming Aura Enchantment.png": 44878,
      "./Farming Yield Enchantment.png": 44883,
      "./Feather Falling.png": 44888,
      "./Feed Aura.png": 44892,
      "./Firecracker Boost Enchantment.png": 44901,
      "./Firecracker Cooldown Enchantment.png": 44907,
      "./Fist.png": 44914,
      "./Friends.png": 44922,
      "./Friendship.png": 44930,
      "./Frozen.png": 44935,
      "./Gliding Speed Enchantment.png": 44941,
      "./Gliding.png": 44946,
      "./Glowing.png": 44952,
      "./Haste.png": 44961,
      "./Healing Pulse.png": 44963,
      "./Health Enchantment.png": 44967,
      "./Health Regen Enchantment.png": 44972,
      "./Health Regen.png": 44976,
      "./Health.png": 44980,
      "./HealthShield.png": 44983,
      "./Heat Resistance.png": 44991,
      "./Horizontal Knockback Enchantment.png": 44997,
      "./Hunger.png": 45005,
      "./Hydrated.png": 45014,
      "./Invisible.png": 45019,
      "./Irradiated.png": 45025,
      "./Jump Boost.png": 45029,
      "./Knockback Resist Enchantment.png": 45038,
      "./Lifesteal.png": 45045,
      "./Lumber Aura Enchantment.png": 45053,
      "./Magma Golem Head.png": 45061,
      "./Max Health.png": 45063,
      "./Mining Aura Enchantment.png": 45069,
      "./Mining Yield Enchantment.png": 45072,
      "./Mining Yield.png": 45076,
      "./Mob Slayer.png": 45078,
      "./Mob Yield.png": 45080,
      "./Momentum Enchantment.png": 45085,
      "./Mystery Fish.png": 45091,
      "./Night Vision.png": 45093,
      "./Obsidian Boating.png": 45096,
      "./Pack Leader.png": 45104,
      "./Pickpocketer.png": 45112,
      "./Pixelated Heart.png": 45114,
      "./Poison Claws.png": 45116,
      "./Poisoned.png": 45121,
      "./Poopy.png": 45130,
      "./Protection Enchantment.png": 45136,
      "./Question Mark.png": 45138,
      "./Quick Charge Enchantment.png": 45143,
      "./Rainbow Wool.png": 45148,
      "./Rested Aura.png": 45156,
      "./Rested Damage.png": 45158,
      "./Rested Farming Yield.png": 45166,
      "./Rested Haste.png": 45174,
      "./Rested Speed.png": 45177,
      "./Riding Speed.png": 45183,
      "./Riding.png": 45188,
      "./Self Yield.png": 45194,
      "./Slowness.png": 45201,
      "./Speed.png": 45205,
      "./Stomp Damage Enchantment.png": 45214,
      "./Thief.png": 45216,
      "./Thorns.png": 45220,
      "./Trader Black.png": 45226,
      "./Trader Blue.png": 45233,
      "./Trader Piggy.png": 45242,
      "./Vertical Knockback Enchantment.png": 45249,
      "./VoidJump.png": 45254,
      "./Wall Climbing.png": 45258,
      "./Weakness.png": 45262,
      "./X-Ray Vision.png": 45265
    };

    function os(ss) {
      var Cs = Es(ss);
      return ts(Cs)
    }

    function Es(ss) {
      if (!ts.o(ks, ss)) {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }
      return ks[ss]
    }
    os.keys = function() {
      return Object.keys(ks)
    }, os.resolve = Es, ss.exports = os, os.id = 44741
  },
  45277: (ss, Cs, ts) => {
    var ks = {
      "./arrow.png": 45283,
      "./bubble.png": 45292,
      "./critical_hit.png": 45296,
      "./drift.png": 45302,
      "./effect_5.png": 45311,
      "./fishingFishSilhouette.png": 45315,
      "./generic_2.png": 45317,
      "./glint.png": 45319,
      "./heart.png": 45326,
      "./scary_face.png": 45329,
      "./snowflake.png": 45336,
      "./soul_0.png": 45341,
      "./square_particle.png": 45346,
      "./z-particle.png": 45353
    };

    function os(ss) {
      var Cs = Es(ss);
      return ts(Cs)
    }

    function Es(ss) {
      if (!ts.o(ks, ss)) {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }
      return ks[ss]
    }
    os.keys = function() {
      return Object.keys(ks)
    }, os.resolve = Es, ss.exports = os, os.id = 45277
  },
  44744: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44753: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44757: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44761: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44769: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44773: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44780: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44787: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44790: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44799: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44805: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44811: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44818: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44825: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44831: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44833: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44838: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44843: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44846: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44848: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44854: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44862: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44869: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44871: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44878: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44883: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44888: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44892: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44901: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44907: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44914: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44922: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44930: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44935: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44941: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44946: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44952: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44961: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44963: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44967: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44972: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44976: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44980: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44983: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44991: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44997: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45005: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45014: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45019: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45025: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45029: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45038: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45045: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45053: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45061: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45063: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45069: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45072: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45076: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45078: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45080: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45085: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45091: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45093: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45096: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45104: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45112: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45114: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45116: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45121: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45130: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45136: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45138: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45143: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45148: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45156: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45158: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45166: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45174: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45177: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45183: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45188: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45194: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45201: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45205: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45214: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45216: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45220: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45226: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45233: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45242: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45249: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45254: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45258: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45262: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45265: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45283: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45292: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45296: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45302: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45311: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45315: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45317: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45319: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45326: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45329: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45336: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45341: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45346: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45353: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45273: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);