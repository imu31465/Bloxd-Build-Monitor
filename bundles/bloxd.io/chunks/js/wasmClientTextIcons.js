export const id = 75;
export const ids = [75];
export const modules = {
  43414: (ss, Qs, fs) => {
    var Ts = {
      "./Air Walk.png": 43419,
      "./Antlers Bonus.png": 43425,
      "./Arrow Damage Enchantment.png": 43434,
      "./Arrow Speed Enchantment.png": 43443,
      "./Attack Speed Enchantment.png": 43448,
      "./Blindness.png": 43456,
      "./Boating.png": 43461,
      "./Bounciness.png": 43466,
      "./Brain Rot.png": 43474,
      "./Break Speed Enchantment.png": 43480,
      "./Bunny Hop.png": 43484,
      "./Critical Damage Enchantment.png": 43486,
      "./Cross.png": 43493,
      "./Damage Enchantment.png": 43502,
      "./Damage Reduction.png": 43504,
      "./Damage.png": 43513,
      "./Digging Aura Enchantment.png": 43521,
      "./Dotted Friendship.png": 43528,
      "./Double Jump.png": 43531,
      "./Double Poop.png": 43535,
      "./Draugr Knight Head.png": 43539,
      "./Draugr Warper Head.png": 43541,
      "./Empty Hunger.png": 43547,
      "./FallDamage.png": 43550,
      "./Farming Aura Enchantment.png": 43557,
      "./Farming Yield Enchantment.png": 43560,
      "./Feather Falling.png": 43569,
      "./Feed Aura.png": 43571,
      "./Firecracker Boost Enchantment.png": 43580,
      "./Firecracker Cooldown Enchantment.png": 43586,
      "./Fist.png": 43593,
      "./Friends.png": 43600,
      "./Friendship.png": 43604,
      "./Frozen.png": 43609,
      "./Gliding Speed Enchantment.png": 43617,
      "./Gliding.png": 43624,
      "./Glowing.png": 43627,
      "./Haste.png": 43633,
      "./Healing Pulse.png": 43638,
      "./Health Enchantment.png": 43641,
      "./Health Regen Enchantment.png": 43648,
      "./Health Regen.png": 43655,
      "./Health.png": 43660,
      "./HealthShield.png": 43665,
      "./Heat Resistance.png": 43673,
      "./Horizontal Knockback Enchantment.png": 43677,
      "./Hunger.png": 43683,
      "./Hydrated.png": 43691,
      "./Invisible.png": 43696,
      "./Irradiated.png": 43704,
      "./Jump Boost.png": 43708,
      "./Knockback Resist Enchantment.png": 43715,
      "./Lifesteal.png": 43719,
      "./Lumber Aura Enchantment.png": 43721,
      "./Magma Golem Head.png": 43725,
      "./Max Health.png": 43734,
      "./Mining Aura Enchantment.png": 43743,
      "./Mining Yield Enchantment.png": 43749,
      "./Mining Yield.png": 43751,
      "./Mob Slayer.png": 43758,
      "./Mob Yield.png": 43764,
      "./Momentum Enchantment.png": 43769,
      "./Mystery Fish.png": 43778,
      "./Night Vision.png": 43782,
      "./Obsidian Boating.png": 43784,
      "./Pack Leader.png": 43791,
      "./Pickpocketer.png": 43793,
      "./Pixelated Heart.png": 43796,
      "./Poison Claws.png": 43799,
      "./Poisoned.png": 43801,
      "./Poopy.png": 43810,
      "./Protection Enchantment.png": 43818,
      "./Question Mark.png": 43824,
      "./Quick Charge Enchantment.png": 43833,
      "./Rainbow Wool.png": 43842,
      "./Rested Aura.png": 43849,
      "./Rested Damage.png": 43851,
      "./Rested Farming Yield.png": 43855,
      "./Rested Haste.png": 43861,
      "./Rested Speed.png": 43866,
      "./Riding Speed.png": 43875,
      "./Riding.png": 43877,
      "./Self Yield.png": 43884,
      "./Slowness.png": 43888,
      "./Speed.png": 43895,
      "./Stomp Damage Enchantment.png": 43903,
      "./Thief.png": 43912,
      "./Thorns.png": 43916,
      "./Trader Black.png": 43921,
      "./Trader Blue.png": 43923,
      "./Trader Piggy.png": 43928,
      "./Vertical Knockback Enchantment.png": 43934,
      "./VoidJump.png": 43942,
      "./Wall Climbing.png": 43947,
      "./Weakness.png": 43950,
      "./X-Ray Vision.png": 43956
    };

    function ws(ss) {
      var Qs = Ds(ss);
      return fs(Qs)
    }

    function Ds(ss) {
      if (!fs.o(Ts, ss)) {
        var Qs = new Error("Cannot find module '" + ss + "'");
        throw Qs.code = "MODULE_NOT_FOUND", Qs
      }
      return Ts[ss]
    }
    ws.keys = function() {
      return Object.keys(Ts)
    }, ws.resolve = Ds, ss.exports = ws, ws.id = 43414
  },
  43962: (ss, Qs, fs) => {
    var Ts = {
      "./arrow.png": 43969,
      "./bubble.png": 43972,
      "./critical_hit.png": 43976,
      "./drift.png": 43985,
      "./effect_5.png": 43989,
      "./fishingFishSilhouette.png": 43994,
      "./generic_2.png": 43999,
      "./glint.png": 44004,
      "./heart.png": 44009,
      "./scary_face.png": 44016,
      "./snowflake.png": 44021,
      "./soul_0.png": 44024,
      "./square_particle.png": 44026,
      "./z-particle.png": 44033
    };

    function ws(ss) {
      var Qs = Ds(ss);
      return fs(Qs)
    }

    function Ds(ss) {
      if (!fs.o(Ts, ss)) {
        var Qs = new Error("Cannot find module '" + ss + "'");
        throw Qs.code = "MODULE_NOT_FOUND", Qs
      }
      return Ts[ss]
    }
    ws.keys = function() {
      return Object.keys(Ts)
    }, ws.resolve = Ds, ss.exports = ws, ws.id = 43962
  },
  43409: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      blockTextureUrl: () => Bs,
      followBundledTextures: () => ls,
      ingameIconUrl: () => Hs,
      itemSpriteUrl: () => Us,
      notFoundUrl: () => as,
      particleUrl: () => Os
    });
    var Ts = fs(38108),
      ws = fs(2156),
      Ds = fs(2369),
      Ks = fs(4621);

    function ls() {
      (0, Ds.p)((() => {
        (0, ws.c)()
      }))
    }

    function Fs(ss, Qs) {
      const fs = (0, Ds.l)();
      if (null === fs) return null;
      try {
        return fs.getDefaultTexture(ss, Qs).url
      } catch {
        return null
      }
    }

    function vs(ss, Qs) {
      return `${fs.p}${ss}${encodeURIComponent(Qs)}.png`
    }

    function Us(ss) {
      var Qs;
      const fs = "static/items/ebe659c2e2d3ef4e/";
      return (0, Ts.c)(ss) ? null !== (Qs = function(ss) {
        return Fs(ss, Ks.f.ITEM)
      }(ss)) && void 0 !== Qs ? Qs : vs(fs, ss) : null
    }

    function Hs(ss) {
      try {
        return fs(43414)(`./${ss}.png`)
      } catch {
        return null
      }
    }

    function as() {
      return fs(43958)
    }

    function Bs(ss) {
      var Qs;
      const fs = "static/blocks/65207924db047842/";
      return ss.includes("[") ? null : null !== (Qs = function(ss) {
        return Fs(ss, Ks.f.BLOCK)
      }(ss)) && void 0 !== Qs ? Qs : vs(fs, ss)
    }

    function Os(ss) {
      try {
        return fs(43962)(`./${ss}.png`)
      } catch {
        return null
      }
    }
  },
  43419: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43425: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43434: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43443: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43448: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43456: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43461: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43466: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43474: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43480: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43484: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43486: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43493: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43502: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43504: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43513: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43521: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43528: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43531: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43535: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43539: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43541: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43547: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43550: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43557: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43560: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43569: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43571: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43580: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43586: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43593: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43600: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43604: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43609: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43617: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43624: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43627: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43633: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43638: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43641: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43648: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43655: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43660: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43665: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43673: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43677: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43683: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43691: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43696: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43704: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43708: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43715: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43719: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43721: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43725: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  43734: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  43743: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  43749: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  43751: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  43758: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  43764: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  43769: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  43778: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  43782: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  43784: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  43791: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  43793: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  43796: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  43799: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  43801: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  43810: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  43818: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  43824: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  43833: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  43842: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  43849: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  43851: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  43855: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  43861: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  43866: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  43875: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  43877: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  43884: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  43888: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  43895: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  43903: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  43912: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  43916: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  43921: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  43923: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  43928: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  43934: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  43942: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  43947: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  43950: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  43956: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  43969: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  43972: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  43976: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  43985: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  43989: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  43994: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  43999: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44004: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44009: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44016: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44021: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44024: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44026: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44033: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  43958: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);