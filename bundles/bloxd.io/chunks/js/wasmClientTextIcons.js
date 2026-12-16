export const id = 89;
export const ids = [89, 353];
export const modules = {
  44086: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      iconPackKib: () => ew,
      loadIconPack: () => ow,
      packedBlockTexture: () => Kw,
      packedItemSprite: () => tw
    });
    let Fw = null,
      Dw = null,
      uw = null;
    const jw = new Map,
      pw = new Set;

    function ow() {
      const ww = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return uw ??= (async () => {
        const Pw = await fetch(`${Uw.p}${ww}`, {
          priority: "low"
        });
        if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
        const uw = await Pw.blob(),
          jw = new DataView(await uw.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          pw = JSON.parse(await uw.slice(4, 4 + jw).text());
        let ow = 4 + jw;
        const Lw = ww => {
            const Pw = new Map;
            for (const [Uw, Fw] of ww) Pw.set(Uw, {
              start: ow,
              end: ow + Fw
            }), ow += Fw;
            return Pw
          },
          Kw = Lw(pw.blocks),
          tw = Lw(pw.items);
        if (ow !== uw.size) throw new Error(`its header lists ${ow} bytes of its ${uw.size}`);
        return Fw = uw, Dw = {
          blocks: Kw,
          items: tw
        }, !0
      })().catch((ww => (uw = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ww), !1))), uw
    }

    function Lw(ww, Pw, Uw) {
      if (null === Uw) return null;
      const uw = `${ww}/${Pw}`;
      if (null === Fw || null === Dw) return pw.add(uw), Uw;
      const ow = jw.get(uw);
      if (void 0 !== ow) return ow;
      const Lw = Dw[ww].get(Pw);
      if (void 0 === Lw || pw.has(uw)) return Uw;
      const Kw = URL.createObjectURL(Fw.slice(Lw.start, Lw.end, "image/png"));
      return jw.set(uw, Kw), Kw
    }

    function Kw(ww, Pw) {
      return Lw("blocks", ww, Pw)
    }

    function tw(ww, Pw) {
      return Lw("items", ww, Pw)
    }

    function ew() {
      return null === Fw ? 0 : Math.round(Fw.size / 1024)
    }
  },
  45728: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      blockTextureUrl: () => hw,
      followBundledTextures: () => pw,
      ingameIconUrl: () => ew,
      itemSpriteUrl: () => tw,
      notFoundUrl: () => Qw,
      particleUrl: () => Ew
    });
    var Fw = Uw(41283),
      Dw = Uw(2640),
      uw = Uw(3022),
      jw = Uw(6070);

    function pw() {
      (0, uw.t)((() => {
        (0, Dw.c)()
      }))
    }

    function ow(ww, Pw) {
      const Uw = (0, uw.r)();
      if (null === Uw) return null;
      try {
        return Uw.getDefaultTexture(ww, Pw).url
      } catch {
        return null
      }
    }
    var Lw = Uw(44086);

    function Kw(ww, Pw) {
      return `${Uw.p}${ww}${encodeURIComponent(Pw)}.png`
    }

    function tw(ww) {
      var Pw;
      const Uw = "static/items/3087cc57f016910f/";
      return (0, Fw.d)(ww) ? null !== (Pw = function(ww) {
        return ow(ww, jw.i.ITEM)
      }(ww)) && void 0 !== Pw ? Pw : (0, Lw.packedItemSprite)(ww, Kw(Uw, ww)) : null
    }

    function ew(ww) {
      try {
        return Uw(45731)(`./${ww}.png`)
      } catch {
        return null
      }
    }

    function Qw() {
      return Uw(46261)
    }

    function hw(ww) {
      var Pw;
      const Uw = "static/blocks/ebe42cb89e3e31a2/";
      return ww.includes("[") ? null : null !== (Pw = function(ww) {
        return ow(ww, jw.i.BLOCK)
      }(ww)) && void 0 !== Pw ? Pw : (0, Lw.packedBlockTexture)(ww, Kw(Uw, ww))
    }

    function Ew(ww) {
      try {
        return Uw(46268)(`./${ww}.png`)
      } catch {
        return null
      }
    }
  },
  45731: (ww, Pw, Uw) => {
    var Fw = {
      "./Air Walk.png": 45738,
      "./Antlers Bonus.png": 45746,
      "./Arrow Damage Enchantment.png": 45754,
      "./Arrow Speed Enchantment.png": 45758,
      "./Attack Speed Enchantment.png": 45762,
      "./Blindness.png": 45771,
      "./Boating.png": 45777,
      "./Bounciness.png": 45781,
      "./Brain Rot.png": 45783,
      "./Break Speed Enchantment.png": 45788,
      "./Bunny Hop.png": 45795,
      "./Critical Damage Enchantment.png": 45800,
      "./Cross.png": 45807,
      "./Damage Enchantment.png": 45811,
      "./Damage Reduction.png": 45815,
      "./Damage.png": 45820,
      "./Digging Aura Enchantment.png": 45824,
      "./Dotted Friendship.png": 45831,
      "./Double Jump.png": 45838,
      "./Double Poop.png": 45846,
      "./Draugr Knight Head.png": 45852,
      "./Draugr Warper Head.png": 45859,
      "./Empty Hunger.png": 45861,
      "./FallDamage.png": 45863,
      "./Farming Aura Enchantment.png": 45872,
      "./Farming Yield Enchantment.png": 45874,
      "./Feather Falling.png": 45883,
      "./Feed Aura.png": 45891,
      "./Firecracker Boost Enchantment.png": 45893,
      "./Firecracker Cooldown Enchantment.png": 45897,
      "./Fist.png": 45903,
      "./Friends.png": 45907,
      "./Friendship.png": 45909,
      "./Frozen.png": 45915,
      "./Gliding Speed Enchantment.png": 45919,
      "./Gliding.png": 45921,
      "./Glowing.png": 45925,
      "./Haste.png": 45934,
      "./Healing Pulse.png": 45937,
      "./Health Enchantment.png": 45945,
      "./Health Regen Enchantment.png": 45953,
      "./Health Regen.png": 45962,
      "./Health.png": 45967,
      "./HealthShield.png": 45973,
      "./Heat Resistance.png": 45977,
      "./Horizontal Knockback Enchantment.png": 45984,
      "./Hunger.png": 45991,
      "./Hydrated.png": 45998,
      "./Invisible.png": 46005,
      "./Irradiated.png": 46011,
      "./Jump Boost.png": 46017,
      "./Knockback Resist Enchantment.png": 46022,
      "./Lifesteal.png": 46026,
      "./Lumber Aura Enchantment.png": 46032,
      "./Magma Golem Head.png": 46039,
      "./Max Health.png": 46041,
      "./Mining Aura Enchantment.png": 46049,
      "./Mining Yield Enchantment.png": 46055,
      "./Mining Yield.png": 46061,
      "./Mob Slayer.png": 46068,
      "./Mob Yield.png": 46077,
      "./Momentum Enchantment.png": 46084,
      "./Mystery Fish.png": 46090,
      "./Night Vision.png": 46096,
      "./Obsidian Boating.png": 46103,
      "./Pack Leader.png": 46106,
      "./Pickpocketer.png": 46111,
      "./Pixelated Heart.png": 46120,
      "./Poison Claws.png": 46124,
      "./Poisoned.png": 46127,
      "./Poopy.png": 46131,
      "./Protection Enchantment.png": 46135,
      "./Question Mark.png": 46143,
      "./Quick Charge Enchantment.png": 46147,
      "./Rainbow Wool.png": 46150,
      "./Rested Aura.png": 46153,
      "./Rested Damage.png": 46162,
      "./Rested Farming Yield.png": 46166,
      "./Rested Haste.png": 46170,
      "./Rested Speed.png": 46178,
      "./Riding Speed.png": 46187,
      "./Riding.png": 46190,
      "./Self Yield.png": 46192,
      "./Slowness.png": 46194,
      "./Speed.png": 46199,
      "./Stomp Damage Enchantment.png": 46207,
      "./Thief.png": 46216,
      "./Thorns.png": 46219,
      "./Trader Black.png": 46226,
      "./Trader Blue.png": 46232,
      "./Trader Piggy.png": 46236,
      "./Vertical Knockback Enchantment.png": 46243,
      "./VoidJump.png": 46247,
      "./Wall Climbing.png": 46250,
      "./Weakness.png": 46252,
      "./X-Ray Vision.png": 46255
    };

    function Dw(ww) {
      var Pw = uw(ww);
      return Uw(Pw)
    }

    function uw(ww) {
      if (!Uw.o(Fw, ww)) {
        var Pw = new Error("Cannot find module '" + ww + "'");
        throw Pw.code = "MODULE_NOT_FOUND", Pw
      }
      return Fw[ww]
    }
    Dw.keys = function() {
      return Object.keys(Fw)
    }, Dw.resolve = uw, ww.exports = Dw, Dw.id = 45731
  },
  46268: (ww, Pw, Uw) => {
    var Fw = {
      "./arrow.png": 46275,
      "./bubble.png": 46282,
      "./critical_hit.png": 46291,
      "./drift.png": 46298,
      "./effect_5.png": 46307,
      "./fishingFishSilhouette.png": 46313,
      "./generic_2.png": 46319,
      "./glint.png": 46327,
      "./heart.png": 46329,
      "./pixel_puff_6.png": 46334,
      "./scary_face.png": 46340,
      "./snowflake.png": 46348,
      "./soul_0.png": 46352,
      "./square_particle.png": 46357,
      "./z-particle.png": 46364
    };

    function Dw(ww) {
      var Pw = uw(ww);
      return Uw(Pw)
    }

    function uw(ww) {
      if (!Uw.o(Fw, ww)) {
        var Pw = new Error("Cannot find module '" + ww + "'");
        throw Pw.code = "MODULE_NOT_FOUND", Pw
      }
      return Fw[ww]
    }
    Dw.keys = function() {
      return Object.keys(Fw)
    }, Dw.resolve = uw, ww.exports = Dw, Dw.id = 46268
  },
  45738: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45746: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45754: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45758: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45762: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45771: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45777: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45781: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45783: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45788: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45795: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45800: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45807: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45811: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45815: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45820: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45824: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45831: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45838: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45846: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45852: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45859: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45861: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45863: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45872: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45874: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45883: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45891: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45893: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45897: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45903: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45907: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45909: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45915: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45919: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45921: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45925: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45934: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45937: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45945: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45953: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45962: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45967: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45973: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45977: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  45984: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  45991: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  45998: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46005: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46011: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46017: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46022: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46026: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46032: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46039: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46041: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46049: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46055: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46061: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46068: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46077: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46084: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46090: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46096: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46103: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46106: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46111: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46120: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46124: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46127: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46131: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46135: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46143: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46147: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46150: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46153: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46162: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46166: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46170: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46178: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46187: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46190: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46192: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46194: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46199: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46207: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46216: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46219: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46226: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46232: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46236: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46243: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46247: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46250: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46252: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46255: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46275: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46282: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46291: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46298: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46307: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46313: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46319: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46327: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46329: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46334: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46340: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46348: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46352: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46357: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46364: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46261: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);