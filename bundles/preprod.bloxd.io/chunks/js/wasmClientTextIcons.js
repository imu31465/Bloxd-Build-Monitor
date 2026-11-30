export const id = 75;
export const ids = [75];
export const modules = {
  43544: (CC, DC, lC) => {
    var oC = {
      "./Air Walk.png": 43552,
      "./Antlers Bonus.png": 43558,
      "./Arrow Damage Enchantment.png": 43567,
      "./Arrow Speed Enchantment.png": 43570,
      "./Attack Speed Enchantment.png": 43573,
      "./Blindness.png": 43580,
      "./Boating.png": 43589,
      "./Bounciness.png": 43596,
      "./Brain Rot.png": 43601,
      "./Break Speed Enchantment.png": 43604,
      "./Bunny Hop.png": 43607,
      "./Critical Damage Enchantment.png": 43612,
      "./Cross.png": 43614,
      "./Damage Enchantment.png": 43619,
      "./Damage Reduction.png": 43626,
      "./Damage.png": 43628,
      "./Digging Aura Enchantment.png": 43633,
      "./Dotted Friendship.png": 43636,
      "./Double Jump.png": 43644,
      "./Double Poop.png": 43652,
      "./Draugr Knight Head.png": 43654,
      "./Draugr Warper Head.png": 43659,
      "./Empty Hunger.png": 43661,
      "./FallDamage.png": 43670,
      "./Farming Aura Enchantment.png": 43678,
      "./Farming Yield Enchantment.png": 43680,
      "./Feather Falling.png": 43684,
      "./Feed Aura.png": 43691,
      "./Firecracker Boost Enchantment.png": 43697,
      "./Firecracker Cooldown Enchantment.png": 43704,
      "./Fist.png": 43710,
      "./Friends.png": 43718,
      "./Friendship.png": 43721,
      "./Frozen.png": 43725,
      "./Gliding Speed Enchantment.png": 43729,
      "./Gliding.png": 43738,
      "./Glowing.png": 43740,
      "./Haste.png": 43747,
      "./Healing Pulse.png": 43752,
      "./Health Enchantment.png": 43756,
      "./Health Regen Enchantment.png": 43765,
      "./Health Regen.png": 43771,
      "./Health.png": 43777,
      "./HealthShield.png": 43786,
      "./Heat Resistance.png": 43795,
      "./Horizontal Knockback Enchantment.png": 43800,
      "./Hunger.png": 43809,
      "./Hydrated.png": 43815,
      "./Invisible.png": 43819,
      "./Irradiated.png": 43822,
      "./Jump Boost.png": 43825,
      "./Knockback Resist Enchantment.png": 43834,
      "./Lifesteal.png": 43840,
      "./Lumber Aura Enchantment.png": 43845,
      "./Magma Golem Head.png": 43853,
      "./Max Health.png": 43859,
      "./Mining Aura Enchantment.png": 43867,
      "./Mining Yield Enchantment.png": 43874,
      "./Mining Yield.png": 43878,
      "./Mob Slayer.png": 43887,
      "./Mob Yield.png": 43893,
      "./Momentum Enchantment.png": 43897,
      "./Mystery Fish.png": 43902,
      "./Night Vision.png": 43911,
      "./Obsidian Boating.png": 43917,
      "./Pack Leader.png": 43923,
      "./Pickpocketer.png": 43930,
      "./Pixelated Heart.png": 43939,
      "./Poison Claws.png": 43947,
      "./Poisoned.png": 43953,
      "./Poopy.png": 43961,
      "./Protection Enchantment.png": 43967,
      "./Question Mark.png": 43972,
      "./Quick Charge Enchantment.png": 43979,
      "./Rainbow Wool.png": 43988,
      "./Rested Aura.png": 43993,
      "./Rested Damage.png": 43999,
      "./Rested Farming Yield.png": 44007,
      "./Rested Haste.png": 44012,
      "./Rested Speed.png": 44018,
      "./Riding Speed.png": 44027,
      "./Riding.png": 44033,
      "./Self Yield.png": 44038,
      "./Slowness.png": 44043,
      "./Speed.png": 44052,
      "./Stomp Damage Enchantment.png": 44061,
      "./Thief.png": 44069,
      "./Thorns.png": 44072,
      "./Trader Black.png": 44077,
      "./Trader Blue.png": 44084,
      "./Trader Piggy.png": 44088,
      "./Vertical Knockback Enchantment.png": 44093,
      "./VoidJump.png": 44099,
      "./Wall Climbing.png": 44106,
      "./Weakness.png": 44113,
      "./X-Ray Vision.png": 44120
    };

    function aC(CC) {
      var DC = PC(CC);
      return lC(DC)
    }

    function PC(CC) {
      if (!lC.o(oC, CC)) {
        var DC = new Error("Cannot find module '" + CC + "'");
        throw DC.code = "MODULE_NOT_FOUND", DC
      }
      return oC[CC]
    }
    aC.keys = function() {
      return Object.keys(oC)
    }, aC.resolve = PC, CC.exports = aC, aC.id = 43544
  },
  44129: (CC, DC, lC) => {
    var oC = {
      "./arrow.png": 44133,
      "./bubble.png": 44142,
      "./critical_hit.png": 44150,
      "./drift.png": 44152,
      "./effect_5.png": 44159,
      "./fishingFishSilhouette.png": 44161,
      "./generic_2.png": 44166,
      "./glint.png": 44171,
      "./heart.png": 44173,
      "./scary_face.png": 44181,
      "./snowflake.png": 44187,
      "./soul_0.png": 44195,
      "./square_particle.png": 44201,
      "./z-particle.png": 44205
    };

    function aC(CC) {
      var DC = PC(CC);
      return lC(DC)
    }

    function PC(CC) {
      if (!lC.o(oC, CC)) {
        var DC = new Error("Cannot find module '" + CC + "'");
        throw DC.code = "MODULE_NOT_FOUND", DC
      }
      return oC[CC]
    }
    aC.keys = function() {
      return Object.keys(oC)
    }, aC.resolve = PC, CC.exports = aC, aC.id = 44129
  },
  43540: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      blockTextureUrl: () => kC,
      followBundledTextures: () => KC,
      ingameIconUrl: () => cC,
      itemSpriteUrl: () => bC,
      notFoundUrl: () => hC,
      particleUrl: () => QC
    });
    var oC = lC(38148),
      aC = lC(2223),
      PC = lC(2462),
      AC = lC(4615);

    function KC() {
      (0, PC.q)((() => {
        (0, aC.d)()
      }))
    }

    function LC(CC, DC) {
      const lC = (0, PC.m)();
      if (null === lC) return null;
      try {
        return lC.getDefaultTexture(CC, DC).url
      } catch {
        return null
      }
    }

    function vC(CC, DC) {
      return `${lC.p}${CC}${encodeURIComponent(DC)}.png`
    }

    function bC(CC) {
      var DC;
      const lC = "static/items/ebe659c2e2d3ef4e/";
      return (0, oC.c)(CC) ? null !== (DC = function(CC) {
        return LC(CC, AC.f.ITEM)
      }(CC)) && void 0 !== DC ? DC : vC(lC, CC) : null
    }

    function cC(CC) {
      try {
        return lC(43544)(`./${CC}.png`)
      } catch {
        return null
      }
    }

    function hC() {
      return lC(44123)
    }

    function kC(CC) {
      var DC;
      const lC = "static/blocks/65207924db047842/";
      return CC.includes("[") ? null : null !== (DC = function(CC) {
        return LC(CC, AC.f.BLOCK)
      }(CC)) && void 0 !== DC ? DC : vC(lC, CC)
    }

    function QC(CC) {
      try {
        return lC(44129)(`./${CC}.png`)
      } catch {
        return null
      }
    }
  },
  43552: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  43558: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  43567: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  43570: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  43573: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  43580: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  43589: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  43596: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  43601: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  43604: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  43607: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  43612: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  43614: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  43619: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  43626: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  43628: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  43633: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  43636: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  43644: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  43652: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  43654: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  43659: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  43661: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  43670: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  43678: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  43680: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  43684: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  43691: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  43697: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  43704: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  43710: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  43718: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  43721: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  43725: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  43729: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  43738: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  43740: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  43747: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  43752: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  43756: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  43765: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  43771: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  43777: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  43786: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  43795: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  43800: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  43809: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  43815: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  43819: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  43822: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  43825: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  43834: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  43840: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  43845: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  43853: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  43859: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  43867: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  43874: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  43878: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  43887: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  43893: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  43897: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  43902: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  43911: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  43917: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  43923: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  43930: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  43939: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  43947: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  43953: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  43961: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  43967: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  43972: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  43979: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  43988: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  43993: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  43999: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44007: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44012: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44018: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44027: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44033: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44038: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44043: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44052: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44061: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44069: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44072: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44077: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44084: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44088: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44093: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44099: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44106: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44113: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44120: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44133: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44142: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44150: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44152: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44159: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44161: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44166: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44171: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44173: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44181: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44187: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44195: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44201: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44205: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44123: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);