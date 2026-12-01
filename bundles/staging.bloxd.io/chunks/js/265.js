export const id = 265;
export const ids = [265];
export const modules = {
  40805: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Ix
    });
    var rx = Ox(212),
      Kx = Ox(40011);
    const hx = 1.2,
      cx = {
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
        Rc: .5,
        Frx: !1
      },
      Jx = {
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
        Rc: .5,
        Frx: !1
      },
      tx = {
        physicsBodyDimensions: {
          width: rx.i.zA,
          height: rx.i.WA
        },
        hitBoxDimensions: {
          width: rx.i.zA + .4,
          height: rx.i.WA + .6
        },
        eyeHeight: rx.i.WA * rx.i.playerEyeToHeightRatio,
        rideHeight: rx.i.WA - .3,
        Rc: .5,
        Frx: !1
      },
      Sx = {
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
        Rc: .5,
        Frx: !1
      },
      Dx = {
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
        Rc: .5,
        Frx: !1
      },
      ox = {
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
        Rc: .5,
        Frx: !1
      },
      ix = {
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
        Rc: .5,
        Frx: !1
      },
      Xx = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: rx.i.zA,
            height: rx.i.WA
          },
          hitBoxDimensions: {
            width: rx.i.zA + .4,
            height: rx.i.WA + .6
          },
          eyeHeight: rx.i.WA * rx.i.playerEyeToHeightRatio,
          rideHeight: rx.i.WA - .1,
          Rc: Kx.i.Rc,
          Frx: !0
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
        },
        Camel: {
          modelScale: hx,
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
        },
        "Cave Golem": cx,
        "Draugr Zombie": {
          ...tx,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": tx,
        "Frost Golem": cx,
        "Frost Zombie": {
          ...tx,
          defaultPose: "zombie"
        },
        "Frost Skeleton": tx,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: rx.i.zA,
            height: rx.i.WA
          },
          hitBoxDimensions: {
            width: rx.i.zA + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Rc: .5,
          Frx: !1
        },
        Wolf: Sx,
        Bear: Dx,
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
          Rc: .5,
          Frx: !1
        },
        Stag: ox,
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
          Rc: .5,
          Frx: !1
        },
        Gorilla: ix,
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
          Rc: .5,
          Frx: !1
        },
        "Draugr Huntress": tx,
        "Magma Golem": cx,
        "Spirit Golem": cx,
        "Spirit Wolf": Sx,
        "Spirit Bear": Dx,
        "Spirit Stag": ox,
        "Spirit Gorilla": ix,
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: rx.i.zA,
            height: rx.i.WA
          },
          hitBoxDimensions: {
            width: rx.i.zA + .4,
            height: rx.i.WA + .6
          },
          eyeHeight: rx.i.WA * rx.i.playerEyeToHeightRatio,
          rideHeight: rx.i.WA - .1,
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: rx.i.zA,
            height: rx.i.WA
          },
          hitBoxDimensions: {
            width: rx.i.zA + .4,
            height: rx.i.WA + .6
          },
          eyeHeight: rx.i.WA * rx.i.playerEyeToHeightRatio,
          rideHeight: rx.i.WA - .1,
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
        },
        Zombie: {
          ...tx,
          defaultPose: "zombie"
        },
        Skeleton: tx,
        Mummy: {
          ...tx,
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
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
          Rc: .5,
          Frx: !1
        },
        "Iron Guardian": Jx,
        "Gold Guardian": Jx,
        "Diamond Guardian": Jx,
        "Moonstone Guardian": Jx,
        "Iron Goofy Golem": Jx,
        "Gold Goofy Golem": Jx,
        "Diamond Goofy Golem": Jx,
        "Moonstone Goofy Golem": Jx,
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
          Rc: .5,
          Frx: !1
        }
      };

    function Ix(xx) {
      return Xx[xx]
    }
  },
  39406: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    const rx = {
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
  40015: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    var rx = Ox(422),
      Kx = Ox.n(rx),
      hx = Ox(2282);
    let cx;
    var Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx;
    const Nx = [2, 0, 1, 168, 3, "a", 9, "g", "e", 145, 133, 8, 255, "length", "c", "d", 120, "f", "undefined", void 0, 195, 36, 136, 63, 6, "fromCodePoint", 7, 12, "push", 100, 91, 8191, 88, 13, 14, 125, "h", 134, 231, 214, 83, "i", 5, 4, 206, 82, 1023, 65536, 197, 10, 55296, 56320, "b", 69, 209, 128, 31, 15, 18, 77, 16, 237, 157, 172, 139, 192, 182, 184, 199, 224, 240, 174, 191, !1, 105, 122, 127, 135, null, 140, 141, 142, 126, 129, 130, 131, 132, 148, 149, 137, 138, 150, 151, 152, 153, "ei", 185, 66, 78, 33554432, 67108864, 200, 155, 207, 115, 250, 159, 201, 29, 198, 28, 124, 215, 98, 179, 54, 103, 38, 220, "on"];

    function Ax(...xx) {
      return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(...xx) {
        for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[5]] = 'Ye4[lAPSv)H|`%Csbrf/RJtu7h~;.oXUiNEj=!5*qD^dO{+8M&]WzIT9aKmG$VgB,_Q"L}Zp26nw0kc><y3@?#x(:1F', xx[Nx[0]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[Nx[0]].length, xx[-Nx[10]] = [], xx[Nx[8]] = Nx[1], xx[-Nx[9]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[-Nx[3]] = Nx[1]; xx[-Nx[3]] < xx[Nx[4]]; xx[-Nx[3]]++)
          if (xx[Nx[6]] = xx[Nx[5]].indexOf(xx[Nx[0]][xx[-Nx[3]]]), xx[Nx[6]] !== -Nx[2])
            if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
            else {
              Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[8]] |= xx[Nx[7]] << xx[-Nx[9]], xx[-Nx[9]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
              do {
                Gx(xx[-Nx[10]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[-Nx[9]] -= Nx[11])
              } while (xx[-Nx[9]] > Nx[26]);
              xx[Nx[7]] = -Nx[2]
            } return xx[Nx[7]] > -Nx[2] && xx[-Nx[10]].push((xx[Nx[8]] | xx[Nx[7]] << xx[-Nx[9]]) & Nx[12]), fx(xx[-Nx[10]])
      }(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
    }

    function fx(...xx) {
      return xx[Nx[13]] = Nx[2], typeof Dx !== Nx[18] && Dx ? (new Dx).decode(new ox(xx[Nx[1]])) : typeof ix !== Nx[18] && ix ? ix.from(xx[Nx[1]]).toString("utf-8") : jx(xx[Nx[1]])
    }

    function Tx() {}
    Gx(Jx = {}, tx = ["r$w~n}@K]Bi>~Vd*:_3WbyvXXJ[)+hy~lfB6M*0`HG)%2[", 'gUfWpnnf]`I<`$#j"M#l', "/TEkupsD4)T}_MTEB_Ficys%H9f}xyQr~ukp58[(oJ~_O;P", "]UNP9ZlmM`", "vK:)3z:q<I6I85oo1[A]f=MXkI$k;5`", "+P%S~#0+kGI<hA1^a)+.X8tm0CE", "*_`n`9TqL,WJ>~xt1GQI|xDjP", "W`Z.7@W%SHh[GCiuUPcUm${Sa%yy]&[r@6Bzl$0qAHOJk2;rl&Vnr=3m]sP%e", "Rs]vDLO+j`.}@[yq<!/i9WX`V|Hw([fq:PZ.P]&/@Te2rV5!7oZS", "9~tSey}%CQ6kQy1.vK%9<nxz@,@|@Z_74j9l", "gUMTm?HXQT|be", "iuBl$2u8~RFn]!vUrpg)+<Sh1R+SPA", "7WUTvy|/%gj>Dh4dj!7)^j_K^R$f0[574&,Tw}F`/TCE17j7vl,&7K(e", "yalUp>?q:_F]MG55lstU/KZnG|o%N2*h<Gq)(cue", "5)%UQMSIXf0kn&,7Do];1GUBNsHPrMw*AdAS|y>KCJ", 'aPa)B>HvcGR2n&LfQU*luz{Kys2ZTC"fo$`Ua?0`[', "j[>z+kMqR)[2dmE=NoDw7KAI+Je!$@M*Ai#][>#SeQ;R4yY^kP^;4xjKP", "(W_WD6m4", "$M_i}IpD8Q1,4AA/KY", "6_u.VW^fP9o_rMLU@Zb)Y*E`x,`2|~H/@Ge", "@EbcrKBop,xnUC2U/T*z_yY", 'n{tzmW74Vvp".MKoEK;HQ+ewb$uW5ht.pUyP70Se', ".pw~gI6e_fHbY*<~Y&<PMLY", "MTmo[g+msBe30p!7iTbPc{oo^_{GK=z;spGHlM<zq_:yn}H~cZjH=j7=S", "Eu?IN<u8>sBfM8fR3WNWv9^zs`#h`sWDJLqW(8X7i)AW<GtEL!gln0;}]`zBe", "~sQW8&Y", ":{5&LMS%zTwe!2NryY", "Yn`n;T>K1rI<}2TD6{YP", "do1Wyy/j}/q>+5lU", "$Mg)4$0qY)nlF}ou%B}lPy^fl,0&e", "ZuL~3g}%Q/CHJb~Dz~]W1GAD]$5CpZZ!!d:Th6:z~R~", "`L6P)0vfkfz", "e&H;(NC4;Ce8I$$jl`fWy0r/eBo0%?|5wWyP#{4,BsKSy7?qt)NPf", "jLbPEcJe@`$kgmm^})+l:G5,&BuW}l", ",)@o)x6DWT:K5hXuEE:T+B$fl)", "m{vP_+<z^C:obsKE", "yZZS*8~7j)$&N2tE!RSN)MYvwrU}psC/drc0{B{%=%;2fA", "CKoHMW)}HgPWKlx.ap|2dVz,u%X;<jH", "<CP9:@^mr)+QWZJjr)kU6y?+]s#K|4O~FgiXVIJ%Ns", "m~p)s]|%NKxnS;~D`&<&2Ek%oJna{bGD7LaPbpf4", "kC^;x#Y", "5uont5>ofT5rq[H/hq.o5<FL_se2~A4=fp[2c}yW_f", "W`IntzGo])ksT!|/dqOkjG0`@KP>@pT.*Wa&|g.zdgxnX4", 'e`;k}2_uWT0=Z&P!huwA;K"jAm;29sE=A~+lhKrj!T)RfA', ":veWOa&jmg.>;CJ;uK)c53WeKCNGv@@;JT!Sx{A%.Jka!l", "NTiPtpiX(R~9xyuDviDw/p=fW`[8e", "x^EwJ0,XpmVkj~5f8!dix5fz<K[2z2UXXTcU[2,+LTqMI2!U8ELHbyC4SH+&e", "<61Wk=En~gp$ol", 'KM1P?{Gwj/r>jG)/WKZz^3S(GrNEQ}0/Z[hT"2Pzf/`L,[RDx_gU6Mq4', "RfyP1KwS6m}.M[%5NTU.Xp[IH_gZyMG^PBzoK2Y^_sIU%=~.cY", "YJ5.Bmwo<)Fy5V}!U$rWJ@W/bK4m]%05S&[", "Pfcz:]PXu%", "t`fWO3@%8B?sU~2U(W];e2!wDrY4r=yq.q0]ZyqzSRJ}_%lfRq0I%n=XP", "DM]osp`=)9h}7Mw/;R2Ts5ZmDm1k%M?.G[t0l2}u=),vhbwh9qLAA9UD+B$", "KrTlHx0mPHUg6Mz;?hIS~@I#e)T}Q5M~$Go0K2HfQ$h;Il", "6rln(0yeUQZ+jC5U<{u.0}F`rB|!C!*U+pbN/", '$[cl"Ib=M${6~y7jGq]2*Lhj%G]Q=8H~xM$Scnlf9m`2X59EN$*P', "/+Ro/y^<I%", "s)ec<zEf[`M&~VS5I[i)mZu/J/D9?j^hY)^W|]Se", "6{NT=G8/NBHPG5F.8_bwFGC4.GEg$sQ7/$@v", 'Bq$I1#r%DCJ}5%8q+U"Isn//j$^7_7p!aM!H4MkBmgb2,sAXgq2P9BY', "Yd9.9WEX*%QkW3_U[T3ARGNjog>Za;^/Pe", "<hqTe=?E@`#=KlZU;q2T)0d%L,y+S5S5s~AnLEEn;_H;F}ID3Y", '!L@oB*"oqrF/V$IqyZHk^Tq,0C<a[3:^iu)PZMi`Q)!', "DK@i20<EUsK", "Kg!.S9CvbJAb{24X,r%HAM?z=%^<^~IjeJYX{V>Bd|Gl93&*?E[", "sKWoK?>e", "l`Eit#yDDRCw*5rRvj=kW*dKT,?irbs~osyPAE6WM)+&O@[h?M_WX", "aM}S|K{S1_|Xm%)f`LrP{3|DWKf;qGZ7{~50Gmb+P9(hc&L7", "tT6W[nUDMJTB,sd/gL^;mmZzXf", ";!tSijE7pm<&my573_VH5LdKy)djHVedca5S[gV8A", "xEL]CgTfb$i})M:E8_c.({Of,fa&U~~^gMr;@g88ys]", "4n=kdTx<{G5C.pk*h){nCg4v4/", "=M~wBnRzwr", "1Mb)#@U8ga$.Z}D/VgFkFKL7yT0<zMxtKWdHhGCmw_d", 'RuU)r5_DL)mi*5U!|!t.R]"Kgf?]lsSU7i+lo#qfW/#vEVXrd`U)', "Jp/Hz2?qq%QBe", "{uKP}=+`Nf~RF}k;p|Z9<0SSgGA>QmQr,[{S?c#D{J0kj87.", "QE&TzW(S+Ju3Ys@;GLgz=j<m~glLvbw~vnc.^6Tz)H", "*T>.k9fz}/{z0s;urK7cfc<`MB#]U4", "gGg.FTzzoJ_&EAI;mTHWq8|emGgGL@k;/nZ.Z>pDV|vw$MTE|&PNtzJe", "b),6m+U//,z", "e&o.<5hDyTz", "1|{n10&/j,2k1ycq+!qPknY", "4dZpb9@D/TNC^!U^!sgU=LKe", "i+rcV2s%#/&J2;5f,grXHMxEgfYL|pzEDMg6]mlf[", "m~$I?pUymgZ6hMBrqps0|g:+,I.H/~Br!d5.Yx9%$Ii[r$`RMEa6d<r8FRS)e", '<hM).5lX]`gJ93NU,Ut0"9mqR%bL7Me=ue', "WE=H1@uo^r[;@C3;q~VH/@Pm,`0=m%,=zE^ih", "yGGkVkCvOJpZ$2S5nRAnqwsyYQYP)MTq~~s0}}#Skv{}R$UudEfWu0i7[", "X+PUc{4=FC~W.8Q7sBczqwLXKri>nC%5", "TRXUK*C4SRt!n&2fi+Tz`", "y[{H3ym4nr!.d~)", "l~M)~5Rnt,0BG3N=K[M6e?{e", "]`%URqTn8JLjHV^hq_t)Hy2`l%3kwp:EzRX96=3mS", "}gp&H]?z{fBZ)y!7^RYNS99jZ/#v+%1u.LszR", "f!GiN80`0_~[a[aD7_c66yU8x,ThG5WEuWhP", "=oFi`0^qYQ^<@5VoQgk~B*,XO_E>l;BujWBT)0Y", "mG*zop0qr$VS7[V=8)WI2>gm7mq[z@w/CsZpl2QP=)", "ggl9hqQm>B{rl;g^Hp^i;", "QW5UkyR4", "O8M7X0&F", "A5zZ0Y;X", "CV3>QB9X", ".bZH5sU", "IHw7$>qX", "Hfc}W#*X", "1%3/LY!X", "1%1ZH", "fE8NL^{csZ;(wluQOEp+l`9", "}CJksi7[,v2T/g*E0Rx)n7.X<QcIq+O", "e);YK^.w+d8P{gBA/)@}g`T", "e);YK^.wcqXE>/j:96GhH.mN+d8P{gs", 'dM"o!/kU[`Lh{t$r4ue_lkOCs]EbBNY', ";YcQ*FdfK1)[QUVxAScbQ.RfF;1", "}b1p]69", "fo%T&~_u", "XR:M", ":vGYZk{F", "1.;h", "cVGh@nT", "1v(#", "FM*/DZi", "Ww).;F_5", "Gw1f%T_5", "ww(.", "Ww$ALK:5", "]wRF_F&5", "Ie$ANP#5", "VpYA&", "Ww$A_F&5", "Ie).G2Y5", ":tb8VTW5", "2IbVVP:5", "Z<|V=AW5", "s<TFAu&5", "feA!E$M5", "Ww$A_FedsC", "to#VfZvC3Y", "x_N1uu^zsC", "mt1fx2&5", "VXTFDA4+", '?""VJ', "dw).", "(w$!C", "tpmVd", "f{[<)#o5", "|D^/J", "mt<Vq@;5", "V/<8dTi", "mt<VJPG5", "IebVNFp+", "fe~VH2{5", "dXTFDAi", "v^P?", "14Q#", "nLq}", "g9Q#", "Q%t[h", "*yz}", ",(j?", "RD~8", "%wYAPut5", "MTZ/9TN+", "+6`.o?05", "G_ZFuu_5", "~/g8", "ct^/", "sp<Vc$M5", "|!g8", "GpgVKFY5", "pX^qp2;5", "=s&.2u&5", "[MZRH2i", "u{@AU.`x", "zH@i", 'NnFbZ%"j', "?rWd23.", "tRfeb6Bx", "2o@AO(Mx", "jY6*LuNv", "%Y)E#dI1YSiLT3((e9Qj))$aIKsR;kO", "Xqai;P466/?", "M^AZ*sCL", "WPV=n=jC", "c_C=}ybC", "$HKiQ1Y", "IU8Huw.D", "6KrVa", "@<TFAu&5", "GpgV~A95"]), Gx(Sx = function(...xx) {
      Gx(xx[Nx[13]] = Nx[1], xx[-Nx[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], xx[Nx[14]] = Nx[19], xx[Nx[15]] = []);
      try {
        Gx(xx[Nx[14]] = Object, xx[Nx[15]][Nx[28]]("".__proto__.constructor.name))
      } catch (tx) {}
      xx: for (xx[Nx[4]] = Nx[1]; xx[Nx[4]] < xx[-Nx[16]][Nx[13]]; xx[Nx[4]]++) try {
        for (xx[Nx[14]] = xx[-Nx[16]][xx[Nx[4]]](), xx[Nx[17]] = Nx[1]; xx[Nx[17]] < xx[Nx[15]][Nx[13]]; xx[Nx[17]]++)
          if (typeof xx[Nx[14]][xx[Nx[15]][xx[Nx[17]]]] === Nx[18]) continue xx;
        return xx[Nx[14]]
      } catch (tx) {}
      return xx[Nx[14]] || this
    }() || {}, Dx = Sx.TextDecoder, ox = Sx.Uint8Array, ix = Sx.Po, Xx = Sx.String || String, Ix = Sx.Array || Array, jx = function() {
      var xx, Hx, Ox = new Ix(Nx[55]);
      return Gx(xx = Xx[Nx[25]] || Xx.fromCharCode, Hx = []),
        function(...rx) {
          for (Gx(rx[Nx[13]] = Nx[2], rx[Nx[22]] = Nx[19], rx[Nx[21]] = Nx[19], rx[Nx[4]] = rx[Nx[1]][Nx[13]], Hx[Nx[13]] = Nx[1]), rx[-Nx[20]] = Nx[1]; rx[-Nx[20]] < rx[Nx[4]];) Gx(rx[Nx[21]] = rx[Nx[1]][rx[-Nx[20]]++], rx[Nx[21]] <= Nx[76] ? rx[Nx[22]] = rx[Nx[21]] : rx[Nx[21]] <= 223 ? rx[Nx[22]] = (rx[Nx[21]] & Nx[56]) << Nx[24] | rx[Nx[1]][rx[-Nx[20]]++] & Nx[23] : rx[Nx[21]] <= 239 ? rx[Nx[22]] = (rx[Nx[21]] & Nx[57]) << Nx[27] | (rx[Nx[1]][rx[-Nx[20]]++] & Nx[23]) << Nx[24] | rx[Nx[1]][rx[-Nx[20]]++] & Nx[23] : Xx[Nx[25]] ? rx[Nx[22]] = (rx[Nx[21]] & Nx[26]) << Nx[58] | (rx[Nx[1]][rx[-Nx[20]]++] & Nx[23]) << Nx[27] | (rx[Nx[1]][rx[-Nx[20]]++] & Nx[23]) << Nx[24] | rx[Nx[1]][rx[-Nx[20]]++] & Nx[23] : (rx[Nx[22]] = Nx[23], rx[-Nx[20]] += Nx[4]), Hx[Nx[28]](Ox[rx[Nx[22]]] || (Ox[rx[Nx[22]]] = xx(rx[Nx[22]]))));
          return Hx.join("")
        }
    }());
    const ax = Kx()[Ax(Nx[29])](),
      Px = Kx()[Ax(Nx[29])](),
      zx = Kx()[Ax(Nx[29])](),
      Wx = Kx()[Ax(Nx[29])](),
      Yx = Kx()[Ax(Nx[29])](),
      Fx = Kx()[Ax(Nx[29])](),
      ux = Kx()[Ax(Nx[29])](),
      dx = (...xx) => {
        function Hx(...xx) {
          return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(xx) {
            var Hx, Ox, rx, Kx, hx, cx, Jx;
            for (Gx(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = Nx[1], hx = Nx[1], cx = -Nx[2]), Jx = Nx[1]; Jx < Ox; Jx++) {
              var tx = 'TUF=3dyjhV#As4xHRefmK(D_w<91M7@}Y2{Bo:JQ)?bvIrOZ5/qGuW,LCt&X6g*+c8E]k[zn0$.i^a>SPNp;`%~|!"l'.indexOf(Hx[Jx]);
              if (tx !== -Nx[2])
                if (cx < Nx[1]) cx = tx;
                else {
                  Gx(cx += tx * Nx[30], Kx |= cx << hx, hx += (cx & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                  do {
                    Gx(rx.push(Kx & Nx[12]), Kx >>= Nx[11], hx -= Nx[11])
                  } while (hx > Nx[26]);
                  cx = -Nx[2]
                }
            }
            return cx > -Nx[2] && rx.push((Kx | cx << hx) & Nx[12]), fx(rx)
          }(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
        }
        xx[Nx[13]] = Nx[4], Hx(101) in Tx && function() {
          function xx(...xx) {
            for (Gx(xx[Nx[13]] = Nx[2], xx[-Nx[38]] = 'J&u^xPgAMO[54iYR9;#8"G!EdXHV_2%Tl3SN>+zQohw)tF,k}{c/ZnIsCb$rjf<U@WB7yq.a~L6:?epKDv1=]*(0`|m', xx[Nx[35]] = "" + (xx[Nx[1]] || ""), xx[Nx[37]] = xx[Nx[35]].length, xx[Nx[15]] = [], xx[Nx[8]] = Nx[1], xx[Nx[17]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[Nx[36]] = Nx[1]; xx[Nx[36]] < xx[Nx[37]]; xx[Nx[36]]++)
              if (xx[Nx[6]] = xx[-Nx[38]].indexOf(xx[Nx[35]][xx[Nx[36]]]), xx[Nx[6]] !== -Nx[2])
                if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
                else {
                  Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[8]] |= xx[Nx[7]] << xx[Nx[17]], xx[Nx[17]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                  do {
                    Gx(xx[Nx[15]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[Nx[17]] -= Nx[11])
                  } while (xx[Nx[17]] > Nx[26]);
                  xx[Nx[7]] = -Nx[2]
                } return xx[Nx[7]] > -Nx[2] && xx[Nx[15]].push((xx[Nx[8]] | xx[Nx[7]] << xx[Nx[17]]) & Nx[12]), fx(xx[Nx[15]])
          }

          function Ox(...Hx) {
            return Hx[Nx[13]] = Nx[2], typeof Jx[Hx[Nx[1]]] === Nx[18] ? Jx[Hx[Nx[1]]] = xx(tx[Hx[Nx[1]]]) : Jx[Hx[Nx[1]]]
          }! function(...xx) {
            function Ox(...xx) {
              for (Gx(xx[Nx[13]] = Nx[2], xx[-Nx[40]] = '9atoYkP&4%Id{shW!rGu>~1;w<#(UDFJM6)mc[Qb2Hg=:A`R/pEX5^lCeTqy?v$xK|_7Zj8@.,*N"iBf]Oz0SV}n3L+', xx[-Nx[39]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[-Nx[39]].length, xx[Nx[43]] = [], xx[Nx[42]] = Nx[1], xx[Nx[17]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[Nx[4]]; xx[Nx[11]]++)
                if (xx[Nx[41]] = xx[-Nx[40]].indexOf(xx[-Nx[39]][xx[Nx[11]]]), xx[Nx[41]] !== -Nx[2])
                  if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[41]];
                  else {
                    Gx(xx[Nx[7]] += xx[Nx[41]] * Nx[30], xx[Nx[42]] |= xx[Nx[7]] << xx[Nx[17]], xx[Nx[17]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                    do {
                      Gx(xx[Nx[43]].push(xx[Nx[42]] & Nx[12]), xx[Nx[42]] >>= Nx[11], xx[Nx[17]] -= Nx[11])
                    } while (xx[Nx[17]] > Nx[26]);
                    xx[Nx[7]] = -Nx[2]
                  } return xx[Nx[7]] > -Nx[2] && xx[Nx[43]].push((xx[Nx[42]] | xx[Nx[7]] << xx[Nx[17]]) & Nx[12]), fx(xx[Nx[43]])
            }

            function rx(...xx) {
              return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = Ox(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
            }

            function Kx(...xx) {
              for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[5]] = [], xx[Nx[44]] = Nx[1], xx[Nx[45]] = xx[Nx[1]].length, xx[Nx[15]] = Nx[19], xx[Nx[42]] = Nx[19]); xx[Nx[44]] < xx[Nx[45]];) Gx(xx[Nx[15]] = xx[Nx[1]].charCodeAt(xx[Nx[44]]++), xx[Nx[15]] >= Nx[50] && xx[Nx[15]] <= 56319 && xx[Nx[44]] < xx[Nx[45]] ? (xx[Nx[42]] = xx[Nx[1]].charCodeAt(xx[Nx[44]]++), (64512 & xx[Nx[42]]) == Nx[51] ? xx[Nx[5]].push(((xx[Nx[15]] & Nx[46]) << Nx[49]) + (xx[Nx[42]] & Nx[46]) + Nx[47]) : (xx[Nx[5]].push(xx[Nx[15]]), xx[Nx[44]]--)) : xx[Nx[5]].push(xx[Nx[15]]));
              return xx[Nx[5]]
            }

            function hx(Hx) {
              var Ox, rx, Kx, hx = Hx.length;
              for (Gx(Ox = -Nx[2], rx = void 0, Kx = ""); ++Ox < hx;)(rx = Hx[Ox]) > 65535 && Gx(rx -= Nx[47], Kx += xx[Nx[48]](rx >>> Nx[49] & Nx[46] | Nx[50]), rx = Nx[51] | rx & Nx[46]), Kx += xx[Nx[48]](rx);
              return Kx
            }

            function cx(...xx) {
              if (xx[Nx[13]] = Nx[2], xx[Nx[1]] >= Nx[50] && xx[Nx[1]] <= 57343) {
                function Hx(...xx) {
                  for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[2]] = 'UfXA8_4F}E7G9wPb*R^zmNY2[Ho6kTs.Zx%~&+iyq$p5@=le;c|V3/!On{(t?I,v`r<Qauh0BKL1">j)#]:gCMJdWDS', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[-Nx[53]] = xx[Nx[52]].length, xx[Nx[15]] = [], xx[Nx[54]] = Nx[1], xx[Nx[17]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[-Nx[53]]; xx[Nx[11]]++)
                    if (xx[Nx[6]] = xx[Nx[2]].indexOf(xx[Nx[52]][xx[Nx[11]]]), xx[Nx[6]] !== -Nx[2])
                      if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
                      else {
                        Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[54]] |= xx[Nx[7]] << xx[Nx[17]], xx[Nx[17]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                        do {
                          Gx(xx[Nx[15]].push(xx[Nx[54]] & Nx[12]), xx[Nx[54]] >>= Nx[11], xx[Nx[17]] -= Nx[11])
                        } while (xx[Nx[17]] > Nx[26]);
                        xx[Nx[7]] = -Nx[2]
                      } return xx[Nx[7]] > -Nx[2] && xx[Nx[15]].push((xx[Nx[54]] | xx[Nx[7]] << xx[Nx[17]]) & Nx[12]), fx(xx[Nx[15]])
                }

                function Ox(...xx) {
                  return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = Hx(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
                }
                throw Error(Ox(102) + Ox(Nx[116]) + Ox(104) + xx[Nx[1]].toString(Nx[60]).toUpperCase() + (Ox(Nx[74]) + Ox(106) + Ox(107) + Ox(108)))
              }
            }

            function Sx(...Hx) {
              return Hx[Nx[13]] = Nx[0], xx[Nx[48]](Hx[Nx[1]] >> Hx[Nx[2]] & Nx[23] | Nx[55])
            }

            function Dx(...Hx) {
              return Hx[Nx[13]] = Nx[2], (4294967168 & Hx[Nx[1]]) == Nx[1] ? xx[Nx[48]](Hx[Nx[1]]) : (Hx[Nx[5]] = "", (4294965248 & Hx[Nx[1]]) == Nx[1] ? Hx[Nx[5]] = xx[Nx[48]](Hx[Nx[1]] >> Nx[24] & Nx[56] | Nx[65]) : (4294901760 & Hx[Nx[1]]) == Nx[1] ? Gx(cx(Hx[Nx[1]]), Hx[Nx[5]] = xx[Nx[48]](Hx[Nx[1]] >> Nx[27] & Nx[57] | Nx[69]), Hx[Nx[5]] += Sx(Hx[Nx[1]], Nx[24])) : (4292870144 & Hx[Nx[1]]) == Nx[1] && Gx(Hx[Nx[5]] = xx[Nx[48]](Hx[Nx[1]] >> Nx[58] & Nx[26] | Nx[70]), Hx[Nx[5]] += Sx(Hx[Nx[1]], Nx[27]), Hx[Nx[5]] += Sx(Hx[Nx[1]], Nx[24])), Hx[Nx[5]] += xx[Nx[48]](Hx[Nx[1]] & Nx[23] | Nx[55]), Hx[Nx[5]])
            }

            function ox(...xx) {
              for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[59]] = Kx(xx[Nx[1]]), xx[Nx[52]] = xx[Nx[59]].length, xx[Nx[60]] = -Nx[2], xx[Nx[61]] = Nx[19], xx[Nx[42]] = ""); ++xx[Nx[60]] < xx[Nx[52]];) Gx(xx[Nx[61]] = xx[Nx[59]][xx[Nx[60]]], xx[Nx[42]] += Dx(xx[Nx[61]]));
              return xx[Nx[42]]
            }

            function ix(...Hx) {
              function Ox(...xx) {
                for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[5]] = '{;5UaQ^*)dyrO$onF}p.s9_b[M0ABfe1kPq`@EYDCzl#W4%>:gvx(SuK&V62R+h<,cTGw~3L?]78i!/tIXHJZ|Nm="j', xx[-Nx[48]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[-Nx[48]].length, xx[Nx[43]] = [], xx[Nx[42]] = Nx[1], xx[-Nx[62]] = Nx[1], xx[Nx[26]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[Nx[4]]; xx[Nx[11]]++)
                  if (xx[Nx[6]] = xx[Nx[5]].indexOf(xx[-Nx[48]][xx[Nx[11]]]), xx[Nx[6]] !== -Nx[2])
                    if (xx[Nx[26]] < Nx[1]) xx[Nx[26]] = xx[Nx[6]];
                    else {
                      Gx(xx[Nx[26]] += xx[Nx[6]] * Nx[30], xx[Nx[42]] |= xx[Nx[26]] << xx[-Nx[62]], xx[-Nx[62]] += (xx[Nx[26]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                      do {
                        Gx(xx[Nx[43]].push(xx[Nx[42]] & Nx[12]), xx[Nx[42]] >>= Nx[11], xx[-Nx[62]] -= Nx[11])
                      } while (xx[-Nx[62]] > Nx[26]);
                      xx[Nx[26]] = -Nx[2]
                    } return xx[Nx[26]] > -Nx[2] && xx[Nx[43]].push((xx[Nx[42]] | xx[Nx[26]] << xx[-Nx[62]]) & Nx[12]), fx(xx[Nx[43]])
              }

              function rx(...xx) {
                return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = Ox(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
              }
              if (Hx[Nx[13]] = Nx[1], xx[Nx[52]] >= xx[Nx[4]]) {
                function Kx(...xx) {
                  for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[2]] = '9~yD*Z@g#iAQxB6PjfH:L,J&cUCzKXp+N?wu0"m[EF]r1S</GOv2=3b$>o7Yel)st;V%R5Tk!n{M^q.h(W48`|_aI}d', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[-Nx[34]] = xx[Nx[52]].length, xx[Nx[63]] = [], xx[Nx[42]] = Nx[1], xx[Nx[17]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[Nx[36]] = Nx[1]; xx[Nx[36]] < xx[-Nx[34]]; xx[Nx[36]]++)
                    if (xx[Nx[62]] = xx[Nx[2]].indexOf(xx[Nx[52]][xx[Nx[36]]]), xx[Nx[62]] !== -Nx[2])
                      if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[62]];
                      else {
                        Gx(xx[Nx[7]] += xx[Nx[62]] * Nx[30], xx[Nx[42]] |= xx[Nx[7]] << xx[Nx[17]], xx[Nx[17]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                        do {
                          Gx(xx[Nx[63]].push(xx[Nx[42]] & Nx[12]), xx[Nx[42]] >>= Nx[11], xx[Nx[17]] -= Nx[11])
                        } while (xx[Nx[17]] > Nx[26]);
                        xx[Nx[7]] = -Nx[2]
                      } return xx[Nx[7]] > -Nx[2] && xx[Nx[63]].push((xx[Nx[42]] | xx[Nx[7]] << xx[Nx[17]]) & Nx[12]), fx(xx[Nx[63]])
                }

                function hx(xx) {
                  return typeof Jx[xx] === Nx[18] ? Jx[xx] = Kx(tx[xx]) : Jx[xx]
                }
                throw Error(hx(109))
              }
              if (Gx(Hx[Nx[64]] = xx[Nx[15]][xx[Nx[52]]] & Nx[12], xx[Nx[52]]++), (Hx[Nx[64]] & Nx[65]) == Nx[55]) return Hx[Nx[64]] & Nx[23];
              throw Error(rx(110))
            }

            function Xx(...Ox) {
              function rx(...xx) {
                for (Gx(xx[Nx[13]] = Nx[2], xx[-Nx[66]] = 'mXZ=3&wHb4sSr7!~>;Ox*vC^fP`([0_iQ{z]%D+2YtB8#?Jey,19Eu)A:"5UILR|K@W6V$}.p/dNFa<lGMkcjoThqng', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[Nx[52]].length, xx[Nx[15]] = [], xx[Nx[68]] = Nx[1], xx[Nx[17]] = Nx[1], xx[Nx[67]] = -Nx[2]), xx[Nx[36]] = Nx[1]; xx[Nx[36]] < xx[Nx[4]]; xx[Nx[36]]++)
                  if (xx[Nx[41]] = xx[-Nx[66]].indexOf(xx[Nx[52]][xx[Nx[36]]]), xx[Nx[41]] !== -Nx[2])
                    if (xx[Nx[67]] < Nx[1]) xx[Nx[67]] = xx[Nx[41]];
                    else {
                      Gx(xx[Nx[67]] += xx[Nx[41]] * Nx[30], xx[Nx[68]] |= xx[Nx[67]] << xx[Nx[17]], xx[Nx[17]] += (xx[Nx[67]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                      do {
                        Gx(xx[Nx[15]].push(xx[Nx[68]] & Nx[12]), xx[Nx[68]] >>= Nx[11], xx[Nx[17]] -= Nx[11])
                      } while (xx[Nx[17]] > Nx[26]);
                      xx[Nx[67]] = -Nx[2]
                    } return xx[Nx[67]] > -Nx[2] && xx[Nx[15]].push((xx[Nx[68]] | xx[Nx[67]] << xx[Nx[17]]) & Nx[12]), fx(xx[Nx[15]])
              }

              function Kx(...xx) {
                return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = rx(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
              }
              if (Ox[Nx[13]] = Nx[1], Gx(Ox[Nx[14]] = Nx[19], Ox[Nx[2]] = Nx[19], Ox[Nx[8]] = Nx[19], Ox[Nx[17]] = Nx[19], Ox[Nx[43]] = Nx[19]), xx[Nx[52]] > xx[Nx[4]]) throw Error(Hx(111));
              if (xx[Nx[52]] == xx[Nx[4]]) return Nx[73];
              if (Gx(Ox[Nx[14]] = xx[Nx[15]][xx[Nx[52]]] & Nx[12], xx[Nx[52]]++), (Ox[Nx[14]] & Nx[55]) == Nx[1]) return Ox[Nx[14]];
              if ((Ox[Nx[14]] & Nx[69]) == Nx[65]) {
                if (Gx(Ox[Nx[2]] = ix(), Ox[Nx[43]] = (Ox[Nx[14]] & Nx[56]) << Nx[24] | Ox[Nx[2]]), Ox[Nx[43]] >= Nx[55]) return Ox[Nx[43]];
                throw Error(Hx(112))
              }
              if ((Ox[Nx[14]] & Nx[70]) == Nx[69]) {
                if (Gx(Ox[Nx[2]] = ix(), Ox[Nx[8]] = ix(), Ox[Nx[43]] = (Ox[Nx[14]] & Nx[57]) << Nx[27] | Ox[Nx[2]] << Nx[24] | Ox[Nx[8]]), Ox[Nx[43]] >= 2048) return cx(Ox[Nx[43]]), Ox[Nx[43]];
                {
                  function hx(...xx) {
                    for (Gx(xx[Nx[13]] = Nx[2], xx[-Nx[71]] = '?x~z7]($_*DcYA;lSdiO!mq&UK4PQ6nwo<BR8rHIM@GvXF=39t`e.#^2>JaLuN)s[Ehfy0TpVjkW/1{,bC5"g|%+:}Z', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[Nx[14]] = xx[Nx[52]].length, xx[Nx[15]] = [], xx[Nx[8]] = Nx[1], xx[-Nx[72]] = Nx[1], xx[Nx[26]] = -Nx[2]), xx[Nx[36]] = Nx[1]; xx[Nx[36]] < xx[Nx[14]]; xx[Nx[36]]++)
                      if (xx[Nx[41]] = xx[-Nx[71]].indexOf(xx[Nx[52]][xx[Nx[36]]]), xx[Nx[41]] !== -Nx[2])
                        if (xx[Nx[26]] < Nx[1]) xx[Nx[26]] = xx[Nx[41]];
                        else {
                          Gx(xx[Nx[26]] += xx[Nx[41]] * Nx[30], xx[Nx[8]] |= xx[Nx[26]] << xx[-Nx[72]], xx[-Nx[72]] += (xx[Nx[26]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                          do {
                            Gx(xx[Nx[15]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[-Nx[72]] -= Nx[11])
                          } while (xx[-Nx[72]] > Nx[26]);
                          xx[Nx[26]] = -Nx[2]
                        } return xx[Nx[26]] > -Nx[2] && xx[Nx[15]].push((xx[Nx[8]] | xx[Nx[26]] << xx[-Nx[72]]) & Nx[12]), fx(xx[Nx[15]])
                  }

                  function Sx(...xx) {
                    return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = hx(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
                  }
                  throw Error(Sx(113))
                }
              }
              if ((248 & Ox[Nx[14]]) == Nx[70] && (Gx(Ox[Nx[2]] = ix(), Ox[Nx[8]] = ix(), Ox[Nx[17]] = ix(), Ox[Nx[43]] = (Ox[Nx[14]] & Nx[26]) << Nx[58] | Ox[Nx[2]] << Nx[27] | Ox[Nx[8]] << Nx[24] | Ox[Nx[17]]), Ox[Nx[43]] >= Nx[47] && Ox[Nx[43]] <= 1114111)) return Ox[Nx[43]];
              throw Error(Kx(114))
            }

            function Ix(...Hx) {
              for (Gx(Hx[Nx[13]] = Nx[2], xx[Nx[15]] = Kx(Hx[Nx[1]]), xx[Nx[4]] = xx[Nx[15]].length, xx[Nx[52]] = Nx[1], Hx[Nx[5]] = [], Hx[Nx[52]] = Nx[19]);
                (Hx[Nx[52]] = Xx()) !== Nx[73];) Hx[Nx[5]].push(Hx[Nx[52]]);
              return hx(Hx[Nx[5]])
            }
            xx[Nx[13]] = Nx[2], xx[Nx[48]] = String.fromCharCode, Gx(xx[Nx[15]] = Nx[19], xx[Nx[4]] = Nx[19], xx[Nx[52]] = Nx[19]), Gx(xx[Nx[1]].version = rx(Nx[104]), xx[Nx[1]].encode = ox, xx[Nx[1]].decode = Ix)
          }(typeof exports === Ox(116) + Ox(117) ? this.utf8 = {} : exports)
        }();
        const Ox = Fx;
        return Kx()[Hx(118) + Hx(119)](Ox, xx[Nx[0]]), Kx()[Hx(Nx[16])](xx[Nx[1]], Ox, Kx()[Hx(121)](Ox, xx[Nx[2]]))
      };

    function Gx() {
      Gx = function() {}
    }
    cx = (...xx) => {
      function Hx(...xx) {
        return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(...xx) {
          for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[5]] = 'i+5"6(178/.,_>]w;vWCY)B%9Jt|&LdRVxMmGs:reH3pEIoc0y#<l`{fOXj~DS=h^U}b$@ZT*q!4FAPQ2u?gkKzanN[', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[Nx[52]].length, xx[Nx[43]] = [], xx[Nx[42]] = Nx[1], xx[Nx[24]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[Nx[4]]; xx[Nx[11]]++)
            if (xx[Nx[6]] = xx[Nx[5]].indexOf(xx[Nx[52]][xx[Nx[11]]]), xx[Nx[6]] !== -Nx[2])
              if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
              else {
                Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[42]] |= xx[Nx[7]] << xx[Nx[24]], xx[Nx[24]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                do {
                  Gx(xx[Nx[43]].push(xx[Nx[42]] & Nx[12]), xx[Nx[42]] >>= Nx[11], xx[Nx[24]] -= Nx[11])
                } while (xx[Nx[24]] > Nx[26]);
                xx[Nx[7]] = -Nx[2]
              } return xx[Nx[7]] > -Nx[2] && xx[Nx[43]].push((xx[Nx[42]] | xx[Nx[7]] << xx[Nx[24]]) & Nx[12]), fx(xx[Nx[43]])
        }(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
      }
      xx[Nx[13]] = Nx[11];
      const Ox = xx[Nx[1]][Hx(Nx[75])][Hx(123) + Hx(Nx[111]) + Hx(Nx[35])](xx[Nx[2]]);
      xx[Nx[74]] = xx[Nx[1]][Hx(Nx[75])][Hx(Nx[82]) + Hx(Nx[76]) + Hx(Nx[55]) + Hx(Nx[83])](Ox);
      const rx = xx[Nx[74]] === Nx[78] ? xx[Nx[1]][Hx(Nx[75])][Hx(Nx[84]) + Hx(Nx[85]) + Hx(Nx[86]) + Hx(Nx[10])](xx[Nx[2]], Hx(Nx[37]) + Hx(Nx[77]) + Hx(Nx[22]) + Nx[8]) : xx[Nx[74]][Hx(Nx[37]) + Hx(Nx[77]) + Hx(Nx[22]) + Nx[8]],
        cx = xx[Nx[74]] === Nx[78] ? xx[Nx[1]][Hx(Nx[75])][Hx(Nx[89]) + Hx(Nx[90]) + Hx(Nx[64])](xx[Nx[2]], Hx(Nx[79]) + Hx(Nx[80]) + Hx(Nx[81])) : xx[Nx[74]][Hx(Nx[79]) + Hx(Nx[80]) + Hx(Nx[81])];
      Gx(Kx()[Hx(143)](ax, Nx[1], Nx[1], xx[Nx[42]]), Kx().cj(ax, ax, Kx()[Hx(144)], xx[Nx[4]].heading), Kx()[Hx(Nx[9])](ux, xx[Nx[43]].sN), ux[Nx[2]] = Nx[1]);
      const Sx = xx[Nx[0]][Hx(146) + Hx(147)]();
      if (Gx(xx[Nx[74]] = xx[Nx[1]][Hx(Nx[75])][Hx(Nx[82]) + Hx(Nx[76]) + Hx(Nx[55]) + Hx(Nx[83])](Ox), xx[Nx[98]] = xx[Nx[74]] === Nx[78] ? xx[Nx[1]][Hx(Nx[75])][Hx(Nx[84]) + Hx(Nx[85]) + Hx(Nx[86]) + Hx(Nx[10])](xx[Nx[2]], Hx(Nx[87]) + Hx(Nx[88])) : xx[Nx[74]][Hx(Nx[87]) + Hx(Nx[88])]), !Sx && Kx()[Nx[95]](ux) && (xx[Nx[74]] === Nx[78] ? xx[Nx[1]][Hx(Nx[75])][Hx(Nx[89]) + Hx(Nx[90]) + Hx(Nx[64])](xx[Nx[2]], Hx(Nx[91]) + Hx(Nx[92]) + Hx(Nx[93]) + Hx(Nx[94])) : xx[Nx[74]][Hx(Nx[91]) + Hx(Nx[92]) + Hx(Nx[93]) + Hx(Nx[94])])) {
        function Ix(xx) {
          var Hx, Ox, rx, Kx, hx, cx, Jx;
          for (Gx(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = Nx[1], hx = Nx[1], cx = -Nx[2]), Jx = Nx[1]; Jx < Ox; Jx++) {
            var tx = '2*.5y%7/?#}3(xA4`|aUmq=1&_9nb,ov8"Rrcs:BSFZLif{geOIu[zpV)+tP^;DGQk]<lHXTN~$jJ@M!0ECh6>wYKWd'.indexOf(Hx[Jx]);
            if (tx !== -Nx[2])
              if (cx < Nx[1]) cx = tx;
              else {
                Gx(cx += tx * Nx[30], Kx |= cx << hx, hx += (cx & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                do {
                  Gx(rx.push(Kx & Nx[12]), Kx >>= Nx[11], hx -= Nx[11])
                } while (hx > Nx[26]);
                cx = -Nx[2]
              }
          }
          return cx > -Nx[2] && rx.push((Kx | cx << hx) & Nx[12]), fx(rx)
        }

        function jx(...xx) {
          return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = Ix(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
        }
        Gx(dx(Px, ax, ux), dx(zx, ux, ax), Kx()[jx(154)](Wx, ux, zx));
        const Ax = Kx()[jx(Nx[102])](ux),
          Fx = Kx()[jx(156)](ax, ux) / xx[Nx[42]] / Ax,
          bx = Math[jx(Nx[62])](Fx, Nx[1]) + Nx[2];
        if (xx[Nx[42]] * xx[Nx[42]] < Kx()[Nx[95]](zx)) {
          function Mx(...xx) {
            for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[96]] = 'V(Ov"tADBH[u4Z_%@>:0x1iQ`!fKhME5=S#<pwYjXLqn?c;CTd,}ylG|g^{]UF/2.)s~*6z&WePa+o3$7INR89Jmrbk', xx[Nx[0]] = "" + (xx[Nx[1]] || ""), xx[Nx[14]] = xx[Nx[0]].length, xx[Nx[97]] = [], xx[Nx[8]] = Nx[1], xx[Nx[24]] = Nx[1], xx[Nx[26]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[Nx[14]]; xx[Nx[11]]++)
              if (xx[Nx[41]] = xx[Nx[96]].indexOf(xx[Nx[0]][xx[Nx[11]]]), xx[Nx[41]] !== -Nx[2])
                if (xx[Nx[26]] < Nx[1]) xx[Nx[26]] = xx[Nx[41]];
                else {
                  Gx(xx[Nx[26]] += xx[Nx[41]] * Nx[30], xx[Nx[8]] |= xx[Nx[26]] << xx[Nx[24]], xx[Nx[24]] += (xx[Nx[26]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                  do {
                    Gx(xx[Nx[97]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[Nx[24]] -= Nx[11])
                  } while (xx[Nx[24]] > Nx[26]);
                  xx[Nx[26]] = -Nx[2]
                } return xx[Nx[26]] > -Nx[2] && xx[Nx[97]].push((xx[Nx[8]] | xx[Nx[26]] << xx[Nx[24]]) & Nx[12]), fx(xx[Nx[97]])
          }

          function Qx(...xx) {
            return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = Mx(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
          }
          Kx()[Qx(158)](ax, ax, zx, bx)
        }
        Gx(xx[Nx[98]] = (0, hx.u)(xx[Nx[98]], 1, Math[jx(Nx[62])](Nx[2], Math[jx(Nx[106])](Nx[1], -Fx, Nx[2] - Ax / xx[Nx[42]]))), Kx()[jx(160)](ax, ax, Wx))
      }
      const Dx = Yx;
      if (Gx(Kx()[Hx(161)](Dx, ax, ux), Dx[Nx[2]] = Nx[1], xx[Nx[14]] = Kx()[Hx(162)](Dx)), !Sx) {
        function mx(...xx) {
          function Hx(...xx) {
            return xx[Nx[13]] = Nx[2], xx[Nx[1]][Nx[2]] * Nx[100] + (xx[Nx[1]][Nx[1]] < Nx[1] ? Nx[99] | xx[Nx[1]][Nx[1]] : xx[Nx[1]][Nx[1]])
          }

          function Ox(xx) {
            switch (((xx & Nx[99]) !== Nx[1]) * Nx[2] + (xx < Nx[1]) * Nx[0]) {
              case Nx[1]:
                return [xx % Nx[99], Math.trunc(xx / Nx[100])];
              case Nx[2]:
                return [xx % Nx[99] - Nx[99], Math.trunc(xx / Nx[100]) + Nx[2]];
              case Nx[0]:
                return [((xx + Nx[99]) % Nx[99] + Nx[99]) % Nx[99], Math.round(xx / Nx[100])];
              case Nx[4]:
                return [xx % Nx[99], Math.trunc(xx / Nx[100])]
            }
          }
          xx[Nx[13]] = Nx[1], Gx(xx[Nx[72]] = Hx([Nx[0], Nx[43]]), xx[Nx[101]] = Hx([Nx[2], Nx[0]]), xx[Nx[0]] = xx[Nx[72]] + xx[Nx[101]], xx[-Nx[29]] = xx[Nx[0]] - xx[Nx[101]], xx[Nx[103]] = xx[-Nx[29]] * Nx[0], xx[-Nx[102]] = xx[Nx[103]] / Nx[0], console.log(Ox(xx[Nx[0]])), console.log(Ox(xx[-Nx[29]])), console.log(Ox(xx[Nx[103]])), console.log(Ox(xx[-Nx[102]])))
        }
        Hx(163) + Nx[7] in Tx && mx(), xx[Nx[14]] *= xx[Nx[98]]
      }
      const ox = xx[Nx[24]][Hx(164) + Hx(165) + Hx(166)],
        ix = ox ? Math[Hx(167)](ox, xx[Nx[14]]) : xx[Nx[14]];
      Kx()[Hx(Nx[3]) + Hx(169)](Dx, Dx);
      const Xx = xx[Nx[26]] !== Nx[78] && void 0 !== xx[Nx[26]] ? xx[Nx[26]] : xx[Nx[24]][Hx(170) + Hx(171) + Hx(Nx[63]) + Hx(173)];
      if (ix > Nx[1]) {
        function sx(...xx) {
          for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[2]] = 'YDxkJpCIiHecdfjRmlSsMErqNaongtQVALbXuyB+`Zh{);U3[.?KP2FG<WOT=:]z$,^|}#v1>4_0&(698*5@~w%/!7"', xx[-Nx[105]] = "" + (xx[Nx[1]] || ""), xx[-Nx[104]] = xx[-Nx[105]].length, xx[Nx[43]] = [], xx[Nx[106]] = Nx[1], xx[Nx[108]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[Nx[107]] = Nx[1]; xx[Nx[107]] < xx[-Nx[104]]; xx[Nx[107]]++)
            if (xx[Nx[6]] = xx[Nx[2]].indexOf(xx[-Nx[105]][xx[Nx[107]]]), xx[Nx[6]] !== -Nx[2])
              if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
              else {
                Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[106]] |= xx[Nx[7]] << xx[Nx[108]], xx[Nx[108]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                do {
                  Gx(xx[Nx[43]].push(xx[Nx[106]] & Nx[12]), xx[Nx[106]] >>= Nx[11], xx[Nx[108]] -= Nx[11])
                } while (xx[Nx[108]] > Nx[26]);
                xx[Nx[7]] = -Nx[2]
              } return xx[Nx[7]] > -Nx[2] && xx[Nx[43]].push((xx[Nx[106]] | xx[Nx[7]] << xx[Nx[108]]) & Nx[12]), fx(xx[Nx[43]])
        }

        function nx(...xx) {
          return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = sx(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
        }
        let lx = xx[Nx[0]][nx(Nx[71]) + nx(175)] * Xx;
        if (!Sx) {
          function px(...xx) {
            for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[10]] = '.ljDPUKYEidOSefJhtMsRaCoIZnBWAmVbQGNgrHLc[qk+:9TpzXF*u"`{)$1(!?<vw~x#y=^_;>]0|%/2347,}6@58&', xx[Nx[0]] = "" + (xx[Nx[1]] || ""), xx[Nx[14]] = xx[Nx[0]].length, xx[Nx[43]] = [], xx[Nx[8]] = Nx[1], xx[-Nx[87]] = Nx[1], xx[-Nx[109]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[Nx[14]]; xx[Nx[11]]++)
              if (xx[Nx[6]] = xx[Nx[10]].indexOf(xx[Nx[0]][xx[Nx[11]]]), xx[Nx[6]] !== -Nx[2])
                if (xx[-Nx[109]] < Nx[1]) xx[-Nx[109]] = xx[Nx[6]];
                else {
                  Gx(xx[-Nx[109]] += xx[Nx[6]] * Nx[30], xx[Nx[8]] |= xx[-Nx[109]] << xx[-Nx[87]], xx[-Nx[87]] += (xx[-Nx[109]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                  do {
                    Gx(xx[Nx[43]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[-Nx[87]] -= Nx[11])
                  } while (xx[-Nx[87]] > Nx[26]);
                  xx[-Nx[109]] = -Nx[2]
                } return xx[-Nx[109]] > -Nx[2] && xx[Nx[43]].push((xx[Nx[8]] | xx[-Nx[109]] << xx[-Nx[87]]) & Nx[12]), fx(xx[Nx[43]])
          }

          function Ex(...xx) {
            return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = px(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
          }
          lx *= xx[Nx[0]][Ex(176) + Ex(177)]
        }
        let ex = xx[Nx[0]][nx(178) + nx(Nx[114]) + "ss"] * ix;
        if (ix < .3) {
          function Rx(...xx) {
            for (Gx(xx[Nx[13]] = Nx[2], xx[-Nx[109]] = '@v~>3%}1Xjg?ON:hQS_s{cHAxZb6<.e#np]2JTm(rU;Y^BfEWk7RLC&z!9uVG|i[FKoM=/ldD"0I5*)`qw$+P8at4,y', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[-Nx[110]] = xx[Nx[52]].length, xx[-Nx[113]] = [], xx[Nx[8]] = Nx[1], xx[Nx[24]] = Nx[1], xx[-Nx[112]] = -Nx[2]), xx[Nx[36]] = Nx[1]; xx[Nx[36]] < xx[-Nx[110]]; xx[Nx[36]]++)
              if (xx[Nx[111]] = xx[-Nx[109]].indexOf(xx[Nx[52]][xx[Nx[36]]]), xx[Nx[111]] !== -Nx[2])
                if (xx[-Nx[112]] < Nx[1]) xx[-Nx[112]] = xx[Nx[111]];
                else {
                  Gx(xx[-Nx[112]] += xx[Nx[111]] * Nx[30], xx[Nx[8]] |= xx[-Nx[112]] << xx[Nx[24]], xx[Nx[24]] += (xx[-Nx[112]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                  do {
                    Gx(xx[-Nx[113]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[Nx[24]] -= Nx[11])
                  } while (xx[Nx[24]] > Nx[26]);
                  xx[-Nx[112]] = -Nx[2]
                } return xx[-Nx[112]] > -Nx[2] && xx[-Nx[113]].push((xx[Nx[8]] | xx[-Nx[112]] << xx[Nx[24]]) & Nx[12]), fx(xx[-Nx[113]])
          }

          function Ux(...xx) {
            return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = Rx(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
          }

          function qx() {
            module.exports = async (xx = () => {
              throw new Error(Ux(181))
            }) => {
              function Hx(...xx) {
                return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(...xx) {
                  for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[2]] = 'cuLjUVXnFKZA3S]4O5~/Q7^t2kp#9TxgibI(>qC@o;D`EBYW)*_v=61?e,d|<+%.[ym$sz0fh:R!wNM{PaHlG8"}Jr&', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[Nx[52]].length, xx[Nx[43]] = [], xx[Nx[42]] = Nx[1], xx[-Nx[114]] = Nx[1], xx[Nx[7]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[Nx[4]]; xx[Nx[11]]++)
                    if (xx[Nx[6]] = xx[Nx[2]].indexOf(xx[Nx[52]][xx[Nx[11]]]), xx[Nx[6]] !== -Nx[2])
                      if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
                      else {
                        Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[42]] |= xx[Nx[7]] << xx[-Nx[114]], xx[-Nx[114]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                        do {
                          Gx(xx[Nx[43]].push(xx[Nx[42]] & Nx[12]), xx[Nx[42]] >>= Nx[11], xx[-Nx[114]] -= Nx[11])
                        } while (xx[-Nx[114]] > Nx[26]);
                        xx[Nx[7]] = -Nx[2]
                      } return xx[Nx[7]] > -Nx[2] && xx[Nx[43]].push((xx[Nx[42]] | xx[Nx[7]] << xx[-Nx[114]]) & Nx[12]), fx(xx[Nx[43]])
                }(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
              }
              const Ox = new Set(process.argv.slice(Nx[0]));
              if (!Ox.has(Hx(Nx[66]))) {
                if (Ox.size !== Nx[2]) return Nx[73];
                if (!Ox.has("-v")) return Nx[73]
              }
              return await (async () => {
                function Hx(...xx) {
                  return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(...xx) {
                    for (Gx(xx[Nx[13]] = Nx[2], xx[-Nx[117]] = '#BCPVYRKUiEObHNLxaGwj^_0Arof@?$5M`X<(ZFgkth{*34:.e&S)vDJp[T1n]d>s7~%uy8Q,"q;l=cm+92W}|6!z/I', xx[-Nx[115]] = "" + (xx[Nx[1]] || ""), xx[-Nx[70]] = xx[-Nx[115]].length, xx[Nx[116]] = [], xx[Nx[8]] = Nx[1], xx[Nx[17]] = Nx[1], xx[Nx[118]] = -Nx[2]), xx[Nx[11]] = Nx[1]; xx[Nx[11]] < xx[-Nx[70]]; xx[Nx[11]]++)
                      if (xx[Nx[59]] = xx[-Nx[117]].indexOf(xx[-Nx[115]][xx[Nx[11]]]), xx[Nx[59]] !== -Nx[2])
                        if (xx[Nx[118]] < Nx[1]) xx[Nx[118]] = xx[Nx[59]];
                        else {
                          Gx(xx[Nx[118]] += xx[Nx[59]] * Nx[30], xx[Nx[8]] |= xx[Nx[118]] << xx[Nx[17]], xx[Nx[17]] += (xx[Nx[118]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
                          do {
                            Gx(xx[Nx[116]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[Nx[17]] -= Nx[11])
                          } while (xx[Nx[17]] > Nx[26]);
                          xx[Nx[118]] = -Nx[2]
                        } return xx[Nx[118]] > -Nx[2] && xx[Nx[116]].push((xx[Nx[8]] | xx[Nx[118]] << xx[Nx[17]]) & Nx[12]), fx(xx[Nx[116]])
                  }(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
                }
                return void 0 === await xx() ? Hx(Nx[96]) + "l)" : ""
              })(), !0
            }
          }
          Ux(180) + "G" in Tx && qx(), ex *= ix
        }
        lx > ex && (lx = ex), Gx(Kx()[nx(186)](Dx, Dx, lx), xx[Nx[43]][nx(187) + nx(188)](Dx))
      }
      xx[Nx[43]][Hx(189) + Nx[119]] = xx[Nx[0]][Hx(190) + Hx(Nx[77]) + Nx[119]] * (Sx ? rx : cx)
    }
  },
  40011: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      i: () => Jx
    });
    var rx = Ox(40015),
      Kx = Ox(2282);
    const hx = 2,
      cx = 1,
      Jx = {
        Rc: 1,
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

    function tx(xx, Hx, Ox, Jx, tx, Sx, Dx) {
      if (tx.speed) return (0, rx.d)(Hx, Ox, Jx, tx, Sx, Dx, xx), void(tx.ticksToReachMaxIdleFriction = hx);
      const ox = Jx.isOnGround(),
        ix = Hx.bloxd.getSyncedClientOptions(Hx.bloxd.getPlayerReader(Ox)),
        Xx = null === ix ? Hx.bloxd.getClientPredictedOption(Ox, "groundFrictionScale") : ix.groundFrictionScale,
        Ix = null === ix ? Hx.bloxd.getClientPredictedOption(Ox, "airFrictionScale") : ix.airFrictionScale,
        jx = ox ? Xx : Ix,
        Nx = Math.max(cx, jx),
        Ax = tx.ticksToReachMaxIdleFriction / hx,
        fx = (0, Kx.u)(Nx, jx, Ax);
      Sx.friction = xx.standingFriction * ((null === ix ? Hx.bloxd.getClientPredictedOption(Ox, "airMomentumConservation") : ix.airMomentumConservation) ? fx : jx), tx.ticksToReachMaxIdleFriction > 0 && tx.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);