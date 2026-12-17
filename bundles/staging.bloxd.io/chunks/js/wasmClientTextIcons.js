export const id = 89;
export const ids = [89, 355];
export const modules = {
  44514: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      iconPackKib: () => AU,
      loadIconPack: () => TU,
      packedBlockTexture: () => qU,
      packedItemSprite: () => uU
    });
    let nU = null,
      FU = null,
      OU = null;
    const pU = new Map,
      KU = new Set;

    function TU() {
      const UU = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return OU ??= (async () => {
        const jU = await fetch(`${eU.p}${UU}`, {
          priority: "low"
        });
        if (!jU.ok) throw new Error(`HTTP ${jU.status}`);
        const OU = await jU.blob(),
          pU = new DataView(await OU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          KU = JSON.parse(await OU.slice(4, 4 + pU).text());
        let TU = 4 + pU;
        const wU = UU => {
            const jU = new Map;
            for (const [eU, nU] of UU) jU.set(eU, {
              start: TU,
              end: TU + nU
            }), TU += nU;
            return jU
          },
          qU = wU(KU.blocks),
          uU = wU(KU.items);
        if (TU !== OU.size) throw new Error(`its header lists ${TU} bytes of its ${OU.size}`);
        return nU = OU, FU = {
          blocks: qU,
          items: uU
        }, !0
      })().catch((UU => (OU = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", UU), !1))), OU
    }

    function wU(UU, jU, eU) {
      if (null === eU) return null;
      const OU = `${UU}/${jU}`;
      if (null === nU || null === FU) return KU.add(OU), eU;
      const TU = pU.get(OU);
      if (void 0 !== TU) return TU;
      const wU = FU[UU].get(jU);
      if (void 0 === wU || KU.has(OU)) return eU;
      const qU = URL.createObjectURL(nU.slice(wU.start, wU.end, "image/png"));
      return pU.set(OU, qU), qU
    }

    function qU(UU, jU) {
      return wU("blocks", UU, jU)
    }

    function uU(UU, jU) {
      return wU("items", UU, jU)
    }

    function AU() {
      return null === nU ? 0 : Math.round(nU.size / 1024)
    }
  },
  46054: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      blockTextureUrl: () => JU,
      followBundledTextures: () => KU,
      ingameIconUrl: () => AU,
      itemSpriteUrl: () => uU,
      notFoundUrl: () => lU,
      particleUrl: () => WU
    });
    var nU = eU(41795),
      FU = eU(2700),
      OU = eU(3094),
      pU = eU(6265);

    function KU() {
      (0, OU.q)((() => {
        (0, FU.e)()
      }))
    }

    function TU(UU, jU) {
      const eU = (0, OU.p)();
      if (null === eU) return null;
      try {
        return eU.getDefaultTexture(UU, jU).url
      } catch {
        return null
      }
    }
    var wU = eU(44514);

    function qU(UU, jU) {
      return `${eU.p}${UU}${encodeURIComponent(jU)}.png`
    }

    function uU(UU) {
      var jU;
      const eU = "static/items/3087cc57f016910f/";
      return (0, nU.e)(UU) ? null !== (jU = function(UU) {
        return TU(UU, pU.d.ITEM)
      }(UU)) && void 0 !== jU ? jU : (0, wU.packedItemSprite)(UU, qU(eU, UU)) : null
    }

    function AU(UU) {
      try {
        return eU(46061)(`./${UU}.png`)
      } catch {
        return null
      }
    }

    function lU() {
      return eU(46582)
    }

    function JU(UU) {
      var jU;
      const eU = "static/blocks/ebe42cb89e3e31a2/";
      return UU.includes("[") ? null : null !== (jU = function(UU) {
        return TU(UU, pU.d.BLOCK)
      }(UU)) && void 0 !== jU ? jU : (0, wU.packedBlockTexture)(UU, qU(eU, UU))
    }

    function WU(UU) {
      try {
        return eU(46584)(`./${UU}.png`)
      } catch {
        return null
      }
    }
  },
  46061: (UU, jU, eU) => {
    var nU = {
      "./Air Walk.png": 46065,
      "./Antlers Bonus.png": 46070,
      "./Arrow Damage Enchantment.png": 46075,
      "./Arrow Speed Enchantment.png": 46077,
      "./Attack Speed Enchantment.png": 46084,
      "./Blindness.png": 46087,
      "./Boating.png": 46089,
      "./Bounciness.png": 46095,
      "./Brain Rot.png": 46104,
      "./Break Speed Enchantment.png": 46113,
      "./Bunny Hop.png": 46119,
      "./Critical Damage Enchantment.png": 46127,
      "./Cross.png": 46130,
      "./Damage Enchantment.png": 46135,
      "./Damage Reduction.png": 46144,
      "./Damage.png": 46148,
      "./Digging Aura Enchantment.png": 46153,
      "./Dotted Friendship.png": 46158,
      "./Double Jump.png": 46164,
      "./Double Poop.png": 46169,
      "./Draugr Knight Head.png": 46171,
      "./Draugr Warper Head.png": 46180,
      "./Empty Hunger.png": 46187,
      "./FallDamage.png": 46194,
      "./Farming Aura Enchantment.png": 46200,
      "./Farming Yield Enchantment.png": 46204,
      "./Feather Falling.png": 46213,
      "./Feed Aura.png": 46218,
      "./Firecracker Boost Enchantment.png": 46222,
      "./Firecracker Cooldown Enchantment.png": 46229,
      "./Fist.png": 46234,
      "./Friends.png": 46240,
      "./Friendship.png": 46244,
      "./Frozen.png": 46253,
      "./Gliding Speed Enchantment.png": 46259,
      "./Gliding.png": 46265,
      "./Glowing.png": 46270,
      "./Haste.png": 46278,
      "./Healing Pulse.png": 46284,
      "./Health Enchantment.png": 46292,
      "./Health Regen Enchantment.png": 46298,
      "./Health Regen.png": 46301,
      "./Health.png": 46309,
      "./HealthShield.png": 46311,
      "./Heat Resistance.png": 46313,
      "./Horizontal Knockback Enchantment.png": 46322,
      "./Hunger.png": 46327,
      "./Hydrated.png": 46330,
      "./Invisible.png": 46336,
      "./Irradiated.png": 46341,
      "./Jump Boost.png": 46349,
      "./Knockback Resist Enchantment.png": 46356,
      "./Lifesteal.png": 46363,
      "./Lumber Aura Enchantment.png": 46365,
      "./Magma Golem Head.png": 46368,
      "./Max Health.png": 46372,
      "./Mining Aura Enchantment.png": 46377,
      "./Mining Yield Enchantment.png": 46381,
      "./Mining Yield.png": 46385,
      "./Mob Slayer.png": 46391,
      "./Mob Yield.png": 46394,
      "./Momentum Enchantment.png": 46400,
      "./Mystery Fish.png": 46409,
      "./Night Vision.png": 46412,
      "./Obsidian Boating.png": 46421,
      "./Pack Leader.png": 46427,
      "./Pickpocketer.png": 46432,
      "./Pixelated Heart.png": 46435,
      "./Poison Claws.png": 46442,
      "./Poisoned.png": 46448,
      "./Poopy.png": 46453,
      "./Protection Enchantment.png": 46456,
      "./Question Mark.png": 46458,
      "./Quick Charge Enchantment.png": 46461,
      "./Rainbow Wool.png": 46463,
      "./Rested Aura.png": 46466,
      "./Rested Damage.png": 46473,
      "./Rested Farming Yield.png": 46481,
      "./Rested Haste.png": 46484,
      "./Rested Speed.png": 46491,
      "./Riding Speed.png": 46494,
      "./Riding.png": 46503,
      "./Self Yield.png": 46507,
      "./Slowness.png": 46509,
      "./Speed.png": 46514,
      "./Stomp Damage Enchantment.png": 46521,
      "./Thief.png": 46527,
      "./Thorns.png": 46536,
      "./Trader Black.png": 46542,
      "./Trader Blue.png": 46549,
      "./Trader Piggy.png": 46552,
      "./Vertical Knockback Enchantment.png": 46557,
      "./VoidJump.png": 46560,
      "./Wall Climbing.png": 46568,
      "./Weakness.png": 46572,
      "./X-Ray Vision.png": 46580
    };

    function FU(UU) {
      var jU = OU(UU);
      return eU(jU)
    }

    function OU(UU) {
      if (!eU.o(nU, UU)) {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }
      return nU[UU]
    }
    FU.keys = function() {
      return Object.keys(nU)
    }, FU.resolve = OU, UU.exports = FU, FU.id = 46061
  },
  46584: (UU, jU, eU) => {
    var nU = {
      "./arrow.png": 46591,
      "./bubble.png": 46595,
      "./critical_hit.png": 46604,
      "./drift.png": 46613,
      "./effect_5.png": 46617,
      "./fishingFishSilhouette.png": 46620,
      "./generic_2.png": 46629,
      "./glint.png": 46635,
      "./heart.png": 46643,
      "./pixel_puff_6.png": 46648,
      "./scary_face.png": 46655,
      "./snowflake.png": 46658,
      "./soul_0.png": 46663,
      "./square_particle.png": 46667,
      "./z-particle.png": 46673
    };

    function FU(UU) {
      var jU = OU(UU);
      return eU(jU)
    }

    function OU(UU) {
      if (!eU.o(nU, UU)) {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }
      return nU[UU]
    }
    FU.keys = function() {
      return Object.keys(nU)
    }, FU.resolve = OU, UU.exports = FU, FU.id = 46584
  },
  46065: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  46070: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  46075: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  46077: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  46084: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  46087: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  46089: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  46095: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  46104: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  46113: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  46119: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  46127: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  46130: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  46135: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  46144: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  46148: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  46153: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  46158: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  46164: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  46169: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  46171: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  46180: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  46187: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  46194: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  46200: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  46204: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  46213: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  46218: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  46222: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  46229: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  46234: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  46240: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  46244: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  46253: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  46259: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  46265: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  46270: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  46278: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  46284: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  46292: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  46298: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  46301: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  46309: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  46311: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  46313: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  46322: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  46327: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  46330: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46336: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46341: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46349: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46356: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46363: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46365: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46368: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46372: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46377: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46381: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46385: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46391: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46394: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46400: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46409: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46412: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46421: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46427: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46432: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46435: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46442: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46448: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46453: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46456: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46458: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46461: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46463: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46466: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46473: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46481: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46484: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46491: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46494: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46503: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46507: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46509: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46514: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46521: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46527: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46536: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46542: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46549: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46552: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46557: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46560: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46568: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46572: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46580: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46591: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46595: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46604: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46613: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46617: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46620: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46629: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46635: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46643: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46648: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46655: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46658: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46663: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46667: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46673: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46582: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);