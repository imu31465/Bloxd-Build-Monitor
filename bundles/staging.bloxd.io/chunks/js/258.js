export const id = 258;
export const ids = [258];
export const modules = {
  39980: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => GX
    });
    var fX = CX(210),
      aX = CX(39147);
    const nX = 1.2,
      AX = {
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
        ao: .5,
        lRX: !1
      },
      oX = {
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
        ao: .5,
        lRX: !1
      },
      iX = {
        physicsBodyDimensions: {
          width: fX.d.Gb,
          height: fX.d.Nb
        },
        hitBoxDimensions: {
          width: fX.d.Gb + .4,
          height: fX.d.Nb + .6
        },
        eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
        rideHeight: fX.d.Nb - .3,
        ao: .5,
        lRX: !1
      },
      LX = {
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
        ao: .5,
        lRX: !1
      },
      cX = {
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
        ao: .5,
        lRX: !1
      },
      dX = {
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
        ao: .5,
        lRX: !1
      },
      hX = {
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
        ao: .5,
        lRX: !1
      },
      PX = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: fX.d.Gb,
            height: fX.d.Nb
          },
          hitBoxDimensions: {
            width: fX.d.Gb + .4,
            height: fX.d.Nb + .6
          },
          eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
          rideHeight: fX.d.Nb - .1,
          ao: aX.h.ao,
          lRX: !0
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
        },
        Camel: {
          modelScale: nX,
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
        },
        "Cave Golem": AX,
        "Draugr Zombie": {
          ...iX,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": iX,
        "Frost Golem": AX,
        "Frost Zombie": {
          ...iX,
          defaultPose: "zombie"
        },
        "Frost Skeleton": iX,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: fX.d.Gb,
            height: fX.d.Nb
          },
          hitBoxDimensions: {
            width: fX.d.Gb + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          ao: .5,
          lRX: !1
        },
        Wolf: LX,
        Bear: cX,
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
          ao: .5,
          lRX: !1
        },
        Stag: dX,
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
          ao: .5,
          lRX: !1
        },
        Gorilla: hX,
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
          ao: .5,
          lRX: !1
        },
        "Draugr Huntress": iX,
        "Magma Golem": AX,
        "Spirit Golem": AX,
        "Spirit Wolf": LX,
        "Spirit Bear": cX,
        "Spirit Stag": dX,
        "Spirit Gorilla": hX,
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: fX.d.Gb,
            height: fX.d.Nb
          },
          hitBoxDimensions: {
            width: fX.d.Gb + .4,
            height: fX.d.Nb + .6
          },
          eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
          rideHeight: fX.d.Nb - .1,
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: fX.d.Gb,
            height: fX.d.Nb
          },
          hitBoxDimensions: {
            width: fX.d.Gb + .4,
            height: fX.d.Nb + .6
          },
          eyeHeight: fX.d.Nb * fX.d.playerEyeToHeightRatio,
          rideHeight: fX.d.Nb - .1,
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
        },
        Zombie: {
          ...iX,
          defaultPose: "zombie"
        },
        Skeleton: iX,
        Mummy: {
          ...iX,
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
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
          ao: .5,
          lRX: !1
        },
        "Iron Guardian": oX,
        "Gold Guardian": oX,
        "Diamond Guardian": oX,
        "Moonstone Guardian": oX,
        "Iron Goofy Golem": oX,
        "Gold Goofy Golem": oX,
        "Diamond Goofy Golem": oX,
        "Moonstone Goofy Golem": oX,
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
          ao: .5,
          lRX: !1
        }
      };

    function GX(XX) {
      return PX[XX]
    }
  },
  38513: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = {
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
  39153: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX
    });
    var fX = CX(408),
      aX = CX.n(fX),
      nX = CX(2110);
    let AX;
    var oX, iX, LX, cX, dX, hX, PX, GX, NX;
    const eX = [2, 0, 1, 8, 78, 44, "i", 74, 102, "f", 4, 255, "length", "d", "e", "b", "undefined", void 0, 235, 52, "a", 63, 6, "fromCodePoint", 7, 12, "push", "c", 202, 3, 105, 237, 9, 138, 91, 203, 8191, 88, 13, 14, 125, "h", 230, !1, 127, 128, 129, 192, 99, 136, 249, 111, 116, 55, 16, "n", 512, 51, 126, "g", 5, 107, 239, 165, 15, 166, 121, 142, 1023, 31, 18, 113, 137, 32, 24, 10, 19, 64, 65535, 227, 242, 132, 40, 153, 29, 236, 177, 205, 55296, 56319, 56320, 65536, 106, 79, 57343, 115, 59, 42, 224, 240, 73, 211, 139, 198, 65, 220, 23, 124, 189, 54, 193, 218, 246, 112, 170, 178, 179, 180, null, 174, 175, 176, 181, 182, 183, 194, 195, 196, 197, "Re", 101, 199, 66, 49, 114, 62, 223, 67, 169, 104, 208, "on"];

    function bX(...XX) {
      return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = function(...XX) {
        for (VX(XX[eX[12]] = eX[2], XX[eX[5]] = 'X5d[x`=Bpf|&+3c1CJAi8TRVu,Wa_$:HMK.l!s9g/2Z4EI~kF6%q{NO0?<ybDP"YQe)@LU*(]^vow#7zS}Ghmnt;rj>', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[4]] = XX[eX[0]].length, XX[eX[10]] = [], XX[-eX[8]] = eX[1], XX[eX[9]] = eX[1], XX[-eX[7]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[4]]; XX[eX[3]]++)
          if (XX[eX[6]] = XX[eX[5]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[eX[6]] !== -eX[2])
            if (XX[-eX[7]] < eX[1]) XX[-eX[7]] = XX[eX[6]];
            else {
              VX(XX[-eX[7]] += XX[eX[6]] * eX[34], XX[-eX[8]] |= XX[-eX[7]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[7]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
              do {
                VX(XX[eX[10]].push(XX[-eX[8]] & eX[11]), XX[-eX[8]] >>= eX[3], XX[eX[9]] -= eX[3])
              } while (XX[eX[9]] > eX[24]);
              XX[-eX[7]] = -eX[2]
            } return XX[-eX[7]] > -eX[2] && XX[eX[10]].push((XX[-eX[8]] | XX[-eX[7]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
      }(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
    }

    function QX(...XX) {
      return XX[eX[12]] = eX[2], typeof cX !== eX[16] && cX ? (new cX).decode(new dX(XX[eX[1]])) : typeof hX !== eX[16] && hX ? hX.from(XX[eX[1]]).toString("utf-8") : NX(XX[eX[1]])
    }

    function TX(...XX) {
      if (XX[eX[12]] = eX[29], XX[eX[1]] === function(XX) {
          return typeof oX[XX] === eX[16] ? oX[XX] = function(...XX) {
            for (VX(XX[eX[12]] = eX[2], XX[-eX[31]] = 'Q0;[]_*5?!#$w{3@>%yDakCjKBIYxgAh.uvJG"U:tFRzdWrV,98`pXH4c(fbP~T/)1<}M26nZl+|SOL^q&NsEmeio=7', XX[-eX[30]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[-eX[30]].length, XX[eX[13]] = [], XX[eX[35]] = eX[1], XX[eX[22]] = eX[1], XX[eX[33]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[27]]; XX[eX[3]]++)
              if (XX[eX[32]] = XX[-eX[31]].indexOf(XX[-eX[30]][XX[eX[3]]]), XX[eX[32]] !== -eX[2])
                if (XX[eX[33]] < eX[1]) XX[eX[33]] = XX[eX[32]];
                else {
                  VX(XX[eX[33]] += XX[eX[32]] * eX[34], XX[eX[35]] |= XX[eX[33]] << XX[eX[22]], XX[eX[22]] += (XX[eX[33]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                  do {
                    VX(XX[eX[13]].push(XX[eX[35]] & eX[11]), XX[eX[35]] >>= eX[3], XX[eX[22]] -= eX[3])
                  } while (XX[eX[22]] > eX[24]);
                  XX[eX[33]] = -eX[2]
                } return XX[eX[33]] > -eX[2] && XX[eX[13]].push((XX[eX[35]] | XX[eX[33]] << XX[eX[22]]) & eX[11]), QX(XX[eX[13]])
          }(iX[XX]) : oX[XX]
        }(eX[107]) + eX[55]) return XX[eX[2]] + XX[eX[0]]
    }

    function uX() {}
    VX(oX = {}, iX = ['Y"X:.lN5!frRZs*s[Df]J!/ulD#xO,guZ(6MXF1i2yKHX(|', '~.R{7%5iD"g^vcJW:<!$`vKi,"p:i9=', "9s|MF6HB5fb#3!t/UqP0{sFyADKaN]d!T/X7t7Y<=", ']LcHc9Vl}+MzZ,Y:x+(w=D$$"NNx%sn2K<?Ot9X', "1+s|Yy(3X<&s9sYVU=Zoj{9yu8vSY[1/Df?6,{E~g3ET),|", "mZ>p/O~A[f?6Y*KuNWXO[v1,[i4USbDVZ=t(akkiM1kb_[", "weO^AU5iFfV|f!UH;bxB9^c*.OExW`wg", "f4w$>h12{3fL3!p", ']?g^?z($]ynM&G+W"[=0%sQt[fhMrbP!Rq>qL!K2"&q', "6.{$P]g5FY!", '2V~HF68pD":wrlS.obu^u9_{GfB:b9_!LZ6=Vw!vy8+o:PnaOO[$m(>~Yp', "9W;{;h=tX+c|j!S.WWda#0BNG+", "RVH6x!vyBy5C$C:u;=t(a", '(s0{~L9+6<"*7d!,4$pOC0nB1Y+zBGK!wqy$:n*vHYp]w[Y:Y=904*X', '/=I0cv/{Tydy{1XJ[x+$[}H<K<&zWWh/HV@Mj7ak[DpF"sJ/BY,o4skl%DK', 'U"jqdFeq6Y]&mbE9lvT04*BUc)z6[GYJn=[', '$$8#0z(<H1BL&%BAe=2O*"zqgQ[]VWfA>Zw$cU5,e+8u@ctaUIw$o}X', "g[ypFmx*OQy*x1w,m,L$q~HBiDG&w(6/hg7_Ny/:.D;Y?[@:@Vk_2s@5", "kOWqDDTBTO0ly}2,rIJM?yo2qf*l6]IiDH@p;%u!*i*^+C#9&6~6&v>tIbL_5", "wLu=Es$<5f!T7}}aY[t_+0Z:1Yz@8b_Vj.dq=tN$!Qe&1cmR54:xO?;Jve(SX", "f6L`p.`5AfAz0aCaqF(=10O:je>WX1|", '#HD|ESOSycw~}xfi+<p:"Ns37APS?h4W>8@$8//{W8P##x|', 'TvM:?DF:h<>*),?2{(Wqg662{ikB#xBAo"}p{GalB', "(f*BBtIok1_[hcRaAsm%Bvj2^8", "0//^1!(2ITKU)Up", "h*r=3w^Y,Jc]Ear_`${v=!E~,eCLXCmap(Mf", "|/Woqs!d", "O/yMWwE{WJv6r()AD_[", "keM=B0|pB", ";=Rwln6iFYT0*Uul^F[`?*/:r3U,)U@H#8.qdv_d+TP#5PwgGqD$a", "HOIx#w7=MY3an!}aH.da&%RtFAb)2CDJLLD|C(,BlD~w~c2A~e)p/LX", 'g=L$[v?~2"FUwxzW_8cwxD05WJ|Olc5s~"&]K{K$aJ', "I4H6mhO~wba0y6DV", "E<HfKSZ~!3", '~"z=4q~dm<xseD0l/8`0T/EA#AS~m1i_YeU_a/r"=QD#2Cv,?X', "X/5:r%!{li:wX1vW]FuqpDQ=2c*M^ucg", "7^XfPzz<=yJ]_CXsrbpOTw&3DbeNqykaaO*6PqyuUi&Lw(i2l.+$G715`", '&6R^?ztyRicPL[LHz*8#1"sk08/wG*[J)Hxv*vtt|cVei9V.^&d', "d<Zo@v`N619wHh=uQOq#fUp:dia[BWc", "[A1K)FslXDu05!mRAOCKmb3B1D$HP]ha6X", "P8*(PNT$5fX(uFK!}b*HR%X", 'g"@NhUHlM)lB81oW?X', 'L"nx@"kol<MzRGSW/[<OyqDL.Dxz``', "be5=R(e$iD%?fmg9;qv#YD3i08sz]FKVR8V_~sX", "vF?fEYqn@i2", 'R$L|#USvjeOlwhR2^8`0`NnBkAWy{1%_9LDBpv$$^"]MlcH$MOZaoF"+5A', "1(z=xv`YWc", "8qS6f0L=MTy?CafAcWzfhK2B#&L*~3Ta*FEB#%I<R3", 'tbm`&"T2&bS}icN.(J,=~y,NUy,[NC=', "1W!#UUi2HT}@B(`s4$OBV(IiiDj!~,Vl+6kO;I:ufJdO*,mR", "MOk{Q.#2B", 'iWo#KnJlFDy{kGds|MH{_lt"lf#vX1Ei~(`{xv9u|J', '?Ia|Uz|!AOvMwh2i<LP_{mTN!<,00GhaK1vMo95iZ"Xe1%3', 'k8n("zP$*ya.N]D:>ex`j{S={3=qq*<VQFuoElqi`', "k(~xo<V}:A", "NF#%v!Y<H1~H3DHZ{I{$yDvu(Qh*%6pWyb#vkYzBOiY6$x", "mFc{#vE/%fLMUuTl[M7w<N#$_T!w_CF.z,s|", '&$ufmbVlj";vocul8<d', 'O+6a_7[YV380[Gc/iA2q"z~y+"(^5sQVSIz=+h4B5D;i;9?l3(5', "Q_I0x~<$D&y*cW293L(O|v|{xi!zr(gA.qZa+0X", ';e0x@]kiL32^d}kaG,C=)}fUy"TGL[LA"8nH"#q$=', "LL!|j<>+HTU*B%Xuq/[", '|6f:9s"d', "Hs[]%~3Nycj<933", ".1nvDy*AQ1uJ4Gy!Qb)#PNy~<8mv.yM:k=,o2sGyI?z1adr.S[]6kg)A%i", "l<Y_:nW!IcU^V[_$", "af<=r{*{g3@#A9og2V%Ma<Fy51EHND8/2$8|Pg&BhQv&h9PlILbMGU?LjJ", "?qLWihakJ)[O}D$J9qD|B!ikh<305", "DWhpwU[}C+[]Zcx:U_]fJ<}B:btMfC6Wxl;f3", "CYpq0st/QA5o``V.>8$|mURtDceT&cO.VeD|]v)ANyLDVd", 'k+hp^0l32J#p`Fiaf(c{q#Q=We7196&g.Vx$NN"+DbCqKxL,6H9Hw!X', 'QLZo#Uao}fCa]aN/O.~0j9&2#N1]+Cgujgb#WbP5$"pL[h;lG*R6kgX', "|(7x_kU5B", '7Lw#d.eqiOr!0c,Vf<JOEs=tX+~^),{.yIN|VwF/!<gB+[@:>I"fwF_A*ys', ']eO_1(Q+&bt}>}7W:sUvn{+!p3@Arh=,QL"0@"=Av8Mc5', "iO+BFgeY5fx3]1w,3WC=alH$~1;#qy#ay.da/k65SYxL&hp", "teJ=Wb<5l+z?DbV2.q,]ELD:kAJuFb8/j8f:p.rLv8a", '*Io#OG0$NQ]Sh9/W/"*_GI}n8QpLTCaV+5', "%s~x~#X", ">?wBy]Uo[fOS/(N/W4vpO]Ik#N)M%6LHV(X:P._AaJ", "V~4|?mkof0a]RW;lL_UH9P|!^8x.;9!Ane5", "p(sv*Ucuxic.7,EWc(!0!S}B51iU<C<Z=O/^^<z5", "becBnh:{Tyo&aG!:/L*xz%,$61_]X", "+YVKgnxA8fi3&W=", "=Y_0p}c*~?#Ny3/,^?^=~6n5", 'G*:fFLglqDZ|"sIiWvd', "7q/=p.g}f0BVeDT/`(JoW7oBV3.)zWD$E=kxq6X", ')q*Bdt"y|0sJ=P1W.LxHYzak&8_F$]t/S*Zadm$$=', "RVu^p0`;Ui2lR}!9l4oMR", "#eVx~6Xy{Q~{1%MueO7xV9nVUQS*{FaZu(U_Q.?~*3", ')[Ko`}g}Z"FS/]Jg]FMoG<aNCf9.D1m/0<3B', '@F<=|<J3T3kBKC>$4smWSv[2f"yMlyzaZWbpQ!nJ`QaF5m,V', "W4VKc!:!1)FwVW?_pv7{b#cp=", "}*g:@vqBfyj}T]]AoZ[$ahSu=QylQ[uluL>MS0<lmQds3mjlDb1KDg$BaJ", "kOS6OyZ+QYg{<x*,m8,:w0&BJ)/w!b|", "KF5o<NCd", ')^#BXg>.?3/{`CL9l<"_PN%{~&)*ZWUAu5', "#b*(kY4i(y]S$]vWf4k{UNB3QD;*+[U9|/^O7U|{K)1:^uc", "Te`vXmC!py^##UHVjbL%u</:=|l", "8Vi]<D}queJ.^F_:?I+|M7qB6fMw&[y2rX", "_e]6Q!P5", "aVf7$SaNG+7~Vd.u>_904ldAo&y*p[^9*X", '*8O_[~m+mO$]pFMZ0LwBez438iJz"U=sX/RHs6X', "(cWq:{7/HTs[&GF/", "7.9_9L(qWenv_kT/LX", '(VWa_bFQ_"%)lyuZ}[)ps?p~hi', "^bB7:Or/ybKwNPEg`O>##},i.+", 'tF8#g6v:G<}$U]fHcY?qBDVNq+Q^.y`sl$J=D*7~#"j`5Dd!Lfjq2OKk&"N', '}?/O<gE/FT^^4*]AZ/?fVwppV3ZBKx:u<"nxD#4obeIx?[B,%OU_n{13>b9', "H4Y_v%iNb?QAV9t2CqGq:k`iqiioua$ZqIAol7nVb?>@Q[", "0(zOv}*+%15fs]pi~8pf)}7.zDRzxFG_|+tHW<?{*3", "he@W,7/+becyw[02k84MezU<7N#x;di_k()p", "h_(66Y4lY?{SK]uZss[", 'o8p=A"Odv&`qR}):,VZ]Q~?dhOK]@9CgVe7B_bn$1AKbm(c', '$sr6(}8{xO6){[jRMqkx^"={Pp^*zdXVbL#_ab;l;8', "CDUH[.bk2cI|7}}gH~zOjKp{[+Wa!b.uB+fO<DX", 'G*N{;wPkK)_BF1,27JcH_O~AP"EHuk?li$AqsPwA~N{lP]x:RD2qrwpp=', 'v?oML!N2%fVzh9KJ"H9{}"Pl/yU^N,{/Q^w$$([ie<g', '^"1KnUrtqirD?a&', "5f~{y#E/C<s", 'hb`w;b)APpP)+ky_Lq0x)"_SE?USuhsu5)]6~YJ,EePBsCBuVv@$NN!ui<C]X', "g(a$t9j2ueXLSDfglVm$F?:dZb>vuC,VPepKTh5oo&r*{xrR6X", ',Lf7Z^LyLQT.l%h2/O+$66%{/8t#]xx,UO?6=">~xfbSwh!H""w#$', ',DSfwU/ddfuy3!fg>Zh$4s0V)+Tq%3[,#&g_H^,U"A`d6F$$Vek{pFo3%f', "4n7.p6H;", "N<V:zh&5", "l9fs(1zN", "rG>&>O3N", "~,j.+$RM", ")q9H#}8d", "[qK[jh^O", "kQ`I", '#d)jHMWx9"Z0MYrMS6bIgM|Qs/', "iu:,m|PVNIg|UPpS~0P!wUZbc/", "=Xw!wW&YvJi`9OuL:S&j#_L4IS", "Yb[*Lh1K", "u2eZh=dE", "(b:(X/#E", ".5*`[", "(b:(4gzD", '">e0~', "ye&r;C2^;PKtUCI4rMrA", "C[UA9QpF{QrGuj~]SSNb", "3Hp${|}|Ygfo@4$^BQGZ", "`:_kBvWApm[]y|ZUc?yf", "GM[B}o]O", "4c&D", 'gb[D"uN', "4M>Z", "3A)MTnV5", "xCAsv=i]", "c?bU$a<]", "Dgs:C(z", ";:kneU0]", ":9^QB3#]", "dyb2r=Z]", "dyds:", "XM1[8A2gEDf0;rq]KM$4rG3", 'HyFq=MCxG*3ZE!TOJo"U`Ck08Q,a&j9', "J/hM8wvuY`eS.Pl&6/:HPmX", "GO|rQ]^J;:=&0+UaS3,Zf^oyzm{<p`A", "u~rlK3UBgJ#Sm86}LtNjPU:V]@h4*&G", "D(A{/Yf+sz>h{oO56qA@{!L+YDz", "c1}(h+S", "P/:H5]_d", "uBdT", "w.]fD*X", ":0f<N1DA", "|0Ba26DA", "00d<", "1}#e$J*", ":03.ltxbB", "&D+d7)cSB", 'PP"e0)bZB', ":03.D1HA", "sQf<|SMA", ",~Lg%6:A", "SsL%%[,A", "J;x%v.:A", "i;61.ZHA", "aQ.)O3}A", "X~Ba&SHA", "%o61$.KF", "!WW%r", "p0f<", "d03)b", "~PX%p", "auc;fEwA", "x$ner", ":03.lt,A", "]0T1D1HA", "sQ3.=[EA", "%PM.H", "X~;%G^NA", "%e;gp6*", "X~;%r[|A", "sQL%=1PF", "aQU%4SuA", "po61$.*", "T$Ug", "L)w4", "iM;<", "$Cw4", "BL&+KS^1", "L)]<!", "1>^<", "HqP&", "20M.[Z~A", "d%yGvwpA", "FjC<w!?A", "|DJ1ZZDA", "Ueqg", "/~ne", "iP;%/3}A", "x)qg", "|Pq%t1MA", "PonGPSNA", "viH<SZHA", "c}JT4S*", "|Pq%whQA", "5eqg", "X~;%r[uA", "MId!o~9", "l07<}[,A", '`}"6N%JC', "a2k6O|KL", "|>7%C?,I", 'JY{%o/U,=h~H(#du4W3E__+]&Vp7)@du&;S9&4JbGe75*g4Y@YP"E', "JY{%o/U,=h~H(#du4W3E__+]&Vp7)@duHR69!!jI4o~DAS(lBr", "tR7%HcFI", "BA+0/A~d", 'fC}!"Y~d', "xC7;TY&%", "PM4q:(3%", "56vd", ")H2s.x_", "=MhHV:iL", "^2cU8", "^;61.ZHA", "|Pq%U.mA"]), VX(LX = function(...XX) {
      VX(XX[eX[12]] = eX[1], XX[eX[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], XX[eX[2]] = eX[17], XX[eX[13]] = []);
      try {
        VX(XX[eX[2]] = Object, XX[eX[13]][eX[26]]("".__proto__.constructor.name))
      } catch (iX) {}
      XX: for (XX[eX[14]] = eX[1]; XX[eX[14]] < XX[eX[15]][eX[12]]; XX[eX[14]]++) try {
        for (XX[eX[2]] = XX[eX[15]][XX[eX[14]]](), XX[eX[10]] = eX[1]; XX[eX[10]] < XX[eX[13]][eX[12]]; XX[eX[10]]++)
          if (typeof XX[eX[2]][XX[eX[13]][XX[eX[10]]]] === eX[16]) continue XX;
        return XX[eX[2]]
      } catch (iX) {}
      return XX[eX[2]] || this
    }() || {}, cX = LX.TextDecoder, dX = LX.Uint8Array, hX = LX.bd, PX = LX.String || String, GX = LX.Array || Array, NX = function(...XX) {
      return VX(XX[eX[12]] = eX[1], XX[eX[27]] = new GX(eX[45]), XX[-eX[28]] = PX[eX[23]] || PX.fromCharCode, XX[-eX[0]] = []),
        function(...RX) {
          for (VX(RX[eX[12]] = eX[2], RX[eX[20]] = eX[17], RX[eX[19]] = eX[17], RX[eX[18]] = RX[eX[1]][eX[12]], XX[-eX[0]][eX[12]] = eX[1]), RX[eX[10]] = eX[1]; RX[eX[10]] < RX[eX[18]];) VX(RX[eX[19]] = RX[eX[1]][RX[eX[10]]++], RX[eX[19]] <= eX[44] ? RX[eX[20]] = RX[eX[19]] : RX[eX[19]] <= eX[136] ? RX[eX[20]] = (RX[eX[19]] & eX[69]) << eX[22] | RX[eX[1]][RX[eX[10]]++] & eX[21] : RX[eX[19]] <= eX[62] ? RX[eX[20]] = (RX[eX[19]] & eX[64]) << eX[25] | (RX[eX[1]][RX[eX[10]]++] & eX[21]) << eX[22] | RX[eX[1]][RX[eX[10]]++] & eX[21] : PX[eX[23]] ? RX[eX[20]] = (RX[eX[19]] & eX[24]) << eX[70] | (RX[eX[1]][RX[eX[10]]++] & eX[21]) << eX[25] | (RX[eX[1]][RX[eX[10]]++] & eX[21]) << eX[22] | RX[eX[1]][RX[eX[10]]++] & eX[21] : (RX[eX[20]] = eX[21], RX[eX[10]] += eX[29]), XX[-eX[0]][eX[26]](XX[eX[27]][RX[eX[20]]] || (XX[eX[27]][RX[eX[20]]] = XX[-eX[28]](RX[eX[20]]))));
          return XX[-eX[0]].join("")
        }
    }()), bX(eX[40]) + "8" in uX && function(...XX) {
      function RX(...XX) {
        for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = 'VNMmCisZRjkAbJteoTPhpXKlfWgBcQLInDGFyaUSuz#r",q3dYO.Hv+1:<$!|{`}%[^6]/(w=04&x~)@?>58*27_9;E', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[32]] = XX[eX[15]].length, XX[eX[13]] = [], XX[eX[14]] = eX[1], XX[eX[40]] = eX[1], XX[eX[24]] = -eX[2]), XX[eX[41]] = eX[1]; XX[eX[41]] < XX[eX[32]]; XX[eX[41]]++)
          if (XX[-eX[42]] = XX[eX[2]].indexOf(XX[eX[15]][XX[eX[41]]]), XX[-eX[42]] !== -eX[2])
            if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[-eX[42]];
            else {
              VX(XX[eX[24]] += XX[-eX[42]] * eX[34], XX[eX[14]] |= XX[eX[24]] << XX[eX[40]], XX[eX[40]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
              do {
                VX(XX[eX[13]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[eX[40]] -= eX[3])
              } while (XX[eX[40]] > eX[24]);
              XX[eX[24]] = -eX[2]
            } return XX[eX[24]] > -eX[2] && XX[eX[13]].push((XX[eX[14]] | XX[eX[24]] << XX[eX[40]]) & eX[11]), QX(XX[eX[13]])
      }

      function CX(XX) {
        return typeof oX[XX] === eX[16] ? oX[XX] = RX(iX[XX]) : oX[XX]
      }

      function fX(...XX) {
        XX[eX[12]] = eX[2];
        const RX = {};
        for (let CX of XX[eX[1]].replace(/[^w]/g, "").toLowerCase()) RX[CX] = RX[CX] + eX[2] || eX[2];
        return RX
      }

      function aX(...XX) {
        XX[eX[12]] = eX[0];
        const RX = buildCharMap(XX[eX[1]]),
          CX = buildCharMap(XX[eX[2]]);
        for (let fX in RX)
          if (RX[fX] !== CX[fX]) return eX[43];
        return Object.keys(RX).length === Object.keys(CX).length || eX[43]
      }

      function nX(XX) {
        return AX(XX) !== 1 / 0
      }

      function AX(XX) {
        if (!XX) return -eX[2];
        const RX = AX(XX.left),
          CX = AX(XX.right),
          fX = Math.abs(RX - CX);
        if (RX === 1 / 0 || CX === 1 / 0 || fX > eX[2]) return 1 / 0;
        return Math.max(RX, CX) + eX[2]
      }
      XX[eX[12]] = eX[1], window[CX(eX[58]) + CX(eX[44]) + CX(eX[45]) + "_"] = {
        buildCharacterMap: fX,
        isAnagrams: aX,
        isBalanced: nX,
        getHeightBalanced: AX
      }
    }();
    const jX = aX()[bX(eX[46])](),
      SX = aX()[bX(eX[46])](),
      zX = aX()[bX(eX[46])](),
      WX = aX()[bX(eX[46])](),
      ZX = aX()[bX(eX[46])](),
      JX = aX()[bX(eX[46])](),
      pX = aX()[bX(eX[46])](),
      BX = (...XX) => {
        function RX(...XX) {
          return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = function(XX) {
            var RX, CX, fX, aX, nX, AX, oX;
            for (VX(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = eX[1], nX = eX[1], AX = -eX[2]), oX = eX[1]; oX < CX; oX++) {
              var iX = 'N9OnmreADbZfqktSILdV.>=HJpj4,U"yB!](#GYw^FKM@zT}C{X[hW$)iP3aQ0R/g;E8o7?usvc|l`5<16%&2x~_:*+'.indexOf(RX[oX]);
              if (iX !== -eX[2])
                if (AX < eX[1]) AX = iX;
                else {
                  VX(AX += iX * eX[34], aX |= AX << nX, nX += (AX & eX[36]) > eX[37] ? eX[38] : eX[39]);
                  do {
                    VX(fX.push(aX & eX[11]), aX >>= eX[3], nX -= eX[3])
                  } while (nX > eX[24]);
                  AX = -eX[2]
                }
            }
            return AX > -eX[2] && fX.push((aX | AX << nX) & eX[11]), QX(fX)
          }(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
        }
        XX[eX[12]] = eX[29], RX(130) + eX[15] in uX && function(...XX) {
          VX(XX[eX[12]] = eX[1], XX[eX[20]] = function(...XX) {
            function CX(...XX) {
              return XX[eX[12]] = eX[2], cX(AX(PX(XX[eX[1]])))
            }

            function fX(...XX) {
              return XX[eX[12]] = eX[0], cX(LX(PX(XX[eX[1]]), PX(XX[eX[2]])))
            }

            function aX(...XX) {
              return XX[eX[12]] = eX[0], dX(LX(PX(XX[eX[1]]), PX(XX[eX[2]])))
            }

            function nX(...XX) {
              return XX[eX[12]] = eX[29], hX(LX(PX(XX[eX[1]]), PX(XX[eX[2]])), XX[eX[0]])
            }

            function AX(...XX) {
              return XX[eX[12]] = eX[2], NX(pX(GX(XX[eX[1]]), XX[eX[1]].length * eX[3]))
            }

            function LX(...XX) {
              function RX(...XX) {
                for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = '+rKEpATUZtc4Os7`GSx_e%<v^;DzaNou*(=,~.{Jl):R2mM8FW95Ld1YXfBV#y]Hwgq"0Ihb>n3$i/}6j@C&PQ!?|k[', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[eX[15]].length, XX[eX[10]] = [], XX[eX[14]] = eX[1], XX[-eX[53]] = eX[1], XX[eX[52]] = -eX[2]), XX[-eX[51]] = eX[1]; XX[-eX[51]] < XX[eX[27]]; XX[-eX[51]]++)
                  if (XX[eX[32]] = XX[eX[20]].indexOf(XX[eX[15]][XX[-eX[51]]]), XX[eX[32]] !== -eX[2])
                    if (XX[eX[52]] < eX[1]) XX[eX[52]] = XX[eX[32]];
                    else {
                      VX(XX[eX[52]] += XX[eX[32]] * eX[34], XX[eX[14]] |= XX[eX[52]] << XX[-eX[53]], XX[-eX[53]] += (XX[eX[52]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                      do {
                        VX(XX[eX[10]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[-eX[53]] -= eX[3])
                      } while (XX[-eX[53]] > eX[24]);
                      XX[eX[52]] = -eX[2]
                    } return XX[eX[52]] > -eX[2] && XX[eX[10]].push((XX[eX[14]] | XX[eX[52]] << XX[-eX[53]]) & eX[11]), QX(XX[eX[10]])
              }

              function CX(...XX) {
                return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = RX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
              }
              XX[eX[12]] = eX[0], XX[eX[20]] = GX(XX[eX[1]]), XX[eX[20]].length > eX[54] && (XX[eX[20]] = pX(XX[eX[20]], XX[eX[1]].length * eX[3]));
              var fX = Array(eX[54]),
                aX = Array(eX[54]);
              for (XX[eX[29]] = eX[1]; XX[eX[29]] < eX[54]; XX[eX[29]]++) VX(fX[XX[eX[29]]] = 909522486 ^ XX[eX[20]][XX[eX[29]]], aX[XX[eX[29]]] = 1549556828 ^ XX[eX[20]][XX[eX[29]]]);
              return XX[eX[10]] = pX(fX.concat(GX(XX[eX[2]])), eX[56] + XX[eX[2]].length * eX[3]), NX(pX(aX.concat(XX[eX[10]]), TX(CX(135) + eX[55], eX[56], 256)))
            }

            function cX(...RX) {
              function CX(...XX) {
                for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = 'mEDpFCBw!*{5>&zda[+v?x%9}~_(3$|"u^4,=@<y:#;6]/782YQ`10)jLSlVrsMchboGgnPZtORAfNTXkHIWeUKiqJ.', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[57]] = XX[eX[0]].length, XX[eX[10]] = [], XX[eX[60]] = eX[1], XX[eX[9]] = eX[1], XX[eX[59]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[57]]; XX[eX[3]]++)
                  if (XX[eX[58]] = XX[eX[20]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[eX[58]] !== -eX[2])
                    if (XX[eX[59]] < eX[1]) XX[eX[59]] = XX[eX[58]];
                    else {
                      VX(XX[eX[59]] += XX[eX[58]] * eX[34], XX[eX[60]] |= XX[eX[59]] << XX[eX[9]], XX[eX[9]] += (XX[eX[59]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                      do {
                        VX(XX[eX[10]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[eX[9]] -= eX[3])
                      } while (XX[eX[9]] > eX[24]);
                      XX[eX[59]] = -eX[2]
                    } return XX[eX[59]] > -eX[2] && XX[eX[10]].push((XX[eX[60]] | XX[eX[59]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
              }

              function fX(...XX) {
                return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = CX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
              }
              RX[eX[12]] = eX[2];
              try {
                XX[eX[61]]
              } catch (nX) {
                XX[eX[61]] = eX[1]
              }
              for (VX(RX[eX[20]] = XX[eX[61]] ? fX(eX[49]) + fX(eX[72]) + fX(eX[33]) : fX(eX[49]) + fX(eX[102]) + fX(140), RX[eX[15]] = "", RX[-eX[62]] = eX[17]), RX[eX[63]] = eX[1]; RX[eX[63]] < RX[eX[1]].length; RX[eX[63]]++) VX(RX[-eX[62]] = RX[eX[1]].charCodeAt(RX[eX[63]]), RX[eX[15]] += RX[eX[20]].charAt(RX[-eX[62]] >>> eX[10] & eX[64]) + RX[eX[20]].charAt(RX[-eX[62]] & eX[64]));
              return RX[eX[15]]
            }

            function dX(...CX) {
              function fX(XX) {
                var RX, CX, fX, aX, nX, AX, oX, iX = 'pdbJfDVuBmNhAy{YzX>UClOjn~KqeLW?<#v!0RG*IS3/;H6%aEPscg1k)"i=or_tM9TF:Z@^x5]`[$w(,|8+247}&Q.';
                for (VX(RX = "" + (XX || ""), CX = RX.length, fX = [], aX = eX[1], nX = eX[1], AX = -eX[2]), oX = eX[1]; oX < CX; oX++) {
                  var LX = iX.indexOf(RX[oX]);
                  if (LX !== -eX[2])
                    if (AX < eX[1]) AX = LX;
                    else {
                      VX(AX += LX * eX[34], aX |= AX << nX, nX += (AX & eX[36]) > eX[37] ? eX[38] : eX[39]);
                      do {
                        VX(fX.push(aX & eX[11]), aX >>= eX[3], nX -= eX[3])
                      } while (nX > eX[24]);
                      AX = -eX[2]
                    }
                }
                return AX > -eX[2] && fX.push((aX | AX << nX) & eX[11]), QX(fX)
              }

              function aX(...XX) {
                return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = fX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
              }
              CX[eX[12]] = eX[2];
              try {
                XX[eX[2]]
              } catch (nX) {
                XX[eX[2]] = ""
              }
              for (VX(CX[eX[2]] = RX(141) + RX(eX[67]) + RX(143) + aX(144), CX[eX[15]] = "", CX[eX[29]] = CX[eX[1]].length), CX[eX[10]] = eX[1]; CX[eX[10]] < CX[eX[29]]; CX[eX[10]] += eX[29])
                for (CX[eX[14]] = CX[eX[1]].charCodeAt(CX[eX[10]]) << eX[54] | (CX[eX[10]] + eX[2] < CX[eX[29]] ? CX[eX[1]].charCodeAt(CX[eX[10]] + eX[2]) << eX[3] : eX[1]) | (CX[eX[10]] + eX[0] < CX[eX[29]] ? CX[eX[1]].charCodeAt(CX[eX[10]] + eX[0]) : eX[1]), CX[eX[22]] = eX[1]; CX[eX[22]] < eX[10]; CX[eX[22]]++) CX[eX[10]] * eX[3] + CX[eX[22]] * eX[22] > CX[eX[1]].length * eX[3] ? CX[eX[15]] += XX[eX[2]] : CX[eX[15]] += CX[eX[2]].charAt(CX[eX[14]] >>> eX[22] * (eX[29] - CX[eX[22]]) & eX[21]);
              return CX[eX[15]]
            }

            function hX(...XX) {
              var RX, CX, fX, aX;
              for (VX(XX[eX[12]] = eX[0], XX[-eX[65]] = XX[eX[2]].length, XX[eX[29]] = Array()), XX[eX[27]] = Array(Math.ceil(XX[eX[1]].length / eX[0])), RX = eX[1]; RX < XX[eX[27]].length; RX++) XX[eX[27]][RX] = XX[eX[1]].charCodeAt(RX * eX[0]) << eX[3] | XX[eX[1]].charCodeAt(RX * eX[0] + eX[2]);
              for (; XX[eX[27]].length > eX[1];) {
                for (VX(aX = Array(), fX = eX[1]), RX = eX[1]; RX < XX[eX[27]].length; RX++) VX(fX = (fX << eX[54]) + XX[eX[27]][RX], CX = Math.floor(fX / XX[-eX[65]]), fX -= CX * XX[-eX[65]]), (aX.length > eX[1] || CX > eX[1]) && (aX[aX.length] = CX);
                VX(XX[eX[29]][XX[eX[29]].length] = fX, XX[eX[27]] = aX)
              }
              for (XX[eX[13]] = "", RX = XX[eX[29]].length - eX[2]; RX >= eX[1]; RX--) XX[eX[13]] += XX[eX[2]].charAt(XX[eX[29]][RX]);
              for (XX[-eX[66]] = Math.ceil(XX[eX[1]].length * eX[3] / (Math.log(XX[eX[2]].length) / Math.log(eX[0]))), RX = XX[eX[13]].length; RX < XX[-eX[66]]; RX++) XX[eX[13]] = XX[eX[2]][eX[1]] + XX[eX[13]];
              return XX[eX[13]]
            }

            function PX(...XX) {
              var RX, CX;
              for (VX(XX[eX[12]] = eX[2], XX[eX[67]] = "", XX[eX[15]] = -eX[2]); ++XX[eX[15]] < XX[eX[1]].length;) VX(RX = XX[eX[1]].charCodeAt(XX[eX[15]]), CX = XX[eX[15]] + eX[2] < XX[eX[1]].length ? XX[eX[1]].charCodeAt(XX[eX[15]] + eX[2]) : eX[1]), eX[88] <= RX && RX <= eX[89] && eX[90] <= CX && CX <= eX[94] && VX(RX = eX[91] + ((RX & eX[68]) << eX[75]) + (CX & eX[68]), XX[eX[15]]++), RX <= eX[44] ? XX[eX[67]] += String.fromCharCode(RX) : RX <= 2047 ? XX[eX[67]] += String.fromCharCode(eX[47] | RX >>> eX[22] & eX[69], eX[45] | RX & eX[21]) : RX <= eX[78] ? XX[eX[67]] += String.fromCharCode(eX[98] | RX >>> eX[25] & eX[64], eX[45] | RX >>> eX[22] & eX[21], eX[45] | RX & eX[21]) : RX <= 2097151 && (XX[eX[67]] += String.fromCharCode(eX[99] | RX >>> eX[70] & eX[24], eX[45] | RX >>> eX[25] & eX[21], eX[45] | RX >>> eX[22] & eX[21], eX[45] | RX & eX[21]));
              return XX[eX[67]]
            }

            function GX(...XX) {
              for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = Array(XX[eX[1]].length >> eX[0])), XX[eX[72]] = eX[1]; XX[eX[72]] < XX[eX[20]].length; XX[eX[72]]++) XX[eX[20]][XX[eX[72]]] = eX[1];
              for (XX[eX[72]] = eX[1]; XX[eX[72]] < XX[eX[1]].length * eX[3]; XX[eX[72]] += eX[3]) XX[eX[20]][XX[eX[72]] >> eX[60]] |= (XX[eX[1]].charCodeAt(XX[eX[72]] / eX[3]) & eX[11]) << eX[74] - XX[eX[72]] % eX[73];
              return XX[eX[20]]
            }

            function NX(...XX) {
              for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = ""), XX[eX[0]] = eX[1]; XX[eX[0]] < XX[eX[1]].length * eX[73]; XX[eX[0]] += eX[3]) XX[eX[20]] += String.fromCharCode(XX[eX[1]][XX[eX[0]] >> eX[60]] >>> eX[74] - XX[eX[0]] % eX[73] & eX[11]);
              return XX[eX[20]]
            }

            function bX(...XX) {
              return XX[eX[12]] = eX[0], XX[eX[1]] >>> XX[eX[2]] | XX[eX[1]] << eX[73] - XX[eX[2]]
            }

            function uX(...XX) {
              return XX[eX[12]] = eX[0], XX[eX[1]] >>> XX[eX[2]]
            }

            function jX(...XX) {
              return XX[eX[12]] = eX[29], XX[eX[1]] & XX[eX[2]] ^ ~XX[eX[1]] & XX[eX[0]]
            }

            function SX(XX, RX, CX) {
              return XX & RX ^ XX & CX ^ RX & CX
            }

            function zX(...XX) {
              return XX[eX[12]] = eX[2], bX(XX[eX[1]], eX[0]) ^ bX(XX[eX[1]], eX[38]) ^ bX(XX[eX[1]], 22)
            }

            function WX(...XX) {
              return XX[eX[12]] = eX[2], bX(XX[eX[1]], eX[22]) ^ bX(XX[eX[1]], 11) ^ bX(XX[eX[1]], 25)
            }

            function ZX(...XX) {
              return XX[eX[12]] = eX[2], bX(XX[eX[1]], eX[24]) ^ bX(XX[eX[1]], eX[70]) ^ uX(XX[eX[1]], eX[29])
            }

            function JX(...XX) {
              return XX[eX[12]] = eX[2], bX(XX[eX[1]], 17) ^ bX(XX[eX[1]], eX[76]) ^ uX(XX[eX[1]], eX[75])
            }

            function pX(...RX) {
              var CX, fX, aX, nX, AX, oX, iX, LX, cX, dX, hX, PX;
              for (VX(RX[eX[12]] = eX[0], RX[eX[0]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), RX[eX[29]] = new Array(eX[77])), VX(RX[eX[1]][RX[eX[2]] >> eX[60]] |= eX[45] << eX[74] - RX[eX[2]] % eX[73], RX[eX[1]][(RX[eX[2]] + eX[77] >> eX[32] << eX[10]) + eX[64]] = RX[eX[2]]), cX = eX[1]; cX < RX[eX[1]].length; cX += eX[54]) {
                for (VX(CX = RX[eX[0]][eX[1]], fX = RX[eX[0]][eX[2]], aX = RX[eX[0]][eX[0]], nX = RX[eX[0]][eX[29]], AX = RX[eX[0]][eX[10]], oX = RX[eX[0]][eX[60]], iX = RX[eX[0]][eX[22]], LX = RX[eX[0]][eX[24]]), dX = eX[1]; dX < eX[77]; dX++) VX(RX[eX[29]][dX] = dX < eX[54] ? RX[eX[1]][dX + cX] : BX(BX(BX(JX(RX[eX[29]][dX - eX[0]]), RX[eX[29]][dX - eX[24]]), ZX(RX[eX[29]][dX - eX[64]])), RX[eX[29]][dX - eX[54]]), hX = BX(BX(BX(BX(LX, WX(AX)), jX(AX, oX, iX)), XX[eX[0]][dX]), RX[eX[29]][dX]), PX = BX(zX(CX), SX(CX, fX, aX)), LX = iX, iX = oX, oX = AX, AX = BX(nX, hX), nX = aX, aX = fX, fX = CX, CX = BX(hX, PX));
                VX(RX[eX[0]][eX[1]] = BX(CX, RX[eX[0]][eX[1]]), RX[eX[0]][eX[2]] = BX(fX, RX[eX[0]][eX[2]]), RX[eX[0]][eX[0]] = BX(aX, RX[eX[0]][eX[0]]), RX[eX[0]][eX[29]] = BX(nX, RX[eX[0]][eX[29]]), RX[eX[0]][eX[10]] = BX(AX, RX[eX[0]][eX[10]]), RX[eX[0]][eX[60]] = BX(oX, RX[eX[0]][eX[60]]), RX[eX[0]][eX[22]] = BX(iX, RX[eX[0]][eX[22]]), RX[eX[0]][eX[24]] = BX(LX, RX[eX[0]][eX[24]]))
              }
              return RX[eX[0]]
            }

            function BX(...XX) {
              return VX(XX[eX[12]] = eX[0], XX[eX[20]] = (XX[eX[1]] & eX[78]) + (XX[eX[2]] & eX[78]), XX[eX[79]] = (XX[eX[1]] >> eX[54]) + (XX[eX[2]] >> eX[54]) + (XX[eX[20]] >> eX[54])), XX[eX[79]] << eX[54] | XX[eX[20]] & eX[78]
            }
            return VX(XX[eX[12]] = eX[1], XX[eX[61]] = eX[1], XX[eX[2]] = ""), XX[eX[0]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: CX,
              b64: aX,
              any: nX,
              hex_hmac: fX,
              b64_hmac: aX,
              any_hmac: nX
            }
          }(), console.log(XX[eX[20]]))
        }();
        const CX = JX;
        return aX()[RX(145) + RX(146)](CX, XX[eX[0]]), aX()[RX(147)](XX[eX[1]], CX, aX()[RX(148)](CX, XX[eX[2]]))
      };

    function VX() {
      VX = function() {}
    }
    AX = (...XX) => {
      function RX(XX) {
        return typeof oX[XX] === eX[16] ? oX[XX] = function(...XX) {
          for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = '*FAWjdBIge<{D7]0Nz:bMf@2mr~xHlpT%&}X|i,`Q4kPOsw/?hE;YCuayo9U$8v5n>RL3^J6#G)K1.["SZ!q+t(_V=c', XX[eX[80]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[eX[80]].length, XX[eX[10]] = [], XX[-eX[64]] = eX[1], XX[-eX[7]] = eX[1], XX[eX[24]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[27]]; XX[eX[3]]++)
            if (XX[-eX[32]] = XX[eX[2]].indexOf(XX[eX[80]][XX[eX[3]]]), XX[-eX[32]] !== -eX[2])
              if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[-eX[32]];
              else {
                VX(XX[eX[24]] += XX[-eX[32]] * eX[34], XX[-eX[64]] |= XX[eX[24]] << XX[-eX[7]], XX[-eX[7]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                do {
                  VX(XX[eX[10]].push(XX[-eX[64]] & eX[11]), XX[-eX[64]] >>= eX[3], XX[-eX[7]] -= eX[3])
                } while (XX[-eX[7]] > eX[24]);
                XX[eX[24]] = -eX[2]
              } return XX[eX[24]] > -eX[2] && XX[eX[10]].push((XX[-eX[64]] | XX[eX[24]] << XX[-eX[7]]) & eX[11]), QX(XX[eX[10]])
        }(iX[XX]) : oX[XX]
      }
      XX[eX[12]] = eX[3], bX(149) in uX && function(...XX) {
        function RX(...XX) {
          for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = 'CfZbshtHTkIgSJlB_,3FP^oN`up9]8c1/#VmQ)|7nGO*=@e0.iX$?:>LWYUEMKrR[&"{~jwDA5ad64z;}(2x<!%yvq+', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[82]] = XX[eX[15]].length, XX[eX[10]] = [], XX[eX[14]] = eX[1], XX[eX[22]] = eX[1], XX[-eX[81]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[82]]; XX[eX[3]]++)
            if (XX[-eX[8]] = XX[eX[2]].indexOf(XX[eX[15]][XX[eX[3]]]), XX[-eX[8]] !== -eX[2])
              if (XX[-eX[81]] < eX[1]) XX[-eX[81]] = XX[-eX[8]];
              else {
                VX(XX[-eX[81]] += XX[-eX[8]] * eX[34], XX[eX[14]] |= XX[-eX[81]] << XX[eX[22]], XX[eX[22]] += (XX[-eX[81]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                do {
                  VX(XX[eX[10]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[eX[22]] -= eX[3])
                } while (XX[eX[22]] > eX[24]);
                XX[-eX[81]] = -eX[2]
              } return XX[-eX[81]] > -eX[2] && XX[eX[10]].push((XX[eX[14]] | XX[-eX[81]] << XX[eX[22]]) & eX[11]), QX(XX[eX[10]])
        }

        function CX(...XX) {
          return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = RX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
        }
        XX[eX[12]] = eX[1],
          function(...XX) {
            function RX(...XX) {
              for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = 'S`w{EX2vkugA<ZYIM!_Q.?}7*4=r%56]/+$93x^1y,|@:~>"z(&08;[#)mepUPHRTajiGosdCBFtLnNOhDJKlqcfVbW', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[0]].length, XX[-eX[87]] = [], XX[eX[85]] = eX[1], XX[-eX[86]] = eX[1], XX[eX[84]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[29]]; XX[eX[3]]++)
                if (XX[eX[83]] = XX[eX[20]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[eX[83]] !== -eX[2])
                  if (XX[eX[84]] < eX[1]) XX[eX[84]] = XX[eX[83]];
                  else {
                    VX(XX[eX[84]] += XX[eX[83]] * eX[34], XX[eX[85]] |= XX[eX[84]] << XX[-eX[86]], XX[-eX[86]] += (XX[eX[84]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                    do {
                      VX(XX[-eX[87]].push(XX[eX[85]] & eX[11]), XX[eX[85]] >>= eX[3], XX[-eX[86]] -= eX[3])
                    } while (XX[-eX[86]] > eX[24]);
                    XX[eX[84]] = -eX[2]
                  } return XX[eX[84]] > -eX[2] && XX[-eX[87]].push((XX[eX[85]] | XX[eX[84]] << XX[-eX[86]]) & eX[11]), QX(XX[-eX[87]])
            }

            function CX(XX) {
              return typeof oX[XX] === eX[16] ? oX[XX] = RX(iX[XX]) : oX[XX]
            }

            function fX(XX) {
              var RX, CX, fX, aX, nX = [];
              for (VX(RX = eX[1], CX = XX.length, fX = void 0, aX = void 0); RX < CX;) VX(fX = XX.charCodeAt(RX++), fX >= eX[88] && fX <= eX[89] && RX < CX ? (64512 & (aX = XX.charCodeAt(RX++))) == eX[90] ? nX.push(((fX & eX[68]) << eX[75]) + (aX & eX[68]) + eX[91]) : (nX.push(fX), RX--) : nX.push(fX));
              return nX
            }

            function aX(...RX) {
              for (VX(RX[eX[12]] = eX[2], RX[-eX[44]] = RX[eX[1]].length, RX[-eX[92]] = -eX[2], RX[eX[29]] = eX[17], RX[eX[72]] = ""); ++RX[-eX[92]] < RX[-eX[44]];) RX[eX[29]] = RX[eX[1]][RX[-eX[92]]], RX[eX[29]] > eX[78] && VX(RX[eX[29]] -= eX[91], RX[eX[72]] += XX[eX[93]](RX[eX[29]] >>> eX[75] & eX[68] | eX[88]), RX[eX[29]] = eX[90] | RX[eX[29]] & eX[68]), RX[eX[72]] += XX[eX[93]](RX[eX[29]]);
              return RX[eX[72]]
            }

            function nX(...XX) {
              if (XX[eX[12]] = eX[2], XX[eX[1]] >= eX[88] && XX[eX[1]] <= eX[94]) {
                function RX(...XX) {
                  for (VX(XX[eX[12]] = eX[2], XX[-eX[96]] = 'z9]x/%,1Q{n5<kKg#)WAY|=_`:oT4}(Ds~y.uVpN0e7CGJ*ji^[?b2ZXSRq6h;lw8@I$OHfvaPrdtU!+3>"McE&mBFL', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[0]].length, XX[eX[10]] = [], XX[eX[60]] = eX[1], XX[eX[9]] = eX[1], XX[eX[59]] = -eX[2]), XX[eX[95]] = eX[1]; XX[eX[95]] < XX[eX[29]]; XX[eX[95]]++)
                    if (XX[-eX[83]] = XX[-eX[96]].indexOf(XX[eX[0]][XX[eX[95]]]), XX[-eX[83]] !== -eX[2])
                      if (XX[eX[59]] < eX[1]) XX[eX[59]] = XX[-eX[83]];
                      else {
                        VX(XX[eX[59]] += XX[-eX[83]] * eX[34], XX[eX[60]] |= XX[eX[59]] << XX[eX[9]], XX[eX[9]] += (XX[eX[59]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                        do {
                          VX(XX[eX[10]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[eX[9]] -= eX[3])
                        } while (XX[eX[9]] > eX[24]);
                        XX[eX[59]] = -eX[2]
                      } return XX[eX[59]] > -eX[2] && XX[eX[10]].push((XX[eX[60]] | XX[eX[59]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
                }

                function CX(...XX) {
                  return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = RX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
                }
                throw Error(CX(150) + CX(151) + CX(152) + XX[eX[1]].toString(eX[54]).toUpperCase() + (CX(eX[83]) + CX(154) + CX(155) + CX(156)))
              }
            }

            function AX(...RX) {
              return RX[eX[12]] = eX[0], XX[eX[93]](RX[eX[1]] >> RX[eX[2]] & eX[21] | eX[45])
            }

            function LX(...RX) {
              return RX[eX[12]] = eX[2], (4294967168 & RX[eX[1]]) == eX[1] ? XX[eX[93]](RX[eX[1]]) : (RX[eX[97]] = "", (4294965248 & RX[eX[1]]) == eX[1] ? RX[eX[97]] = XX[eX[93]](RX[eX[1]] >> eX[22] & eX[69] | eX[47]) : (4294901760 & RX[eX[1]]) == eX[1] ? VX(nX(RX[eX[1]]), RX[eX[97]] = XX[eX[93]](RX[eX[1]] >> eX[25] & eX[64] | eX[98]), RX[eX[97]] += AX(RX[eX[1]], eX[22])) : (4292870144 & RX[eX[1]]) == eX[1] && VX(RX[eX[97]] = XX[eX[93]](RX[eX[1]] >> eX[70] & eX[24] | eX[99]), RX[eX[97]] += AX(RX[eX[1]], eX[25]), RX[eX[97]] += AX(RX[eX[1]], eX[22])), RX[eX[97]] += XX[eX[93]](RX[eX[1]] & eX[21] | eX[45]), RX[eX[97]])
            }

            function cX(...XX) {
              for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = fX(XX[eX[1]]), XX[-eX[100]] = XX[eX[20]].length, XX[eX[27]] = -eX[2], XX[eX[101]] = eX[17], XX[-eX[5]] = ""); ++XX[eX[27]] < XX[-eX[100]];) VX(XX[eX[101]] = XX[eX[20]][XX[eX[27]]], XX[-eX[5]] += LX(XX[eX[101]]));
              return XX[-eX[5]]
            }

            function dX(...RX) {
              function CX(...XX) {
                for (VX(XX[eX[12]] = eX[2], XX[eX[102]] = '#KfP6QBTUpwL9l?`7H@k=X4]xiJ/1t_Wqv&)$O2(yVb}ceudz!*"~mN:<>n3ojs8G,Z^{YhA+DCRM.E|a0gF;5r%[IS', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[0]].length, XX[eX[13]] = [], XX[-eX[48]] = eX[1], XX[eX[22]] = eX[1], XX[eX[24]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[29]]; XX[eX[3]]++)
                  if (XX[eX[6]] = XX[eX[102]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[eX[6]] !== -eX[2])
                    if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[eX[6]];
                    else {
                      VX(XX[eX[24]] += XX[eX[6]] * eX[34], XX[-eX[48]] |= XX[eX[24]] << XX[eX[22]], XX[eX[22]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                      do {
                        VX(XX[eX[13]].push(XX[-eX[48]] & eX[11]), XX[-eX[48]] >>= eX[3], XX[eX[22]] -= eX[3])
                      } while (XX[eX[22]] > eX[24]);
                      XX[eX[24]] = -eX[2]
                    } return XX[eX[24]] > -eX[2] && XX[eX[13]].push((XX[-eX[48]] | XX[eX[24]] << XX[eX[22]]) & eX[11]), QX(XX[eX[13]])
              }

              function fX(XX) {
                return typeof oX[XX] === eX[16] ? oX[XX] = CX(iX[XX]) : oX[XX]
              }
              if (RX[eX[12]] = eX[1], XX[eX[15]] >= XX[eX[75]]) {
                function aX(...XX) {
                  for (VX(XX[eX[12]] = eX[2], XX[eX[104]] = '3sFehDkCy:Q]>!Z"HXB,8#}(g%t`6&$4[);q+Ln=MTNSPzcpuKdR7l/?Y9.|arbE~fmIW{ji<_2JAU5v0Ow1G@x*oV^', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[-eX[45]] = XX[eX[0]].length, XX[eX[10]] = [], XX[eX[60]] = eX[1], XX[-eX[72]] = eX[1], XX[eX[105]] = -eX[2]), XX[-eX[103]] = eX[1]; XX[-eX[103]] < XX[-eX[45]]; XX[-eX[103]]++)
                    if (XX[eX[32]] = XX[eX[104]].indexOf(XX[eX[0]][XX[-eX[103]]]), XX[eX[32]] !== -eX[2])
                      if (XX[eX[105]] < eX[1]) XX[eX[105]] = XX[eX[32]];
                      else {
                        VX(XX[eX[105]] += XX[eX[32]] * eX[34], XX[eX[60]] |= XX[eX[105]] << XX[-eX[72]], XX[-eX[72]] += (XX[eX[105]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                        do {
                          VX(XX[eX[10]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[-eX[72]] -= eX[3])
                        } while (XX[-eX[72]] > eX[24]);
                        XX[eX[105]] = -eX[2]
                      } return XX[eX[105]] > -eX[2] && XX[eX[10]].push((XX[eX[60]] | XX[eX[105]] << XX[-eX[72]]) & eX[11]), QX(XX[eX[10]])
                }

                function nX(...XX) {
                  return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = aX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
                }
                throw Error(nX(157))
              }
              if (VX(RX[eX[106]] = XX[eX[10]][XX[eX[15]]] & eX[11], XX[eX[15]]++), (RX[eX[106]] & eX[47]) == eX[45]) return RX[eX[106]] & eX[21];
              throw Error(fX(158))
            }

            function hX(...RX) {
              function CX(...XX) {
                for (VX(XX[eX[12]] = eX[2], XX[-eX[29]] = 'PJK<3vi`@.Fq$R:;^D*5/1S"+]2Ih_9b{XcT}%80(M7U|jau=?z[x~>6WN#odtL)s&4CO,y!nVfeYGZkrlgApHEBmQw', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[eX[15]].length, XX[-eX[107]] = [], XX[-eX[109]] = eX[1], XX[eX[9]] = eX[1], XX[-eX[108]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[27]]; XX[eX[3]]++)
                  if (XX[eX[6]] = XX[-eX[29]].indexOf(XX[eX[15]][XX[eX[3]]]), XX[eX[6]] !== -eX[2])
                    if (XX[-eX[108]] < eX[1]) XX[-eX[108]] = XX[eX[6]];
                    else {
                      VX(XX[-eX[108]] += XX[eX[6]] * eX[34], XX[-eX[109]] |= XX[-eX[108]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[108]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                      do {
                        VX(XX[-eX[107]].push(XX[-eX[109]] & eX[11]), XX[-eX[109]] >>= eX[3], XX[eX[9]] -= eX[3])
                      } while (XX[eX[9]] > eX[24]);
                      XX[-eX[108]] = -eX[2]
                    } return XX[-eX[108]] > -eX[2] && XX[-eX[107]].push((XX[-eX[109]] | XX[-eX[108]] << XX[eX[9]]) & eX[11]), QX(XX[-eX[107]])
              }

              function fX(...XX) {
                return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = CX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
              }
              if (RX[eX[12]] = eX[1], VX(RX[eX[20]] = eX[17], RX[eX[15]] = eX[17], RX[eX[0]] = eX[17], RX[eX[113]] = eX[17], RX[eX[10]] = eX[17]), XX[eX[15]] > XX[eX[75]]) throw Error(bX(159));
              if (XX[eX[15]] == XX[eX[75]]) return eX[43];
              if (VX(RX[eX[20]] = XX[eX[10]][XX[eX[15]]] & eX[11], XX[eX[15]]++), (RX[eX[20]] & eX[45]) == eX[1]) return RX[eX[20]];
              if ((RX[eX[20]] & eX[98]) == eX[47]) {
                if (VX(RX[eX[15]] = dX(), RX[eX[10]] = (RX[eX[20]] & eX[69]) << eX[22] | RX[eX[15]]), RX[eX[10]] >= eX[45]) return RX[eX[10]];
                {
                  function aX(...XX) {
                    for (VX(XX[eX[12]] = eX[2], XX[eX[110]] = 'cFYPLmDUZTHNAjbfhGRoQeBtJkSEsMgKrCpIWadVOXniql15}+:,)u$"~>v=3`[z;{&w?*#2x%^(]90.<y4|6@7!_8/', XX[eX[109]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[eX[109]].length, XX[eX[10]] = [], XX[eX[60]] = eX[1], XX[eX[9]] = eX[1], XX[eX[59]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[27]]; XX[eX[3]]++)
                      if (XX[eX[6]] = XX[eX[110]].indexOf(XX[eX[109]][XX[eX[3]]]), XX[eX[6]] !== -eX[2])
                        if (XX[eX[59]] < eX[1]) XX[eX[59]] = XX[eX[6]];
                        else {
                          VX(XX[eX[59]] += XX[eX[6]] * eX[34], XX[eX[60]] |= XX[eX[59]] << XX[eX[9]], XX[eX[9]] += (XX[eX[59]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                          do {
                            VX(XX[eX[10]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[eX[9]] -= eX[3])
                          } while (XX[eX[9]] > eX[24]);
                          XX[eX[59]] = -eX[2]
                        } return XX[eX[59]] > -eX[2] && XX[eX[10]].push((XX[eX[60]] | XX[eX[59]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
                  }

                  function AX(...XX) {
                    return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = aX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
                  }
                  throw Error(AX(160))
                }
              }
              if ((RX[eX[20]] & eX[99]) == eX[98]) {
                if (VX(RX[eX[15]] = dX(), RX[eX[0]] = dX(), RX[eX[10]] = (RX[eX[20]] & eX[64]) << eX[25] | RX[eX[15]] << eX[22] | RX[eX[0]]), RX[eX[10]] >= 2048) return nX(RX[eX[10]]), RX[eX[10]];
                {
                  function LX(...XX) {
                    for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = 'e<CqT@W6jZ{(G)9PIu?:KzdnB+L27>.ils*D"}XQ~a^bvY%OM8JNpy|$HA1#t&E]ghS0/5F_w;U,3[mc4V=r!Rfkox`', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[15]].length, XX[-eX[112]] = [], XX[eX[60]] = eX[1], XX[eX[9]] = eX[1], XX[-eX[111]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[eX[29]]; XX[eX[3]]++)
                      if (XX[eX[32]] = XX[eX[2]].indexOf(XX[eX[15]][XX[eX[3]]]), XX[eX[32]] !== -eX[2])
                        if (XX[-eX[111]] < eX[1]) XX[-eX[111]] = XX[eX[32]];
                        else {
                          VX(XX[-eX[111]] += XX[eX[32]] * eX[34], XX[eX[60]] |= XX[-eX[111]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[111]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                          do {
                            VX(XX[-eX[112]].push(XX[eX[60]] & eX[11]), XX[eX[60]] >>= eX[3], XX[eX[9]] -= eX[3])
                          } while (XX[eX[9]] > eX[24]);
                          XX[-eX[111]] = -eX[2]
                        } return XX[-eX[111]] > -eX[2] && XX[-eX[112]].push((XX[eX[60]] | XX[-eX[111]] << XX[eX[9]]) & eX[11]), QX(XX[-eX[112]])
                  }

                  function cX(...XX) {
                    return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = LX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
                  }
                  throw Error(cX(161))
                }
              }
              if ((248 & RX[eX[20]]) == eX[99] && (VX(RX[eX[15]] = dX(), RX[eX[0]] = dX(), RX[eX[113]] = dX(), RX[eX[10]] = (RX[eX[20]] & eX[24]) << eX[70] | RX[eX[15]] << eX[25] | RX[eX[0]] << eX[22] | RX[eX[113]]), RX[eX[10]] >= eX[91] && RX[eX[10]] <= 1114111)) return RX[eX[10]];
              throw Error(fX(162))
            }

            function PX(RX) {
              var CX, nX;
              for (VX(XX[eX[10]] = fX(RX), XX[eX[75]] = XX[eX[10]].length, XX[eX[15]] = eX[1], CX = [], nX = void 0);
                (nX = hX()) !== eX[43];) CX.push(nX);
              return aX(CX)
            }
            XX[eX[12]] = eX[2], XX[eX[93]] = String.fromCharCode, VX(XX[eX[10]] = eX[17], XX[eX[75]] = eX[17], XX[eX[15]] = eX[17]), VX(XX[eX[1]].version = CX(163), XX[eX[1]].encode = cX, XX[eX[1]].decode = PX)
          }(typeof exports === bX(164) + CX(eX[63]) ? this.utf8 = {} : exports)
      }();
      const CX = XX[eX[1]][bX(eX[65])][RX(167) + RX(168) + RX(eX[138])](XX[eX[2]]);
      XX[eX[3]] = XX[eX[1]][RX(eX[114])][RX(171) + RX(172) + RX(173) + "s"](CX);
      const fX = XX[eX[3]] === eX[118] ? XX[eX[1]][RX(eX[114])][RX(eX[119]) + RX(eX[120]) + RX(eX[121]) + RX(eX[86])](XX[eX[2]], RX(eX[115]) + RX(eX[116]) + RX(eX[117]) + eX[14]) : XX[eX[3]][RX(eX[115]) + RX(eX[116]) + RX(eX[117]) + eX[14]],
        AX = XX[eX[3]] === eX[118] ? XX[eX[1]][RX(eX[114])][RX(eX[119]) + RX(eX[120]) + RX(eX[121]) + RX(eX[86])](XX[eX[2]], RX(eX[122]) + RX(eX[123]) + RX(eX[124])) : XX[eX[3]][RX(eX[122]) + RX(eX[123]) + RX(eX[124])];
      VX(aX()[RX(184)](jX, eX[1], eX[1], XX[eX[60]]), aX().ee(jX, jX, aX()[RX(185)], XX[eX[29]].heading), aX()[RX(186)](pX, XX[eX[10]].Ue), pX[eX[2]] = eX[1]);
      const LX = XX[eX[0]][RX(187) + RX(188)]();
      if (VX(XX[eX[3]] = XX[eX[1]][RX(eX[114])][RX(eX[108]) + RX(190) + RX(191) + RX(eX[47])](CX), XX[eX[32]] = XX[eX[3]] === eX[118] ? XX[eX[1]][RX(eX[114])][RX(eX[119]) + RX(eX[120]) + RX(eX[121]) + RX(eX[86])](XX[eX[2]], RX(eX[110]) + RX(eX[125])) : XX[eX[3]][RX(eX[110]) + RX(eX[125])]), !LX && aX()[eX[129]](pX) && (XX[eX[3]] === eX[118] ? XX[eX[1]][RX(eX[114])][RX(eX[119]) + RX(eX[120]) + RX(eX[121]) + RX(eX[86])](XX[eX[2]], RX(eX[126]) + RX(eX[127]) + RX(eX[128]) + RX(eX[103])) : XX[eX[3]][RX(eX[126]) + RX(eX[127]) + RX(eX[128]) + RX(eX[103])])) {
        function GX(...XX) {
          for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = '/1|~>]?2&4<%qXR)NZ*.b;=L7ACi!H{y@D"hxnIkVazMfl9$SJT(B^6Wus_FU:Gew3r`jE},QYvP5K+tg0[mdOp#oc8', XX[eX[15]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[15]].length, XX[eX[10]] = [], XX[eX[14]] = eX[1], XX[eX[22]] = eX[1], XX[eX[59]] = -eX[2]), XX[-eX[79]] = eX[1]; XX[-eX[79]] < XX[eX[29]]; XX[-eX[79]]++)
            if (XX[-eX[62]] = XX[eX[20]].indexOf(XX[eX[15]][XX[-eX[79]]]), XX[-eX[62]] !== -eX[2])
              if (XX[eX[59]] < eX[1]) XX[eX[59]] = XX[-eX[62]];
              else {
                VX(XX[eX[59]] += XX[-eX[62]] * eX[34], XX[eX[14]] |= XX[eX[59]] << XX[eX[22]], XX[eX[22]] += (XX[eX[59]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                do {
                  VX(XX[eX[10]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[eX[22]] -= eX[3])
                } while (XX[eX[22]] > eX[24]);
                XX[eX[59]] = -eX[2]
              } return XX[eX[59]] > -eX[2] && XX[eX[10]].push((XX[eX[14]] | XX[eX[59]] << XX[eX[22]]) & eX[11]), QX(XX[eX[10]])
        }

        function NX(XX) {
          return typeof oX[XX] === eX[16] ? oX[XX] = GX(iX[XX]) : oX[XX]
        }
        VX(BX(SX, jX, pX), BX(zX, pX, jX), aX()[RX(eX[131])](WX, pX, zX));
        const TX = aX()[NX(200)](pX),
          JX = aX()[NX(201)](jX, pX) / XX[eX[60]] / TX,
          MX = Math[NX(eX[28])](JX, eX[1]) + eX[2];
        if (XX[eX[60]] * XX[eX[60]] < aX()[eX[129]](zX)) {
          function UX() {
            var XX;
            VX(XX = function(...RX) {
              if (VX(RX[eX[12]] = eX[22], RX[eX[130]] = eX[118]), !(RX[eX[60]] < eX[1])) {
                if (RX[eX[60]] === eX[1]) return RX[eX[1]].push(RX[eX[2]]);
                for (RX[eX[15]] = RX[eX[0]]; RX[eX[15]] < RX[eX[29]] && !(RX[eX[10]][RX[eX[15]]] > RX[eX[60]]); RX[eX[15]]++) RX[eX[15]] > RX[eX[0]] && RX[eX[10]][RX[eX[15]]] === RX[eX[10]][RX[eX[15]] - eX[2]] || VX(RX[eX[130]] = Array.from(RX[eX[2]]), RX[eX[130]].push(RX[eX[10]][RX[eX[15]]]), XX(RX[eX[1]], RX[eX[130]], RX[eX[15]] + eX[2], RX[eX[29]], RX[eX[10]], RX[eX[60]] - RX[eX[10]][RX[eX[15]]]))
              }
            }, console.log((function(RX, CX) {
              var fX, aX = [];
              return VX(fX = RX.length, RX.sort(((XX, RX) => XX - RX)), XX(aX, [], eX[1], fX, RX, CX)), aX
            })))
          }
          NX(eX[35]) + "r" in uX && UX(), aX()[NX(204)](jX, jX, zX, MX)
        }
        VX(XX[eX[32]] = (0, nX.y)(XX[eX[32]], 1, Math[NX(eX[28])](eX[2], Math[NX(eX[87])](eX[1], -JX, eX[2] - TX / XX[eX[60]]))), aX()[NX(206)](jX, jX, WX))
      }
      const cX = ZX;
      if (VX(aX()[RX(eX[131])](cX, jX, pX), cX[eX[2]] = eX[1], XX[eX[75]] = aX()[RX(207)](cX)), !LX) {
        function FX() {
          console.log((function(...XX) {
            for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = XX[eX[1]].length, XX[eX[0]] = [], XX[eX[27]] = eX[1], XX[eX[13]] = eX[1], XX[eX[1]].sort(((XX, RX) => XX - RX))), XX[eX[14]] = eX[1]; XX[eX[14]] < XX[eX[20]]; XX[eX[14]]++)
              if (!(XX[eX[14]] > eX[1] && XX[eX[1]][XX[eX[14]]] === XX[eX[1]][XX[eX[14]] - eX[2]]))
                for (VX(XX[eX[27]] = XX[eX[14]] + eX[2], XX[eX[13]] = XX[eX[20]] - eX[2]); XX[eX[27]] < XX[eX[13]];)
                  if (XX[eX[1]][XX[eX[14]]] + XX[eX[1]][XX[eX[27]]] + XX[eX[1]][XX[eX[13]]] < eX[1]) XX[eX[27]]++;
                  else if (XX[eX[1]][XX[eX[14]]] + XX[eX[1]][XX[eX[27]]] + XX[eX[1]][XX[eX[13]]] > eX[1]) XX[eX[13]]--;
            else {
              for (XX[eX[0]].push([XX[eX[1]][XX[eX[14]]], XX[eX[1]][XX[eX[27]]], XX[eX[1]][XX[eX[13]]]]); XX[eX[27]] < XX[eX[13]] && XX[eX[1]][XX[eX[27]]] === XX[eX[1]][XX[eX[27]] + eX[2]];) XX[eX[27]]++;
              for (; XX[eX[27]] < XX[eX[13]] && XX[eX[1]][XX[eX[13]]] === XX[eX[1]][XX[eX[13]] - eX[2]];) XX[eX[13]]--;
              VX(XX[eX[27]]++, XX[eX[13]]--)
            }
            return XX[eX[0]]
          }))
        }
        RX(eX[140]) in uX && FX(), XX[eX[75]] *= XX[eX[32]]
      }
      const dX = XX[eX[22]][RX(209) + RX(210) + RX(eX[101])],
        hX = dX ? Math[RX(212)](dX, XX[eX[75]]) : XX[eX[75]];
      aX()[RX(213) + RX(214)](cX, cX);
      const PX = XX[eX[24]] !== eX[118] && void 0 !== XX[eX[24]] ? XX[eX[24]] : XX[eX[22]][RX(215) + RX(216) + RX(217) + RX(eX[111])];
      if (hX > eX[1]) {
        function xX(...XX) {
          for (VX(XX[eX[12]] = eX[2], XX[eX[20]] = '_LC?XQe=sHj9+31<(fbTJAc{w8}Sn>.U6v!/V,RFo74&5OMz*il2Y`BG|kN[I~gP)m@uZK0xqty$#%^ah]r"d:W;pED', XX[eX[132]] = "" + (XX[eX[1]] || ""), XX[eX[29]] = XX[eX[132]].length, XX[eX[10]] = [], XX[eX[14]] = eX[1], XX[eX[9]] = eX[1], XX[-eX[133]] = -eX[2]), XX[eX[41]] = eX[1]; XX[eX[41]] < XX[eX[29]]; XX[eX[41]]++)
            if (XX[eX[6]] = XX[eX[20]].indexOf(XX[eX[132]][XX[eX[41]]]), XX[eX[6]] !== -eX[2])
              if (XX[-eX[133]] < eX[1]) XX[-eX[133]] = XX[eX[6]];
              else {
                VX(XX[-eX[133]] += XX[eX[6]] * eX[34], XX[eX[14]] |= XX[-eX[133]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[133]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                do {
                  VX(XX[eX[10]].push(XX[eX[14]] & eX[11]), XX[eX[14]] >>= eX[3], XX[eX[9]] -= eX[3])
                } while (XX[eX[9]] > eX[24]);
                XX[-eX[133]] = -eX[2]
              } return XX[-eX[133]] > -eX[2] && XX[eX[10]].push((XX[eX[14]] | XX[-eX[133]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
        }

        function yX(XX) {
          return typeof oX[XX] === eX[16] ? oX[XX] = xX(iX[XX]) : oX[XX]
        }
        let kX = XX[eX[0]][RX(219) + RX(eX[105])] * PX;
        if (!LX) {
          function vX(...XX) {
            for (VX(XX[eX[12]] = eX[2], XX[-eX[106]] = '9JG:rl#q2p!>[Xu0L<(zAO`=+"P%d&YyK8BaHI;)3Qn?R]4|C7fjUb}$*/SD^vM5W,gV6@NEsT{kxi_ho~et1wc.mFZ', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[-eX[134]] = XX[eX[0]].length, XX[eX[10]] = [], XX[eX[135]] = eX[1], XX[eX[9]] = eX[1], XX[eX[24]] = -eX[2]), XX[eX[3]] = eX[1]; XX[eX[3]] < XX[-eX[134]]; XX[eX[3]]++)
              if (XX[-eX[124]] = XX[-eX[106]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[-eX[124]] !== -eX[2])
                if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[-eX[124]];
                else {
                  VX(XX[eX[24]] += XX[-eX[124]] * eX[34], XX[eX[135]] |= XX[eX[24]] << XX[eX[9]], XX[eX[9]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
                  do {
                    VX(XX[eX[10]].push(XX[eX[135]] & eX[11]), XX[eX[135]] >>= eX[3], XX[eX[9]] -= eX[3])
                  } while (XX[eX[9]] > eX[24]);
                  XX[eX[24]] = -eX[2]
                } return XX[eX[24]] > -eX[2] && XX[eX[10]].push((XX[eX[135]] | XX[eX[24]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
          }

          function KX(...XX) {
            return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = vX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
          }
          kX *= XX[eX[0]][RX(221) + KX(222)]
        }
        let mX = XX[eX[0]][RX(eX[136]) + yX(eX[98]) + "ss"] * hX;
        if (hX < .3 && (mX *= hX), kX > mX) {
          yX(225), kX = mX
        }
        VX(aX()[yX(eX[18])](cX, cX, kX), XX[eX[10]][yX(eX[85]) + yX(eX[31])](cX))
      }
      XX[eX[10]][RX(238) + eX[141]] = XX[eX[0]][RX(eX[62]) + RX(eX[116]) + eX[141]] * (LX ? fX : AX)
    }
  },
  39147: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX,
      h: () => oX
    });
    var fX = CX(39153),
      aX = CX(2110);
    const nX = 2,
      AX = 1,
      oX = {
        ao: 1,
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

    function iX(XX, RX, CX, oX, iX, LX, cX) {
      if (iX.speed) return (0, fX.c)(RX, CX, oX, iX, LX, cX, XX), void(iX.ticksToReachMaxIdleFriction = nX);
      const dX = oX.isOnGround(),
        hX = RX.bloxd.getSyncedClientOptions(RX.bloxd.getPlayerReader(CX)),
        PX = null === hX ? RX.bloxd.getClientPredictedOption(CX, "groundFrictionScale") : hX.groundFrictionScale,
        GX = null === hX ? RX.bloxd.getClientPredictedOption(CX, "airFrictionScale") : hX.airFrictionScale,
        NX = dX ? PX : GX,
        eX = Math.max(AX, NX),
        bX = iX.ticksToReachMaxIdleFriction / nX,
        QX = (0, aX.y)(eX, NX, bX);
      LX.friction = XX.standingFriction * ((null === hX ? RX.bloxd.getClientPredictedOption(CX, "airMomentumConservation") : hX.airMomentumConservation) ? QX : NX), iX.ticksToReachMaxIdleFriction > 0 && iX.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);