export const id = 87;
export const ids = [87, 347];
export const modules = {
  45811: (DD, JD, FD) => {
    var kD = {
      "./Air Walk.png": 45817,
      "./Antlers Bonus.png": 45820,
      "./Arrow Damage Enchantment.png": 45828,
      "./Arrow Speed Enchantment.png": 45831,
      "./Attack Speed Enchantment.png": 45838,
      "./Blindness.png": 45847,
      "./Boating.png": 45849,
      "./Bounciness.png": 45853,
      "./Brain Rot.png": 45859,
      "./Break Speed Enchantment.png": 45867,
      "./Bunny Hop.png": 45871,
      "./Critical Damage Enchantment.png": 45878,
      "./Cross.png": 45885,
      "./Damage Enchantment.png": 45891,
      "./Damage Reduction.png": 45897,
      "./Damage.png": 45901,
      "./Digging Aura Enchantment.png": 45907,
      "./Dotted Friendship.png": 45910,
      "./Double Jump.png": 45913,
      "./Double Poop.png": 45921,
      "./Draugr Knight Head.png": 45930,
      "./Draugr Warper Head.png": 45935,
      "./Empty Hunger.png": 45943,
      "./FallDamage.png": 45946,
      "./Farming Aura Enchantment.png": 45952,
      "./Farming Yield Enchantment.png": 45956,
      "./Feather Falling.png": 45963,
      "./Feed Aura.png": 45965,
      "./Firecracker Boost Enchantment.png": 45970,
      "./Firecracker Cooldown Enchantment.png": 45978,
      "./Fist.png": 45983,
      "./Friends.png": 45989,
      "./Friendship.png": 45991,
      "./Frozen.png": 45993,
      "./Gliding Speed Enchantment.png": 45997,
      "./Gliding.png": 46003,
      "./Glowing.png": 46007,
      "./Haste.png": 46013,
      "./Healing Pulse.png": 46021,
      "./Health Enchantment.png": 46030,
      "./Health Regen Enchantment.png": 46038,
      "./Health Regen.png": 46043,
      "./Health.png": 46049,
      "./HealthShield.png": 46058,
      "./Heat Resistance.png": 46062,
      "./Horizontal Knockback Enchantment.png": 46068,
      "./Hunger.png": 46072,
      "./Hydrated.png": 46079,
      "./Invisible.png": 46085,
      "./Irradiated.png": 46093,
      "./Jump Boost.png": 46101,
      "./Knockback Resist Enchantment.png": 46103,
      "./Lifesteal.png": 46110,
      "./Lumber Aura Enchantment.png": 46113,
      "./Magma Golem Head.png": 46119,
      "./Max Health.png": 46124,
      "./Mining Aura Enchantment.png": 46130,
      "./Mining Yield Enchantment.png": 46136,
      "./Mining Yield.png": 46145,
      "./Mob Slayer.png": 46153,
      "./Mob Yield.png": 46158,
      "./Momentum Enchantment.png": 46160,
      "./Mystery Fish.png": 46166,
      "./Night Vision.png": 46174,
      "./Obsidian Boating.png": 46176,
      "./Pack Leader.png": 46178,
      "./Pickpocketer.png": 46187,
      "./Pixelated Heart.png": 46196,
      "./Poison Claws.png": 46200,
      "./Poisoned.png": 46202,
      "./Poopy.png": 46207,
      "./Protection Enchantment.png": 46213,
      "./Question Mark.png": 46220,
      "./Quick Charge Enchantment.png": 46226,
      "./Rainbow Wool.png": 46232,
      "./Rested Aura.png": 46237,
      "./Rested Damage.png": 46242,
      "./Rested Farming Yield.png": 46245,
      "./Rested Haste.png": 46254,
      "./Rested Speed.png": 46259,
      "./Riding Speed.png": 46268,
      "./Riding.png": 46275,
      "./Self Yield.png": 46279,
      "./Slowness.png": 46287,
      "./Speed.png": 46292,
      "./Stomp Damage Enchantment.png": 46300,
      "./Thief.png": 46306,
      "./Thorns.png": 46309,
      "./Trader Black.png": 46317,
      "./Trader Blue.png": 46325,
      "./Trader Piggy.png": 46333,
      "./Vertical Knockback Enchantment.png": 46336,
      "./VoidJump.png": 46340,
      "./Wall Climbing.png": 46342,
      "./Weakness.png": 46346,
      "./X-Ray Vision.png": 46350
    };

    function sD(DD) {
      var JD = UD(DD);
      return FD(JD)
    }

    function UD(DD) {
      if (!FD.o(kD, DD)) {
        var JD = new Error("Cannot find module '" + DD + "'");
        throw JD.code = "MODULE_NOT_FOUND", JD
      }
      return kD[DD]
    }
    sD.keys = function() {
      return Object.keys(kD)
    }, sD.resolve = UD, DD.exports = sD, sD.id = 45811
  },
  46357: (DD, JD, FD) => {
    var kD = {
      "./arrow.png": 46366,
      "./bubble.png": 46371,
      "./critical_hit.png": 46378,
      "./drift.png": 46387,
      "./effect_5.png": 46396,
      "./fishingFishSilhouette.png": 46405,
      "./generic_2.png": 46410,
      "./glint.png": 46419,
      "./heart.png": 46421,
      "./pixel_puff_6.png": 46426,
      "./scary_face.png": 46430,
      "./snowflake.png": 46435,
      "./soul_0.png": 46443,
      "./square_particle.png": 46452,
      "./z-particle.png": 46461
    };

    function sD(DD) {
      var JD = UD(DD);
      return FD(JD)
    }

    function UD(DD) {
      if (!FD.o(kD, DD)) {
        var JD = new Error("Cannot find module '" + DD + "'");
        throw JD.code = "MODULE_NOT_FOUND", JD
      }
      return kD[DD]
    }
    sD.keys = function() {
      return Object.keys(kD)
    }, sD.resolve = UD, DD.exports = sD, sD.id = 46357
  },
  44217: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      iconPackKib: () => tD,
      loadIconPack: () => uD,
      packedBlockTexture: () => zD,
      packedItemSprite: () => jD
    });
    let kD = null,
      sD = null,
      UD = null;
    const xD = new Map,
      dD = new Set;

    function uD() {
      const DD = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return UD ??= (async () => {
        const JD = await fetch(`${FD.p}${DD}`, {
          priority: "low"
        });
        if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
        const UD = await JD.blob(),
          xD = new DataView(await UD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          dD = JSON.parse(await UD.slice(4, 4 + xD).text());
        let uD = 4 + xD;
        const pD = DD => {
            const JD = new Map;
            for (const [FD, kD] of DD) JD.set(FD, {
              start: uD,
              end: uD + kD
            }), uD += kD;
            return JD
          },
          zD = pD(dD.blocks),
          jD = pD(dD.items);
        if (uD !== UD.size) throw new Error(`its header lists ${uD} bytes of its ${UD.size}`);
        return kD = UD, sD = {
          blocks: zD,
          items: jD
        }, !0
      })().catch((DD => (UD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), UD
    }

    function pD(DD, JD, FD) {
      if (null === FD) return null;
      const UD = `${DD}/${JD}`;
      if (null === kD || null === sD) return dD.add(UD), FD;
      const uD = xD.get(UD);
      if (void 0 !== uD) return uD;
      const pD = sD[DD].get(JD);
      if (void 0 === pD || dD.has(UD)) return FD;
      const zD = URL.createObjectURL(kD.slice(pD.start, pD.end, "image/png"));
      return xD.set(UD, zD), zD
    }

    function zD(DD, JD) {
      return pD("blocks", DD, JD)
    }

    function jD(DD, JD) {
      return pD("items", DD, JD)
    }

    function tD() {
      return null === kD ? 0 : Math.round(kD.size / 1024)
    }
  },
  45808: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      blockTextureUrl: () => yD,
      followBundledTextures: () => dD,
      ingameIconUrl: () => tD,
      itemSpriteUrl: () => jD,
      notFoundUrl: () => eD,
      particleUrl: () => hD
    });
    var kD = FD(41378),
      sD = FD(2724),
      UD = FD(3034),
      xD = FD(5926);

    function dD() {
      (0, UD.u)((() => {
        (0, sD.d)()
      }))
    }

    function uD(DD, JD) {
      const FD = (0, UD.q)();
      if (null === FD) return null;
      try {
        return FD.getDefaultTexture(DD, JD).url
      } catch {
        return null
      }
    }
    var pD = FD(44217);

    function zD(DD, JD) {
      return `${FD.p}${DD}${encodeURIComponent(JD)}.png`
    }

    function jD(DD) {
      var JD;
      const FD = "static/items/3087cc57f016910f/";
      return (0, kD.d)(DD) ? null !== (JD = function(DD) {
        return uD(DD, xD.f.ITEM)
      }(DD)) && void 0 !== JD ? JD : (0, pD.packedItemSprite)(DD, zD(FD, DD)) : null
    }

    function tD(DD) {
      try {
        return FD(45811)(`./${DD}.png`)
      } catch {
        return null
      }
    }

    function eD() {
      return FD(46353)
    }

    function yD(DD) {
      var JD;
      const FD = "static/blocks/ebe42cb89e3e31a2/";
      return DD.includes("[") ? null : null !== (JD = function(DD) {
        return uD(DD, xD.f.BLOCK)
      }(DD)) && void 0 !== JD ? JD : (0, pD.packedBlockTexture)(DD, zD(FD, DD))
    }

    function hD(DD) {
      try {
        return FD(46357)(`./${DD}.png`)
      } catch {
        return null
      }
    }
  },
  45817: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45820: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45828: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45831: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45838: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45847: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45849: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45853: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45859: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45867: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45871: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45878: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45885: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45891: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45897: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45901: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45907: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45910: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45913: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45921: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45930: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45935: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45943: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45946: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45952: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45956: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45963: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45965: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45970: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45978: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45983: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45989: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45991: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45993: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45997: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  46003: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  46007: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  46013: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  46021: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  46030: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  46038: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  46043: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  46049: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  46058: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  46062: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  46068: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  46072: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  46079: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46085: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46093: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46101: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46103: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46110: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46113: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46119: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46124: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46130: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46136: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46145: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46153: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46158: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46160: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46166: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46174: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46176: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46178: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46187: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46196: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46200: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46202: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46207: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46213: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46220: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46226: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46232: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46237: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46242: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46245: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46254: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46259: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46268: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46275: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46279: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46287: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46292: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46300: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46306: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46309: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46317: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46325: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46333: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46336: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46340: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46342: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46346: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46350: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46366: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46371: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46378: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46387: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46396: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46405: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46410: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46419: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46421: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46426: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46430: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46435: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46443: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46452: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46461: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46353: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);