export const id = 78;
export const ids = [78];
export const modules = {
  43809: (FF, jF, pF) => {
    var HF = {
      "./Air Walk.png": 43818,
      "./Antlers Bonus.png": 43822,
      "./Arrow Damage Enchantment.png": 43830,
      "./Arrow Speed Enchantment.png": 43837,
      "./Attack Speed Enchantment.png": 43841,
      "./Blindness.png": 43847,
      "./Boating.png": 43851,
      "./Bounciness.png": 43853,
      "./Brain Rot.png": 43861,
      "./Break Speed Enchantment.png": 43863,
      "./Bunny Hop.png": 43869,
      "./Critical Damage Enchantment.png": 43872,
      "./Cross.png": 43877,
      "./Damage Enchantment.png": 43883,
      "./Damage Reduction.png": 43886,
      "./Damage.png": 43893,
      "./Digging Aura Enchantment.png": 43899,
      "./Dotted Friendship.png": 43902,
      "./Double Jump.png": 43905,
      "./Double Poop.png": 43907,
      "./Draugr Knight Head.png": 43913,
      "./Draugr Warper Head.png": 43918,
      "./Empty Hunger.png": 43924,
      "./FallDamage.png": 43931,
      "./Farming Aura Enchantment.png": 43936,
      "./Farming Yield Enchantment.png": 43939,
      "./Feather Falling.png": 43948,
      "./Feed Aura.png": 43957,
      "./Firecracker Boost Enchantment.png": 43963,
      "./Firecracker Cooldown Enchantment.png": 43970,
      "./Fist.png": 43974,
      "./Friends.png": 43981,
      "./Friendship.png": 43983,
      "./Frozen.png": 43986,
      "./Gliding Speed Enchantment.png": 43989,
      "./Gliding.png": 43995,
      "./Glowing.png": 43997,
      "./Haste.png": 44002,
      "./Healing Pulse.png": 44004,
      "./Health Enchantment.png": 44008,
      "./Health Regen Enchantment.png": 44016,
      "./Health Regen.png": 44025,
      "./Health.png": 44028,
      "./HealthShield.png": 44035,
      "./Heat Resistance.png": 44040,
      "./Horizontal Knockback Enchantment.png": 44045,
      "./Hunger.png": 44049,
      "./Hydrated.png": 44052,
      "./Invisible.png": 44061,
      "./Irradiated.png": 44066,
      "./Jump Boost.png": 44072,
      "./Knockback Resist Enchantment.png": 44081,
      "./Lifesteal.png": 44083,
      "./Lumber Aura Enchantment.png": 44088,
      "./Magma Golem Head.png": 44093,
      "./Max Health.png": 44096,
      "./Mining Aura Enchantment.png": 44105,
      "./Mining Yield Enchantment.png": 44110,
      "./Mining Yield.png": 44116,
      "./Mob Slayer.png": 44120,
      "./Mob Yield.png": 44124,
      "./Momentum Enchantment.png": 44126,
      "./Mystery Fish.png": 44135,
      "./Night Vision.png": 44139,
      "./Obsidian Boating.png": 44142,
      "./Pack Leader.png": 44145,
      "./Pickpocketer.png": 44148,
      "./Pixelated Heart.png": 44152,
      "./Poison Claws.png": 44159,
      "./Poisoned.png": 44162,
      "./Poopy.png": 44171,
      "./Protection Enchantment.png": 44174,
      "./Question Mark.png": 44181,
      "./Quick Charge Enchantment.png": 44185,
      "./Rainbow Wool.png": 44189,
      "./Rested Aura.png": 44191,
      "./Rested Damage.png": 44197,
      "./Rested Farming Yield.png": 44204,
      "./Rested Haste.png": 44207,
      "./Rested Speed.png": 44216,
      "./Riding Speed.png": 44225,
      "./Riding.png": 44227,
      "./Self Yield.png": 44231,
      "./Slowness.png": 44236,
      "./Speed.png": 44244,
      "./Stomp Damage Enchantment.png": 44249,
      "./Thief.png": 44258,
      "./Thorns.png": 44264,
      "./Trader Black.png": 44266,
      "./Trader Blue.png": 44275,
      "./Trader Piggy.png": 44281,
      "./Vertical Knockback Enchantment.png": 44285,
      "./VoidJump.png": 44290,
      "./Wall Climbing.png": 44297,
      "./Weakness.png": 44305,
      "./X-Ray Vision.png": 44312
    };

    function oF(FF) {
      var jF = vF(FF);
      return pF(jF)
    }

    function vF(FF) {
      if (!pF.o(HF, FF)) {
        var jF = new Error("Cannot find module '" + FF + "'");
        throw jF.code = "MODULE_NOT_FOUND", jF
      }
      return HF[FF]
    }
    oF.keys = function() {
      return Object.keys(HF)
    }, oF.resolve = vF, FF.exports = oF, oF.id = 43809
  },
  44326: (FF, jF, pF) => {
    var HF = {
      "./arrow.png": 44333,
      "./bubble.png": 44340,
      "./critical_hit.png": 44347,
      "./drift.png": 44350,
      "./effect_5.png": 44359,
      "./fishingFishSilhouette.png": 44362,
      "./generic_2.png": 44367,
      "./glint.png": 44370,
      "./heart.png": 44375,
      "./scary_face.png": 44384,
      "./snowflake.png": 44393,
      "./soul_0.png": 44398,
      "./square_particle.png": 44405,
      "./z-particle.png": 44414
    };

    function oF(FF) {
      var jF = vF(FF);
      return pF(jF)
    }

    function vF(FF) {
      if (!pF.o(HF, FF)) {
        var jF = new Error("Cannot find module '" + FF + "'");
        throw jF.code = "MODULE_NOT_FOUND", jF
      }
      return HF[FF]
    }
    oF.keys = function() {
      return Object.keys(HF)
    }, oF.resolve = vF, FF.exports = oF, oF.id = 44326
  },
  43801: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      blockTextureUrl: () => iF,
      followBundledTextures: () => tF,
      ingameIconUrl: () => qF,
      itemSpriteUrl: () => CF,
      notFoundUrl: () => gF,
      particleUrl: () => lF
    });
    var HF = pF(38424),
      oF = pF(2233),
      vF = pF(2424),
      WF = pF(4705);

    function tF() {
      (0, vF.l)((() => {
        (0, oF.b)()
      }))
    }

    function KF(FF, jF) {
      const pF = (0, vF.k)();
      if (null === pF) return null;
      try {
        return pF.getDefaultTexture(FF, jF).url
      } catch {
        return null
      }
    }

    function zF(FF, jF) {
      return `${pF.p}${FF}${encodeURIComponent(jF)}.png`
    }

    function CF(FF) {
      var jF;
      const pF = "static/items/a6a771d136317f9e/";
      return (0, HF.c)(FF) ? null !== (jF = function(FF) {
        return KF(FF, WF.i.ITEM)
      }(FF)) && void 0 !== jF ? jF : zF(pF, FF) : null
    }

    function qF(FF) {
      try {
        return pF(43809)(`./${FF}.png`)
      } catch {
        return null
      }
    }

    function gF() {
      return pF(44318)
    }

    function iF(FF) {
      var jF;
      const pF = "static/blocks/68d8a2bcff9f3628/";
      return FF.includes("[") ? null : null !== (jF = function(FF) {
        return KF(FF, WF.i.BLOCK)
      }(FF)) && void 0 !== jF ? jF : zF(pF, FF)
    }

    function lF(FF) {
      try {
        return pF(44326)(`./${FF}.png`)
      } catch {
        return null
      }
    }
  },
  43818: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43822: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43830: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43837: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43841: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43847: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43851: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43853: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43861: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43863: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43869: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43872: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43877: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43883: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43886: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43893: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43899: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43902: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43905: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43907: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43913: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43918: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43924: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43931: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43936: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43939: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43948: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43957: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43963: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43970: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43974: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43981: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43983: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43986: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43989: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43995: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43997: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44002: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44004: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44008: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44016: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44025: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44028: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44035: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44040: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44045: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44049: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44052: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44061: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44066: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44072: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44081: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44083: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44088: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44093: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44096: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44105: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44110: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44116: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44120: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44124: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44126: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44135: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44139: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44142: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44145: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44148: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44152: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44159: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44162: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44171: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44174: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44181: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44185: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44189: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44191: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44197: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44204: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44207: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44216: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44225: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44227: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44231: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44236: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44244: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44249: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44258: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44264: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44266: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44275: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44281: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44285: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44290: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44297: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44305: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44312: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44333: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44340: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44347: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44350: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44359: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44362: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44367: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44370: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44375: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44384: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44393: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44398: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44405: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44414: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44318: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);