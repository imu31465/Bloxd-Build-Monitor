export const id = 89;
export const ids = [89, 357];
export const modules = {
  45547: (ee, Pe, Ne) => {
    var Me = {
      "./Air Walk.png": 45550,
      "./Antlers Bonus.png": 45553,
      "./Arrow Damage Enchantment.png": 45555,
      "./Arrow Speed Enchantment.png": 45559,
      "./Attack Speed Enchantment.png": 45565,
      "./Blindness.png": 45572,
      "./Boating.png": 45577,
      "./Bounciness.png": 45580,
      "./Brain Rot.png": 45584,
      "./Break Speed Enchantment.png": 45588,
      "./Bunny Hop.png": 45597,
      "./Critical Damage Enchantment.png": 45599,
      "./Cross.png": 45603,
      "./Damage Enchantment.png": 45607,
      "./Damage Reduction.png": 45613,
      "./Damage.png": 45621,
      "./Digging Aura Enchantment.png": 45624,
      "./Dotted Friendship.png": 45626,
      "./Double Jump.png": 45630,
      "./Double Poop.png": 45634,
      "./Draugr Knight Head.png": 45638,
      "./Draugr Warper Head.png": 45641,
      "./Empty Hunger.png": 45648,
      "./FallDamage.png": 45654,
      "./Farming Aura Enchantment.png": 45660,
      "./Farming Yield Enchantment.png": 45666,
      "./Feather Falling.png": 45671,
      "./Feed Aura.png": 45679,
      "./Firecracker Boost Enchantment.png": 45685,
      "./Firecracker Cooldown Enchantment.png": 45693,
      "./Fist.png": 45701,
      "./Friends.png": 45708,
      "./Friendship.png": 45714,
      "./Frozen.png": 45716,
      "./Gliding Speed Enchantment.png": 45722,
      "./Gliding.png": 45731,
      "./Glowing.png": 45737,
      "./Haste.png": 45741,
      "./Healing Pulse.png": 45743,
      "./Health Enchantment.png": 45745,
      "./Health Regen Enchantment.png": 45750,
      "./Health Regen.png": 45752,
      "./Health.png": 45758,
      "./HealthShield.png": 45762,
      "./Heat Resistance.png": 45765,
      "./Horizontal Knockback Enchantment.png": 45773,
      "./Hunger.png": 45780,
      "./Hydrated.png": 45788,
      "./Invisible.png": 45795,
      "./Irradiated.png": 45802,
      "./Jump Boost.png": 45809,
      "./Knockback Resist Enchantment.png": 45812,
      "./Lifesteal.png": 45819,
      "./Lumber Aura Enchantment.png": 45827,
      "./Magma Golem Head.png": 45835,
      "./Max Health.png": 45843,
      "./Mining Aura Enchantment.png": 45848,
      "./Mining Yield Enchantment.png": 45855,
      "./Mining Yield.png": 45858,
      "./Mob Slayer.png": 45864,
      "./Mob Yield.png": 45870,
      "./Momentum Enchantment.png": 45876,
      "./Mystery Fish.png": 45878,
      "./Night Vision.png": 45884,
      "./Obsidian Boating.png": 45886,
      "./Pack Leader.png": 45893,
      "./Pickpocketer.png": 45898,
      "./Pixelated Heart.png": 45905,
      "./Poison Claws.png": 45912,
      "./Poisoned.png": 45915,
      "./Poopy.png": 45923,
      "./Protection Enchantment.png": 45926,
      "./Question Mark.png": 45934,
      "./Quick Charge Enchantment.png": 45941,
      "./Rainbow Wool.png": 45948,
      "./Rested Aura.png": 45954,
      "./Rested Damage.png": 45956,
      "./Rested Farming Yield.png": 45961,
      "./Rested Haste.png": 45963,
      "./Rested Speed.png": 45969,
      "./Riding Speed.png": 45974,
      "./Riding.png": 45980,
      "./Self Yield.png": 45982,
      "./Slowness.png": 45985,
      "./Speed.png": 45991,
      "./Stomp Damage Enchantment.png": 45998,
      "./Thief.png": 46007,
      "./Thorns.png": 46010,
      "./Trader Black.png": 46018,
      "./Trader Blue.png": 46022,
      "./Trader Piggy.png": 46027,
      "./Vertical Knockback Enchantment.png": 46034,
      "./VoidJump.png": 46036,
      "./Wall Climbing.png": 46044,
      "./Weakness.png": 46053,
      "./X-Ray Vision.png": 46059
    };

    function qe(ee) {
      var Pe = ye(ee);
      return Ne(Pe)
    }

    function ye(ee) {
      if (!Ne.o(Me, ee)) {
        var Pe = new Error("Cannot find module '" + ee + "'");
        throw Pe.code = "MODULE_NOT_FOUND", Pe
      }
      return Me[ee]
    }
    qe.keys = function() {
      return Object.keys(Me)
    }, qe.resolve = ye, ee.exports = qe, qe.id = 45547
  },
  46071: (ee, Pe, Ne) => {
    var Me = {
      "./arrow.png": 46073,
      "./bubble.png": 46075,
      "./critical_hit.png": 46082,
      "./drift.png": 46087,
      "./effect_5.png": 46094,
      "./fishingFishSilhouette.png": 46101,
      "./generic_2.png": 46104,
      "./glint.png": 46111,
      "./heart.png": 46118,
      "./pixel_puff_6.png": 46126,
      "./scary_face.png": 46134,
      "./snowflake.png": 46137,
      "./soul_0.png": 46141,
      "./square_particle.png": 46143,
      "./z-particle.png": 46150
    };

    function qe(ee) {
      var Pe = ye(ee);
      return Ne(Pe)
    }

    function ye(ee) {
      if (!Ne.o(Me, ee)) {
        var Pe = new Error("Cannot find module '" + ee + "'");
        throw Pe.code = "MODULE_NOT_FOUND", Pe
      }
      return Me[ee]
    }
    qe.keys = function() {
      return Object.keys(Me)
    }, qe.resolve = ye, ee.exports = qe, qe.id = 46071
  },
  44098: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      iconPackKib: () => Re,
      loadIconPack: () => le,
      packedBlockTexture: () => Qe,
      packedItemSprite: () => xe
    });
    let Me = null,
      qe = null,
      ye = null;
    const Ye = new Map,
      te = new Set;

    function le() {
      const ee = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return ye ??= (async () => {
        const Pe = await fetch(`${Ne.p}${ee}`, {
          priority: "low"
        });
        if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
        const ye = await Pe.blob(),
          Ye = new DataView(await ye.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          te = JSON.parse(await ye.slice(4, 4 + Ye).text());
        let le = 4 + Ye;
        const se = ee => {
            const Pe = new Map;
            for (const [Ne, Me] of ee) Pe.set(Ne, {
              start: le,
              end: le + Me
            }), le += Me;
            return Pe
          },
          Qe = se(te.blocks),
          xe = se(te.items);
        if (le !== ye.size) throw new Error(`its header lists ${le} bytes of its ${ye.size}`);
        return Me = ye, qe = {
          blocks: Qe,
          items: xe
        }, !0
      })().catch((ee => (ye = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ee), !1))), ye
    }

    function se(ee, Pe, Ne) {
      if (null === Ne) return null;
      const ye = `${ee}/${Pe}`;
      if (null === Me || null === qe) return te.add(ye), Ne;
      const le = Ye.get(ye);
      if (void 0 !== le) return le;
      const se = qe[ee].get(Pe);
      if (void 0 === se || te.has(ye)) return Ne;
      const Qe = URL.createObjectURL(Me.slice(se.start, se.end, "image/png"));
      return Ye.set(ye, Qe), Qe
    }

    function Qe(ee, Pe) {
      return se("blocks", ee, Pe)
    }

    function xe(ee, Pe) {
      return se("items", ee, Pe)
    }

    function Re() {
      return null === Me ? 0 : Math.round(Me.size / 1024)
    }
  },
  45541: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      blockTextureUrl: () => me,
      followBundledTextures: () => te,
      ingameIconUrl: () => Re,
      itemSpriteUrl: () => xe,
      notFoundUrl: () => Le,
      particleUrl: () => he
    });
    var Me = Ne(41301),
      qe = Ne(2653),
      ye = Ne(3053),
      Ye = Ne(6209);

    function te() {
      (0, ye.o)((() => {
        (0, qe.b)()
      }))
    }

    function le(ee, Pe) {
      const Ne = (0, ye.l)();
      if (null === Ne) return null;
      try {
        return Ne.getDefaultTexture(ee, Pe).url
      } catch {
        return null
      }
    }
    var se = Ne(44098);

    function Qe(ee, Pe) {
      return `${Ne.p}${ee}${encodeURIComponent(Pe)}.png`
    }

    function xe(ee) {
      var Pe;
      const Ne = "static/items/3087cc57f016910f/";
      return (0, Me.c)(ee) ? null !== (Pe = function(ee) {
        return le(ee, Ye.h.ITEM)
      }(ee)) && void 0 !== Pe ? Pe : (0, se.packedItemSprite)(ee, Qe(Ne, ee)) : null
    }

    function Re(ee) {
      try {
        return Ne(45547)(`./${ee}.png`)
      } catch {
        return null
      }
    }

    function Le() {
      return Ne(46065)
    }

    function me(ee) {
      var Pe;
      const Ne = "static/blocks/ebe42cb89e3e31a2/";
      return ee.includes("[") ? null : null !== (Pe = function(ee) {
        return le(ee, Ye.h.BLOCK)
      }(ee)) && void 0 !== Pe ? Pe : (0, se.packedBlockTexture)(ee, Qe(Ne, ee))
    }

    function he(ee) {
      try {
        return Ne(46071)(`./${ee}.png`)
      } catch {
        return null
      }
    }
  },
  45550: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45553: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45555: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45559: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45565: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45572: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45577: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45580: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45584: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45588: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45597: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45599: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45603: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45607: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45613: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45621: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45624: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45626: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45630: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45634: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45638: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45641: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45648: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45654: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45660: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45666: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45671: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45679: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45685: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45693: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45701: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45708: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45714: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45716: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45722: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45731: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45737: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45741: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45743: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45745: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45750: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45752: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45758: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45762: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45765: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45773: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45780: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45788: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  45795: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  45802: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  45809: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  45812: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  45819: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  45827: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  45835: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  45843: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  45848: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  45855: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  45858: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  45864: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  45870: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  45876: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  45878: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  45884: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  45886: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  45893: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  45898: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  45905: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  45912: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  45915: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  45923: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  45926: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  45934: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  45941: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  45948: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  45954: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  45956: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  45961: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  45963: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  45969: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  45974: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  45980: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  45982: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  45985: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  45991: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  45998: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46007: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46010: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46018: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46022: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46027: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46034: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46036: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46044: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46053: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46059: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46073: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46075: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46082: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46087: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46094: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46101: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46104: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46111: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46118: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46126: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46134: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46137: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46141: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46143: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46150: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46065: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);