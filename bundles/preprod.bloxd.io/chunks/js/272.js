export const id = 272;
export const ids = [272];
export const modules = {
  41402: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => LV
    });
    var tV = PV(219),
      pV = PV(40541);
    const fV = 1.2,
      IV = {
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
        pg: .5,
        itV: !1
      },
      SV = {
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
        pg: .5,
        itV: !1
      },
      gV = {
        physicsBodyDimensions: {
          width: tV.e.kn,
          height: tV.e.Ln
        },
        hitBoxDimensions: {
          width: tV.e.kn + .4,
          height: tV.e.Ln + .6
        },
        eyeHeight: tV.e.Ln * tV.e.playerEyeToHeightRatio,
        rideHeight: tV.e.Ln - .3,
        pg: .5,
        itV: !1
      },
      jV = {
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
        pg: .5,
        itV: !1
      },
      ZV = {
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
        pg: .5,
        itV: !1
      },
      cV = {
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
        pg: .5,
        itV: !1
      },
      bV = {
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
        pg: .5,
        itV: !1
      },
      kV = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: tV.e.kn,
            height: tV.e.Ln
          },
          hitBoxDimensions: {
            width: tV.e.kn + .4,
            height: tV.e.Ln + .6
          },
          eyeHeight: tV.e.Ln * tV.e.playerEyeToHeightRatio,
          rideHeight: tV.e.Ln - .1,
          pg: pV.h.pg,
          itV: !0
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
        },
        Camel: {
          modelScale: fV,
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
        },
        "Cave Golem": IV,
        "Draugr Zombie": {
          ...gV,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": gV,
        "Frost Golem": IV,
        "Frost Zombie": {
          ...gV,
          defaultPose: "zombie"
        },
        "Frost Skeleton": gV,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: tV.e.kn,
            height: tV.e.Ln
          },
          hitBoxDimensions: {
            width: tV.e.kn + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          pg: .5,
          itV: !1
        },
        Wolf: jV,
        Bear: ZV,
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
          pg: .5,
          itV: !1
        },
        Stag: cV,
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
          pg: .5,
          itV: !1
        },
        Gorilla: bV,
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
          pg: .5,
          itV: !1
        },
        "Draugr Huntress": gV,
        "Magma Golem": IV,
        "Spirit Golem": IV,
        "Spirit Wolf": jV,
        "Spirit Bear": ZV,
        "Spirit Stag": cV,
        "Spirit Gorilla": bV,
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: tV.e.kn,
            height: tV.e.Ln
          },
          hitBoxDimensions: {
            width: tV.e.kn + .4,
            height: tV.e.Ln + .6
          },
          eyeHeight: tV.e.Ln * tV.e.playerEyeToHeightRatio,
          rideHeight: tV.e.Ln - .1,
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: tV.e.kn,
            height: tV.e.Ln
          },
          hitBoxDimensions: {
            width: tV.e.kn + .4,
            height: tV.e.Ln + .6
          },
          eyeHeight: tV.e.Ln * tV.e.playerEyeToHeightRatio,
          rideHeight: tV.e.Ln - .1,
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
        },
        Zombie: {
          ...gV,
          defaultPose: "zombie"
        },
        Skeleton: gV,
        Mummy: {
          ...gV,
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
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
          pg: .5,
          itV: !1
        },
        "Iron Guardian": SV,
        "Gold Guardian": SV,
        "Diamond Guardian": SV,
        "Moonstone Guardian": SV,
        "Iron Goofy Golem": SV,
        "Gold Goofy Golem": SV,
        "Diamond Goofy Golem": SV,
        "Moonstone Goofy Golem": SV,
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
          pg: .5,
          itV: !1
        }
      };

    function LV(VV) {
      return kV[VV]
    }
  },
  39948: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    const tV = {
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
  40543: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(420),
      pV = PV.n(tV),
      fV = PV(2263);
    let IV;
    var SV, gV, jV, ZV, cV, bV, kV, LV, TV;
    const wV = [217, 0, 1, 181, "c", "a", 141, 34, "e", 139, "d", 8, 255, "length", "f", 60, 183, "i", "undefined", void 0, 2, 33, 3, 63, 6, "fromCodePoint", 7, 12, "push", 121, 160, 114, 222, 9, "g", 91, 5, 8191, 88, 13, 14, 4, "h", 244, 11, 109, !1, 80, 152, 40, 170, 188, 229, 169, 99, 200, 27, "b", 65, 105, 115, 116, null, 110, 111, 112, 113, 117, 118, 119, 106, 107, 108, 125, 126, 127, 128, 129, 130, 249, 207, 30, 16, 155, 120, 70, 153, 157, "F", 512, 85, 176, 23, 97, 15, 72, 210, 122, 73, 1023, 31, 18, 137, 32, 24, 10, 19, 64, 202, 65535, 211, "ek", 59, 154, 58, 216, 84, 179, 909522486, 1549556828, 54, 256, 102, 248, 177, 165, 194, 28, 189, 55296, 56319, 56320, 57343, 65536, 2047, 192, 224, 2097151, 240, 100, 193, 22, 25, 17, 39, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 101, 51, 190, 221, !0, "on"];

    function nV(...VV) {
      return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
        for (WV(VV[wV[13]] = wV[2], VV[wV[5]] = '103|^BxqM!@/]X{}b&.4<8pdeWSO*Vc$jzmNahn+Zr)EUR,FTk>97wJ~2(Af#L6"_s`ivolKuG?:Yy=%DgC5QtIPH[;', VV[wV[0]] = "" + (VV[wV[1]] || ""), VV[wV[4]] = VV[wV[0]].length, VV[wV[10]] = [], VV[wV[8]] = wV[1], VV[wV[9]] = wV[1], VV[-wV[7]] = -wV[2]), VV[wV[3]] = wV[1]; VV[wV[3]] < VV[wV[4]]; VV[wV[3]]++)
          if (VV[wV[6]] = VV[wV[5]].indexOf(VV[wV[0]][VV[wV[3]]]), VV[wV[6]] !== -wV[2])
            if (VV[-wV[7]] < wV[1]) VV[-wV[7]] = VV[wV[6]];
            else {
              WV(VV[-wV[7]] += VV[wV[6]] * wV[35], VV[wV[8]] |= VV[-wV[7]] << VV[wV[9]], VV[wV[9]] += (VV[-wV[7]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
              do {
                WV(VV[wV[10]].push(VV[wV[8]] & wV[12]), VV[wV[8]] >>= wV[11], VV[wV[9]] -= wV[11])
              } while (VV[wV[9]] > wV[26]);
              VV[-wV[7]] = -wV[2]
            } return VV[-wV[7]] > -wV[2] && VV[wV[10]].push((VV[wV[8]] | VV[-wV[7]] << VV[wV[9]]) & wV[12]), eV(VV[wV[10]])
      }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
    }

    function eV(...VV) {
      return VV[wV[13]] = wV[2], typeof ZV !== wV[18] && ZV ? (new ZV).decode(new cV(VV[wV[1]])) : typeof bV !== wV[18] && bV ? bV.from(VV[wV[1]]).toString("utf-8") : TV(VV[wV[1]])
    }

    function sV(...VV) {
      if (VV[wV[13]] = wV[22], VV[wV[1]] === function(...VV) {
          return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
            for (WV(VV[wV[13]] = wV[2], VV[wV[32]] = '7HUkfmVrpe[5*!91q]uhAs%l#2.b6O3/Q;"Ga$8^PZ<MnD=F|vzi+d:c_~x@NY}{B?>EJ4)Ww`TK0X,oIjRSCgt&L(y', VV[-wV[30]] = "" + (VV[wV[1]] || ""), VV[wV[22]] = VV[-wV[30]].length, VV[wV[41]] = [], VV[wV[36]] = wV[1], VV[wV[24]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[31]] = wV[1]; VV[wV[31]] < VV[wV[22]]; VV[wV[31]]++)
              if (VV[wV[33]] = VV[wV[32]].indexOf(VV[-wV[30]][VV[wV[31]]]), VV[wV[33]] !== -wV[2])
                if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[33]];
                else {
                  WV(VV[wV[34]] += VV[wV[33]] * wV[35], VV[wV[36]] |= VV[wV[34]] << VV[wV[24]], VV[wV[24]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                  do {
                    WV(VV[wV[41]].push(VV[wV[36]] & wV[12]), VV[wV[36]] >>= wV[11], VV[wV[24]] -= wV[11])
                  } while (VV[wV[24]] > wV[26]);
                  VV[wV[34]] = -wV[2]
                } return VV[wV[34]] > -wV[2] && VV[wV[41]].push((VV[wV[36]] | VV[wV[34]] << VV[wV[24]]) & wV[12]), eV(VV[wV[41]])
          }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
        }(75) + wV[88]) return VV[wV[2]] + VV[wV[20]]
    }

    function YV() {}
    WV(SV = {}, gV = ["Yf/jJw8r$8ulPK^eOd*VGo]lN(_`:nJmLfS:mN].j}|Ca5]<:v#@", "[m.j>QgX/sFe0", "QR5SI=rog}52xB/", "4,zjWZZ]I4*eGa`chTOuG(;7BAgpCogZ", '|"FJa=5X1(~D#a:Sv!=*Am%tN!w`v|EnIGC9C=G(!s;?:|', "G/!OSJoq1(,*jF5rChfwCac7X`Bv!hS)y<,^=?1", "[RL*N=pAcf5yQfwN[1", "ShM!7Ch:Y{Kl%Fj.`daVtzqW}`uj;khhu$zJ_+xlx", '>sMxNLktCJKlESq.+6o>x?#Ak"vlH#4m6sW9b~QmF`roLXL&!Eh@]>&4#{', '^"^BBm/oo4hmGeQ*', "HR7~BTl,~<O9hT1d)EkxjFDe54Die|", "fvL?SZ?ZBX]m|lM4`)fwqa1", "Ixn$~+De0!#`uK_d6!a@a2OV84e96gb<.}|", "O?/jyofXi]ukjO5Oe?*?H(H,C#/s)L`c3J/V%?1", '?sR?S5H6M@D"^OFOovD9Qf1', 'Xv<VyY4F*{!bw#Ipjx~*"~1', "0#;j928Vb(Gw^|!.^J%!r2ZD#20!v}<rI9Vq0#r0", '=25VKog(c.)6/>1aZ<QSLA(X0J?y0bv&Fxe=FvOrU2{u"fD+q"Kx', 'r6pY.6rtj#uig^ArQ$1xO=fr0(VA9C{<B"f?F:5%N!', "0jYB<=~t=2?MAXJN", "}k{~uYAZX6j%Jl.m9(a~`?be]8_*Baqh9!wq/T1epXz$MKH*?1", "$]QBNfMeyM*&YKVdCl#@St<M|]", '"JiyLT$F/&u#wukO~|.uzk>Z3Jm%oXVNPGq7vwrN=f0O}3', "3jQ?@oeem]T~6k;axN[9#%Uch4N$wb;)Dlc!G%Bwv(>G?ntO~69MPz+0", "@dbxB?WF~<`jEC`a<!mO^m1", "3?6*dFh4/6{A+{YSnKb!p", 'nJQwt(|w&"4CSk>ZSmDG7Ql,C!', "QfP!|6x,#/", "^`b=,Lir!{>", "LJ{q,Cpaj(I.;kc)q,4?SZ,.D(L.`kshW,X$RDxcT#4C!aven#n!", 'm|F!`Q@.0#.|fAX<IRKkvTx7T"+TN>$c:$Aj>CIe8_o.pBem2vy^fwU3', '[<8qI>yqff^3dC"&usMx(u`vj`U{nWDZgl?B', "O,iyHnFF4]x3&T^e,mbc~+(VtJOua^*)V?@Ot(OoT]<~H}Y+W#u!gn<ML/iN0", "2fS9U95oMA%^E{Ipi9P!", "Kd:j,v.3tJmTNAH)8VEVRk;6[&rD2}/", "q,o@`w.I{`7", "}.Yy&gb,B", "nJN@&5e3", '[f6^%Y9d(Ao.El0h!v9Mn2PN1([("lq$3(dk|,M,[&|FKS&+r6CwFA}0', "{#!xJCJv8XA/(e_)w|A9dnac(&a`kb5r&j_J.51", 'u/e!FhgV)<vlhhS*"x0OEGs:;<3bCW,S5{*VdFzFo4=}AoHmh!3', "{]@uqIFN^!_00bjhl<+^]", '"hl*56IAf/QB#fl.j?7we(xA*fgWDOXS', "I*QBtt~d2Xj7Wux", "v|g9rF8w18=y`W8NOs3:+G&rBAfjw^=Z<0", "*!Q?Q58F;6O9]|#cDfrOPKfrD]_qGu^e<0", "^Kqz7u/WR`JYKSoWF!T!U2+(#MiNQ|tOO0", "<JiwT95%$85ldO+WGxM=1IvIk}|ut^", "aV>O??8X4!h`kb*VudcYqaJZc.!uxL|E^`GM.(;7p4&:ea}+d,p${", 'b#L*V7,ZL/`yT}+h_vvS7,NF/<o*Y}AaP*`9(+ba]6t"2}<OxJ<@:6K93]', "?6!uSGPr5_cs7Oj.c?.j]?=,HsMvU5;bbK+xpK{a|", '}KuGYY=7u&n*]}=+;sR*WGme,8;V+n?W2vY>Mas9k!$qxgp*"J&jD(JZ%]Z', "Fmqz;(!0", "zvh^5nSek.hGmCfdz}I7zN~dr&e", 'A{;9T"Bqg.wY7b<mO}I*79{AO<bv~{IZw]fwXTxMf<~W0Q7ZZT^?4nU7N]GM0', 'bZnY=a.,i].xoabm0`AybKvx1(="NSheuxjcZ:,.x_P4D|:S)d*@', "K&y?`m@M@<", "8d8?C5:XfMHl(o1)MEM!yRg0", '0Z1xD~U."}$OKlEW', "g$7VT+AIN4P#_|ia@j@9UDhgM@m$N{0$`).O.", "KJ9@4(bM&.u/qCrWq,w*#,%VgJ5}Uf9OL{&J}6Dx;{[yOK@Wqv|VtY1", '~S6q;7[oD.O~kbVa^`~YYae7&]9DgoJrs!p7Xg%X^Ji"0', "P*(9{Tiri]qLq>TmG9:Vf+Og`J[gouprO?mj/TUep4d6WbanLhfjG(.3", "~fgjp>h(U/gg:{unX(sxvw{M{8,ej|(Nj!@uVL:0", '[&K!L+KV>4%p6hZ."sQ?>:T7k((ySkDO=$iVWfFF=feXGah$D6#wy(cc`4^A0', '0`Txsu?xlA1=H}c)%xvS{TCeLwH]g^`a."g91#*_D#&OFAnWI1', "1.<y_THv<_il1", '!kUq4>qPFwqbAgdN"*[9TlM78_Dpvf[bzEIq', "3EB>aJ80", 'M](J#9XWk}s"g^zae}/j)h[t@<W9Wae*tso?om_I)<#2/nxn0^m:]a63', "y*6~zK9qw4~l(e5myviVQK6]#f}ClkY+E?*ywA#.0!", '6&X$+v<7""MLN>`e|?0cOJwV}.R61}cdW!K*UDIDJA4A<|', "Nd39H7D]`}FGWL}O5W?9%6%q(syywkmc8<u!2#IAq", 'E<h@`ubMT}`"KnDS', "X^m9jf)_pAT`DOSN7ZDx]~Y7F}", "|?{`[~@H", "Kn@?L9~<", "c8yn+;Z<", "TB>m>/=U", "$pCq^bOc", "`9n$yg<3", "RABWQ5F1", "ndq!", 'K0B!a"M', "nA4#", "ShjJ;f>3", "DMCOF:av&p391", "0U}HIPB+<iPnG", "$#ZnuEZZ%L)T6", 'a"D4KP@yf?', '"Z*.QlQR~$3C0S]', ")$8nZ)FRvJ>T?=`", "nAkb;.jTA8mo:a]", 'oE`k3L"AtfU8Y[7', ">_s.r{FRi8z=:S]", '2>jt:/V0<#Xk=Y7tJA{OWuIT"BrcHRr', "J#MOUC)=?U9(pa5NRc=k<3aZuJ}(,B7", "EEnP&LrL{QXk0k%s2cc&m3w$Jx5$;/r", "IH$,A3rLOxSqYS:szYaPRL?5y8u/qS]", 'zY,k6hkT"B#(pa5NRczk<3aZb`woyF`', 'nA,k^V&wEx5$9"ydzv1_Y3Erd!}oG', "Ymu!#l1", ".}8@bY]3", "{_ZcxtAD", "__T7", "`#HM3lm", "f_Wqr>FD", "}_[`A`RD", "%(Wq)Q]D", "&.dqR", "f_WqA`RD", "%(w7{<dD", "F:gp&tfD", "<%g&&QFD", "lCB&NqfD", "=Ct`qiRD", "c(q0VW#D", "U:Zc2<RD", "&vt`3q8u", "$ee&?", "|_w7", "T_W0Y", ":.U&|", "cO!Cw]XD", "B3PM?", "U:C&/SjD", "&MCp|tm", "U:C&?Q{D", "%(g&)`.u", "c(I&a<OD", "|vt`3qm", "q42Ubags", "cK)b", "ao%p6Z3g5R*zZACZ", "xi1b(Z~KLVr2{G|P", "gi39tPZgTb5U8ALZ", 'a~"t4]=KV(j02A:L', "U5@z&</(30ee^kb", "vI(a~qOV", "^0$y,;ih", "l/Al1#pF", "&IsGt", "B|6$9ehF", "l/AlM:Nm", "XW6=E", "QKwn{0$3{8klNo", ";;/|tQ0l6<S7k0", "t^oM=^0{,iS2zV", "=jYr@rpN+{z}W[", "457$(9v+4Lm}?W", "`Qiz`EYG$Mn", "QGSb", "Mi,V", "tH|D", "#&,V", ":3.+0a@c", "[6jof", "hpzD", "}g.b", "[3Ip", "x_dqQi:D", "uoy7X$LD", "{Al`iiAD", "IMzp", "+:PM", "=.C&+W#D", "B0zp", "{.z&>`dD", ".vP/.<jD", "N=R7<iRD", "!#l[a<m", "ZvpBZ]nD", "K(|R", "F#QuEHJibX_+H&WHm7AR3Ha(`B", 'Y>;N"ag5sR3a1g4mo+gD.1_AyB', "Vq.D.Jw&2eY|b*>L;mwuFdLfRm", "L4*/7vIu", '@G"!~Oqg', "H&BH)s?g", "2WU+1", "H&BH{a8N", '/F"E;', "[ZzT4L5(4vb}rLjB", "xl<=n$trYbL)Hb[~", "KM8S{]$w6KIIk:lo", "9l0)4Q.zI/}`:DMl", ")Bi]^Rig^*4QvQx", "{.z&XG(D", "@1is", 'slSmO",B', "%(Y[9$k", "J,yWp6Sm", "{ei9C4)m", "L>C4R~<m", "o1.sENI", "8:k1rb+l", "6.Act", "SCt`qiRD", "{.z&Iq^D"]), WV(jV = function(...VV) {
      WV(VV[wV[13]] = wV[1], VV[wV[8]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], VV[wV[14]] = wV[19], VV[-wV[15]] = []);
      try {
        WV(VV[wV[14]] = Object, VV[-wV[15]][wV[28]]("".__proto__.constructor.name))
      } catch (gV) {}
      VV: for (VV[-wV[16]] = wV[1]; VV[-wV[16]] < VV[wV[8]][wV[13]]; VV[-wV[16]]++) try {
        for (VV[wV[14]] = VV[wV[8]][VV[-wV[16]]](), VV[wV[17]] = wV[1]; VV[wV[17]] < VV[-wV[15]][wV[13]]; VV[wV[17]]++)
          if (typeof VV[wV[14]][VV[-wV[15]][VV[wV[17]]]] === wV[18]) continue VV;
        return VV[wV[14]]
      } catch (gV) {}
      return VV[wV[14]] || this
    }() || {}, ZV = jV.TextDecoder, cV = jV.Uint8Array, bV = jV.Vc, kV = jV.String || String, LV = jV.Array || Array, TV = function(...VV) {
      return WV(VV[wV[13]] = wV[1], VV[wV[5]] = new LV(wV[76]), VV[-wV[29]] = kV[wV[25]] || kV.fromCharCode, VV[wV[20]] = []),
        function(...XV) {
          for (WV(XV[wV[13]] = wV[2], XV[wV[5]] = wV[19], XV[wV[20]] = wV[19], XV[wV[22]] = XV[wV[1]][wV[13]], VV[wV[20]][wV[13]] = wV[1]), XV[wV[21]] = wV[1]; XV[wV[21]] < XV[wV[22]];) WV(XV[wV[20]] = XV[wV[1]][XV[wV[21]]++], XV[wV[20]] <= wV[75] ? XV[wV[5]] = XV[wV[20]] : XV[wV[20]] <= 223 ? XV[wV[5]] = (XV[wV[20]] & wV[100]) << wV[24] | XV[wV[1]][XV[wV[21]]++] & wV[23] : XV[wV[20]] <= 239 ? XV[wV[5]] = (XV[wV[20]] & wV[94]) << wV[27] | (XV[wV[1]][XV[wV[21]]++] & wV[23]) << wV[24] | XV[wV[1]][XV[wV[21]]++] & wV[23] : kV[wV[25]] ? XV[wV[5]] = (XV[wV[20]] & wV[26]) << wV[101] | (XV[wV[1]][XV[wV[21]]++] & wV[23]) << wV[27] | (XV[wV[1]][XV[wV[21]]++] & wV[23]) << wV[24] | XV[wV[1]][XV[wV[21]]++] & wV[23] : (XV[wV[5]] = wV[23], XV[wV[21]] += wV[22]), VV[wV[20]][wV[28]](VV[wV[5]][XV[wV[5]]] || (VV[wV[5]][XV[wV[5]]] = VV[-wV[29]](XV[wV[5]]))));
          return VV[wV[20]].join("")
        }
    }());
    const UV = pV()[nV(wV[47])](),
      CV = pV()[nV(wV[47])](),
      lV = pV()[nV(wV[47])](),
      EV = pV()[nV(wV[47])](),
      OV = pV()[nV(wV[47])](),
      FV = pV()[nV(wV[47])](),
      KV = pV()[nV(wV[47])](),
      rV = (...VV) => {
        function XV(...VV) {
          return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
            for (WV(VV[wV[13]] = wV[2], VV[wV[2]] = 'Mu1<@+3:!0#[~vwyz2esH4cf;YPn^EahWmFkLR7}|XrAZ&_Q*{$BxgjV,=U]t8S?KIDN5J9"bpdC6(T>Oi%q/l.`oG)', VV[wV[20]] = "" + (VV[wV[1]] || ""), VV[wV[48]] = VV[wV[20]].length, VV[wV[41]] = [], VV[wV[36]] = wV[1], VV[wV[49]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[11]] = wV[1]; VV[wV[11]] < VV[wV[48]]; VV[wV[11]]++)
              if (VV[wV[17]] = VV[wV[2]].indexOf(VV[wV[20]][VV[wV[11]]]), VV[wV[17]] !== -wV[2])
                if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[17]];
                else {
                  WV(VV[wV[34]] += VV[wV[17]] * wV[35], VV[wV[36]] |= VV[wV[34]] << VV[wV[49]], VV[wV[49]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                  do {
                    WV(VV[wV[41]].push(VV[wV[36]] & wV[12]), VV[wV[36]] >>= wV[11], VV[wV[49]] -= wV[11])
                  } while (VV[wV[49]] > wV[26]);
                  VV[wV[34]] = -wV[2]
                } return VV[wV[34]] > -wV[2] && VV[wV[41]].push((VV[wV[36]] | VV[wV[34]] << VV[wV[49]]) & wV[12]), eV(VV[wV[41]])
          }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
        }
        VV[wV[13]] = wV[22];
        const PV = FV;
        return pV()[XV(81) + XV(82)](PV, VV[wV[20]]), pV()[XV(83)](VV[wV[1]], PV, pV()[XV(wV[116])](PV, VV[wV[2]]))
      };

    function WV() {
      WV = function() {}
    }
    IV = (VV, XV, PV, tV, IV, jV, ZV, cV) => {
      function bV(...VV) {
        return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
          for (WV(VV[wV[13]] = wV[2], VV[wV[52]] = 'muDeoTZEpM7KAJ}_j6fYdwhx^?:BRr|[&2#U{=F;(ab.V%X+LG]CnyOc1vkI3sN*P4~gWSltH/08`qQ,<i$z5>9@")!', VV[wV[20]] = "" + (VV[wV[1]] || ""), VV[-wV[51]] = VV[wV[20]].length, VV[wV[10]] = [], VV[wV[8]] = wV[1], VV[wV[24]] = wV[1], VV[wV[26]] = -wV[2]), VV[wV[50]] = wV[1]; VV[wV[50]] < VV[-wV[51]]; VV[wV[50]]++)
            if (VV[-wV[53]] = VV[wV[52]].indexOf(VV[wV[20]][VV[wV[50]]]), VV[-wV[53]] !== -wV[2])
              if (VV[wV[26]] < wV[1]) VV[wV[26]] = VV[-wV[53]];
              else {
                WV(VV[wV[26]] += VV[-wV[53]] * wV[35], VV[wV[8]] |= VV[wV[26]] << VV[wV[24]], VV[wV[24]] += (VV[wV[26]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                do {
                  WV(VV[wV[10]].push(VV[wV[8]] & wV[12]), VV[wV[8]] >>= wV[11], VV[wV[24]] -= wV[11])
                } while (VV[wV[24]] > wV[26]);
                VV[wV[26]] = -wV[2]
              } return VV[wV[26]] > -wV[2] && VV[wV[10]].push((VV[wV[8]] | VV[wV[26]] << VV[wV[24]]) & wV[12]), eV(VV[wV[10]])
        }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
      }
      nV(wV[90]) + "5" in YV && function(...VV) {
        function XV(...VV) {
          for (WV(VV[wV[13]] = wV[2], VV[wV[2]] = 'G60_a]r`b!iM7Ss>dx%?Wf)ARHO&32,.tgN"hYVDup|{*:(5ck~T8nzJEoF#UBQ$LCXjeq=P[vZ^4lK+/I@9;wy}1<m', VV[wV[54]] = "" + (VV[wV[1]] || ""), VV[wV[4]] = VV[wV[54]].length, VV[-wV[56]] = [], VV[wV[8]] = wV[1], VV[-wV[55]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[42]] = wV[1]; VV[wV[42]] < VV[wV[4]]; VV[wV[42]]++)
            if (VV[wV[33]] = VV[wV[2]].indexOf(VV[wV[54]][VV[wV[42]]]), VV[wV[33]] !== -wV[2])
              if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[33]];
              else {
                WV(VV[wV[34]] += VV[wV[33]] * wV[35], VV[wV[8]] |= VV[wV[34]] << VV[-wV[55]], VV[-wV[55]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                do {
                  WV(VV[-wV[56]].push(VV[wV[8]] & wV[12]), VV[wV[8]] >>= wV[11], VV[-wV[55]] -= wV[11])
                } while (VV[-wV[55]] > wV[26]);
                VV[wV[34]] = -wV[2]
              } return VV[wV[34]] > -wV[2] && VV[-wV[56]].push((VV[wV[8]] | VV[wV[34]] << VV[-wV[55]]) & wV[12]), eV(VV[-wV[56]])
        }

        function PV(...VV) {
          return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = XV(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
        }
        VV[wV[13]] = wV[1], WV(VV[wV[57]] = nV(86) + PV(87) + PV(wV[38]) + PV(89), VV[wV[58]] = PV(90) + PV(wV[35]) + PV(92) + PV(93) + PV(94) + "?", VV[wV[20]] = PV(95) + PV(96) + PV(wV[93]) + PV(98) + PV(wV[54]) + PV(wV[139]), VV[wV[57]].match(VV[wV[58]] + VV[wV[20]]))
      }();
      const kV = VV[nV(wV[219])][nV(wV[122]) + bV(103) + bV(104)](XV);
      let LV = VV[bV(wV[59])][bV(wV[70]) + bV(wV[71]) + bV(wV[72]) + bV(wV[45])](kV);
      const TV = LV === wV[62] ? VV[bV(wV[59])][bV(wV[63]) + bV(wV[64]) + bV(wV[65]) + bV(wV[66])](XV, bV(wV[31]) + bV(wV[60]) + bV(wV[61]) + wV[8]) : LV[bV(wV[31]) + bV(wV[60]) + bV(wV[61]) + wV[8]],
        FV = LV === wV[62] ? VV[bV(wV[59])][bV(wV[63]) + bV(wV[64]) + bV(wV[65]) + bV(wV[66])](XV, bV(wV[67]) + bV(wV[68]) + bV(wV[69])) : LV[bV(wV[67]) + bV(wV[68]) + bV(wV[69])];
      WV(pV()[bV(wV[84])](UV, wV[1], wV[1], jV), pV().fw(UV, UV, pV()[bV(wV[29])], tV.heading), pV()[bV(wV[97])](KV, IV.sw), KV[wV[2]] = wV[1]);
      const dV = PV[bV(123) + bV(124)]();
      LV = VV[bV(wV[59])][bV(wV[70]) + bV(wV[71]) + bV(wV[72]) + bV(wV[45])](kV);
      let aV = LV === wV[62] ? VV[bV(wV[59])][bV(wV[63]) + bV(wV[64]) + bV(wV[65]) + bV(wV[66])](XV, bV(wV[73]) + bV(wV[74])) : LV[bV(wV[73]) + bV(wV[74])];
      if (!dV && pV()[wV[111]](KV) && (LV === wV[62] ? VV[bV(wV[59])][bV(wV[63]) + bV(wV[64]) + bV(wV[65]) + bV(wV[66])](XV, bV(wV[75]) + bV(wV[76]) + bV(wV[77]) + bV(wV[78])) : LV[bV(wV[75]) + bV(wV[76]) + bV(wV[77]) + bV(wV[78])])) {
        function BV(...VV) {
          for (WV(VV[wV[13]] = wV[2], VV[wV[5]] = '5hsopnKXbVDBgAliLxRYq|dM"`&tN}fQ^jZP;<]u3JkHvWT#0921mz!(68+SG_@c,{?)>*~yU74.=Ee%Carw$F:I/[O', VV[wV[57]] = "" + (VV[wV[1]] || ""), VV[wV[22]] = VV[wV[57]].length, VV[-wV[79]] = [], VV[wV[36]] = wV[1], VV[wV[14]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[42]] = wV[1]; VV[wV[42]] < VV[wV[22]]; VV[wV[42]]++)
            if (VV[wV[33]] = VV[wV[5]].indexOf(VV[wV[57]][VV[wV[42]]]), VV[wV[33]] !== -wV[2])
              if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[33]];
              else {
                WV(VV[wV[34]] += VV[wV[33]] * wV[35], VV[wV[36]] |= VV[wV[34]] << VV[wV[14]], VV[wV[14]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                do {
                  WV(VV[-wV[79]].push(VV[wV[36]] & wV[12]), VV[wV[36]] >>= wV[11], VV[wV[14]] -= wV[11])
                } while (VV[wV[14]] > wV[26]);
                VV[wV[34]] = -wV[2]
              } return VV[wV[34]] > -wV[2] && VV[-wV[79]].push((VV[wV[36]] | VV[wV[34]] << VV[wV[14]]) & wV[12]), eV(VV[-wV[79]])
        }

        function QV(...VV) {
          return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = BV(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
        }

        function oV(...VV) {
          WV(VV[wV[13]] = wV[1], VV[wV[110]] = function(...VV) {
            function XV(...VV) {
              return VV[wV[13]] = wV[20], fV(tV(IV(VV[wV[1]]), IV(VV[wV[2]])))
            }

            function PV(...VV) {
              return VV[wV[13]] = wV[22],
                function(...VV) {
                  var XV, PV, tV, pV;
                  for (WV(VV[wV[13]] = wV[20], VV[wV[98]] = VV[wV[2]].length, VV[wV[22]] = Array()), VV[wV[41]] = Array(Math.ceil(VV[wV[1]].length / wV[20])), XV = wV[1]; XV < VV[wV[41]].length; XV++) VV[wV[41]][XV] = VV[wV[1]].charCodeAt(XV * wV[20]) << wV[11] | VV[wV[1]].charCodeAt(XV * wV[20] + wV[2]);
                  for (; VV[wV[41]].length > wV[1];) {
                    for (WV(pV = Array(), tV = wV[1]), XV = wV[1]; XV < VV[wV[41]].length; XV++) WV(tV = (tV << wV[82]) + VV[wV[41]][XV], PV = Math.floor(tV / VV[wV[98]]), tV -= PV * VV[wV[98]]), (pV.length > wV[1] || PV > wV[1]) && (pV[pV.length] = PV);
                    WV(VV[wV[22]][VV[wV[22]].length] = tV, VV[wV[41]] = pV)
                  }
                  for (VV[wV[36]] = "", XV = VV[wV[22]].length - wV[2]; XV >= wV[1]; XV--) VV[wV[36]] += VV[wV[2]].charAt(VV[wV[22]][XV]);
                  for (VV[wV[24]] = Math.ceil(VV[wV[1]].length * wV[11] / (Math.log(VV[wV[2]].length) / Math.log(wV[20]))), XV = VV[wV[36]].length; XV < VV[wV[24]]; XV++) VV[wV[36]] = VV[wV[2]][wV[1]] + VV[wV[36]];
                  return VV[wV[36]]
                }(tV(IV(VV[wV[1]]), IV(VV[wV[2]])), VV[wV[20]])
            }

            function tV(...VV) {
              VV[wV[13]] = wV[20], VV[wV[5]] = jV(VV[wV[1]]), VV[wV[5]].length > wV[82] && (VV[wV[5]] = CV(VV[wV[5]], VV[wV[1]].length * wV[11]));
              var XV = Array(wV[82]),
                PV = Array(wV[82]);
              for (VV[wV[57]] = wV[1]; VV[wV[57]] < wV[82]; VV[wV[57]]++) WV(XV[VV[wV[57]]] = VV[wV[5]][VV[wV[57]]] ^ wV[118], PV[VV[wV[57]]] = VV[wV[5]][VV[wV[57]]] ^ wV[119]);
              return VV[wV[41]] = CV(XV.concat(jV(VV[wV[2]])), wV[89] + VV[wV[2]].length * wV[11]), ZV(CV(PV.concat(VV[wV[41]]), sV(function(...VV) {
                return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
                  for (WV(VV[wV[13]] = wV[2], VV[wV[86]] = '7VJgiNDWct~pjY<T"`l|X/FuZSQ&RCeKL51_:sMbrBP)^9#3vz4H}E0;{q?Oo!h([Iw6fxyn,a]@2.>U8dm%A$kG*=+', VV[wV[84]] = "" + (VV[wV[1]] || ""), VV[wV[85]] = VV[wV[84]].length, VV[wV[10]] = [], VV[wV[36]] = wV[1], VV[-wV[87]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[42]] = wV[1]; VV[wV[42]] < VV[wV[85]]; VV[wV[42]]++)
                    if (VV[wV[17]] = VV[wV[86]].indexOf(VV[wV[84]][VV[wV[42]]]), VV[wV[17]] !== -wV[2])
                      if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[17]];
                      else {
                        WV(VV[wV[34]] += VV[wV[17]] * wV[35], VV[wV[36]] |= VV[wV[34]] << VV[-wV[87]], VV[-wV[87]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                        do {
                          WV(VV[wV[10]].push(VV[wV[36]] & wV[12]), VV[wV[36]] >>= wV[11], VV[-wV[87]] -= wV[11])
                        } while (VV[-wV[87]] > wV[26]);
                        VV[wV[34]] = -wV[2]
                      } return VV[wV[34]] > -wV[2] && VV[wV[10]].push((VV[wV[36]] | VV[wV[34]] << VV[-wV[87]]) & wV[12]), eV(VV[wV[10]])
                }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
              }(138) + wV[88], wV[89], wV[121])))
            }

            function pV(...XV) {
              function tV(...VV) {
                return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
                  for (WV(VV[wV[13]] = wV[2], VV[-wV[92]] = '<FmObLJDrsaIWCNhntYTqSZcPEglfiRXBVMdeUojAp;k~#^K|HQGz=,+485*2.!y9/(0:>`$uv_7[%}1w@3x6])?"{&', VV[wV[57]] = "" + (VV[wV[1]] || ""), VV[-wV[91]] = VV[wV[57]].length, VV[wV[41]] = [], VV[-wV[90]] = wV[1], VV[wV[60]] = wV[1], VV[wV[26]] = -wV[2]), VV[wV[42]] = wV[1]; VV[wV[42]] < VV[-wV[91]]; VV[wV[42]]++)
                    if (VV[wV[17]] = VV[-wV[92]].indexOf(VV[wV[57]][VV[wV[42]]]), VV[wV[17]] !== -wV[2])
                      if (VV[wV[26]] < wV[1]) VV[wV[26]] = VV[wV[17]];
                      else {
                        WV(VV[wV[26]] += VV[wV[17]] * wV[35], VV[-wV[90]] |= VV[wV[26]] << VV[wV[60]], VV[wV[60]] += (VV[wV[26]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                        do {
                          WV(VV[wV[41]].push(VV[-wV[90]] & wV[12]), VV[-wV[90]] >>= wV[11], VV[wV[60]] -= wV[11])
                        } while (VV[wV[60]] > wV[26]);
                        VV[wV[26]] = -wV[2]
                      } return VV[wV[26]] > -wV[2] && VV[wV[41]].push((VV[-wV[90]] | VV[wV[26]] << VV[wV[60]]) & wV[12]), eV(VV[wV[41]])
                }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
              }
              XV[wV[13]] = wV[2];
              try {
                VV[wV[57]]
              } catch (PV) {
                VV[wV[57]] = wV[1]
              }
              for (WV(XV[wV[2]] = VV[wV[57]] ? QV(wV[9]) + tV(140) + tV(wV[6]) : tV(142) + tV(143) + tV(144), XV[-wV[93]] = "", XV[-wV[69]] = wV[19]), XV[wV[41]] = wV[1]; XV[wV[41]] < XV[wV[1]].length; XV[wV[41]]++) WV(XV[-wV[69]] = XV[wV[1]].charCodeAt(XV[wV[41]]), XV[-wV[93]] += XV[wV[2]].charAt(XV[-wV[69]] >>> wV[41] & wV[94]) + XV[wV[2]].charAt(XV[-wV[69]] & wV[94]));
              return XV[-wV[93]]
            }

            function fV(...XV) {
              function tV(...VV) {
                return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
                  for (WV(VV[wV[13]] = wV[2], VV[-wV[95]] = 'S(W0V[Kf)xHucl<p&m?{qL@nAvjDFB7hIy.g/;EUeR=tCPO"4z_GM+2$Q5]6,ai1JZ>~^}T3k:|`rsoYbN#*9dw%X8!', VV[wV[20]] = "" + (VV[wV[1]] || ""), VV[wV[4]] = VV[wV[20]].length, VV[wV[41]] = [], VV[wV[32]] = wV[1], VV[-wV[96]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[42]] = wV[1]; VV[wV[42]] < VV[wV[4]]; VV[wV[42]]++)
                    if (VV[wV[33]] = VV[-wV[95]].indexOf(VV[wV[20]][VV[wV[42]]]), VV[wV[33]] !== -wV[2])
                      if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[33]];
                      else {
                        WV(VV[wV[34]] += VV[wV[33]] * wV[35], VV[wV[32]] |= VV[wV[34]] << VV[-wV[96]], VV[-wV[96]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                        do {
                          WV(VV[wV[41]].push(VV[wV[32]] & wV[12]), VV[wV[32]] >>= wV[11], VV[-wV[96]] -= wV[11])
                        } while (VV[-wV[96]] > wV[26]);
                        VV[wV[34]] = -wV[2]
                      } return VV[wV[34]] > -wV[2] && VV[wV[41]].push((VV[wV[32]] | VV[wV[34]] << VV[-wV[96]]) & wV[12]), eV(VV[wV[41]])
                }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
              }
              XV[wV[13]] = wV[2];
              try {
                VV[wV[32]]
              } catch (PV) {
                VV[wV[32]] = ""
              }
              for (WV(XV[wV[5]] = QV(145) + tV(146) + tV(147) + tV(148) + tV(149) + tV(150), XV[wV[57]] = "", XV[wV[22]] = XV[wV[1]].length), XV[wV[41]] = wV[1]; XV[wV[41]] < XV[wV[22]]; XV[wV[41]] += wV[22])
                for (XV[wV[8]] = XV[wV[1]].charCodeAt(XV[wV[41]]) << wV[82] | (XV[wV[41]] + wV[2] < XV[wV[22]] ? XV[wV[1]].charCodeAt(XV[wV[41]] + wV[2]) << wV[11] : wV[1]) | (XV[wV[41]] + wV[20] < XV[wV[22]] ? XV[wV[1]].charCodeAt(XV[wV[41]] + wV[20]) : wV[1]), XV[-wV[97]] = wV[1]; XV[-wV[97]] < wV[41]; XV[-wV[97]]++) XV[wV[41]] * wV[11] + XV[-wV[97]] * wV[24] > XV[wV[1]].length * wV[11] ? XV[wV[57]] += VV[wV[32]] : XV[wV[57]] += XV[wV[5]].charAt(XV[wV[8]] >>> wV[24] * (wV[22] - XV[-wV[97]]) & wV[23]);
              return XV[wV[57]]
            }

            function IV(...VV) {
              var XV, PV;
              for (WV(VV[wV[13]] = wV[2], VV[wV[5]] = "", VV[-wV[72]] = -wV[2]); ++VV[-wV[72]] < VV[wV[1]].length;) WV(XV = VV[wV[1]].charCodeAt(VV[-wV[72]]), PV = VV[-wV[72]] + wV[2] < VV[wV[1]].length ? VV[wV[1]].charCodeAt(VV[-wV[72]] + wV[2]) : wV[1]), wV[129] <= XV && XV <= wV[130] && wV[131] <= PV && PV <= wV[132] && WV(XV = wV[133] + ((XV & wV[99]) << wV[105]) + (PV & wV[99]), VV[-wV[72]]++), XV <= wV[75] ? VV[wV[5]] += String.fromCharCode(XV) : XV <= wV[134] ? VV[wV[5]] += String.fromCharCode(wV[135] | XV >>> wV[24] & wV[100], wV[76] | XV & wV[23]) : XV <= wV[109] ? VV[wV[5]] += String.fromCharCode(wV[136] | XV >>> wV[27] & wV[94], wV[76] | XV >>> wV[24] & wV[23], wV[76] | XV & wV[23]) : XV <= wV[137] && (VV[wV[5]] += String.fromCharCode(wV[138] | XV >>> wV[101] & wV[26], wV[76] | XV >>> wV[27] & wV[23], wV[76] | XV >>> wV[24] & wV[23], wV[76] | XV & wV[23]));
              return VV[wV[5]]
            }

            function jV(...VV) {
              for (WV(VV[wV[13]] = wV[2], VV[wV[2]] = Array(VV[wV[1]].length >> wV[20])), VV[wV[57]] = wV[1]; VV[wV[57]] < VV[wV[2]].length; VV[wV[57]]++) VV[wV[2]][VV[wV[57]]] = wV[1];
              for (VV[wV[57]] = wV[1]; VV[wV[57]] < VV[wV[1]].length * wV[11]; VV[wV[57]] += wV[11]) VV[wV[2]][VV[wV[57]] >> wV[36]] |= (VV[wV[1]].charCodeAt(VV[wV[57]] / wV[11]) & wV[12]) << wV[104] - VV[wV[57]] % wV[103];
              return VV[wV[2]]
            }

            function ZV(...VV) {
              for (WV(VV[wV[13]] = wV[2], VV[wV[5]] = ""), VV[wV[103]] = wV[1]; VV[wV[103]] < VV[wV[1]].length * wV[103]; VV[wV[103]] += wV[11]) VV[wV[5]] += String.fromCharCode(VV[wV[1]][VV[wV[103]] >> wV[36]] >>> wV[104] - VV[wV[103]] % wV[103] & wV[12]);
              return VV[wV[5]]
            }

            function cV(...VV) {
              return VV[wV[13]] = wV[20], VV[wV[1]] >>> VV[wV[2]] | VV[wV[1]] << wV[103] - VV[wV[2]]
            }

            function bV(...VV) {
              return VV[wV[13]] = wV[20], VV[wV[1]] >>> VV[wV[2]]
            }

            function kV(...VV) {
              return VV[wV[13]] = wV[22], VV[wV[1]] & VV[wV[2]] ^ ~VV[wV[1]] & VV[wV[20]]
            }

            function LV(...VV) {
              return VV[wV[13]] = wV[22], VV[wV[1]] & VV[wV[2]] ^ VV[wV[1]] & VV[wV[20]] ^ VV[wV[2]] & VV[wV[20]]
            }

            function TV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[20]) ^ cV(VV[wV[1]], wV[39]) ^ cV(VV[wV[1]], wV[141])
            }

            function nV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[24]) ^ cV(VV[wV[1]], wV[44]) ^ cV(VV[wV[1]], wV[142])
            }

            function YV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[26]) ^ cV(VV[wV[1]], wV[101]) ^ bV(VV[wV[1]], wV[22])
            }

            function UV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[143]) ^ cV(VV[wV[1]], wV[106]) ^ bV(VV[wV[1]], wV[105])
            }

            function CV(...XV) {
              var PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, eV;
              for (WV(XV[wV[13]] = wV[20], XV[wV[20]] = new Array(wV[211], -wV[212], wV[213], -wV[214], wV[215], -wV[216], wV[217], wV[218]), XV[wV[22]] = new Array(wV[107])), WV(XV[wV[1]][XV[wV[2]] >> wV[36]] |= wV[76] << wV[104] - XV[wV[2]] % wV[103], XV[wV[1]][(XV[wV[2]] + wV[107] >> wV[33] << wV[41]) + wV[94]] = XV[wV[2]]), ZV = wV[1]; ZV < XV[wV[1]].length; ZV += wV[82]) {
                for (WV(PV = XV[wV[20]][wV[1]], tV = XV[wV[20]][wV[2]], pV = XV[wV[20]][wV[20]], fV = XV[wV[20]][wV[22]], IV = XV[wV[20]][wV[41]], SV = XV[wV[20]][wV[36]], gV = XV[wV[20]][wV[24]], jV = XV[wV[20]][wV[26]]), cV = wV[1]; cV < wV[107]; cV++) WV(cV < wV[82] ? XV[wV[22]][cV] = XV[wV[1]][cV + ZV] : XV[wV[22]][cV] = lV(lV(lV(UV(XV[wV[22]][cV - wV[20]]), XV[wV[22]][cV - wV[26]]), YV(XV[wV[22]][cV - wV[94]])), XV[wV[22]][cV - wV[82]]), bV = lV(lV(lV(lV(jV, nV(IV)), kV(IV, SV, gV)), VV[wV[108]][cV]), XV[wV[22]][cV]), eV = lV(TV(PV), LV(PV, tV, pV)), jV = gV, gV = SV, SV = IV, IV = lV(fV, bV), fV = pV, pV = tV, tV = PV, PV = lV(bV, eV));
                WV(XV[wV[20]][wV[1]] = lV(PV, XV[wV[20]][wV[1]]), XV[wV[20]][wV[2]] = lV(tV, XV[wV[20]][wV[2]]), XV[wV[20]][wV[20]] = lV(pV, XV[wV[20]][wV[20]]), XV[wV[20]][wV[22]] = lV(fV, XV[wV[20]][wV[22]]), XV[wV[20]][wV[41]] = lV(IV, XV[wV[20]][wV[41]]), XV[wV[20]][wV[36]] = lV(SV, XV[wV[20]][wV[36]]), XV[wV[20]][wV[24]] = lV(gV, XV[wV[20]][wV[24]]), XV[wV[20]][wV[26]] = lV(jV, XV[wV[20]][wV[26]]))
              }
              return XV[wV[20]]
            }

            function lV(...VV) {
              return WV(VV[wV[13]] = wV[20], VV[wV[20]] = (VV[wV[1]] & wV[109]) + (VV[wV[2]] & wV[109]), VV[wV[22]] = (VV[wV[1]] >> wV[82]) + (VV[wV[2]] >> wV[82]) + (VV[wV[20]] >> wV[82])), VV[wV[22]] << wV[82] | VV[wV[20]] & wV[109]
            }
            return WV(VV[wV[13]] = wV[1], VV[wV[57]] = wV[1], VV[wV[32]] = ""), VV[wV[108]] = new Array(wV[147], wV[148], -wV[149], -wV[150], wV[151], wV[152], -wV[153], -wV[154], -wV[155], wV[156], wV[157], wV[158], wV[159], -wV[160], -wV[161], -wV[162], -wV[163], -wV[164], wV[165], wV[166], wV[167], wV[168], wV[169], wV[170], -wV[171], -wV[172], -wV[173], -wV[174], -wV[175], -wV[176], wV[177], wV[178], wV[179], wV[180], wV[181], wV[182], wV[183], wV[184], -wV[185], -wV[186], -wV[187], -wV[188], -wV[189], -wV[190], -wV[191], -wV[192], -wV[193], wV[194], wV[195], wV[196], wV[197], wV[198], wV[199], wV[200], wV[201], wV[202], wV[203], wV[204], -wV[205], -wV[206], -wV[207], -wV[208], -wV[209], -wV[210]), {
              hex: function(...VV) {
                return VV[wV[13]] = wV[2], pV(function(...VV) {
                  return VV[wV[13]] = wV[2], ZV(CV(jV(VV[wV[1]]), VV[wV[1]].length * wV[11]))
                }(IV(VV[wV[1]])))
              },
              b64: XV,
              any: PV,
              hex_hmac: function(...VV) {
                return VV[wV[13]] = wV[20], pV(tV(IV(VV[wV[1]]), IV(VV[wV[2]])))
              },
              b64_hmac: XV,
              any_hmac: PV
            }
          }(), console.log(VV[wV[110]]))
        }
        QV(131) + "t" in YV && oV(), WV(rV(CV, UV, KV), rV(lV, KV, UV), pV()[QV(151)](EV, KV, lV));
        const hV = pV()[QV(wV[48])](KV),
          qV = pV()[QV(wV[86])](UV, KV) / jV / hV,
          GV = Math[QV(wV[113])](qV, wV[1]) + wV[2];
        if (jV * jV < pV()[wV[111]](lV)) {
          function JV(...VV) {
            for (WV(VV[wV[13]] = wV[2], VV[wV[2]] = '1cZtYj#u9FoBpX/6v=}dQ8?[m)>*f:ri%nC<`;T.3UWMN0^2~lA{+bRJLsG(gzSqK7whe5EOP_V"!a$ykD4],@I|xH&', VV[wV[112]] = "" + (VV[wV[1]] || ""), VV[wV[4]] = VV[wV[112]].length, VV[wV[10]] = [], VV[wV[113]] = wV[1], VV[wV[14]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[11]] = wV[1]; VV[wV[11]] < VV[wV[4]]; VV[wV[11]]++)
              if (VV[wV[33]] = VV[wV[2]].indexOf(VV[wV[112]][VV[wV[11]]]), VV[wV[33]] !== -wV[2])
                if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[33]];
                else {
                  WV(VV[wV[34]] += VV[wV[33]] * wV[35], VV[wV[113]] |= VV[wV[34]] << VV[wV[14]], VV[wV[14]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                  do {
                    WV(VV[wV[10]].push(VV[wV[113]] & wV[12]), VV[wV[113]] >>= wV[11], VV[wV[14]] -= wV[11])
                  } while (VV[wV[14]] > wV[26]);
                  VV[wV[34]] = -wV[2]
                } return VV[wV[34]] > -wV[2] && VV[wV[10]].push((VV[wV[113]] | VV[wV[34]] << VV[wV[14]]) & wV[12]), eV(VV[wV[10]])
          }

          function NV(...VV) {
            return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = JV(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
          }

          function RV(...VV) {
            WV(VV[wV[13]] = wV[1], VV[wV[57]] = function(...XV) {
              return WV(XV[wV[13]] = wV[20], XV[wV[20]] = [], XV[wV[87]] = XV[wV[1]].length, XV[wV[1]].sort(((VV, XV) => VV - XV)), VV[wV[4]](XV[wV[20]], [], wV[1], XV[wV[87]], XV[wV[1]], XV[wV[2]])), XV[wV[20]]
            }, VV[wV[4]] = function(...XV) {
              if (WV(XV[wV[13]] = wV[24], XV[wV[5]] = wV[62]), !(XV[wV[36]] < wV[1])) {
                if (XV[wV[36]] === wV[1]) return XV[wV[1]].push(XV[wV[2]]);
                for (XV[wV[50]] = XV[wV[20]]; XV[wV[50]] < XV[wV[22]] && !(XV[wV[41]][XV[wV[50]]] > XV[wV[36]]); XV[wV[50]]++) XV[wV[50]] > XV[wV[20]] && XV[wV[41]][XV[wV[50]]] === XV[wV[41]][XV[wV[50]] - wV[2]] || WV(XV[wV[5]] = Array.from(XV[wV[2]]), XV[wV[5]].push(XV[wV[41]][XV[wV[50]]]), VV[wV[4]](XV[wV[1]], XV[wV[5]], XV[wV[50]] + wV[2], XV[wV[22]], XV[wV[41]], XV[wV[36]] - XV[wV[41]][XV[wV[50]]]))
              }
            }, console.log(VV[wV[57]]))
          }
          NV(wV[83]) + "V" in YV && RV(), pV()[NV(156)](UV, UV, lV, GV)
        }
        WV(aV = (wV[1], fV.u)(aV, 1, Math[QV(wV[113])](wV[2], Math[QV(wV[87])](wV[1], -qV, wV[2] - hV / jV))), pV()[QV(158)](UV, UV, EV))
      }
      const iV = OV;
      WV(pV()[bV(159)](iV, UV, KV), iV[wV[2]] = wV[1]);
      let zV = pV()[bV(wV[30])](iV);
      dV || (zV *= aV);
      const uV = ZV[bV(161) + bV(162) + bV(163)],
        vV = uV ? Math[bV(164)](uV, zV) : zV;
      pV()[bV(wV[125]) + bV(166)](iV, iV);
      const DV = cV !== wV[62] && cV !== void wV[1] ? cV : ZV[bV(167) + bV(168) + bV(wV[53]) + bV(wV[50])];
      if (vV > wV[1]) {
        function MV(...VV) {
          for (WV(VV[wV[13]] = wV[2], VV[-wV[20]] = 'Ilm`Ba?8s1Wj!y0,"VKX)PA(*teD2JEc9[p}rRSHZf<v^Q:~g+|.;{]_TnC=/F&@o>GU#3xNwdLuq46zkMYiOb$57%h', VV[wV[91]] = "" + (VV[wV[1]] || ""), VV[wV[4]] = VV[wV[91]].length, VV[-wV[115]] = [], VV[wV[114]] = wV[1], VV[wV[14]] = wV[1], VV[wV[26]] = -wV[2]), VV[wV[11]] = wV[1]; VV[wV[11]] < VV[wV[4]]; VV[wV[11]]++)
            if (VV[-wV[50]] = VV[-wV[20]].indexOf(VV[wV[91]][VV[wV[11]]]), VV[-wV[50]] !== -wV[2])
              if (VV[wV[26]] < wV[1]) VV[wV[26]] = VV[-wV[50]];
              else {
                WV(VV[wV[26]] += VV[-wV[50]] * wV[35], VV[wV[114]] |= VV[wV[26]] << VV[wV[14]], VV[wV[14]] += (VV[wV[26]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                do {
                  WV(VV[-wV[115]].push(VV[wV[114]] & wV[12]), VV[wV[114]] >>= wV[11], VV[wV[14]] -= wV[11])
                } while (VV[wV[14]] > wV[26]);
                VV[wV[26]] = -wV[2]
              } return VV[wV[26]] > -wV[2] && VV[-wV[115]].push((VV[wV[114]] | VV[wV[26]] << VV[wV[14]]) & wV[12]), eV(VV[-wV[115]])
        }

        function AV(...VV) {
          return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = MV(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
        }

        function yV(...VV) {
          WV(VV[wV[13]] = wV[1], VV[wV[77]] = function(...VV) {
            function XV(VV, XV) {
              return fV(tV(IV(VV), IV(XV)))
            }

            function PV(...VV) {
              return VV[wV[13]] = wV[22],
                function(...VV) {
                  var XV, PV, tV, pV;
                  for (WV(VV[wV[13]] = wV[20], VV[wV[5]] = VV[wV[2]].length, VV[-wV[128]] = Array()), VV[wV[4]] = Array(Math.ceil(VV[wV[1]].length / wV[20])), XV = wV[1]; XV < VV[wV[4]].length; XV++) VV[wV[4]][XV] = VV[wV[1]].charCodeAt(XV * wV[20]) << wV[11] | VV[wV[1]].charCodeAt(XV * wV[20] + wV[2]);
                  for (; VV[wV[4]].length > wV[1];) {
                    for (WV(pV = Array(), tV = wV[1]), XV = wV[1]; XV < VV[wV[4]].length; XV++) WV(tV = (tV << wV[82]) + VV[wV[4]][XV], PV = Math.floor(tV / VV[wV[5]]), tV -= PV * VV[wV[5]]), (pV.length > wV[1] || PV > wV[1]) && (pV[pV.length] = PV);
                    WV(VV[-wV[128]][VV[-wV[128]].length] = tV, VV[wV[4]] = pV)
                  }
                  for (VV[-wV[15]] = "", XV = VV[-wV[128]].length - wV[2]; XV >= wV[1]; XV--) VV[-wV[15]] += VV[wV[2]].charAt(VV[-wV[128]][XV]);
                  for (VV[wV[24]] = Math.ceil(VV[wV[1]].length * wV[11] / (Math.log(VV[wV[2]].length) / Math.log(wV[20]))), XV = VV[-wV[15]].length; XV < VV[wV[24]]; XV++) VV[-wV[15]] = VV[wV[2]][wV[1]] + VV[-wV[15]];
                  return VV[-wV[15]]
                }(tV(IV(VV[wV[1]]), IV(VV[wV[2]])), VV[wV[20]])
            }

            function tV(...VV) {
              WV(VV[wV[13]] = wV[20], VV[-wV[64]] = jV(VV[wV[1]])), VV[-wV[64]].length > wV[82] && (VV[-wV[64]] = lV(VV[-wV[64]], VV[wV[1]].length * wV[11]));
              var XV = Array(wV[82]),
                PV = Array(wV[82]);
              for (VV[wV[113]] = wV[1]; VV[wV[113]] < wV[82]; VV[wV[113]]++) WV(XV[VV[wV[113]]] = VV[-wV[64]][VV[wV[113]]] ^ wV[118], PV[VV[wV[113]]] = VV[-wV[64]][VV[wV[113]]] ^ wV[119]);
              return VV[wV[120]] = lV(XV.concat(jV(VV[wV[2]])), wV[89] + VV[wV[2]].length * wV[11]), ZV(lV(PV.concat(VV[wV[120]]), sV(bV(wV[91]) + wV[88], wV[89], wV[121])))
            }

            function pV(...XV) {
              function tV(...VV) {
                return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
                  for (WV(VV[wV[13]] = wV[2], VV[-wV[122]] = 'SgNiXoeArUmWFk8qR1>_xht5p;*Hj|I/@f{YO]73B?Lbds6TG<(+QEJCVKZ$lPcD~&.na9#!%[=0wv:)4,z}"u^y`M2', VV[-wV[123]] = "" + (VV[wV[1]] || ""), VV[wV[4]] = VV[-wV[123]].length, VV[-wV[100]] = [], VV[wV[8]] = wV[1], VV[wV[14]] = wV[1], VV[wV[26]] = -wV[2]), VV[-wV[70]] = wV[1]; VV[-wV[70]] < VV[wV[4]]; VV[-wV[70]]++)
                    if (VV[wV[33]] = VV[-wV[122]].indexOf(VV[-wV[123]][VV[-wV[70]]]), VV[wV[33]] !== -wV[2])
                      if (VV[wV[26]] < wV[1]) VV[wV[26]] = VV[wV[33]];
                      else {
                        WV(VV[wV[26]] += VV[wV[33]] * wV[35], VV[wV[8]] |= VV[wV[26]] << VV[wV[14]], VV[wV[14]] += (VV[wV[26]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                        do {
                          WV(VV[-wV[100]].push(VV[wV[8]] & wV[12]), VV[wV[8]] >>= wV[11], VV[wV[14]] -= wV[11])
                        } while (VV[wV[14]] > wV[26]);
                        VV[wV[26]] = -wV[2]
                      } return VV[wV[26]] > -wV[2] && VV[-wV[100]].push((VV[wV[8]] | VV[wV[26]] << VV[wV[14]]) & wV[12]), eV(VV[-wV[100]])
                }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
              }
              XV[wV[13]] = wV[2];
              try {
                VV[-wV[116]]
              } catch (PV) {
                VV[-wV[116]] = wV[1]
              }
              for (WV(XV[wV[2]] = VV[-wV[116]] ? tV(wV[124]) + tV(178) + tV(wV[117]) : tV(wV[124]) + tV(180) + tV(wV[3]), XV[wV[20]] = "", XV[wV[4]] = wV[19]), XV[wV[10]] = wV[1]; XV[wV[10]] < XV[wV[1]].length; XV[wV[10]]++) WV(XV[wV[4]] = XV[wV[1]].charCodeAt(XV[wV[10]]), XV[wV[20]] += XV[wV[2]].charAt(XV[wV[4]] >>> wV[41] & wV[94]) + XV[wV[2]].charAt(XV[wV[4]] & wV[94]));
              return XV[wV[20]]
            }

            function fV(...XV) {
              function tV(...VV) {
                return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = function(...VV) {
                  for (WV(VV[wV[13]] = wV[2], VV[wV[2]] = 'Y}f.@xMJS*1hH;WbD#%?/ae,rz!j{=t~)6g0R9o>Xw+l4G|CB:q<A_V2F$&Iv"pK^5k83y[](usLE7`cQnmNiPZTUOd', VV[wV[57]] = "" + (VV[wV[1]] || ""), VV[wV[22]] = VV[wV[57]].length, VV[wV[10]] = [], VV[wV[36]] = wV[1], VV[-wV[6]] = wV[1], VV[wV[34]] = -wV[2]), VV[-wV[125]] = wV[1]; VV[-wV[125]] < VV[wV[22]]; VV[-wV[125]]++)
                    if (VV[wV[126]] = VV[wV[2]].indexOf(VV[wV[57]][VV[-wV[125]]]), VV[wV[126]] !== -wV[2])
                      if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[126]];
                      else {
                        WV(VV[wV[34]] += VV[wV[126]] * wV[35], VV[wV[36]] |= VV[wV[34]] << VV[-wV[6]], VV[-wV[6]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                        do {
                          WV(VV[wV[10]].push(VV[wV[36]] & wV[12]), VV[wV[36]] >>= wV[11], VV[-wV[6]] -= wV[11])
                        } while (VV[-wV[6]] > wV[26]);
                        VV[wV[34]] = -wV[2]
                      } return VV[wV[34]] > -wV[2] && VV[wV[10]].push((VV[wV[36]] | VV[wV[34]] << VV[-wV[6]]) & wV[12]), eV(VV[wV[10]])
                }(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
              }
              XV[wV[13]] = wV[2];
              try {
                VV[wV[2]]
              } catch (PV) {
                VV[wV[2]] = ""
              }
              for (WV(XV[wV[2]] = bV(182) + tV(wV[16]) + tV(184) + tV(185) + tV(186), XV[wV[57]] = "", XV[wV[22]] = XV[wV[1]].length), XV[wV[41]] = wV[1]; XV[wV[41]] < XV[wV[22]]; XV[wV[41]] += wV[22])
                for (XV[-wV[127]] = XV[wV[1]].charCodeAt(XV[wV[41]]) << wV[82] | (XV[wV[41]] + wV[2] < XV[wV[22]] ? XV[wV[1]].charCodeAt(XV[wV[41]] + wV[2]) << wV[11] : wV[1]) | (XV[wV[41]] + wV[20] < XV[wV[22]] ? XV[wV[1]].charCodeAt(XV[wV[41]] + wV[20]) : wV[1]), XV[wV[14]] = wV[1]; XV[wV[14]] < wV[41]; XV[wV[14]]++) XV[wV[41]] * wV[11] + XV[wV[14]] * wV[24] > XV[wV[1]].length * wV[11] ? XV[wV[57]] += VV[wV[2]] : XV[wV[57]] += XV[wV[2]].charAt(XV[-wV[127]] >>> wV[24] * (wV[22] - XV[wV[14]]) & wV[23]);
              return XV[wV[57]]
            }

            function IV(...VV) {
              var XV, PV;
              for (WV(VV[wV[13]] = wV[2], VV[wV[2]] = "", VV[wV[57]] = -wV[2]); ++VV[wV[57]] < VV[wV[1]].length;) WV(XV = VV[wV[1]].charCodeAt(VV[wV[57]]), PV = VV[wV[57]] + wV[2] < VV[wV[1]].length ? VV[wV[1]].charCodeAt(VV[wV[57]] + wV[2]) : wV[1]), wV[129] <= XV && XV <= wV[130] && wV[131] <= PV && PV <= wV[132] && WV(XV = wV[133] + ((XV & wV[99]) << wV[105]) + (PV & wV[99]), VV[wV[57]]++), XV <= wV[75] ? VV[wV[2]] += String.fromCharCode(XV) : XV <= wV[134] ? VV[wV[2]] += String.fromCharCode(wV[135] | XV >>> wV[24] & wV[100], wV[76] | XV & wV[23]) : XV <= wV[109] ? VV[wV[2]] += String.fromCharCode(wV[136] | XV >>> wV[27] & wV[94], wV[76] | XV >>> wV[24] & wV[23], wV[76] | XV & wV[23]) : XV <= wV[137] && (VV[wV[2]] += String.fromCharCode(wV[138] | XV >>> wV[101] & wV[26], wV[76] | XV >>> wV[27] & wV[23], wV[76] | XV >>> wV[24] & wV[23], wV[76] | XV & wV[23]));
              return VV[wV[2]]
            }

            function jV(...VV) {
              for (WV(VV[wV[13]] = wV[2], VV[-wV[139]] = Array(VV[wV[1]].length >> wV[20])), VV[wV[57]] = wV[1]; VV[wV[57]] < VV[-wV[139]].length; VV[wV[57]]++) VV[-wV[139]][VV[wV[57]]] = wV[1];
              for (VV[wV[57]] = wV[1]; VV[wV[57]] < VV[wV[1]].length * wV[11]; VV[wV[57]] += wV[11]) VV[-wV[139]][VV[wV[57]] >> wV[36]] |= (VV[wV[1]].charCodeAt(VV[wV[57]] / wV[11]) & wV[12]) << wV[104] - VV[wV[57]] % wV[103];
              return VV[-wV[139]]
            }

            function ZV(...VV) {
              for (WV(VV[wV[13]] = wV[2], VV[-wV[140]] = ""), VV[-wV[101]] = wV[1]; VV[-wV[101]] < VV[wV[1]].length * wV[103]; VV[-wV[101]] += wV[11]) VV[-wV[140]] += String.fromCharCode(VV[wV[1]][VV[-wV[101]] >> wV[36]] >>> wV[104] - VV[-wV[101]] % wV[103] & wV[12]);
              return VV[-wV[140]]
            }

            function cV(...VV) {
              return VV[wV[13]] = wV[20], VV[wV[1]] >>> VV[wV[2]] | VV[wV[1]] << wV[103] - VV[wV[2]]
            }

            function kV(...VV) {
              return VV[wV[13]] = wV[20], VV[wV[1]] >>> VV[wV[2]]
            }

            function LV(...VV) {
              return VV[wV[13]] = wV[22], VV[wV[1]] & VV[wV[2]] ^ ~VV[wV[1]] & VV[wV[20]]
            }

            function TV(...VV) {
              return VV[wV[13]] = wV[22], VV[wV[1]] & VV[wV[2]] ^ VV[wV[1]] & VV[wV[20]] ^ VV[wV[2]] & VV[wV[20]]
            }

            function nV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[20]) ^ cV(VV[wV[1]], wV[39]) ^ cV(VV[wV[1]], wV[141])
            }

            function YV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[24]) ^ cV(VV[wV[1]], wV[44]) ^ cV(VV[wV[1]], wV[142])
            }

            function UV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[26]) ^ cV(VV[wV[1]], wV[101]) ^ kV(VV[wV[1]], wV[22])
            }

            function CV(...VV) {
              return VV[wV[13]] = wV[2], cV(VV[wV[1]], wV[143]) ^ cV(VV[wV[1]], wV[106]) ^ kV(VV[wV[1]], wV[105])
            }

            function lV(...XV) {
              var PV, tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV;
              for (WV(XV[wV[13]] = wV[20], XV[wV[77]] = new Array(wV[211], -wV[212], wV[213], -wV[214], wV[215], -wV[216], wV[217], wV[218]), XV[wV[57]] = new Array(wV[107])), WV(XV[wV[1]][XV[wV[2]] >> wV[36]] |= wV[76] << wV[104] - XV[wV[2]] % wV[103], XV[wV[1]][(XV[wV[2]] + wV[107] >> wV[33] << wV[41]) + wV[94]] = XV[wV[2]]), ZV = wV[1]; ZV < XV[wV[1]].length; ZV += wV[82]) {
                for (WV(PV = XV[wV[77]][wV[1]], tV = XV[wV[77]][wV[2]], pV = XV[wV[77]][wV[20]], fV = XV[wV[77]][wV[22]], IV = XV[wV[77]][wV[41]], SV = XV[wV[77]][wV[36]], gV = XV[wV[77]][wV[24]], jV = XV[wV[77]][wV[26]]), cV = wV[1]; cV < wV[107]; cV++) WV(cV < wV[82] ? XV[wV[57]][cV] = XV[wV[1]][cV + ZV] : XV[wV[57]][cV] = EV(EV(EV(CV(XV[wV[57]][cV - wV[20]]), XV[wV[57]][cV - wV[26]]), UV(XV[wV[57]][cV - wV[94]])), XV[wV[57]][cV - wV[82]]), bV = EV(EV(EV(EV(jV, YV(IV)), LV(IV, SV, gV)), VV[wV[69]][cV]), XV[wV[57]][cV]), kV = EV(nV(PV), TV(PV, tV, pV)), jV = gV, gV = SV, SV = IV, IV = EV(fV, bV), fV = pV, pV = tV, tV = PV, PV = EV(bV, kV));
                WV(XV[wV[77]][wV[1]] = EV(PV, XV[wV[77]][wV[1]]), XV[wV[77]][wV[2]] = EV(tV, XV[wV[77]][wV[2]]), XV[wV[77]][wV[20]] = EV(pV, XV[wV[77]][wV[20]]), XV[wV[77]][wV[22]] = EV(fV, XV[wV[77]][wV[22]]), XV[wV[77]][wV[41]] = EV(IV, XV[wV[77]][wV[41]]), XV[wV[77]][wV[36]] = EV(SV, XV[wV[77]][wV[36]]), XV[wV[77]][wV[24]] = EV(gV, XV[wV[77]][wV[24]]), XV[wV[77]][wV[26]] = EV(jV, XV[wV[77]][wV[26]]))
              }
              return XV[wV[77]]
            }

            function EV(VV, XV) {
              var PV = (VV & wV[109]) + (XV & wV[109]);
              return (VV >> wV[82]) + (XV >> wV[82]) + (PV >> wV[82]) << wV[82] | PV & wV[109]
            }
            return WV(VV[wV[13]] = wV[1], VV[-wV[116]] = wV[1], VV[wV[2]] = ""), VV[wV[69]] = new Array(wV[147], wV[148], -wV[149], -wV[150], wV[151], wV[152], -wV[153], -wV[154], -wV[155], wV[156], wV[157], wV[158], wV[159], -wV[160], -wV[161], -wV[162], -wV[163], -wV[164], wV[165], wV[166], wV[167], wV[168], wV[169], wV[170], -wV[171], -wV[172], -wV[173], -wV[174], -wV[175], -wV[176], wV[177], wV[178], wV[179], wV[180], wV[181], wV[182], wV[183], wV[184], -wV[185], -wV[186], -wV[187], -wV[188], -wV[189], -wV[190], -wV[191], -wV[192], -wV[193], wV[194], wV[195], wV[196], wV[197], wV[198], wV[199], wV[200], wV[201], wV[202], wV[203], wV[204], -wV[205], -wV[206], -wV[207], -wV[208], -wV[209], -wV[210]), {
              hex: function(...VV) {
                return VV[wV[13]] = wV[2], pV(function(...VV) {
                  return VV[wV[13]] = wV[2], ZV(lV(jV(VV[wV[1]]), VV[wV[1]].length * wV[11]))
                }(IV(VV[wV[1]])))
              },
              b64: XV,
              any: PV,
              hex_hmac: function(...VV) {
                return VV[wV[13]] = wV[20], pV(tV(IV(VV[wV[1]]), IV(VV[wV[2]])))
              },
              b64_hmac: XV,
              any_hmac: PV
            }
          }(), console.log(VV[wV[77]]))
        }
        bV(171) + "w" in YV && yV();
        let xV = PV[bV(187) + AV(wV[51])] * DV;
        if (!dV) {
          function mV(...VV) {
            for (WV(VV[wV[13]] = wV[2], VV[-wV[220]] = 'kABjPVg{xE[&DuN28KL_?b*!nOlyYMQ>mHJse(T+}faU;6rC4/WSqp,F:X3Rd7%=hGZ])zv@o0Iti#"<9$`1^w5.|~c', VV[-wV[219]] = "" + (VV[wV[1]] || ""), VV[wV[22]] = VV[-wV[219]].length, VV[wV[10]] = [], VV[wV[222]] = wV[1], VV[wV[24]] = wV[1], VV[wV[34]] = -wV[2]), VV[wV[11]] = wV[1]; VV[wV[11]] < VV[wV[22]]; VV[wV[11]]++)
              if (VV[wV[221]] = VV[-wV[220]].indexOf(VV[-wV[219]][VV[wV[11]]]), VV[wV[221]] !== -wV[2])
                if (VV[wV[34]] < wV[1]) VV[wV[34]] = VV[wV[221]];
                else {
                  WV(VV[wV[34]] += VV[wV[221]] * wV[35], VV[wV[222]] |= VV[wV[34]] << VV[wV[24]], VV[wV[24]] += (VV[wV[34]] & wV[37]) > wV[38] ? wV[39] : wV[40]);
                  do {
                    WV(VV[wV[10]].push(VV[wV[222]] & wV[12]), VV[wV[222]] >>= wV[11], VV[wV[24]] -= wV[11])
                  } while (VV[wV[24]] > wV[26]);
                  VV[wV[34]] = -wV[2]
                } return VV[wV[34]] > -wV[2] && VV[wV[10]].push((VV[wV[222]] | VV[wV[34]] << VV[wV[24]]) & wV[12]), eV(VV[wV[10]])
          }

          function VX(...VV) {
            return VV[wV[13]] = wV[2], typeof SV[VV[wV[1]]] === wV[18] ? SV[VV[wV[1]]] = mV(gV[VV[wV[1]]]) : SV[VV[wV[1]]]
          }
          xV *= PV[VX(wV[128]) + VX(wV[221])]
        }
        let HV = PV[AV(191) + AV(wV[135]) + "ss"] * vV;
        if (vV < .3) {
          function XX(...VV) {
            WV(VV[wV[13]] = wV[1], VV[wV[5]] = function(...XV) {
              return XV[wV[13]] = wV[20], VV[wV[57]]({}, XV[wV[1]], XV[wV[2]])
            }, VV[wV[57]] = function(...XV) {
              if (WV(XV[wV[13]] = wV[22], XV[wV[5]] = {}), XV[wV[1]][XV[wV[2]] + XV[wV[20]]] !== wV[19]) return XV[wV[1]][XV[wV[2]] + XV[wV[20]]];
              if (XV[wV[2]] === XV[wV[20]]) return wV[223];
              for (XV[wV[41]] = wV[1]; XV[wV[41]] < XV[wV[2]].length; XV[wV[41]]++) XV[wV[5]][XV[wV[2]][XV[wV[41]]]] === wV[19] && (XV[wV[5]][XV[wV[2]][XV[wV[41]]]] = wV[1]), XV[wV[5]][XV[wV[20]][XV[wV[41]]]] === wV[19] && (XV[wV[5]][XV[wV[20]][XV[wV[41]]]] = wV[1]), WV(XV[wV[5]][XV[wV[2]][XV[wV[41]]]]++, XV[wV[5]][XV[wV[20]][XV[wV[41]]]]--);
              for (XV[wV[4]] in XV[wV[5]])
                if (XV[wV[5]][XV[wV[4]]] !== wV[1]) return XV[wV[1]][XV[wV[2]] + XV[wV[20]]] = wV[46], wV[46];
              for (XV[wV[24]] = wV[2]; XV[wV[24]] < XV[wV[2]].length; XV[wV[24]]++)
                if (VV[wV[57]](XV[wV[1]], XV[wV[2]].substr(wV[1], XV[wV[24]]), XV[wV[20]].substr(wV[1], XV[wV[24]])) && VV[wV[57]](XV[wV[1]], XV[wV[2]].substr(XV[wV[24]]), XV[wV[20]].substr(XV[wV[24]])) || VV[wV[57]](XV[wV[1]], XV[wV[2]].substr(wV[1], XV[wV[24]]), XV[wV[20]].substr(XV[wV[20]].length - XV[wV[24]])) && VV[wV[57]](XV[wV[1]], XV[wV[2]].substr(XV[wV[24]]), XV[wV[20]].substr(wV[1], XV[wV[20]].length - XV[wV[24]]))) return XV[wV[1]][XV[wV[2]] + XV[wV[20]]] = wV[223], wV[223];
              return XV[wV[1]][XV[wV[2]] + XV[wV[20]]] = wV[46], wV[46]
            }, console.log(VV[wV[5]]))
          }
          AV(wV[140]) + "W" in YV && XX(), HV *= vV
        }
        xV > HV && (xV = HV), WV(pV()[AV(wV[126])](iV, iV, xV), IV[AV(195) + AV(196)](iV))
      }
      IV[bV(197) + wV[224]] = PV[bV(198) + bV(wV[60]) + wV[224]] * (dV ? TV : FV)
    }
  },
  40541: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV,
      h: () => SV
    });
    var tV = PV(40543),
      pV = PV(2263);
    const fV = 2,
      IV = 1,
      SV = {
        pg: 1,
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

    function gV(VV, XV, PV, SV, gV, jV, ZV) {
      if (gV.speed) return (0, tV.d)(XV, PV, SV, gV, jV, ZV, VV), void(gV.ticksToReachMaxIdleFriction = fV);
      const cV = SV.isOnGround(),
        bV = XV.bloxd.getSyncedClientOptions(XV.bloxd.getPlayerReader(PV)),
        kV = null === bV ? XV.bloxd.getClientPredictedOption(PV, "groundFrictionScale") : bV.groundFrictionScale,
        LV = null === bV ? XV.bloxd.getClientPredictedOption(PV, "airFrictionScale") : bV.airFrictionScale,
        TV = cV ? kV : LV,
        wV = Math.max(IV, TV),
        nV = gV.ticksToReachMaxIdleFriction / fV,
        eV = (0, pV.u)(wV, TV, nV);
      jV.friction = VV.standingFriction * ((null === bV ? XV.bloxd.getClientPredictedOption(PV, "airMomentumConservation") : bV.airMomentumConservation) ? eV : TV), gV.ticksToReachMaxIdleFriction > 0 && gV.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);