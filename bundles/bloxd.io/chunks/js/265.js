export const id = 265;
export const ids = [265];
export const modules = {
  40483: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Os
    });
    var Ts = fs(192),
      ws = fs(39665);
    const Ds = 1.2,
      Ks = {
        poseRig: "golem",
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 2.2,
          height: 2.8
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        mK: .5,
        hTs: !1
      },
      ls = {
        physicsBodyDimensions: {
          width: .5,
          height: 2.5
        },
        hitBoxDimensions: {
          width: 1.8,
          height: 2.6
        },
        eyeHeight: 2.3,
        rideHeight: 2.3,
        mK: .5,
        hTs: !1
      },
      Fs = {
        physicsBodyDimensions: {
          width: Ts.i.wy,
          height: Ts.i.Dy
        },
        hitBoxDimensions: {
          width: Ts.i.wy + .4,
          height: Ts.i.Dy + .6
        },
        eyeHeight: Ts.i.Dy * Ts.i.playerEyeToHeightRatio,
        rideHeight: Ts.i.Dy - .3,
        mK: .5,
        hTs: !1
      },
      vs = {
        physicsBodyDimensions: {
          width: .5,
          height: .95
        },
        hitBoxDimensions: {
          width: 1.6,
          height: 1.1
        },
        eyeHeight: .9,
        rideHeight: .5,
        mK: .5,
        hTs: !1
      },
      Us = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.8
        },
        hitBoxDimensions: {
          width: 1.7,
          height: 1.9
        },
        eyeHeight: 1.3,
        rideHeight: 1.3,
        mK: .5,
        hTs: !1
      },
      Hs = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.1
        },
        eyeHeight: 1.9,
        rideHeight: 1,
        mK: .5,
        hTs: !1
      },
      as = {
        physicsBodyDimensions: {
          width: .5,
          height: 1.9
        },
        hitBoxDimensions: {
          width: 1.5,
          height: 2.4
        },
        eyeHeight: 2,
        rideHeight: 1.8,
        mK: .5,
        hTs: !1
      },
      Bs = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Ts.i.wy,
            height: Ts.i.Dy
          },
          hitBoxDimensions: {
            width: Ts.i.wy + .4,
            height: Ts.i.Dy + .6
          },
          eyeHeight: Ts.i.Dy * Ts.i.playerEyeToHeightRatio,
          rideHeight: Ts.i.Dy - .1,
          mK: ws.d.mK,
          hTs: !0
        },
        Pig: {
          poseNameRise: {
            sitting: 1.4
          },
          physicsBodyDimensions: {
            width: .5,
            height: .8
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.2
          },
          eyeHeight: .8,
          rideHeight: .5,
          mK: .5,
          hTs: !1
        },
        Cow: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: 1.2,
          rideHeight: 1,
          mK: .5,
          hTs: !1
        },
        Sheep: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.1
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.3
          },
          eyeHeight: 1.2,
          rideHeight: .8,
          mK: .5,
          hTs: !1
        },
        Horse: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: .9,
          mK: .5,
          hTs: !1
        },
        Camel: {
          modelScale: Ds,
          physicsBodyDimensions: {
            width: .6,
            height: 2.52
          },
          hitBoxDimensions: {
            width: 1.92,
            height: 2.76
          },
          eyeHeight: 2.52,
          rideHeight: 1.7999999999999998,
          mK: .5,
          hTs: !1
        },
        Slime: {
          physicsBodyDimensions: {
            width: .6,
            height: .8
          },
          hitBoxDimensions: {
            width: 1,
            height: .9
          },
          eyeHeight: .5,
          rideHeight: .5,
          mK: .5,
          hTs: !1
        },
        "Cave Golem": Ks,
        "Draugr Zombie": {
          ...Fs,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Fs,
        "Frost Golem": Ks,
        "Frost Zombie": {
          ...Fs,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Fs,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Ts.i.wy,
            height: Ts.i.Dy
          },
          hitBoxDimensions: {
            width: Ts.i.wy + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          mK: .5,
          hTs: !1
        },
        Wolf: vs,
        Bear: Us,
        Deer: {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.8,
          rideHeight: .8,
          mK: .5,
          hTs: !1
        },
        Stag: Hs,
        "Gold Watermelon Stag": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.9
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 2.1
          },
          eyeHeight: 1.9,
          rideHeight: 1,
          mK: .5,
          hTs: !1
        },
        Gorilla: as,
        Wildcat: {
          physicsBodyDimensions: {
            width: .5,
            height: .7
          },
          hitBoxDimensions: {
            width: 1.5,
            height: .7
          },
          eyeHeight: .55,
          rideHeight: .4,
          mK: .5,
          hTs: !1
        },
        "Draugr Huntress": Fs,
        "Magma Golem": Ks,
        "Spirit Golem": Ks,
        "Spirit Wolf": vs,
        "Spirit Bear": Us,
        "Spirit Stag": Hs,
        "Spirit Gorilla": as,
        "Draugr Warper": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: .6,
            height: 3
          },
          eyeHeight: 2.4,
          rideHeight: 2.8,
          mK: .5,
          hTs: !1
        },
        "Frost Wraith": {
          poseRig: "wraith",
          physicsBodyDimensions: {
            width: .5,
            height: 2.7
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.8
          },
          eyeHeight: 2.3,
          rideHeight: 2.6,
          mK: .5,
          hTs: !1
        },
        "Draugr Reaver": {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.7
          },
          eyeHeight: 2.2,
          rideHeight: 2.5,
          mK: .5,
          hTs: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Ts.i.wy,
            height: Ts.i.Dy
          },
          hitBoxDimensions: {
            width: Ts.i.wy + .4,
            height: Ts.i.Dy + .6
          },
          eyeHeight: Ts.i.Dy * Ts.i.playerEyeToHeightRatio,
          rideHeight: Ts.i.Dy - .1,
          mK: .5,
          hTs: !1
        },
        67: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 3,
            height: 2.5
          },
          eyeHeight: 1.9,
          rideHeight: 2.5,
          mK: .5,
          hTs: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Ts.i.wy,
            height: Ts.i.Dy
          },
          hitBoxDimensions: {
            width: Ts.i.wy + .4,
            height: Ts.i.Dy + .6
          },
          eyeHeight: Ts.i.Dy * Ts.i.playerEyeToHeightRatio,
          rideHeight: Ts.i.Dy - .1,
          mK: .5,
          hTs: !1
        },
        "Capitano Explovissimo": {
          physicsBodyDimensions: {
            width: .5,
            height: 1.8
          },
          hitBoxDimensions: {
            width: .5,
            height: 2.5
          },
          eyeHeight: 1.5,
          rideHeight: 2,
          mK: .5,
          hTs: !1
        },
        "Desert Fennec": {
          physicsBodyDimensions: {
            width: .4,
            height: .8
          },
          hitBoxDimensions: {
            width: .8,
            height: .8
          },
          eyeHeight: .65,
          rideHeight: .6,
          mK: .5,
          hTs: !1
        },
        "Armour Collector": {
          physicsBodyDimensions: {
            width: 1,
            height: 3.5
          },
          hitBoxDimensions: {
            width: 2,
            height: 3.7
          },
          eyeHeight: 3.1,
          rideHeight: 3.6,
          mK: .5,
          hTs: !1
        },
        "Furnace Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.5
          },
          eyeHeight: 2,
          rideHeight: 2.45,
          mK: .5,
          hTs: !1
        },
        "Lil Knight": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.4
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 2.55
          },
          eyeHeight: 2,
          rideHeight: 2.5,
          mK: .5,
          hTs: !1
        },
        "Glass Gremlin": {
          physicsBodyDimensions: {
            width: .6,
            height: 2.5
          },
          hitBoxDimensions: {
            width: 1,
            height: 2.6
          },
          eyeHeight: 2.2,
          rideHeight: 2.55,
          mK: .5,
          hTs: !1
        },
        "Glass Bro": {
          physicsBodyDimensions: {
            width: .8,
            height: 2.1
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.2
          },
          eyeHeight: 1.8,
          rideHeight: 2.1,
          mK: .5,
          hTs: !1
        },
        "Lord Vulcan": {
          physicsBodyDimensions: {
            width: 1.2,
            height: 5.4
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 5.4
          },
          eyeHeight: 4.1,
          rideHeight: 5.4,
          mK: .5,
          hTs: !1
        },
        Zombie: {
          ...Fs,
          defaultPose: "zombie"
        },
        Skeleton: Fs,
        Mummy: {
          ...Fs,
          defaultPose: "zombie"
        },
        Scorpion: {
          physicsBodyDimensions: {
            width: 1,
            height: .9
          },
          hitBoxDimensions: {
            width: 1.6,
            height: 1.4
          },
          eyeHeight: .6,
          rideHeight: .9,
          mK: .5,
          hTs: !1
        },
        Vulcanite: {
          physicsBodyDimensions: {
            width: .8,
            height: 2
          },
          hitBoxDimensions: {
            width: 1.3,
            height: 2.1
          },
          eyeHeight: 1.6,
          rideHeight: 2.1,
          mK: .5,
          hTs: !1
        },
        "Evil Tome": {
          physicsBodyDimensions: {
            width: .6,
            height: .9
          },
          hitBoxDimensions: {
            width: .9,
            height: .95
          },
          eyeHeight: .6,
          rideHeight: .95,
          mK: .5,
          hTs: !1
        },
        "Magma Toad": {
          physicsBodyDimensions: {
            width: 1,
            height: 1
          },
          hitBoxDimensions: {
            width: 1.5,
            height: 1.15
          },
          eyeHeight: 1,
          rideHeight: 1.1,
          mK: .5,
          hTs: !1
        },
        Stalker: {
          physicsBodyDimensions: {
            width: .5,
            height: 2.6
          },
          hitBoxDimensions: {
            width: .6,
            height: 2.9
          },
          eyeHeight: 2.4,
          rideHeight: 2.5,
          mK: .5,
          hTs: !1
        },
        Crone: {
          turnRate: 1.2,
          physicsBodyDimensions: {
            width: .6,
            height: 2.9
          },
          hitBoxDimensions: {
            width: .7,
            height: 3.2
          },
          eyeHeight: 2.7,
          rideHeight: 2.8,
          mK: .5,
          hTs: !1
        },
        "Iron Guardian": ls,
        "Gold Guardian": ls,
        "Diamond Guardian": ls,
        "Moonstone Guardian": ls,
        "Iron Goofy Golem": ls,
        "Gold Goofy Golem": ls,
        "Diamond Goofy Golem": ls,
        "Moonstone Goofy Golem": ls,
        "Tiki Terror": {
          poseRig: "tiki",
          physicsBodyDimensions: {
            width: 1,
            height: 4.3
          },
          hitBoxDimensions: {
            width: 2.4,
            height: 4.5
          },
          eyeHeight: 3.9,
          rideHeight: 4.3,
          mK: .5,
          hTs: !1
        }
      };

    function Os(ss) {
      return Bs[ss]
    }
  },
  39026: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    const Ts = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  39668: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(363),
      ws = fs.n(Ts),
      Ds = fs(2110);
    let Ks;
    var ls, Fs, vs, Us, Hs, as, Bs, Os, As;
    const Ms = [1, "b", 0, "h", 52, 9, 7, 5, 225, 4, 8, 255, "length", 169, 41, "a", "e", "undefined", void 0, 43, 245, 2, 97, 63, 6, "fromCodePoint", 12, "push", 109, 3, 162, "i", 241, 91, 199, 207, 8191, 88, 13, 14, "d", 143, 172, 57, 89, "f", 158, 114, 127, 128, 126, null, 132, 133, 134, 118, 119, 120, 121, 129, 130, 131, 140, 141, 122, 123, 124, 125, 142, 144, 145, 110, 173, "AO", 150, "c", 185, 117, "g", 250, 60, "on"];

    function ys(...ss) {
      return ss[Ms[12]] = Ms[0], typeof ls[ss[Ms[2]]] === Ms[17] ? ls[ss[Ms[2]]] = function(...ss) {
        for (ds(ss[Ms[12]] = Ms[0], ss[Ms[0]] = 'FuKcGd1q4[>B?Q7J`xY;l032}|^/VhC=+wI(p%6NbP:<Ee!AkZW9"~RT$vrO#Hnij*f5ay_SsztD,)mgX.L8]o@U&M{', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[-Ms[4]] = ss[Ms[1]].length, ss[Ms[9]] = [], ss[Ms[7]] = Ms[2], ss[-Ms[8]] = Ms[2], ss[Ms[6]] = -Ms[0]), ss[Ms[3]] = Ms[2]; ss[Ms[3]] < ss[-Ms[4]]; ss[Ms[3]]++)
          if (ss[Ms[5]] = ss[Ms[0]].indexOf(ss[Ms[1]][ss[Ms[3]]]), ss[Ms[5]] !== -Ms[0])
            if (ss[Ms[6]] < Ms[2]) ss[Ms[6]] = ss[Ms[5]];
            else {
              ds(ss[Ms[6]] += ss[Ms[5]] * Ms[33], ss[Ms[7]] |= ss[Ms[6]] << ss[-Ms[8]], ss[-Ms[8]] += (ss[Ms[6]] & Ms[36]) > Ms[37] ? Ms[38] : Ms[39]);
              do {
                ds(ss[Ms[9]].push(ss[Ms[7]] & Ms[11]), ss[Ms[7]] >>= Ms[10], ss[-Ms[8]] -= Ms[10])
              } while (ss[-Ms[8]] > Ms[6]);
              ss[Ms[6]] = -Ms[0]
            } return ss[Ms[6]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[7]] | ss[Ms[6]] << ss[-Ms[8]]) & Ms[11]), es(ss[Ms[9]])
      }(Fs[ss[Ms[2]]]) : ls[ss[Ms[2]]]
    }

    function es(...ss) {
      return ss[Ms[12]] = Ms[0], typeof Us !== Ms[17] && Us ? (new Us).decode(new Hs(ss[Ms[2]])) : typeof as !== Ms[17] && as ? as.from(ss[Ms[2]]).toString("utf-8") : As(ss[Ms[2]])
    }

    function ns() {}
    ds(ls = {}, Fs = ["pv9hv~,IJiuDZk;P~1u1Fpa}^Ol1v}>=", '{~}R@w}!iYS(6%%|X|/hngrCe7+g5LN=OR)"8vDhRQJxS7=xNSa^=(2y1', "Qb%T1yeQ8#sz1HS|re41", 'g*$R}m_Ca[0riLKY"lnG5tsr7fg$`JVPVhgGANPuB7hTes@VoF', "qRW9_IiQrx", "rb2z!r<(W[t)2SQNGJxRJ8i(d;~", "nRaWz.0uu?7C(^e/", '8e5~@"$b4>Cg|sXI!9b[J,<;aQa+N_QNVS3=26O2p;j4zkvh`1c', "4?eqgTNyG", 'MeP/..xu^O]t@KOP~*JCNH5vslK15_sYD=/hBnl"q', "3*{~7,!CSQU;56@`Ga2Ve9!bc[84D_[;Xe`R~%F", 'E1>/)T[Q"[KwukCCxvW~`WW!QY%T]AX/rkm"SI2uuY#f>d', '2lcsByMxslj!R%<|+tT")keQljQaHsl/', "hb^+`.OhY[Az`sv2m_p>kad;!Yg_%Z@bvk@=H)]I;[^Qu", ">?umgW6Xm$O0@.Kp>i_ZrIG@PxMj=6Yl._zRGg6j4>$zB/|P/u", "Rb`wiIc~H~s_PG", "@I5+=A%(/Oju(L`li1V>K@aXXY~Y*sb^yna~r~7jY#;Lu", "wk|CbA>pxJ;rcW*2)9![R)F", "baahrr:Y{x+*}Sb^V<5~wOvuc", "GvQq&61}vl", "p9t9[gq;eftYi7QlvSg,:RL@j#rfVAa}phn,QyMv1", '2vBh"Nn!d', "6*@GFtF", "FGi[zTF", '(2hq=Aw()B~y_6v(91R"7TKjc;zuH#Hx>Sd"f#iA@;])5JS;e^Tz%H1@;;w,u', "4v,)$sfarnHfok]3Ev5WEX[uG;%yZ#jCb9/>>,>4kfez@7^pscK", 'nIv1HIY"W#qrV/O2O%a~).ZiF??avG', "%aL~Hkb!:*+", "^+Et*.{?yrAqR|sYc2^sf!lX1jDhu", "E?zR8v{}g~+cEAKp!l@q#_hqJ#a|my^Vc(V)JpPAq", '1G:+Y"+K0r3Qg7E;t*2"NiGp[*dLr.16V*&[1.s1"[/Q`c', "SnM1!%34mYJTA6!^/*nzj!@?DOs4e`s|#[VhCzLX&lmGXA@bIcchqWmId", 't=%T3"2.^l7DlAE6klFmCH`"Rr;D58%|0iJRRI?_FfX_8c', "p#H>(XRCHn&.p/zNx1Gt/OJq@Q3,DJ:6dS5Wtke;xvJa4p;/p9[ss,F", "M$|CT~YK:OEXL7p6~9c)CzHPUlnf6ZF:>!F9>ppK", "ch(hi)ZAiJO0970V2S^h}", "?+nqkL*v|l", "m1UV5I/Pe~9,L6=%d+6VJt^K", 'P^Y/e)44)nrZ2L{pFh:DMz<A#O.YCZwpe%U">W?Yr7}', '9v%,G#,"fJ5$RQBl[t1={eLrVnHqiLv(z9c', "UzJw`tB|gJYQfyfC]|otypF", 'xY#tTr]!0;Z"RZOxoI5h|meQuYRVIH"/SBf9s,0q9ROfQpd|]*)^mtCK', "mOUGY.ICSrQ*`Jf2RF", 'oV]^;8SQx?nzvHhxi7J[o,cylR#q"c', ";?|RUw5vr*4ru#S|6Reqlb?K", "U*W9s.d|!4UYIZS|xSd=cgrCi~eq8_<;{$c>", 'd2i"ykO2/lyij8/2:2yth', "5cCT0WooDBmY6|P|z2_VxvqP>TUtAcIxP95>", 'i*4wUoJ;R;hy(7y%XlPCVX]b)7:cN6"/%SS1h', "+c7,4,,Ic[@v7Ht|_a0T=Avu@Q", "8V/hupb?9[~|[#%|l[(stkF", "ubat^vThHY1ldpz;[vGd", "1votg.a}<B?C%sThRk!G1IvP$rk", 'bvX9{"7joQJDJ8[=|SxsN(9(4l57yknx)F', "(kHTUWVC[TJa[p?", 'oImqpH]"iYPq976=WI1q"$pCc#~yDc', 'A*]S/R[.NQgJ`c`/diT"n],I1>a+bSD|#**+).hqUQtGZ#Hp$k:DUv8qiJ', '9RX10"DgNQPqO7C2qa4//', "/[$zDkJu", 'wRws9!TQmO8h,/4^qRDt{OE"`vusyyGY~[u1|O?@aRxgUK', 'K<">sIEbE*+y{|@Vu(5+<$|P#n>/{ynxzaKdW)m?9?A7B7@/', "q+HqmksCKRH)dss=4([R)em1=fk", "TSeGj#uy<O?DJSk^*a8)A_PA4rg!NKQ", "TSetpANAlv(,]p}(>vn[", '6<!"{874ql7%GJg^UeXZ|";QhYcHyGp=b?wC4IG_<*5z?AFY5eAG^"lKc', "<2=zu~HA5?@?*G&IM~O)7.:};vm_Fk0bZ*JRpmK:<n._3KJ", ".I]W$9_}!Bx/rQu2k=!Ttt&?XvCyUOo/%[O~wmLI7O?D,}_=Q#4[", "p?a~ow=P|7wyL.t|R1GtpH^Ce7CQ+A3P8cy>{wF", 'B2;+O~yQ4>Ks/K^P+v3ZI"%.@j+n~`g/c+ySUSaYd', "dio=%D9h+JY}}cb|QZ`/R$0qk?DY:|[", '@9_,UA.P)4IsI%6}H*]=h"IY1', "zc=V6A7@.vs_wQjp$Sa~##cUPx^><7h:1ZE=wAI?t7RXF", "O[|C[#%;4x^>pc|IS[W/NR5u", '+9"~Yym?2jZOpA"V*xytQT>p/*FLId@(h*yVMA3X#$2rn|v(Fi`m2m&n3rE', "Pb>+,6;~kY/y2cHp8N%><Zw;<nbq$/z6;#(hK~rK", "7boq1#2(kJ>13.b;!<c", "L=;h`.ghK#^n1du}[G:DznFpDx8hFSs^|2>+V", "A%&z1gzqI#EX~kXIb*b/6aR!fihgS/m;SF", "LkW4aI%v9;Y}[k{hLV{+L,^4Ox=s:K9b@k|92Srar7<yspeNvF", "h*mViIe(3jxs0pKYQvK", 'Pk/h_~PAwRP"lJVxj9c', "BZch|S#!k[~GdsCx%#qRE9viQ0zZ~`VpV!eG)p@bY;==u", "=1eTa#`}eO&#1H>|,F", '?!>/g8~h5#..#JJb?<KsM")u/lgp|p*}FYE)/', 'GaJ[#ks?Nl!qaO]/v2l)@esYRj[s4J4|5VbCV"giCf4Q7HHx', "t:CGLwLX|xeV:|jx_%:D!HwyBO3I}OCC9^K", "1RY9Os+CljdQn.RVo9yThSF", "<=/hyt~h.?f7,S:6Xey^FIkr^l{t%%wp?!TZak5Psl&|~k?", "#S`/dy]@(v_(}c7;rO;>ngP;GQ{)[%}IyR8WO_F", 'gO7"jk_}]QGI(K', "icW/:_F", "S:w9Xt.q.?qrg6k/eaS[9%F", 'gBD)f~_1"[Bsjkwx$nX[', "j2XZnggu*Y$_0#4;+bPR.vECFY%", "w<X[RiShzls5Gk|ViOA1K]HA[Tp0}S<|f1sz5tMu", "jxmGZ9WYEnt$MpQ", "]lxCR$:!vn;yj}4=]:;+IRqqw[u`dk[", "VR|9wa0h0RWn$8(=`i)qlS%.G", 'wc~q0y_}*Ri"*k=xZR">my2;!4f4vG,Nnnhq[##K', 'H%T"4pw;Jf/*9_G=YS0""Ne;Wi4/D^UIl9J["$OP`?a4](`Ie2Z1', "u+<+zv6pKv9$X((YSB4Cy~i2UQ", "9cM9NRX1[*Ut,G", "#I)WgW%q+0WXL|lVva/+Tg}}{BV/]Aq|/hK", 'V<K9LpPq{llg9O}:i7bRr!&"fv*)qL/:zaoG>#OP0;$', '.7b1IX"CXi|y/Sw}3hlh?ncP*Y$_qSn:2*A"k$w.Dx?/:%+2RI2VR]8Pd', 'TlC"=o9(LR<', "XzCVDvvP+0dafQ}Vr7NZx,RK][LY5r4^cf{~3,NiX#)J`8}Ie%M1dI=hF[", "^<$ZUmv(Pr5XNLf%X|U,9iwhX[Uu+SLb]|_q$gXI8[.|*s|PP?c", "#S}z>v4YLvt)/c6%&nkZS.UuSlu`;L0/z9=GM,C}V*[ru", "f96=).lK", "P,6>=_UV", '"IJk', "$K6k#@z", '",am', "[{agEWP", '"|#I4[/o', "F|befX/o", "||]I", '"|:}+)Mo', "2|&[/[co", "sl:}@$Co", "tr<}c", '"|:}/[co', "sl#IF_<o", 'Mk!htX"o', "_s!tt$Mo", 'WDytO}"o', "7DX[};co", "el}v3:{o", '"|:}/[l.7x', "kqCteWnx><", "0/@b;;Vu7x", "9kbe0_co", "tRX[E}Td", "*AAtp", ".|#I", "]|:vx", "kr9t.", "eUZD#Cqo", "yEVgp", "9kDtLJ4o", "tgDh.XP", "9kDtp$Fo", "sl!t@[rd", "el`t^_Uo", ".RX[E}P", "Vjo${&cJ", "lTmQ", "987u", "?XO1", "fB7u", "98g1o", "HGw1", "D4IQ", "&E`h", "f|<}$;ko", "djYIq*io", "F/W[;;/o", "`g6h", "mkVg", "7rDtm:{o", "yv6h", "Fr6t)[Z_><", "(>Q}yXT+bx", "Uk_gKvrK=", "}IOedRfm", "<6RNcMhm", "n:Rf", "AypNJ{rV", "F+xN#q^m", "u[vf#9}V", "xlvNt2Om", "C)&bqj/", "K58b`2wm", "ZlRNBg^m", "_:vfT{/", "Acq:<=MV", "2v*}t", "JDX[};co", "Fr6t`},o"]), ds(vs = function(...ss) {
      ds(ss[Ms[12]] = Ms[2], ss[Ms[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[Ms[1]] = Ms[18], ss[Ms[13]] = []);
      try {
        ds(ss[Ms[1]] = Object, ss[Ms[13]][Ms[27]]("".__proto__.constructor.name))
      } catch (Fs) {}
      ss: for (ss[-Ms[14]] = Ms[2]; ss[-Ms[14]] < ss[Ms[15]][Ms[12]]; ss[-Ms[14]]++) try {
        for (ss[Ms[1]] = ss[Ms[15]][ss[-Ms[14]]](), ss[Ms[16]] = Ms[2]; ss[Ms[16]] < ss[Ms[13]][Ms[12]]; ss[Ms[16]]++)
          if (typeof ss[Ms[1]][ss[Ms[13]][ss[Ms[16]]]] === Ms[17]) continue ss;
        return ss[Ms[1]]
      } catch (Fs) {}
      return ss[Ms[1]] || this
    }() || {}, Us = vs.TextDecoder, Hs = vs.Uint8Array, as = vs.SU, Bs = vs.String || String, Os = vs.Array || Array, As = function(...ss) {
      return ds(ss[Ms[12]] = Ms[2], ss[Ms[15]] = new Os(Ms[49]), ss[Ms[0]] = Bs[Ms[25]] || Bs.fromCharCode, ss[Ms[19]] = []),
        function(...Qs) {
          for (ds(Qs[Ms[12]] = Ms[0], Qs[Ms[22]] = Ms[18], Qs[Ms[21]] = Ms[18], Qs[-Ms[20]] = Qs[Ms[2]][Ms[12]], ss[Ms[19]][Ms[12]] = Ms[2]), Qs[Ms[9]] = Ms[2]; Qs[Ms[9]] < Qs[-Ms[20]];) ds(Qs[Ms[21]] = Qs[Ms[2]][Qs[Ms[9]]++], Qs[Ms[21]] <= Ms[48] ? Qs[Ms[22]] = Qs[Ms[21]] : Qs[Ms[21]] <= 223 ? Qs[Ms[22]] = (31 & Qs[Ms[21]]) << Ms[24] | Qs[Ms[2]][Qs[Ms[9]]++] & Ms[23] : Qs[Ms[21]] <= 239 ? Qs[Ms[22]] = (15 & Qs[Ms[21]]) << Ms[26] | (Qs[Ms[2]][Qs[Ms[9]]++] & Ms[23]) << Ms[24] | Qs[Ms[2]][Qs[Ms[9]]++] & Ms[23] : Bs[Ms[25]] ? Qs[Ms[22]] = (Qs[Ms[21]] & Ms[6]) << 18 | (Qs[Ms[2]][Qs[Ms[9]]++] & Ms[23]) << Ms[26] | (Qs[Ms[2]][Qs[Ms[9]]++] & Ms[23]) << Ms[24] | Qs[Ms[2]][Qs[Ms[9]]++] & Ms[23] : (Qs[Ms[22]] = Ms[23], Qs[Ms[9]] += Ms[29]), ss[Ms[19]][Ms[27]](ss[Ms[15]][Qs[Ms[22]]] || (ss[Ms[15]][Qs[Ms[22]]] = ss[Ms[0]](Qs[Ms[22]]))));
          return ss[Ms[19]].join("")
        }
    }());
    const Ns = ws()[ys(Ms[28])](),
      cs = ws()[ys(Ms[28])](),
      Gs = ws()[ys(Ms[28])](),
      Cs = ws()[ys(Ms[28])](),
      ks = ws()[ys(Ms[28])](),
      hs = ws()[ys(Ms[28])](),
      Zs = ws()[ys(Ms[28])](),
      Ls = (...ss) => {
        function Qs(...ss) {
          return ss[Ms[12]] = Ms[0], typeof ls[ss[Ms[2]]] === Ms[17] ? ls[ss[Ms[2]]] = function(...ss) {
            for (ds(ss[Ms[12]] = Ms[0], ss[Ms[15]] = 'zsVoqLWMkKmAniB0xDNe/a`~1(T")f#E>lUc^P98%CF,Zt.=GH?62:j}7+hS[;db$YyX_&{@RwIr<*p!vgOJQ|u45]3', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[30]] = ss[Ms[1]].length, ss[Ms[40]] = [], ss[Ms[34]] = Ms[2], ss[Ms[35]] = Ms[2], ss[-Ms[32]] = -Ms[0]), ss[Ms[10]] = Ms[2]; ss[Ms[10]] < ss[Ms[30]]; ss[Ms[10]]++)
              if (ss[Ms[31]] = ss[Ms[15]].indexOf(ss[Ms[1]][ss[Ms[10]]]), ss[Ms[31]] !== -Ms[0])
                if (ss[-Ms[32]] < Ms[2]) ss[-Ms[32]] = ss[Ms[31]];
                else {
                  ds(ss[-Ms[32]] += ss[Ms[31]] * Ms[33], ss[Ms[34]] |= ss[-Ms[32]] << ss[Ms[35]], ss[Ms[35]] += (ss[-Ms[32]] & Ms[36]) > Ms[37] ? Ms[38] : Ms[39]);
                  do {
                    ds(ss[Ms[40]].push(ss[Ms[34]] & Ms[11]), ss[Ms[34]] >>= Ms[10], ss[Ms[35]] -= Ms[10])
                  } while (ss[Ms[35]] > Ms[6]);
                  ss[-Ms[32]] = -Ms[0]
                } return ss[-Ms[32]] > -Ms[0] && ss[Ms[40]].push((ss[Ms[34]] | ss[-Ms[32]] << ss[Ms[35]]) & Ms[11]), es(ss[Ms[40]])
          }(Fs[ss[Ms[2]]]) : ls[ss[Ms[2]]]
        }
        ss[Ms[12]] = Ms[29];
        const fs = hs;
        return ws()[Qs(Ms[71]) + Qs(111)](fs, ss[Ms[21]]), ws()[Qs(112)](ss[Ms[2]], fs, ws()[Qs(113)](fs, ss[Ms[0]]))
      };

    function ds() {
      ds = function() {}
    }
    Ks = (...ss) => {
      function Qs(...ss) {
        return ss[Ms[12]] = Ms[0], typeof ls[ss[Ms[2]]] === Ms[17] ? ls[ss[Ms[2]]] = function(...ss) {
          for (ds(ss[Ms[12]] = Ms[0], ss[Ms[42]] = 'PdoAj]b=hgIB/K2|4n"x<#Hf,pkyc+.&t0{9F7M8l^>r3sqmiSCDQYUe5Rz`E%ONV~G!:JWXaLvT[}$w_;*6?)u1(@Z', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[41]] = ss[Ms[1]].length, ss[Ms[46]] = [], ss[Ms[7]] = Ms[2], ss[Ms[45]] = Ms[2], ss[Ms[44]] = -Ms[0]), ss[Ms[10]] = Ms[2]; ss[Ms[10]] < ss[Ms[41]]; ss[Ms[10]]++)
            if (ss[Ms[43]] = ss[Ms[42]].indexOf(ss[Ms[1]][ss[Ms[10]]]), ss[Ms[43]] !== -Ms[0])
              if (ss[Ms[44]] < Ms[2]) ss[Ms[44]] = ss[Ms[43]];
              else {
                ds(ss[Ms[44]] += ss[Ms[43]] * Ms[33], ss[Ms[7]] |= ss[Ms[44]] << ss[Ms[45]], ss[Ms[45]] += (ss[Ms[44]] & Ms[36]) > Ms[37] ? Ms[38] : Ms[39]);
                do {
                  ds(ss[Ms[46]].push(ss[Ms[7]] & Ms[11]), ss[Ms[7]] >>= Ms[10], ss[Ms[45]] -= Ms[10])
                } while (ss[Ms[45]] > Ms[6]);
                ss[Ms[44]] = -Ms[0]
              } return ss[Ms[44]] > -Ms[0] && ss[Ms[46]].push((ss[Ms[7]] | ss[Ms[44]] << ss[Ms[45]]) & Ms[11]), es(ss[Ms[46]])
        }(Fs[ss[Ms[2]]]) : ls[ss[Ms[2]]]
      }
      ss[Ms[12]] = Ms[10];
      const fs = ss[Ms[2]][Qs(Ms[47])][Qs(115) + Qs(116) + Qs(Ms[77])](ss[Ms[0]]);
      ss[Ms[15]] = ss[Ms[2]][Qs(Ms[47])][Qs(Ms[55]) + Qs(Ms[56]) + Qs(Ms[57]) + Qs(Ms[58])](fs);
      const Ts = ss[Ms[15]] === Ms[51] ? ss[Ms[2]][Qs(Ms[47])][Qs(Ms[64]) + Qs(Ms[65]) + Qs(Ms[66]) + Qs(Ms[67])](ss[Ms[0]], Qs(Ms[50]) + Qs(Ms[48]) + Qs(Ms[49]) + Ms[16]) : ss[Ms[15]][Qs(Ms[50]) + Qs(Ms[48]) + Qs(Ms[49]) + Ms[16]],
        Ks = ss[Ms[15]] === Ms[51] ? ss[Ms[2]][Qs(Ms[47])][Qs(Ms[59]) + Qs(Ms[60]) + Qs(Ms[61])](ss[Ms[0]], Qs(Ms[52]) + Qs(Ms[53]) + Qs(Ms[54])) : ss[Ms[15]][Qs(Ms[52]) + Qs(Ms[53]) + Qs(Ms[54])];
      ds(ws()[Qs(135)](Ns, Ms[2], Ms[2], ss[Ms[7]]), ws().PA(Ns, Ns, ws()[Qs(136)], ss[Ms[29]].heading), ws()[Qs(137)](Zs, ss[Ms[9]].vM), Zs[Ms[0]] = Ms[2]);
      const vs = ss[Ms[21]][Qs(138) + Qs(139)]();
      if (ds(ss[Ms[15]] = ss[Ms[2]][Qs(Ms[47])][Qs(Ms[55]) + Qs(Ms[56]) + Qs(Ms[57]) + Qs(Ms[58])](fs), ss[Ms[5]] = ss[Ms[15]] === Ms[51] ? ss[Ms[2]][Qs(Ms[47])][Qs(Ms[59]) + Qs(Ms[60]) + Qs(Ms[61])](ss[Ms[0]], Qs(Ms[62]) + Qs(Ms[63])) : ss[Ms[15]][Qs(Ms[62]) + Qs(Ms[63])]), !vs && ws()[Ms[73]](Zs) && (ss[Ms[15]] === Ms[51] ? ss[Ms[2]][Qs(Ms[47])][Qs(Ms[64]) + Qs(Ms[65]) + Qs(Ms[66]) + Qs(Ms[67])](ss[Ms[0]], Qs(Ms[68]) + Qs(Ms[41]) + Qs(Ms[69]) + Qs(Ms[70])) : ss[Ms[15]][Qs(Ms[68]) + Qs(Ms[41]) + Qs(Ms[69]) + Qs(Ms[70])])) {
        function Os(...ss) {
          for (ds(ss[Ms[12]] = Ms[0], ss[Ms[72]] = 'RHJhGgpPQu1e4N`8d!#3"OW9^~B?oDkl}i&bLAC]6xnXF2cfvZME:wK*);.mT5rz7j|[a+<{S>VIY$s%/ty(q=0,@_U', ss[Ms[1]] = "" + (ss[Ms[2]] || ""), ss[Ms[71]] = ss[Ms[1]].length, ss[Ms[9]] = [], ss[Ms[7]] = Ms[2], ss[Ms[45]] = Ms[2], ss[Ms[6]] = -Ms[0]), ss[Ms[10]] = Ms[2]; ss[Ms[10]] < ss[Ms[71]]; ss[Ms[10]]++)
            if (ss[Ms[5]] = ss[Ms[72]].indexOf(ss[Ms[1]][ss[Ms[10]]]), ss[Ms[5]] !== -Ms[0])
              if (ss[Ms[6]] < Ms[2]) ss[Ms[6]] = ss[Ms[5]];
              else {
                ds(ss[Ms[6]] += ss[Ms[5]] * Ms[33], ss[Ms[7]] |= ss[Ms[6]] << ss[Ms[45]], ss[Ms[45]] += (ss[Ms[6]] & Ms[36]) > Ms[37] ? Ms[38] : Ms[39]);
                do {
                  ds(ss[Ms[9]].push(ss[Ms[7]] & Ms[11]), ss[Ms[7]] >>= Ms[10], ss[Ms[45]] -= Ms[10])
                } while (ss[Ms[45]] > Ms[6]);
                ss[Ms[6]] = -Ms[0]
              } return ss[Ms[6]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[7]] | ss[Ms[6]] << ss[Ms[45]]) & Ms[11]), es(ss[Ms[9]])
        }

        function As(...ss) {
          return ss[Ms[12]] = Ms[0], typeof ls[ss[Ms[2]]] === Ms[17] ? ls[ss[Ms[2]]] = Os(Fs[ss[Ms[2]]]) : ls[ss[Ms[2]]]
        }

        function ys(...ss) {
          var Qs;
          ds(ss[Ms[12]] = Ms[2], Qs = function(...ss) {
            ds(ss[Ms[12]] = Ms[0], this.gH = ss[Ms[2]], this.length = Ms[2], this.map = {}, this.head = Ms[51], this.tail = Ms[51])
          }, Qs.prototype.get = function(...ss) {
            var Qs;
            return ds(ss[Ms[12]] = Ms[0], Qs = this.map[ss[Ms[2]]]), Qs ? (this.remove(Qs), this.insert(Qs.key, Qs.val), Qs.val) : -Ms[0]
          }, Qs.prototype.put = function(...ss) {
            ds(ss[Ms[12]] = Ms[21], this.map[ss[Ms[2]]] ? (this.remove(this.map[ss[Ms[2]]]), this.insert(ss[Ms[2]], ss[Ms[0]])) : this.length === this.gH ? (this.remove(this.head), this.insert(ss[Ms[2]], ss[Ms[0]])) : (this.insert(ss[Ms[2]], ss[Ms[0]]), this.length++))
          }, Qs.prototype.remove = function(...ss) {
            ds(ss[Ms[12]] = Ms[0], ss[Ms[0]] = ss[Ms[2]].prev, ss[Ms[1]] = ss[Ms[2]].next), ss[Ms[1]] && (ss[Ms[1]].prev = ss[Ms[0]]), ss[Ms[0]] && (ss[Ms[0]].next = ss[Ms[1]]), this.head === ss[Ms[2]] && (this.head = ss[Ms[1]]), this.tail === ss[Ms[2]] && (this.tail = ss[Ms[0]]), delete this.map[ss[Ms[2]].key]
          }, Qs.prototype.insert = function(...ss) {
            ds(ss[Ms[12]] = Ms[21], ss[Ms[21]] = new List(ss[Ms[2]], ss[Ms[0]]), this.tail ? (this.tail.next = ss[Ms[21]], ss[Ms[21]].prev = this.tail, this.tail = ss[Ms[21]]) : (this.tail = ss[Ms[21]], this.head = ss[Ms[21]]), this.map[ss[Ms[2]]] = ss[Ms[21]])
          }, console.log(Qs))
        }
        As(146) + "F" in ns && ys(), ds(Ls(cs, Ns, Zs), Ls(Gs, Zs, Ns), ws()[As(147)](Cs, Zs, Gs));
        const hs = ws()[As(148)](Zs),
          ts = ws()[As(149)](Ns, Zs) / ss[Ms[7]] / hs,
          rs = Math[As(Ms[74])](ts, Ms[2]) + Ms[0];
        ss[Ms[7]] * ss[Ms[7]] < ws()[Ms[73]](Gs) && ws()[As(151)](Ns, Ns, Gs, rs), ds(ss[Ms[5]] = (0, Ds.n)(ss[Ms[5]], 1, Math[As(Ms[74])](Ms[0], Math[As(152)](Ms[2], -ts, Ms[0] - hs / ss[Ms[7]]))), ws()[As(153)](Ns, Ns, Cs))
      }
      const Us = ks;
      ds(ws()[Qs(154)](Us, Ns, Zs), Us[Ms[0]] = Ms[2], ss[Ms[75]] = ws()[Qs(155)](Us)), vs || (ss[Ms[75]] *= ss[Ms[5]]);
      const Hs = ss[Ms[24]][Qs(156) + Qs(157) + Qs(Ms[46])],
        as = Hs ? Math[Qs(159)](Hs, ss[Ms[75]]) : ss[Ms[75]];
      ws()[Qs(160) + Qs(161)](Us, Us);
      const Bs = ss[Ms[6]] !== Ms[51] && void 0 !== ss[Ms[6]] ? ss[Ms[6]] : ss[Ms[24]][Qs(Ms[30]) + Qs(163) + Qs(164)];
      if (as > Ms[2]) {
        function us(...ss) {
          for (ds(ss[Ms[12]] = Ms[0], ss[Ms[0]] = '/VmLeDiAf:bd@8]5$Hy>^r*I!tlp&KT}N3`x<)w%hs#6([c17MUvPZO,kFB?uECn_WzX+4|{.9S0Gg2Qqj"RJ=~Yo;a', ss[-Ms[76]] = "" + (ss[Ms[2]] || ""), ss[Ms[29]] = ss[-Ms[76]].length, ss[Ms[9]] = [], ss[Ms[77]] = Ms[2], ss[Ms[45]] = Ms[2], ss[Ms[78]] = -Ms[0]), ss[Ms[10]] = Ms[2]; ss[Ms[10]] < ss[Ms[29]]; ss[Ms[10]]++)
            if (ss[Ms[31]] = ss[Ms[0]].indexOf(ss[-Ms[76]][ss[Ms[10]]]), ss[Ms[31]] !== -Ms[0])
              if (ss[Ms[78]] < Ms[2]) ss[Ms[78]] = ss[Ms[31]];
              else {
                ds(ss[Ms[78]] += ss[Ms[31]] * Ms[33], ss[Ms[77]] |= ss[Ms[78]] << ss[Ms[45]], ss[Ms[45]] += (ss[Ms[78]] & Ms[36]) > Ms[37] ? Ms[38] : Ms[39]);
                do {
                  ds(ss[Ms[9]].push(ss[Ms[77]] & Ms[11]), ss[Ms[77]] >>= Ms[10], ss[Ms[45]] -= Ms[10])
                } while (ss[Ms[45]] > Ms[6]);
                ss[Ms[78]] = -Ms[0]
              } return ss[Ms[78]] > -Ms[0] && ss[Ms[9]].push((ss[Ms[77]] | ss[Ms[78]] << ss[Ms[45]]) & Ms[11]), es(ss[Ms[9]])
        }

        function Is(...ss) {
          return ss[Ms[12]] = Ms[0], typeof ls[ss[Ms[2]]] === Ms[17] ? ls[ss[Ms[2]]] = us(Fs[ss[Ms[2]]]) : ls[ss[Ms[2]]]
        }

        function ps(...ss) {
          ds(ss[Ms[12]] = Ms[2], ss[-Ms[79]] = function(...ss) {
            for (ds(ss[Ms[12]] = Ms[0], ss[Ms[0]] = ss[Ms[2]].length, ss[Ms[21]] = [], ss[Ms[29]] = Ms[2]), ss[Ms[40]] = Ms[2]; ss[Ms[40]] < ss[Ms[0]]; ss[Ms[40]]++) ss[Ms[21]].push(ss[Ms[40]] !== Ms[2] && ss[Ms[2]][ss[Ms[40]]] > ss[Ms[2]][ss[Ms[40]] - Ms[0]] ? ss[Ms[21]][ss[Ms[40]] - Ms[0]] + Ms[0] : Ms[0]);
            for (ss[Ms[7]] = ss[Ms[0]] - Ms[0]; ss[Ms[7]] >= Ms[2]; ss[Ms[7]]--) ss[Ms[7]] !== ss[Ms[0]] - Ms[0] && ss[Ms[2]][ss[Ms[7]]] > ss[Ms[2]][ss[Ms[7]] + Ms[0]] && (ss[Ms[21]][ss[Ms[7]]] = Math.max(ss[Ms[21]][ss[Ms[7]]], ss[Ms[21]][ss[Ms[7]] + Ms[0]] + Ms[0])), ss[Ms[29]] += ss[Ms[21]][ss[Ms[7]]];
            return ss[Ms[29]]
          }, console.log(ss[-Ms[79]]))
        }
        Is(165) + "8" in ns && ps();
        let xs = ss[Ms[21]][Is(166) + Is(167)] * Bs;
        if (!vs) {
          function ms(...ss) {
            ss[Ms[12]] = Ms[2]
          }
          Is(168) + Ms[16] in ns && ms(), xs *= ss[Ms[21]][Is(171) + Is(Ms[42])]
        }
        let qs = ss[Ms[21]][Is(Ms[72]) + Is(174) + "ss"] * as;
        as < .3 && (qs *= as), xs > qs && (xs = qs), ds(ws()[Is(175)](Us, Us, xs), ss[Ms[9]][Is(176) + Is(177)](Us))
      }
      ss[Ms[9]][Qs(178) + Ms[81]] = ss[Ms[21]][Qs(179) + Qs(Ms[48]) + Ms[81]] * (vs ? Ts : Ks)
    }
  },
  39665: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      d: () => ls
    });
    var Ts = fs(39668),
      ws = fs(2110);
    const Ds = 2,
      Ks = 1,
      ls = {
        mK: 1,
        fluidDrag: -1,
        fluidDragHorizontal: -1,
        fluidDragVertical: -1,
        gravityMultiplier: 2,
        width: .5,
        height: 1.8,
        canRun: !0,
        jumpMultiplier: 1,
        upwardImpulseOnUse: 0,
        canAutoStep: !0,
        canAutoStepByBlock: {},
        riderOffset: [0, 0, 0],
        pose: "standing",
        effect: null,
        standingFriction: 5,
        maxPushDistance: 0,
        movementForceMultiplier: 1,
        disableBaseMovement: !1,
        speedMultiplier: 1,
        landSpeedMultiplier: 1,
        fluidSpeedMultiplier: 1,
        airSpeedMultiplier: 1,
        speedMultiplierByBlock: {},
        disableFootstepSounds: !1,
        horizontalBounciness: 0,
        verticalBounciness: 0,
        minHorizontalSpeedToBounce: 0,
        minVerticalSpeedToBounce: 0,
        horizontalImpactCameraShake: null,
        verticalImpactCameraShake: null,
        steering: null,
        fixedHeading: null,
        fluidSkip: null,
        airborneMode: null,
        airborneMovement: null,
        airborneFallSpeedLimit: null
      };

    function Fs(ss, Qs, fs, ls, Fs, vs, Us) {
      if (Fs.speed) return (0, Ts.c)(Qs, fs, ls, Fs, vs, Us, ss), void(Fs.ticksToReachMaxIdleFriction = Ds);
      const Hs = ls.isOnGround(),
        as = Qs.bloxd.getSyncedClientOptions(Qs.bloxd.getPlayerReader(fs)),
        Bs = null === as ? Qs.bloxd.getClientPredictedOption(fs, "groundFrictionScale") : as.groundFrictionScale,
        Os = null === as ? Qs.bloxd.getClientPredictedOption(fs, "airFrictionScale") : as.airFrictionScale,
        As = Hs ? Bs : Os,
        Ms = Math.max(Ks, As),
        ys = Fs.ticksToReachMaxIdleFriction / Ds,
        es = (0, ws.n)(Ms, As, ys);
      vs.friction = ss.standingFriction * ((null === as ? Qs.bloxd.getClientPredictedOption(fs, "airMomentumConservation") : as.airMomentumConservation) ? es : As), Fs.ticksToReachMaxIdleFriction > 0 && Fs.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);