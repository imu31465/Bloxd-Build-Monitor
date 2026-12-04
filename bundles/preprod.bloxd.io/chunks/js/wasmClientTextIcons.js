export const id = 81;
export const ids = [81];
export const modules = {
  44941: (ss, ds, xs) => {
    var fs = {
      "./Air Walk.png": 44947,
      "./Antlers Bonus.png": 44951,
      "./Arrow Damage Enchantment.png": 44954,
      "./Arrow Speed Enchantment.png": 44956,
      "./Attack Speed Enchantment.png": 44961,
      "./Blindness.png": 44965,
      "./Boating.png": 44974,
      "./Bounciness.png": 44982,
      "./Brain Rot.png": 44989,
      "./Break Speed Enchantment.png": 44998,
      "./Bunny Hop.png": 45007,
      "./Critical Damage Enchantment.png": 45012,
      "./Cross.png": 45018,
      "./Damage Enchantment.png": 45020,
      "./Damage Reduction.png": 45022,
      "./Damage.png": 45026,
      "./Digging Aura Enchantment.png": 45030,
      "./Dotted Friendship.png": 45034,
      "./Double Jump.png": 45037,
      "./Double Poop.png": 45041,
      "./Draugr Knight Head.png": 45049,
      "./Draugr Warper Head.png": 45054,
      "./Empty Hunger.png": 45063,
      "./FallDamage.png": 45072,
      "./Farming Aura Enchantment.png": 45079,
      "./Farming Yield Enchantment.png": 45086,
      "./Feather Falling.png": 45094,
      "./Feed Aura.png": 45097,
      "./Firecracker Boost Enchantment.png": 45101,
      "./Firecracker Cooldown Enchantment.png": 45105,
      "./Fist.png": 45109,
      "./Friends.png": 45115,
      "./Friendship.png": 45121,
      "./Frozen.png": 45129,
      "./Gliding Speed Enchantment.png": 45137,
      "./Gliding.png": 45144,
      "./Glowing.png": 45149,
      "./Haste.png": 45157,
      "./Healing Pulse.png": 45166,
      "./Health Enchantment.png": 45174,
      "./Health Regen Enchantment.png": 45178,
      "./Health Regen.png": 45181,
      "./Health.png": 45184,
      "./HealthShield.png": 45186,
      "./Heat Resistance.png": 45192,
      "./Horizontal Knockback Enchantment.png": 45197,
      "./Hunger.png": 45201,
      "./Hydrated.png": 45203,
      "./Invisible.png": 45211,
      "./Irradiated.png": 45220,
      "./Jump Boost.png": 45225,
      "./Knockback Resist Enchantment.png": 45229,
      "./Lifesteal.png": 45231,
      "./Lumber Aura Enchantment.png": 45239,
      "./Magma Golem Head.png": 45244,
      "./Max Health.png": 45246,
      "./Mining Aura Enchantment.png": 45250,
      "./Mining Yield Enchantment.png": 45253,
      "./Mining Yield.png": 45257,
      "./Mob Slayer.png": 45265,
      "./Mob Yield.png": 45274,
      "./Momentum Enchantment.png": 45281,
      "./Mystery Fish.png": 45285,
      "./Night Vision.png": 45292,
      "./Obsidian Boating.png": 45301,
      "./Pack Leader.png": 45310,
      "./Pickpocketer.png": 45317,
      "./Pixelated Heart.png": 45324,
      "./Poison Claws.png": 45330,
      "./Poisoned.png": 45332,
      "./Poopy.png": 45339,
      "./Protection Enchantment.png": 45344,
      "./Question Mark.png": 45346,
      "./Quick Charge Enchantment.png": 45351,
      "./Rainbow Wool.png": 45355,
      "./Rested Aura.png": 45364,
      "./Rested Damage.png": 45373,
      "./Rested Farming Yield.png": 45378,
      "./Rested Haste.png": 45386,
      "./Rested Speed.png": 45394,
      "./Riding Speed.png": 45400,
      "./Riding.png": 45405,
      "./Self Yield.png": 45408,
      "./Slowness.png": 45417,
      "./Speed.png": 45421,
      "./Stomp Damage Enchantment.png": 45425,
      "./Thief.png": 45429,
      "./Thorns.png": 45438,
      "./Trader Black.png": 45447,
      "./Trader Blue.png": 45451,
      "./Trader Piggy.png": 45458,
      "./Vertical Knockback Enchantment.png": 45467,
      "./VoidJump.png": 45474,
      "./Wall Climbing.png": 45483,
      "./Weakness.png": 45485,
      "./X-Ray Vision.png": 45489
    };

    function Bs(ss) {
      var ds = Gs(ss);
      return xs(ds)
    }

    function Gs(ss) {
      if (!xs.o(fs, ss)) {
        var ds = new Error("Cannot find module '" + ss + "'");
        throw ds.code = "MODULE_NOT_FOUND", ds
      }
      return fs[ss]
    }
    Bs.keys = function() {
      return Object.keys(fs)
    }, Bs.resolve = Gs, ss.exports = Bs, Bs.id = 44941
  },
  45496: (ss, ds, xs) => {
    var fs = {
      "./arrow.png": 45500,
      "./bubble.png": 45507,
      "./critical_hit.png": 45510,
      "./drift.png": 45513,
      "./effect_5.png": 45517,
      "./fishingFishSilhouette.png": 45519,
      "./generic_2.png": 45522,
      "./glint.png": 45527,
      "./heart.png": 45535,
      "./scary_face.png": 45537,
      "./snowflake.png": 45539,
      "./soul_0.png": 45547,
      "./square_particle.png": 45549,
      "./z-particle.png": 45554
    };

    function Bs(ss) {
      var ds = Gs(ss);
      return xs(ds)
    }

    function Gs(ss) {
      if (!xs.o(fs, ss)) {
        var ds = new Error("Cannot find module '" + ss + "'");
        throw ds.code = "MODULE_NOT_FOUND", ds
      }
      return fs[ss]
    }
    Bs.keys = function() {
      return Object.keys(fs)
    }, Bs.resolve = Gs, ss.exports = Bs, Bs.id = 45496
  },
  44936: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      blockTextureUrl: () => ws,
      followBundledTextures: () => Xs,
      ingameIconUrl: () => Ns,
      itemSpriteUrl: () => qs,
      notFoundUrl: () => Ks,
      particleUrl: () => Ls
    });
    var fs = xs(39091),
      Bs = xs(2379),
      Gs = xs(2713),
      Ys = xs(5058);

    function Xs() {
      (0, Gs.n)((() => {
        (0, Bs.b)()
      }))
    }

    function rs(ss, ds) {
      const xs = (0, Gs.m)();
      if (null === xs) return null;
      try {
        return xs.getDefaultTexture(ss, ds).url
      } catch {
        return null
      }
    }

    function Es(ss, ds) {
      return `${xs.p}${ss}${encodeURIComponent(ds)}.png`
    }

    function qs(ss) {
      var ds;
      const xs = "static/items/e90f40ea8ae24bc8/";
      return (0, fs.b)(ss) ? null !== (ds = function(ss) {
        return rs(ss, Ys.e.ITEM)
      }(ss)) && void 0 !== ds ? ds : Es(xs, ss) : null
    }

    function Ns(ss) {
      try {
        return xs(44941)(`./${ss}.png`)
      } catch {
        return null
      }
    }

    function Ks() {
      return xs(45493)
    }

    function ws(ss) {
      var ds;
      const xs = "static/blocks/68d8a2bcff9f3628/";
      return ss.includes("[") ? null : null !== (ds = function(ss) {
        return rs(ss, Ys.e.BLOCK)
      }(ss)) && void 0 !== ds ? ds : Es(xs, ss)
    }

    function Ls(ss) {
      try {
        return xs(45496)(`./${ss}.png`)
      } catch {
        return null
      }
    }
  },
  44947: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44951: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44954: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44956: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44961: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44965: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44974: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44982: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44989: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44998: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45007: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45012: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45018: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45020: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45022: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45026: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45030: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45034: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45037: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45041: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45049: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45054: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45063: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45072: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45079: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45086: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45094: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45097: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45101: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45105: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45109: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45115: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45121: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45129: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45137: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45144: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45149: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45157: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45166: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45174: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45178: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45181: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45184: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45186: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45192: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45197: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45201: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45203: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45211: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45220: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45225: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45229: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45231: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45239: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45244: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45246: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45250: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45253: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45257: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45265: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45274: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45281: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45285: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45292: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45301: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45310: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45317: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45324: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45330: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45332: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45339: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45344: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45346: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45351: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45355: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45364: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45373: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45378: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45386: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45394: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45400: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45405: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45408: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45417: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45421: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45425: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45429: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45438: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45447: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45451: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45458: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45467: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45474: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45483: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45485: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45489: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45500: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45507: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45510: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45513: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45517: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45519: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45522: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45527: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45535: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45537: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45539: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45547: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45549: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45554: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45493: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);