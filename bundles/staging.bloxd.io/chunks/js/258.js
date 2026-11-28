export const id = 258;
export const ids = [258];
export const modules = {
  39962: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => CJ
    });
    var eJ = cJ(186),
      sJ = cJ(39156);
    const nJ = 1.2,
      WJ = {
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
        RP: .5,
        PcJ: !1
      },
      PJ = {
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
        RP: .5,
        PcJ: !1
      },
      xJ = {
        physicsBodyDimensions: {
          width: eJ.h.jp,
          height: eJ.h.Ip
        },
        hitBoxDimensions: {
          width: eJ.h.jp + .4,
          height: eJ.h.Ip + .6
        },
        eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
        rideHeight: eJ.h.Ip - .3,
        RP: .5,
        PcJ: !1
      },
      FJ = {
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
        RP: .5,
        PcJ: !1
      },
      iJ = {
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
        RP: .5,
        PcJ: !1
      },
      hJ = {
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
        RP: .5,
        PcJ: !1
      },
      SJ = {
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
        RP: .5,
        PcJ: !1
      },
      RJ = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: eJ.h.jp,
            height: eJ.h.Ip
          },
          hitBoxDimensions: {
            width: eJ.h.jp + .4,
            height: eJ.h.Ip + .6
          },
          eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
          rideHeight: eJ.h.Ip - .1,
          RP: sJ.h.RP,
          PcJ: !0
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
        },
        Camel: {
          modelScale: nJ,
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
        },
        "Cave Golem": WJ,
        "Draugr Zombie": {
          ...xJ,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": xJ,
        "Frost Golem": WJ,
        "Frost Zombie": {
          ...xJ,
          defaultPose: "zombie"
        },
        "Frost Skeleton": xJ,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: eJ.h.jp,
            height: eJ.h.Ip
          },
          hitBoxDimensions: {
            width: eJ.h.jp + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          RP: .5,
          PcJ: !1
        },
        Wolf: FJ,
        Bear: iJ,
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
          RP: .5,
          PcJ: !1
        },
        Stag: hJ,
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
          RP: .5,
          PcJ: !1
        },
        Gorilla: SJ,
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
          RP: .5,
          PcJ: !1
        },
        "Draugr Huntress": xJ,
        "Magma Golem": WJ,
        "Spirit Golem": WJ,
        "Spirit Wolf": FJ,
        "Spirit Bear": iJ,
        "Spirit Stag": hJ,
        "Spirit Gorilla": SJ,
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: eJ.h.jp,
            height: eJ.h.Ip
          },
          hitBoxDimensions: {
            width: eJ.h.jp + .4,
            height: eJ.h.Ip + .6
          },
          eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
          rideHeight: eJ.h.Ip - .1,
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: eJ.h.jp,
            height: eJ.h.Ip
          },
          hitBoxDimensions: {
            width: eJ.h.jp + .4,
            height: eJ.h.Ip + .6
          },
          eyeHeight: eJ.h.Ip * eJ.h.playerEyeToHeightRatio,
          rideHeight: eJ.h.Ip - .1,
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
        },
        Zombie: {
          ...xJ,
          defaultPose: "zombie"
        },
        Skeleton: xJ,
        Mummy: {
          ...xJ,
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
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
          RP: .5,
          PcJ: !1
        },
        "Iron Guardian": PJ,
        "Gold Guardian": PJ,
        "Diamond Guardian": PJ,
        "Moonstone Guardian": PJ,
        "Iron Goofy Golem": PJ,
        "Gold Goofy Golem": PJ,
        "Diamond Goofy Golem": PJ,
        "Moonstone Goofy Golem": PJ,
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
          RP: .5,
          PcJ: !1
        }
      };

    function CJ(JJ) {
      return RJ[JJ]
    }
  },
  38556: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    const eJ = {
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
  39158: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(387),
      sJ = cJ.n(eJ),
      nJ = cJ(2040);
    let WJ;
    var PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ;
    const gJ = [227, 0, 1, 203, "c", 107, 9, "g", 85, 11, "d", 8, 255, "length", "e", 3, 145, "undefined", 13, void 0, 41, "b", 63, 6, "fromCodePoint", 7, 12, "push", 64, 56, "h", "a", 132, 91, 75, 246, 8191, 88, 14, 94, 24, 109, 62, 10, 76, 51, 99, 113, 110, 111, 112, null, 117, 118, 119, 103, 104, 105, 106, 114, 115, 116, 125, 126, 127, 128, 129, 130, 5, "Ag", 2, 4, 221, 47, 29, 102, 156, 1023, 65536, 55296, 56320, 211, "f", 31, 15, 18, 53, 95, "i", 66, 213, 192, 98, 248, 96, 143, 79, 224, 169, 120, 232, 240, !1, 193, 134, 165, 100, "on"];

    function pJ(...JJ) {
      return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
        for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[5]] = '"*&:|_$9!~5}`.]2%?,#t;A[z6OowJVZ0qcHGx4@rdgYE+vRFNSI<UQ/hWj>Ms=uKB(a{eP)liLfXnpbCmk^873TyD1', JJ[gJ[0]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[gJ[0]].length, JJ[gJ[10]] = [], JJ[gJ[8]] = gJ[1], JJ[gJ[9]] = gJ[1], JJ[gJ[7]] = -gJ[2]), JJ[-gJ[3]] = gJ[1]; JJ[-gJ[3]] < JJ[gJ[4]]; JJ[-gJ[3]]++)
          if (JJ[gJ[6]] = JJ[gJ[5]].indexOf(JJ[gJ[0]][JJ[-gJ[3]]]), JJ[gJ[6]] !== -gJ[2])
            if (JJ[gJ[7]] < gJ[1]) JJ[gJ[7]] = JJ[gJ[6]];
            else {
              vJ(JJ[gJ[7]] += JJ[gJ[6]] * gJ[33], JJ[gJ[8]] |= JJ[gJ[7]] << JJ[gJ[9]], JJ[gJ[9]] += (JJ[gJ[7]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
              do {
                vJ(JJ[gJ[10]].push(JJ[gJ[8]] & gJ[12]), JJ[gJ[8]] >>= gJ[11], JJ[gJ[9]] -= gJ[11])
              } while (JJ[gJ[9]] > gJ[25]);
              JJ[gJ[7]] = -gJ[2]
            } return JJ[gJ[7]] > -gJ[2] && JJ[gJ[10]].push((JJ[gJ[8]] | JJ[gJ[7]] << JJ[gJ[9]]) & gJ[12]), qJ(JJ[gJ[10]])
      }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
    }

    function qJ(...JJ) {
      return JJ[gJ[13]] = gJ[2], typeof iJ !== gJ[17] && iJ ? (new iJ).decode(new hJ(JJ[gJ[1]])) : typeof SJ !== gJ[17] && SJ ? SJ.from(JJ[gJ[1]]).toString("utf-8") : tJ(JJ[gJ[1]])
    }

    function jJ() {}
    vJ(PJ = {}, xJ = ["0F9Xt^nWc2b|,sd@RrZNC4V`uuen!:vo;L3)2S[U>!WPa:Uo5vQ9J", ",v=|5F7dK2Pie|)xoJ/N{viI*~@X}4n#O)VN1WeW=>R=*", "h];99e|z^~r:zo^c)BwJV7iuHWO.DCROsFclJ7K{(`9kxloH}r`5D<rznh:j*", 'Y?2<BFBJ1?aUm|OdKF;9uU!!DB;t}4|Zf+o0V)"', 'xMkIxN2djt7,bP|zcc9X_eX,c`O=il.@DB%pXFWd_K[XPO"?lBSlDpz3Nuw.*', '_0bXpX"', "K~)w^q#.g}BCie;H>xy~]", ":(uQ&Uq#!j#e6_", 'ucv|snmev!AjZkVJ"LBIL4Z9otd', "!)god{CL}>3A]s@ZhtXn=vgrIQ<i]s3cr)eO*/Uu0,7ADzr4Sr<J^mP`Z2E>*", "%Ol$w)g`4ju}7M(V=~OIt", 'Jc!$F{=VCUbMJF8AcrGJC=AGv;.x@4"VOxA|,eT?%(wzC>Z?0x`L64t&', "9YPZZRuWZ2$R!og6#vsLsl/*X>0l#^(,!,^_u/gv!5a]bP)6;M^OrkwGg=|R*", ">ruNUjy<R`m!w>yH@J{Opmf*=2v]0:zdDgZi+h.uJ>iJWl.", "HF>n3WGj3.9bF|$", "H2~pJ<G,L=B*d|v#2N;w:F1<[jMh!o/cCt>Jfe;H_", "GL6o2/7Hb!", 'ht^Jb)THFMAj5xP6@F"ommLciB:brRrOM>gIYPpzu`_bBl~@h+G/<ld*', "x{f!/bv&9", "jQ&f#p~.vhkJa4COaIg0a/&gaQ~Q%:$#", 'd`JL;)d#D?|fJxFcl"', ";O[iPe%P$", "Z2TXZi(vN`kay2i#X{xwINcV]2*o+|toscP9_LkLf>2l4]noDUIJ]", "jF^_+k%v^W@XwR/d2Nql+h~.[K@weF7HW+`9{U}mF(R/3m8A", "Ix^!6^E<X?)N$s*?9*", "|M&_qiue|", '_H[XA7uJh.xbO]),SQVZGr"', 'uQTQuMHW,2cFeltcK:L0G{4`t.ynz|hgxYXn1^GCn}xiiG:,sZs/EQ"', "h>bX$/:U_ja62O}O>>xXcHZR?(FZr)`t#MV/Un26M!B>*", '"(RQYh2.:`8LE:5Za{EnUUzzf]=h,x@67w_Zs8tj>td9s|]roBM98>hr$', 'WQ`//n|guhhXHS[dcxsZSNC`%;g5,_%c76JL;W^9j}wb5]/dN"', "_,+5q><CS`uP!oTc*`,o}e<vN`ABuk),bB!I0p;*", 'IQKI3<?66B$%"o(,(I@i7S^*', 'K[V<_eHfX]|[:P%tTir~^ma[puQNf]QcmF!o)cS<*2<HdF"zJL"Q)cTJ9', "K>x54h=,quqzpmZV7>[pq<5vN~(Ucs)Zk>lI1WzK%,yvslH67Z1In/T*", 'YW"VGRprDjxw*l}4i==~+uQ,/.E=*', "h>u<wRq#+]%tHS_#^:xL|F[JYtEC4xn#?,&", "FIML+xf77.t:46R@$Nm!4sC`Ot@wJ|", ";J|SMcj,S~:k4.qG|QQ9p+D?u!:b&6ScVY>UcNV,o]", '4W_Sw>"', '@t0V!m&j<W.5l)BZN+j0p+"', 'c$iQy<"', "h~*$f=?H>>B(W|{,DB&", "s:RX=vqdB~yKXo3r0vp~", "zrUZ2G@RR,N=g6X@uxI!", "#Oe5]GdRZ(?bTHY@drmQ_mX$_.g/Ax96ntuNzpKL1]M<y>i#;I*", "LIrVduC<TK<CX)~", "4QkUlGKzFuChpmFOjxGJCmh&", "e+N09U*6/t]js|[r", 'o2xZ=L1`p}")TO]@wM3Xkp^7!5F(2]Ow:|R<+krj|', "Mt@|,GtL&`+zP6k@X>k!L4MVnUGXF%l#=wQ9=Lb9R;P;o]Rr/{P9D)vvFUTv*", "iI!f*M`&Y!ymzo1dB~A|", '8@uwyW`&"WNiKG0zAJh$}m"', "6)nX<uVztWpuR&[cOYf!Z<_uGQ^A$m!Z*,1IgHKCU.`I*", "Z$F~fW{,E=>}M2VVph^J+{+eT.}o:SaVl=0I^)jvbUg/[&", '#LpXLS*ufB6Bsl*[`L>!"8Rd@KN=Hj`tl?C$!G!!>B=,*', "7PnS%4zKm20ZN||,)=wL_G_.^MDJ#O7o}OC~}e.6NMew)]]", 'RtPX<ffuzt!BU%&[fc%V%<NuZ2MN)]VGjtZX6WLVR,PwCRd@A$tL@{"', "dJKQzSJWY?u>}O=HFrA/Ik$,q,#j7|+#?un|=L5j22#bmF5", "wcA9w7c`y?@i>o8o", "2u{n7)a[M>YHj6ugn>gf2/t&1>4c@]~6,OQZ=b]zpUlao)HZwLzQ>c6#:", "4ItLG7bbGKI", 'Fr`5:=pj;.:.lo$x0W4<<Pgv##faHPD[i}$Z1Q"', 'OYWQZ76Hfhf}v6_#rOB$5XaH;QoBBl%or?S!^+Qrp}${"', 'vBPwrip`mu0bPNaV&0*ppW&GBudCF^PxL?xZsl)9:M0:Z4x#L"', "*LgIIne._", "U:~$|3Fro>Wn*xD%Y=f_", 'RYR<lLcGc#!fb>zgihV||l`z(uTM<23d?v5INI",h.#j|)Zg5x0~Rst<R;', "QIP)]mvCZ2<zDCUdL+Vi#=Lc#`h6!:kr):7)xRcV.=lP@);opP2X+{{VW?", "@QnZfL7?,~,f$S?@qQ.XU82RX]v(c6QcTIan#^hVp}}oC:", "~,v9LXEV,24", "uFAZ./JRw;`kOm%@T@b<Sh&Vv!", "yt=Xqpw,H`W>Lm1gx~6$zS?9%`N;mlV?_YIUeeLVZu,b82K,pB+5o", "Ir~VMjc3,Q5%*", ",u.Z17dHI#W", 'f}7O9MaHe#W6`@wGG{sLfLf9vU1AC2VJ^F"$T<*H#KfvU%`@lh3N1+g&', 'Q+glJ7LL6?M0X:,@ovJLNfQLXhDL=kMVk"', "|)o5[e9dNuI,]_ug[0oleGr&", "#2_ZeLZd&WnNYktob>/izW~UaQT`p6(,hFInAXV,HW`.C:&?6)yQ5L$V>}9~*", "n}[qxs+e3KbPMF}@([6ob=<&", "_H<JeU&jK255Y4C@76{J!/VGc#", "b?>!TX0Gc2Biq|WHy$qQgPErQ.=]l20V3$,o1ivjQK72jsm@i?zQdx/*", "mh[V4k0z;.$kHO]tgON$fm:61=%cVNEO$,*f;)prHQXLxN]rpIG5nend4#O", 'a[=wmqudb`}l:@jJl?7S@7kcI#xbM:[r{"', "W[[X3WfdO>6lv4MV!us<Sn+.9jk_c_*Z", "!JrV;Xh&XU~%eGRoH`oJ1+z&", "1>&0Shl<6=aHHOOg*u&", "Ytf_)m;99", '0IPXRut!A#K<1ea?U{InPc[JNug/,sxxSWm!5FtzS2XH*8hgy$;9=U"', 'GF^SS{.URu%t.GaZ|MZN[<T[0;1!ez@xd)U<1Q~dvh]fU%(,P="fcN"j+!', 'Nt0NUxJHL=O:v.@,~L&0cQ.#L>:Ra]td[v*pGh"', 'P$vZ?/THg?7hP.oG*(v/B8W.u,0lu]YO.r:Ji/"', 'fIuQ*v~UuU}:Z&BZUtu|*8"', "$Tyg0+yd", "(I4Znmt&", '5f+4~"/H', "ly^;", "=k+;N$Z", "lfFn", "gJI~842", "Hq+}xgwG", '"qL(V0wG', "qqF}", "HqDQmP=G", "dq>gwg3G", "YSDQW$pG", ":N/Q3", "HqDQwgSu)v", "BUp:(4?vZ/", "EwWL%%oR)v", "4*^:,QHG", ")*0gQ%3G", "(SQ!CDJG", "HqDQwg3G", 'YS+}"j/G', "=B&n:0HG", "jY&::$=G", "fBL(Ej3G", ":10g8QyT", "7MM:<", "uq+}", "FqD!v", "BNf:u", "(_z*+pUG", "^8o~<", "fB*:{`xG", ":~*nu02", 'fB*:<$"G', "YS&:WgNT", "(Si:hj_G", "u10g8Q2", "hmZ0", "Iy>i", "2J=P", '"?>i', "=mDeFriN", "f3Pv/eAG", "a,[WtV>G", "bOv)3?M", "J)nlHW+G", ")$8joFKG", "2c[1^e]G", "2c2v)", "&X/aQ)3}0ImP?B9vZXyzB56", "tvG,u^P4j`?;aCcm0~7HeP.X_nyd+3k", "$^,hzy<:1=@;4EB}~t7SR<Q{+ivq53g", '&X/aQ)3}*%"sJZh^>YobG3#40ImP?B]', "DtB`j<(.C)wh`]Y};OBX`@3.<D)", '1Y"@aZ0', "BXyzNreC", "QRMX", ";GIle", "^5+P", "eSG0", ">8in", "Vq/Q$%BG", "TA#}U7rG", '"w4g%%wG', "i~cn", "6Bo~", ")N*:6DJG", "^!cn", '"Nc:Pg/G', "N1o{NjxG", ",)3}j%3G", "zJ4>hj2", "V*R~3s&%", "9xR#", "k@P~Il6%", '5N,v:">', "B/;K[l0%", "N@R~SU)%", "~JQtb&su", "TxP#DXC", "=35xV(su", "lPndI", "`*0gQ%3G", '"Nc:iQsG']), vJ(FJ = function(...JJ) {
      vJ(JJ[gJ[13]] = gJ[1], JJ[-gJ[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], JJ[gJ[2]] = gJ[19], JJ[gJ[14]] = []);
      try {
        vJ(JJ[gJ[2]] = Object, JJ[gJ[14]][gJ[27]]("".__proto__.constructor.name))
      } catch (xJ) {}
      JJ: for (JJ[gJ[15]] = gJ[1]; JJ[gJ[15]] < JJ[-gJ[16]][gJ[13]]; JJ[gJ[15]]++) try {
        for (JJ[gJ[2]] = JJ[-gJ[16]][JJ[gJ[15]]](), JJ[gJ[7]] = gJ[1]; JJ[gJ[7]] < JJ[gJ[14]][gJ[13]]; JJ[gJ[7]]++)
          if (typeof JJ[gJ[2]][JJ[gJ[14]][JJ[gJ[7]]]] === gJ[17]) continue JJ;
        return JJ[gJ[2]]
      } catch (xJ) {}
      return JJ[gJ[2]] || this
    }() || {}, iJ = FJ.TextDecoder, hJ = FJ.Uint8Array, SJ = FJ.qh, RJ = FJ.String || String, CJ = FJ.Array || Array, tJ = function(...JJ) {
      return vJ(JJ[gJ[13]] = gJ[1], JJ[-gJ[28]] = new CJ(gJ[65]), JJ[gJ[2]] = RJ[gJ[24]] || RJ.fromCharCode, JJ[gJ[20]] = []),
        function(...ZJ) {
          for (vJ(ZJ[gJ[13]] = gJ[2], ZJ[gJ[18]] = gJ[19], ZJ[gJ[21]] = gJ[19], ZJ[gJ[15]] = ZJ[gJ[1]][gJ[13]], JJ[gJ[20]][gJ[13]] = gJ[1]), ZJ[gJ[14]] = gJ[1]; ZJ[gJ[14]] < ZJ[gJ[15]];) vJ(ZJ[gJ[21]] = ZJ[gJ[1]][ZJ[gJ[14]]++], ZJ[gJ[21]] <= gJ[64] ? ZJ[gJ[18]] = ZJ[gJ[21]] : ZJ[gJ[21]] <= 223 ? ZJ[gJ[18]] = (ZJ[gJ[21]] & gJ[83]) << gJ[23] | ZJ[gJ[1]][ZJ[gJ[14]]++] & gJ[22] : ZJ[gJ[21]] <= 239 ? ZJ[gJ[18]] = (ZJ[gJ[21]] & gJ[84]) << gJ[26] | (ZJ[gJ[1]][ZJ[gJ[14]]++] & gJ[22]) << gJ[23] | ZJ[gJ[1]][ZJ[gJ[14]]++] & gJ[22] : RJ[gJ[24]] ? ZJ[gJ[18]] = (ZJ[gJ[21]] & gJ[25]) << gJ[85] | (ZJ[gJ[1]][ZJ[gJ[14]]++] & gJ[22]) << gJ[26] | (ZJ[gJ[1]][ZJ[gJ[14]]++] & gJ[22]) << gJ[23] | ZJ[gJ[1]][ZJ[gJ[14]]++] & gJ[22] : (ZJ[gJ[18]] = gJ[22], ZJ[gJ[14]] += gJ[15]), JJ[gJ[20]][gJ[27]](JJ[-gJ[28]][ZJ[gJ[18]]] || (JJ[-gJ[28]][ZJ[gJ[18]]] = JJ[gJ[2]](ZJ[gJ[18]]))));
          return JJ[gJ[20]].join("")
        }
    }());
    const IJ = sJ()[pJ(gJ[39])](),
      wJ = sJ()[pJ(gJ[39])](),
      LJ = sJ()[pJ(gJ[39])](),
      AJ = sJ()[pJ(gJ[39])](),
      bJ = sJ()[pJ(gJ[39])](),
      EJ = sJ()[pJ(gJ[39])](),
      HJ = sJ()[pJ(gJ[39])](),
      aJ = (JJ, ZJ, cJ) => {
        function eJ(...JJ) {
          return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(JJ) {
            var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
            for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
              var xJ = 'ZDH}Ax[b;knLc`|a9rRM#FQoVT,l.2Ns4v/zE5dmw:Sf&g(~B]3+qXU06%*OCiP?=huW"jJ$1Yy!G<K{>Ie^p@_7t)8'.indexOf(ZJ[PJ]);
              if (xJ !== -gJ[2])
                if (WJ < gJ[1]) WJ = xJ;
                else {
                  vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                  do {
                    vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
                  } while (nJ > gJ[25]);
                  WJ = -gJ[2]
                }
            }
            return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
          }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
        }
        const nJ = EJ;
        return sJ()[eJ(gJ[87]) + eJ(gJ[94])](nJ, cJ), sJ()[eJ(97)](JJ, nJ, sJ()[eJ(gJ[92])](nJ, ZJ))
      };

    function vJ() {
      vJ = function() {}
    }
    WJ = (...JJ) => {
      function ZJ(...JJ) {
        return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
          for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[41]] = '2TGMAFLOn~}|wadqx?Hv/+eVs<B^3mu>:EJf")=KShZNCYU6r[p*]#_(915i8t,Xo;l&D`40I{!ygQ$@j%7ckPRb.Wz', JJ[gJ[40]] = "" + (JJ[gJ[1]] || ""), JJ[-gJ[25]] = JJ[gJ[40]].length, JJ[-gJ[45]] = [], JJ[gJ[44]] = gJ[1], JJ[gJ[23]] = gJ[1], JJ[gJ[43]] = -gJ[2]), JJ[gJ[11]] = gJ[1]; JJ[gJ[11]] < JJ[-gJ[25]]; JJ[gJ[11]]++)
            if (JJ[-gJ[42]] = JJ[gJ[41]].indexOf(JJ[gJ[40]][JJ[gJ[11]]]), JJ[-gJ[42]] !== -gJ[2])
              if (JJ[gJ[43]] < gJ[1]) JJ[gJ[43]] = JJ[-gJ[42]];
              else {
                vJ(JJ[gJ[43]] += JJ[-gJ[42]] * gJ[33], JJ[gJ[44]] |= JJ[gJ[43]] << JJ[gJ[23]], JJ[gJ[23]] += (JJ[gJ[43]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                do {
                  vJ(JJ[-gJ[45]].push(JJ[gJ[44]] & gJ[12]), JJ[gJ[44]] >>= gJ[11], JJ[gJ[23]] -= gJ[11])
                } while (JJ[gJ[23]] > gJ[25]);
                JJ[gJ[43]] = -gJ[2]
              } return JJ[gJ[43]] > -gJ[2] && JJ[-gJ[45]].push((JJ[gJ[44]] | JJ[gJ[43]] << JJ[gJ[23]]) & gJ[12]), qJ(JJ[-gJ[45]])
        }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
      }
      JJ[gJ[13]] = gJ[11];
      const cJ = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[106]) + ZJ(101) + ZJ(gJ[75])](JJ[gJ[2]]);
      JJ[-gJ[47]] = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[55]) + ZJ(gJ[56]) + ZJ(gJ[57]) + ZJ(gJ[58])](cJ);
      const eJ = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[5]) + ZJ(108) + ZJ(gJ[41])](JJ[gJ[2]], ZJ(gJ[48]) + ZJ(gJ[49]) + ZJ(gJ[50]) + gJ[14]) : JJ[-gJ[47]][ZJ(gJ[48]) + ZJ(gJ[49]) + ZJ(gJ[50]) + gJ[14]],
        WJ = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[47]) + ZJ(gJ[59]) + ZJ(gJ[60]) + ZJ(gJ[61])](JJ[gJ[2]], ZJ(gJ[52]) + ZJ(gJ[53]) + ZJ(gJ[54])) : JJ[-gJ[47]][ZJ(gJ[52]) + ZJ(gJ[53]) + ZJ(gJ[54])];
      vJ(sJ()[ZJ(gJ[99])](IJ, gJ[1], gJ[1], JJ[gJ[68]]), sJ().Hg(IJ, IJ, sJ()[ZJ(121)], JJ[gJ[15]].heading), sJ()[ZJ(122)](HJ, JJ[gJ[71]].Kg), HJ[gJ[2]] = gJ[1]);
      const FJ = JJ[gJ[70]][ZJ(123) + ZJ(124)]();
      if (vJ(JJ[-gJ[47]] = JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[55]) + ZJ(gJ[56]) + ZJ(gJ[57]) + ZJ(gJ[58])](cJ), JJ[gJ[6]] = JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[47]) + ZJ(gJ[59]) + ZJ(gJ[60]) + ZJ(gJ[61])](JJ[gJ[2]], ZJ(gJ[62]) + ZJ(gJ[63])) : JJ[-gJ[47]][ZJ(gJ[62]) + ZJ(gJ[63])]), !FJ && sJ()[gJ[69]](HJ) && (JJ[-gJ[47]] === gJ[51] ? JJ[gJ[1]][ZJ(gJ[46])][ZJ(gJ[47]) + ZJ(gJ[59]) + ZJ(gJ[60]) + ZJ(gJ[61])](JJ[gJ[2]], ZJ(gJ[64]) + ZJ(gJ[65]) + ZJ(gJ[66]) + ZJ(gJ[67])) : JJ[-gJ[47]][ZJ(gJ[64]) + ZJ(gJ[65]) + ZJ(gJ[66]) + ZJ(gJ[67])])) {
        function CJ(JJ) {
          var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
          for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
            var xJ = ',^!]5udD0iPvS{1yA/#fT=9I(s?28eahOMw~q`CjUR@J7K|"3*z;}+rF4E[Zm<Wk>Bl)xXc_6%NGHVQn&:p.gLY$bto'.indexOf(ZJ[PJ]);
            if (xJ !== -gJ[2])
              if (WJ < gJ[1]) WJ = xJ;
              else {
                vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                do {
                  vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
                } while (nJ > gJ[25]);
                WJ = -gJ[2]
              }
          }
          return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
        }

        function tJ(...JJ) {
          return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = CJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
        }
        vJ(aJ(wJ, IJ, HJ), aJ(LJ, HJ, IJ), sJ()[tJ(131)](AJ, HJ, LJ));
        const pJ = sJ()[tJ(gJ[32])](HJ),
          EJ = sJ()[tJ(133)](IJ, HJ) / JJ[gJ[68]] / pJ,
          zJ = Math[tJ(gJ[104])](EJ, gJ[1]) + gJ[2];
        if (JJ[gJ[68]] * JJ[gJ[68]] < sJ()[gJ[69]](LJ)) {
          function QJ(JJ) {
            var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
            for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
              var xJ = '6NCdSIKhbWlv]`qG<&@#Qg.;}k>!efyzax?9c^O+X{:uTtH$nZ%oLRw[Ej_"YB20*msFAV1=r~3i)7JDP4,/5M8U|(p'.indexOf(ZJ[PJ]);
              if (xJ !== -gJ[2])
                if (WJ < gJ[1]) WJ = xJ;
                else {
                  vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                  do {
                    vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
                  } while (nJ > gJ[25]);
                  WJ = -gJ[2]
                }
            }
            return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
          }

          function VJ(...JJ) {
            return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = QJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
          }

          function GJ(...JJ) {
            JJ[gJ[13]] = gJ[1],
              function(JJ) {
                var ZJ, cJ, eJ, sJ;

                function nJ(...JJ) {
                  for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[76]] = [], JJ[gJ[21]] = gJ[1], JJ[gJ[4]] = JJ[gJ[1]].length, JJ[-gJ[75]] = gJ[19], JJ[gJ[14]] = gJ[19]); JJ[gJ[21]] < JJ[gJ[4]];) vJ(JJ[-gJ[75]] = JJ[gJ[1]].charCodeAt(JJ[gJ[21]]++), JJ[-gJ[75]] >= gJ[79] && JJ[-gJ[75]] <= 56319 && JJ[gJ[21]] < JJ[gJ[4]] ? (JJ[gJ[14]] = JJ[gJ[1]].charCodeAt(JJ[gJ[21]]++), (64512 & JJ[gJ[14]]) == gJ[80] ? JJ[-gJ[76]].push(((JJ[-gJ[75]] & gJ[77]) << gJ[43]) + (JJ[gJ[14]] & gJ[77]) + gJ[78]) : (JJ[-gJ[76]].push(JJ[-gJ[75]]), JJ[gJ[21]]--)) : JJ[-gJ[76]].push(JJ[-gJ[75]]));
                  return JJ[-gJ[76]]
                }

                function WJ(JJ) {
                  if (JJ >= gJ[79] && JJ <= 57343) {
                    function ZJ(...JJ) {
                      for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[28]] = 'M$GfSiCrjslh>nuOKQ;P*}e{E)pBN=?bvUc&z:kR+H@3w(|#A8Y,[1]_xX<mIJ9%yq4t~L!/V"^2`WDgF5Tda.70oZ6', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[68]] = gJ[1], JJ[gJ[82]] = gJ[1], JJ[gJ[25]] = -gJ[2]), JJ[gJ[11]] = gJ[1]; JJ[gJ[11]] < JJ[gJ[4]]; JJ[gJ[11]]++)
                        if (JJ[gJ[81]] = JJ[gJ[28]].indexOf(JJ[gJ[21]][JJ[gJ[11]]]), JJ[gJ[81]] !== -gJ[2])
                          if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[81]];
                          else {
                            vJ(JJ[gJ[25]] += JJ[gJ[81]] * gJ[33], JJ[gJ[68]] |= JJ[gJ[25]] << JJ[gJ[82]], JJ[gJ[82]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                            do {
                              vJ(JJ[gJ[71]].push(JJ[gJ[68]] & gJ[12]), JJ[gJ[68]] >>= gJ[11], JJ[gJ[82]] -= gJ[11])
                            } while (JJ[gJ[82]] > gJ[25]);
                            JJ[gJ[25]] = -gJ[2]
                          } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[68]] | JJ[gJ[25]] << JJ[gJ[82]]) & gJ[12]), qJ(JJ[gJ[71]])
                    }

                    function cJ(...JJ) {
                      return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = ZJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
                    }
                    throw Error(cJ(136) + cJ(137) + cJ(138) + JJ.toString(16).toUpperCase() + (cJ(139) + cJ(140) + cJ(141) + cJ(142)))
                  }
                }

                function FJ(...JJ) {
                  return JJ[gJ[13]] = gJ[70], ZJ(JJ[gJ[1]] >> JJ[gJ[2]] & gJ[22] | gJ[65])
                }

                function iJ(JJ) {
                  var cJ;
                  return (4294967168 & JJ) == gJ[1] ? ZJ(JJ) : (cJ = "", (4294965248 & JJ) == gJ[1] ? cJ = ZJ(JJ >> gJ[23] & gJ[83] | gJ[91]) : (4294901760 & JJ) == gJ[1] ? vJ(WJ(JJ), cJ = ZJ(JJ >> gJ[26] & gJ[84] | gJ[97]), cJ += FJ(JJ, gJ[23])) : (4292870144 & JJ) == gJ[1] && vJ(cJ = ZJ(JJ >> gJ[85] & gJ[25] | gJ[101]), cJ += FJ(JJ, gJ[26]), cJ += FJ(JJ, gJ[23])), cJ += ZJ(JJ & gJ[22] | gJ[65]))
                }

                function hJ(...JJ) {
                  if (JJ[gJ[13]] = gJ[1], sJ >= eJ) throw Error(VJ(gJ[95]));
                  if (vJ(JJ[-gJ[90]] = cJ[sJ] & gJ[12], sJ++), (JJ[-gJ[90]] & gJ[91]) == gJ[65]) return JJ[-gJ[90]] & gJ[22];
                  throw Error(function(...JJ) {
                    return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
                      for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[63]] = '%WbIonOcHrTgkSAe6tK.uV[9450<xzQ>,@+*hm}"v/p]B=|wLC`7J2qif1Z?~3N_jy;:$D)U&{P!^Ma#dX(GE8RFlsY', JJ[-gJ[87]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[-gJ[87]].length, JJ[gJ[71]] = [], JJ[gJ[14]] = gJ[1], JJ[gJ[89]] = gJ[1], JJ[gJ[25]] = -gJ[2]), JJ[gJ[11]] = gJ[1]; JJ[gJ[11]] < JJ[gJ[4]]; JJ[gJ[11]]++)
                        if (JJ[gJ[88]] = JJ[-gJ[63]].indexOf(JJ[-gJ[87]][JJ[gJ[11]]]), JJ[gJ[88]] !== -gJ[2])
                          if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[88]];
                          else {
                            vJ(JJ[gJ[25]] += JJ[gJ[88]] * gJ[33], JJ[gJ[14]] |= JJ[gJ[25]] << JJ[gJ[89]], JJ[gJ[89]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                            do {
                              vJ(JJ[gJ[71]].push(JJ[gJ[14]] & gJ[12]), JJ[gJ[14]] >>= gJ[11], JJ[gJ[89]] -= gJ[11])
                            } while (JJ[gJ[89]] > gJ[25]);
                            JJ[gJ[25]] = -gJ[2]
                          } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[14]] | JJ[gJ[25]] << JJ[gJ[89]]) & gJ[12]), qJ(JJ[gJ[71]])
                    }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
                  }(144))
                }

                function SJ(...JJ) {
                  if (JJ[gJ[13]] = gJ[1], vJ(JJ[gJ[96]] = gJ[19], JJ[gJ[2]] = gJ[19], JJ[gJ[10]] = gJ[19], JJ[-gJ[94]] = gJ[19], JJ[gJ[98]] = gJ[19]), sJ > eJ) throw Error(VJ(gJ[95]));
                  if (sJ == eJ) return gJ[102];
                  if (vJ(JJ[gJ[96]] = cJ[sJ] & gJ[12], sJ++), (JJ[gJ[96]] & gJ[65]) == gJ[1]) return JJ[gJ[96]];
                  if ((JJ[gJ[96]] & gJ[97]) == gJ[91]) {
                    if (vJ(JJ[gJ[2]] = hJ(), JJ[gJ[98]] = (JJ[gJ[96]] & gJ[83]) << gJ[23] | JJ[gJ[2]]), JJ[gJ[98]] >= gJ[65]) return JJ[gJ[98]];
                    {
                      function ZJ(...JJ) {
                        for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[54]] = '*CpXmicBSaIUg&YR_$JQzWbV:T~lnDxHhZ5Gd}/(^2A"#OkeME=7>NwK|)]@t3j+1v;Fo9u[8P<!y`40q{6,Ls%rf?.', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[-gJ[26]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[68]] = gJ[1], JJ[gJ[82]] = gJ[1], JJ[gJ[100]] = -gJ[2]), JJ[gJ[30]] = gJ[1]; JJ[gJ[30]] < JJ[-gJ[26]]; JJ[gJ[30]]++)
                          if (JJ[gJ[99]] = JJ[-gJ[54]].indexOf(JJ[gJ[21]][JJ[gJ[30]]]), JJ[gJ[99]] !== -gJ[2])
                            if (JJ[gJ[100]] < gJ[1]) JJ[gJ[100]] = JJ[gJ[99]];
                            else {
                              vJ(JJ[gJ[100]] += JJ[gJ[99]] * gJ[33], JJ[gJ[68]] |= JJ[gJ[100]] << JJ[gJ[82]], JJ[gJ[82]] += (JJ[gJ[100]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                              do {
                                vJ(JJ[gJ[71]].push(JJ[gJ[68]] & gJ[12]), JJ[gJ[68]] >>= gJ[11], JJ[gJ[82]] -= gJ[11])
                              } while (JJ[gJ[82]] > gJ[25]);
                              JJ[gJ[100]] = -gJ[2]
                            } return JJ[gJ[100]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[68]] | JJ[gJ[100]] << JJ[gJ[82]]) & gJ[12]), qJ(JJ[gJ[71]])
                      }

                      function nJ(...JJ) {
                        return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = ZJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
                      }
                      throw Error(nJ(gJ[16]))
                    }
                  }
                  if ((JJ[gJ[96]] & gJ[101]) == gJ[97]) {
                    if (vJ(JJ[gJ[2]] = hJ(), JJ[gJ[10]] = hJ(), JJ[gJ[98]] = (JJ[gJ[96]] & gJ[84]) << gJ[26] | JJ[gJ[2]] << gJ[23] | JJ[gJ[10]]), JJ[gJ[98]] >= 2048) return WJ(JJ[gJ[98]]), JJ[gJ[98]];
                    throw Error(VJ(146))
                  }
                  if ((JJ[gJ[96]] & gJ[93]) == gJ[101] && (vJ(JJ[gJ[2]] = hJ(), JJ[gJ[10]] = hJ(), JJ[-gJ[94]] = hJ(), JJ[gJ[98]] = (JJ[gJ[96]] & gJ[25]) << gJ[85] | JJ[gJ[2]] << gJ[26] | JJ[gJ[10]] << gJ[23] | JJ[-gJ[94]]), JJ[gJ[98]] >= gJ[78] && JJ[gJ[98]] <= 1114111)) return JJ[gJ[98]];
                  throw Error(function(...JJ) {
                    return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(...JJ) {
                      for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[2]] = 'K7Eu$+^GXcRO1bWgrDx}jpl:.|s&hi0*`9o2vfk#tHeLM%,"8q)65!w;=>N]PV34CZz?Yy{@n/(I<_Fda~[BQUmJAST', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[15]] = JJ[gJ[21]].length, JJ[gJ[93]] = [], JJ[gJ[68]] = gJ[1], JJ[gJ[82]] = gJ[1], JJ[gJ[25]] = -gJ[2]), JJ[gJ[30]] = gJ[1]; JJ[gJ[30]] < JJ[gJ[15]]; JJ[gJ[30]]++)
                        if (JJ[gJ[92]] = JJ[gJ[2]].indexOf(JJ[gJ[21]][JJ[gJ[30]]]), JJ[gJ[92]] !== -gJ[2])
                          if (JJ[gJ[25]] < gJ[1]) JJ[gJ[25]] = JJ[gJ[92]];
                          else {
                            vJ(JJ[gJ[25]] += JJ[gJ[92]] * gJ[33], JJ[gJ[68]] |= JJ[gJ[25]] << JJ[gJ[82]], JJ[gJ[82]] += (JJ[gJ[25]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                            do {
                              vJ(JJ[gJ[93]].push(JJ[gJ[68]] & gJ[12]), JJ[gJ[68]] >>= gJ[11], JJ[gJ[82]] -= gJ[11])
                            } while (JJ[gJ[82]] > gJ[25]);
                            JJ[gJ[25]] = -gJ[2]
                          } return JJ[gJ[25]] > -gJ[2] && JJ[gJ[93]].push((JJ[gJ[68]] | JJ[gJ[25]] << JJ[gJ[82]]) & gJ[12]), qJ(JJ[gJ[93]])
                    }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
                  }(147))
                }
                ZJ = String.fromCharCode, vJ(cJ = void 0, eJ = void 0, sJ = void 0), vJ(JJ.version = function(...JJ) {
                  return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = function(JJ) {
                    var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
                    for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
                      var xJ = '09,(+4{#u=3vz)_6VK^N]y"GRA/|*`%b?Z2qL<tYFXJxU.nSM@7P&r:icol$wB~fWj8IQ}gC[phHEe!5akT>mO1Dds;'.indexOf(ZJ[PJ]);
                      if (xJ !== -gJ[2])
                        if (WJ < gJ[1]) WJ = xJ;
                        else {
                          vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                          do {
                            vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
                          } while (nJ > gJ[25]);
                          WJ = -gJ[2]
                        }
                    }
                    return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
                  }(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
                }(148), JJ.encode = function(...JJ) {
                  for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[2]] = nJ(JJ[gJ[1]]), JJ[gJ[86]] = JJ[gJ[2]].length, JJ[gJ[4]] = -gJ[2], JJ[gJ[71]] = gJ[19], JJ[gJ[14]] = ""); ++JJ[gJ[4]] < JJ[gJ[86]];) vJ(JJ[gJ[71]] = JJ[gJ[2]][JJ[gJ[4]]], JJ[gJ[14]] += iJ(JJ[gJ[71]]));
                  return JJ[gJ[14]]
                }, JJ.decode = function(...JJ) {
                  for (vJ(JJ[gJ[13]] = gJ[2], cJ = nJ(JJ[gJ[1]]), eJ = cJ.length, sJ = gJ[1], JJ[-gJ[103]] = [], JJ[gJ[21]] = gJ[19]);
                    (JJ[gJ[21]] = SJ()) !== gJ[102];) JJ[-gJ[103]].push(JJ[gJ[21]]);
                  return function(JJ) {
                    var cJ, eJ, sJ, nJ = JJ.length;
                    for (vJ(cJ = -gJ[2], eJ = void 0, sJ = ""); ++cJ < nJ;)(eJ = JJ[cJ]) > 65535 && vJ(eJ -= gJ[78], sJ += ZJ(eJ >>> gJ[43] & gJ[77] | gJ[79]), eJ = gJ[80] | eJ & gJ[77]), sJ += ZJ(eJ);
                    return sJ
                  }(JJ[-gJ[103]])
                })
              }(typeof exports === VJ(149) + function(JJ) {
                return typeof PJ[JJ] === gJ[17] ? PJ[JJ] = function(...JJ) {
                  for (vJ(JJ[gJ[13]] = gJ[2], JJ[-gJ[73]] = '1JiemKPTXDrpjHCRLOb);~z3!QnluY>?s/_{*g"t%qV$dF:B6<h0G=|U78y^x&S@Av#9,.(Z2o]Mfk4}+WwacE[5IN`', JJ[gJ[70]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[4]] = JJ[gJ[70]].length, JJ[gJ[71]] = [], JJ[gJ[38]] = gJ[1], JJ[gJ[74]] = gJ[1], JJ[gJ[7]] = -gJ[2]), JJ[-gJ[72]] = gJ[1]; JJ[-gJ[72]] < JJ[gJ[4]]; JJ[-gJ[72]]++)
                    if (JJ[gJ[6]] = JJ[-gJ[73]].indexOf(JJ[gJ[70]][JJ[-gJ[72]]]), JJ[gJ[6]] !== -gJ[2])
                      if (JJ[gJ[7]] < gJ[1]) JJ[gJ[7]] = JJ[gJ[6]];
                      else {
                        vJ(JJ[gJ[7]] += JJ[gJ[6]] * gJ[33], JJ[gJ[38]] |= JJ[gJ[7]] << JJ[gJ[74]], JJ[gJ[74]] += (JJ[gJ[7]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                        do {
                          vJ(JJ[gJ[71]].push(JJ[gJ[38]] & gJ[12]), JJ[gJ[38]] >>= gJ[11], JJ[gJ[74]] -= gJ[11])
                        } while (JJ[gJ[74]] > gJ[25]);
                        JJ[gJ[7]] = -gJ[2]
                      } return JJ[gJ[7]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[38]] | JJ[gJ[7]] << JJ[gJ[74]]) & gJ[12]), qJ(JJ[gJ[71]])
                }(xJ[JJ]) : PJ[JJ]
              }(150) ? this.utf8 = {} : exports)
          }
          VJ(135) in jJ && GJ(), sJ()[VJ(151)](IJ, IJ, LJ, zJ)
        }
        vJ(JJ[gJ[6]] = (0, nJ.w)(JJ[gJ[6]], 1, Math[tJ(gJ[104])](gJ[2], Math[tJ(152)](gJ[1], -EJ, gJ[2] - pJ / JJ[gJ[68]]))), sJ()[tJ(153)](IJ, IJ, AJ))
      }
      const iJ = bJ;
      vJ(sJ()[ZJ(154)](iJ, IJ, HJ), iJ[gJ[2]] = gJ[1], JJ[gJ[4]] = sJ()[ZJ(155)](iJ)), FJ || (JJ[gJ[4]] *= JJ[gJ[6]]);
      const hJ = JJ[gJ[23]][ZJ(gJ[76]) + ZJ(157) + ZJ(158)],
        SJ = hJ ? Math[ZJ(159)](hJ, JJ[gJ[4]]) : JJ[gJ[4]];
      sJ()[ZJ(160) + ZJ(161)](iJ, iJ);
      const RJ = JJ[gJ[25]] !== gJ[51] && void 0 !== JJ[gJ[25]] ? JJ[gJ[25]] : JJ[gJ[23]][ZJ(162) + ZJ(163) + ZJ(164) + ZJ(gJ[105])];
      if (SJ > gJ[1]) {
        function kJ(JJ) {
          var ZJ, cJ, eJ, sJ, nJ, WJ, PJ;
          for (vJ(ZJ = "" + (JJ || ""), cJ = ZJ.length, eJ = [], sJ = gJ[1], nJ = gJ[1], WJ = -gJ[2]), PJ = gJ[1]; PJ < cJ; PJ++) {
            var xJ = 'Cu%`:vw=#xKh<;>/F.]y)znObI@j+BDd~c[kVY0!&12*,^3Ams4PtN6QLZS|E{i9THagJ}_X8GWpqUlM57$Ro(r?fe"'.indexOf(ZJ[PJ]);
            if (xJ !== -gJ[2])
              if (WJ < gJ[1]) WJ = xJ;
              else {
                vJ(WJ += xJ * gJ[33], sJ |= WJ << nJ, nJ += (WJ & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                do {
                  vJ(eJ.push(sJ & gJ[12]), sJ >>= gJ[11], nJ -= gJ[11])
                } while (nJ > gJ[25]);
                WJ = -gJ[2]
              }
          }
          return WJ > -gJ[2] && eJ.push((sJ | WJ << nJ) & gJ[12]), qJ(eJ)
        }

        function dJ(JJ) {
          return typeof PJ[JJ] === gJ[17] ? PJ[JJ] = kJ(xJ[JJ]) : PJ[JJ]
        }
        let MJ = JJ[gJ[70]][dJ(166) + dJ(167)] * RJ;
        if (!FJ) {
          function uJ(...JJ) {
            for (vJ(JJ[gJ[13]] = gJ[2], JJ[gJ[31]] = '>g&~L*PWxAv}_.TwBqDd3]Fl6;2y,Cu)+{(9ONhU/KeH=VMnc0rp8toG$Yk4QE5ma[jZz`?J|<1R^fs#:"iXI@S%!7b', JJ[gJ[21]] = "" + (JJ[gJ[1]] || ""), JJ[gJ[15]] = JJ[gJ[21]].length, JJ[gJ[71]] = [], JJ[gJ[74]] = gJ[1], JJ[gJ[23]] = gJ[1], JJ[gJ[7]] = -gJ[2]), JJ[-gJ[105]] = gJ[1]; JJ[-gJ[105]] < JJ[gJ[15]]; JJ[-gJ[105]]++)
              if (JJ[gJ[6]] = JJ[gJ[31]].indexOf(JJ[gJ[21]][JJ[-gJ[105]]]), JJ[gJ[6]] !== -gJ[2])
                if (JJ[gJ[7]] < gJ[1]) JJ[gJ[7]] = JJ[gJ[6]];
                else {
                  vJ(JJ[gJ[7]] += JJ[gJ[6]] * gJ[33], JJ[gJ[74]] |= JJ[gJ[7]] << JJ[gJ[23]], JJ[gJ[23]] += (JJ[gJ[7]] & gJ[36]) > gJ[37] ? gJ[18] : gJ[38]);
                  do {
                    vJ(JJ[gJ[71]].push(JJ[gJ[74]] & gJ[12]), JJ[gJ[74]] >>= gJ[11], JJ[gJ[23]] -= gJ[11])
                  } while (JJ[gJ[23]] > gJ[25]);
                  JJ[gJ[7]] = -gJ[2]
                } return JJ[gJ[7]] > -gJ[2] && JJ[gJ[71]].push((JJ[gJ[74]] | JJ[gJ[7]] << JJ[gJ[23]]) & gJ[12]), qJ(JJ[gJ[71]])
          }

          function OJ(...JJ) {
            return JJ[gJ[13]] = gJ[2], typeof PJ[JJ[gJ[1]]] === gJ[17] ? PJ[JJ[gJ[1]]] = uJ(xJ[JJ[gJ[1]]]) : PJ[JJ[gJ[1]]]
          }
          MJ *= JJ[gJ[70]][dJ(168) + OJ(gJ[98])]
        }
        let YJ = JJ[gJ[70]][dJ(170) + dJ(171) + "ss"] * SJ;
        if (SJ < .3) {
          function KJ(...JJ) {
            JJ[gJ[13]] = gJ[1];
            const ZJ = require("big-integer");
            vJ(JJ[gJ[4]] = class {
              static randomPrime(...JJ) {
                JJ[gJ[13]] = gJ[2];
                const cJ = ZJ.one.shiftLeft(JJ[gJ[1]] - gJ[2]),
                  eJ = ZJ.one.shiftLeft(JJ[gJ[1]]).prev();
                for (;;) {
                  let JJ = ZJ.randBetween(cJ, eJ);
                  if (JJ.isProbablePrime(256)) return JJ
                }
              }
              static generate(JJ) {
                const cJ = ZJ(65537);
                let eJ, sJ, nJ;
                do {
                  vJ(eJ = this.randomPrime(JJ / gJ[70]), sJ = this.randomPrime(JJ / gJ[70]), nJ = ZJ.lcm(eJ.prev(), sJ.prev()))
                } while (ZJ.gcd(cJ, nJ).notEquals(gJ[2]) || eJ.minus(sJ).abs().shiftRight(JJ / gJ[70] - gJ[106]).isZero());
                return {
                  e: cJ,
                  n: eJ.multiply(sJ),
                  d: cJ.modInv(nJ)
                }
              }
              static encrypt(...JJ) {
                return JJ[gJ[13]] = gJ[15], ZJ(JJ[gJ[1]]).modPow(JJ[gJ[70]], JJ[gJ[2]])
              }
              static decrypt(...JJ) {
                return JJ[gJ[13]] = gJ[15], ZJ(JJ[gJ[1]]).modPow(JJ[gJ[2]], JJ[gJ[70]])
              }
              static encode(JJ) {
                const cJ = JJ.split("").map((JJ => JJ.charCodeAt())).join("");
                return ZJ(cJ)
              }
              static decode(...JJ) {
                JJ[gJ[13]] = gJ[2];
                const ZJ = JJ[gJ[1]].toString();
                JJ[gJ[2]] = "";
                for (let cJ = gJ[1]; cJ < ZJ.length; cJ += gJ[70]) {
                  let eJ = Number(ZJ.substr(cJ, gJ[70]));
                  eJ <= 30 ? (JJ[gJ[2]] += String.fromCharCode(Number(ZJ.substr(cJ, gJ[15]))), cJ++) : JJ[gJ[2]] += String.fromCharCode(eJ)
                }
                return JJ[gJ[2]]
              }
            }, module.exports = JJ[gJ[4]])
          }
          dJ(172) in jJ && KJ(), YJ *= SJ
        }
        MJ > YJ && (MJ = YJ), vJ(sJ()[dJ(173)](iJ, iJ, MJ), JJ[gJ[71]][dJ(174) + dJ(175)](iJ))
      }
      JJ[gJ[71]][ZJ(176) + gJ[107]] = JJ[gJ[70]][ZJ(177) + ZJ(gJ[49]) + gJ[107]] * (FJ ? eJ : WJ)
    }
  },
  39156: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      h: () => PJ
    });
    var eJ = cJ(39158),
      sJ = cJ(2040);
    const nJ = 2,
      WJ = 1,
      PJ = {
        RP: 1,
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

    function xJ(JJ, ZJ, cJ, PJ, xJ, FJ, iJ) {
      if (xJ.speed) return (0, eJ.d)(ZJ, cJ, PJ, xJ, FJ, iJ, JJ), void(xJ.ticksToReachMaxIdleFriction = nJ);
      const hJ = PJ.isOnGround(),
        SJ = ZJ.bloxd.getSyncedClientOptions(ZJ.bloxd.getPlayerReader(cJ)),
        RJ = null === SJ ? ZJ.bloxd.getClientPredictedOption(cJ, "groundFrictionScale") : SJ.groundFrictionScale,
        CJ = null === SJ ? ZJ.bloxd.getClientPredictedOption(cJ, "airFrictionScale") : SJ.airFrictionScale,
        tJ = hJ ? RJ : CJ,
        gJ = Math.max(WJ, tJ),
        pJ = xJ.ticksToReachMaxIdleFriction / nJ,
        qJ = (0, sJ.w)(gJ, tJ, pJ);
      FJ.friction = JJ.standingFriction * ((null === SJ ? ZJ.bloxd.getClientPredictedOption(cJ, "airMomentumConservation") : SJ.airMomentumConservation) ? qJ : tJ), xJ.ticksToReachMaxIdleFriction > 0 && xJ.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);