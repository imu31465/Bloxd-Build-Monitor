export const id = 89;
export const ids = [89, 355];
export const modules = {
  45771: (OO, DO, MO) => {
    var TO = {
      "./Air Walk.png": 45773,
      "./Antlers Bonus.png": 45777,
      "./Arrow Damage Enchantment.png": 45779,
      "./Arrow Speed Enchantment.png": 45785,
      "./Attack Speed Enchantment.png": 45792,
      "./Blindness.png": 45797,
      "./Boating.png": 45801,
      "./Bounciness.png": 45809,
      "./Brain Rot.png": 45814,
      "./Break Speed Enchantment.png": 45817,
      "./Bunny Hop.png": 45822,
      "./Critical Damage Enchantment.png": 45827,
      "./Cross.png": 45829,
      "./Damage Enchantment.png": 45831,
      "./Damage Reduction.png": 45835,
      "./Damage.png": 45842,
      "./Digging Aura Enchantment.png": 45851,
      "./Dotted Friendship.png": 45858,
      "./Double Jump.png": 45860,
      "./Double Poop.png": 45869,
      "./Draugr Knight Head.png": 45872,
      "./Draugr Warper Head.png": 45876,
      "./Empty Hunger.png": 45883,
      "./FallDamage.png": 45886,
      "./Farming Aura Enchantment.png": 45889,
      "./Farming Yield Enchantment.png": 45898,
      "./Feather Falling.png": 45900,
      "./Feed Aura.png": 45904,
      "./Firecracker Boost Enchantment.png": 45912,
      "./Firecracker Cooldown Enchantment.png": 45914,
      "./Fist.png": 45921,
      "./Friends.png": 45924,
      "./Friendship.png": 45933,
      "./Frozen.png": 45939,
      "./Gliding Speed Enchantment.png": 45944,
      "./Gliding.png": 45951,
      "./Glowing.png": 45960,
      "./Haste.png": 45969,
      "./Healing Pulse.png": 45974,
      "./Health Enchantment.png": 45979,
      "./Health Regen Enchantment.png": 45983,
      "./Health Regen.png": 45985,
      "./Health.png": 45989,
      "./HealthShield.png": 45993,
      "./Heat Resistance.png": 45998,
      "./Horizontal Knockback Enchantment.png": 46006,
      "./Hunger.png": 46015,
      "./Hydrated.png": 46023,
      "./Invisible.png": 46025,
      "./Irradiated.png": 46028,
      "./Jump Boost.png": 46034,
      "./Knockback Resist Enchantment.png": 46037,
      "./Lifesteal.png": 46041,
      "./Lumber Aura Enchantment.png": 46050,
      "./Magma Golem Head.png": 46056,
      "./Max Health.png": 46059,
      "./Mining Aura Enchantment.png": 46066,
      "./Mining Yield Enchantment.png": 46069,
      "./Mining Yield.png": 46073,
      "./Mob Slayer.png": 46078,
      "./Mob Yield.png": 46080,
      "./Momentum Enchantment.png": 46083,
      "./Mystery Fish.png": 46090,
      "./Night Vision.png": 46097,
      "./Obsidian Boating.png": 46105,
      "./Pack Leader.png": 46114,
      "./Pickpocketer.png": 46122,
      "./Pixelated Heart.png": 46124,
      "./Poison Claws.png": 46129,
      "./Poisoned.png": 46131,
      "./Poopy.png": 46133,
      "./Protection Enchantment.png": 46142,
      "./Question Mark.png": 46145,
      "./Quick Charge Enchantment.png": 46151,
      "./Rainbow Wool.png": 46160,
      "./Rested Aura.png": 46167,
      "./Rested Damage.png": 46173,
      "./Rested Farming Yield.png": 46182,
      "./Rested Haste.png": 46191,
      "./Rested Speed.png": 46197,
      "./Riding Speed.png": 46204,
      "./Riding.png": 46211,
      "./Self Yield.png": 46217,
      "./Slowness.png": 46226,
      "./Speed.png": 46232,
      "./Stomp Damage Enchantment.png": 46240,
      "./Thief.png": 46242,
      "./Thorns.png": 46247,
      "./Trader Black.png": 46253,
      "./Trader Blue.png": 46256,
      "./Trader Piggy.png": 46260,
      "./Vertical Knockback Enchantment.png": 46267,
      "./VoidJump.png": 46275,
      "./Wall Climbing.png": 46281,
      "./Weakness.png": 46283,
      "./X-Ray Vision.png": 46288
    };

    function SO(OO) {
      var DO = HO(OO);
      return MO(DO)
    }

    function HO(OO) {
      if (!MO.o(TO, OO)) {
        var DO = new Error("Cannot find module '" + OO + "'");
        throw DO.code = "MODULE_NOT_FOUND", DO
      }
      return TO[OO]
    }
    SO.keys = function() {
      return Object.keys(TO)
    }, SO.resolve = HO, OO.exports = SO, SO.id = 45771
  },
  46298: (OO, DO, MO) => {
    var TO = {
      "./arrow.png": 46306,
      "./bubble.png": 46310,
      "./critical_hit.png": 46319,
      "./drift.png": 46321,
      "./effect_5.png": 46325,
      "./fishingFishSilhouette.png": 46331,
      "./generic_2.png": 46334,
      "./glint.png": 46341,
      "./heart.png": 46350,
      "./pixel_puff_6.png": 46355,
      "./scary_face.png": 46364,
      "./snowflake.png": 46369,
      "./soul_0.png": 46375,
      "./square_particle.png": 46384,
      "./z-particle.png": 46386
    };

    function SO(OO) {
      var DO = HO(OO);
      return MO(DO)
    }

    function HO(OO) {
      if (!MO.o(TO, OO)) {
        var DO = new Error("Cannot find module '" + OO + "'");
        throw DO.code = "MODULE_NOT_FOUND", DO
      }
      return TO[OO]
    }
    SO.keys = function() {
      return Object.keys(TO)
    }, SO.resolve = HO, OO.exports = SO, SO.id = 46298
  },
  44206: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      iconPackKib: () => gO,
      loadIconPack: () => kO,
      packedBlockTexture: () => QO,
      packedItemSprite: () => LO
    });
    let TO = null,
      SO = null,
      HO = null;
    const IO = new Map,
      uO = new Set;

    function kO() {
      const OO = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return HO ??= (async () => {
        const DO = await fetch(`${MO.p}${OO}`, {
          priority: "low"
        });
        if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
        const HO = await DO.blob(),
          IO = new DataView(await HO.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          uO = JSON.parse(await HO.slice(4, 4 + IO).text());
        let kO = 4 + IO;
        const aO = OO => {
            const DO = new Map;
            for (const [MO, TO] of OO) DO.set(MO, {
              start: kO,
              end: kO + TO
            }), kO += TO;
            return DO
          },
          QO = aO(uO.blocks),
          LO = aO(uO.items);
        if (kO !== HO.size) throw new Error(`its header lists ${kO} bytes of its ${HO.size}`);
        return TO = HO, SO = {
          blocks: QO,
          items: LO
        }, !0
      })().catch((OO => (HO = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", OO), !1))), HO
    }

    function aO(OO, DO, MO) {
      if (null === MO) return null;
      const HO = `${OO}/${DO}`;
      if (null === TO || null === SO) return uO.add(HO), MO;
      const kO = IO.get(HO);
      if (void 0 !== kO) return kO;
      const aO = SO[OO].get(DO);
      if (void 0 === aO || uO.has(HO)) return MO;
      const QO = URL.createObjectURL(TO.slice(aO.start, aO.end, "image/png"));
      return IO.set(HO, QO), QO
    }

    function QO(OO, DO) {
      return aO("blocks", OO, DO)
    }

    function LO(OO, DO) {
      return aO("items", OO, DO)
    }

    function gO() {
      return null === TO ? 0 : Math.round(TO.size / 1024)
    }
  },
  45762: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      blockTextureUrl: () => EO,
      followBundledTextures: () => uO,
      ingameIconUrl: () => gO,
      itemSpriteUrl: () => LO,
      notFoundUrl: () => zO,
      particleUrl: () => PO
    });
    var TO = MO(41360),
      SO = MO(2612),
      HO = MO(2978),
      IO = MO(6082);

    function uO() {
      (0, HO.r)((() => {
        (0, SO.b)()
      }))
    }

    function kO(OO, DO) {
      const MO = (0, HO.q)();
      if (null === MO) return null;
      try {
        return MO.getDefaultTexture(OO, DO).url
      } catch {
        return null
      }
    }
    var aO = MO(44206);

    function QO(OO, DO) {
      return `${MO.p}${OO}${encodeURIComponent(DO)}.png`
    }

    function LO(OO) {
      var DO;
      const MO = "static/items/3087cc57f016910f/";
      return (0, TO.c)(OO) ? null !== (DO = function(OO) {
        return kO(OO, IO.d.ITEM)
      }(OO)) && void 0 !== DO ? DO : (0, aO.packedItemSprite)(OO, QO(MO, OO)) : null
    }

    function gO(OO) {
      try {
        return MO(45771)(`./${OO}.png`)
      } catch {
        return null
      }
    }

    function zO() {
      return MO(46293)
    }

    function EO(OO) {
      var DO;
      const MO = "static/blocks/ebe42cb89e3e31a2/";
      return OO.includes("[") ? null : null !== (DO = function(OO) {
        return kO(OO, IO.d.BLOCK)
      }(OO)) && void 0 !== DO ? DO : (0, aO.packedBlockTexture)(OO, QO(MO, OO))
    }

    function PO(OO) {
      try {
        return MO(46298)(`./${OO}.png`)
      } catch {
        return null
      }
    }
  },
  45773: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Air Walk.550feb574b0c57b1066d.png"
  },
  45777: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Antlers Bonus.d20354fe227ace54a650.png"
  },
  45779: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Arrow Damage Enchantment.60d80fa6d2105c83ecf9.png"
  },
  45785: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Arrow Speed Enchantment.92f45068bd17d5c115fa.png"
  },
  45792: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Attack Speed Enchantment.4516cbbd641b12538dd6.png"
  },
  45797: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Blindness.edd267f2a314651c7a3a.png"
  },
  45801: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Boating.239280fa7d4f9d416cc1.png"
  },
  45809: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
  },
  45814: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
  },
  45817: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
  },
  45822: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
  },
  45827: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
  },
  45829: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Cross.895f1f5171aa98ed7656.png"
  },
  45831: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
  },
  45835: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
  },
  45842: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Damage.5edf768f57c9823c01b7.png"
  },
  45851: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
  },
  45858: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
  },
  45860: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
  },
  45869: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
  },
  45872: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
  },
  45876: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
  },
  45883: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
  },
  45886: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
  },
  45889: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
  },
  45898: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
  },
  45900: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
  },
  45904: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
  },
  45912: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Firecracker Boost Enchantment.1b191a71953b48f5278c.png"
  },
  45914: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Firecracker Cooldown Enchantment.d6783c7e4b6d6e854ae9.png"
  },
  45921: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Fist.3f0a4cf0dd50a037aa44.png"
  },
  45924: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Friends.200ac187e210aa5b0bd1.png"
  },
  45933: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
  },
  45939: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Frozen.83e94281a770969902d6.png"
  },
  45944: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
  },
  45951: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Gliding.4fd01858ea61b5229451.png"
  },
  45960: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
  },
  45969: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Haste.205c848b0798acf1b67b.png"
  },
  45974: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Healing Pulse.04c584a6ec7fd91c9bb1.png"
  },
  45979: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Health Enchantment.ae4eebca87d7ad0d6dfa.png"
  },
  45983: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Health Regen Enchantment.74f637edccd03a30df6a.png"
  },
  45985: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Health Regen.04c584a6ec7fd91c9bb1.png"
  },
  45989: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Health.cfa3a685af898f2c717f.png"
  },
  45993: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/HealthShield.c30608f8335b027ed219.png"
  },
  45998: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Heat Resistance.cb2e5a2b1509726c6a39.png"
  },
  46006: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
  },
  46015: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Hunger.4cafabb66831618423a1.png"
  },
  46023: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
  },
  46025: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
  },
  46028: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
  },
  46034: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
  },
  46037: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
  },
  46041: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
  },
  46050: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
  },
  46056: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
  },
  46059: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
  },
  46066: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
  },
  46069: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
  },
  46073: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
  },
  46078: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
  },
  46080: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
  },
  46083: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
  },
  46090: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
  },
  46097: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Night Vision.87d04612426328963c01.png"
  },
  46105: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
  },
  46114: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
  },
  46122: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
  },
  46124: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
  },
  46129: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
  },
  46131: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
  },
  46133: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
  },
  46142: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
  },
  46145: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
  },
  46151: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
  },
  46160: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
  },
  46167: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
  },
  46173: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
  },
  46182: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Rested Farming Yield.2d375b3c962829564e88.png"
  },
  46191: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Rested Haste.3e768908f57bbf567993.png"
  },
  46197: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Rested Speed.98ae08f7e365812506b0.png"
  },
  46204: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Riding Speed.00fca2421d140ff4146e.png"
  },
  46211: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Riding.4e1c3c296ffec6cda94f.png"
  },
  46217: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Self Yield.edb63094d10ccfd450a2.png"
  },
  46226: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Slowness.0d456812d4290180d6d3.png"
  },
  46232: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Speed.a6a755966a05dfbdd49b.png"
  },
  46240: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
  },
  46242: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
  },
  46247: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
  },
  46253: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
  },
  46256: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
  },
  46260: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
  },
  46267: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Vertical Knockback Enchantment.a2c31475d0871a616460.png"
  },
  46275: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/VoidJump.f8c253294acf34dd1a82.png"
  },
  46281: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Wall Climbing.6729badd0cee7f131293.png"
  },
  46283: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/Weakness.234bdb740d34da3f932f.png"
  },
  46288: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/X-Ray Vision.4b90a144f53e8d21c74a.png"
  },
  46306: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/arrow.ffce0168131507e37783.png"
  },
  46310: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/bubble.a0edea14e8be26e3947a.png"
  },
  46319: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
  },
  46321: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/drift.400e35d1039dd77946d5.png"
  },
  46325: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
  },
  46331: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
  },
  46334: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
  },
  46341: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/glint.2bf5fd952ada4f09d258.png"
  },
  46350: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
  },
  46355: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
  },
  46364: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
  },
  46369: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
  },
  46375: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
  },
  46384: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
  },
  46386: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/z-particle.97556df0d813e0f3b5de.png"
  },
  46293: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/textureNotFound.029fa6a29c3200287f61.png"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);