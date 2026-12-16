export const id = 89;
export const ids = [89, 353];
export const modules = {
  46282: (II, JI, iI) => {
    var pI = {
      "./Air Walk.png": 46291,
      "./Antlers Bonus.png": 46294,
      "./Arrow Damage Enchantment.png": 46296,
      "./Arrow Speed Enchantment.png": 46304,
      "./Attack Speed Enchantment.png": 46306,
      "./Blindness.png": 46311,
      "./Boating.png": 46313,
      "./Bounciness.png": 46317,
      "./Brain Rot.png": 46320,
      "./Break Speed Enchantment.png": 46329,
      "./Bunny Hop.png": 46332,
      "./Critical Damage Enchantment.png": 46341,
      "./Cross.png": 46347,
      "./Damage Enchantment.png": 46354,
      "./Damage Reduction.png": 46356,
      "./Damage.png": 46365,
      "./Digging Aura Enchantment.png": 46371,
      "./Dotted Friendship.png": 46377,
      "./Double Jump.png": 46382,
      "./Double Poop.png": 46385,
      "./Draugr Knight Head.png": 46394,
      "./Draugr Warper Head.png": 46402,
      "./Empty Hunger.png": 46407,
      "./FallDamage.png": 46414,
      "./Farming Aura Enchantment.png": 46421,
      "./Farming Yield Enchantment.png": 46423,
      "./Feather Falling.png": 46426,
      "./Feed Aura.png": 46429,
      "./Firecracker Boost Enchantment.png": 46434,
      "./Firecracker Cooldown Enchantment.png": 46439,
      "./Fist.png": 46446,
      "./Friends.png": 46454,
      "./Friendship.png": 46458,
      "./Frozen.png": 46467,
      "./Gliding Speed Enchantment.png": 46472,
      "./Gliding.png": 46474,
      "./Glowing.png": 46479,
      "./Haste.png": 46484,
      "./Healing Pulse.png": 46492,
      "./Health Enchantment.png": 46501,
      "./Health Regen Enchantment.png": 46505,
      "./Health Regen.png": 46508,
      "./Health.png": 46516,
      "./HealthShield.png": 46525,
      "./Heat Resistance.png": 46531,
      "./Horizontal Knockback Enchantment.png": 46535,
      "./Hunger.png": 46537,
      "./Hydrated.png": 46544,
      "./Invisible.png": 46549,
      "./Irradiated.png": 46556,
      "./Jump Boost.png": 46562,
      "./Knockback Resist Enchantment.png": 46567,
      "./Lifesteal.png": 46576,
      "./Lumber Aura Enchantment.png": 46578,
      "./Magma Golem Head.png": 46584,
      "./Max Health.png": 46590,
      "./Mining Aura Enchantment.png": 46596,
      "./Mining Yield Enchantment.png": 46603,
      "./Mining Yield.png": 46611,
      "./Mob Slayer.png": 46617,
      "./Mob Yield.png": 46626,
      "./Momentum Enchantment.png": 46634,
      "./Mystery Fish.png": 46637,
      "./Night Vision.png": 46643,
      "./Obsidian Boating.png": 46646,
      "./Pack Leader.png": 46655,
      "./Pickpocketer.png": 46664,
      "./Pixelated Heart.png": 46670,
      "./Poison Claws.png": 46674,
      "./Poisoned.png": 46678,
      "./Poopy.png": 46685,
      "./Protection Enchantment.png": 46690,
      "./Question Mark.png": 46692,
      "./Quick Charge Enchantment.png": 46700,
      "./Rainbow Wool.png": 46704,
      "./Rested Aura.png": 46710,
      "./Rested Damage.png": 46714,
      "./Rested Farming Yield.png": 46719,
      "./Rested Haste.png": 46723,
      "./Rested Speed.png": 46730,
      "./Riding Speed.png": 46735,
      "./Riding.png": 46743,
      "./Self Yield.png": 46750,
      "./Slowness.png": 46759,
      "./Speed.png": 46765,
      "./Stomp Damage Enchantment.png": 46768,
      "./Thief.png": 46773,
      "./Thorns.png": 46782,
      "./Trader Black.png": 46787,
      "./Trader Blue.png": 46794,
      "./Trader Piggy.png": 46803,
      "./Vertical Knockback Enchantment.png": 46812,
      "./VoidJump.png": 46819,
      "./Wall Climbing.png": 46822,
      "./Weakness.png": 46825,
      "./X-Ray Vision.png": 46832
    };

    function rI(II) {
      var JI = mI(II);
      return iI(JI)
    }

    function mI(II) {
      if (!iI.o(pI, II)) {
        var JI = new Error("Cannot find module '" + II + "'");
        throw JI.code = "MODULE_NOT_FOUND", JI
      }
      return pI[II]
    }
    rI.keys = function() {
      return Object.keys(pI)
    }, rI.resolve = mI, II.exports = rI, rI.id = 46282
  },
  46848: (II, JI, iI) => {
    var pI = {
      "./arrow.png": 46856,
      "./bubble.png": 46862,
      "./critical_hit.png": 46871,
      "./drift.png": 46876,
      "./effect_5.png": 46878,
      "./fishingFishSilhouette.png": 46884,
      "./generic_2.png": 46893,
      "./glint.png": 46896,
      "./heart.png": 46899,
      "./pixel_puff_6.png": 46908,
      "./scary_face.png": 46914,
      "./snowflake.png": 46920,
      "./soul_0.png": 46924,
      "./square_particle.png": 46929,
      "./z-particle.png": 46938
    };

    function rI(II) {
      var JI = mI(II);
      return iI(JI)
    }

    function mI(II) {
      if (!iI.o(pI, II)) {
        var JI = new Error("Cannot find module '" + II + "'");
        throw JI.code = "MODULE_NOT_FOUND", JI
      }
      return pI[II]
    }
    rI.keys = function() {
      return Object.keys(pI)
    }, rI.resolve = mI, II.exports = rI, rI.id = 46848
  },
  44597: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      iconPackKib: () => kI,
      loadIconPack: () => wI,
      packedBlockTexture: () => uI,
      packedItemSprite: () => xI
    });
    let pI = null,
      rI = null,
      mI = null;
    const EI = new Map,
      gI = new Set;

    function wI() {
      const II = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return mI ??= (async () => {
        const JI = await fetch(`${iI.p}${II}`, {
          priority: "low"
        });
        if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
        const mI = await JI.blob(),
          EI = new DataView(await mI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          gI = JSON.parse(await mI.slice(4, 4 + EI).text());
        let wI = 4 + EI;
        const MI = II => {
            const JI = new Map;
            for (const [iI, pI] of II) JI.set(iI, {
              start: wI,
              end: wI + pI
            }), wI += pI;
            return JI
          },
          uI = MI(gI.blocks),
          xI = MI(gI.items);
        if (wI !== mI.size) throw new Error(`its header lists ${wI} bytes of its ${mI.size}`);
        return pI = mI, rI = {
          blocks: uI,
          items: xI
        }, !0
      })().catch((II => (mI = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", II), !1))), mI
    }

    function MI(II, JI, iI) {
      if (null === iI) return null;
      const mI = `${II}/${JI}`;
      if (null === pI || null === rI) return gI.add(mI), iI;
      const wI = EI.get(mI);
      if (void 0 !== wI) return wI;
      const MI = rI[II].get(JI);
      if (void 0 === MI || gI.has(mI)) return iI;
      const uI = URL.createObjectURL(pI.slice(MI.start, MI.end, "image/png"));
      return EI.set(mI, uI), uI
    }

    function uI(II, JI) {
      return MI("blocks", II, JI)
    }

    function xI(II, JI) {
      return MI("items", II, JI)
    }

    function kI() {
      return null === pI ? 0 : Math.round(pI.size / 1024)
    }
  },
  46280: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      blockTextureUrl: () => PI,
      followBundledTextures: () => gI,
      ingameIconUrl: () => kI,
      itemSpriteUrl: () => xI,
      notFoundUrl: () => eI,
      particleUrl: () => DI
    });
    var pI = iI(41769),
      rI = iI(2692),
      mI = iI(3053),
      EI = iI(6195);

    function gI() {
      (0, mI.t)((() => {
        (0, rI.e)()
      }))
    }

    function wI(II, JI) {
      const iI = (0, mI.p)();
      if (null === iI) return null;
      try {
        return iI.getDefaultTexture(II, JI).url
      } catch {
        return null
      }
    }
    var MI = iI(44597);

    function uI(II, JI) {
      return `${iI.p}${II}${encodeURIComponent(JI)}.png`
    }

    function xI(II) {
      var JI;
      const iI = "static/items/3087cc57f016910f/";
      return (0, pI.e)(II) ? null !== (JI = function(II) {
        return wI(II, EI.d.ITEM)
      }(II)) && void 0 !== JI ? JI : (0, MI.packedItemSprite)(II, uI(iI, II)) : null
    }

    function kI(II) {
      try {
        return iI(46282)(`./${II}.png`)
      } catch {
        return null
      }
    }

    function eI() {
      return iI(46840)
    }

    function PI(II) {
      var JI;
      const iI = "static/blocks/ebe42cb89e3e31a2/";
      return II.includes("[") ? null : null !== (JI = function(II) {
        return wI(II, EI.d.BLOCK)
      }(II)) && void 0 !== JI ? JI : (0, MI.packedBlockTexture)(II, uI(iI, II))
    }

    function DI(II) {
      try {
        return iI(46848)(`./${II}.png`)
      } catch {
        return null
      }
    }
  },
  46291: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  46294: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  46296: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  46304: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  46306: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  46311: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  46313: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  46317: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  46320: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  46329: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  46332: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  46341: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  46347: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  46354: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  46356: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  46365: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  46371: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  46377: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  46382: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  46385: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  46394: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  46402: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  46407: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  46414: (II, JI, iI) => {
    II.exports = iI.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  46421: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  46423: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  46426: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  46429: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  46434: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  46439: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  46446: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  46454: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  46458: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  46467: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  46472: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  46474: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  46479: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  46484: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  46492: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  46501: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  46505: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  46508: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  46516: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  46525: (II, JI, iI) => {
    II.exports = iI.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  46531: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  46535: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  46537: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  46544: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46549: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46556: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46562: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46567: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46576: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46578: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46584: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46590: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46596: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46603: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46611: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46617: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46626: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46634: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46637: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46643: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46646: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46655: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46664: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46670: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46674: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46678: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46685: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46690: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46692: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46700: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46704: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46710: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46714: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46719: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46723: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46730: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46735: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46743: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46750: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46759: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46765: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46768: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46773: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46782: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46787: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46794: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46803: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46812: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46819: (II, JI, iI) => {
    II.exports = iI.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46822: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46825: (II, JI, iI) => {
    II.exports = iI.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46832: (II, JI, iI) => {
    II.exports = iI.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46856: (II, JI, iI) => {
    II.exports = iI.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46862: (II, JI, iI) => {
    II.exports = iI.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46871: (II, JI, iI) => {
    II.exports = iI.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46876: (II, JI, iI) => {
    II.exports = iI.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46878: (II, JI, iI) => {
    II.exports = iI.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46884: (II, JI, iI) => {
    II.exports = iI.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46893: (II, JI, iI) => {
    II.exports = iI.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46896: (II, JI, iI) => {
    II.exports = iI.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46899: (II, JI, iI) => {
    II.exports = iI.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46908: (II, JI, iI) => {
    II.exports = iI.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46914: (II, JI, iI) => {
    II.exports = iI.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46920: (II, JI, iI) => {
    II.exports = iI.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46924: (II, JI, iI) => {
    II.exports = iI.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46929: (II, JI, iI) => {
    II.exports = iI.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46938: (II, JI, iI) => {
    II.exports = iI.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46840: (II, JI, iI) => {
    II.exports = iI.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);