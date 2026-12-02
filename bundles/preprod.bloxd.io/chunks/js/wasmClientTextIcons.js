export const id = 78;
export const ids = [78];
export const modules = {
  44291: (VV, XV, PV) => {
    var tV = {
      "./Air Walk.png": 44294,
      "./Antlers Bonus.png": 44301,
      "./Arrow Damage Enchantment.png": 44309,
      "./Arrow Speed Enchantment.png": 44316,
      "./Attack Speed Enchantment.png": 44323,
      "./Blindness.png": 44329,
      "./Boating.png": 44336,
      "./Bounciness.png": 44339,
      "./Brain Rot.png": 44346,
      "./Break Speed Enchantment.png": 44350,
      "./Bunny Hop.png": 44359,
      "./Critical Damage Enchantment.png": 44362,
      "./Cross.png": 44367,
      "./Damage Enchantment.png": 44374,
      "./Damage Reduction.png": 44379,
      "./Damage.png": 44384,
      "./Digging Aura Enchantment.png": 44390,
      "./Dotted Friendship.png": 44396,
      "./Double Jump.png": 44400,
      "./Double Poop.png": 44407,
      "./Draugr Knight Head.png": 44410,
      "./Draugr Warper Head.png": 44415,
      "./Empty Hunger.png": 44420,
      "./FallDamage.png": 44429,
      "./Farming Aura Enchantment.png": 44435,
      "./Farming Yield Enchantment.png": 44438,
      "./Feather Falling.png": 44447,
      "./Feed Aura.png": 44455,
      "./Firecracker Boost Enchantment.png": 44464,
      "./Firecracker Cooldown Enchantment.png": 44473,
      "./Fist.png": 44477,
      "./Friends.png": 44485,
      "./Friendship.png": 44488,
      "./Frozen.png": 44491,
      "./Gliding Speed Enchantment.png": 44496,
      "./Gliding.png": 44502,
      "./Glowing.png": 44509,
      "./Haste.png": 44513,
      "./Healing Pulse.png": 44520,
      "./Health Enchantment.png": 44522,
      "./Health Regen Enchantment.png": 44531,
      "./Health Regen.png": 44533,
      "./Health.png": 44535,
      "./HealthShield.png": 44540,
      "./Heat Resistance.png": 44546,
      "./Horizontal Knockback Enchantment.png": 44554,
      "./Hunger.png": 44561,
      "./Hydrated.png": 44569,
      "./Invisible.png": 44571,
      "./Irradiated.png": 44574,
      "./Jump Boost.png": 44581,
      "./Knockback Resist Enchantment.png": 44588,
      "./Lifesteal.png": 44594,
      "./Lumber Aura Enchantment.png": 44602,
      "./Magma Golem Head.png": 44606,
      "./Max Health.png": 44610,
      "./Mining Aura Enchantment.png": 44615,
      "./Mining Yield Enchantment.png": 44622,
      "./Mining Yield.png": 44631,
      "./Mob Slayer.png": 44638,
      "./Mob Yield.png": 44644,
      "./Momentum Enchantment.png": 44648,
      "./Mystery Fish.png": 44650,
      "./Night Vision.png": 44654,
      "./Obsidian Boating.png": 44662,
      "./Pack Leader.png": 44666,
      "./Pickpocketer.png": 44674,
      "./Pixelated Heart.png": 44678,
      "./Poison Claws.png": 44682,
      "./Poisoned.png": 44686,
      "./Poopy.png": 44688,
      "./Protection Enchantment.png": 44696,
      "./Question Mark.png": 44705,
      "./Quick Charge Enchantment.png": 44714,
      "./Rainbow Wool.png": 44718,
      "./Rested Aura.png": 44721,
      "./Rested Damage.png": 44724,
      "./Rested Farming Yield.png": 44730,
      "./Rested Haste.png": 44738,
      "./Rested Speed.png": 44743,
      "./Riding Speed.png": 44747,
      "./Riding.png": 44749,
      "./Self Yield.png": 44751,
      "./Slowness.png": 44758,
      "./Speed.png": 44760,
      "./Stomp Damage Enchantment.png": 44762,
      "./Thief.png": 44764,
      "./Thorns.png": 44771,
      "./Trader Black.png": 44780,
      "./Trader Blue.png": 44787,
      "./Trader Piggy.png": 44793,
      "./Vertical Knockback Enchantment.png": 44795,
      "./VoidJump.png": 44801,
      "./Wall Climbing.png": 44810,
      "./Weakness.png": 44813,
      "./X-Ray Vision.png": 44818
    };

    function pV(VV) {
      var XV = fV(VV);
      return PV(XV)
    }

    function fV(VV) {
      if (!PV.o(tV, VV)) {
        var XV = new Error("Cannot find module '" + VV + "'");
        throw XV.code = "MODULE_NOT_FOUND", XV
      }
      return tV[VV]
    }
    pV.keys = function() {
      return Object.keys(tV)
    }, pV.resolve = fV, VV.exports = pV, pV.id = 44291
  },
  44828: (VV, XV, PV) => {
    var tV = {
      "./arrow.png": 44834,
      "./bubble.png": 44841,
      "./critical_hit.png": 44845,
      "./drift.png": 44854,
      "./effect_5.png": 44858,
      "./fishingFishSilhouette.png": 44862,
      "./generic_2.png": 44869,
      "./glint.png": 44871,
      "./heart.png": 44874,
      "./scary_face.png": 44877,
      "./snowflake.png": 44884,
      "./soul_0.png": 44886,
      "./square_particle.png": 44889,
      "./z-particle.png": 44894
    };

    function pV(VV) {
      var XV = fV(VV);
      return PV(XV)
    }

    function fV(VV) {
      if (!PV.o(tV, VV)) {
        var XV = new Error("Cannot find module '" + VV + "'");
        throw XV.code = "MODULE_NOT_FOUND", XV
      }
      return tV[VV]
    }
    pV.keys = function() {
      return Object.keys(tV)
    }, pV.resolve = fV, VV.exports = pV, pV.id = 44828
  },
  44289: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      blockTextureUrl: () => kV,
      followBundledTextures: () => SV,
      ingameIconUrl: () => cV,
      itemSpriteUrl: () => ZV,
      notFoundUrl: () => bV,
      particleUrl: () => LV
    });
    var tV = PV(38915),
      pV = PV(2312),
      fV = PV(2625),
      IV = PV(5002);

    function SV() {
      (0, fV.q)((() => {
        (0, pV.d)()
      }))
    }

    function gV(VV, XV) {
      const PV = (0, fV.o)();
      if (null === PV) return null;
      try {
        return PV.getDefaultTexture(VV, XV).url
      } catch {
        return null
      }
    }

    function jV(VV, XV) {
      return `${PV.p}${VV}${encodeURIComponent(XV)}.png`
    }

    function ZV(VV) {
      var XV;
      const PV = "static/items/a6a771d136317f9e/";
      return (0, tV.d)(VV) ? null !== (XV = function(VV) {
        return gV(VV, IV.h.ITEM)
      }(VV)) && void 0 !== XV ? XV : jV(PV, VV) : null
    }

    function cV(VV) {
      try {
        return PV(44291)(`./${VV}.png`)
      } catch {
        return null
      }
    }

    function bV() {
      return PV(44820)
    }

    function kV(VV) {
      var XV;
      const PV = "static/blocks/68d8a2bcff9f3628/";
      return VV.includes("[") ? null : null !== (XV = function(VV) {
        return gV(VV, IV.h.BLOCK)
      }(VV)) && void 0 !== XV ? XV : jV(PV, VV)
    }

    function LV(VV) {
      try {
        return PV(44828)(`./${VV}.png`)
      } catch {
        return null
      }
    }
  },
  44294: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  44301: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  44309: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  44316: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  44323: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  44329: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  44336: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  44339: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  44346: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  44350: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  44359: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  44362: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  44367: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  44374: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  44379: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  44384: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  44390: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  44396: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  44400: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  44407: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  44410: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  44415: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  44420: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  44429: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  44435: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  44438: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  44447: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  44455: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  44464: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  44473: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  44477: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  44485: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  44488: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  44491: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  44496: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  44502: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  44509: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  44513: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  44520: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  44522: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  44531: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  44533: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  44535: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  44540: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  44546: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  44554: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  44561: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  44569: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  44571: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  44574: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  44581: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  44588: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  44594: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  44602: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  44606: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  44610: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  44615: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  44622: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  44631: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  44638: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  44644: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  44648: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  44650: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  44654: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  44662: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  44666: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  44674: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  44678: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  44682: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  44686: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  44688: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  44696: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  44705: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  44714: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  44718: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  44721: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  44724: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  44730: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  44738: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  44743: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  44747: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  44749: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  44751: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  44758: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  44760: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  44762: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  44764: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  44771: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  44780: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  44787: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  44793: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  44795: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  44801: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  44810: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  44813: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  44818: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  44834: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  44841: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  44845: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  44854: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  44858: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  44862: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  44869: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  44871: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  44874: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  44877: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  44884: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  44886: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  44889: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  44894: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  44820: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);