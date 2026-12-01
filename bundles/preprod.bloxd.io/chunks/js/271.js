export const id = 271;
export const ids = [271];
export const modules = {
  40787: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => lF
    });
    var HF = pF(182),
      oF = pF(39960);
    const vF = 1.2,
      WF = {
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
        QW: .5,
        IHF: !1
      },
      tF = {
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
        QW: .5,
        IHF: !1
      },
      KF = {
        physicsBodyDimensions: {
          width: HF.i.yy,
          height: HF.i.Jy
        },
        hitBoxDimensions: {
          width: HF.i.yy + .4,
          height: HF.i.Jy + .6
        },
        eyeHeight: HF.i.Jy * HF.i.playerEyeToHeightRatio,
        rideHeight: HF.i.Jy - .3,
        QW: .5,
        IHF: !1
      },
      zF = {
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
        QW: .5,
        IHF: !1
      },
      CF = {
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
        QW: .5,
        IHF: !1
      },
      qF = {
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
        QW: .5,
        IHF: !1
      },
      gF = {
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
        QW: .5,
        IHF: !1
      },
      iF = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: HF.i.yy,
            height: HF.i.Jy
          },
          hitBoxDimensions: {
            width: HF.i.yy + .4,
            height: HF.i.Jy + .6
          },
          eyeHeight: HF.i.Jy * HF.i.playerEyeToHeightRatio,
          rideHeight: HF.i.Jy - .1,
          QW: oF.e.QW,
          IHF: !0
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
        },
        Camel: {
          modelScale: vF,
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
        },
        "Cave Golem": WF,
        "Draugr Zombie": {
          ...KF,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": KF,
        "Frost Golem": WF,
        "Frost Zombie": {
          ...KF,
          defaultPose: "zombie"
        },
        "Frost Skeleton": KF,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: HF.i.yy,
            height: HF.i.Jy
          },
          hitBoxDimensions: {
            width: HF.i.yy + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          QW: .5,
          IHF: !1
        },
        Wolf: zF,
        Bear: CF,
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
          QW: .5,
          IHF: !1
        },
        Stag: qF,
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
          QW: .5,
          IHF: !1
        },
        Gorilla: gF,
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
          QW: .5,
          IHF: !1
        },
        "Draugr Huntress": KF,
        "Magma Golem": WF,
        "Spirit Golem": WF,
        "Spirit Wolf": zF,
        "Spirit Bear": CF,
        "Spirit Stag": qF,
        "Spirit Gorilla": gF,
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: HF.i.yy,
            height: HF.i.Jy
          },
          hitBoxDimensions: {
            width: HF.i.yy + .4,
            height: HF.i.Jy + .6
          },
          eyeHeight: HF.i.Jy * HF.i.playerEyeToHeightRatio,
          rideHeight: HF.i.Jy - .1,
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: HF.i.yy,
            height: HF.i.Jy
          },
          hitBoxDimensions: {
            width: HF.i.yy + .4,
            height: HF.i.Jy + .6
          },
          eyeHeight: HF.i.Jy * HF.i.playerEyeToHeightRatio,
          rideHeight: HF.i.Jy - .1,
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
        },
        Zombie: {
          ...KF,
          defaultPose: "zombie"
        },
        Skeleton: KF,
        Mummy: {
          ...KF,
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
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
          QW: .5,
          IHF: !1
        },
        "Iron Guardian": tF,
        "Gold Guardian": tF,
        "Diamond Guardian": tF,
        "Moonstone Guardian": tF,
        "Iron Goofy Golem": tF,
        "Gold Goofy Golem": tF,
        "Diamond Goofy Golem": tF,
        "Moonstone Goofy Golem": tF,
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
          QW: .5,
          IHF: !1
        }
      };

    function lF(FF) {
      return iF[FF]
    }
  },
  39390: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    const HF = {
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
  39968: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(375),
      oF = pF.n(HF),
      vF = pF(2197);
    let WF;
    var tF, KF, zF, CF, qF, gF, iF, lF, sF;
    const ZF = [2, 0, 1, 8, 136, 18, 107, 7, 110, "f", "d", 255, "length", 3, "b", 72, "undefined", void 0, 114, "c", "a", 63, 6, "fromCodePoint", 12, "push", 37, 152, 82, 81, 91, "e", 8191, 88, 13, 14, 113, 80, 121, 5, 4, 40, 16, 512, 235, 94, 33, 176, 219, 15, "h", 173, 9, 180, 116, 84, 36, 1023, 127, 31, 128, 32, 73, 24, 10, 19, 64, 249, 65535, 218, 105, 167, 28, "i", 130, 222, "g", 231, 208, 123, 124, 125, null, 119, 120, 122, 126, 115, 117, 118, 134, 135, 61, 27, 11, 174, !1, "ei", 150, 83, 101, 191, 225, "on"];

    function yF(...FF) {
      return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = function(...FF) {
        for (IF(FF[ZF[12]] = ZF[2], FF[ZF[5]] = 'Js50]/!7$)+cQX,vw1l3Z[{6H"R(S:KU=fzTFxPp^.?dy2<u@EmCeMhi~>ka}D|t;8BLgV9q`_r#oY%A4jIOGWbnN&*', FF[ZF[0]] = "" + (FF[ZF[1]] || ""), FF[-ZF[4]] = FF[ZF[0]].length, FF[ZF[10]] = [], FF[ZF[8]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[7]] = -ZF[2]), FF[ZF[3]] = ZF[1]; FF[ZF[3]] < FF[-ZF[4]]; FF[ZF[3]]++)
          if (FF[-ZF[6]] = FF[ZF[5]].indexOf(FF[ZF[0]][FF[ZF[3]]]), FF[-ZF[6]] !== -ZF[2])
            if (FF[ZF[7]] < ZF[1]) FF[ZF[7]] = FF[-ZF[6]];
            else {
              IF(FF[ZF[7]] += FF[-ZF[6]] * ZF[30], FF[ZF[8]] |= FF[ZF[7]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[7]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
              do {
                IF(FF[ZF[10]].push(FF[ZF[8]] & ZF[11]), FF[ZF[8]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
              } while (FF[ZF[9]] > ZF[7]);
              FF[ZF[7]] = -ZF[2]
            } return FF[ZF[7]] > -ZF[2] && FF[ZF[10]].push((FF[ZF[8]] | FF[ZF[7]] << FF[ZF[9]]) & ZF[11]), JF(FF[ZF[10]])
      }(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
    }

    function JF(...FF) {
      return FF[ZF[12]] = ZF[2], typeof CF !== ZF[16] && CF ? (new CF).decode(new qF(FF[ZF[1]])) : typeof gF !== ZF[16] && gF ? gF.from(FF[ZF[1]]).toString("utf-8") : sF(FF[ZF[1]])
    }

    function RF() {}
    IF(tF = {}, KF = ["D@hUh<aX3QJuc5", "|6a:*_*^a$Xwc5=:ICPe{mi6X,", "Kz1(,Fx70h+Kj@9PAc;)+FACAl?i}a/3fz97QrQH$+CoZunz+xx7", "}ZJhzT]lKB*<!DK?G2N_(OJF0", 'IZr=*P&TUtswc5s6g0"#1|ftL>M]>Hn.B2MSZmutac', 'xCPeRPGH?ci_Rjc"1s', "v=uS/Vy4c18T.wNww>Zi6OWVlhuo!PD:NSN!", 'g!po_on6z38t3R#R}|}Mw>3:w>AtZ({^@RiS>Ab|a8HH3IV"p|BCnfJ', 'Eh%]s@SQ#8`=ZqJF^|@_QrSHHZ~oF]Zz"g[Se#!b9kK|BEU:LJ', "?8,7O|{H6;mcx]]U_,%UZ%/3Q,c+ikoRo,qEIOhl^Xe", 'fC+#8}?<7imH/wt1zr+=6m$HSa%sS0]d(<$hnm[."k&YRxB1M)0', ':Zd:>Mtspk=,"FgU66%Sn2l$5QL,4v7x', "&zQ+|`zH0QNFu9/HXt)`+bb4xXKV.@!", ')>pSRO%e%Mc#z"R:', "x}97*hC7@BrM/wbSPq,)#>6sQ8`c+/", 'zr3=UDe;V3W"qPa:6=1h*%$F_1sKSaEpGab]HoJKB33!ARw^AUn]', "bZ#Y8F@lI}T+WHPUzhGM}GmKfBkY=a9P6h>=fDIH@vi", "<^9U+F<e7Z&9WHMzcEO/$m0.TQ;_mI$", "mU9UPuqs", "lCHh<I~l%~$@$pn{TC9SnfA:F;QXNaRFj9Di.hY>!", "E8w#%m(:yMK8s", "+g(YU__C*1?ag(4pd|K]Nm}lOh%FIVd3<ga:R", "slc=x###O):VUO4(npw!)bsTnXCUo(R:f>Zrw", 'GzJK]F":^1%rN4C(x!FYor"3%vke(,Q', "h8yr.~Sr<~)#z/A^*|KE!F0.NZoFF0l(", "(gPE{oqX?|po%E81(qj$T^jsoc])cR&zaz_CJ<Ys", "~RYmxg4^8twzkDWS?8{7:T^Q(1L=VF~?Xs", ":8Fik9%^|MPSV@!", "m!u]`|&:o~3`kk(TG9z(0zst2Mf", "q)7eN%;!O3%cX@W(0>7eorb^nX,1(,K6ws", "MZ3YoVZ;(8p@]Ojp<zWqEx3.8t}Eq9>.LC#=yDtV#cILJ`t6o2:i.DJ", "{:Dr!jf.Q8QgORFx#zUo0@J", "KQA_4|Z<1vlK*EG(", "x}nS8GQ$3;5x=aISJ^gM5M2Xqk`=PDxxj,c`9j<Kv[", "t0O/8`.>g3d[e00lstVRpD4H7XoE5DkSx)VRO>v3+aQI_}Px]EXir|ebQ,", 'X])(wiR$(aH@BXR.+:TY;@Hew}SH|Xc"5>n_EgA>f)B_3,a6$6#=~p[3b3', 'y>#mcrIed84]sG":=@O=wm27Avtsya.ph@276mze$8WM_]LK+=US.#)s', '5Qs#>GjC,t}aakPPk|a${ms#IQD]?"^xEUb7UeXu/3QgmxwZ}8/iT#iX1tp', "g0]m,j|<=)?VMEzl[Qp]5M&s", "YzYUAm6sk88cJv!", 'R}e+8FP;;}br%5/3VUQ:vro<O>0Ckj]lj@"C.4*eG>J58@f6|^5', "^R5CSuJF8>+8MwbS0R{U$iMT,tI=+/", 'wq*MJ`le(1N">F/3,R*$M#,<ut2+,/;:P|DiWoZktlH', "M0+=LM6MLhJ#dRMS", "?|<oD@!F];+kuIz1eqtE3V7sbXXA.]plm>4)u9J", 'tzG:)@17w>3`2DKFXgxr9r:7C}`]H(dPzhy7?T,5Mk4="@dPG?(`tkDs', '|@@CeY;<kZv1<"o38g3+puI^2cT`~v>TU<d`n>LV8>__%5VHbJ', '2zp_]r/3Ch)!(PC.S<veaAzr%~%FV`0"H=USn>[3=}h_40TFpC]Y^Ens', "(6hoGV/3@>qcvR>.5EICP^kKeXp@hX]lh6m(#PJ", "8S_!tzb^f)/xC9N{I8+YuCv7kaB=#Pdp|,]+wFCWUv", "NZfh4>bHWh2|?DR:n2%E:WFeh;c0w0;l6v$hhpze!", "|6C=U_7M0QIv=uR:KhK7I>mk]3^o!/XP", "e6Wq4e)7m)2[Z(FU3!eMkGrH$id459U6E2`!?xIz>,hB<X$UNzsK!rfu7", "$]ioD`I^y~s%n9D:42F7", "#a}+c>B4>8g=$0,3Iaf!g|h5", "iC5CH^4ey$x_O0,", "lxPoFg[T#1&LG}Z^pgeMLr5?D,[oc0", 'o|MoB|6MGX*rq(L"t@r=mIX7Raelf`(.GaqSHmk<7', '!Rr=)|vVwBo:GvEpnz<S*eN^5t,8rV+"2ZfC|<1"y,[k)@$326E!4mZ5', "xQhUfD@^B}$gs", '"<jhp_.7xk5DdPpx*2OR/}m5', '(<Q:">?lBQ%sT9$UC2A!.E*Ht}WYJ', "3<j!Jr]?HXY4s", "M2hU*h3XM3qY;0", ")]S+=_TuZ;<[sGc3V@hSl|5l|l@7n5", "4|`!pI$<+,PAp0", "A|[en%ykVX{iov1(T6KeXiTXIQR02w#REq6%jjJ", "^|!i]}WT@B#cL9TU", "7gto}Yn>yaa]pRiSiaLrVAJ", '*1^_&_*40>;"H0P3/}Fik`>:YlC,4u".dCw%D}0nNZBT5/', 'fQaMze1"S1"kf@MT.g273', 'Cxb]rV177+wx"`*wC!KU4jNe~1,kZ0mSZ!)!PuC.C}&LJ', "{<ne*_UuX,XDRD0K8zYR=a}b/3tBswGSFgj=5<le}1$hGa;H|@9E)bKQ/", "{r_C.uE7|vl#zP;?qc#YmxQF/kl@FOs1G9q)4jsVsvPB@(&SUhu!", "lth7~<EX]3*{v,,^7<ECROZkI>g4Qp)", "b8b]A|.X!+0X9XbwQs", "n9ZUtklrV3EoH0S1zxQ+BF1:Q,O~Bj9Hi!4)x#3XQaB[j@0l2xJhqm@5", "dZ)h3aR;!", "Sh}MCI{k}87A(,3SPqD7", "U<Nh8jh^o~ol#,J?1x;_grJ", "X>B$T4q7X[", "hh~EfWEWx3fAq9G(u>6K~t>.0", "6gq)0@542M/gqv/l%,JfIPJ", '"GRWpFAU', "HpI<)}|G", ">LWr", "iAwC8mV)x|g", ')Y"Rxz;GI52', "Jf0Cs/$O3<f", "qo=SxJyHv04", '=fj"IV+L#5?', 'JRh0"JGDQ]o', "=f:0i}<L}5f", "{IZ;ecVS", "2A$MGl)8", "dS!d_BP8", "~EOT#", "dS!dh[%^", "97$/f", "$;tvuxD~u=)>H7", "==q@D6(FrwG[.(", "DAfB>A($IkG7:i", ">lT9`9&Rt$:3aJ", 'C?[WY<%tC"E3ma', "46k:4/TQWB;", "BCPUYjZ5", "oHD3M{gf", "BQ#k", "92DkJrb", "BHPs", "oz`)}9J", "<A5k7Pg!", "RA1X{pg!", "AA:k", "PbQ0DS9", "<A.v*8?!", ";ABPgP[!", "xC.vaN_!", "EK#v[", "<A.vgP[!", "xC5kRZ#!", "?]srEp<!", "ZxsEEN?!", "SiLEFv<!", "lipPv%[!", "XCv4M.b!", "&]1XcZ[!", 'E"pPDvte', "u@@EU", "fA5k", ":A.42", "]K&Ef", "Xwdi5_m!", "LDO0U", "&]iE|>7!", "E0irfp9", "&]iEUNR!", "xCsEaPKe", "XC=EqZw!", 'f"pPDv9', "&]iEUNofl2", "EDgv)NL2Py", "n3irA42%1", "FFKee.h}", "no8>5Jzr", "+)tRt%!r", "@jSEm}~M", "Q9`Z", "GY!a", "OgfB", "pt!a", "GYDBI", "CH{B", "dW>Z", "BD=r", "{A#vN%]!", "e^Hkmuo!", "RgSP%%g!", "=0Wr", "V]O0", "lKiEV.b!", "L4Wr", "RKWE8P#!", 'K"O|KZ7!', "Fl[kZ%[!", "dbSBqZ9", "B84>5bAs", "&Q4G", "w~z>+g#s", "uWwX3@$", ".HZi3g;s", "V~4>kxNs", "eQzGvO7", "f51QBPbm", "gzU%+", ">ipPv%[!", "RKWE=vj!"]), IF(zF = function(...FF) {
      IF(FF[ZF[12]] = ZF[1], FF[ZF[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], FF[ZF[2]] = ZF[17], FF[ZF[0]] = []);
      try {
        IF(FF[ZF[2]] = Object, FF[ZF[0]][ZF[25]]("".__proto__.constructor.name))
      } catch (KF) {}
      FF: for (FF[ZF[13]] = ZF[1]; FF[ZF[13]] < FF[ZF[14]][ZF[12]]; FF[ZF[13]]++) try {
        for (FF[ZF[2]] = FF[ZF[14]][FF[ZF[13]]](), FF[ZF[15]] = ZF[1]; FF[ZF[15]] < FF[ZF[0]][ZF[12]]; FF[ZF[15]]++)
          if (typeof FF[ZF[2]][FF[ZF[0]][FF[ZF[15]]]] === ZF[16]) continue FF;
        return FF[ZF[2]]
      } catch (KF) {}
      return FF[ZF[2]] || this
    }() || {}, CF = zF.TextDecoder, qF = zF.Uint8Array, gF = zF.oq, iF = zF.String || String, lF = zF.Array || Array, sF = function(...FF) {
      return IF(FF[ZF[12]] = ZF[1], FF[ZF[4]] = new lF(ZF[60]), FF[ZF[26]] = iF[ZF[23]] || iF.fromCharCode, FF[ZF[0]] = []),
        function(...jF) {
          for (IF(jF[ZF[12]] = ZF[2], jF[ZF[20]] = ZF[17], jF[ZF[0]] = ZF[17], jF[ZF[19]] = jF[ZF[1]][ZF[12]], FF[ZF[0]][ZF[12]] = ZF[1]), jF[-ZF[18]] = ZF[1]; jF[-ZF[18]] < jF[ZF[19]];) IF(jF[ZF[0]] = jF[ZF[1]][jF[-ZF[18]]++], jF[ZF[0]] <= ZF[58] ? jF[ZF[20]] = jF[ZF[0]] : jF[ZF[0]] <= 223 ? jF[ZF[20]] = (jF[ZF[0]] & ZF[59]) << ZF[22] | jF[ZF[1]][jF[-ZF[18]]++] & ZF[21] : jF[ZF[0]] <= 239 ? jF[ZF[20]] = (jF[ZF[0]] & ZF[49]) << ZF[24] | (jF[ZF[1]][jF[-ZF[18]]++] & ZF[21]) << ZF[22] | jF[ZF[1]][jF[-ZF[18]]++] & ZF[21] : iF[ZF[23]] ? jF[ZF[20]] = (jF[ZF[0]] & ZF[7]) << ZF[5] | (jF[ZF[1]][jF[-ZF[18]]++] & ZF[21]) << ZF[24] | (jF[ZF[1]][jF[-ZF[18]]++] & ZF[21]) << ZF[22] | jF[ZF[1]][jF[-ZF[18]]++] & ZF[21] : (jF[ZF[20]] = ZF[21], jF[-ZF[18]] += ZF[13]), FF[ZF[0]][ZF[25]](FF[ZF[4]][jF[ZF[20]]] || (FF[ZF[4]][jF[ZF[20]]] = FF[ZF[26]](jF[ZF[20]]))));
          return FF[ZF[0]].join("")
        }
    }());
    const DF = oF()[yF(ZF[70])](),
      hF = oF()[yF(ZF[70])](),
      bF = oF()[yF(ZF[70])](),
      OF = oF()[yF(ZF[70])](),
      YF = oF()[yF(ZF[70])](),
      XF = oF()[yF(ZF[70])](),
      QF = oF()[yF(ZF[70])](),
      mF = (...FF) => {
        function jF(...FF) {
          return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = function(...FF) {
            for (IF(FF[ZF[12]] = ZF[2], FF[ZF[2]] = 'bwfpv8yGk2sW1eZA<R>}aPK?m6$B)!J:34gCYo"FOI0H;nXMj~^D/|.L5cENSU(=9i@t{lVrT]Q+z_d*,7u#h&[qx`%', FF[ZF[71]] = "" + (FF[ZF[1]] || ""), FF[ZF[13]] = FF[ZF[71]].length, FF[ZF[40]] = [], FF[ZF[69]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[7]] = -ZF[2]), FF[ZF[72]] = ZF[1]; FF[ZF[72]] < FF[ZF[13]]; FF[ZF[72]]++)
              if (FF[ZF[73]] = FF[ZF[2]].indexOf(FF[ZF[71]][FF[ZF[72]]]), FF[ZF[73]] !== -ZF[2])
                if (FF[ZF[7]] < ZF[1]) FF[ZF[7]] = FF[ZF[73]];
                else {
                  IF(FF[ZF[7]] += FF[ZF[73]] * ZF[30], FF[ZF[69]] |= FF[ZF[7]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[7]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
                  do {
                    IF(FF[ZF[40]].push(FF[ZF[69]] & ZF[11]), FF[ZF[69]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
                  } while (FF[ZF[9]] > ZF[7]);
                  FF[ZF[7]] = -ZF[2]
                } return FF[ZF[7]] > -ZF[2] && FF[ZF[40]].push((FF[ZF[69]] | FF[ZF[7]] << FF[ZF[9]]) & ZF[11]), JF(FF[ZF[40]])
          }(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
        }
        FF[ZF[12]] = ZF[13];
        const pF = XF;
        return oF()[jF(106) + jF(ZF[6])](pF, FF[ZF[0]]), oF()[jF(108)](FF[ZF[1]], pF, oF()[jF(109)](pF, FF[ZF[2]]))
      };

    function IF() {
      IF = function() {}
    }
    WF = (...FF) => {
      function jF(...FF) {
        return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = function(...FF) {
          for (IF(FF[ZF[12]] = ZF[2], FF[ZF[2]] = '9e!@^:1Gr0kzgn;A7y<2#5){jU]L[*fBEcb&Rl?(CqhKMxmVoI_i,HwXJ"$=D`F3O/6s.>SpQ|4tPvN~Z%uW+8T}Yad', FF[ZF[74]] = "" + (FF[ZF[1]] || ""), FF[ZF[19]] = FF[ZF[74]].length, FF[-ZF[77]] = [], FF[ZF[5]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[76]] = -ZF[2]), FF[ZF[3]] = ZF[1]; FF[ZF[3]] < FF[ZF[19]]; FF[ZF[3]]++)
            if (FF[-ZF[75]] = FF[ZF[2]].indexOf(FF[ZF[74]][FF[ZF[3]]]), FF[-ZF[75]] !== -ZF[2])
              if (FF[ZF[76]] < ZF[1]) FF[ZF[76]] = FF[-ZF[75]];
              else {
                IF(FF[ZF[76]] += FF[-ZF[75]] * ZF[30], FF[ZF[5]] |= FF[ZF[76]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[76]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
                do {
                  IF(FF[-ZF[77]].push(FF[ZF[5]] & ZF[11]), FF[ZF[5]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
                } while (FF[ZF[9]] > ZF[7]);
                FF[ZF[76]] = -ZF[2]
              } return FF[ZF[76]] > -ZF[2] && FF[-ZF[77]].push((FF[ZF[5]] | FF[ZF[76]] << FF[ZF[9]]) & ZF[11]), JF(FF[-ZF[77]])
        }(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
      }
      FF[ZF[12]] = ZF[3];
      const pF = FF[ZF[1]][yF(ZF[8])][jF(111) + jF(112) + jF(ZF[36])](FF[ZF[2]]);
      FF[-ZF[78]] = FF[ZF[1]][jF(ZF[18])][jF(ZF[87]) + jF(ZF[54]) + jF(ZF[88]) + jF(ZF[89])](pF);
      const HF = FF[-ZF[78]] === ZF[82] ? FF[ZF[1]][jF(ZF[18])][jF(ZF[83]) + jF(ZF[84]) + jF(ZF[38]) + jF(ZF[85])](FF[ZF[2]], jF(ZF[79]) + jF(ZF[80]) + jF(ZF[81]) + ZF[31]) : FF[-ZF[78]][jF(ZF[79]) + jF(ZF[80]) + jF(ZF[81]) + ZF[31]],
        WF = FF[-ZF[78]] === ZF[82] ? FF[ZF[1]][jF(ZF[18])][jF(ZF[83]) + jF(ZF[84]) + jF(ZF[38]) + jF(ZF[85])](FF[ZF[2]], jF(ZF[86]) + jF(ZF[58]) + jF(ZF[60])) : FF[-ZF[78]][jF(ZF[86]) + jF(ZF[58]) + jF(ZF[60])];
      IF(oF()[jF(129)](DF, ZF[1], ZF[1], FF[ZF[39]]), oF().hZ(DF, DF, oF()[jF(ZF[74])], FF[ZF[13]].heading), oF()[jF(131)](QF, FF[ZF[40]].aZ), QF[ZF[2]] = ZF[1]);
      const zF = FF[ZF[0]][jF(132) + jF(133)]();
      if (IF(FF[-ZF[78]] = FF[ZF[1]][jF(ZF[18])][jF(ZF[87]) + jF(ZF[54]) + jF(ZF[88]) + jF(ZF[89])](pF), FF[ZF[52]] = FF[-ZF[78]] === ZF[82] ? FF[ZF[1]][jF(ZF[18])][jF(ZF[83]) + jF(ZF[84]) + jF(ZF[38]) + jF(ZF[85])](FF[ZF[2]], jF(ZF[90]) + jF(ZF[91])) : FF[-ZF[78]][jF(ZF[90]) + jF(ZF[91])]), !zF && oF()[ZF[97]](QF) && (FF[-ZF[78]] === ZF[82] ? FF[ZF[1]][jF(ZF[18])][jF(ZF[83]) + jF(ZF[84]) + jF(ZF[38]) + jF(ZF[85])](FF[ZF[2]], jF(ZF[4]) + jF(137) + jF(138) + jF(139)) : FF[-ZF[78]][jF(140) + jF(141) + jF(142)])) {
        function lF(...FF) {
          for (IF(FF[ZF[12]] = ZF[2], FF[ZF[2]] = 'MC}XHDKcZaBmWJsYEnRNkfiGAbtOIdSQVrhTqFPlx~og]|1p_:5Lj{Ue=7<`926w!v)@%,/*30z>4y^;$#.?u([&"8+', FF[ZF[67]] = "" + (FF[ZF[1]] || ""), FF[ZF[19]] = FF[ZF[67]].length, FF[ZF[40]] = [], FF[ZF[39]] = ZF[1], FF[ZF[22]] = ZF[1], FF[ZF[7]] = -ZF[2]), FF[ZF[50]] = ZF[1]; FF[ZF[50]] < FF[ZF[19]]; FF[ZF[50]]++)
            if (FF[ZF[73]] = FF[ZF[2]].indexOf(FF[ZF[67]][FF[ZF[50]]]), FF[ZF[73]] !== -ZF[2])
              if (FF[ZF[7]] < ZF[1]) FF[ZF[7]] = FF[ZF[73]];
              else {
                IF(FF[ZF[7]] += FF[ZF[73]] * ZF[30], FF[ZF[39]] |= FF[ZF[7]] << FF[ZF[22]], FF[ZF[22]] += (FF[ZF[7]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
                do {
                  IF(FF[ZF[40]].push(FF[ZF[39]] & ZF[11]), FF[ZF[39]] >>= ZF[3], FF[ZF[22]] -= ZF[3])
                } while (FF[ZF[22]] > ZF[7]);
                FF[ZF[7]] = -ZF[2]
              } return FF[ZF[7]] > -ZF[2] && FF[ZF[40]].push((FF[ZF[39]] | FF[ZF[7]] << FF[ZF[22]]) & ZF[11]), JF(FF[ZF[40]])
        }

        function sF(...FF) {
          return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = lF(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
        }

        function XF(...FF) {
          function jF(...FF) {
            return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = function(...FF) {
              for (IF(FF[ZF[12]] = ZF[2], FF[ZF[20]] = 'NrM3fZ>c~S1|i29#."uT;_6n8(Vpkv<gb4)?yBqe&zl+`jQ!LP%E=[mJ^x}FK{G],*hW0s5/w$aRU@7DYtAXOCHdoI:', FF[-ZF[93]] = "" + (FF[ZF[1]] || ""), FF[-ZF[92]] = FF[-ZF[93]].length, FF[ZF[94]] = [], FF[ZF[95]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[76]] = -ZF[2]), FF[ZF[3]] = ZF[1]; FF[ZF[3]] < FF[-ZF[92]]; FF[ZF[3]]++)
                if (FF[ZF[52]] = FF[ZF[20]].indexOf(FF[-ZF[93]][FF[ZF[3]]]), FF[ZF[52]] !== -ZF[2])
                  if (FF[ZF[76]] < ZF[1]) FF[ZF[76]] = FF[ZF[52]];
                  else {
                    IF(FF[ZF[76]] += FF[ZF[52]] * ZF[30], FF[ZF[95]] |= FF[ZF[76]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[76]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
                    do {
                      IF(FF[ZF[94]].push(FF[ZF[95]] & ZF[11]), FF[ZF[95]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
                    } while (FF[ZF[9]] > ZF[7]);
                    FF[ZF[76]] = -ZF[2]
                  } return FF[ZF[76]] > -ZF[2] && FF[ZF[94]].push((FF[ZF[95]] | FF[ZF[76]] << FF[ZF[9]]) & ZF[11]), JF(FF[ZF[94]])
            }(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
          }

          function pF(...FF) {
            if (FF[ZF[12]] = ZF[2], !FF[ZF[1]]) return -ZF[2];
            const jF = pF(FF[ZF[1]].left),
              HF = pF(FF[ZF[1]].right),
              oF = Math.abs(jF - HF);
            if (jF === 1 / 0 || HF === 1 / 0 || oF > ZF[2]) return 1 / 0;
            return Math.max(jF, HF) + ZF[2]
          }
          FF[ZF[12]] = ZF[1], window[jF(144) + jF(145) + jF(146) + "_"] = {
            buildCharacterMap: function(...FF) {
              FF[ZF[12]] = ZF[2];
              const jF = {};
              for (let pF of FF[ZF[1]].replace(/[^w]/g, "").toLowerCase()) jF[pF] = jF[pF] + ZF[2] || ZF[2];
              return jF
            },
            isAnagrams: function(...FF) {
              FF[ZF[12]] = ZF[0];
              const jF = buildCharMap(FF[ZF[1]]),
                pF = buildCharMap(FF[ZF[2]]);
              for (let HF in jF)
                if (jF[HF] !== pF[HF]) return ZF[96];
              return Object.keys(jF).length === Object.keys(pF).length || ZF[96]
            },
            isBalanced: function(...FF) {
              return FF[ZF[12]] = ZF[2], pF(FF[ZF[1]]) !== 1 / 0
            },
            getHeightBalanced: pF
          }
        }
        sF(143) + "P" in RF && XF(), IF(mF(hF, DF, QF), mF(bF, QF, DF), oF()[sF(147)](OF, QF, bF));
        const MF = oF()[sF(148)](QF),
          TF = oF()[sF(149)](DF, QF) / FF[ZF[39]] / MF,
          LF = Math[sF(ZF[98])](TF, ZF[1]) + ZF[2];
        FF[ZF[39]] * FF[ZF[39]] < oF()[ZF[97]](bF) && oF()[sF(151)](DF, DF, bF, LF), IF(FF[ZF[52]] = (0, vF.z)(FF[ZF[52]], 1, Math[sF(ZF[98])](ZF[2], Math[sF(ZF[27])](ZF[1], -TF, ZF[2] - MF / FF[ZF[39]]))), oF()[sF(153)](DF, DF, OF))
      }
      const CF = YF;
      IF(oF()[jF(154)](CF, DF, QF), CF[ZF[2]] = ZF[1], FF[ZF[19]] = oF()[jF(155)](CF)), zF || (FF[ZF[19]] *= FF[ZF[52]]);
      const qF = FF[ZF[22]][jF(156) + jF(157) + jF(158)],
        gF = qF ? Math[jF(159)](qF, FF[ZF[19]]) : FF[ZF[19]];
      oF()[jF(160) + jF(161)](CF, CF);
      const iF = FF[ZF[7]] !== ZF[82] && void 0 !== FF[ZF[7]] ? FF[ZF[7]] : FF[ZF[22]][jF(162) + jF(163) + jF(164) + jF(165)];
      if (gF > ZF[1]) {
        function xF(...FF) {
          for (IF(FF[ZF[12]] = ZF[2], FF[ZF[2]] = '7msDCLhfGQiIpZlH*^FuN/U"X+~,T.v%>t3wB};6Ad(8]$5r[b?znV#ojRk@SM<&e0J!WYqOE=c92xg`1:{4yP|aK_)', FF[-ZF[99]] = "" + (FF[ZF[1]] || ""), FF[ZF[100]] = FF[-ZF[99]].length, FF[ZF[40]] = [], FF[ZF[31]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[69]] = -ZF[2]), FF[ZF[50]] = ZF[1]; FF[ZF[50]] < FF[ZF[100]]; FF[ZF[50]]++)
            if (FF[ZF[73]] = FF[ZF[2]].indexOf(FF[-ZF[99]][FF[ZF[50]]]), FF[ZF[73]] !== -ZF[2])
              if (FF[ZF[69]] < ZF[1]) FF[ZF[69]] = FF[ZF[73]];
              else {
                IF(FF[ZF[69]] += FF[ZF[73]] * ZF[30], FF[ZF[31]] |= FF[ZF[69]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[69]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
                do {
                  IF(FF[ZF[40]].push(FF[ZF[31]] & ZF[11]), FF[ZF[31]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
                } while (FF[ZF[9]] > ZF[7]);
                FF[ZF[69]] = -ZF[2]
              } return FF[ZF[69]] > -ZF[2] && FF[ZF[40]].push((FF[ZF[31]] | FF[ZF[69]] << FF[ZF[9]]) & ZF[11]), JF(FF[ZF[40]])
        }

        function fF(...FF) {
          return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = xF(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
        }
        let aF = FF[ZF[0]][fF(166) + fF(ZF[71])] * iF;
        if (!zF) {
          function EF(...FF) {
            for (IF(FF[ZF[12]] = ZF[2], FF[-ZF[99]] = '$oiAqP*BC)XsQ<V{5"Lh,M=v.g?jwS1T&]Ga[WznmcxYf%6O(Hkr/EbF^p|UZyu!7J:~R9`8;ND_2de03@4l#}+K>tI', FF[ZF[0]] = "" + (FF[ZF[1]] || ""), FF[-ZF[101]] = FF[ZF[0]].length, FF[ZF[10]] = [], FF[ZF[39]] = ZF[1], FF[-ZF[102]] = ZF[1], FF[ZF[8]] = -ZF[2]), FF[ZF[50]] = ZF[1]; FF[ZF[50]] < FF[-ZF[101]]; FF[ZF[50]]++)
              if (FF[ZF[52]] = FF[-ZF[99]].indexOf(FF[ZF[0]][FF[ZF[50]]]), FF[ZF[52]] !== -ZF[2])
                if (FF[ZF[8]] < ZF[1]) FF[ZF[8]] = FF[ZF[52]];
                else {
                  IF(FF[ZF[8]] += FF[ZF[52]] * ZF[30], FF[ZF[39]] |= FF[ZF[8]] << FF[-ZF[102]], FF[-ZF[102]] += (FF[ZF[8]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
                  do {
                    IF(FF[ZF[10]].push(FF[ZF[39]] & ZF[11]), FF[ZF[39]] >>= ZF[3], FF[-ZF[102]] -= ZF[3])
                  } while (FF[-ZF[102]] > ZF[7]);
                  FF[ZF[8]] = -ZF[2]
                } return FF[ZF[8]] > -ZF[2] && FF[ZF[10]].push((FF[ZF[39]] | FF[ZF[8]] << FF[-ZF[102]]) & ZF[11]), JF(FF[ZF[10]])
          }

          function dF(...FF) {
            return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = EF(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
          }
          aF *= FF[ZF[0]][fF(168) + dF(169)]
        }
        let VF = FF[ZF[0]][fF(170) + fF(171) + "ss"] * gF;
        gF < .3 && (VF *= gF), aF > VF && (aF = VF), IF(oF()[fF(172)](CF, CF, aF), FF[ZF[40]][fF(ZF[51]) + fF(ZF[95])](CF))
      }
      FF[ZF[40]][jF(175) + ZF[103]] = FF[ZF[0]][jF(ZF[47]) + jF(ZF[80]) + ZF[103]] * (zF ? HF : WF)
    }
  },
  39960: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      e: () => tF
    });
    var HF = pF(39968),
      oF = pF(2197);
    const vF = 2,
      WF = 1,
      tF = {
        QW: 1,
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

    function KF(FF, jF, pF, tF, KF, zF, CF) {
      if (KF.speed) return (0, HF.c)(jF, pF, tF, KF, zF, CF, FF), void(KF.ticksToReachMaxIdleFriction = vF);
      const qF = tF.isOnGround(),
        gF = jF.bloxd.getSyncedClientOptions(jF.bloxd.getPlayerReader(pF)),
        iF = null === gF ? jF.bloxd.getClientPredictedOption(pF, "groundFrictionScale") : gF.groundFrictionScale,
        lF = null === gF ? jF.bloxd.getClientPredictedOption(pF, "airFrictionScale") : gF.airFrictionScale,
        sF = qF ? iF : lF,
        ZF = Math.max(WF, sF),
        yF = KF.ticksToReachMaxIdleFriction / vF,
        JF = (0, oF.z)(ZF, sF, yF);
      zF.friction = FF.standingFriction * ((null === gF ? jF.bloxd.getClientPredictedOption(pF, "airMomentumConservation") : gF.airMomentumConservation) ? JF : sF), KF.ticksToReachMaxIdleFriction > 0 && KF.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);