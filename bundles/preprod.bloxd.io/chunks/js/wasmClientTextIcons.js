export const id = 83;
export const ids = [83];
export const modules = {
  46006: (tt, pt, ht) => {
    var Lt = {
      "./Air Walk.png": 46015,
      "./Antlers Bonus.png": 46018,
      "./Arrow Damage Enchantment.png": 46020,
      "./Arrow Speed Enchantment.png": 46024,
      "./Attack Speed Enchantment.png": 46027,
      "./Blindness.png": 46034,
      "./Boating.png": 46036,
      "./Bounciness.png": 46039,
      "./Brain Rot.png": 46044,
      "./Break Speed Enchantment.png": 46051,
      "./Bunny Hop.png": 46057,
      "./Critical Damage Enchantment.png": 46066,
      "./Cross.png": 46072,
      "./Damage Enchantment.png": 46078,
      "./Damage Reduction.png": 46087,
      "./Damage.png": 46096,
      "./Digging Aura Enchantment.png": 46105,
      "./Dotted Friendship.png": 46111,
      "./Double Jump.png": 46116,
      "./Double Poop.png": 46120,
      "./Draugr Knight Head.png": 46122,
      "./Draugr Warper Head.png": 46131,
      "./Empty Hunger.png": 46133,
      "./FallDamage.png": 46135,
      "./Farming Aura Enchantment.png": 46140,
      "./Farming Yield Enchantment.png": 46145,
      "./Feather Falling.png": 46148,
      "./Feed Aura.png": 46152,
      "./Firecracker Boost Enchantment.png": 46156,
      "./Firecracker Cooldown Enchantment.png": 46159,
      "./Fist.png": 46163,
      "./Friends.png": 46169,
      "./Friendship.png": 46178,
      "./Frozen.png": 46180,
      "./Gliding Speed Enchantment.png": 46187,
      "./Gliding.png": 46190,
      "./Glowing.png": 46195,
      "./Haste.png": 46202,
      "./Healing Pulse.png": 46205,
      "./Health Enchantment.png": 46210,
      "./Health Regen Enchantment.png": 46219,
      "./Health Regen.png": 46224,
      "./Health.png": 46229,
      "./HealthShield.png": 46237,
      "./Heat Resistance.png": 46239,
      "./Horizontal Knockback Enchantment.png": 46244,
      "./Hunger.png": 46249,
      "./Hydrated.png": 46251,
      "./Invisible.png": 46254,
      "./Irradiated.png": 46262,
      "./Jump Boost.png": 46264,
      "./Knockback Resist Enchantment.png": 46266,
      "./Lifesteal.png": 46268,
      "./Lumber Aura Enchantment.png": 46274,
      "./Magma Golem Head.png": 46280,
      "./Max Health.png": 46283,
      "./Mining Aura Enchantment.png": 46290,
      "./Mining Yield Enchantment.png": 46299,
      "./Mining Yield.png": 46307,
      "./Mob Slayer.png": 46313,
      "./Mob Yield.png": 46317,
      "./Momentum Enchantment.png": 46325,
      "./Mystery Fish.png": 46334,
      "./Night Vision.png": 46340,
      "./Obsidian Boating.png": 46345,
      "./Pack Leader.png": 46352,
      "./Pickpocketer.png": 46359,
      "./Pixelated Heart.png": 46368,
      "./Poison Claws.png": 46377,
      "./Poisoned.png": 46379,
      "./Poopy.png": 46386,
      "./Protection Enchantment.png": 46391,
      "./Question Mark.png": 46400,
      "./Quick Charge Enchantment.png": 46408,
      "./Rainbow Wool.png": 46417,
      "./Rested Aura.png": 46420,
      "./Rested Damage.png": 46424,
      "./Rested Farming Yield.png": 46431,
      "./Rested Haste.png": 46440,
      "./Rested Speed.png": 46449,
      "./Riding Speed.png": 46453,
      "./Riding.png": 46461,
      "./Self Yield.png": 46467,
      "./Slowness.png": 46474,
      "./Speed.png": 46476,
      "./Stomp Damage Enchantment.png": 46484,
      "./Thief.png": 46492,
      "./Thorns.png": 46500,
      "./Trader Black.png": 46508,
      "./Trader Blue.png": 46511,
      "./Trader Piggy.png": 46515,
      "./Vertical Knockback Enchantment.png": 46520,
      "./VoidJump.png": 46528,
      "./Wall Climbing.png": 46531,
      "./Weakness.png": 46537,
      "./X-Ray Vision.png": 46546
    };

    function Rt(tt) {
      var pt = At(tt);
      return ht(pt)
    }

    function At(tt) {
      if (!ht.o(Lt, tt)) {
        var pt = new Error("Cannot find module '" + tt + "'");
        throw pt.code = "MODULE_NOT_FOUND", pt
      }
      return Lt[tt]
    }
    Rt.keys = function() {
      return Object.keys(Lt)
    }, Rt.resolve = At, tt.exports = Rt, Rt.id = 46006
  },
  46554: (tt, pt, ht) => {
    var Lt = {
      "./arrow.png": 46556,
      "./bubble.png": 46565,
      "./critical_hit.png": 46568,
      "./drift.png": 46572,
      "./effect_5.png": 46580,
      "./fishingFishSilhouette.png": 46585,
      "./generic_2.png": 46587,
      "./glint.png": 46593,
      "./heart.png": 46598,
      "./pixel_puff_6.png": 46605,
      "./scary_face.png": 46610,
      "./snowflake.png": 46614,
      "./soul_0.png": 46623,
      "./square_particle.png": 46626,
      "./z-particle.png": 46629
    };

    function Rt(tt) {
      var pt = At(tt);
      return ht(pt)
    }

    function At(tt) {
      if (!ht.o(Lt, tt)) {
        var pt = new Error("Cannot find module '" + tt + "'");
        throw pt.code = "MODULE_NOT_FOUND", pt
      }
      return Lt[tt]
    }
    Rt.keys = function() {
      return Object.keys(Lt)
    }, Rt.resolve = At, tt.exports = Rt, Rt.id = 46554
  },
  46e3: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      blockTextureUrl: () => Ot,
      followBundledTextures: () => Ut,
      ingameIconUrl: () => mt,
      itemSpriteUrl: () => kt,
      notFoundUrl: () => Tt,
      particleUrl: () => rt
    });
    var Lt = ht(39932),
      Rt = ht(2403),
      At = ht(2695),
      bt = ht(5551);

    function Ut() {
      (0, At.q)((() => {
        (0, Rt.b)()
      }))
    }

    function Gt(tt, pt) {
      const ht = (0, At.n)();
      if (null === ht) return null;
      try {
        return ht.getDefaultTexture(tt, pt).url
      } catch {
        return null
      }
    }

    function et(tt, pt) {
      return `${ht.p}${tt}${encodeURIComponent(pt)}.png`
    }

    function kt(tt) {
      var pt;
      const ht = "static/items/964ad434efb25c9d/";
      return (0, Lt.b)(tt) ? null !== (pt = function(tt) {
        return Gt(tt, bt.g.ITEM)
      }(tt)) && void 0 !== pt ? pt : et(ht, tt) : null
    }

    function mt(tt) {
      try {
        return ht(46006)(`./${tt}.png`)
      } catch {
        return null
      }
    }

    function Tt() {
      return ht(46548)
    }

    function Ot(tt) {
      var pt;
      const ht = "static/blocks/68d8a2bcff9f3628/";
      return tt.includes("[") ? null : null !== (pt = function(tt) {
        return Gt(tt, bt.g.BLOCK)
      }(tt)) && void 0 !== pt ? pt : et(ht, tt)
    }

    function rt(tt) {
      try {
        return ht(46554)(`./${tt}.png`)
      } catch {
        return null
      }
    }
  },
  46015: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  46018: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  46020: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  46024: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  46027: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  46034: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  46036: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  46039: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  46044: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  46051: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  46057: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  46066: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  46072: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  46078: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  46087: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  46096: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  46105: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  46111: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  46116: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  46120: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  46122: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  46131: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  46133: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  46135: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  46140: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  46145: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  46148: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  46152: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  46156: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  46159: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  46163: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  46169: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  46178: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  46180: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  46187: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  46190: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  46195: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  46202: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  46205: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  46210: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  46219: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  46224: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  46229: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  46237: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  46239: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  46244: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  46249: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  46251: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46254: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46262: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46264: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46266: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46268: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46274: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46280: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46283: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46290: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46299: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46307: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46313: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46317: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46325: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46334: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46340: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46345: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46352: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46359: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46368: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46377: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46379: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46386: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46391: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46400: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46408: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46417: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46420: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46424: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46431: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46440: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46449: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46453: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46461: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46467: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46474: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46476: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46484: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46492: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46500: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46508: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46511: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46515: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46520: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46528: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46531: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46537: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46546: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46556: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46565: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46568: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46572: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46580: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46585: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46587: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46593: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46598: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46605: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46610: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46614: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46623: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46626: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46629: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46548: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);