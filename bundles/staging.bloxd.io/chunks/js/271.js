export const id = 271;
export const ids = [271];
export const modules = {
  41012: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => de
    });
    var Be = Pe(219),
      fe = Pe(40118);
    const Ee = 1.2,
      Ne = {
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
        vN: .5,
        yBe: !1
      },
      Qe = {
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
        vN: .5,
        yBe: !1
      },
      Fe = {
        physicsBodyDimensions: {
          width: Be.e.gR,
          height: Be.e.UR
        },
        hitBoxDimensions: {
          width: Be.e.gR + .4,
          height: Be.e.UR + .6
        },
        eyeHeight: Be.e.UR * Be.e.playerEyeToHeightRatio,
        rideHeight: Be.e.UR - .3,
        vN: .5,
        yBe: !1
      },
      ge = {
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
        vN: .5,
        yBe: !1
      },
      Ue = {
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
        vN: .5,
        yBe: !1
      },
      Ke = {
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
        vN: .5,
        yBe: !1
      },
      ke = {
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
        vN: .5,
        yBe: !1
      },
      ie = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Be.e.gR,
            height: Be.e.UR
          },
          hitBoxDimensions: {
            width: Be.e.gR + .4,
            height: Be.e.UR + .6
          },
          eyeHeight: Be.e.UR * Be.e.playerEyeToHeightRatio,
          rideHeight: Be.e.UR - .1,
          vN: fe.e.vN,
          yBe: !0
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
        },
        Camel: {
          modelScale: Ee,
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
        },
        "Cave Golem": Ne,
        "Draugr Zombie": {
          ...Fe,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Fe,
        "Frost Golem": Ne,
        "Frost Zombie": {
          ...Fe,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Fe,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Be.e.gR,
            height: Be.e.UR
          },
          hitBoxDimensions: {
            width: Be.e.gR + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          vN: .5,
          yBe: !1
        },
        Wolf: ge,
        Bear: Ue,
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
          vN: .5,
          yBe: !1
        },
        Stag: Ke,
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
          vN: .5,
          yBe: !1
        },
        Gorilla: ke,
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
          vN: .5,
          yBe: !1
        },
        "Draugr Huntress": Fe,
        "Magma Golem": Ne,
        "Spirit Golem": Ne,
        "Spirit Wolf": ge,
        "Spirit Bear": Ue,
        "Spirit Stag": Ke,
        "Spirit Gorilla": ke,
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Be.e.gR,
            height: Be.e.UR
          },
          hitBoxDimensions: {
            width: Be.e.gR + .4,
            height: Be.e.UR + .6
          },
          eyeHeight: Be.e.UR * Be.e.playerEyeToHeightRatio,
          rideHeight: Be.e.UR - .1,
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Be.e.gR,
            height: Be.e.UR
          },
          hitBoxDimensions: {
            width: Be.e.gR + .4,
            height: Be.e.UR + .6
          },
          eyeHeight: Be.e.UR * Be.e.playerEyeToHeightRatio,
          rideHeight: Be.e.UR - .1,
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
        },
        Zombie: {
          ...Fe,
          defaultPose: "zombie"
        },
        Skeleton: Fe,
        Mummy: {
          ...Fe,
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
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
          vN: .5,
          yBe: !1
        },
        "Iron Guardian": Qe,
        "Gold Guardian": Qe,
        "Diamond Guardian": Qe,
        "Moonstone Guardian": Qe,
        "Iron Goofy Golem": Qe,
        "Gold Goofy Golem": Qe,
        "Diamond Goofy Golem": Qe,
        "Moonstone Goofy Golem": Qe,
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
          vN: .5,
          yBe: !1
        }
      };

    function de(ee) {
      return ie[ee]
    }
  },
  39525: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    const Be = {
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
  40127: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    var Be = Pe(359),
      fe = Pe.n(Be),
      Ee = Pe(2239);
    let Ne;
    var Qe, Fe, ge, Ue, Ke, ke, ie, de, me;
    const Oe = [91, 0, 1, 8, 3, 17, 9, 169, "e", 228, "d", 255, "length", 90, 2, 108, 205, 122, "undefined", void 0, "c", 220, 139, 38, 63, 6, "fromCodePoint", 7, 12, "push", 143, 71, "a", 165, !1, !0, 113, 227, "h", 146, 129, 249, 5, "f", 8191, 88, 13, 14, 4, "b", 79, "i", 68, 174, 204, 22, 195, 33, 217, 105, 76, 77, 127, 128, null, 130, 138, 140, 145, 147, 131, 132, 133, 134, 141, 142, 144, 153, 154, 155, 156, 157, 158, 151, 239, 10, "ck", 188, "g", 106, 163, 94, 73, 54, "on"];

    function Re(...ee) {
      return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = function(...ee) {
        for (ae(ee[Oe[12]] = Oe[2], ee[-Oe[5]] = '9RJUhdsKbVi/L]I&c>*1Q:CTPl=q4wr(G_$MpHx{Zj)DB0v~"#.%YyukS@?f|aEN+A2;!z3to57}`XmeO,8g[6^FW<n', ee[Oe[0]] = "" + (ee[Oe[1]] || ""), ee[Oe[4]] = ee[Oe[0]].length, ee[Oe[10]] = [], ee[Oe[8]] = Oe[1], ee[-Oe[9]] = Oe[1], ee[Oe[7]] = -Oe[2]), ee[Oe[3]] = Oe[1]; ee[Oe[3]] < ee[Oe[4]]; ee[Oe[3]]++)
          if (ee[Oe[6]] = ee[-Oe[5]].indexOf(ee[Oe[0]][ee[Oe[3]]]), ee[Oe[6]] !== -Oe[2])
            if (ee[Oe[7]] < Oe[1]) ee[Oe[7]] = ee[Oe[6]];
            else {
              ae(ee[Oe[7]] += ee[Oe[6]] * Oe[0], ee[Oe[8]] |= ee[Oe[7]] << ee[-Oe[9]], ee[-Oe[9]] += (ee[Oe[7]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
              do {
                ae(ee[Oe[10]].push(ee[Oe[8]] & Oe[11]), ee[Oe[8]] >>= Oe[3], ee[-Oe[9]] -= Oe[3])
              } while (ee[-Oe[9]] > Oe[27]);
              ee[Oe[7]] = -Oe[2]
            } return ee[Oe[7]] > -Oe[2] && ee[Oe[10]].push((ee[Oe[8]] | ee[Oe[7]] << ee[-Oe[9]]) & Oe[11]), ue(ee[Oe[10]])
      }(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
    }

    function ue(ee) {
      return typeof Ue !== Oe[18] && Ue ? (new Ue).decode(new Ke(ee)) : typeof ke !== Oe[18] && ke ? ke.from(ee).toString("utf-8") : me(ee)
    }

    function Ze() {}
    ae(Qe = {}, Fe = ['e$X.w~Zr#2HUNxzPGsI(X`ZZ^+`wcqt1sh"VDObvXb=A~3Gr@TGs', "^Qk5T~*J<?vz)=wM}H+u$mdjd1.EJH>Z5IG51zv+:]rqP~R>4HVr/^xJ", 'MTKV#%bpSAvi<"I', "?0rhp}.ZQ12#[~z(D7iGiEWv2L", "i*JqB39", "Ru&u.XaTqIQ$FJ=4m!!w?v4p}S^&,h>qZ7oV", '6Agd/"Y*T]D', "KDkhwOpJ", "p=Pmf?GP?Ei!0h", "]ZWVGM77?Q.E&I}1cvo#D}*pU|E3Kq+P+![(MM=bEN`GR", "P|dK+e0R02~:QfApe%R", "Pu|ygxuJLAhacg%jd&O5Cz*7Y+Li@clwqTlq)S7PF]~zqU", 'L=C`}x2s{+W7+"NHbwmYa[(w!+~`S&i', "SUgXNkPb_@?G2l)lsR", "3%KVU^B+U@tCSf$p7%R", '>vEYwO>~N&&r]"L{:@+5n_x+#V:]W~RD*t7y,gpJ', "%AsYp6!7^+SOv?u4dNLwcgAwif/eJ=>qT%m41,]Kd", 'B@E5H61~H]_zc&}1=uIVq6=JvfFl>"^$p%R', "F%3VS8Ujl>", "pD[=h^5jP>9tcUkj84h7Pm3r|y{(;89Pxu_ugzb?p+oOF&I", "cNhwqtCJ]Ef/R||T", "d#H`xH6eq>359oX{mlzKe@`*`/ITR", "1s]KLk~jk]I}ot.4.@qi97kw&:", "auO5i^J*)Isc*dApCT>q<Y9", "N>G5r5A]J1TQq=R)_7wK", "C|TY``47x?yzgf5{T7U", ",0<uyH0}U@y5Bq$To>HivXRy<QF;WhYqQ|~Y`p{]&&Q%XpMl*Zk5Lp],s", "yt07L.I+BIFGOqrpCZmYYHUlENRqOMe=", 't%E(lY]RML@G8luq4ZyKS[=rK?8Xqx!xcZ(4Lx1KEyJm}t?pTAMwG5"J', "$|DXok@MML$ECai=,l[d", "z(~4op`*`>n,]c|wLR", "vAfy_mlK%1,*rdCq;9", "W0iwy8CPZ]qoz#tx^Q5%@X:jM12S{xRT1v]in6qw[VwiRob*", "at5G_!ppDb`Oap/xg9", "hG?b^Y~K0S@3PUN>", "G@ZV]kD~i>%5ahd*oTu`EvewD/k2Cdj*p@6hq", "pHh.Ptkj0Sz&.ayZ:|)whk<M.|V?jcc{+HmY7.3Y>L@`h{^Zi#6t:", '5"m`+{1yc|QPY&PwbGz=<_brU', ">|Qk$#^OYu0#{I1jWf#GqMBLoQBk<hJTx7PrUoj6]f>$R", "x|GV3oEss", "0Zv`Fg?Pz?co_oP)CR", "|4HkD}t%(29Vvl!x@tx5YS&yG:Q}5|2H", "E4I(~HBLZA@hiHr)Z>}wGODRa*6@pfZ=ruRs", 'nQ.%X,Bv@Qw(<"$pXlVuH606l>H:pUfw35x("{BZGV}/!gprOl(#N{r*PAPqR', 'MHl%"}%R]2>}&x^C>LPVX.eeh', 'g(aKlfJ*~:)IEzf>qZpX6@y~!u+l$dQjXS4(x!)LK+(q&=#ZN"oV', "M73hS{%]31S4`&]=?uTr#}{RmNENuH3xy9", "F3G}X`B?9NR_q=c=m$UG+pBJm&", "*=WV#!YO:]r(btKxs*bu3ygws", '/*nbjSuv"L*8][|)_|Uil`VK]fM"/8nj;)hdu$3?G2u(|qyZ_sjs', "aHl}:ZgzG26dOq7=RNZuHMW^_&", '=|[.80tj"2(zB"QqA!9m!yOZ@EaX^J]=sNTh', 'FEB(~Xlw>Vg;4c6C7f!ta$)+;1?fPUUHj!jo!"bpXSKro&@4/NX4~%g]NLGkR', "2Z?%(mqK)f;3GcV{iG`X[0*pC+l%,|sH=w4wwZ]R", "WAMi.[|?gLt5T~*4bMP_3,(jR2;SnlX1NI@s", "lu[7)H9", 'B=5%kvNN+|+OofaToHu(:fJPfQA3/fCZ|!"#D%OsZQf:>cRp^Q*G&E]ybiH', "d*0(0!d1h", 'o0ThN[pJ9&CiLqsDQw5u"S7r_ud]M.Dl9v9VO7,]:?GEGUHx`H`w2pvJ', "#Zm(&,V,`S^&O~nj5IK_h7|7iQA#Zqs(QTRsE{nP!uF;:oQZJ:w(5`PY?I", "2>!7!oxYG@tN>cC$", "jTBwK|5wI:$>U=2pTTc_9{A%fA;:n,sPw7|XAvNR", "au4KPgNw,@h~FJK*=ufXa?u!A@@Kc~NHdNHi<~Y*k]olQtdPPR", "UNCKte=Ybi", "V#QiLxTKJ|0fYq=j_Dcm1E,z+*>}PoM>_@&VP@jM}>DfcUqp", 'G@bmW`kT{+4>?H]1[IRu4YNT!+2:wcIq^0R%BHGL"2(ku#dH"%2dqZ9', "D@a7|X!s*N[b.]R>?AR}4O7PC?9rR", '&|F#/711ALNKh&Q$|tv#]7%]7EZ>Ofb10EW%!"Y?(&u4R', 'Xl9V9{e]j>zSa"o*`f2%q6PbvNPo4ofjH""u#NRM*&4Q4q/=O$[7>z9', 'f>]7f%|r5QDIZfgq"V9V)OsYh', "=!U.hoq1u17bpt[4</Q7|{!?<Q$zetb(^$a7~{Ip&|EKR", "m!Wslf2v&2jiMx&q|T(VW@9", "*=R%z|)v=>eRm#V", "yufyy}w@E/TsQ&o=B>~5Lp+s9|Ge&I]", "JL6(v8lwfS_UVo;(~Luh", "ZD>sM#01zuIs8,K1;!S5VpvvvN|O#l_((@7bf%H1}Q", "(Uukk8vO9*0`*J", ".U,uT~yR", "Twhw*E<M*Lwz73O{xs3Kdp5j31", "hV}w<mcJ]*;NF3@TYT2%:t~]p1g/<PFZ", "AsKY1,8v@Au`x=^ch=js66}692nb@h>$<Urhs7^PV?gdzh5(aIT5ae%R", "Lt?G$fXwZ?S3eJ1$QZZr!$;j<?1P9&k$atvK4MSv{+LkQU", "M@o#l@!PYV}vogG*&DJ", "wt}bYv,]/fq", "x|4wa%hph+^XgIEw>Gl%pm)PhV};#clMxAR%wf9", 'dwztE{GY3?Rmoh"=', "G7*}wZ9", "Cuqo[zD]4IU8dpaM1|}yk8]R~2q]E#bxF5pXw", ']ZUdBO(w^]L!"hfj@!CK{a+O7I~Klo9p.t1ojO=r<>jk?aAPa>%o3$Ulsi', 'XSnwwa[Z)E33Kq"$', "bD;GbE0MULDO;I,=y!pKW.yK:u/eg3`{O3P%Q", "#$z7.H#R", "F36(i,=P?I", 'OE5GRkp77E9}8#H(:wjsu$~@"ywoHaQ4^"v`>E?rK?mNdof))DFhB%7$tQUsR', ")=skQE{19*|S?aD=ef:45e!*0/##U3#Z", "|T[Xp!4ph", 'wue#B}:w"y"2z|HP#tIkQ`%R', 'PDFhlYeK>ui%K=(H_|h7}.FzqAh~<h8ZIDcmh"EO92R}I,dD@"4kW.9', "GVJqbkTR", "jA7w0OpPc|hTHcGr$sLi3pfjF+2yBUP$pDz=!E,%4f;*>oy4zub_G!fR", "YUCk`.E*!]KUt?q)6Uo5~3Gr$1Y", "LN.G7EY?>2OS{I=p]=jsZ8KK>|Y*fIOZ%Vm4_t?Os", "1tQX5`M~[uPqeI^Z1*47(t6R", '#AX`>,IbOLg.2]@jw&cVe``LmN@XrIjx^"J', "8${4c7pJB/", "Pt.GH5zNlAqPLUCM|=(#&,#1+Nq]HoVl+uz(hpsvc&D>R", "uT=o]7bvqQPs`t$HZsUX7@msDfZ5IIxH", "wQbrS8zRENP`_cMr:NxKVpir0yCeEH1q", 'eSvKtEb*E/_(:|APIZ~Y;"^PO&4EvlD=H|m4X@X]*1', "oTkY:zfT>L/!N?]Qp|!k``06z]c}nI(w", "[%Yy&g!PML?K>|*$=tQ(pmnvr&X7U=Cqm5`d8YLv~|g;5PtxA9", "=HWstecvu1Q`;I7=7ss(4mQP_NmC2]$>j@rh1gGL$L(oya}{>us`3,JPh", "*u$qX.dR", "2%x(X,QJ", "GZY;ViNm", "p)Ls}AiH", ',N:79ODL4[s]0b^V"iCB$$RcI!}ntp^VIdX>I",E{/nW*w"NpNxjB', 'Nl,Z>b]TOJ=#Xr3BuE)Waa{Kf"x`953B#q2C11*Du>=@AyXvdc', "%lLs.OwUp+Zuw", "sm_d6>PgKor[C", "zmc7DVri~#h8C", "1#Wl", '"oQNI3*m', "h0E,", ":>Q,<Md", "hoWl", "`$oV|39", "A1RqwZLn", "61<*/SLn", "11zq", 'Z"}UH3+', "A1^~iGon", ".1fZLZ,n", "8y^~|tcn", "BJY~,", "A1^~LZyjlP", "xIcB*3bP(Y", "rL|<##)klP", "3?$B&~An", "l?SZ~#,n", '*y~gd^"n', "A1^~LZ,n", "8yRq6CYn", "ox`hBSAn", "C8`BBton", "!x<*rC,n", "B=SZH~4W", "%__B[", "j1Rq", "z1^gP", "xJ!Bj", "*KO?RcIn", "$H)U[", "!x?BuDwn", "BU?hjS+", "!x?B[t6n", "8y`B|ZJW", "*yEBVCKn", "j=SZH~+", "w@S**zvw", "Xcz%", "ZQ,)", "*PDA", "0e,)", "X<DP#", "w4{A", "@q2%", "fHEh", "/1Y~t#xn", "WTMqI%>n", "6L3Z##Ln", "EU]h", "{x)U", 'lJ?B{^"n', "$g]h", "6J]BGZYn", "J=)uJCwn", "&l,qC#,n", 'O"3fVC+', "s0.;jH`N", "VS.h", "NTDXFH>}", "Q*iS/M?", "GDom<8JN", "4z.;CXvN", '+S"h(9r', "Rj&Ss~H/", '8"F>*', "D?SZ~#,n", "6J]BE~pn"]), ae(ge = function(...ee) {
      ae(ee[Oe[12]] = Oe[1], ee[-Oe[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ee[-Oe[13]] = Oe[19], ee[Oe[14]] = []);
      try {
        ae(ee[-Oe[13]] = Object, ee[Oe[14]][Oe[29]]("".__proto__.constructor.name))
      } catch (Fe) {}
      ee: for (ee[Oe[15]] = Oe[1]; ee[Oe[15]] < ee[-Oe[16]][Oe[12]]; ee[Oe[15]]++) try {
        for (ee[-Oe[13]] = ee[-Oe[16]][ee[Oe[15]]](), ee[-Oe[17]] = Oe[1]; ee[-Oe[17]] < ee[Oe[14]][Oe[12]]; ee[-Oe[17]]++)
          if (typeof ee[-Oe[13]][ee[Oe[14]][ee[-Oe[17]]]] === Oe[18]) continue ee;
        return ee[-Oe[13]]
      } catch (Fe) {}
      return ee[-Oe[13]] || this
    }() || {}, Ue = ge.TextDecoder, Ke = ge.Uint8Array, ke = ge.jU, ie = ge.String || String, de = ge.Array || Array, me = function(...ee) {
      return ae(ee[Oe[12]] = Oe[1], ee[-Oe[30]] = new de(Oe[63]), ee[-Oe[31]] = ie[Oe[26]] || ie.fromCharCode, ee[Oe[20]] = []),
        function(...Me) {
          for (ae(Me[Oe[12]] = Oe[2], Me[-Oe[23]] = Oe[19], Me[Oe[22]] = Oe[19], Me[-Oe[21]] = Me[Oe[1]][Oe[12]], ee[Oe[20]][Oe[12]] = Oe[1]), Me[Oe[10]] = Oe[1]; Me[Oe[10]] < Me[-Oe[21]];) ae(Me[Oe[22]] = Me[Oe[1]][Me[Oe[10]]++], Me[Oe[22]] <= Oe[62] ? Me[-Oe[23]] = Me[Oe[22]] : Me[Oe[22]] <= 223 ? Me[-Oe[23]] = (31 & Me[Oe[22]]) << Oe[25] | Me[Oe[1]][Me[Oe[10]]++] & Oe[24] : Me[Oe[22]] <= Oe[84] ? Me[-Oe[23]] = (15 & Me[Oe[22]]) << Oe[28] | (Me[Oe[1]][Me[Oe[10]]++] & Oe[24]) << Oe[25] | Me[Oe[1]][Me[Oe[10]]++] & Oe[24] : ie[Oe[26]] ? Me[-Oe[23]] = (Me[Oe[22]] & Oe[27]) << 18 | (Me[Oe[1]][Me[Oe[10]]++] & Oe[24]) << Oe[28] | (Me[Oe[1]][Me[Oe[10]]++] & Oe[24]) << Oe[25] | Me[Oe[1]][Me[Oe[10]]++] & Oe[24] : (Me[-Oe[23]] = Oe[24], Me[Oe[10]] += Oe[4]), ee[Oe[20]][Oe[29]](ee[-Oe[30]][Me[-Oe[23]]] || (ee[-Oe[30]][Me[-Oe[23]]] = ee[-Oe[31]](Me[-Oe[23]]))));
          return ee[Oe[20]].join("")
        }
    }()), Re(112) + Oe[38] in Ze && function(...ee) {
      ae(ee[Oe[12]] = Oe[1], ee[Oe[32]] = function(...Me) {
        return Me[Oe[12]] = Oe[14], ee[Oe[2]]({}, Me[Oe[1]], Me[Oe[2]])
      }, ee[Oe[2]] = function(...Me) {
        if (ae(Me[Oe[12]] = Oe[4], Me[Oe[32]] = {}), Me[Oe[1]][Me[Oe[2]] + Me[Oe[14]]] !== Oe[19]) return Me[Oe[1]][Me[Oe[2]] + Me[Oe[14]]];
        if (Me[Oe[2]] === Me[Oe[14]]) return Oe[35];
        for (Me[-Oe[33]] = Oe[1]; Me[-Oe[33]] < Me[Oe[2]].length; Me[-Oe[33]]++) Me[Oe[32]][Me[Oe[2]][Me[-Oe[33]]]] === Oe[19] && (Me[Oe[32]][Me[Oe[2]][Me[-Oe[33]]]] = Oe[1]), Me[Oe[32]][Me[Oe[14]][Me[-Oe[33]]]] === Oe[19] && (Me[Oe[32]][Me[Oe[14]][Me[-Oe[33]]]] = Oe[1]), ae(Me[Oe[32]][Me[Oe[2]][Me[-Oe[33]]]]++, Me[Oe[32]][Me[Oe[14]][Me[-Oe[33]]]]--);
        for (Me[Oe[20]] in Me[Oe[32]])
          if (Me[Oe[32]][Me[Oe[20]]] !== Oe[1]) return Me[Oe[1]][Me[Oe[2]] + Me[Oe[14]]] = Oe[34], Oe[34];
        for (Me[Oe[10]] = Oe[2]; Me[Oe[10]] < Me[Oe[2]].length; Me[Oe[10]]++)
          if (ee[Oe[2]](Me[Oe[1]], Me[Oe[2]].substr(Oe[1], Me[Oe[10]]), Me[Oe[14]].substr(Oe[1], Me[Oe[10]])) && ee[Oe[2]](Me[Oe[1]], Me[Oe[2]].substr(Me[Oe[10]]), Me[Oe[14]].substr(Me[Oe[10]])) || ee[Oe[2]](Me[Oe[1]], Me[Oe[2]].substr(Oe[1], Me[Oe[10]]), Me[Oe[14]].substr(Me[Oe[14]].length - Me[Oe[10]])) && ee[Oe[2]](Me[Oe[1]], Me[Oe[2]].substr(Me[Oe[10]]), Me[Oe[14]].substr(Oe[1], Me[Oe[14]].length - Me[Oe[10]]))) return Me[Oe[1]][Me[Oe[2]] + Me[Oe[14]]] = Oe[35], Oe[35];
        return Me[Oe[1]][Me[Oe[2]] + Me[Oe[14]]] = Oe[34], Oe[34]
      }, console.log(ee[Oe[32]]))
    }();
    const Se = fe()[Re(Oe[36])](),
      re = fe()[Re(Oe[36])](),
      Ie = fe()[Re(Oe[36])](),
      De = fe()[Re(Oe[36])](),
      be = fe()[Re(Oe[36])](),
      ve = fe()[Re(Oe[36])](),
      ne = fe()[Re(Oe[36])](),
      Ae = (...ee) => {
        function Me(...ee) {
          return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = function(...ee) {
            for (ae(ee[Oe[12]] = Oe[2], ee[Oe[40]] = 'd=m{bFKj,>leZHf}9vkGRW[8?Achr%<LNY*SO"@u1`Uo.zTIB]gQsC~qV6/^i47p:J_#32wM5(0;+$D!Py&Etnx|)Xa', ee[Oe[37]] = "" + (ee[Oe[1]] || ""), ee[-Oe[39]] = ee[Oe[37]].length, ee[Oe[48]] = [], ee[Oe[42]] = Oe[1], ee[Oe[43]] = Oe[1], ee[Oe[41]] = -Oe[2]), ee[Oe[38]] = Oe[1]; ee[Oe[38]] < ee[-Oe[39]]; ee[Oe[38]]++)
              if (ee[Oe[6]] = ee[Oe[40]].indexOf(ee[Oe[37]][ee[Oe[38]]]), ee[Oe[6]] !== -Oe[2])
                if (ee[Oe[41]] < Oe[1]) ee[Oe[41]] = ee[Oe[6]];
                else {
                  ae(ee[Oe[41]] += ee[Oe[6]] * Oe[0], ee[Oe[42]] |= ee[Oe[41]] << ee[Oe[43]], ee[Oe[43]] += (ee[Oe[41]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
                  do {
                    ae(ee[Oe[48]].push(ee[Oe[42]] & Oe[11]), ee[Oe[42]] >>= Oe[3], ee[Oe[43]] -= Oe[3])
                  } while (ee[Oe[43]] > Oe[27]);
                  ee[Oe[41]] = -Oe[2]
                } return ee[Oe[41]] > -Oe[2] && ee[Oe[48]].push((ee[Oe[42]] | ee[Oe[41]] << ee[Oe[43]]) & Oe[11]), ue(ee[Oe[48]])
          }(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
        }
        ee[Oe[12]] = Oe[4], Me(114) in Ze && function(...ee) {
          ee[Oe[12]] = Oe[1]
        }();
        const Pe = ve;
        return fe()[Me(Oe[17]) + Me(123)](Pe, ee[Oe[14]]), fe()[Me(124)](ee[Oe[1]], Pe, fe()[Me(125)](Pe, ee[Oe[2]]))
      };

    function ae() {
      ae = function() {}
    }
    Ne = (ee, Me, Pe, Be, Ne, ge, Ue, Ke) => {
      function ke(...ee) {
        return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = function(ee) {
          var Me, Pe, Be, fe, Ee, Ne, Qe;
          for (ae(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = Oe[1], Ee = Oe[1], Ne = -Oe[2]), Qe = Oe[1]; Qe < Pe; Qe++) {
            var Fe = '+Wn_Tz<ahUq0Lv.1wbAPYRe/p[x$,ijfBr"!6loFyV(Jd8I{>9c?XMK*;=7EH5&2)m@`^D3S}ug4Z~tQC#%]:GksN|O'.indexOf(Me[Qe]);
            if (Fe !== -Oe[2])
              if (Ne < Oe[1]) Ne = Fe;
              else {
                ae(Ne += Fe * Oe[0], fe |= Ne << Ee, Ee += (Ne & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
                do {
                  ae(Be.push(fe & Oe[11]), fe >>= Oe[3], Ee -= Oe[3])
                } while (Ee > Oe[27]);
                Ne = -Oe[2]
              }
          }
          return Ne > -Oe[2] && Be.push((fe | Ne << Ee) & Oe[11]), ue(Be)
        }(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
      }
      const ie = ee[Re(126)][ke(Oe[62]) + ke(Oe[63]) + ke(Oe[40])](Me);
      let de = ee[ke(Oe[65])][ke(Oe[70]) + ke(Oe[71]) + ke(Oe[72]) + ke(Oe[73])](ie);
      const me = de === Oe[64] ? ee[ke(Oe[65])][ke(135) + ke(136) + ke(137)](Me, ke(Oe[66]) + ke(Oe[22]) + ke(Oe[67]) + Oe[8]) : de[ke(Oe[66]) + ke(Oe[22]) + ke(Oe[67]) + Oe[8]],
        ve = de === Oe[64] ? ee[ke(Oe[65])][ke(Oe[74]) + ke(Oe[75]) + ke(Oe[30]) + ke(Oe[76])](Me, ke(Oe[68]) + ke(Oe[39]) + ke(Oe[69])) : de[ke(Oe[68]) + ke(Oe[39]) + ke(Oe[69])];
      ae(fe()[ke(148)](Se, Oe[1], Oe[1], ge), fe().wi(Se, Se, fe()[ke(149)], Be.heading), fe()[ke(150)](ne, Ne.SO), ne[Oe[2]] = Oe[1]);
      const oe = Pe[ke(Oe[83]) + ke(152)]();
      de = ee[ke(Oe[65])][ke(Oe[70]) + ke(Oe[71]) + ke(Oe[72]) + ke(Oe[73])](ie);
      let we = de === Oe[64] ? ee[ke(Oe[65])][ke(Oe[74]) + ke(Oe[75]) + ke(Oe[30]) + ke(Oe[76])](Me, ke(Oe[77]) + ke(Oe[78])) : de[ke(Oe[77]) + ke(Oe[78])];
      if (!oe && fe()[Oe[86]](ne) && (de === Oe[64] ? ee[ke(Oe[65])][ke(Oe[74]) + ke(Oe[75]) + ke(Oe[30]) + ke(Oe[76])](Me, ke(Oe[79]) + ke(Oe[80]) + ke(Oe[81]) + ke(Oe[82])) : de[ke(Oe[79]) + ke(Oe[80]) + ke(Oe[81]) + ke(Oe[82])])) {
        function ye(...ee) {
          for (ae(ee[Oe[12]] = Oe[2], ee[Oe[32]] = '$w>54.^/%)Ajq=OQBF|&xD+Z?Je*t@rXa8(H;RMo6YSP1Kb0Em9Lf{[gN3!zcknv,sdlVh~"W7G2I#yUipCT}u:]<_`', ee[Oe[24]] = "" + (ee[Oe[1]] || ""), ee[Oe[20]] = ee[Oe[24]].length, ee[Oe[48]] = [], ee[-Oe[83]] = Oe[1], ee[-Oe[9]] = Oe[1], ee[Oe[27]] = -Oe[2]), ee[Oe[38]] = Oe[1]; ee[Oe[38]] < ee[Oe[20]]; ee[Oe[38]]++)
            if (ee[Oe[76]] = ee[Oe[32]].indexOf(ee[Oe[24]][ee[Oe[38]]]), ee[Oe[76]] !== -Oe[2])
              if (ee[Oe[27]] < Oe[1]) ee[Oe[27]] = ee[Oe[76]];
              else {
                ae(ee[Oe[27]] += ee[Oe[76]] * Oe[0], ee[-Oe[83]] |= ee[Oe[27]] << ee[-Oe[9]], ee[-Oe[9]] += (ee[Oe[27]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
                do {
                  ae(ee[Oe[48]].push(ee[-Oe[83]] & Oe[11]), ee[-Oe[83]] >>= Oe[3], ee[-Oe[9]] -= Oe[3])
                } while (ee[-Oe[9]] > Oe[27]);
                ee[Oe[27]] = -Oe[2]
              } return ee[Oe[27]] > -Oe[2] && ee[Oe[48]].push((ee[-Oe[83]] | ee[Oe[27]] << ee[-Oe[9]]) & Oe[11]), ue(ee[Oe[48]])
        }

        function Le(...ee) {
          return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = ye(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
        }

        function Ce() {
          var ee;

          function Me() {}
          ae(ee = function(...ee) {
            for (ae(ee[Oe[12]] = Oe[14], ee[-Oe[84]] = Oe[1], ee[Oe[49]] = Oe[1], ee[Oe[20]] = new Me(Oe[1]), ee[Oe[10]] = ee[Oe[20]], ee[Oe[25]] = ee[Oe[1]], ee[Oe[43]] = ee[Oe[2]]); ee[Oe[25]] !== Oe[64] || ee[Oe[43]] !== Oe[64];) ae(ee[Oe[49]] = (ee[Oe[25]] ? ee[Oe[25]].val : Oe[1]) + (ee[Oe[43]] ? ee[Oe[43]].val : Oe[1]) + ee[-Oe[84]], ee[-Oe[84]] = Math.floor(ee[Oe[49]] / Oe[85]), ee[Oe[10]].next = new Me(ee[Oe[49]] % Oe[85]), ee[Oe[10]] = ee[Oe[10]].next, ee[Oe[25]] = ee[Oe[25]] ? ee[Oe[25]].next : Oe[64], ee[Oe[43]] = ee[Oe[43]] ? ee[Oe[43]].next : Oe[64]);
            return ee[-Oe[84]] && (ee[Oe[10]].next = new Me(ee[-Oe[84]])), ee[Oe[20]].next
          }, console.log(ee))
        }
        Le(159) in Ze && Ce(), ae(Ae(re, Se, ne), Ae(Ie, ne, Se), fe()[Le(160)](De, ne, Ie));
        const We = fe()[Le(161)](ne),
          Ye = fe()[Le(162)](Se, ne) / ge / We,
          Te = Math[Le(Oe[90])](Ye, Oe[1]) + Oe[2];
        if (ge * ge < fe()[Oe[86]](Ie)) {
          function xe(...ee) {
            for (ae(ee[Oe[12]] = Oe[2], ee[Oe[2]] = '*kFEsDv}5IPQ$C&<nZY1r].X)={2#SH`tOx[0Bdq8JcR"U3@gi_ufz9;aA%wNy4hmp!lojM^GK(V+~>b|6/Te?W7,L:', ee[Oe[14]] = "" + (ee[Oe[1]] || ""), ee[Oe[20]] = ee[Oe[14]].length, ee[-Oe[89]] = [], ee[Oe[42]] = Oe[1], ee[Oe[25]] = Oe[1], ee[Oe[88]] = -Oe[2]), ee[Oe[3]] = Oe[1]; ee[Oe[3]] < ee[Oe[20]]; ee[Oe[3]]++)
              if (ee[Oe[87]] = ee[Oe[2]].indexOf(ee[Oe[14]][ee[Oe[3]]]), ee[Oe[87]] !== -Oe[2])
                if (ee[Oe[88]] < Oe[1]) ee[Oe[88]] = ee[Oe[87]];
                else {
                  ae(ee[Oe[88]] += ee[Oe[87]] * Oe[0], ee[Oe[42]] |= ee[Oe[88]] << ee[Oe[25]], ee[Oe[25]] += (ee[Oe[88]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
                  do {
                    ae(ee[-Oe[89]].push(ee[Oe[42]] & Oe[11]), ee[Oe[42]] >>= Oe[3], ee[Oe[25]] -= Oe[3])
                  } while (ee[Oe[25]] > Oe[27]);
                  ee[Oe[88]] = -Oe[2]
                } return ee[Oe[88]] > -Oe[2] && ee[-Oe[89]].push((ee[Oe[42]] | ee[Oe[88]] << ee[Oe[25]]) & Oe[11]), ue(ee[-Oe[89]])
          }

          function He(ee) {
            return typeof Qe[ee] === Oe[18] ? Qe[ee] = xe(Fe[ee]) : Qe[ee]
          }
          fe()[He(164)](Se, Se, Ie, Te)
        }
        ae(we = (Oe[1], Ee.z)(we, 1, Math[Le(Oe[90])](Oe[2], Math[Le(Oe[33])](Oe[1], -Ye, Oe[2] - We / ge))), fe()[Le(166)](Se, Se, De))
      }
      const Je = be;
      ae(fe()[ke(167)](Je, Se, ne), Je[Oe[2]] = Oe[1]);
      let Xe = fe()[ke(168)](Je);
      oe || (Xe *= we);
      const le = Ue[ke(Oe[7]) + ke(170) + ke(171)],
        Ge = le ? Math[ke(172)](le, Xe) : Xe;
      fe()[ke(173) + ke(Oe[53])](Je, Je);
      const Ve = Ke !== Oe[64] && Ke !== void Oe[1] ? Ke : Ue[ke(175) + ke(176) + ke(177) + ke(178)];
      if (Ge > Oe[1]) {
        function qe(...ee) {
          for (ae(ee[Oe[12]] = Oe[2], ee[Oe[32]] = 'r/NbAIYRhSmPWoeDLu]}vBFZ1*zawG(>;c<KsfJd`6|0g=j@^H!"74x3i[Cl?O$V+,EnMpk9#{)2%X8Q&:y._~UtTq5', ee[Oe[14]] = "" + (ee[Oe[1]] || ""), ee[Oe[20]] = ee[Oe[14]].length, ee[Oe[10]] = [], ee[Oe[8]] = Oe[1], ee[-Oe[54]] = Oe[1], ee[Oe[88]] = -Oe[2]), ee[Oe[38]] = Oe[1]; ee[Oe[38]] < ee[Oe[20]]; ee[Oe[38]]++)
            if (ee[Oe[51]] = ee[Oe[32]].indexOf(ee[Oe[14]][ee[Oe[38]]]), ee[Oe[51]] !== -Oe[2])
              if (ee[Oe[88]] < Oe[1]) ee[Oe[88]] = ee[Oe[51]];
              else {
                ae(ee[Oe[88]] += ee[Oe[51]] * Oe[0], ee[Oe[8]] |= ee[Oe[88]] << ee[-Oe[54]], ee[-Oe[54]] += (ee[Oe[88]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
                do {
                  ae(ee[Oe[10]].push(ee[Oe[8]] & Oe[11]), ee[Oe[8]] >>= Oe[3], ee[-Oe[54]] -= Oe[3])
                } while (ee[-Oe[54]] > Oe[27]);
                ee[Oe[88]] = -Oe[2]
              } return ee[Oe[88]] > -Oe[2] && ee[Oe[10]].push((ee[Oe[8]] | ee[Oe[88]] << ee[-Oe[54]]) & Oe[11]), ue(ee[Oe[10]])
        }

        function ze(...ee) {
          return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = qe(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
        }
        let pe = Pe[ze(179) + ze(180)] * Ve;
        if (!oe) {
          function je(...ee) {
            for (ae(ee[Oe[12]] = Oe[2], ee[Oe[2]] = '?.}3;=JE&4SKY+js1u%(AB0VPFT8iZO|XboN9*tRnWvyd5h~Ck2Drw>$m_g{`pQ#!q<x@"cf:GzUl]HI/M[^,a6L)e7', ee[-Oe[91]] = "" + (ee[Oe[1]] || ""), ee[Oe[4]] = ee[-Oe[91]].length, ee[-Oe[82]] = [], ee[Oe[8]] = Oe[1], ee[Oe[43]] = Oe[1], ee[Oe[93]] = -Oe[2]), ee[Oe[6]] = Oe[1]; ee[Oe[6]] < ee[Oe[4]]; ee[Oe[6]]++)
              if (ee[Oe[92]] = ee[Oe[2]].indexOf(ee[-Oe[91]][ee[Oe[6]]]), ee[Oe[92]] !== -Oe[2])
                if (ee[Oe[93]] < Oe[1]) ee[Oe[93]] = ee[Oe[92]];
                else {
                  ae(ee[Oe[93]] += ee[Oe[92]] * Oe[0], ee[Oe[8]] |= ee[Oe[93]] << ee[Oe[43]], ee[Oe[43]] += (ee[Oe[93]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
                  do {
                    ae(ee[-Oe[82]].push(ee[Oe[8]] & Oe[11]), ee[Oe[8]] >>= Oe[3], ee[Oe[43]] -= Oe[3])
                  } while (ee[Oe[43]] > Oe[27]);
                  ee[Oe[93]] = -Oe[2]
                } return ee[Oe[93]] > -Oe[2] && ee[-Oe[82]].push((ee[Oe[8]] | ee[Oe[93]] << ee[Oe[43]]) & Oe[11]), ue(ee[-Oe[82]])
          }

          function se(...ee) {
            return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = je(Fe[ee[Oe[1]]]) : Qe[ee[Oe[1]]]
          }
          pe *= Pe[se(181) + se(182)]
        }
        let ce = Pe[ze(183) + ze(184) + "ss"] * Ge;
        Ge < .3 && (ce *= Ge), pe > ce && (pe = ce), ae(fe()[ze(185)](Je, Je, pe), Ne[ze(186) + ze(187)](Je))
      }
      Ne[ke(Oe[87]) + Oe[94]] = Pe[ke(189) + ke(Oe[22]) + Oe[94]] * (oe ? me : ve)
    }
  },
  40118: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Fe,
      e: () => Qe
    });
    var Be = Pe(40127),
      fe = Pe(2239);
    const Ee = 2,
      Ne = 1,
      Qe = {
        vN: 1,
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

    function Fe(ee, Me, Pe, Qe, Fe, ge, Ue) {
      if (Fe.speed) return (0, Be.d)(Me, Pe, Qe, Fe, ge, Ue, ee), void(Fe.ticksToReachMaxIdleFriction = Ee);
      const Ke = Qe.isOnGround(),
        ke = Me.bloxd.getSyncedClientOptions(Me.bloxd.getPlayerReader(Pe)),
        ie = null === ke ? Me.bloxd.getClientPredictedOption(Pe, "groundFrictionScale") : ke.groundFrictionScale,
        de = null === ke ? Me.bloxd.getClientPredictedOption(Pe, "airFrictionScale") : ke.airFrictionScale,
        me = Ke ? ie : de,
        Oe = Math.max(Ne, me),
        Re = Fe.ticksToReachMaxIdleFriction / Ee,
        ue = (0, fe.z)(Oe, me, Re);
      ge.friction = ee.standingFriction * ((null === ke ? Me.bloxd.getClientPredictedOption(Pe, "airMomentumConservation") : ke.airMomentumConservation) ? ue : me), Fe.ticksToReachMaxIdleFriction > 0 && Fe.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);