export const id = 258;
export const ids = [258];
export const modules = {
  39931: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Tt
    });
    var dt = bt(182),
      qt = bt(39131);
    const Kt = 1.2,
      Wt = {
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
        AW: .5,
        Kdt: !1
      },
      Dt = {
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
        AW: .5,
        Kdt: !1
      },
      Qt = {
        physicsBodyDimensions: {
          width: dt.e.Do,
          height: dt.e.ao
        },
        hitBoxDimensions: {
          width: dt.e.Do + .4,
          height: dt.e.ao + .6
        },
        eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
        rideHeight: dt.e.ao - .3,
        AW: .5,
        Kdt: !1
      },
      Ct = {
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
        AW: .5,
        Kdt: !1
      },
      Jt = {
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
        AW: .5,
        Kdt: !1
      },
      Vt = {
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
        AW: .5,
        Kdt: !1
      },
      pt = {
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
        AW: .5,
        Kdt: !1
      },
      It = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: dt.e.Do,
            height: dt.e.ao
          },
          hitBoxDimensions: {
            width: dt.e.Do + .4,
            height: dt.e.ao + .6
          },
          eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
          rideHeight: dt.e.ao - .1,
          AW: qt.f.AW,
          Kdt: !0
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
        },
        Camel: {
          modelScale: Kt,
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
        },
        "Cave Golem": Wt,
        "Draugr Zombie": {
          ...Qt,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Qt,
        "Frost Golem": Wt,
        "Frost Zombie": {
          ...Qt,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Qt,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: dt.e.Do,
            height: dt.e.ao
          },
          hitBoxDimensions: {
            width: dt.e.Do + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          AW: .5,
          Kdt: !1
        },
        Wolf: Ct,
        Bear: Jt,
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
          AW: .5,
          Kdt: !1
        },
        Stag: Vt,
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
          AW: .5,
          Kdt: !1
        },
        Gorilla: pt,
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
          AW: .5,
          Kdt: !1
        },
        "Draugr Huntress": Qt,
        "Magma Golem": Wt,
        "Spirit Golem": Wt,
        "Spirit Wolf": Ct,
        "Spirit Bear": Jt,
        "Spirit Stag": Vt,
        "Spirit Gorilla": pt,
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: dt.e.Do,
            height: dt.e.ao
          },
          hitBoxDimensions: {
            width: dt.e.Do + .4,
            height: dt.e.ao + .6
          },
          eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
          rideHeight: dt.e.ao - .1,
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: dt.e.Do,
            height: dt.e.ao
          },
          hitBoxDimensions: {
            width: dt.e.Do + .4,
            height: dt.e.ao + .6
          },
          eyeHeight: dt.e.ao * dt.e.playerEyeToHeightRatio,
          rideHeight: dt.e.ao - .1,
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
        },
        Zombie: {
          ...Qt,
          defaultPose: "zombie"
        },
        Skeleton: Qt,
        Mummy: {
          ...Qt,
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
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
          AW: .5,
          Kdt: !1
        },
        "Iron Guardian": Dt,
        "Gold Guardian": Dt,
        "Diamond Guardian": Dt,
        "Moonstone Guardian": Dt,
        "Iron Goofy Golem": Dt,
        "Gold Goofy Golem": Dt,
        "Diamond Goofy Golem": Dt,
        "Moonstone Goofy Golem": Dt,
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
          AW: .5,
          Kdt: !1
        }
      };

    function Tt(tt) {
      return It[tt]
    }
  },
  38511: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = {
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
  39138: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt
    });
    var dt = bt(365),
      qt = bt.n(dt),
      Kt = bt(2031);
    let Wt;
    var Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt;
    const ot = [1, 80, 0, 8, 89, 182, 33, 5, 108, "d", 255, "length", 191, 204, 3, "e", 4, "undefined", void 0, 2, 19, "a", 63, 6, "fromCodePoint", 7, 12, "push", 134, 241, 139, 217, !1, 39, 96, "b", 156, 9, 91, 8191, 88, 13, 14, 45, 203, 98, 51, "h", 192, "f", 201, "c", 15, 103, 115, 116, 117, null, 111, 112, 113, 114, 118, 119, 120, 107, 109, 110, 127, 128, 129, 130, 131, 132, 133, 25, 73, 146, !0, 176, 57, "fp", 18, 181, "i", 162, 218, 100, 138, 20, 223, "g", 224, 64, 87, "Q", ".", 40, 232, 94, 196, 200, 158, 151, 28, 52, 256, 65537, 30, 140, 179, 175, 60, 148, "on"];

    function rt(tt) {
      return typeof Dt[tt] === ot[17] ? Dt[tt] = function(...tt) {
        for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = 'U}>eLxXw^tg5rPYA#3=S2D;.QI,"TCm&FEzKf%]cZdV6$q0JnM/@vya1ilR4:s)~p*(H<WGo{bhkB[Nj!+u`897?|_O', tt[ot[1]] = "" + (tt[ot[2]] || ""), tt[ot[4]] = tt[ot[1]].length, tt[ot[9]] = [], tt[ot[7]] = ot[2], tt[-ot[8]] = ot[2], tt[ot[6]] = -ot[0]), tt[ot[3]] = ot[2]; tt[ot[3]] < tt[ot[4]]; tt[ot[3]]++)
          if (tt[-ot[5]] = tt[ot[0]].indexOf(tt[ot[1]][tt[ot[3]]]), tt[-ot[5]] !== -ot[0])
            if (tt[ot[6]] < ot[2]) tt[ot[6]] = tt[-ot[5]];
            else {
              Mt(tt[ot[6]] += tt[-ot[5]] * ot[38], tt[ot[7]] |= tt[ot[6]] << tt[-ot[8]], tt[-ot[8]] += (tt[ot[6]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
              do {
                Mt(tt[ot[9]].push(tt[ot[7]] & ot[10]), tt[ot[7]] >>= ot[3], tt[-ot[8]] -= ot[3])
              } while (tt[-ot[8]] > ot[25]);
              tt[ot[6]] = -ot[0]
            } return tt[ot[6]] > -ot[0] && tt[ot[9]].push((tt[ot[7]] | tt[ot[6]] << tt[-ot[8]]) & ot[10]), it(tt[ot[9]])
      }(Qt[tt]) : Dt[tt]
    }

    function it(...tt) {
      return tt[ot[11]] = ot[0], typeof Jt !== ot[17] && Jt ? (new Jt).decode(new Vt(tt[ot[2]])) : typeof pt !== ot[17] && pt ? pt.from(tt[ot[2]]).toString("utf-8") : nt(tt[ot[2]])
    }

    function Rt() {}
    Mt(Dt = {}, Qt = ['Q0V"uW)m?RF4N+V])aa1:{G73lVQ.]:fE@ZX<{5~LpTv$o~%AMwX0[U', '_i+^fK*}KrbGpnSzSZW1%sK~"39[Lc^]$o.Xo)~}3=BF`]f=X:4y;', ".FYwB)?}", "x:{Xi~jwx", "uea1d!}S+:O,/%<&Lrq&2Zl}", ',0<CuW]!HSZjv:"Vk@.Lq<RmGpF{(%]=/*;w:z6J@pgmbfc%]:oBM@U', ")%@FY+FQV5XRGW>fX:SFS", "+IJMe7@}M:8Fl:6,_i&m2otS=:XPZ`LQ$@jtn8OZIYL.^c}._y%w", "_qdF.l5P*A+0+:Id{YEaA1Jdk^Jg&uG%", "a2*@%by9OY@b5,BSb)xg/ke~Sl5<x8Tmroobs8(hu:VD!`uT", "vX[w3]C~R)La<AAZl*Sh+fhQrYE", "JZR@g)U", "nowEda+@SS~(j>L3Mr[&xn4Jp:*=d#Um;@7L", "NiT1`q[wMarn/PCK63014@NR(AF2gsg,frta2)s.!yW!VIOK", '~n`,I]|vt)cj/R+"/aJTY/U', '=:swEZ5SFAtk~A{=V.1B)hhXZ*1I0ID"X=nt', "kY@^dkDJ|**(hIkca<Wv?]am#tni}", "C::yg+KS=r?:{ow=co0MZiG0#(b[}", "36Av_9W.sY9hOIldOz}XZJmrUr", '?@CTGfam04YjH"eI.<mv)RVQ(~,{U', "fCG1?/)rZ2VWaP!zcXPwYheS64_FWQL=6)RyCbg=)A;X{oX", '$.QMtjLQQR@K6>4d;.Im:[QvYDZjiL3z"}', "K%,k9/{=V3U.Y%*f>CG1V!{vX", "XM~am99}C(n&tfrc]CfgM84.HrPg$e>.Zh,FTv/R%a=%^c9T(U", '72yh6KMJ")B0a%<mDl>kf9wwJA|0?],d$ZmLq~wIm4nQv4x6*)D1!vU', "6h(FWn9WB^64+Qr,SXa&>nDy2phL8K4CK.,{V!9wg45.UArc", "[I]w_oqw8lVDYxZ=$)>", '&.jMwy=RJ~b!T`uT]:Wg@uYv:)3k0R3cHa"gvGhRPD', 'P%JB<h,^_*dWELx=2AI@X/$pJAs=:e2"H&&TvGDw8adv}', 'Z@!M_B/>zAt26,o]/q(yN+{0Ea~KLcCft<`Cl{~.Jij;CLsmJajX"]5wLP', "hXcMUjAwul%g|K)Vm6rgr`0Znt0ghW^", "~)DTMM/mMAq", ">Mqwq%CdTD", "0rVFDBFQLlnBt+?;Dluxq!E~JDfDD#,.#t^X(8U", "wa?vq~#Q*aeXnJdS", "W.&Ml[HlL", "1,VFwjVv@:<FQe", 'TtUt@R@Km~)YW:U=*)r&IZowb*{[:47#iavyE<,vj~`;bL["wLyw({BzYA', "Yl^@?4Yf:^T", "u*Hhqu>Qi2s=$J(=zeGLr/RRxaMMyn4d;29,qMpRg24LNIsC2t.by{<X(l,", "{<0B>+{vEA#k+L)QmZAvM<3Cl)R", '!@#"{:HK/tZT~]7Z%,BhX/U', "rM%&c~ISi3h[*:G%WT>", ">~O^4y1}DavW)WRVC.GTp8U", "P:^kAl<ht3)~E#MZBU", "2C.Ep:dwjit<54C.N&Uau)=!/aFB$LNc.tEah:+}*a:w(I,C.0ehhnqJw", "al:CZ<&WKtI", 'zzQX[B+@0^"3cYq]G@"g#Bv!ZRX*<AWSFzHx', "2~@^Ujw}", "@%|M%s~P~~`y8e?Zb<iXEM]mw2_HkemC50@FLj>m^2Duc,lz5h!aE49Pe", "LCG&:[`P$^wuTJf&.t5Fy@cJp=A*1Y0Z(Z7B2", 'lqy1C`nZc2lFBouTinNtQ]}K}(,R8oWS"A&v2', "2F4C{:9CHt", "xa>{[q(=Ll/4o]{=d*01!1U", '>M:&QZ8rSrV3">,f!&.L?]6w544', ")2)wAh:=h3GLR+eI>6jLxfuQ+lcg^AQKbV7wXhvZxP", "a<Za2oU", "T,YBQoey$^m{!{7dR<1t&9]ryP9y/%uZdo|M0s4WxSd4cG_.;}", "X,8xmo+}", "3ozC<yDK2l|[uGC3I.shk/$Rx", ">a~X/0U", "*<[,k1<hY={!RsrS!bxgV%/=d*#<QL)K", 'anxhLjUVN=P29:4CrZ[/y{dP3tcwiAyZ"}', '5MK[<:Ck*~|H]G?CR<CL$GaRLlGKv"%I9qx1wfv7PD1Y5>mC|n`ymb=>05', "T:3@=)6Kw", "zeR@Xnh=e", "OzFtqsb}w", '"anbIlGR1PUo6]4V/tf[j)G0w', 'I.E"bB_3StnDMn~.rL$[yy+jt1UtGMx%Th&M18EdY(i', "|cPgc%eyO36e7IG&D:>", 'vtctO`)=z~~KB"%&RYmLPh8vDS_C$ep=k)m&]<+d=SDB}fY', "]t&bmao}", "[IovZi0m6*ab.>E.44{MicU", 'G2W,fa6w8pp}ms:V6,;1o/&w"4WGT`c&', "|@daOqOh$)A%]P43V2#tKbUQb2s}x{x%EX`Cv%*W[5DWqL,f}F_X9Wmrw", "}MLwN/2RFr*Fp`1C5L.Lr)2Q{*P16G]]W3yhC!5S9P", "[<AmG:N=B*~vIf(=X=SCPfbkjAGK}", 'Z@&X*+WP`:O^}8)mZ))B|E`}nDfgCL/"m0*^uvU', "|*cMVicwBytnVs)Q)**F181}", "!*qw:@@.L", '%nyhW:&CAAQ37+W&/r}"6!JJ~yu=$od&vnwa+WJPpl$Wp"X', "nt;Bn83yr)D1!KL=N&}kOEUm!:_[asY2!)}", ".<DhHyU", "o%R@g7ty:i!5/Mf]D~}", "DZoT]sdS(St{I#@z5<~MX/?w$3bT+L", '%A%&]Z:QK:~bA"5,Y,</w/Fv<Pq', '>l]18q~Pw2@BjK=ZJXtN"', '"%aLscHkp=`5:4Fm12IXBn80q^TRJYJZC6>', ">MOCiGYv@tezsQ}6qlP1=N9}w", "56Cg+oJPB^a&R+G]PoKgxywIfSGGdssK!i.N!+u7&D,@j,;zie:hQJs}e", '~)_@9Efp|2I29!e&{i{t]uxS")MWTe', "_5HymvHd+~I2/%OC?3YB24oP[)#2}", 'c*OyK4/0Ml])Xs}QU:&M"`G7/:jI!AF%j5eCm', "rlqB*0Mw/:D1`Yt", 'anrCoy3KP(g"/sRd.<}X0~OrB50g+{E%qo]w', 'V@AB"aR>', "(@]&[+2>", ":.`C/i4}", "<intx?wA", "!K:=", '"6n=>*o', "!iI@", "6N(p!()X", "1n>eT4y", "CPqKW1lt", "fPUbE[lt", "PPBK", 'CP"2M%@t', "FPh1l1rt", '!J"2u/3t', "j&S2r", 'CP"2l1rt', "!JqKf$St", "@V~ij[Ct", "$!~jj/@t", "4NAj+2Ct", "wN[126rt", 'bJ2xL"nt', "cVUbg$rt", "j9[1T2vX", "}DDjQ", "IPqK", 'BP"xd', "V&cjI", "b.|Nq3kt", "AT8eQ", 'CP"2l1JIwd', "Vk3jb4adoS", "gluU668zwd", "cVNj_5Wt", "jeNiI[y", "cVNjQ/#Iwd", "jTl2s/Ad1a", "O]NiPxd6U", "O7^`O?oO", "T|@A", "Ll#I", "dghn", "!t#I", ")Bhkq3(*", ")XoT,", "Of4n", "rpvA", "hT<i", "EPS2/6Vt", "u.w*@Z(u", "XY*Kk}#t", "fl4166lt", "<e=i", "HV8e", 'w&NjH"nt', "Ax=i", "f&=j%1St", "&98_&$Wt", "+wrK$6rt", "|n4h:$y", "%{QAFb!X", "WwlT5qYP", "Qgle", "L;Zg%{7u", "+VvUJx|D", "91bZt;4", "8sMEp|=P", "?!lT)&@P", "L:y{c2Vv", "5;$CP:FP", "N;vT}B@P", "b(me}4$u", '"gmeC{H', "K5BgW+qu", "|mF$1", "5N[126rt", "f&=j<2Gt"]), Mt(Ct = function(...tt) {
      Mt(tt[ot[11]] = ot[2], tt[ot[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], tt[-ot[12]] = ot[18], tt[ot[13]] = []);
      try {
        Mt(tt[-ot[12]] = Object, tt[ot[13]][ot[27]]("".__proto__.constructor.name))
      } catch (Qt) {}
      tt: for (tt[ot[14]] = ot[2]; tt[ot[14]] < tt[ot[15]][ot[11]]; tt[ot[14]]++) try {
        for (tt[-ot[12]] = tt[ot[15]][tt[ot[14]]](), tt[ot[16]] = ot[2]; tt[ot[16]] < tt[ot[13]][ot[11]]; tt[ot[16]]++)
          if (typeof tt[-ot[12]][tt[ot[13]][tt[ot[16]]]] === ot[17]) continue tt;
        return tt[-ot[12]]
      } catch (Qt) {}
      return tt[-ot[12]] || this
    }() || {}, Jt = Ct.TextDecoder, Vt = Ct.Uint8Array, pt = Ct.fC, It = Ct.String || String, Tt = Ct.Array || Array, nt = function(...tt) {
      return Mt(tt[ot[11]] = ot[2], tt[-ot[28]] = new Tt(ot[69]), tt[ot[0]] = It[ot[24]] || It.fromCharCode, tt[ot[19]] = []),
        function(...jt) {
          for (Mt(jt[ot[11]] = ot[0], jt[ot[21]] = ot[18], jt[ot[20]] = ot[18], jt[ot[14]] = jt[ot[2]][ot[11]], tt[ot[19]][ot[11]] = ot[2]), jt[ot[9]] = ot[2]; jt[ot[9]] < jt[ot[14]];) Mt(jt[ot[20]] = jt[ot[2]][jt[ot[9]]++], jt[ot[20]] <= ot[68] ? jt[ot[21]] = jt[ot[20]] : jt[ot[20]] <= ot[90] ? jt[ot[21]] = (31 & jt[ot[20]]) << ot[23] | jt[ot[2]][jt[ot[9]]++] & ot[22] : jt[ot[20]] <= 239 ? jt[ot[21]] = (jt[ot[20]] & ot[52]) << ot[26] | (jt[ot[2]][jt[ot[9]]++] & ot[22]) << ot[23] | jt[ot[2]][jt[ot[9]]++] & ot[22] : It[ot[24]] ? jt[ot[21]] = (jt[ot[20]] & ot[25]) << ot[82] | (jt[ot[2]][jt[ot[9]]++] & ot[22]) << ot[26] | (jt[ot[2]][jt[ot[9]]++] & ot[22]) << ot[23] | jt[ot[2]][jt[ot[9]]++] & ot[22] : (jt[ot[21]] = ot[22], jt[ot[9]] += ot[14]), tt[ot[19]][ot[27]](tt[-ot[28]][jt[ot[21]]] || (tt[-ot[28]][jt[ot[21]]] = tt[ot[0]](jt[ot[21]]))));
          return tt[ot[19]].join("")
        }
    }()), rt(95) in Rt && function(...tt) {
      Mt(tt[ot[11]] = ot[2], tt[ot[33]] = function(...jt) {
        return Mt(jt[ot[11]] = ot[0], jt[ot[0]] = []), (jt[ot[2]] === ot[0] || jt[ot[2]] >= ot[16]) && tt[ot[0]](jt[ot[0]], [], jt[ot[2]], ot[2]), jt[ot[0]]
      }, tt[ot[0]] = function(...jt) {
        for (jt[ot[11]] = ot[16], jt[ot[16]] = jt[ot[14]]; jt[ot[16]] < jt[ot[19]]; jt[ot[16]]++) {
          if (jt[ot[0]].length !== jt[ot[16]]) return;
          for (jt[ot[7]] = ot[2]; jt[ot[7]] < jt[ot[19]]; jt[ot[7]]++) tt[-ot[31]](jt[ot[0]], [jt[ot[16]], jt[ot[7]]]) && (Mt(jt[ot[0]].push([jt[ot[16]], jt[ot[7]]]), tt[ot[0]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[16]] + ot[0])), jt[ot[0]].length === jt[ot[19]] && jt[ot[2]].push(tt[-ot[29]](jt[ot[0]])), jt[ot[0]].pop())
        }
      }, tt[-ot[29]] = function(...tt) {
        for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = [], tt[ot[30]] = tt[ot[2]].length), tt[ot[14]] = ot[2]; tt[ot[14]] < tt[ot[30]]; tt[ot[14]]++)
          for (tt[ot[0]][tt[ot[14]]] = "", tt[ot[15]] = ot[2]; tt[ot[15]] < tt[ot[30]]; tt[ot[15]]++) tt[ot[0]][tt[ot[14]]] += tt[ot[2]][tt[ot[14]]][ot[0]] === tt[ot[15]] ? ot[95] : ot[96];
        return tt[ot[0]]
      }, tt[-ot[31]] = function(...tt) {
        for (Mt(tt[ot[11]] = ot[19], tt[ot[21]] = tt[ot[2]].length), tt[ot[14]] = ot[2]; tt[ot[14]] < tt[ot[21]]; tt[ot[14]]++) {
          if (tt[ot[2]][tt[ot[14]]][ot[2]] === tt[ot[0]][ot[2]] || tt[ot[2]][tt[ot[14]]][ot[0]] === tt[ot[0]][ot[0]]) return ot[32];
          if (Math.abs((tt[ot[2]][tt[ot[14]]][ot[2]] - tt[ot[0]][ot[2]]) / (tt[ot[2]][tt[ot[14]]][ot[0]] - tt[ot[0]][ot[0]])) === ot[0]) return ot[32]
        }
        return ot[78]
      }, console.log(tt[ot[33]]))
    }();
    const zt = qt()[rt(ot[34])](),
      lt = qt()[rt(ot[34])](),
      Bt = qt()[rt(ot[34])](),
      Yt = qt()[rt(ot[34])](),
      Nt = qt()[rt(ot[34])](),
      vt = qt()[rt(ot[34])](),
      Ot = qt()[rt(ot[34])](),
      St = (...tt) => {
        function jt(...tt) {
          return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = function(...tt) {
            for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = 'o/Ah(^1B=6@7dO|yzQ#%CIXP8u0!g_>TtvwG;<sYSH3ibE5xfcDnmp+N,R4}V&j9"~]l?.L*{)K$[MUk2e`:qJaZrFW', tt[ot[35]] = "" + (tt[ot[2]] || ""), tt[ot[36]] = tt[ot[35]].length, tt[-ot[43]] = [], tt[ot[20]] = ot[2], tt[ot[23]] = ot[2], tt[ot[25]] = -ot[0]), tt[ot[3]] = ot[2]; tt[ot[3]] < tt[ot[36]]; tt[ot[3]]++)
              if (tt[ot[37]] = tt[ot[0]].indexOf(tt[ot[35]][tt[ot[3]]]), tt[ot[37]] !== -ot[0])
                if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[37]];
                else {
                  Mt(tt[ot[25]] += tt[ot[37]] * ot[38], tt[ot[20]] |= tt[ot[25]] << tt[ot[23]], tt[ot[23]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                  do {
                    Mt(tt[-ot[43]].push(tt[ot[20]] & ot[10]), tt[ot[20]] >>= ot[3], tt[ot[23]] -= ot[3])
                  } while (tt[ot[23]] > ot[25]);
                  tt[ot[25]] = -ot[0]
                } return tt[ot[25]] > -ot[0] && tt[-ot[43]].push((tt[ot[20]] | tt[ot[25]] << tt[ot[23]]) & ot[10]), it(tt[-ot[43]])
          }(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
        }
        tt[ot[11]] = ot[14], rt(97) in Rt && function(...tt) {
          Mt(tt[ot[11]] = ot[2], tt[ot[46]] = function(...tt) {
            for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = tt[ot[2]].length, tt[ot[45]] = [], tt[-ot[44]] = ot[2], tt[ot[9]] = ot[2], tt[ot[2]].sort(((tt, jt) => tt - jt))), tt[ot[7]] = ot[2]; tt[ot[7]] < tt[ot[0]]; tt[ot[7]]++)
              if (!(tt[ot[7]] > ot[2] && tt[ot[2]][tt[ot[7]]] === tt[ot[2]][tt[ot[7]] - ot[0]]))
                for (Mt(tt[-ot[44]] = tt[ot[7]] + ot[0], tt[ot[9]] = tt[ot[0]] - ot[0]); tt[-ot[44]] < tt[ot[9]];)
                  if (tt[ot[2]][tt[ot[7]]] + tt[ot[2]][tt[-ot[44]]] + tt[ot[2]][tt[ot[9]]] < ot[2]) tt[-ot[44]]++;
                  else if (tt[ot[2]][tt[ot[7]]] + tt[ot[2]][tt[-ot[44]]] + tt[ot[2]][tt[ot[9]]] > ot[2]) tt[ot[9]]--;
            else {
              for (tt[ot[45]].push([tt[ot[2]][tt[ot[7]]], tt[ot[2]][tt[-ot[44]]], tt[ot[2]][tt[ot[9]]]]); tt[-ot[44]] < tt[ot[9]] && tt[ot[2]][tt[-ot[44]]] === tt[ot[2]][tt[-ot[44]] + ot[0]];) tt[-ot[44]]++;
              for (; tt[-ot[44]] < tt[ot[9]] && tt[ot[2]][tt[ot[9]]] === tt[ot[2]][tt[ot[9]] - ot[0]];) tt[ot[9]]--;
              Mt(tt[-ot[44]]++, tt[ot[9]]--)
            }
            return tt[ot[45]]
          }, console.log(tt[ot[46]]))
        }();
        const bt = vt;
        return qt()[jt(ot[45]) + jt(99)](bt, tt[ot[19]]), qt()[jt(ot[87])](tt[ot[2]], bt, qt()[jt(101)](bt, tt[ot[0]]))
      };

    function Mt() {
      Mt = function() {}
    }
    Wt = (...tt) => {
      function jt(...tt) {
        return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = function(...tt) {
          for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = 'yXtDYBUpieKZlOFPWaCdSqsEGQVArMIhjgncfw@mJ:o&L!kH#)3N7*.bR9^<T(+]8{;~"54[>_xv12/?$6}=0%z,`u|', tt[ot[35]] = "" + (tt[ot[2]] || ""), tt[ot[14]] = tt[ot[35]].length, tt[ot[9]] = [], tt[ot[15]] = ot[2], tt[ot[23]] = ot[2], tt[ot[25]] = -ot[0]), tt[ot[47]] = ot[2]; tt[ot[47]] < tt[ot[14]]; tt[ot[47]]++)
            if (tt[ot[48]] = tt[ot[0]].indexOf(tt[ot[35]][tt[ot[47]]]), tt[ot[48]] !== -ot[0])
              if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[48]];
              else {
                Mt(tt[ot[25]] += tt[ot[48]] * ot[38], tt[ot[15]] |= tt[ot[25]] << tt[ot[23]], tt[ot[23]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                do {
                  Mt(tt[ot[9]].push(tt[ot[15]] & ot[10]), tt[ot[15]] >>= ot[3], tt[ot[23]] -= ot[3])
                } while (tt[ot[23]] > ot[25]);
                tt[ot[25]] = -ot[0]
              } return tt[ot[25]] > -ot[0] && tt[ot[9]].push((tt[ot[15]] | tt[ot[25]] << tt[ot[23]]) & ot[10]), it(tt[ot[9]])
        }(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
      }
      tt[ot[11]] = ot[3], jt(102) in Rt && function(...tt) {
        Mt(tt[ot[11]] = ot[2], tt[ot[21]] = function(...tt) {
          for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = ot[2], tt[-ot[50]] = {}, tt[ot[51]] = ot[2], tt[ot[16]] = ot[2], tt[ot[7]] = ot[2], tt[ot[49]] = tt[ot[2]].length), tt[ot[25]] = ot[2]; tt[ot[25]] < tt[ot[49]]; tt[ot[25]]++) {
            for (Mt(tt[-ot[50]] = {}, tt[ot[51]] = ot[2], tt[ot[16]] = ot[0]), tt[ot[52]] = tt[ot[25]] + ot[0]; tt[ot[52]] < tt[ot[49]]; tt[ot[52]]++) tt[ot[2]][tt[ot[25]]].x !== tt[ot[2]][tt[ot[52]]].x || tt[ot[2]][tt[ot[25]]].y !== tt[ot[2]][tt[ot[52]]].y ? (tt[ot[2]][tt[ot[25]]].y === tt[ot[2]][tt[ot[52]]].y ? tt[ot[7]] = Number.MAX_SAFE_INTEGER : tt[ot[7]] = (tt[ot[2]][tt[ot[25]]].x - tt[ot[2]][tt[ot[52]]].x) / (tt[ot[2]][tt[ot[25]]].y - tt[ot[2]][tt[ot[52]]].y), tt[-ot[50]][tt[ot[7]]] || (tt[-ot[50]][tt[ot[7]]] = ot[2]), Mt(tt[-ot[50]][tt[ot[7]]]++, tt[ot[51]] = Math.max(tt[ot[51]], tt[-ot[50]][tt[ot[7]]]))) : tt[ot[16]]++;
            Mt(tt[ot[51]] += tt[ot[16]], tt[ot[0]] = Math.max(tt[ot[0]], tt[ot[51]]))
          }
          return tt[ot[0]]
        }, console.log(tt[ot[21]]))
      }();
      const bt = tt[ot[2]][jt(ot[53])][jt(104) + jt(105) + jt(106)](tt[ot[0]]);
      tt[ot[21]] = tt[ot[2]][jt(ot[53])][jt(ot[65]) + jt(ot[8]) + jt(ot[66]) + jt(ot[67])](bt);
      const dt = tt[ot[21]] === ot[57] ? tt[ot[2]][jt(ot[53])][jt(ot[58]) + jt(ot[59]) + jt(ot[60]) + jt(ot[61])](tt[ot[0]], jt(ot[54]) + jt(ot[55]) + jt(ot[56]) + ot[15]) : tt[ot[21]][jt(ot[54]) + jt(ot[55]) + jt(ot[56]) + ot[15]],
        Wt = tt[ot[21]] === ot[57] ? tt[ot[2]][jt(ot[53])][jt(ot[58]) + jt(ot[59]) + jt(ot[60]) + jt(ot[61])](tt[ot[0]], jt(ot[62]) + jt(ot[63]) + jt(ot[64])) : tt[ot[21]][jt(ot[62]) + jt(ot[63]) + jt(ot[64])];
      Mt(qt()[jt(121)](zt, ot[2], ot[2], tt[ot[7]]), qt().wT(zt, zt, qt()[jt(122)], tt[ot[14]].heading), qt()[jt(123)](Ot, tt[ot[16]].Vn), Ot[ot[0]] = ot[2]);
      const Ct = tt[ot[19]][jt(124) + jt(125)]();
      if (Mt(tt[ot[21]] = tt[ot[2]][jt(ot[53])][jt(ot[65]) + jt(ot[8]) + jt(ot[66]) + jt(ot[67])](bt), tt[ot[37]] = tt[ot[21]] === ot[57] ? tt[ot[2]][jt(ot[53])][jt(126) + jt(ot[68]) + jt(ot[69])](tt[ot[0]], jt(ot[70]) + jt(ot[71])) : tt[ot[21]][jt(ot[70]) + jt(ot[71])]), !Ct && qt()[ot[81]](Ot) && (tt[ot[21]] === ot[57] ? tt[ot[2]][jt(ot[53])][jt(ot[58]) + jt(ot[59]) + jt(ot[60]) + jt(ot[61])](tt[ot[0]], jt(ot[72]) + jt(ot[73]) + jt(ot[74])) : tt[ot[21]][jt(ot[72]) + jt(ot[73]) + jt(ot[74])])) {
        function Tt(...tt) {
          for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = 'JOXUfoBbAInGpFRlmiMVshCLDNtdPrHTKqZe=z,0WYjg*ca!"SEk`4<^y35@|_).#[7/]x%:;}wv(>u?81$2+{~Q6&9', tt[ot[19]] = "" + (tt[ot[2]] || ""), tt[ot[14]] = tt[ot[19]].length, tt[ot[76]] = [], tt[ot[15]] = ot[2], tt[ot[75]] = ot[2], tt[ot[25]] = -ot[0]), tt[ot[3]] = ot[2]; tt[ot[3]] < tt[ot[14]]; tt[ot[3]]++)
            if (tt[ot[37]] = tt[ot[0]].indexOf(tt[ot[19]][tt[ot[3]]]), tt[ot[37]] !== -ot[0])
              if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[37]];
              else {
                Mt(tt[ot[25]] += tt[ot[37]] * ot[38], tt[ot[15]] |= tt[ot[25]] << tt[ot[75]], tt[ot[75]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                do {
                  Mt(tt[ot[76]].push(tt[ot[15]] & ot[10]), tt[ot[15]] >>= ot[3], tt[ot[75]] -= ot[3])
                } while (tt[ot[75]] > ot[25]);
                tt[ot[25]] = -ot[0]
              } return tt[ot[25]] > -ot[0] && tt[ot[76]].push((tt[ot[15]] | tt[ot[25]] << tt[ot[75]]) & ot[10]), it(tt[ot[76]])
        }

        function nt(...tt) {
          return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = Tt(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
        }

        function rt(...tt) {
          Mt(tt[ot[11]] = ot[2], tt[-ot[80]] = function(...jt) {
            return jt[ot[11]] = ot[19], tt[-ot[77]]({}, jt[ot[2]], jt[ot[0]])
          }, tt[-ot[77]] = function(...jt) {
            if (Mt(jt[ot[11]] = ot[14], jt[ot[21]] = {}), jt[ot[2]][jt[ot[0]] + jt[ot[19]]] !== ot[18]) return jt[ot[2]][jt[ot[0]] + jt[ot[19]]];
            if (jt[ot[0]] === jt[ot[19]]) return ot[78];
            for (jt[ot[79]] = ot[2]; jt[ot[79]] < jt[ot[0]].length; jt[ot[79]]++) jt[ot[21]][jt[ot[0]][jt[ot[79]]]] === ot[18] && (jt[ot[21]][jt[ot[0]][jt[ot[79]]]] = ot[2]), jt[ot[21]][jt[ot[19]][jt[ot[79]]]] === ot[18] && (jt[ot[21]][jt[ot[19]][jt[ot[79]]]] = ot[2]), Mt(jt[ot[21]][jt[ot[0]][jt[ot[79]]]]++, jt[ot[21]][jt[ot[19]][jt[ot[79]]]]--);
            for (jt[ot[51]] in jt[ot[21]])
              if (jt[ot[21]][jt[ot[51]]] !== ot[2]) return jt[ot[2]][jt[ot[0]] + jt[ot[19]]] = ot[32], ot[32];
            for (jt[ot[9]] = ot[0]; jt[ot[9]] < jt[ot[0]].length; jt[ot[9]]++)
              if (tt[-ot[77]](jt[ot[2]], jt[ot[0]].substr(ot[2], jt[ot[9]]), jt[ot[19]].substr(ot[2], jt[ot[9]])) && tt[-ot[77]](jt[ot[2]], jt[ot[0]].substr(jt[ot[9]]), jt[ot[19]].substr(jt[ot[9]])) || tt[-ot[77]](jt[ot[2]], jt[ot[0]].substr(ot[2], jt[ot[9]]), jt[ot[19]].substr(jt[ot[19]].length - jt[ot[9]])) && tt[-ot[77]](jt[ot[2]], jt[ot[0]].substr(jt[ot[9]]), jt[ot[19]].substr(ot[2], jt[ot[19]].length - jt[ot[9]]))) return jt[ot[2]][jt[ot[0]] + jt[ot[19]]] = ot[78], ot[78];
            return jt[ot[2]][jt[ot[0]] + jt[ot[19]]] = ot[32], ot[32]
          }, console.log(tt[-ot[80]]))
        }
        nt(ot[28]) in Rt && rt(), Mt(St(lt, zt, Ot), St(Bt, Ot, zt), qt()[nt(135)](Yt, Ot, Bt));
        const vt = qt()[nt(136)](Ot),
          Ht = qt()[nt(137)](zt, Ot) / tt[ot[7]] / vt,
          ct = Math[nt(ot[88])](Ht, ot[2]) + ot[0];
        if (tt[ot[7]] * tt[ot[7]] < qt()[ot[81]](Bt)) {
          function st(...tt) {
            for (Mt(tt[ot[11]] = ot[0], tt[-ot[83]] = 'C*JUdokqneTPMLIXmVlRsKj)u$>F,:+@&5Sv]H7YyhbQ<2/;~"30|(}49[8{6D1_ag.#BA=E`NW?wGpOxzZfrit!%c^', tt[ot[26]] = "" + (tt[ot[2]] || ""), tt[ot[82]] = tt[ot[26]].length, tt[ot[23]] = [], tt[ot[85]] = ot[2], tt[ot[49]] = ot[2], tt[ot[25]] = -ot[0]), tt[ot[60]] = ot[2]; tt[ot[60]] < tt[ot[82]]; tt[ot[60]]++)
              if (tt[ot[84]] = tt[-ot[83]].indexOf(tt[ot[26]][tt[ot[60]]]), tt[ot[84]] !== -ot[0])
                if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[84]];
                else {
                  Mt(tt[ot[25]] += tt[ot[84]] * ot[38], tt[ot[85]] |= tt[ot[25]] << tt[ot[49]], tt[ot[49]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                  do {
                    Mt(tt[ot[23]].push(tt[ot[85]] & ot[10]), tt[ot[85]] >>= ot[3], tt[ot[49]] -= ot[3])
                  } while (tt[ot[49]] > ot[25]);
                  tt[ot[25]] = -ot[0]
                } return tt[ot[25]] > -ot[0] && tt[ot[23]].push((tt[ot[85]] | tt[ot[25]] << tt[ot[49]]) & ot[10]), it(tt[ot[23]])
          }

          function mt(...tt) {
            return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = st(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
          }

          function et(...tt) {
            tt[ot[11]] = ot[2];
            const jt = require("big-integer");
            Mt(tt[ot[21]] = class {
              static randomPrime(...tt) {
                tt[ot[11]] = ot[0];
                const bt = jt.one.shiftLeft(tt[ot[2]] - ot[0]),
                  dt = jt.one.shiftLeft(tt[ot[2]]).prev();
                for (; ot[78];) {
                  let tt = jt.randBetween(bt, dt);
                  if (tt.isProbablePrime(ot[106])) return tt
                }
              }
              static generate(...tt) {
                tt[ot[11]] = ot[0];
                const bt = jt(ot[107]);
                let dt, qt;
                tt[-ot[86]] = ot[18];
                do {
                  Mt(dt = this.randomPrime(tt[ot[2]] / ot[19]), qt = this.randomPrime(tt[ot[2]] / ot[19]), tt[-ot[86]] = jt.lcm(dt.prev(), qt.prev()))
                } while (jt.gcd(bt, tt[-ot[86]]).notEquals(ot[0]) || dt.minus(qt).abs().shiftRight(tt[ot[2]] / ot[19] - ot[87]).isZero());
                return {
                  e: bt,
                  n: dt.multiply(qt),
                  d: bt.modInv(tt[-ot[86]])
                }
              }
              static encrypt(...tt) {
                return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[19]], tt[ot[0]])
              }
              static decrypt(...tt) {
                return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[0]], tt[ot[19]])
              }
              static encode(...tt) {
                tt[ot[11]] = ot[0];
                const bt = tt[ot[2]].split("").map((tt => tt.charCodeAt())).join("");
                return jt(bt)
              }
              static decode(...tt) {
                tt[ot[11]] = ot[0];
                const jt = tt[ot[2]].toString();
                tt[ot[0]] = "";
                for (let bt = ot[2]; bt < jt.length; bt += ot[19]) {
                  let dt = Number(jt.substr(bt, ot[19]));
                  dt <= ot[108] ? (tt[ot[0]] += String.fromCharCode(Number(jt.substr(bt, ot[14]))), bt++) : tt[ot[0]] += String.fromCharCode(dt)
                }
                return tt[ot[0]]
              }
            }, module.exports = tt[ot[21]])
          }
          mt(ot[30]) in Rt && et(), qt()[mt(ot[109])](zt, zt, Bt, ct)
        }
        Mt(tt[ot[37]] = (ot[2], Kt.t)(tt[ot[37]], 1, Math[nt(ot[88])](ot[0], Math[nt(141)](ot[2], -Ht, ot[0] - vt / tt[ot[7]]))), qt()[nt(142)](zt, zt, Yt))
      }
      const Jt = Nt;
      if (Mt(qt()[jt(143)](Jt, zt, Ot), Jt[ot[0]] = ot[2], tt[-ot[98]] = qt()[jt(144)](Jt)), !Ct) {
        function Ut(...tt) {
          for (Mt(tt[ot[11]] = ot[0], tt[ot[23]] = 'epuCahvBkKEG.3w`:Rn=JcMdU{bD<>Fq7;_gX|^&+I"P98xf(Hr)*NiATtl5@o[2Y/y,z?Z#QmL$~]0!S4jVs16OW}%', tt[-ot[89]] = "" + (tt[ot[2]] || ""), tt[ot[51]] = tt[-ot[89]].length, tt[-ot[90]] = [], tt[ot[7]] = ot[2], tt[-ot[92]] = ot[2], tt[ot[91]] = -ot[0]), tt[ot[3]] = ot[2]; tt[ot[3]] < tt[ot[51]]; tt[ot[3]]++)
            if (tt[ot[84]] = tt[ot[23]].indexOf(tt[-ot[89]][tt[ot[3]]]), tt[ot[84]] !== -ot[0])
              if (tt[ot[91]] < ot[2]) tt[ot[91]] = tt[ot[84]];
              else {
                Mt(tt[ot[91]] += tt[ot[84]] * ot[38], tt[ot[7]] |= tt[ot[91]] << tt[-ot[92]], tt[-ot[92]] += (tt[ot[91]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                do {
                  Mt(tt[-ot[90]].push(tt[ot[7]] & ot[10]), tt[ot[7]] >>= ot[3], tt[-ot[92]] -= ot[3])
                } while (tt[-ot[92]] > ot[25]);
                tt[ot[91]] = -ot[0]
              } return tt[ot[91]] > -ot[0] && tt[-ot[90]].push((tt[ot[7]] | tt[ot[91]] << tt[-ot[92]]) & ot[10]), it(tt[-ot[90]])
        }

        function Gt(...tt) {
          return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = Ut(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
        }

        function xt(...tt) {
          Mt(tt[ot[11]] = ot[2], tt[-ot[97]] = function(...jt) {
            return Mt(jt[ot[11]] = ot[0], jt[ot[21]] = []), (jt[ot[2]] === ot[0] || jt[ot[2]] >= ot[16]) && tt[ot[0]](jt[ot[21]], [], jt[ot[2]], ot[2]), jt[ot[21]]
          }, tt[ot[0]] = function(...jt) {
            for (jt[ot[11]] = ot[16], jt[ot[16]] = jt[ot[14]]; jt[ot[16]] < jt[ot[19]]; jt[ot[16]]++) {
              if (jt[ot[0]].length !== jt[ot[16]]) return;
              for (jt[ot[35]] = ot[2]; jt[ot[35]] < jt[ot[19]]; jt[ot[35]]++) tt[ot[19]](jt[ot[0]], [jt[ot[16]], jt[ot[35]]]) && (Mt(jt[ot[0]].push([jt[ot[16]], jt[ot[35]]]), tt[ot[0]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[16]] + ot[0])), jt[ot[0]].length === jt[ot[19]] && jt[ot[2]].push(tt[ot[14]](jt[ot[0]])), jt[ot[0]].pop())
            }
          }, tt[ot[14]] = function(...tt) {
            for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = [], tt[-ot[93]] = tt[ot[2]].length), tt[ot[14]] = ot[2]; tt[ot[14]] < tt[-ot[93]]; tt[ot[14]]++)
              for (tt[ot[0]][tt[ot[14]]] = "", tt[-ot[94]] = ot[2]; tt[-ot[94]] < tt[-ot[93]]; tt[-ot[94]]++) tt[ot[0]][tt[ot[14]]] += tt[ot[2]][tt[ot[14]]][ot[0]] === tt[-ot[94]] ? ot[95] : ot[96];
            return tt[ot[0]]
          }, tt[ot[19]] = function(...tt) {
            for (Mt(tt[ot[11]] = ot[19], tt[ot[19]] = tt[ot[2]].length), tt[ot[56]] = ot[2]; tt[ot[56]] < tt[ot[19]]; tt[ot[56]]++) {
              if (tt[ot[2]][tt[ot[56]]][ot[2]] === tt[ot[0]][ot[2]] || tt[ot[2]][tt[ot[56]]][ot[0]] === tt[ot[0]][ot[0]]) return ot[32];
              if (Math.abs((tt[ot[2]][tt[ot[56]]][ot[2]] - tt[ot[0]][ot[2]]) / (tt[ot[2]][tt[ot[56]]][ot[0]] - tt[ot[0]][ot[0]])) === ot[0]) return ot[32]
            }
            return ot[78]
          }, console.log(tt[-ot[97]]))
        }
        Gt(145) in Rt && xt(), tt[-ot[98]] *= tt[ot[37]]
      }
      const Vt = tt[ot[23]][jt(ot[77]) + jt(147) + jt(ot[113])],
        pt = Vt ? Math[jt(149)](Vt, tt[-ot[98]]) : tt[-ot[98]];
      qt()[jt(150) + jt(ot[103])](Jt, Jt);
      const It = tt[ot[25]] !== ot[57] && tt[ot[25]] !== void ot[2] ? tt[ot[25]] : tt[ot[23]][jt(152) + jt(153) + jt(154) + jt(155)];
      if (pt > ot[2]) {
        function ht(...tt) {
          for (Mt(tt[ot[11]] = ot[0], tt[ot[99]] = 'HuPOSRrKegEGoMVsDin^@zF/L1!aj8C$TIpvWf=tYJ}w_(5kZqxmy?hdUN)`bX0Q"63:;.9{<4[2,&|7B]*l%+c#>A~', tt[ot[19]] = "" + (tt[ot[2]] || ""), tt[ot[14]] = tt[ot[19]].length, tt[ot[100]] = [], tt[ot[7]] = ot[2], tt[ot[23]] = ot[2], tt[ot[25]] = -ot[0]), tt[ot[3]] = ot[2]; tt[ot[3]] < tt[ot[14]]; tt[ot[3]]++)
            if (tt[ot[84]] = tt[ot[99]].indexOf(tt[ot[19]][tt[ot[3]]]), tt[ot[84]] !== -ot[0])
              if (tt[ot[25]] < ot[2]) tt[ot[25]] = tt[ot[84]];
              else {
                Mt(tt[ot[25]] += tt[ot[84]] * ot[38], tt[ot[7]] |= tt[ot[25]] << tt[ot[23]], tt[ot[23]] += (tt[ot[25]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                do {
                  Mt(tt[ot[100]].push(tt[ot[7]] & ot[10]), tt[ot[7]] >>= ot[3], tt[ot[23]] -= ot[3])
                } while (tt[ot[23]] > ot[25]);
                tt[ot[25]] = -ot[0]
              } return tt[ot[25]] > -ot[0] && tt[ot[100]].push((tt[ot[7]] | tt[ot[25]] << tt[ot[23]]) & ot[10]), it(tt[ot[100]])
        }

        function Zt(...tt) {
          return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = ht(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
        }

        function Pt(...tt) {
          Mt(tt[ot[11]] = ot[2], tt[ot[35]] = function(...tt) {
            for (Mt(tt[ot[11]] = ot[0], tt[ot[21]] = ot[2], tt[ot[19]] = {}, tt[-ot[102]] = ot[2], tt[-ot[70]] = ot[2], tt[ot[7]] = ot[2], tt[ot[23]] = tt[ot[2]].length), tt[ot[101]] = ot[2]; tt[ot[101]] < tt[ot[23]]; tt[ot[101]]++) {
              for (Mt(tt[ot[19]] = {}, tt[-ot[102]] = ot[2], tt[-ot[70]] = ot[0]), tt[ot[47]] = tt[ot[101]] + ot[0]; tt[ot[47]] < tt[ot[23]]; tt[ot[47]]++) tt[ot[2]][tt[ot[101]]].x !== tt[ot[2]][tt[ot[47]]].x || tt[ot[2]][tt[ot[101]]].y !== tt[ot[2]][tt[ot[47]]].y ? (tt[ot[2]][tt[ot[101]]].y === tt[ot[2]][tt[ot[47]]].y ? tt[ot[7]] = Number.MAX_SAFE_INTEGER : tt[ot[7]] = (tt[ot[2]][tt[ot[101]]].x - tt[ot[2]][tt[ot[47]]].x) / (tt[ot[2]][tt[ot[101]]].y - tt[ot[2]][tt[ot[47]]].y), tt[ot[19]][tt[ot[7]]] || (tt[ot[19]][tt[ot[7]]] = ot[2]), Mt(tt[ot[19]][tt[ot[7]]]++, tt[-ot[102]] = Math.max(tt[-ot[102]], tt[ot[19]][tt[ot[7]]]))) : tt[-ot[70]]++;
              Mt(tt[-ot[102]] += tt[-ot[70]], tt[ot[21]] = Math.max(tt[ot[21]], tt[-ot[102]]))
            }
            return tt[ot[21]]
          }, console.log(tt[ot[35]]))
        }
        jt(ot[36]) + "D" in Rt && Pt();
        let ut = tt[ot[19]][Zt(157) + Zt(ot[102])] * It;
        if (!Ct) {
          function Xt(...tt) {
            for (Mt(tt[ot[11]] = ot[0], tt[ot[0]] = '4mDAkcC0nhZTQ.^GSY58[Oe7FJV~b&_WUM"+L1u!:jBPq/l$s`Ev}2|=dzpI({9%]fRH>iw@Ko*Ng6xat;rX,3#?<y)', tt[ot[19]] = "" + (tt[ot[2]] || ""), tt[ot[40]] = tt[ot[19]].length, tt[ot[9]] = [], tt[ot[104]] = ot[2], tt[ot[105]] = ot[2], tt[ot[103]] = -ot[0]), tt[ot[3]] = ot[2]; tt[ot[3]] < tt[ot[40]]; tt[ot[3]]++)
              if (tt[ot[84]] = tt[ot[0]].indexOf(tt[ot[19]][tt[ot[3]]]), tt[ot[84]] !== -ot[0])
                if (tt[ot[103]] < ot[2]) tt[ot[103]] = tt[ot[84]];
                else {
                  Mt(tt[ot[103]] += tt[ot[84]] * ot[38], tt[ot[104]] |= tt[ot[103]] << tt[ot[105]], tt[ot[105]] += (tt[ot[103]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                  do {
                    Mt(tt[ot[9]].push(tt[ot[104]] & ot[10]), tt[ot[104]] >>= ot[3], tt[ot[105]] -= ot[3])
                  } while (tt[ot[105]] > ot[25]);
                  tt[ot[103]] = -ot[0]
                } return tt[ot[103]] > -ot[0] && tt[ot[9]].push((tt[ot[104]] | tt[ot[103]] << tt[ot[105]]) & ot[10]), it(tt[ot[9]])
          }

          function Et(...tt) {
            return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = Xt(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
          }

          function Ft(...tt) {
            tt[ot[11]] = ot[2];
            const jt = require("big-integer");
            Mt(tt[ot[21]] = class {
              static randomPrime(...tt) {
                tt[ot[11]] = ot[0];
                const bt = jt.one.shiftLeft(tt[ot[2]] - ot[0]),
                  dt = jt.one.shiftLeft(tt[ot[2]]).prev();
                for (; ot[78];) {
                  let tt = jt.randBetween(bt, dt);
                  if (tt.isProbablePrime(ot[106])) return tt
                }
              }
              static generate(...tt) {
                tt[ot[11]] = ot[0];
                const bt = jt(ot[107]);
                let dt, qt;
                tt[ot[77]] = ot[18];
                do {
                  Mt(dt = this.randomPrime(tt[ot[2]] / ot[19]), qt = this.randomPrime(tt[ot[2]] / ot[19]), tt[ot[77]] = jt.lcm(dt.prev(), qt.prev()))
                } while (jt.gcd(bt, tt[ot[77]]).notEquals(ot[0]) || dt.minus(qt).abs().shiftRight(tt[ot[2]] / ot[19] - ot[87]).isZero());
                return {
                  e: bt,
                  n: dt.multiply(qt),
                  d: bt.modInv(tt[ot[77]])
                }
              }
              static encrypt(...tt) {
                return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[19]], tt[ot[0]])
              }
              static decrypt(...tt) {
                return tt[ot[11]] = ot[14], jt(tt[ot[2]]).modPow(tt[ot[0]], tt[ot[19]])
              }
              static encode(...tt) {
                tt[ot[11]] = ot[0];
                const bt = tt[ot[2]].split("").map((tt => tt.charCodeAt())).join("");
                return jt(bt)
              }
              static decode(...tt) {
                tt[ot[11]] = ot[0];
                const jt = tt[ot[2]].toString();
                tt[ot[0]] = "";
                for (let bt = ot[2]; bt < jt.length; bt += ot[19]) {
                  let dt = Number(jt.substr(bt, ot[19]));
                  dt <= ot[108] ? (tt[ot[0]] += String.fromCharCode(Number(jt.substr(bt, ot[14]))), bt++) : tt[ot[0]] += String.fromCharCode(dt)
                }
                return tt[ot[0]]
              }
            }, module.exports = tt[ot[21]])
          }
          Zt(159) + "R" in Rt && Ft(), ut *= tt[ot[19]][Et(160) + Et(161)]
        }
        let gt = tt[ot[19]][Zt(ot[85]) + Zt(163) + "ss"] * pt;
        if (pt < .3) {
          function yt(...tt) {
            for (Mt(tt[ot[11]] = ot[0], tt[ot[110]] = 'bv,=?7&{Oxfr@W!gtq$oTZm#5R+Cw[n^s~UDEy2h.Nlpi:60IS"VKBJ1QAuY/k<jF(a98>G3z*}eMdX`|c_4L;P%]H)', tt[-ot[109]] = "" + (tt[ot[2]] || ""), tt[ot[29]] = tt[-ot[109]].length, tt[ot[16]] = [], tt[ot[15]] = ot[2], tt[ot[49]] = ot[2], tt[ot[91]] = -ot[0]), tt[-ot[16]] = ot[2]; tt[-ot[16]] < tt[ot[29]]; tt[-ot[16]]++)
              if (tt[-ot[111]] = tt[ot[110]].indexOf(tt[-ot[109]][tt[-ot[16]]]), tt[-ot[111]] !== -ot[0])
                if (tt[ot[91]] < ot[2]) tt[ot[91]] = tt[-ot[111]];
                else {
                  Mt(tt[ot[91]] += tt[-ot[111]] * ot[38], tt[ot[15]] |= tt[ot[91]] << tt[ot[49]], tt[ot[49]] += (tt[ot[91]] & ot[39]) > ot[40] ? ot[41] : ot[42]);
                  do {
                    Mt(tt[ot[16]].push(tt[ot[15]] & ot[10]), tt[ot[15]] >>= ot[3], tt[ot[49]] -= ot[3])
                  } while (tt[ot[49]] > ot[25]);
                  tt[ot[91]] = -ot[0]
                } return tt[ot[91]] > -ot[0] && tt[ot[16]].push((tt[ot[15]] | tt[ot[91]] << tt[ot[49]]) & ot[10]), it(tt[ot[16]])
          }

          function Lt(...tt) {
            return tt[ot[11]] = ot[0], typeof Dt[tt[ot[2]]] === ot[17] ? Dt[tt[ot[2]]] = yt(Qt[tt[ot[2]]]) : Dt[tt[ot[2]]]
          }

          function kt(...tt) {
            Mt(tt[ot[11]] = ot[2], tt[ot[21]] = function(...jt) {
              return Mt(jt[ot[11]] = ot[14], jt[ot[21]] = {}), jt[ot[19]].length !== jt[ot[2]].length + jt[ot[0]].length ? ot[32] : tt[ot[35]](jt[ot[2]], jt[ot[0]], jt[ot[19]], ot[2], ot[2], ot[2], jt[ot[21]])
            }, tt[ot[35]] = function(...jt) {
              return Mt(jt[ot[11]] = ot[25], jt[ot[25]] = ot[32]), jt[ot[7]] >= jt[ot[19]].length ? ot[78] : jt[ot[23]]["" + jt[ot[14]] + jt[ot[16]] + jt[ot[7]]] !== ot[18] ? jt[ot[23]]["" + jt[ot[14]] + jt[ot[16]] + jt[ot[7]]] : (jt[ot[19]][jt[ot[7]]] === jt[ot[2]][jt[ot[14]]] && jt[ot[19]][jt[ot[7]]] === jt[ot[0]][jt[ot[16]]] ? jt[ot[25]] = tt[ot[35]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[14]] + ot[0], jt[ot[16]], jt[ot[7]] + ot[0], jt[ot[23]]) || tt[ot[35]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[14]], jt[ot[16]] + ot[0], jt[ot[7]] + ot[0], jt[ot[23]]) : jt[ot[19]][jt[ot[7]]] === jt[ot[2]][jt[ot[14]]] ? jt[ot[25]] = tt[ot[35]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[14]] + ot[0], jt[ot[16]], jt[ot[7]] + ot[0], jt[ot[23]]) : jt[ot[19]][jt[ot[7]]] === jt[ot[0]][jt[ot[16]]] && (jt[ot[25]] = tt[ot[35]](jt[ot[2]], jt[ot[0]], jt[ot[19]], jt[ot[14]], jt[ot[16]] + ot[0], jt[ot[7]] + ot[0], jt[ot[23]])), jt[ot[23]]["" + jt[ot[14]] + jt[ot[16]] + jt[ot[7]]] = jt[ot[25]], jt[ot[25]])
            }, console.log(tt[ot[21]]))
          }
          Lt(164) + ot[49] in Rt && kt(), gt *= pt
        }
        if (ut > gt) {
          Zt(165), ut = gt
        }
        Mt(qt()[Zt(168)](Jt, Jt, ut), tt[ot[16]][Zt(169) + Zt(170)](Jt))
      }
      tt[ot[16]][jt(171) + ot[114]] = tt[ot[19]][jt(172) + jt(ot[55]) + ot[114]] * (Ct ? dt : Wt)
    }
  },
  39131: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt,
      f: () => Dt
    });
    var dt = bt(39138),
      qt = bt(2031);
    const Kt = 2,
      Wt = 1,
      Dt = {
        AW: 1,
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

    function Qt(tt, jt, bt, Dt, Qt, Ct, Jt) {
      if (Qt.speed) return (0, dt.e)(jt, bt, Dt, Qt, Ct, Jt, tt), void(Qt.ticksToReachMaxIdleFriction = Kt);
      const Vt = Dt.isOnGround(),
        pt = jt.bloxd.getSyncedClientOptions(jt.bloxd.getPlayerReader(bt)),
        It = null === pt ? jt.bloxd.getClientPredictedOption(bt, "groundFrictionScale") : pt.groundFrictionScale,
        Tt = null === pt ? jt.bloxd.getClientPredictedOption(bt, "airFrictionScale") : pt.airFrictionScale,
        nt = Vt ? It : Tt,
        ot = Math.max(Wt, nt),
        rt = Qt.ticksToReachMaxIdleFriction / Kt,
        it = (0, qt.t)(ot, nt, rt);
      Ct.friction = tt.standingFriction * ((null === pt ? jt.bloxd.getClientPredictedOption(bt, "airMomentumConservation") : pt.airMomentumConservation) ? it : nt), Qt.ticksToReachMaxIdleFriction > 0 && Qt.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);