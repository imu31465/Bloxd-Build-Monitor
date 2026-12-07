export const id = 82;
export const ids = [82];
export const modules = {
  45283: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      blockTextureUrl: () => wx,
      followBundledTextures: () => Fx,
      ingameIconUrl: () => sx,
      itemSpriteUrl: () => kx,
      notFoundUrl: () => ax,
      particleUrl: () => Nx
    });
    var Zx = gx(39427),
      Px = gx(2414),
      Ux = gx(2738),
      bx = gx(5221);

    function Fx() {
      (0, Ux.o)((() => {
        (0, Px.b)()
      }))
    }

    function fx(xx, px) {
      const gx = (0, Ux.n)();
      if (null === gx) return null;
      try {
        return gx.getDefaultTexture(xx, px).url
      } catch {
        return null
      }
    }

    function zx(xx, px) {
      return `${gx.p}${xx}${encodeURIComponent(px)}.png`
    }

    function kx(xx) {
      var px;
      const gx = "static/items/e90f40ea8ae24bc8/";
      return (0, Zx.b)(xx) ? null !== (px = function(xx) {
        return fx(xx, bx.e.ITEM)
      }(xx)) && void 0 !== px ? px : zx(gx, xx) : null
    }

    function sx(xx) {
      try {
        return gx(45286)(`./${xx}.png`)
      } catch {
        return null
      }
    }

    function ax() {
      return gx(45807)
    }

    function wx(xx) {
      var px;
      const gx = "static/blocks/68d8a2bcff9f3628/";
      return xx.includes("[") ? null : null !== (px = function(xx) {
        return fx(xx, bx.e.BLOCK)
      }(xx)) && void 0 !== px ? px : zx(gx, xx)
    }

    function Nx(xx) {
      try {
        return gx(45815)(`./${xx}.png`)
      } catch {
        return null
      }
    }
  },
  45286: (xx, px, gx) => {
    var Zx = {
      "./Air Walk.png": 45295,
      "./Antlers Bonus.png": 45297,
      "./Arrow Damage Enchantment.png": 45302,
      "./Arrow Speed Enchantment.png": 45306,
      "./Attack Speed Enchantment.png": 45310,
      "./Blindness.png": 45316,
      "./Boating.png": 45323,
      "./Bounciness.png": 45327,
      "./Brain Rot.png": 45330,
      "./Break Speed Enchantment.png": 45333,
      "./Bunny Hop.png": 45340,
      "./Critical Damage Enchantment.png": 45345,
      "./Cross.png": 45348,
      "./Damage Enchantment.png": 45356,
      "./Damage Reduction.png": 45362,
      "./Damage.png": 45369,
      "./Digging Aura Enchantment.png": 45378,
      "./Dotted Friendship.png": 45387,
      "./Double Jump.png": 45395,
      "./Double Poop.png": 45400,
      "./Draugr Knight Head.png": 45407,
      "./Draugr Warper Head.png": 45411,
      "./Empty Hunger.png": 45419,
      "./FallDamage.png": 45426,
      "./Farming Aura Enchantment.png": 45434,
      "./Farming Yield Enchantment.png": 45437,
      "./Feather Falling.png": 45446,
      "./Feed Aura.png": 45449,
      "./Firecracker Boost Enchantment.png": 45458,
      "./Firecracker Cooldown Enchantment.png": 45460,
      "./Fist.png": 45462,
      "./Friends.png": 45466,
      "./Friendship.png": 45470,
      "./Frozen.png": 45479,
      "./Gliding Speed Enchantment.png": 45487,
      "./Gliding.png": 45495,
      "./Glowing.png": 45498,
      "./Haste.png": 45500,
      "./Healing Pulse.png": 45507,
      "./Health Enchantment.png": 45513,
      "./Health Regen Enchantment.png": 45521,
      "./Health Regen.png": 45524,
      "./Health.png": 45529,
      "./HealthShield.png": 45538,
      "./Heat Resistance.png": 45545,
      "./Horizontal Knockback Enchantment.png": 45554,
      "./Hunger.png": 45556,
      "./Hydrated.png": 45558,
      "./Invisible.png": 45562,
      "./Irradiated.png": 45568,
      "./Jump Boost.png": 45573,
      "./Knockback Resist Enchantment.png": 45576,
      "./Lifesteal.png": 45581,
      "./Lumber Aura Enchantment.png": 45587,
      "./Magma Golem Head.png": 45590,
      "./Max Health.png": 45599,
      "./Mining Aura Enchantment.png": 45603,
      "./Mining Yield Enchantment.png": 45608,
      "./Mining Yield.png": 45613,
      "./Mob Slayer.png": 45619,
      "./Mob Yield.png": 45624,
      "./Momentum Enchantment.png": 45626,
      "./Mystery Fish.png": 45628,
      "./Night Vision.png": 45637,
      "./Obsidian Boating.png": 45641,
      "./Pack Leader.png": 45649,
      "./Pickpocketer.png": 45655,
      "./Pixelated Heart.png": 45659,
      "./Poison Claws.png": 45662,
      "./Poisoned.png": 45668,
      "./Poopy.png": 45674,
      "./Protection Enchantment.png": 45677,
      "./Question Mark.png": 45686,
      "./Quick Charge Enchantment.png": 45693,
      "./Rainbow Wool.png": 45700,
      "./Rested Aura.png": 45707,
      "./Rested Damage.png": 45709,
      "./Rested Farming Yield.png": 45712,
      "./Rested Haste.png": 45714,
      "./Rested Speed.png": 45721,
      "./Riding Speed.png": 45725,
      "./Riding.png": 45728,
      "./Self Yield.png": 45734,
      "./Slowness.png": 45739,
      "./Speed.png": 45748,
      "./Stomp Damage Enchantment.png": 45754,
      "./Thief.png": 45756,
      "./Thorns.png": 45760,
      "./Trader Black.png": 45765,
      "./Trader Blue.png": 45770,
      "./Trader Piggy.png": 45779,
      "./Vertical Knockback Enchantment.png": 45782,
      "./VoidJump.png": 45787,
      "./Wall Climbing.png": 45790,
      "./Weakness.png": 45798,
      "./X-Ray Vision.png": 45800
    };

    function Px(xx) {
      var px = Ux(xx);
      return gx(px)
    }

    function Ux(xx) {
      if (!gx.o(Zx, xx)) {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }
      return Zx[xx]
    }
    Px.keys = function() {
      return Object.keys(Zx)
    }, Px.resolve = Ux, xx.exports = Px, Px.id = 45286
  },
  45815: (xx, px, gx) => {
    var Zx = {
      "./arrow.png": 45821,
      "./bubble.png": 45824,
      "./critical_hit.png": 45829,
      "./drift.png": 45832,
      "./effect_5.png": 45840,
      "./fishingFishSilhouette.png": 45843,
      "./generic_2.png": 45850,
      "./glint.png": 45853,
      "./heart.png": 45862,
      "./pixel_puff_6.png": 45864,
      "./scary_face.png": 45869,
      "./snowflake.png": 45871,
      "./soul_0.png": 45874,
      "./square_particle.png": 45883,
      "./z-particle.png": 45892
    };

    function Px(xx) {
      var px = Ux(xx);
      return gx(px)
    }

    function Ux(xx) {
      if (!gx.o(Zx, xx)) {
        var px = new Error("Cannot find module '" + xx + "'");
        throw px.code = "MODULE_NOT_FOUND", px
      }
      return Zx[xx]
    }
    Px.keys = function() {
      return Object.keys(Zx)
    }, Px.resolve = Ux, xx.exports = Px, Px.id = 45815
  },
  45295: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45297: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45302: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45306: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45310: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45316: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45323: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45327: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45330: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45333: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45340: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45345: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45348: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45356: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45362: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45369: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45378: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45387: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45395: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45400: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45407: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45411: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45419: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45426: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45434: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45437: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45446: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45449: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45458: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45460: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45462: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45466: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45470: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45479: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45487: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45495: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45498: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45500: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45507: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45513: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45521: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45524: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45529: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45538: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45545: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45554: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45556: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45558: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45562: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45568: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45573: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45576: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45581: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45587: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45590: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45599: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45603: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45608: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45613: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45619: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45624: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45626: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45628: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45637: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45641: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45649: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45655: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45659: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45662: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45668: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45674: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45677: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45686: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45693: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45700: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45707: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45709: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45712: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45714: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45721: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45725: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45728: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45734: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45739: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45748: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45754: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  45756: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  45760: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  45765: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  45770: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  45779: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  45782: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  45787: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  45790: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  45798: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  45800: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  45821: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  45824: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  45829: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  45832: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  45840: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  45843: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  45850: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  45853: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  45862: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  45864: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  45869: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  45871: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  45874: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  45883: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  45892: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  45807: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);