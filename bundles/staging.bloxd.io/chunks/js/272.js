export const id = 272;
export const ids = [272];
export const modules = {
  40730: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Br
    });
    var pr = tr(192),
      sr = tr(39883);
    const Kr = 1.2,
      Cr = {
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
        JC: .5,
        Ksr: !1
      },
      br = {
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
        JC: .5,
        Ksr: !1
      },
      kr = {
        physicsBodyDimensions: {
          width: pr.i.wZ,
          height: pr.i.xZ
        },
        hitBoxDimensions: {
          width: pr.i.wZ + .4,
          height: pr.i.xZ + .6
        },
        eyeHeight: pr.i.xZ * pr.i.playerEyeToHeightRatio,
        rideHeight: pr.i.xZ - .3,
        JC: .5,
        Ksr: !1
      },
      Sr = {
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
        JC: .5,
        Ksr: !1
      },
      Rr = {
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
        JC: .5,
        Ksr: !1
      },
      Nr = {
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
        JC: .5,
        Ksr: !1
      },
      yr = {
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
        JC: .5,
        Ksr: !1
      },
      qr = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: pr.i.wZ,
            height: pr.i.xZ
          },
          hitBoxDimensions: {
            width: pr.i.wZ + .4,
            height: pr.i.xZ + .6
          },
          eyeHeight: pr.i.xZ * pr.i.playerEyeToHeightRatio,
          rideHeight: pr.i.xZ - .1,
          JC: sr.h.JC,
          Ksr: !0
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
        },
        Camel: {
          modelScale: Kr,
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
        },
        "Cave Golem": Cr,
        "Draugr Zombie": {
          ...kr,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": kr,
        "Frost Golem": Cr,
        "Frost Zombie": {
          ...kr,
          defaultPose: "zombie"
        },
        "Frost Skeleton": kr,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: pr.i.wZ,
            height: pr.i.xZ
          },
          hitBoxDimensions: {
            width: pr.i.wZ + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          JC: .5,
          Ksr: !1
        },
        Wolf: Sr,
        Bear: Rr,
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
          JC: .5,
          Ksr: !1
        },
        Stag: Nr,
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
          JC: .5,
          Ksr: !1
        },
        Gorilla: yr,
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
          JC: .5,
          Ksr: !1
        },
        "Draugr Huntress": kr,
        "Magma Golem": Cr,
        "Spirit Golem": Cr,
        "Spirit Wolf": Sr,
        "Spirit Bear": Rr,
        "Spirit Stag": Nr,
        "Spirit Gorilla": yr,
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: pr.i.wZ,
            height: pr.i.xZ
          },
          hitBoxDimensions: {
            width: pr.i.wZ + .4,
            height: pr.i.xZ + .6
          },
          eyeHeight: pr.i.xZ * pr.i.playerEyeToHeightRatio,
          rideHeight: pr.i.xZ - .1,
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: pr.i.wZ,
            height: pr.i.xZ
          },
          hitBoxDimensions: {
            width: pr.i.wZ + .4,
            height: pr.i.xZ + .6
          },
          eyeHeight: pr.i.xZ * pr.i.playerEyeToHeightRatio,
          rideHeight: pr.i.xZ - .1,
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
        },
        Zombie: {
          ...kr,
          defaultPose: "zombie"
        },
        Skeleton: kr,
        Mummy: {
          ...kr,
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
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
          JC: .5,
          Ksr: !1
        },
        "Iron Guardian": br,
        "Gold Guardian": br,
        "Diamond Guardian": br,
        "Moonstone Guardian": br,
        "Iron Goofy Golem": br,
        "Gold Goofy Golem": br,
        "Diamond Goofy Golem": br,
        "Moonstone Goofy Golem": br,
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
          JC: .5,
          Ksr: !1
        }
      };

    function Br(rr) {
      return qr[rr]
    }
  },
  39251: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    const pr = {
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
  39889: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(397),
      sr = tr.n(pr),
      Kr = tr(2203);
    let Cr;
    var br, kr, Sr, Rr, Nr, yr, qr, Br, ar;
    const er = [1, 225, 0, "h", "c", 9, 7, "e", 6, 74, 8, 255, "length", 51, 245, 4, 170, 21, "undefined", void 0, 2, "d", "b", 56, 63, "fromCodePoint", 12, "push", "a", 3, 40, "g", 105, 11, 229, 10, 80, 31, 114, 192, "i", 126, 91, 168, 8191, 88, 13, 14, 231, 180, 138, 177, 22, 5, "f", 125, 141, 24, 78, 50, 1023, 90, 183, 65536, 77, 55296, 56320, 122, 104, 65, 128, 15, 18, 84, 166, 167, 244, 202, 212, 30, 36, 224, 94, 240, 228, 52, 17, 197, !1, 101, 112, 113, null, 119, 120, 121, 106, 107, 108, 115, 116, 117, 118, 127, 100, "gq", 140, 149, 131, 169, 190, 70, 165, 45, 223, 182, 134, 156, 49, 34, 71, 176, "on"];

    function Zr(...rr) {
      return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = function(...rr) {
        for (Er(rr[er[12]] = er[0], rr[er[0]] = 'Lo8:Mup=AKB;CDVvPRE!?Sac.`nel6OiU&wxXQ90F$7mj3^y2<G]rk4zHg>Ys*_+/(#{[@t1Z%}~"h)INTbJ|qWd5,f', rr[er[1]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[1]].length, rr[er[9]] = [], rr[er[7]] = er[2], rr[er[8]] = er[2], rr[er[6]] = -er[0]), rr[er[3]] = er[2]; rr[er[3]] < rr[er[4]]; rr[er[3]]++)
          if (rr[er[5]] = rr[er[0]].indexOf(rr[er[1]][rr[er[3]]]), rr[er[5]] !== -er[0])
            if (rr[er[6]] < er[2]) rr[er[6]] = rr[er[5]];
            else {
              Er(rr[er[6]] += rr[er[5]] * er[42], rr[er[7]] |= rr[er[6]] << rr[er[8]], rr[er[8]] += (rr[er[6]] & er[44]) > er[45] ? er[46] : er[47]);
              do {
                Er(rr[er[9]].push(rr[er[7]] & er[11]), rr[er[7]] >>= er[10], rr[er[8]] -= er[10])
              } while (rr[er[8]] > er[6]);
              rr[er[6]] = -er[0]
            } return rr[er[6]] > -er[0] && rr[er[9]].push((rr[er[7]] | rr[er[6]] << rr[er[8]]) & er[11]), vr(rr[er[9]])
      }(kr[rr[er[2]]]) : br[rr[er[2]]]
    }

    function vr(rr) {
      return typeof Rr !== er[18] && Rr ? (new Rr).decode(new Nr(rr)) : typeof yr !== er[18] && yr ? yr.from(rr).toString("utf-8") : ar(rr)
    }

    function wr() {}
    Er(br = {}, kr = ["xCG]N9L", "^wcr?1kcVSGNo", '"(;6)z)^sRG%`<oc[ReU)};$:sD[2v7nOF)Me', '`6AKG~,6}(th/s"n[i+l(sY@H>_=jyv0d]/<=W{o}(}hO9d$:x?B%Igo', 'd(Q"cgd$w47xO<Nn4n[n|3l8', '(l$O=k2F)k#k5xvnCgaK3xQD*;]"[YwQW(lz1}n8', 'zVy<F<L>hHXl?vUcE]D"cy,6JgORf`>Xhp|}8TwrJ!npU:', ':#Oz{IWw%?grPyHwN3^<K"M7YHNMPYVnymU<3b5CCR?Z@<V?Lx>A', '&sfAP"XOLgW^A:+6Evf]IgE^J/sl/v(EUsIr=w/NTvuKJn%`/Q:', "=CBU4hY~}Vsh.Ph!M}3z+>>^=", "}Qr6TT./.>jzLvZ99:=&RzexvC`.os!w{3aK", 'X}EeG[K$^+8~%T{RX2LKBg"r>Y7:cnZECE(psh!o', "7n1MvXQgw4_%7DB", "31v4IJt>/CBOe98.hc!hKWF8", '[3$ZvG,oz/9=b`9`L+DzI1lA84c"o*KiQ4cM', 'HKDiAX!kA?TTG<glY[%]}9o+&g"vPYK!XCI<ngLX_+e_VTo.{38', "1(86+hU}xKz`Ybe$<(w]3h$D/+Ta8u", "zVR~e)Kk_+M?lJ/O(:dKi4f^~A(MB*AiRg8h$4MAO#YS#@S$p+al:WL", "l6z<@X4F)v4Ex97`31Lp", "h(BhRrqgbgoZ&Q,6L}neyt#EW!tlFYWlh?h=JT,$i#xzNx~`1L", 'Z?<ep_P/sAx@SuFit?g4h}?A7Yl.#Tdad2"1J_?XuB`', 'MU=K9y:$4/>hIynl,]e}A"%6FDXSV*_.Ag7Z)"F8', '}2xhsIey4!K~gD"9,V+K6qpXdD%tBTC', 'X1c"ngk=u>Isv9/OgK`]7x[^9D?@nu', "S?f]&1e@YRn", "*_j61T+oS>TtU2nlsl_M", "y][hZzlEeVs", "4[hMAXb.is_S,2*cUssB@}E>3YjN(MWxOQL&FyH8", "P1U%IJL", '^1pK=_/E*kO"ZJFEx[|h{k>F6Snex8$iH[G6xx++yvE@x:s$a[b]`', '=Me6mx_>z/ucdV@QoMYhPJUX"RF=o', "~wzKrhC.<v=]#`qx/F*z1XkcTs~h@XGlio", "RURp3Q_>M", "HVb]&N.XE+My!Gheo<8", "0nP)8km=l_(k#DRe%]#6ZGG80?", 'A<6l}X]crgA[x9p9"[F<l', "BmPKMWt[3ky.HJtQ=E7UDTC>[/J{ve]$+[CiY^5w++6e3M6cR10lV", '0mF%"z}E:', "43riqJA.|K0", "(K$Oy~L", "H1[1CGHOIH[#PvzF", "f?ReqJarPv4#;n+cn4I<8|kcUs@%1vzx)L", "8+kr{_9r{4E@899.SF0<.rIDrD", "j[$ONzmy(sM*K|R0!]zprQL", ">w`O_h8XYA", "=cPpF+kc|/@MDP`$c(QloXIDA(IHleR0L^OMl1L", 'ym)Mw4dxA>@SbTcw&["}#^i!wKgtUM/7,]KOHZJD1DL~leWa%]eh.91g^Arlo', ':KDi`ydRY;%xx>cwXg)Km<P>FDeZcyj9$gzKb"J@pBK]Avt93[N%Hs&=5(@Mo', 'G2uiH]4WH>dtVG9`RKO"QFPX(+ftM:@!c[KZ<|j.]s&eC:Q!', "Est1JJy!X4]", "S]TpG<,=5RW}Fy(RO}zK+wI=Rs7NE*aFt3s6X*GO>;9", "sQoes|}.Nk>UiV7i+Qy<n", 'QnK)R"JoLgPQleqwe[9iAzkcH?', ">K@1mQWF&#Pw+>I0m1wUD}:k#!ai,MC`0c&pnY(xY_`]M0m91:8", 'lQ~k"@HW<+B(h.K!6^^<m]5FbKBZxYM.04qGH+6$:', "=nIlb3Jq<K?2Fy+661[6]trENkylJn;!S6vrn4Iq;(jN01,le1)K!G<=;R]", "ov)lb@6!ECyV9D1`!n3Bv9OEykc_x8s72(o4%2/p5R=8`Xa$f(F]E@L", 'Fg1"|3}.%R;Z3*(c,L', "M#c<<Q$D`>yrf<<ed(SB", "]3?hU[~$~?L(Jn!?H:nen46k`?s+!VcxG?I%[IqR*;%Az9Sxvv@B?", "EnuiW1~g:C^SV*&c$F+KNT,$e?1lbTZ!J09lwN4E`R0z51&iao", 'jc3}#^fFMg?"hM5aAo', "N:!6=Td@X/wSlYZiT3wZIG$x[D&eh2t`|i^M;_3yZR=PA0j9HL", "RQmhWrDkT4%NXe,lmg$]0%0@GCBZ=n^!]Kf]Q<iTPCHN,`O.!o", "S1W=TT+xk>jN.eNFJ33rYkm=RK(l#DM9;+Qr=zW^l(h+C1C0)V3=Y>.NpB.Bo", 'EKGU?"+]!KWXKP}0aC1M', 'r1>kf%}FeV9"@X/cGKnei*T]iE:ICZzx6?fA@}qRKRFIL', "4g)%rZ=+C_nDg.@`M}{Aw4*oLKr", "Y1#huXG8>;J}!y>lU6L)A_6$[gPQKP!lj_1p", '*4zlO)Et`(xeXY"0QKR~t_!DS/wSHv`cG1>UE', '_%OzIzHNf?2l3PKnv^A&LXxyySz"L', "}?cMJ_8.#CX@9`!wzYl65)xg7_GYq2Sx+pl6;z_^y+XiEuO6HYy<O48>NE", "K^qnK_aA[K:~[ewRF16}9*nA^S[EauV!#_Ilkbko", "DQwe?9L", 'dpwe2t..TC9"J:qF=Mazqqvkvv,ouZv0s214"zTgRgk', '(]=rk0zy~RupbTUO]1^<"X0x~A', "*iNptsNCe?Rw1>zw$6IKh@GE}_J}ZXYcx4@r4H=o", "{]Oi8_0x]swwgs`$lKQz+hp^eV*=|xD", "+26}zbYc8CriL09Q", "`}LK$y_8", "#]9ihT?8", "7UdQ)`ai", "8z=I", "%qdI9!g", "8Uyv", "Re&[MaoK", "8bJV.BEu", "0%@>t{$u", "p[VKbFW", "7K`3Q>lu", "KkL45]iu", "hI@;TB)u", "hIhVK", "cvX9oMWg5Y$PUa@jsvN:aI{", '#{_)(&W2~N16Ikm!JC@b0W"<^HRV3|E', "btMRh30:)zS;|H5eEt2$H/F", 'G<25KVQ_lse(,)j=~96bWQS}JC4f#"&', "g}[j8bRsuFZ+jdXe6{[mj,isbgF", "t=lKVN#", "!^4l#(E:", "IXA[", "&34jCn>", "c0ouA&EM", "h0US5PEM", "00Hu", "c0ef[z*M", "T0t&E&$M", "8{efiINM", ")r(f$", 'c0efE&{B!"', 'JaN)Sn#"x(', 'lEiU<<~D!"', "n@/)dfcM", "!@P&f<$M", "S{fW]e3M", "c0efE&$M", "8{ouhV(M", "*J?b)PcM", "V8?))I*M", "}JUSlV$M", ")`P&Cf,K", "7XX)v", "B0ou", 'H0eW"', "Jr})B", "SY:@oNaM", "/C~jv", "}J@).QAM", ")j@bBP>", "}J@)vIhM", "8{?)i&rK", "S{1)wVYM", "B`P&Cf>", '}J@)vI9B!"', ')CEf=I/"&#', ';^@b0W"<U', "n9lYRgHK", "[$wW", "EUJL", "B(iZ", "3+JL", "EU_ZO", "z@kZ", "HR?W", "tC1b", "50(fI<JM", "Kqsua79M", "hEn&<<EM", "1j_b", "+J~j", "!r@)+e3M", "/W_b", "hr_)z&(M", "r`~.rVAM", "d!$uV<$M", ":3ntwV>", "hr_)ak{M", "6+!y", ";>kb3]eL", "fjw7SGh", "/[7,2TcD", "lX!>KqZD", "Uru$%SX9", "Uks*,(_H", "u+WybV`", "QE_+JFjd", "TW&U~", "Q@P&f<$M", "hr_)1f2M"]), Er(Sr = function(...rr) {
      Er(rr[er[12]] = er[2], rr[-er[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], rr[er[13]] = er[19], rr[-er[14]] = []);
      try {
        Er(rr[er[13]] = Object, rr[-er[14]][er[27]]("".__proto__.constructor.name))
      } catch (kr) {}
      rr: for (rr[-er[15]] = er[2]; rr[-er[15]] < rr[-er[16]][er[12]]; rr[-er[15]]++) try {
        for (rr[er[13]] = rr[-er[16]][rr[-er[15]]](), rr[-er[17]] = er[2]; rr[-er[17]] < rr[-er[14]][er[12]]; rr[-er[17]]++)
          if (typeof rr[er[13]][rr[-er[14]][rr[-er[17]]]] === er[18]) continue rr;
        return rr[er[13]]
      } catch (kr) {}
      return rr[er[13]] || this
    }() || {}, Rr = Sr.TextDecoder, Nr = Sr.Uint8Array, yr = Sr.BN, qr = Sr.String || String, Br = Sr.Array || Array, ar = function(...rr) {
      return Er(rr[er[12]] = er[2], rr[er[28]] = new Br(er[70]), rr[er[0]] = qr[er[25]] || qr.fromCharCode, rr[er[20]] = []),
        function(...Lr) {
          for (Er(Lr[er[12]] = er[0], Lr[er[23]] = er[19], Lr[er[22]] = er[19], Lr[er[4]] = Lr[er[2]][er[12]], rr[er[20]][er[12]] = er[2]), Lr[er[21]] = er[2]; Lr[er[21]] < Lr[er[4]];) Er(Lr[er[22]] = Lr[er[2]][Lr[er[21]]++], Lr[er[22]] <= er[103] ? Lr[er[23]] = Lr[er[22]] : Lr[er[22]] <= er[114] ? Lr[er[23]] = (Lr[er[22]] & er[37]) << er[8] | Lr[er[2]][Lr[er[21]]++] & er[24] : Lr[er[22]] <= 239 ? Lr[er[23]] = (Lr[er[22]] & er[71]) << er[26] | (Lr[er[2]][Lr[er[21]]++] & er[24]) << er[8] | Lr[er[2]][Lr[er[21]]++] & er[24] : qr[er[25]] ? Lr[er[23]] = (Lr[er[22]] & er[6]) << er[72] | (Lr[er[2]][Lr[er[21]]++] & er[24]) << er[26] | (Lr[er[2]][Lr[er[21]]++] & er[24]) << er[8] | Lr[er[2]][Lr[er[21]]++] & er[24] : (Lr[er[23]] = er[24], Lr[er[21]] += er[29]), rr[er[20]][er[27]](rr[er[28]][Lr[er[23]]] || (rr[er[28]][Lr[er[23]]] = rr[er[0]](Lr[er[23]]))));
          return rr[er[20]].join("")
        }
    }()), Zr(79) in wr && function(...rr) {
      Er(rr[er[12]] = er[2], rr[er[22]] = function(...rr) {
        if (Er(rr[er[12]] = er[0], rr[er[28]] = rr[er[2]].length), rr[er[28]] < er[20]) return er[2];
        if (Er(rr[er[30]] = Math.max(...rr[er[2]]), rr[er[29]] = Math.min(...rr[er[2]])), rr[er[30]] === rr[er[29]]) return er[2];
        for (Er(rr[er[15]] = Array(rr[er[28]] - er[0]).fill(Number.MAX_SAFE_INTEGER), rr[er[32]] = Array(rr[er[28]] - er[0]).fill(Number.MIN_SAFE_INTEGER), rr[er[8]] = Math.ceil((rr[er[30]] - rr[er[29]]) / (rr[er[28]] - er[0])), rr[er[31]] = er[2]), rr[er[3]] = er[2]; rr[er[3]] < rr[er[28]]; rr[er[3]]++) rr[er[2]][rr[er[3]]] !== rr[er[29]] && rr[er[2]][rr[er[3]]] !== rr[er[30]] && Er(rr[er[31]] = Math.floor((rr[er[2]][rr[er[3]]] - rr[er[29]]) / rr[er[8]]), rr[er[15]][rr[er[31]]] = Math.min(rr[er[15]][rr[er[31]]], rr[er[2]][rr[er[3]]]), rr[er[32]][rr[er[31]]] = Math.max(rr[er[32]][rr[er[31]]], rr[er[2]][rr[er[3]]]));
        for (Er(rr[er[34]] = Number.MIN_SAFE_INTEGER, rr[er[35]] = rr[er[29]]), rr[er[33]] = er[2]; rr[er[33]] < rr[er[28]] - er[0]; rr[er[33]]++) rr[er[15]][rr[er[33]]] === Number.MAX_SAFE_INTEGER && rr[er[32]][rr[er[33]]] === Number.MIN_SAFE_INTEGER || Er(rr[er[34]] = Math.max(rr[er[34]], rr[er[15]][rr[er[33]]] - rr[er[35]]), rr[er[35]] = rr[er[32]][rr[er[33]]]);
        return rr[er[34]] = Math.max(rr[er[34]], rr[er[30]] - rr[er[35]]), rr[er[34]]
      }, console.log(rr[er[22]]))
    }();
    const xr = sr()[Zr(er[36])](),
      jr = sr()[Zr(er[36])](),
      gr = sr()[Zr(er[36])](),
      cr = sr()[Zr(er[36])](),
      lr = sr()[Zr(er[36])](),
      fr = sr()[Zr(er[36])](),
      ur = sr()[Zr(er[36])](),
      Hr = (...rr) => {
        function Lr(...rr) {
          return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = function(...rr) {
            for (Er(rr[er[12]] = er[0], rr[er[37]] = 'gCixBjKJIqv}E.fYne&DNy|3XZ28H#9GQ{as47RFhmlUtcr)Pp6dbwuTVASk~?o5%OLM`+"!(^z_>*@<,:1=0]$/;[W', rr[-er[38]] = "" + (rr[er[2]] || ""), rr[er[29]] = rr[-er[38]].length, rr[er[15]] = [], rr[er[38]] = er[2], rr[er[43]] = er[2], rr[-er[41]] = -er[0]), rr[er[39]] = er[2]; rr[er[39]] < rr[er[29]]; rr[er[39]]++)
              if (rr[er[40]] = rr[er[37]].indexOf(rr[-er[38]][rr[er[39]]]), rr[er[40]] !== -er[0])
                if (rr[-er[41]] < er[2]) rr[-er[41]] = rr[er[40]];
                else {
                  Er(rr[-er[41]] += rr[er[40]] * er[42], rr[er[38]] |= rr[-er[41]] << rr[er[43]], rr[er[43]] += (rr[-er[41]] & er[44]) > er[45] ? er[46] : er[47]);
                  do {
                    Er(rr[er[15]].push(rr[er[38]] & er[11]), rr[er[38]] >>= er[10], rr[er[43]] -= er[10])
                  } while (rr[er[43]] > er[6]);
                  rr[-er[41]] = -er[0]
                } return rr[-er[41]] > -er[0] && rr[er[15]].push((rr[er[38]] | rr[-er[41]] << rr[er[43]]) & er[11]), vr(rr[er[15]])
          }(kr[rr[er[2]]]) : br[rr[er[2]]]
        }
        rr[er[12]] = er[29];
        const tr = fr;
        return sr()[Lr(81) + Lr(82)](tr, rr[er[20]]), sr()[Lr(83)](rr[er[2]], tr, sr()[Lr(er[73])](tr, rr[er[0]]))
      };

    function Er() {
      Er = function() {}
    }
    Cr = (...rr) => {
      function Lr(...rr) {
        return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = function(...rr) {
          for (Er(rr[er[12]] = er[0], rr[-er[5]] = '>KMXqHUmbjuLE;T0A#c"(o=52vJ/$[Bt)l3}h!*%{wxr]8a+9kN@ysYSZ`G1C|d^~R6?eQnP4.W,&fIOV<7_gzDpFi:', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[20]].length, rr[er[15]] = [], rr[er[7]] = er[2], rr[er[50]] = er[2], rr[-er[49]] = -er[0]), rr[er[48]] = er[2]; rr[er[48]] < rr[er[4]]; rr[er[48]]++)
            if (rr[er[5]] = rr[-er[5]].indexOf(rr[er[20]][rr[er[48]]]), rr[er[5]] !== -er[0])
              if (rr[-er[49]] < er[2]) rr[-er[49]] = rr[er[5]];
              else {
                Er(rr[-er[49]] += rr[er[5]] * er[42], rr[er[7]] |= rr[-er[49]] << rr[er[50]], rr[er[50]] += (rr[-er[49]] & er[44]) > er[45] ? er[46] : er[47]);
                do {
                  Er(rr[er[15]].push(rr[er[7]] & er[11]), rr[er[7]] >>= er[10], rr[er[50]] -= er[10])
                } while (rr[er[50]] > er[6]);
                rr[-er[49]] = -er[0]
              } return rr[-er[49]] > -er[0] && rr[er[15]].push((rr[er[7]] | rr[-er[49]] << rr[er[50]]) & er[11]), vr(rr[er[15]])
        }(kr[rr[er[2]]]) : br[rr[er[2]]]
      }
      rr[er[12]] = er[10], Lr(85) + "W" in wr && function(...rr) {
        function tr(...rr) {
          for (Er(rr[er[12]] = er[0], rr[er[0]] = 'y#:@=?1x[~DMi>mXCFQbZw<"OI8BEo4lS9`5/tH+^,}Kf37L06.uTaJ&)$Pv_!{sR|2rWgkq(YpAUh;GVNn%e]zjcd*', rr[-er[51]] = "" + (rr[er[2]] || ""), rr[er[29]] = rr[-er[51]].length, rr[er[15]] = [], rr[er[53]] = er[2], rr[er[54]] = er[2], rr[er[52]] = -er[0]), rr[er[10]] = er[2]; rr[er[10]] < rr[er[29]]; rr[er[10]]++)
            if (rr[er[5]] = rr[er[0]].indexOf(rr[-er[51]][rr[er[10]]]), rr[er[5]] !== -er[0])
              if (rr[er[52]] < er[2]) rr[er[52]] = rr[er[5]];
              else {
                Er(rr[er[52]] += rr[er[5]] * er[42], rr[er[53]] |= rr[er[52]] << rr[er[54]], rr[er[54]] += (rr[er[52]] & er[44]) > er[45] ? er[46] : er[47]);
                do {
                  Er(rr[er[15]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[54]] -= er[10])
                } while (rr[er[54]] > er[6]);
                rr[er[52]] = -er[0]
              } return rr[er[52]] > -er[0] && rr[er[15]].push((rr[er[53]] | rr[er[52]] << rr[er[54]]) & er[11]), vr(rr[er[15]])
        }

        function pr(...rr) {
          return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = tr(kr[rr[er[2]]]) : br[rr[er[2]]]
        }
        rr[er[12]] = er[2],
          function(...rr) {
            function tr(...rr) {
              for (Er(rr[er[12]] = er[0], rr[er[0]] = '#&|$0u%4Ze}r"@H7_A<vn;lS?^+Xo`q]3N(dBYC=mU~*./1!JKDbTEPwc:LRsyO2QFp[{M,gW6jxGk>fV95aIhtz8)i', rr[er[22]] = "" + (rr[er[2]] || ""), rr[-er[55]] = rr[er[22]].length, rr[-er[59]] = [], rr[-er[57]] = er[2], rr[-er[58]] = er[2], rr[er[31]] = -er[0]), rr[-er[10]] = er[2]; rr[-er[10]] < rr[-er[55]]; rr[-er[10]]++)
                if (rr[er[56]] = rr[er[0]].indexOf(rr[er[22]][rr[-er[10]]]), rr[er[56]] !== -er[0])
                  if (rr[er[31]] < er[2]) rr[er[31]] = rr[er[56]];
                  else {
                    Er(rr[er[31]] += rr[er[56]] * er[42], rr[-er[57]] |= rr[er[31]] << rr[-er[58]], rr[-er[58]] += (rr[er[31]] & er[44]) > er[45] ? er[46] : er[47]);
                    do {
                      Er(rr[-er[59]].push(rr[-er[57]] & er[11]), rr[-er[57]] >>= er[10], rr[-er[58]] -= er[10])
                    } while (rr[-er[58]] > er[6]);
                    rr[er[31]] = -er[0]
                  } return rr[er[31]] > -er[0] && rr[-er[59]].push((rr[-er[57]] | rr[er[31]] << rr[-er[58]]) & er[11]), vr(rr[-er[59]])
            }

            function pr(...rr) {
              return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = tr(kr[rr[er[2]]]) : br[rr[er[2]]]
            }

            function sr(...rr) {
              for (Er(rr[er[12]] = er[0], rr[er[0]] = [], rr[er[20]] = er[2], rr[er[29]] = rr[er[2]].length, rr[er[21]] = er[19], rr[er[7]] = er[19]); rr[er[20]] < rr[er[29]];) Er(rr[er[21]] = rr[er[2]].charCodeAt(rr[er[20]]++), rr[er[21]] >= er[65] && rr[er[21]] <= 56319 && rr[er[20]] < rr[er[29]] ? (rr[er[7]] = rr[er[2]].charCodeAt(rr[er[20]]++), (64512 & rr[er[7]]) == er[66] ? rr[er[0]].push(((rr[er[21]] & er[60]) << er[35]) + (rr[er[7]] & er[60]) + er[63]) : (rr[er[0]].push(rr[er[21]]), rr[er[20]]--)) : rr[er[0]].push(rr[er[21]]));
              return rr[er[0]]
            }

            function Kr(...Lr) {
              for (Er(Lr[er[12]] = er[0], Lr[er[28]] = Lr[er[2]].length, Lr[-er[61]] = -er[0], Lr[er[62]] = er[19], Lr[er[15]] = ""); ++Lr[-er[61]] < Lr[er[28]];) Lr[er[62]] = Lr[er[2]][Lr[-er[61]]], Lr[er[62]] > 65535 && Er(Lr[er[62]] -= er[63], Lr[er[15]] += rr[er[64]](Lr[er[62]] >>> er[35] & er[60] | er[65]), Lr[er[62]] = er[66] | Lr[er[62]] & er[60]), Lr[er[15]] += rr[er[64]](Lr[er[62]]);
              return Lr[er[15]]
            }

            function Cr(...rr) {
              if (rr[er[12]] = er[0], rr[er[2]] >= er[65] && rr[er[2]] <= 57343) {
                function Lr(...rr) {
                  for (Er(rr[er[12]] = er[0], rr[er[0]] = 'Wku8,y<}463v$`&[i=qJZXBsPKUNAYFpVeISadMHlQnbrDoGEL+%@;)|?g1wO7#jRxft^(!.{:Th">9~]mCc02z*5/_', rr[er[4]] = "" + (rr[er[2]] || ""), rr[er[21]] = rr[er[4]].length, rr[-er[69]] = [], rr[er[53]] = er[2], rr[er[68]] = er[2], rr[er[6]] = -er[0]), rr[er[40]] = er[2]; rr[er[40]] < rr[er[21]]; rr[er[40]]++)
                    if (rr[-er[67]] = rr[er[0]].indexOf(rr[er[4]][rr[er[40]]]), rr[-er[67]] !== -er[0])
                      if (rr[er[6]] < er[2]) rr[er[6]] = rr[-er[67]];
                      else {
                        Er(rr[er[6]] += rr[-er[67]] * er[42], rr[er[53]] |= rr[er[6]] << rr[er[68]], rr[er[68]] += (rr[er[6]] & er[44]) > er[45] ? er[46] : er[47]);
                        do {
                          Er(rr[-er[69]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[68]] -= er[10])
                        } while (rr[er[68]] > er[6]);
                        rr[er[6]] = -er[0]
                      } return rr[er[6]] > -er[0] && rr[-er[69]].push((rr[er[53]] | rr[er[6]] << rr[er[68]]) & er[11]), vr(rr[-er[69]])
                }

                function tr(...rr) {
                  return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Lr(kr[rr[er[2]]]) : br[rr[er[2]]]
                }
                throw Error(tr(86) + tr(87) + tr(er[45]) + rr[er[2]].toString(16).toUpperCase() + (tr(89) + tr(er[61]) + tr(er[42]) + tr(92)))
              }
            }

            function Sr(...Lr) {
              return Lr[er[12]] = er[20], rr[er[64]](Lr[er[2]] >> Lr[er[0]] & er[24] | er[70])
            }

            function Rr(...Lr) {
              return Lr[er[12]] = er[0], (4294967168 & Lr[er[2]]) == er[2] ? rr[er[64]](Lr[er[2]]) : (Lr[-er[49]] = "", (4294965248 & Lr[er[2]]) == er[2] ? Lr[-er[49]] = rr[er[64]](Lr[er[2]] >> er[8] & er[37] | er[39]) : (4294901760 & Lr[er[2]]) == er[2] ? Er(Cr(Lr[er[2]]), Lr[-er[49]] = rr[er[64]](Lr[er[2]] >> er[26] & er[71] | er[81]), Lr[-er[49]] += Sr(Lr[er[2]], er[8])) : (4292870144 & Lr[er[2]]) == er[2] && Er(Lr[-er[49]] = rr[er[64]](Lr[er[2]] >> er[72] & er[6] | er[83]), Lr[-er[49]] += Sr(Lr[er[2]], er[26]), Lr[-er[49]] += Sr(Lr[er[2]], er[8])), Lr[-er[49]] += rr[er[64]](Lr[er[2]] & er[24] | er[70]), Lr[-er[49]])
            }

            function Nr(...rr) {
              for (Er(rr[er[12]] = er[0], rr[er[37]] = sr(rr[er[2]]), rr[er[20]] = rr[er[37]].length, rr[-er[73]] = -er[0], rr[er[15]] = er[19], rr[er[7]] = ""); ++rr[-er[73]] < rr[er[20]];) Er(rr[er[15]] = rr[er[37]][rr[-er[73]]], rr[er[7]] += Rr(rr[er[15]]));
              return rr[er[7]]
            }

            function yr(...tr) {
              if (tr[er[12]] = er[2], rr[er[22]] >= rr[er[77]]) {
                function pr(...rr) {
                  for (Er(rr[er[12]] = er[0], rr[er[28]] = '{eHAiYKQ87FjbrlCZc%6o0uyg)_>pRN:9!U@#Tx`vV,dz1"q<s3B+mGhD(k/*aL5;$tS2&}O[]W|M=JwP4^XIfn?E~.', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[20]].length, rr[er[15]] = [], rr[er[7]] = er[2], rr[er[17]] = er[2], rr[er[31]] = -er[0]), rr[er[74]] = er[2]; rr[er[74]] < rr[er[4]]; rr[er[74]]++)
                    if (rr[er[40]] = rr[er[28]].indexOf(rr[er[20]][rr[er[74]]]), rr[er[40]] !== -er[0])
                      if (rr[er[31]] < er[2]) rr[er[31]] = rr[er[40]];
                      else {
                        Er(rr[er[31]] += rr[er[40]] * er[42], rr[er[7]] |= rr[er[31]] << rr[er[17]], rr[er[17]] += (rr[er[31]] & er[44]) > er[45] ? er[46] : er[47]);
                        do {
                          Er(rr[er[15]].push(rr[er[7]] & er[11]), rr[er[7]] >>= er[10], rr[er[17]] -= er[10])
                        } while (rr[er[17]] > er[6]);
                        rr[er[31]] = -er[0]
                      } return rr[er[31]] > -er[0] && rr[er[15]].push((rr[er[7]] | rr[er[31]] << rr[er[17]]) & er[11]), vr(rr[er[15]])
                }

                function sr(...rr) {
                  return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = pr(kr[rr[er[2]]]) : br[rr[er[2]]]
                }
                throw Error(sr(93))
              }
              if (Er(tr[er[75]] = rr[er[21]][rr[er[22]]] & er[11], rr[er[22]]++), (tr[er[75]] & er[39]) == er[70]) return tr[er[75]] & er[24];
              throw Error(Lr(er[82]))
            }

            function qr(...tr) {
              function pr(...rr) {
                for (Er(rr[er[12]] = er[0], rr[er[28]] = 'xVGpWNE1mD${C*?Qtgwe8/MYs5z9+ByvjrIH|`@3}ac;k.J#KqF~_AZ6=oSd(nilu0):X!%,h>RPbL&^<T2[4O7Uf"]', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[20]].length, rr[er[15]] = [], rr[er[53]] = er[2], rr[er[76]] = er[2], rr[er[6]] = -er[0]), rr[er[10]] = er[2]; rr[er[10]] < rr[er[4]]; rr[er[10]]++)
                  if (rr[er[34]] = rr[er[28]].indexOf(rr[er[20]][rr[er[10]]]), rr[er[34]] !== -er[0])
                    if (rr[er[6]] < er[2]) rr[er[6]] = rr[er[34]];
                    else {
                      Er(rr[er[6]] += rr[er[34]] * er[42], rr[er[53]] |= rr[er[6]] << rr[er[76]], rr[er[76]] += (rr[er[6]] & er[44]) > er[45] ? er[46] : er[47]);
                      do {
                        Er(rr[er[15]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[76]] -= er[10])
                      } while (rr[er[76]] > er[6]);
                      rr[er[6]] = -er[0]
                    } return rr[er[6]] > -er[0] && rr[er[15]].push((rr[er[53]] | rr[er[6]] << rr[er[76]]) & er[11]), vr(rr[er[15]])
              }

              function sr(...rr) {
                return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = pr(kr[rr[er[2]]]) : br[rr[er[2]]]
              }
              if (tr[er[12]] = er[2], Er(tr[er[22]] = er[19], tr[er[0]] = er[19], tr[er[21]] = er[19], tr[er[7]] = er[19], tr[er[15]] = er[19]), rr[er[22]] > rr[er[77]]) {
                function Kr(...rr) {
                  for (Er(rr[er[12]] = er[0], rr[-er[79]] = 'F8_4.z%=qK"eY6+a1bU^h`P]:iW!w{2$RG|5xlOmtprXJBAvdE#9*fLo>IyNnH()?S~,Cgu7D&0s3kQZ;}@M/[VjcT<', rr[er[22]] = "" + (rr[er[2]] || ""), rr[-er[78]] = rr[er[22]].length, rr[er[21]] = [], rr[er[53]] = er[2], rr[er[54]] = er[2], rr[-er[80]] = -er[0]), rr[er[3]] = er[2]; rr[er[3]] < rr[-er[78]]; rr[er[3]]++)
                    if (rr[er[17]] = rr[-er[79]].indexOf(rr[er[22]][rr[er[3]]]), rr[er[17]] !== -er[0])
                      if (rr[-er[80]] < er[2]) rr[-er[80]] = rr[er[17]];
                      else {
                        Er(rr[-er[80]] += rr[er[17]] * er[42], rr[er[53]] |= rr[-er[80]] << rr[er[54]], rr[er[54]] += (rr[-er[80]] & er[44]) > er[45] ? er[46] : er[47]);
                        do {
                          Er(rr[er[21]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[54]] -= er[10])
                        } while (rr[er[54]] > er[6]);
                        rr[-er[80]] = -er[0]
                      } return rr[-er[80]] > -er[0] && rr[er[21]].push((rr[er[53]] | rr[-er[80]] << rr[er[54]]) & er[11]), vr(rr[er[21]])
                }

                function Sr(...rr) {
                  return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Kr(kr[rr[er[2]]]) : br[rr[er[2]]]
                }
                throw Error(Sr(95))
              }
              if (rr[er[22]] == rr[er[77]]) return er[88];
              if (Er(tr[er[22]] = rr[er[21]][rr[er[22]]] & er[11], rr[er[22]]++), (tr[er[22]] & er[70]) == er[2]) return tr[er[22]];
              if ((tr[er[22]] & er[81]) == er[39]) {
                if (Er(tr[er[0]] = yr(), tr[er[15]] = (tr[er[22]] & er[37]) << er[8] | tr[er[0]]), tr[er[15]] >= er[70]) return tr[er[15]];
                throw Error(Lr(er[82]))
              }
              if ((tr[er[22]] & er[83]) == er[81]) {
                if (Er(tr[er[0]] = yr(), tr[er[21]] = yr(), tr[er[15]] = (tr[er[22]] & er[71]) << er[26] | tr[er[0]] << er[8] | tr[er[21]]), tr[er[15]] >= 2048) return Cr(tr[er[15]]), tr[er[15]];
                {
                  function Rr(...rr) {
                    for (Er(rr[er[12]] = er[0], rr[er[0]] = 'zBTt]CyjbpO^&`EW@G*SK$M>_0~nD+xw5F#7H=.a<!NhRoX{Y)s6iUc%AvZe9"kJl4(I;gr|8mQqV1,[f}?23du/PL:', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[85]] = rr[er[20]].length, rr[er[21]] = [], rr[-er[86]] = er[2], rr[er[54]] = er[2], rr[er[75]] = -er[0]), rr[-er[84]] = er[2]; rr[-er[84]] < rr[er[85]]; rr[-er[84]]++)
                      if (rr[er[40]] = rr[er[0]].indexOf(rr[er[20]][rr[-er[84]]]), rr[er[40]] !== -er[0])
                        if (rr[er[75]] < er[2]) rr[er[75]] = rr[er[40]];
                        else {
                          Er(rr[er[75]] += rr[er[40]] * er[42], rr[-er[86]] |= rr[er[75]] << rr[er[54]], rr[er[54]] += (rr[er[75]] & er[44]) > er[45] ? er[46] : er[47]);
                          do {
                            Er(rr[er[21]].push(rr[-er[86]] & er[11]), rr[-er[86]] >>= er[10], rr[er[54]] -= er[10])
                          } while (rr[er[54]] > er[6]);
                          rr[er[75]] = -er[0]
                        } return rr[er[75]] > -er[0] && rr[er[21]].push((rr[-er[86]] | rr[er[75]] << rr[er[54]]) & er[11]), vr(rr[er[21]])
                  }

                  function Nr(...rr) {
                    return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Rr(kr[rr[er[2]]]) : br[rr[er[2]]]
                  }
                  throw Error(Nr(96))
                }
              }
              if ((248 & tr[er[22]]) == er[83] && (Er(tr[er[0]] = yr(), tr[er[21]] = yr(), tr[er[7]] = yr(), tr[er[15]] = (tr[er[22]] & er[6]) << er[72] | tr[er[0]] << er[26] | tr[er[21]] << er[8] | tr[er[7]]), tr[er[15]] >= er[63] && tr[er[15]] <= 1114111)) return tr[er[15]];
              throw Error(sr(97))
            }

            function Br(...Lr) {
              for (Er(Lr[er[12]] = er[0], rr[er[21]] = sr(Lr[er[2]]), rr[er[77]] = rr[er[21]].length, rr[er[22]] = er[2], Lr[er[28]] = [], Lr[-er[87]] = er[19]);
                (Lr[-er[87]] = qr()) !== er[88];) Lr[er[28]].push(Lr[-er[87]]);
              return Kr(Lr[er[28]])
            }
            rr[er[12]] = er[0], rr[er[64]] = String.fromCharCode, Er(rr[er[21]] = er[19], rr[er[77]] = er[19], rr[er[22]] = er[19]), Er(rr[er[2]].version = pr(98), rr[er[2]].encode = Nr, rr[er[2]].decode = Br)
          }(typeof exports === pr(99) + pr(er[104]) ? this.utf8 = {} : exports)
      }();
      const tr = rr[er[2]][Lr(er[89])][Lr(102) + Lr(103) + Lr(er[68])](rr[er[0]]);
      rr[er[10]] = rr[er[2]][Lr(er[89])][Lr(er[32]) + Lr(er[96]) + Lr(er[97]) + Lr(er[98])](tr);
      const pr = rr[er[10]] === er[92] ? rr[er[2]][Lr(er[89])][Lr(109) + Lr(110) + Lr(111)](rr[er[0]], Lr(er[90]) + Lr(er[91]) + Lr(er[38]) + er[7]) : rr[er[10]][Lr(er[90]) + Lr(er[91]) + Lr(er[38]) + er[7]],
        Cr = rr[er[10]] === er[92] ? rr[er[2]][Lr(er[89])][Lr(er[99]) + Lr(er[100]) + Lr(er[101]) + Lr(er[102])](rr[er[0]], Lr(er[93]) + Lr(er[94]) + Lr(er[95])) : rr[er[10]][Lr(er[93]) + Lr(er[94]) + Lr(er[95])];
      Er(sr()[Lr(er[67])](xr, er[2], er[2], rr[er[53]]), sr().wa(xr, xr, sr()[Lr(123)], rr[er[29]].heading), sr()[Lr(124)](ur, rr[er[15]].De), ur[er[0]] = er[2]);
      const Sr = rr[er[20]][Lr(er[55]) + Lr(er[41])]();
      if (Er(rr[er[10]] = rr[er[2]][Lr(er[89])][Lr(er[32]) + Lr(er[96]) + Lr(er[97]) + Lr(er[98])](tr), rr[er[5]] = rr[er[10]] === er[92] ? rr[er[2]][Lr(er[89])][Lr(er[99]) + Lr(er[100]) + Lr(er[101]) + Lr(er[102])](rr[er[0]], Lr(er[103]) + Lr(er[70])) : rr[er[10]][Lr(er[103]) + Lr(er[70])]), !Sr && sr()[er[105]](ur) && (rr[er[10]] === er[92] ? rr[er[2]][Lr(er[89])][Lr(er[99]) + Lr(er[100]) + Lr(er[101]) + Lr(er[102])](rr[er[0]], Lr(129) + Lr(130) + Lr(er[108]) + Lr(132)) : rr[er[10]][Lr(133) + Lr(er[116]) + Lr(135)])) {
        function Br(rr) {
          var Lr, tr, pr, sr, Kr, Cr, br;
          for (Er(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = er[2], Kr = er[2], Cr = -er[0]), br = er[2]; br < tr; br++) {
            var kr = '/z]u@_PMWLZ}RY7UC9xvTibE{)+BOH=[IeN|1DlFSf#(X6d3Q>0y5ksnajGw$p*"JArt4:!^~&o?.8hV`,;g2mc%q<K'.indexOf(Lr[br]);
            if (kr !== -er[0])
              if (Cr < er[2]) Cr = kr;
              else {
                Er(Cr += kr * er[42], sr |= Cr << Kr, Kr += (Cr & er[44]) > er[45] ? er[46] : er[47]);
                do {
                  Er(pr.push(sr & er[11]), sr >>= er[10], Kr -= er[10])
                } while (Kr > er[6]);
                Cr = -er[0]
              }
          }
          return Cr > -er[0] && pr.push((sr | Cr << Kr) & er[11]), vr(pr)
        }

        function ar(...rr) {
          return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Br(kr[rr[er[2]]]) : br[rr[er[2]]]
        }

        function Zr(...rr) {
          rr[er[12]] = er[2];
          const Lr = require("big-integer");
          Er(rr[-er[104]] = class {
            static randomPrime(...rr) {
              rr[er[12]] = er[0];
              const tr = Lr.one.shiftLeft(rr[er[2]] - er[0]),
                pr = Lr.one.shiftLeft(rr[er[2]]).prev();
              for (;;) {
                let rr = Lr.randBetween(tr, pr);
                if (rr.isProbablePrime(256)) return rr
              }
            }
            static generate(rr) {
              const tr = Lr(65537);
              let pr, sr, Kr;
              do {
                Er(pr = this.randomPrime(rr / er[20]), sr = this.randomPrime(rr / er[20]), Kr = Lr.lcm(pr.prev(), sr.prev()))
              } while (Lr.gcd(tr, Kr).notEquals(er[0]) || pr.minus(sr).abs().shiftRight(rr / er[20] - er[104]).isZero());
              return {
                e: tr,
                n: pr.multiply(sr),
                d: tr.modInv(Kr)
              }
            }
            static encrypt(...rr) {
              return rr[er[12]] = er[29], Lr(rr[er[2]]).modPow(rr[er[20]], rr[er[0]])
            }
            static decrypt(...rr) {
              return rr[er[12]] = er[29], Lr(rr[er[2]]).modPow(rr[er[0]], rr[er[20]])
            }
            static encode(...rr) {
              rr[er[12]] = er[0];
              const tr = rr[er[2]].split("").map((rr => rr.charCodeAt())).join("");
              return Lr(tr)
            }
            static decode(...rr) {
              rr[er[12]] = er[0];
              const Lr = rr[er[2]].toString();
              rr[-er[101]] = "";
              for (let tr = er[2]; tr < Lr.length; tr += er[20]) {
                let pr = Number(Lr.substr(tr, er[20]));
                pr <= er[79] ? (rr[-er[101]] += String.fromCharCode(Number(Lr.substr(tr, er[29]))), tr++) : rr[-er[101]] += String.fromCharCode(pr)
              }
              return rr[-er[101]]
            }
          }, module.exports = rr[-er[104]])
        }
        Lr(136) in wr && Zr(), Er(Hr(jr, xr, ur), Hr(gr, ur, xr), sr()[ar(137)](cr, ur, gr));
        const fr = sr()[ar(er[50])](ur),
          Yr = sr()[ar(139)](xr, ur) / rr[er[53]] / fr,
          Fr = Math[ar(er[106])](Yr, er[2]) + er[0];
        rr[er[53]] * rr[er[53]] < sr()[er[105]](gr) && sr()[ar(er[56])](xr, xr, gr, Fr), Er(rr[er[5]] = (0, Kr.y)(rr[er[5]], 1, Math[ar(er[106])](er[0], Math[ar(142)](er[2], -Yr, er[0] - fr / rr[er[53]]))), sr()[ar(143)](xr, xr, cr))
      }
      const Rr = lr;
      Er(sr()[Lr(144)](Rr, xr, ur), Rr[er[0]] = er[2], rr[er[35]] = sr()[Lr(145)](Rr)), Sr || (rr[er[35]] *= rr[er[5]]);
      const Nr = rr[er[8]][Lr(146) + Lr(147) + Lr(148)],
        yr = Nr ? Math[Lr(er[107])](Nr, rr[er[35]]) : rr[er[35]];
      sr()[Lr(150) + Lr(151)](Rr, Rr);
      const qr = rr[er[6]] !== er[92] && void 0 !== rr[er[6]] ? rr[er[6]] : rr[er[8]][Lr(152) + Lr(153) + Lr(154) + Lr(155)];
      if (yr > er[2]) {
        function ir(...rr) {
          for (Er(rr[er[12]] = er[0], rr[er[109]] = '`dDGMtOQy+,"{7C[zB?mZ4&;S~X%i/bU>$2hJ^cHw1=}<YEvNjxWfl@ergK0pAI6u#9P5k:V*aR]oqT)_8.!LFsn3(|', rr[-er[107]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[-er[107]].length, rr[-er[108]] = [], rr[er[53]] = er[2], rr[er[111]] = er[2], rr[er[6]] = -er[0]), rr[er[10]] = er[2]; rr[er[10]] < rr[er[4]]; rr[er[10]]++)
            if (rr[-er[110]] = rr[er[109]].indexOf(rr[-er[107]][rr[er[10]]]), rr[-er[110]] !== -er[0])
              if (rr[er[6]] < er[2]) rr[er[6]] = rr[-er[110]];
              else {
                Er(rr[er[6]] += rr[-er[110]] * er[42], rr[er[53]] |= rr[er[6]] << rr[er[111]], rr[er[111]] += (rr[er[6]] & er[44]) > er[45] ? er[46] : er[47]);
                do {
                  Er(rr[-er[108]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[111]] -= er[10])
                } while (rr[er[111]] > er[6]);
                rr[er[6]] = -er[0]
              } return rr[er[6]] > -er[0] && rr[-er[108]].push((rr[er[53]] | rr[er[6]] << rr[er[111]]) & er[11]), vr(rr[-er[108]])
        }

        function nr(...rr) {
          return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = ir(kr[rr[er[2]]]) : br[rr[er[2]]]
        }
        let Dr = rr[er[20]][Lr(er[117]) + nr(157)] * qr;
        if (!Sr) {
          function Jr(...rr) {
            for (Er(rr[er[12]] = er[0], rr[er[113]] = 'hXLKcAOtmo7:#UT*6!dMWNRD+3>Vw&YHb9v;gj"nqZa(u,J=<P%k21esFl?E^zf8)5xr4B@y[QiC_$]|SG0`.I/{~}p', rr[er[22]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[22]].length, rr[er[15]] = [], rr[er[53]] = er[2], rr[er[54]] = er[2], rr[er[6]] = -er[0]), rr[-er[112]] = er[2]; rr[-er[112]] < rr[er[4]]; rr[-er[112]]++)
              if (rr[er[5]] = rr[er[113]].indexOf(rr[er[22]][rr[-er[112]]]), rr[er[5]] !== -er[0])
                if (rr[er[6]] < er[2]) rr[er[6]] = rr[er[5]];
                else {
                  Er(rr[er[6]] += rr[er[5]] * er[42], rr[er[53]] |= rr[er[6]] << rr[er[54]], rr[er[54]] += (rr[er[6]] & er[44]) > er[45] ? er[46] : er[47]);
                  do {
                    Er(rr[er[15]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[54]] -= er[10])
                  } while (rr[er[54]] > er[6]);
                  rr[er[6]] = -er[0]
                } return rr[er[6]] > -er[0] && rr[er[15]].push((rr[er[53]] | rr[er[6]] << rr[er[54]]) & er[11]), vr(rr[er[15]])
          }

          function Wr(...rr) {
            return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Jr(kr[rr[er[2]]]) : br[rr[er[2]]]
          }
          Dr *= rr[er[20]][Wr(158) + Wr(159)]
        }
        let Tr = rr[er[20]][nr(160) + nr(161) + "ss"] * yr;
        if (yr < .3) {
          function Pr(...rr) {
            for (Er(rr[er[12]] = er[0], rr[er[115]] = '!w9&?%$@#v=/>_|,(x^*;4"0H5YzMgyFu]rIfTX[~lbOiNm2<3c{jSQUeko`RKE.n:Z6LVp18JBGPqhC+)WDA7tda}s', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[29]] = rr[er[20]].length, rr[er[50]] = [], rr[er[53]] = er[2], rr[er[54]] = er[2], rr[er[6]] = -er[0]), rr[er[10]] = er[2]; rr[er[10]] < rr[er[29]]; rr[er[10]]++)
              if (rr[-er[114]] = rr[er[115]].indexOf(rr[er[20]][rr[er[10]]]), rr[-er[114]] !== -er[0])
                if (rr[er[6]] < er[2]) rr[er[6]] = rr[-er[114]];
                else {
                  Er(rr[er[6]] += rr[-er[114]] * er[42], rr[er[53]] |= rr[er[6]] << rr[er[54]], rr[er[54]] += (rr[er[6]] & er[44]) > er[45] ? er[46] : er[47]);
                  do {
                    Er(rr[er[50]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[54]] -= er[10])
                  } while (rr[er[54]] > er[6]);
                  rr[er[6]] = -er[0]
                } return rr[er[6]] > -er[0] && rr[er[50]].push((rr[er[53]] | rr[er[6]] << rr[er[54]]) & er[11]), vr(rr[er[50]])
          }

          function or(...rr) {
            return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Pr(kr[rr[er[2]]]) : br[rr[er[2]]]
          }

          function Or(...rr) {
            Er(rr[er[12]] = er[2], rr[er[119]] = function(...rr) {
              for (Er(rr[er[12]] = er[0], rr[-er[116]] = er[2], rr[-er[117]] = {}, rr[er[29]] = er[2], rr[-er[118]] = er[2], rr[er[53]] = er[2], rr[er[54]] = rr[er[2]].length), rr[er[6]] = er[2]; rr[er[6]] < rr[er[54]]; rr[er[6]]++) {
                for (Er(rr[-er[117]] = {}, rr[er[29]] = er[2], rr[-er[118]] = er[0]), rr[-er[61]] = rr[er[6]] + er[0]; rr[-er[61]] < rr[er[54]]; rr[-er[61]]++) rr[er[2]][rr[er[6]]].x !== rr[er[2]][rr[-er[61]]].x || rr[er[2]][rr[er[6]]].y !== rr[er[2]][rr[-er[61]]].y ? (rr[er[2]][rr[er[6]]].y === rr[er[2]][rr[-er[61]]].y ? rr[er[53]] = Number.MAX_SAFE_INTEGER : rr[er[53]] = (rr[er[2]][rr[er[6]]].x - rr[er[2]][rr[-er[61]]].x) / (rr[er[2]][rr[er[6]]].y - rr[er[2]][rr[-er[61]]].y), rr[-er[117]][rr[er[53]]] || (rr[-er[117]][rr[er[53]]] = er[2]), Er(rr[-er[117]][rr[er[53]]]++, rr[er[29]] = Math.max(rr[er[29]], rr[-er[117]][rr[er[53]]]))) : rr[-er[118]]++;
                Er(rr[er[29]] += rr[-er[118]], rr[-er[116]] = Math.max(rr[-er[116]], rr[er[29]]))
              }
              return rr[-er[116]]
            }, console.log(rr[er[119]]))
          }
          or(162) + "V" in wr && Or(), Tr *= yr
        }
        if (Dr > Tr) {
          function Ar(...rr) {
            for (Er(rr[er[12]] = er[0], rr[er[28]] = '~AHtm=zJ_b>iMu@Bv+p^c}ryCSNPl*Y[UX&D{k"Tg?I,xa/F3L21sQEoe%w8:;qGf]`<0jK4Z$)#.Vd6(!59Rn7h|OW', rr[er[20]] = "" + (rr[er[2]] || ""), rr[er[4]] = rr[er[20]].length, rr[er[15]] = [], rr[er[53]] = er[2], rr[er[121]] = er[2], rr[er[31]] = -er[0]), rr[er[10]] = er[2]; rr[er[10]] < rr[er[4]]; rr[er[10]]++)
              if (rr[er[120]] = rr[er[28]].indexOf(rr[er[20]][rr[er[10]]]), rr[er[120]] !== -er[0])
                if (rr[er[31]] < er[2]) rr[er[31]] = rr[er[120]];
                else {
                  Er(rr[er[31]] += rr[er[120]] * er[42], rr[er[53]] |= rr[er[31]] << rr[er[121]], rr[er[121]] += (rr[er[31]] & er[44]) > er[45] ? er[46] : er[47]);
                  do {
                    Er(rr[er[15]].push(rr[er[53]] & er[11]), rr[er[53]] >>= er[10], rr[er[121]] -= er[10])
                  } while (rr[er[121]] > er[6]);
                  rr[er[31]] = -er[0]
                } return rr[er[31]] > -er[0] && rr[er[15]].push((rr[er[53]] | rr[er[31]] << rr[er[121]]) & er[11]), vr(rr[er[15]])
          }

          function dr(...rr) {
            return rr[er[12]] = er[0], typeof br[rr[er[2]]] === er[18] ? br[rr[er[2]]] = Ar(kr[rr[er[2]]]) : br[rr[er[2]]]
          }

          function Ir(...rr) {
            Er(rr[er[12]] = er[2], rr[er[28]] = function(Lr, tr) {
              var pr, sr = [];
              return Er(pr = Lr.length, Lr.sort(((rr, Lr) => rr - Lr)), rr[er[0]](sr, [], er[2], pr, Lr, tr)), sr
            }, rr[er[0]] = function(...Lr) {
              if (Er(Lr[er[12]] = er[8], Lr[er[28]] = er[92]), !(Lr[er[53]] < er[2])) {
                if (Lr[er[53]] === er[2]) return Lr[er[2]].push(Lr[er[0]]);
                for (Lr[er[6]] = Lr[er[20]]; Lr[er[6]] < Lr[er[29]] && !(Lr[er[15]][Lr[er[6]]] > Lr[er[53]]); Lr[er[6]]++) Lr[er[6]] > Lr[er[20]] && Lr[er[15]][Lr[er[6]]] === Lr[er[15]][Lr[er[6]] - er[0]] || Er(Lr[er[28]] = Array.from(Lr[er[0]]), Lr[er[28]].push(Lr[er[15]][Lr[er[6]]]), rr[er[0]](Lr[er[2]], Lr[er[28]], Lr[er[6]] + er[0], Lr[er[29]], Lr[er[15]], Lr[er[53]] - Lr[er[15]][Lr[er[6]]]))
              }
            }, console.log(rr[er[28]]))
          }
          dr(163) + "s" in wr && Ir(), Dr = Tr
        }
        Er(sr()[nr(164)](Rr, Rr, Dr), rr[er[15]][nr(er[112]) + nr(er[74])](Rr))
      }
      rr[er[15]][Lr(er[75]) + er[122]] = rr[er[20]][Lr(er[43]) + Lr(er[91]) + er[122]] * (Sr ? pr : Cr)
    }
  },
  39883: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      h: () => br
    });
    var pr = tr(39889),
      sr = tr(2203);
    const Kr = 2,
      Cr = 1,
      br = {
        JC: 1,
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

    function kr(rr, Lr, tr, br, kr, Sr, Rr) {
      if (kr.speed) return (0, pr.d)(Lr, tr, br, kr, Sr, Rr, rr), void(kr.ticksToReachMaxIdleFriction = Kr);
      const Nr = br.isOnGround(),
        yr = Lr.bloxd.getSyncedClientOptions(Lr.bloxd.getPlayerReader(tr)),
        qr = null === yr ? Lr.bloxd.getClientPredictedOption(tr, "groundFrictionScale") : yr.groundFrictionScale,
        Br = null === yr ? Lr.bloxd.getClientPredictedOption(tr, "airFrictionScale") : yr.airFrictionScale,
        ar = Nr ? qr : Br,
        er = Math.max(Cr, ar),
        Zr = kr.ticksToReachMaxIdleFriction / Kr,
        vr = (0, sr.y)(er, ar, Zr);
      Sr.friction = rr.standingFriction * ((null === yr ? Lr.bloxd.getClientPredictedOption(tr, "airMomentumConservation") : yr.airMomentumConservation) ? vr : ar), kr.ticksToReachMaxIdleFriction > 0 && kr.ticksToReachMaxIdleFriction--
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);