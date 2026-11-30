export const id = 265;
export const ids = [265];
export const modules = {
  40543: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => QC
    });
    var oC = lC(226),
      aC = lC(39732);
    const PC = 1.2,
      AC = {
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
        MA: .5,
        KoC: !1
      },
      KC = {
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
        MA: .5,
        KoC: !1
      },
      LC = {
        physicsBodyDimensions: {
          width: oC.c.ii,
          height: oC.c.Xi
        },
        hitBoxDimensions: {
          width: oC.c.ii + .4,
          height: oC.c.Xi + .6
        },
        eyeHeight: oC.c.Xi * oC.c.playerEyeToHeightRatio,
        rideHeight: oC.c.Xi - .3,
        MA: .5,
        KoC: !1
      },
      vC = {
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
        MA: .5,
        KoC: !1
      },
      bC = {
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
        MA: .5,
        KoC: !1
      },
      cC = {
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
        MA: .5,
        KoC: !1
      },
      hC = {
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
        MA: .5,
        KoC: !1
      },
      kC = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: oC.c.ii,
            height: oC.c.Xi
          },
          hitBoxDimensions: {
            width: oC.c.ii + .4,
            height: oC.c.Xi + .6
          },
          eyeHeight: oC.c.Xi * oC.c.playerEyeToHeightRatio,
          rideHeight: oC.c.Xi - .1,
          MA: aC.c.MA,
          KoC: !0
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
        },
        Camel: {
          modelScale: PC,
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
        },
        "Cave Golem": AC,
        "Draugr Zombie": {
          ...LC,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": LC,
        "Frost Golem": AC,
        "Frost Zombie": {
          ...LC,
          defaultPose: "zombie"
        },
        "Frost Skeleton": LC,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: oC.c.ii,
            height: oC.c.Xi
          },
          hitBoxDimensions: {
            width: oC.c.ii + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          MA: .5,
          KoC: !1
        },
        Wolf: vC,
        Bear: bC,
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
          MA: .5,
          KoC: !1
        },
        Stag: cC,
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
          MA: .5,
          KoC: !1
        },
        Gorilla: hC,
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
          MA: .5,
          KoC: !1
        },
        "Draugr Huntress": LC,
        "Magma Golem": AC,
        "Spirit Golem": AC,
        "Spirit Wolf": vC,
        "Spirit Bear": bC,
        "Spirit Stag": cC,
        "Spirit Gorilla": hC,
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: oC.c.ii,
            height: oC.c.Xi
          },
          hitBoxDimensions: {
            width: oC.c.ii + .4,
            height: oC.c.Xi + .6
          },
          eyeHeight: oC.c.Xi * oC.c.playerEyeToHeightRatio,
          rideHeight: oC.c.Xi - .1,
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: oC.c.ii,
            height: oC.c.Xi
          },
          hitBoxDimensions: {
            width: oC.c.ii + .4,
            height: oC.c.Xi + .6
          },
          eyeHeight: oC.c.Xi * oC.c.playerEyeToHeightRatio,
          rideHeight: oC.c.Xi - .1,
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
        },
        Zombie: {
          ...LC,
          defaultPose: "zombie"
        },
        Skeleton: LC,
        Mummy: {
          ...LC,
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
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
          MA: .5,
          KoC: !1
        },
        "Iron Guardian": KC,
        "Gold Guardian": KC,
        "Diamond Guardian": KC,
        "Moonstone Guardian": KC,
        "Iron Goofy Golem": KC,
        "Gold Goofy Golem": KC,
        "Diamond Goofy Golem": KC,
        "Moonstone Goofy Golem": KC,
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
          MA: .5,
          KoC: !1
        }
      };

    function QC(CC) {
      return kC[CC]
    }
  },
  39121: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    const oC = {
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
  39740: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    var oC = lC(393),
      aC = lC.n(oC),
      PC = lC(2178);
    let AC;
    var KC, LC, vC, bC, cC, hC, kC, QC, rC;
    const yC = [2, 0, 1, 8, 3, 41, 193, 38, 187, 6, "d", 255, "length", 111, 4, "undefined", void 0, "c", 157, "a", 63, "fromCodePoint", 7, 12, "push", 208, 15, "h", 176, "g", 91, 172, 195, 8191, 88, 13, 14, 33554432, 67108864, "b", 167, "e", 94, 136, 186, 18, 52, 169, 155, "i", 120, 5, "f", 9, 39, 153, 117, 142, 69, 151, 16, "E", 512, 106, 107, 132, 158, 152, 213, 217, 1023, 127, 31, 128, 32, 24, 10, 19, 224, 64, 249, 65535, 119, 130, 131, null, 126, 129, 133, 134, 135, 145, 146, 150, "pk", 179, 154, 116, 108, 102, 234, 247, 181, 57, 177, "on"];

    function iC(...CC) {
      return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
        for (sC(CC[yC[12]] = yC[2], CC[yC[5]] = '"kOFGfsToYc[;mCd{n0]?X,u<Vv8ry>4Jb7.!qS*}:|(egp@H&MB^=U56A1z)l2w~+KILDjNQ9Rx%a$/P`_W3ZitEh#', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[4]] = CC[yC[0]].length, CC[yC[10]] = [], CC[yC[8]] = yC[1], CC[yC[9]] = yC[1], CC[-yC[7]] = -yC[2]), CC[yC[3]] = yC[1]; CC[yC[3]] < CC[yC[4]]; CC[yC[3]]++)
          if (CC[-yC[6]] = CC[yC[5]].indexOf(CC[yC[0]][CC[yC[3]]]), CC[-yC[6]] !== -yC[2])
            if (CC[-yC[7]] < yC[1]) CC[-yC[7]] = CC[-yC[6]];
            else {
              sC(CC[-yC[7]] += CC[-yC[6]] * yC[30], CC[yC[8]] |= CC[-yC[7]] << CC[yC[9]], CC[yC[9]] += (CC[-yC[7]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
              do {
                sC(CC[yC[10]].push(CC[yC[8]] & yC[11]), CC[yC[8]] >>= yC[3], CC[yC[9]] -= yC[3])
              } while (CC[yC[9]] > yC[22]);
              CC[-yC[7]] = -yC[2]
            } return CC[-yC[7]] > -yC[2] && CC[yC[10]].push((CC[yC[8]] | CC[-yC[7]] << CC[yC[9]]) & yC[11]), XC(CC[yC[10]])
      }(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
    }

    function XC(...CC) {
      return CC[yC[12]] = yC[2], typeof bC !== yC[15] && bC ? (new bC).decode(new cC(CC[yC[1]])) : typeof hC !== yC[15] && hC ? hC.from(CC[yC[1]]).toString("utf-8") : rC(CC[yC[1]])
    }

    function RC() {}
    sC(KC = {}, LC = ["^H1oNMQ1B]S", "2z|Qn%Psg0JnodAy^AnJ5B*@o+<2.Ss", "eB=%[5|p~=HD#Sk(9uxfdA*]F)*49<}SCk", 'I|3v>Z@:i]zCOfq]JAO8LpC!"Kxo4S*0)rlT"*<oUm', 'S(D4P2"', 'Hs`U5qZTHAZ`$VjVn(gT$%|>t?tINd3}")R=>@7OLAS/>Sr>^}QY&6"', "IH7xb.iiW]_y8C)|[0w%FiooFU(CZHK0.Hho+/&kq~Xq@OX8jLhB<M*kT", "OyiG6_S~#C59hV?r&4F", "rUGfQ7D:a[%!^F", "xL~YYihTD~Q)`!SScN3Nk!}O", '&vs5Ajop%={HoNY]UuvJf=H}1zd5~dH89s)=9A"', "ns>^AjqTyzAC3F2ud)9BZW;0(+!cI1eS<Y%R^*Iue6MrRVwy3V#o", "D42^3^r>p6J%LGc", ":}l5xHd]a[C+EWF>$r25;iZk", "SNYsJ^E7<m", '1vC4*qPp"AsL2m$]8v]yWS?i|2?F0fUr4A%vBpv>{K~0%F', "3?J&W`i^5?zC0fZ.QFT%F5#L!UuBGFY", 'jgcx|xAm20F@!N<.[0/YBxC<.Y,1(1r!j"', 'LBOajD%<9CKr"Ni76g(aI7D:mKr2"Fq<3*avh@bx.]p4K`u7wriT`A"', "C(HUh%KLj1ACkHD]]slT)pc!G", "eBgcA*bwbA9G:Hm*)vxf92$}onjrrFlu{)$G:U(TZ1~Ck", 'bAvx"!eOS]7', "TA<$@&#7CdC2WO~nP7F", "%BE9s/j^G~=%M&D]5FYBsQ{p20hACf", '%2"YSPnV(o47WSErVy*&^qDD4XdQRvg83+r4vW(k=U|nX{Pv.B7yr}zk', 'FX:U/!8==1M9+`"0}?s4Kpv!}18n0`Tq:vbU:.|^)2<%@O*V:u>T', "]pz=tM[]$[`0k!b!y(5%&x110As@?8G<KBk", 'fvC4wpe0>dpGMlZ}Dq*rWb~;"XwGm!{*@qU%>Us|=~s7]MQ0%zY8_DS>JKz', 'D9vB|L4.gzg9b{%vdw{>#A*kF~+wR`p}!RV$D5*x7U<Q+<b>U"', "4Ry5:Ln@`YhI{F|42z]a}&!PMUcQMSL<sNhU?SB@PdAjP@AyIs{s%RJ;)o", "Hsj48.uD/=xko*>>*?:s21m]2olP&VJ<>)|Q(U,RI]l", "uNzoVN2>$zQ[mQ*SGdF", "ACUG~3.@>KxIRV8|bFF", 'dqQ9Zgf:+)]/Mm"0Wq{s;H>^cCQGa))!', 'iV{Uib)0bYFs+HO<3BdUv},<>w)a58Y]?Y4&6_#^A?2p"N?}QzCT', "(N>9DD?^pd5VdCk|TUc8VSR07wC5l<08Us{$y", '[0MQD!s<!]bFJWLSe46saWwmbwosWvIql7S^$S=ku?D6PW7!YA[Q{`"', "[u6&)/d=0;>Qg&zy{k", "zNdbC`]@kYiVuSu.lU,GN5!!b;CQ0f", 'Z4>Gzawyo5mL5Sf]~42rM&6>g=Sch)N]t"', '"yZvO`#<gz]cwS*48N,&SZWAxn~p?zW:cN,rP2t:b0"L4O', "~FKB#ZO<MwT{Bj/vm}Wf;S$7c5flX!I0", "1zCT89|}~)5%kl.02+g4}9B@>wecuOzydq4G*@zk", "&sxy?WM^+;y<!Fa8tj2YpPz@jm3)}Ff]&qoU^1n@@;A", '6zKf7.]]Jwg9nqE,ABYB]z"', "7dmRRM}PP;", "z?fR;W1<)6kBENG>X?l4RD{<IY=0.1Kq", '0Y[QX}"', "|nvJ,Z_}MdcHg{$]t?LcaH(]~0kB`HI0}?F", "!N}&<@J;m0+KjDCvwU,4<SEP~;", "s)X4j==:z+kxW.>>W*ubVWP}M]z[3db4*R$4/%{~K)+0.1X:|+vBK=ZD&d", 'wrxob^QRP;R.UV}S_?@&1pG0?~Jno*">Uv%yApk=~w8+gG%S9gk8<', "%C=4T5Q<c?VHCf:0dpsT", 'eN>&f!Q;(?v25C>n)uLa")}pl0', 'kd/&AB`k7w@%rQ"<O.0J_D0o1+$6MlNq', "bFGyr}%pFUEpP.U7/4kU}&dTj]$Vv`4nT0OJmD5x%CM", 'KUKa_Aw@`Ar8X{|*`jn8]WX]:+xoK`708N7ygq"', 'JFry$Dgx`dr7rF0*";^RS&Yw*m', 'BA~sQ5}!"A,nLdVys(pT3W20eC8B6Wkn[vS5^wr>1[B4,lP}>}F', "1u9Bo5@kgoh~WO", "z+w9b9*@H)wC=HFn2+F", '9q)aOH:m7d>Q9<E.pnL=y^=m?U/V~d"(oR}9y^K;h+wV1q7na2q4sH?O', "5L6Y$HNm*~ZM`)?8<Ur502hAM)cQ|C[VH7M83zu=Z]", "lH<s7PF=pwTxJ8%V#6JshShT+)!/)<<7y?eR0`S^Mwkm1&Z}r+@s", ")?bBw1.@MY0x^{8.h+,Y2RV@=~kqk", '3?VU!$i;(?">L8,7U}l5g_E^#C|c._In#9mR!6k=c2Na3<Ay', "sGfTtMnT!~iAVGB7dqC^R2~0YciRrQtyEsqT8", "zz&U4@>0BY]>1mSVfA*>{N^p0US/$O", '2LEBi%Q^p0.<+GZ}RHtrGRlk$=%Rs_a]TLKoF7R0PwijA!5.x"', '<LNss5}>c?h`7fGS>LKy2QaTt?$diV.q1vy4~R"', "6uOQ`2|p%[5KoN>>]d;Rf==yzz`)<8b4[k", "m;]aSL9x~;fszju7$r?yZg}Po?", "E[z=(w$sPwQJdM9VfJ#J_b>~zz!", "MHlG(BM0)6dq;W*qr}0x:.]m0U3)B1g]h=aM[MgAb;", 'wF<Y?zsoRzy/L!4|XU%=@*i^`AN9Q8|Sp(/GR)|}{03V=Q@8!s>G*9"', 'A+1a*.P1%2b/2_e*yL[JC5s<_;9j6{>yowC5rZCO"Yr5&G<.OyHs', '~L$GI`n:JY(CgHVu[uk8tNe;MA7D{{=7,UycJ^"', 'Gu5&+!3^[nf@NjU7+"', "LnyTFi`:0Yj,VHi,/n/rn", "7;0J.x]@Md,n{d3rKq^a==e<D~p&y{|*^F6U?%}O", "uUwrUwi1F;hj=md", "+ru9(6>ig[^%lDY*T0i^_S%sI)UV(C{?N?Q9/AOo(nI[cl)!@sWf(j?iJ):", "&YdYki+ua6P6ez7nq(q4S@O1@0k+!8y|{B_BmMl:.)d7+).VbuF", "62xyl7g@T", '|q$T.P0ojm.%,C^r$nKo!6Zu{)"qOq.4kY:x@w8:{AZf]vFn`7[y>', "r+:B;MA:Jd5", "B?{UK7Ykf", "a6JBE%X=lo<HqQI0C0S4&*lk", "&;]yk`n@{;b%<!pvnw6s", 'cw:JKQ4:{)OQrG)|"wMJ4$Z:imijHFO!L4/9V%+.T', "xzrcO)(.&KW=2VJ>yuLfXZ?^(o*.vfj<Qzfc4$J0c+XnG8c],p$4r", "MH{>27c>JwRI)GY0TG,^PA[mpX?HVGS<QLFMa`1}JY#!gH+4&scxN2|O", "VNy^I=xk", "$}<Sgo?@", "KBS4a`?O", "q(BJ@L7O", '*J"C', "0R?C671", "*Nq@", ":up%nD,O", "~&O,", 'Nvr6R"(`e>gJ"*?"', 'ETI,Z"w&}Ko[|D^F', '`T(]1F"`0,em:*}"', "Nwz13qS&KZxc[*p}", "e>P1rWK2$J338]`", "#G(&d|6A", ">]~97MXs", "Y$#Y&^_s", "3ZE?N", "Y$#YnztQ", "Og~+,", "4sWf+H3}+A!", "D4]ys5Ik8C:", "$+UZ46ZZ[>C", "L,7%GPyLC?(", "|)+@t588/a+", "~>]Qa]]YC(k", "M@8s*4JU.2v", "AZ_BiyF", "lGK%,AfN", "8Gj3}dfN", "GGt%", "lG.0|p1$j", "bfQt(v<@j", "44uBGv$9j", "lG.0fADN", "M{K%8@XN", "!xTnIdlN", "@MTIIe!N", "yL1I20lN", "=LdA09DN", "3{0v).ZN", "6xj3b@DN", "ImdAi0or", "JhhI+", "YGK%", "tG.v$", "x46IY", "3&<LKkON", "1isB+", "lG.0|p!N", "7GWAfADN", "M{.0aekN", "I4X0D", "6xLI/#,N", "IBLnYdF", "lG.0fA{Y=$", "xOkI3y:$]X", "bfaj99sC=$", "6xLI+e8N", "M{TIaA4r", '3{"Ic@&N', "YmdAi0F", 'Wi"n', "8xN?", "i:]@", "t0N?", "Mifca", "uvH@", "L5c~", "}GX0e9xN", "hFl.8k<J", "rHw%OJPN", "8fyA99fN", '"BEn', ">xsB", "=4LI>.ZN", "1vEn", "84EIpAXN", "4ms/4@,N", "2=D%@9DN", "<ZyWc@F", "84EIOV{N", "|D9X", "TZR0g[IS", "@EtK7$d", 'qvVK"[=S', "]Z90^8HS", "`Di&#$Re", "UDRXy`d", "rb7DM1Oe", "[R+Ng", "#LdA09DN", '84EI"0*N']), sC(vC = function(...CC) {
      sC(CC[yC[12]] = yC[1], CC[-yC[13]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], CC[yC[2]] = yC[16], CC[yC[0]] = []);
      try {
        sC(CC[yC[2]] = Object, CC[yC[0]][yC[24]]("".__proto__.constructor.name))
      } catch (LC) {}
      CC: for (CC[yC[10]] = yC[1]; CC[yC[10]] < CC[-yC[13]][yC[12]]; CC[yC[10]]++) try {
        for (CC[yC[2]] = CC[-yC[13]][CC[yC[10]]](), CC[yC[14]] = yC[1]; CC[yC[14]] < CC[yC[0]][yC[12]]; CC[yC[14]]++)
          if (typeof CC[yC[2]][CC[yC[0]][CC[yC[14]]]] === yC[15]) continue CC;
        return CC[yC[2]]
      } catch (LC) {}
      return CC[yC[2]] || this
    }() || {}, bC = vC.TextDecoder, cC = vC.Uint8Array, hC = vC.Yb, kC = vC.String || String, QC = vC.Array || Array, rC = function(...CC) {
      return sC(CC[yC[12]] = yC[1], CC[-yC[25]] = new QC(yC[73]), CC[yC[2]] = kC[yC[21]] || kC.fromCharCode, CC[yC[17]] = []),
        function(...DC) {
          for (sC(DC[yC[12]] = yC[2], DC[yC[19]] = yC[16], DC[yC[0]] = yC[16], DC[yC[18]] = DC[yC[1]][yC[12]], CC[yC[17]][yC[12]] = yC[1]), DC[yC[10]] = yC[1]; DC[yC[10]] < DC[yC[18]];) sC(DC[yC[0]] = DC[yC[1]][DC[yC[10]]++], DC[yC[0]] <= yC[71] ? DC[yC[19]] = DC[yC[0]] : DC[yC[0]] <= 223 ? DC[yC[19]] = (DC[yC[0]] & yC[72]) << yC[9] | DC[yC[1]][DC[yC[10]]++] & yC[20] : DC[yC[0]] <= 239 ? DC[yC[19]] = (DC[yC[0]] & yC[26]) << yC[23] | (DC[yC[1]][DC[yC[10]]++] & yC[20]) << yC[9] | DC[yC[1]][DC[yC[10]]++] & yC[20] : kC[yC[21]] ? DC[yC[19]] = (DC[yC[0]] & yC[22]) << yC[45] | (DC[yC[1]][DC[yC[10]]++] & yC[20]) << yC[23] | (DC[yC[1]][DC[yC[10]]++] & yC[20]) << yC[9] | DC[yC[1]][DC[yC[10]]++] & yC[20] : (DC[yC[19]] = yC[20], DC[yC[10]] += yC[4]), CC[yC[17]][yC[24]](CC[-yC[25]][DC[yC[19]]] || (CC[-yC[25]][DC[yC[19]]] = CC[yC[2]](DC[yC[19]]))));
          return CC[yC[17]].join("")
        }
    }());
    const EC = aC()[iC(yC[42])](),
      xC = aC()[iC(yC[42])](),
      nC = aC()[iC(yC[42])](),
      wC = aC()[iC(yC[42])](),
      uC = aC()[iC(yC[42])](),
      jC = aC()[iC(yC[42])](),
      SC = aC()[iC(yC[42])](),
      BC = (...CC) => {
        function DC(...CC) {
          return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
            for (sC(CC[yC[12]] = yC[2], CC[yC[19]] = '1B<e];h~CR@t[ADnziX8|qs/W!Y*936v=GZQLOKl>TwN)gEUSm}?V{%5d_4pHy(k0Px&+Mc7o$Ju^rIF2`f"jab#,.:', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[-yC[43]] = CC[yC[0]].length, CC[yC[14]] = [], CC[yC[41]] = yC[1], CC[yC[9]] = yC[1], CC[yC[22]] = -yC[2]), CC[yC[27]] = yC[1]; CC[yC[27]] < CC[-yC[43]]; CC[yC[27]]++)
              if (CC[yC[44]] = CC[yC[19]].indexOf(CC[yC[0]][CC[yC[27]]]), CC[yC[44]] !== -yC[2])
                if (CC[yC[22]] < yC[1]) CC[yC[22]] = CC[yC[44]];
                else {
                  sC(CC[yC[22]] += CC[yC[44]] * yC[30], CC[yC[41]] |= CC[yC[22]] << CC[yC[9]], CC[yC[9]] += (CC[yC[22]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
                  do {
                    sC(CC[yC[14]].push(CC[yC[41]] & yC[11]), CC[yC[41]] >>= yC[3], CC[yC[9]] -= yC[3])
                  } while (CC[yC[9]] > yC[22]);
                  CC[yC[22]] = -yC[2]
                } return CC[yC[22]] > -yC[2] && CC[yC[14]].push((CC[yC[41]] | CC[yC[22]] << CC[yC[9]]) & yC[11]), XC(CC[yC[14]])
          }(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
        }
        CC[yC[12]] = yC[4];
        const lC = jC;
        return aC()[iC(95) + DC(96)](lC, CC[yC[0]]), aC()[DC(97)](CC[yC[1]], lC, aC()[DC(98)](lC, CC[yC[2]]))
      };

    function sC() {
      sC = function() {}
    }
    AC = (...CC) => {
      function DC(...CC) {
        return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
          for (sC(CC[yC[12]] = yC[2], CC[-yC[48]] = 'FrNhHtjUnB%?f(7G,:l$XK5}*+x1D|YWIbZ68=!;{c]4)MO>PVkL[w&3gmR"iS2zsq~T.#yd_/voA0eu@9JEQpC^`a<', CC[yC[45]] = "" + (CC[yC[1]] || ""), CC[yC[47]] = CC[yC[45]].length, CC[yC[14]] = [], CC[yC[51]] = yC[1], CC[yC[52]] = yC[1], CC[-yC[50]] = -yC[2]), CC[yC[46]] = yC[1]; CC[yC[46]] < CC[yC[47]]; CC[yC[46]]++)
            if (CC[yC[49]] = CC[-yC[48]].indexOf(CC[yC[45]][CC[yC[46]]]), CC[yC[49]] !== -yC[2])
              if (CC[-yC[50]] < yC[1]) CC[-yC[50]] = CC[yC[49]];
              else {
                sC(CC[-yC[50]] += CC[yC[49]] * yC[30], CC[yC[51]] |= CC[-yC[50]] << CC[yC[52]], CC[yC[52]] += (CC[-yC[50]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
                do {
                  sC(CC[yC[14]].push(CC[yC[51]] & yC[11]), CC[yC[51]] >>= yC[3], CC[yC[52]] -= yC[3])
                } while (CC[yC[52]] > yC[22]);
                CC[-yC[50]] = -yC[2]
              } return CC[-yC[50]] > -yC[2] && CC[yC[14]].push((CC[yC[51]] | CC[-yC[50]] << CC[yC[52]]) & yC[11]), XC(CC[yC[14]])
        }(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
      }
      CC[yC[12]] = yC[3], iC(99) + "l" in RC && function(...CC) {
        sC(CC[yC[12]] = yC[1], CC[yC[19]] = function(...CC) {
          function DC(...CC) {
            return CC[yC[12]] = yC[2], vC(PC(hC(CC[yC[1]])))
          }

          function lC(...CC) {
            return CC[yC[12]] = yC[0], vC(AC(hC(CC[yC[1]]), hC(CC[yC[2]])))
          }

          function oC(CC, DC) {
            return bC(AC(hC(CC), hC(DC)))
          }

          function aC(CC, DC, lC) {
            return cC(AC(hC(CC), hC(DC)), lC)
          }

          function PC(...CC) {
            return CC[yC[12]] = yC[2], QC(SC(kC(CC[yC[1]]), CC[yC[1]].length * yC[3]))
          }

          function AC(...CC) {
            function DC(...CC) {
              for (sC(CC[yC[12]] = yC[2], CC[-yC[56]] = 'wAqoNRkSXBcEtslI$.?Cm~`4)#n9Z(]!1;jhU8>D2aT7*W"Yp<vF&|@:Ji+f/MOg0xLd[y5G3Hb6%e}uQ=Pr,^_zVK{', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[55]] = CC[yC[0]].length, CC[yC[58]] = [], CC[yC[41]] = yC[1], CC[yC[52]] = yC[1], CC[yC[22]] = -yC[2]), CC[yC[27]] = yC[1]; CC[yC[27]] < CC[yC[55]]; CC[yC[27]]++)
                if (CC[-yC[57]] = CC[-yC[56]].indexOf(CC[yC[0]][CC[yC[27]]]), CC[-yC[57]] !== -yC[2])
                  if (CC[yC[22]] < yC[1]) CC[yC[22]] = CC[-yC[57]];
                  else {
                    sC(CC[yC[22]] += CC[-yC[57]] * yC[30], CC[yC[41]] |= CC[yC[22]] << CC[yC[52]], CC[yC[52]] += (CC[yC[22]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
                    do {
                      sC(CC[yC[58]].push(CC[yC[41]] & yC[11]), CC[yC[41]] >>= yC[3], CC[yC[52]] -= yC[3])
                    } while (CC[yC[52]] > yC[22]);
                    CC[yC[22]] = -yC[2]
                  } return CC[yC[22]] > -yC[2] && CC[yC[58]].push((CC[yC[41]] | CC[yC[22]] << CC[yC[52]]) & yC[11]), XC(CC[yC[58]])
            }

            function lC(...CC) {
              return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = DC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
            }
            CC[yC[12]] = yC[0], CC[-yC[59]] = kC(CC[yC[1]]), CC[-yC[59]].length > yC[60] && (CC[-yC[59]] = SC(CC[-yC[59]], CC[yC[1]].length * yC[3]));
            var oC = Array(yC[60]),
              aC = Array(yC[60]);
            for (CC[yC[4]] = yC[1]; CC[yC[4]] < yC[60]; CC[yC[4]]++) sC(oC[CC[yC[4]]] = 909522486 ^ CC[-yC[59]][CC[yC[4]]], aC[CC[yC[4]]] = 1549556828 ^ CC[-yC[59]][CC[yC[4]]]);
            return CC[yC[17]] = SC(oC.concat(kC(CC[yC[2]])), yC[62] + CC[yC[2]].length * yC[3]), QC(SC(aC.concat(CC[yC[17]]), function(...CC) {
              if (CC[yC[12]] = yC[4], CC[yC[1]] === iC(92) + yC[61]) return CC[yC[2]] + CC[yC[0]]
            }(lC(yC[63]) + yC[61], yC[62], 256)))
          }

          function vC(...DC) {
            function lC(...CC) {
              for (sC(CC[yC[12]] = yC[2], CC[yC[2]] = 'hsQpKTbSeEjZgRtXHNAdrFJDP,GYaqvO>cnuM;V.#_I6i^Bo]U8?{+kmW=C@/|<l7$L%z(x915y"`*}&:2[!~w40)f3', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[40]] = CC[yC[0]].length, CC[yC[10]] = [], CC[yC[51]] = yC[1], CC[-yC[63]] = yC[1], CC[yC[59]] = -yC[2]), CC[-yC[3]] = yC[1]; CC[-yC[3]] < CC[yC[40]]; CC[-yC[3]]++)
                if (CC[yC[53]] = CC[yC[2]].indexOf(CC[yC[0]][CC[-yC[3]]]), CC[yC[53]] !== -yC[2])
                  if (CC[yC[59]] < yC[1]) CC[yC[59]] = CC[yC[53]];
                  else {
                    sC(CC[yC[59]] += CC[yC[53]] * yC[30], CC[yC[51]] |= CC[yC[59]] << CC[-yC[63]], CC[-yC[63]] += (CC[yC[59]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
                    do {
                      sC(CC[yC[10]].push(CC[yC[51]] & yC[11]), CC[yC[51]] >>= yC[3], CC[-yC[63]] -= yC[3])
                    } while (CC[-yC[63]] > yC[22]);
                    CC[yC[59]] = -yC[2]
                  } return CC[yC[59]] > -yC[2] && CC[yC[10]].push((CC[yC[51]] | CC[yC[59]] << CC[-yC[63]]) & yC[11]), XC(CC[yC[10]])
            }

            function oC(...CC) {
              return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = lC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
            }
            DC[yC[12]] = yC[2];
            try {
              CC[yC[39]]
            } catch (aC) {
              CC[yC[39]] = yC[1]
            }
            for (sC(DC[yC[2]] = CC[yC[39]] ? oC(yC[64]) + oC(yC[98]) + oC(109) : oC(yC[64]) + oC(110) + oC(yC[13]), DC[yC[0]] = "", DC[yC[17]] = yC[16]), DC[yC[14]] = yC[1]; DC[yC[14]] < DC[yC[1]].length; DC[yC[14]]++) sC(DC[yC[17]] = DC[yC[1]].charCodeAt(DC[yC[14]]), DC[yC[0]] += DC[yC[2]].charAt(DC[yC[17]] >>> yC[14] & yC[26]) + DC[yC[2]].charAt(DC[yC[17]] & yC[26]));
            return DC[yC[0]]
          }

          function bC(...DC) {
            function lC(CC) {
              var DC, lC, oC, aC, PC, AC, KC, LC = 'MGjnTA.b8,m*/up&$<?DJvXNky_s`f7%~t)09V4Idw3x{"ULCg=^Z(@2E+YF>6e}SaWz:qORP1#HoQ5h![c;]|lBrKi';
              for (sC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = yC[1], PC = yC[1], AC = -yC[2]), KC = yC[1]; KC < lC; KC++) {
                var vC = LC.indexOf(DC[KC]);
                if (vC !== -yC[2])
                  if (AC < yC[1]) AC = vC;
                  else {
                    sC(AC += vC * yC[30], aC |= AC << PC, PC += (AC & yC[33]) > yC[34] ? yC[35] : yC[36]);
                    do {
                      sC(oC.push(aC & yC[11]), aC >>= yC[3], PC -= yC[3])
                    } while (PC > yC[22]);
                    AC = -yC[2]
                  }
              }
              return AC > -yC[2] && oC.push((aC | AC << PC) & yC[11]), XC(oC)
            }

            function oC(...CC) {
              return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = lC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
            }
            DC[yC[12]] = yC[2];
            try {
              CC[-yC[65]]
            } catch (aC) {
              CC[-yC[65]] = ""
            }
            for (sC(DC[yC[19]] = iC(112) + iC(113) + oC(114) + oC(115) + oC(yC[97]) + oC(yC[56]) + oC(118) + "/", DC[yC[67]] = "", DC[yC[17]] = DC[yC[1]].length), DC[yC[14]] = yC[1]; DC[yC[14]] < DC[yC[17]]; DC[yC[14]] += yC[4])
              for (DC[yC[51]] = DC[yC[1]].charCodeAt(DC[yC[14]]) << yC[60] | (DC[yC[14]] + yC[2] < DC[yC[17]] ? DC[yC[1]].charCodeAt(DC[yC[14]] + yC[2]) << yC[3] : yC[1]) | (DC[yC[14]] + yC[0] < DC[yC[17]] ? DC[yC[1]].charCodeAt(DC[yC[14]] + yC[0]) : yC[1]), DC[-yC[66]] = yC[1]; DC[-yC[66]] < yC[14]; DC[-yC[66]]++) DC[yC[14]] * yC[3] + DC[-yC[66]] * yC[9] > DC[yC[1]].length * yC[3] ? DC[yC[67]] += CC[-yC[65]] : DC[yC[67]] += DC[yC[19]].charAt(DC[yC[51]] >>> yC[9] * (yC[4] - DC[-yC[66]]) & yC[20]);
            return DC[yC[67]]
          }

          function cC(...CC) {
            var DC, lC, oC, aC;
            for (sC(CC[yC[12]] = yC[0], CC[yC[68]] = CC[yC[2]].length, CC[yC[4]] = Array()), CC[yC[17]] = Array(Math.ceil(CC[yC[1]].length / yC[0])), DC = yC[1]; DC < CC[yC[17]].length; DC++) CC[yC[17]][DC] = CC[yC[1]].charCodeAt(DC * yC[0]) << yC[3] | CC[yC[1]].charCodeAt(DC * yC[0] + yC[2]);
            for (; CC[yC[17]].length > yC[1];) {
              for (sC(aC = Array(), oC = yC[1]), DC = yC[1]; DC < CC[yC[17]].length; DC++) sC(oC = (oC << yC[60]) + CC[yC[17]][DC], lC = Math.floor(oC / CC[yC[68]]), oC -= lC * CC[yC[68]]), (aC.length > yC[1] || lC > yC[1]) && (aC[aC.length] = lC);
              sC(CC[yC[4]][CC[yC[4]].length] = oC, CC[yC[17]] = aC)
            }
            for (CC[yC[69]] = "", DC = CC[yC[4]].length - yC[2]; DC >= yC[1]; DC--) CC[yC[69]] += CC[yC[2]].charAt(CC[yC[4]][DC]);
            for (CC[yC[41]] = Math.ceil(CC[yC[1]].length * yC[3] / (Math.log(CC[yC[2]].length) / Math.log(yC[0]))), DC = CC[yC[69]].length; DC < CC[yC[41]]; DC++) CC[yC[69]] = CC[yC[2]][yC[1]] + CC[yC[69]];
            return CC[yC[69]]
          }

          function hC(...CC) {
            var DC, lC;
            for (sC(CC[yC[12]] = yC[2], CC[yC[19]] = "", CC[yC[0]] = -yC[2]); ++CC[yC[0]] < CC[yC[1]].length;) sC(DC = CC[yC[1]].charCodeAt(CC[yC[0]]), lC = CC[yC[0]] + yC[2] < CC[yC[1]].length ? CC[yC[1]].charCodeAt(CC[yC[0]] + yC[2]) : yC[1]), 55296 <= DC && DC <= 56319 && 56320 <= lC && lC <= 57343 && sC(DC = 65536 + ((DC & yC[70]) << yC[76]) + (lC & yC[70]), CC[yC[0]]++), DC <= yC[71] ? CC[yC[19]] += String.fromCharCode(DC) : DC <= 2047 ? CC[yC[19]] += String.fromCharCode(192 | DC >>> yC[9] & yC[72], yC[73] | DC & yC[20]) : DC <= yC[81] ? CC[yC[19]] += String.fromCharCode(yC[78] | DC >>> yC[23] & yC[26], yC[73] | DC >>> yC[9] & yC[20], yC[73] | DC & yC[20]) : DC <= 2097151 && (CC[yC[19]] += String.fromCharCode(240 | DC >>> yC[45] & yC[22], yC[73] | DC >>> yC[23] & yC[20], yC[73] | DC >>> yC[9] & yC[20], yC[73] | DC & yC[20]));
            return CC[yC[19]]
          }

          function kC(CC) {
            var DC, lC = Array(CC.length >> yC[0]);
            for (DC = yC[1]; DC < lC.length; DC++) lC[DC] = yC[1];
            for (DC = yC[1]; DC < CC.length * yC[3]; DC += yC[3]) lC[DC >> yC[51]] |= (CC.charCodeAt(DC / yC[3]) & yC[11]) << yC[75] - DC % yC[74];
            return lC
          }

          function QC(...CC) {
            for (sC(CC[yC[12]] = yC[2], CC[yC[19]] = ""), CC[yC[39]] = yC[1]; CC[yC[39]] < CC[yC[1]].length * yC[74]; CC[yC[39]] += yC[3]) CC[yC[19]] += String.fromCharCode(CC[yC[1]][CC[yC[39]] >> yC[51]] >>> yC[75] - CC[yC[39]] % yC[74] & yC[11]);
            return CC[yC[19]]
          }

          function rC(...CC) {
            return CC[yC[12]] = yC[0], CC[yC[1]] >>> CC[yC[2]] | CC[yC[1]] << yC[74] - CC[yC[2]]
          }

          function RC(...CC) {
            return CC[yC[12]] = yC[0], CC[yC[1]] >>> CC[yC[2]]
          }

          function EC(...CC) {
            return CC[yC[12]] = yC[4], CC[yC[1]] & CC[yC[2]] ^ ~CC[yC[1]] & CC[yC[0]]
          }

          function xC(...CC) {
            return CC[yC[12]] = yC[4], CC[yC[1]] & CC[yC[2]] ^ CC[yC[1]] & CC[yC[0]] ^ CC[yC[2]] & CC[yC[0]]
          }

          function nC(...CC) {
            return CC[yC[12]] = yC[2], rC(CC[yC[1]], yC[0]) ^ rC(CC[yC[1]], yC[35]) ^ rC(CC[yC[1]], 22)
          }

          function wC(...CC) {
            return CC[yC[12]] = yC[2], rC(CC[yC[1]], yC[9]) ^ rC(CC[yC[1]], 11) ^ rC(CC[yC[1]], 25)
          }

          function uC(...CC) {
            return CC[yC[12]] = yC[2], rC(CC[yC[1]], yC[22]) ^ rC(CC[yC[1]], yC[45]) ^ RC(CC[yC[1]], yC[4])
          }

          function jC(...CC) {
            return CC[yC[12]] = yC[2], rC(CC[yC[1]], 17) ^ rC(CC[yC[1]], yC[77]) ^ RC(CC[yC[1]], yC[76])
          }

          function SC(...DC) {
            var lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC;
            for (sC(DC[yC[12]] = yC[0], DC[-yC[78]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), DC[yC[39]] = new Array(yC[79])), sC(DC[yC[1]][DC[yC[2]] >> yC[51]] |= yC[73] << yC[75] - DC[yC[2]] % yC[74], DC[yC[1]][(DC[yC[2]] + yC[79] >> yC[53] << yC[14]) + yC[26]] = DC[yC[2]]), bC = yC[1]; bC < DC[yC[1]].length; bC += yC[60]) {
              for (sC(lC = DC[-yC[78]][yC[1]], oC = DC[-yC[78]][yC[2]], aC = DC[-yC[78]][yC[0]], PC = DC[-yC[78]][yC[4]], AC = DC[-yC[78]][yC[14]], KC = DC[-yC[78]][yC[51]], LC = DC[-yC[78]][yC[9]], vC = DC[-yC[78]][yC[22]]), cC = yC[1]; cC < yC[79]; cC++) sC(DC[yC[39]][cC] = cC < yC[60] ? DC[yC[1]][cC + bC] : BC(BC(BC(jC(DC[yC[39]][cC - yC[0]]), DC[yC[39]][cC - yC[22]]), uC(DC[yC[39]][cC - yC[26]])), DC[yC[39]][cC - yC[60]]), hC = BC(BC(BC(BC(vC, wC(AC)), EC(AC, KC, LC)), CC[-yC[80]][cC]), DC[yC[39]][cC]), kC = BC(nC(lC), xC(lC, oC, aC)), vC = LC, LC = KC, KC = AC, AC = BC(PC, hC), PC = aC, aC = oC, oC = lC, lC = BC(hC, kC));
              sC(DC[-yC[78]][yC[1]] = BC(lC, DC[-yC[78]][yC[1]]), DC[-yC[78]][yC[2]] = BC(oC, DC[-yC[78]][yC[2]]), DC[-yC[78]][yC[0]] = BC(aC, DC[-yC[78]][yC[0]]), DC[-yC[78]][yC[4]] = BC(PC, DC[-yC[78]][yC[4]]), DC[-yC[78]][yC[14]] = BC(AC, DC[-yC[78]][yC[14]]), DC[-yC[78]][yC[51]] = BC(KC, DC[-yC[78]][yC[51]]), DC[-yC[78]][yC[9]] = BC(LC, DC[-yC[78]][yC[9]]), DC[-yC[78]][yC[22]] = BC(vC, DC[-yC[78]][yC[22]]))
            }
            return DC[-yC[78]]
          }

          function BC(CC, DC) {
            var lC = (CC & yC[81]) + (DC & yC[81]);
            return (CC >> yC[60]) + (DC >> yC[60]) + (lC >> yC[60]) << yC[60] | lC & yC[81]
          }
          return sC(CC[yC[12]] = yC[1], CC[yC[39]] = yC[1], CC[-yC[65]] = ""), CC[-yC[80]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
            hex: DC,
            b64: oC,
            any: aC,
            hex_hmac: lC,
            b64_hmac: oC,
            any_hmac: aC
          }
        }(), console.log(CC[yC[19]]))
      }();
      const lC = CC[yC[1]][DC(yC[82])][DC(yC[50]) + DC(121) + DC(122)](CC[yC[2]]);
      CC[yC[3]] = CC[yC[1]][DC(yC[82])][DC(123) + DC(124) + DC(125) + "s"](lC);
      const oC = CC[yC[3]] === yC[85] ? CC[yC[1]][DC(yC[82])][DC(yC[86]) + DC(yC[71]) + DC(yC[73]) + DC(yC[87])](CC[yC[2]], DC(yC[83]) + DC(yC[84]) + DC(yC[65]) + yC[41]) : CC[yC[3]][DC(yC[83]) + DC(yC[84]) + DC(yC[65]) + yC[41]],
        AC = CC[yC[3]] === yC[85] ? CC[yC[1]][DC(yC[82])][DC(yC[86]) + DC(yC[71]) + DC(yC[73]) + DC(yC[87])](CC[yC[2]], DC(yC[88]) + DC(yC[89]) + DC(yC[90])) : CC[yC[3]][DC(yC[88]) + DC(yC[89]) + DC(yC[90])];
      sC(aC()[DC(yC[43])](EC, yC[1], yC[1], CC[yC[51]]), aC().Ly(EC, EC, aC()[DC(137)], CC[yC[4]].heading), aC()[DC(138)](SC, CC[yC[14]].Zy), SC[yC[2]] = yC[1]);
      const vC = CC[yC[0]][DC(139) + DC(140)]();
      if (sC(CC[yC[3]] = CC[yC[1]][DC(yC[82])][DC(141) + DC(yC[57]) + DC(143) + DC(144)](lC), CC[-yC[95]] = CC[yC[3]] === yC[85] ? CC[yC[1]][DC(yC[82])][DC(yC[86]) + DC(yC[71]) + DC(yC[73]) + DC(yC[87])](CC[yC[2]], DC(yC[91]) + DC(yC[92])) : CC[yC[3]][DC(yC[91]) + DC(yC[92])]), !vC && aC()[yC[94]](SC) && (CC[yC[3]] === yC[85] ? CC[yC[1]][DC(yC[82])][DC(147) + DC(148) + DC(149)](CC[yC[2]], DC(yC[93]) + DC(yC[59]) + DC(yC[67]) + DC(yC[55])) : CC[yC[3]][DC(yC[93]) + DC(yC[59]) + DC(yC[67]) + DC(yC[55])])) {
        function QC(CC) {
          var DC, lC, oC, aC, PC, AC, KC;
          for (sC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = yC[1], PC = yC[1], AC = -yC[2]), KC = yC[1]; KC < lC; KC++) {
            var LC = '!u_,v#&/~?@{5$wxy[%9;]z8DY0i>LkZ4am`o1)g3pj:R*BtK^r2qH=F|M}A<hT6NEQXlVCIWescGJfPnO"(U.7S+bd'.indexOf(DC[KC]);
            if (LC !== -yC[2])
              if (AC < yC[1]) AC = LC;
              else {
                sC(AC += LC * yC[30], aC |= AC << PC, PC += (AC & yC[33]) > yC[34] ? yC[35] : yC[36]);
                do {
                  sC(oC.push(aC & yC[11]), aC >>= yC[3], PC -= yC[3])
                } while (PC > yC[22]);
                AC = -yC[2]
              }
          }
          return AC > -yC[2] && oC.push((aC | AC << PC) & yC[11]), XC(oC)
        }

        function rC(...CC) {
          return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = QC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
        }
        sC(BC(xC, EC, SC), BC(nC, SC, EC), aC()[DC(yC[96])](wC, SC, nC));
        const jC = aC()[rC(yC[48])](SC),
          ZC = aC()[rC(156)](EC, SC) / CC[yC[51]] / jC,
          UC = Math[rC(yC[18])](ZC, yC[1]) + yC[2];
        if (CC[yC[51]] * CC[yC[51]] < aC()[yC[94]](nC)) {
          function TC(CC) {
            var DC, lC, oC, aC, PC, AC, KC;
            for (sC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = yC[1], PC = yC[1], AC = -yC[2]), KC = yC[1]; KC < lC; KC++) {
              var LC = 'syptEfgZHAcruD?ioQ]9BqGM>#$Ra2Y/C03;|(^%5IvNLOK_z~{&wm`U*lxnF<@[4+)kW1S"h!djbe,.=T6PV:7X}J8'.indexOf(DC[KC]);
              if (LC !== -yC[2])
                if (AC < yC[1]) AC = LC;
                else {
                  sC(AC += LC * yC[30], aC |= AC << PC, PC += (AC & yC[33]) > yC[34] ? yC[35] : yC[36]);
                  do {
                    sC(oC.push(aC & yC[11]), aC >>= yC[3], PC -= yC[3])
                  } while (PC > yC[22]);
                  AC = -yC[2]
                }
            }
            return AC > -yC[2] && oC.push((aC | AC << PC) & yC[11]), XC(oC)
          }

          function dC(...CC) {
            return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = TC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
          }
          aC()[dC(yC[66])](EC, EC, nC, UC)
        }
        sC(CC[-yC[95]] = (0, PC.B)(CC[-yC[95]], 1, Math[rC(yC[18])](yC[2], Math[rC(159)](yC[1], -ZC, yC[2] - jC / CC[yC[51]]))), aC()[rC(160)](EC, EC, wC))
      }
      const bC = uC;
      if (sC(aC()[DC(yC[96])](bC, EC, SC), bC[yC[2]] = yC[1], CC[yC[103]] = aC()[DC(161)](bC)), !vC) {
        function MC(...CC) {
          for (sC(CC[yC[12]] = yC[2], CC[yC[97]] = '#DJrK8v1<g}5hX/j|&^4G29SRus(,MbCB0l7qfQncI?P6*He$FmwZk@a+LoOpU{3`V=z%xAT.Yyd;W]>)!["t:N_~Ei', CC[yC[39]] = "" + (CC[yC[1]] || ""), CC[yC[4]] = CC[yC[39]].length, CC[-yC[98]] = [], CC[yC[41]] = yC[1], CC[yC[99]] = yC[1], CC[-yC[101]] = -yC[2]), CC[-yC[100]] = yC[1]; CC[-yC[100]] < CC[yC[4]]; CC[-yC[100]]++)
            if (CC[yC[49]] = CC[yC[97]].indexOf(CC[yC[39]][CC[-yC[100]]]), CC[yC[49]] !== -yC[2])
              if (CC[-yC[101]] < yC[1]) CC[-yC[101]] = CC[yC[49]];
              else {
                sC(CC[-yC[101]] += CC[yC[49]] * yC[30], CC[yC[41]] |= CC[-yC[101]] << CC[yC[99]], CC[yC[99]] += (CC[-yC[101]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
                do {
                  sC(CC[-yC[98]].push(CC[yC[41]] & yC[11]), CC[yC[41]] >>= yC[3], CC[yC[99]] -= yC[3])
                } while (CC[yC[99]] > yC[22]);
                CC[-yC[101]] = -yC[2]
              } return CC[-yC[101]] > -yC[2] && CC[-yC[98]].push((CC[yC[41]] | CC[-yC[101]] << CC[yC[99]]) & yC[11]), XC(CC[-yC[98]])
        }

        function IC(...CC) {
          return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = MC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
        }

        function eC(...CC) {
          sC(CC[yC[12]] = yC[1], CC[yC[19]] = function(DC, lC) {
            var oC, aC = [];
            return sC(oC = DC.length, DC.sort(((CC, DC) => CC - DC)), CC[yC[39]](aC, [], yC[1], oC, DC, lC)), aC
          }, CC[yC[39]] = function(...DC) {
            if (sC(DC[yC[12]] = yC[9], DC[yC[9]] = yC[85]), !(DC[yC[51]] < yC[1])) {
              if (DC[yC[51]] === yC[1]) return DC[yC[1]].push(DC[yC[2]]);
              for (DC[-yC[102]] = DC[yC[0]]; DC[-yC[102]] < DC[yC[4]] && !(DC[yC[14]][DC[-yC[102]]] > DC[yC[51]]); DC[-yC[102]]++) DC[-yC[102]] > DC[yC[0]] && DC[yC[14]][DC[-yC[102]]] === DC[yC[14]][DC[-yC[102]] - yC[2]] || sC(DC[yC[9]] = Array.from(DC[yC[2]]), DC[yC[9]].push(DC[yC[14]][DC[-yC[102]]]), CC[yC[39]](DC[yC[1]], DC[yC[9]], DC[-yC[102]] + yC[2], DC[yC[4]], DC[yC[14]], DC[yC[51]] - DC[yC[14]][DC[-yC[102]]]))
            }
          }, console.log(CC[yC[19]]))
        }
        IC(162) in RC && eC(), CC[yC[103]] *= CC[-yC[95]]
      }
      const cC = CC[yC[9]][DC(163) + DC(164) + DC(165)],
        hC = cC ? Math[DC(166)](cC, CC[yC[103]]) : CC[yC[103]];
      aC()[DC(yC[40]) + DC(168)](bC, bC);
      const kC = CC[yC[22]] !== yC[85] && void 0 !== CC[yC[22]] ? CC[yC[22]] : CC[yC[9]][DC(yC[47]) + DC(170) + DC(171) + DC(yC[31])];
      if (hC > yC[1]) {
        function qC(...CC) {
          for (sC(CC[yC[12]] = yC[2], CC[yC[2]] = 'deShlYGrXDKPmVAvcjJxH!+.ogZztqyN0w"TME={B%},>ab6(OnRp]IiF?^Csu@|UL:~WkQ`<&*)#8[27$/9f1_534;', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[17]] = CC[yC[0]].length, CC[yC[14]] = [], CC[yC[51]] = yC[1], CC[yC[52]] = yC[1], CC[yC[29]] = -yC[2]), CC[yC[104]] = yC[1]; CC[yC[104]] < CC[yC[17]]; CC[yC[104]]++)
            if (CC[yC[4]] = CC[yC[2]].indexOf(CC[yC[0]][CC[yC[104]]]), CC[yC[4]] !== -yC[2])
              if (CC[yC[29]] < yC[1]) CC[yC[29]] = CC[yC[4]];
              else {
                sC(CC[yC[29]] += CC[yC[4]] * yC[30], CC[yC[51]] |= CC[yC[29]] << CC[yC[52]], CC[yC[52]] += (CC[yC[29]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
                do {
                  sC(CC[yC[14]].push(CC[yC[51]] & yC[11]), CC[yC[51]] >>= yC[3], CC[yC[52]] -= yC[3])
                } while (CC[yC[52]] > yC[22]);
                CC[yC[29]] = -yC[2]
              } return CC[yC[29]] > -yC[2] && CC[yC[14]].push((CC[yC[51]] | CC[yC[29]] << CC[yC[52]]) & yC[11]), XC(CC[yC[14]])
        }

        function tC(...CC) {
          return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = qC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
        }
        let FC = CC[yC[0]][DC(173) + tC(174)] * kC;
        vC || (FC *= CC[yC[0]][tC(175) + tC(yC[28])]);
        let JC = CC[yC[0]][tC(yC[104]) + tC(178) + "ss"] * hC;
        if (hC < .3) {
          function OC(...CC) {
            sC(CC[yC[12]] = yC[1], CC[yC[19]] = function(...CC) {
              for (sC(CC[yC[12]] = yC[2], CC[yC[19]] = yC[1], CC[yC[0]] = {}, CC[yC[17]] = yC[1], CC[-yC[26]] = yC[1], CC[yC[51]] = yC[1], CC[yC[52]] = CC[yC[1]].length), CC[yC[44]] = yC[1]; CC[yC[44]] < CC[yC[52]]; CC[yC[44]]++) {
                for (sC(CC[yC[0]] = {}, CC[yC[17]] = yC[1], CC[-yC[26]] = yC[2]), CC[yC[3]] = CC[yC[44]] + yC[2]; CC[yC[3]] < CC[yC[52]]; CC[yC[3]]++) CC[yC[1]][CC[yC[44]]].x !== CC[yC[1]][CC[yC[3]]].x || CC[yC[1]][CC[yC[44]]].y !== CC[yC[1]][CC[yC[3]]].y ? (CC[yC[1]][CC[yC[44]]].y === CC[yC[1]][CC[yC[3]]].y ? CC[yC[51]] = Number.MAX_SAFE_INTEGER : CC[yC[51]] = (CC[yC[1]][CC[yC[44]]].x - CC[yC[1]][CC[yC[3]]].x) / (CC[yC[1]][CC[yC[44]]].y - CC[yC[1]][CC[yC[3]]].y), CC[yC[0]][CC[yC[51]]] || (CC[yC[0]][CC[yC[51]]] = yC[1]), sC(CC[yC[0]][CC[yC[51]]]++, CC[yC[17]] = Math.max(CC[yC[17]], CC[yC[0]][CC[yC[51]]]))) : CC[-yC[26]]++;
                sC(CC[yC[17]] += CC[-yC[26]], CC[yC[19]] = Math.max(CC[yC[19]], CC[yC[17]]))
              }
              return CC[yC[19]]
            }, console.log(CC[yC[19]]))
          }
          tC(yC[95]) in RC && OC(), JC *= hC
        }
        FC > JC && (FC = JC), sC(aC()[tC(180)](bC, bC, FC), CC[yC[14]][tC(yC[102]) + tC(182)](bC))
      }
      CC[yC[14]][DC(183) + yC[105]] = CC[yC[0]][DC(184) + DC(yC[84]) + yC[105]] * (vC ? oC : AC)
    }
  },
  39732: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      c: () => KC
    });
    var oC = lC(39740),
      aC = lC(2178);
    const PC = 2,
      AC = 1,
      KC = {
        MA: 1,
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

    function LC(CC, DC, lC, KC, LC, vC, bC) {
      if (LC.speed) return (0, oC.b)(DC, lC, KC, LC, vC, bC, CC), void(LC.ticksToReachMaxIdleFriction = PC);
      const cC = KC.isOnGround(),
        hC = DC.bloxd.getSyncedClientOptions(DC.bloxd.getPlayerReader(lC)),
        kC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "groundFrictionScale") : hC.groundFrictionScale,
        QC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "airFrictionScale") : hC.airFrictionScale,
        rC = cC ? kC : QC,
        yC = Math.max(AC, rC),
        iC = LC.ticksToReachMaxIdleFriction / PC,
        XC = (0, aC.B)(yC, rC, iC);
      vC.friction = CC.standingFriction * ((null === hC ? DC.bloxd.getClientPredictedOption(lC, "airMomentumConservation") : hC.airMomentumConservation) ? XC : rC), LC.ticksToReachMaxIdleFriction > 0 && LC.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);