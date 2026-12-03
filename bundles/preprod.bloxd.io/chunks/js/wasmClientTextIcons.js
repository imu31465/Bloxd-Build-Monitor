export const id = 81;
export const ids = [81];
export const modules = {
  44814: (II, RI, sI) => {
    var WI = {
      "./Air Walk.png": 44821,
      "./Antlers Bonus.png": 44823,
      "./Arrow Damage Enchantment.png": 44829,
      "./Arrow Speed Enchantment.png": 44837,
      "./Attack Speed Enchantment.png": 44844,
      "./Blindness.png": 44849,
      "./Boating.png": 44856,
      "./Bounciness.png": 44861,
      "./Brain Rot.png": 44865,
      "./Break Speed Enchantment.png": 44873,
      "./Bunny Hop.png": 44877,
      "./Critical Damage Enchantment.png": 44885,
      "./Cross.png": 44892,
      "./Damage Enchantment.png": 44900,
      "./Damage Reduction.png": 44902,
      "./Damage.png": 44908,
      "./Digging Aura Enchantment.png": 44914,
      "./Dotted Friendship.png": 44923,
      "./Double Jump.png": 44929,
      "./Double Poop.png": 44934,
      "./Draugr Knight Head.png": 44936,
      "./Draugr Warper Head.png": 44939,
      "./Empty Hunger.png": 44944,
      "./FallDamage.png": 44951,
      "./Farming Aura Enchantment.png": 44959,
      "./Farming Yield Enchantment.png": 44964,
      "./Feather Falling.png": 44972,
      "./Feed Aura.png": 44974,
      "./Firecracker Boost Enchantment.png": 44976,
      "./Firecracker Cooldown Enchantment.png": 44981,
      "./Fist.png": 44985,
      "./Friends.png": 44993,
      "./Friendship.png": 44997,
      "./Frozen.png": 45006,
      "./Gliding Speed Enchantment.png": 45011,
      "./Gliding.png": 45014,
      "./Glowing.png": 45018,
      "./Haste.png": 45026,
      "./Healing Pulse.png": 45028,
      "./Health Enchantment.png": 45036,
      "./Health Regen Enchantment.png": 45041,
      "./Health Regen.png": 45049,
      "./Health.png": 45055,
      "./HealthShield.png": 45060,
      "./Heat Resistance.png": 45064,
      "./Horizontal Knockback Enchantment.png": 45070,
      "./Hunger.png": 45079,
      "./Hydrated.png": 45085,
      "./Invisible.png": 45094,
      "./Irradiated.png": 45097,
      "./Jump Boost.png": 45100,
      "./Knockback Resist Enchantment.png": 45102,
      "./Lifesteal.png": 45106,
      "./Lumber Aura Enchantment.png": 45108,
      "./Magma Golem Head.png": 45114,
      "./Max Health.png": 45123,
      "./Mining Aura Enchantment.png": 45132,
      "./Mining Yield Enchantment.png": 45135,
      "./Mining Yield.png": 45141,
      "./Mob Slayer.png": 45143,
      "./Mob Yield.png": 45145,
      "./Momentum Enchantment.png": 45149,
      "./Mystery Fish.png": 45153,
      "./Night Vision.png": 45158,
      "./Obsidian Boating.png": 45164,
      "./Pack Leader.png": 45169,
      "./Pickpocketer.png": 45174,
      "./Pixelated Heart.png": 45176,
      "./Poison Claws.png": 45185,
      "./Poisoned.png": 45194,
      "./Poopy.png": 45203,
      "./Protection Enchantment.png": 45205,
      "./Question Mark.png": 45212,
      "./Quick Charge Enchantment.png": 45217,
      "./Rainbow Wool.png": 45224,
      "./Rested Aura.png": 45231,
      "./Rested Damage.png": 45234,
      "./Rested Farming Yield.png": 45239,
      "./Rested Haste.png": 45243,
      "./Rested Speed.png": 45250,
      "./Riding Speed.png": 45253,
      "./Riding.png": 45261,
      "./Self Yield.png": 45270,
      "./Slowness.png": 45277,
      "./Speed.png": 45285,
      "./Stomp Damage Enchantment.png": 45293,
      "./Thief.png": 45302,
      "./Thorns.png": 45305,
      "./Trader Black.png": 45307,
      "./Trader Blue.png": 45314,
      "./Trader Piggy.png": 45323,
      "./Vertical Knockback Enchantment.png": 45332,
      "./VoidJump.png": 45340,
      "./Wall Climbing.png": 45347,
      "./Weakness.png": 45351,
      "./X-Ray Vision.png": 45354
    };

    function QI(II) {
      var RI = TI(II);
      return sI(RI)
    }

    function TI(II) {
      if (!sI.o(WI, II)) {
        var RI = new Error("Cannot find module '" + II + "'");
        throw RI.code = "MODULE_NOT_FOUND", RI
      }
      return WI[II]
    }
    QI.keys = function() {
      return Object.keys(WI)
    }, QI.resolve = TI, II.exports = QI, QI.id = 44814
  },
  45369: (II, RI, sI) => {
    var WI = {
      "./arrow.png": 45374,
      "./bubble.png": 45379,
      "./critical_hit.png": 45388,
      "./drift.png": 45395,
      "./effect_5.png": 45400,
      "./fishingFishSilhouette.png": 45404,
      "./generic_2.png": 45412,
      "./glint.png": 45417,
      "./heart.png": 45425,
      "./scary_face.png": 45432,
      "./snowflake.png": 45434,
      "./soul_0.png": 45438,
      "./square_particle.png": 45443,
      "./z-particle.png": 45446
    };

    function QI(II) {
      var RI = TI(II);
      return sI(RI)
    }

    function TI(II) {
      if (!sI.o(WI, II)) {
        var RI = new Error("Cannot find module '" + II + "'");
        throw RI.code = "MODULE_NOT_FOUND", RI
      }
      return WI[II]
    }
    QI.keys = function() {
      return Object.keys(WI)
    }, QI.resolve = TI, II.exports = QI, QI.id = 45369
  },
  44809: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      blockTextureUrl: () => zI,
      followBundledTextures: () => gI,
      ingameIconUrl: () => AI,
      itemSpriteUrl: () => lI,
      notFoundUrl: () => cI,
      particleUrl: () => JI
    });
    var WI = sI(39103),
      QI = sI(2461),
      TI = sI(2770),
      eI = sI(5118);

    function gI() {
      (0, TI.r)((() => {
        (0, QI.e)()
      }))
    }

    function MI(II, RI) {
      const sI = (0, TI.o)();
      if (null === sI) return null;
      try {
        return sI.getDefaultTexture(II, RI).url
      } catch {
        return null
      }
    }

    function OI(II, RI) {
      return `${sI.p}${II}${encodeURIComponent(RI)}.png`
    }

    function lI(II) {
      var RI;
      const sI = "static/items/e90f40ea8ae24bc8/";
      return (0, WI.d)(II) ? null !== (RI = function(II) {
        return MI(II, eI.f.ITEM)
      }(II)) && void 0 !== RI ? RI : OI(sI, II) : null
    }

    function AI(II) {
      try {
        return sI(44814)(`./${II}.png`)
      } catch {
        return null
      }
    }

    function cI() {
      return sI(45362)
    }

    function zI(II) {
      var RI;
      const sI = "static/blocks/68d8a2bcff9f3628/";
      return II.includes("[") ? null : null !== (RI = function(II) {
        return MI(II, eI.f.BLOCK)
      }(II)) && void 0 !== RI ? RI : OI(sI, II)
    }

    function JI(II) {
      try {
        return sI(45369)(`./${II}.png`)
      } catch {
        return null
      }
    }
  },
  44821: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44823: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44829: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44837: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44844: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44849: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44856: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44861: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44865: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44873: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44877: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44885: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44892: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44900: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44902: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44908: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44914: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44923: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44929: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44934: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44936: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44939: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44944: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44951: (II, RI, sI) => {
    II.exports = sI.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44959: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44964: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44972: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44974: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44976: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44981: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44985: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44993: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44997: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45006: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45011: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45014: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45018: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45026: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45028: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45036: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45041: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45049: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45055: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45060: (II, RI, sI) => {
    II.exports = sI.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45064: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45070: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45079: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45085: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45094: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45097: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45100: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45102: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45106: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45108: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45114: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45123: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45132: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45135: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45141: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45143: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45145: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45149: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45153: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45158: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45164: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45169: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45174: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45176: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45185: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45194: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45203: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45205: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45212: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45217: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45224: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45231: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45234: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45239: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45243: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45250: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45253: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45261: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45270: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45277: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45285: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45293: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45302: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45305: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45307: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45314: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45323: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45332: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45340: (II, RI, sI) => {
    II.exports = sI.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45347: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45351: (II, RI, sI) => {
    II.exports = sI.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45354: (II, RI, sI) => {
    II.exports = sI.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45374: (II, RI, sI) => {
    II.exports = sI.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45379: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45388: (II, RI, sI) => {
    II.exports = sI.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45395: (II, RI, sI) => {
    II.exports = sI.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45400: (II, RI, sI) => {
    II.exports = sI.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45404: (II, RI, sI) => {
    II.exports = sI.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45412: (II, RI, sI) => {
    II.exports = sI.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45417: (II, RI, sI) => {
    II.exports = sI.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45425: (II, RI, sI) => {
    II.exports = sI.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45432: (II, RI, sI) => {
    II.exports = sI.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45434: (II, RI, sI) => {
    II.exports = sI.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45438: (II, RI, sI) => {
    II.exports = sI.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45443: (II, RI, sI) => {
    II.exports = sI.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45446: (II, RI, sI) => {
    II.exports = sI.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45362: (II, RI, sI) => {
    II.exports = sI.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);