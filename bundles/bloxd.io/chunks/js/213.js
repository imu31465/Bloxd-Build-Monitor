export const id = 213;
export const ids = [213];
export const modules = {
  45774: (DD, JD, FD) => {
    var kD = {
      "./cape_cow_cream.png": 31336,
      "./cape_cow_normal.png": 31343,
      "./cape_creator_level1.png": 31348,
      "./cape_creator_level2.png": 31352,
      "./cape_creator_level3.png": 31361,
      "./cape_gift.png": 31369,
      "./cape_none.png": 31376,
      "./cape_pig.png": 31382,
      "./cape_sheep.png": 31387,
      "./cape_super.png": 31393,
      "./cape_super_inverted.png": 31397,
      "./cape_youtuber.png": 31402
    };

    function sD(DD) {
      var JD = UD(DD);
      return FD(JD)
    }

    function UD(DD) {
      if (!FD.o(kD, DD)) {
        var JD = new Error("Cannot find module '" + DD + "'");
        throw JD.code = "MODULE_NOT_FOUND", JD
      }
      return kD[DD]
    }
    sD.keys = function() {
      return Object.keys(kD)
    }, sD.resolve = UD, DD.exports = sD, sD.id = 45774
  },
  45764: (DD, JD, FD) => {
    function kD(DD) {
      return void 0 === DD ? void 0 : [DD[0], DD[1], DD[2]]
    }

    function sD(DD) {
      const JD = DD.particles;
      return {
        opts: {
          texture: JD.texture,
          capacity: JD.capacity,
          minLifeTime: JD.minLifeTime,
          maxLifeTime: JD.maxLifeTime,
          minSize: JD.minSize,
          maxSize: JD.maxSize,
          minEmitPower: JD.minEmitPower,
          maxEmitPower: JD.maxEmitPower,
          emitRate: JD.emitRate,
          gravity: kD(JD.gravity),
          dir1: kD(JD.dir1),
          dir2: kD(JD.dir2),
          colorGradients: JD.colorGradients,
          blendMode: JD.blendMode
        },
        half: [JD.width / 2, JD.height / 2, JD.depth / 2]
      }
    }
    FD.d(JD, {
      b: () => sD
    })
  },
  45762: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      f: () => zD,
      j: () => pD,
      n: () => tD
    });
    var kD = FD(132),
      sD = FD(2428),
      UD = FD(4716);
    const xD = {
        hat: {
          hat_0_0: 132,
          hat_0_1: 132,
          hat_0_2: 132,
          hat_0_3: 132,
          hat_0_4: 132,
          hat_0_5: 132,
          hat_0_6: 132,
          hat_13_0: 147,
          hat_13_1: 147,
          hat_13_2: 147,
          hat_13_3: 147,
          hat_13_4: 147,
          hat_13_5: 147,
          hat_13_6: 147,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 135,
          hat_15_1: 135,
          hat_15_2: 135,
          hat_15_3: 135,
          hat_15_4: 135,
          hat_15_5: 135,
          hat_15_6: 135,
          hat_17_0: 148,
          hat_17_1: 148,
          hat_17_2: 148,
          hat_17_3: 148,
          hat_17_4: 148,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_1_0: 133,
          hat_1_1: 133,
          hat_1_2: 133,
          hat_1_3: 133,
          hat_1_4: 133,
          hat_1_5: 133,
          hat_1_6: 133,
          hat_20_0: 132,
          hat_20_1: 132,
          hat_20_2: 132,
          hat_20_3: 132,
          hat_20_4: 132,
          hat_20_5: 132,
          hat_22_0: 138,
          hat_22_1: 138,
          hat_22_2: 138,
          hat_22_3: 138,
          hat_22_4: 138,
          hat_22_5: 138,
          hat_22_6: 138,
          hat_22_7: 138,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 140,
          hat_27_0: 183,
          hat_27_1: 183,
          hat_27_2: 183,
          hat_27_3: 183,
          hat_27_4: 183,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 155,
          hat_29_1: 155,
          hat_29_2: 155,
          hat_29_3: 155,
          hat_2_0: 133,
          hat_2_1: 133,
          hat_2_2: 133,
          hat_2_3: 133,
          hat_2_4: 133,
          hat_2_5: 133,
          hat_2_6: 133,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 132,
          hat_32: 142,
          hat_33: 147,
          hat_34: 135,
          hat_35: 151,
          hat_36: 170,
          hat_37: 150,
          hat_38: 168,
          hat_39: 164,
          hat_41: 144,
          hat_42: 162
        },
        head: {
          head_11_0: 140,
          head_11_1: 140,
          head_11_2: 140,
          head_11_3: 140,
          head_11_4: 140,
          head_11_5: 140,
          head_11_6: 140,
          head_15_0: 137,
          head_15_1: 137,
          head_15_2: 137,
          head_15_3: 137,
          head_15_4: 137,
          head_15_5: 137,
          head_21_0: 131,
          head_21_1: 131,
          head_21_2: 131,
          head_21_3: 131,
          head_21_4: 131
        }
      },
      dD = ["hat", "head"];
    class uD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = DD, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Tr = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(DD) {
        var JD;
        const {
          feet: FD,
          heading: kD,
          tuning: sD
        } = DD, UD = Math.min(Math.max(DD.dt, 0), .1), {
          pose: xD,
          Tr: dD,
          target: uD
        } = this;
        if (this.started && UD > 0) {
          const DD = Math.hypot(FD[0] - this.lastFeet[0], FD[1] - this.lastFeet[1], FD[2] - this.lastFeet[2]);
          this.speed += (DD / UD - this.speed) * Math.min(UD / .15, 1)
        }
        this.lastFeet[0] = FD[0], this.lastFeet[1] = FD[1], this.lastFeet[2] = FD[2];
        const zD = this.speed > .3;
        this.stillS = zD ? 0 : this.stillS + UD;
        const jD = this.stillS >= .6 && !this.tricking(sD) ? "perched" : "flying";
        "flying" === jD && "perched" === xD.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += UD, this.stepTrick(sD, "flying" === jD && zD && this.sinceTakeOffS >= .4, UD), xD.mode = jD, xD.moving = zD;
        const eD = Math.sin(kD),
          yD = Math.cos(kD);
        "perched" === jD ? (tD(uD, FD, sD.perchOffset, eD, yD), uD[1] += DD.headTopY - FD[1]) : (tD(uD, FD, sD.followOffset, eD, yD), uD[1] += pD(sD, DD.timeS));
        const {
          pos: hD
        } = xD, rD = Math.hypot(uD[0] - hD[0], uD[1] - hD[1], uD[2] - hD[2]);
        if (!this.started || rD > 8 || "perched" === jD && (this.perchLocked || rD < .05)) this.perchLocked = this.started && "perched" === jD, hD[0] = uD[0], hD[1] = uD[1], hD[2] = uD[2], dD[0] = dD[1] = dD[2] = 0;
        else {
          const DD = sD.followStiffness;
          for (let JD = 0; JD < 3; JD++) dD[JD] += (DD * DD * (uD[JD] - hD[JD]) - 2 * DD * dD[JD]) * UD, hD[JD] += dD[JD] * UD
        }
        const GD = kD + sD.yawOffset;
        var BD;
        return this.started ? xD.yaw += ((BD = GD - xD.yaw) - 2 * Math.PI * Math.round(BD / (2 * Math.PI))) * Math.min(8 * UD, 1) : xD.yaw = GD, this.started = !0, xD.seated = "perched" === jD && this.perchLocked, xD.clip = null === (JD = sD.clips) || void 0 === JD ? void 0 : JD[this.KJ(jD, sD)], xD
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(DD) {
        return void 0 !== DD.trick && this.trickS < DD.trick.lengthS
      }
      stepTrick(DD, JD, FD) {
        var kD;
        this.trickS += FD;
        const {
          trick: sD
        } = DD;
        sD && void 0 !== (null === (kD = DD.clips) || void 0 === kD ? void 0 : kD.trick) && JD && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(sD)), this.untilTrickS -= FD, this.untilTrickS <= 0 && !this.tricking(DD) && (this.trickS = 0, this.untilTrickS = this.trickGap(sD)))
      }
      trickGap(DD) {
        let {
          minGapS: JD,
          maxGapS: FD
        } = DD;
        return JD + (FD - JD) * this.random()
      }
      KJ(DD, JD) {
        return "perched" === DD ? this.perchLocked ? "perch" : "land" : this.tricking(JD) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function pD(DD, JD) {
      return DD.bobAmplitude * Math.sin(2 * Math.PI * DD.bobHz * JD)
    }

    function zD(DD, JD) {
      let FD = UD.f;
      for (const UD of dD) {
        const dD = DD[UD];
        if (void 0 === dD) continue;
        const uD = (0, kD.b)(xD[UD], dD);
        void 0 !== uD && uD > FD && !jD((0, kD.b)(sD.h[UD], dD), JD) && (FD = uD)
      }
      return (FD - UD.f) / 64
    }

    function jD(DD, JD) {
      var FD;
      const kD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.attachments) && void 0 !== FD ? FD : [];
      return kD.length > 0 && kD.every((DD => {
        var FD, kD;
        return null !== (FD = null === (kD = DD.hideOnArmourPartsEquip) || void 0 === kD ? void 0 : kD.some(JD)) && void 0 !== FD && FD
      }))
    }

    function tD(DD, JD, FD, kD, sD) {
      const [UD, xD, dD] = FD;
      DD[0] = JD[0] + UD * sD + dD * kD, DD[1] = JD[1] + xD, DD[2] = JD[2] - UD * kD + dD * sD
    }
  },
  44204: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      i: () => xD
    });
    var kD = FD(7582);
    const sD = "particle-",
      UD = new Set(kD.b);

    function xD(DD) {
      return UD.has(DD)
    }
  },
  12082: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      i: () => uD,
      l: () => dD
    });
    FD(22);
    var kD = FD(2705),
      sD = FD(1825),
      UD = FD(1812);
    const xD = DD => {
        var JD, FD;
        return (0, UD.j)() && null !== (JD = null === (FD = (0, sD.g)()) || void 0 === FD ? void 0 : FD.getGlyphForNoaAction(DD)) && void 0 !== JD ? JD : null
      },
      dD = "controllerGlyph:",
      uD = DD => DD.startsWith(dD);
    UD.d, kD.e, kD.d
  },
  45759: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      openCharacterPreview: () => TJ
    });
    var kD = FD(44858),
      sD = FD(3278),
      UD = FD(702),
      xD = FD(41788),
      dD = FD(2432),
      uD = FD(41799),
      pD = FD(43101),
      zD = FD(43382),
      jD = FD(44809),
      tD = FD(43682),
      eD = FD(43555),
      yD = FD(43680),
      hD = FD(43565),
      rD = FD(45712),
      GD = FD(44823),
      BD = FD(45667),
      LD = FD(44820),
      SD = FD(44947);
    FD(5541), FD(5544);
    new Set;
    FD(18), FD(6674), FD(5689);
    FD(121), FD(105), FD(27), FD(977), FD(773);

    function fD() {
      return Promise.all([FD.e(335), FD.e(403), FD.e(0)]).then((() => FD(66175)))
    }
    var nD = FD(44955),
      qD = FD(45762),
      ID = FD(45764),
      cD = FD(45240);
    var CD = FD(5913),
      ZD = FD(45123);
    const VD = [0, 1, 0];
    class bD {
      constructor(DD) {
        this.node = DD, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const JD of DD.getChildTransformNodes()) this.nodesByName.set(JD.name, JD), this.rests.set(JD.name, (0, ZD.f)(JD))
      }
      play(DD, JD) {
        const FD = this.clip(DD);
        FD && (FD.pose.pose(JD), (0, ZD.l)(FD.pose, FD.nodes))
      }
      clip(DD) {
        let JD = this.clips.get(DD);
        if (void 0 === JD) {
          const FD = (0, ZD.g)(DD, (DD => {
            var JD;
            return null !== (JD = this.rests.get(DD)) && void 0 !== JD ? JD : null
          }));
          JD = FD && {
            pose: FD,
            nodes: FD.boneNames.map((DD => this.nodesByName.get(DD)))
          }, this.clips.set(DD, JD)
        }
        return JD
      }
    }

    function TD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new tD.g(DD[0] * JD, DD[1] * JD, DD[2] * JD)
    }
    class iD {
      constructor(DD, JD) {
        this.OF = DD, this.scale = JD, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(DD) {
        var JD;
        this.petName = DD, null === (JD = this.shownPet) || void 0 === JD || JD.node.pI(!1), this.shownPet = null;
        const FD = (0, nD.i)(DD);
        if (!FD) return;
        let kD;
        try {
          kD = await this.petNode(FD.model)
        } catch {
          return
        }
        this.petName === DD && (kD.node.pI(!0), this.shownPet = kD)
      }
      setAura(DD) {
        const JD = (0, nD.f)(DD);
        return DD === this.auraName && JD === this.auraTuning || (this.auraName = DD, this.auraTuning = JD, this.auraDrawn = this.showAura(DD, JD)), this.auraDrawn
      }
      async showAura(DD, JD) {
        var FD, kD, sD;
        const UD = ++this.auraSeq;
        if (null === (FD = this.aura) || void 0 === FD || FD.dispose(!1), this.aura = null, !JD) return;
        const xD = await async function() {
          return (await fD()).createSceneParticleSystem
        }().catch((JD => (console.error(`Couldn't load the preview's particles for ${DD}:`, JD), null)));
        if (!xD || UD !== this.auraSeq) return;
        const {
          scale: dD
        } = this, {
          opts: uD,
          half: pD
        } = (0, ID.b)(JD), zD = xD(this.OF, `aura|${DD}`, uD.capacity), jD = this.particleTexture(JD.particles.texture);
        zD.texture = jD,
          function(DD, JD) {
            var FD;
            DD.blendMode = JD.blendMode, DD.minLifeTime = JD.minLifeTime, DD.maxLifeTime = JD.maxLifeTime, DD.minSize = JD.minSize, DD.maxSize = JD.maxSize, DD.minEmitPower = JD.minEmitPower, DD.maxEmitPower = JD.maxEmitPower;
            const kD = null !== (FD = JD.gravity) && void 0 !== FD ? FD : [0, 0, 0];
            DD.gravity = new tD.g(kD[0], kD[1], kD[2]);
            for (const sD of JD.colorGradients) DD.addColorGradient(sD.timeFraction, (0, cD.k)(sD.minColor), sD.maxColor ? (0, cD.k)(sD.maxColor) : void 0)
          }(zD, {
            ...uD,
            minSize: uD.minSize * dD,
            maxSize: uD.maxSize * dD,
            minEmitPower: uD.minEmitPower * dD,
            maxEmitPower: uD.maxEmitPower * dD,
            gravity: uD.gravity && [uD.gravity[0] * dD, uD.gravity[1] * dD, uD.gravity[2] * dD]
          }), zD.emitRate = uD.emitRate, zD.createBoxEmitter(TD(null !== (kD = uD.dir1) && void 0 !== kD ? kD : VD), TD(null !== (sD = uD.dir2) && void 0 !== sD ? sD : VD), TD(pD, -dD), TD(pD, dD));
        const [eD, yD, hD] = JD.offset;
        zD.emitter = new tD.g(eD * dD, (yD - 1) * dD, hD * dD), zD.start(), this.aura = zD;
        const rD = jD.mirror;
        rD.isReady() || rD.loadingError || await new Promise((JD => {
          rD.onLoadObservable.addOnce((() => {
            JD()
          })), rD.getInternalTexture().onErrorObservable.addOnce((FD => {
            let {
              message: kD
            } = FD;
            console.error(`Preview aura ${DD}'s texture failed to load: ${kD}`), JD()
          }))
        }))
      }
      writePose(DD) {
        var JD;
        if (!this.shownPet) return;
        const FD = (0, nD.i)(this.petName),
          {
            scale: kD
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, FD);
        const [sD, UD, xD] = FD.followOffset, {
          node: dD
        } = this.shownPet;
        dD.position.set(sD * kD, (UD + (0, qD.j)(FD, DD) - 1) * kD, xD * kD), dD.rotation.y = FD.yawOffset, dD.ij.JQ(FD.scale * kD), null !== (JD = FD.clips) && void 0 !== JD && JD.fly && this.shownPet.play(FD.clips.fly, DD)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(DD, JD) {
        var FD, kD, sD;
        const {
          node: UD
        } = DD;
        UD.position.JQ(0), UD.rotation.y = JD.yawOffset, UD.ij.JQ(1);
        const xD = null !== (FD = null === (kD = JD.clips) || void 0 === kD ? void 0 : kD.perch) && void 0 !== FD ? FD : null === (sD = JD.clips) || void 0 === sD ? void 0 : sD.fly;
        xD && DD.play(xD, 0);
        const {
          min: dD,
          max: uD
        } = UD.getHierarchyBoundingVectors(!0), pD = 2 * this.scale / (uD.y - dD.y);
        UD.ij.JQ(pD), UD.position.set(-(dD.x + uD.x) / 2 * pD, -(dD.y + uD.y) / 2 * pD, -(dD.z + uD.z) / 2 * pD)
      }
      petNode(DD) {
        let JD = this.petNodes.get(DD);
        return JD || (JD = (0, BD.c)(this.OF, DD, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((JD => {
          const FD = new LD.e(`pet|${DD}`, this.OF);
          FD.pI(!1);
          for (const DD of JD.rootNodes) DD.parent = FD, (0, BD.h)(DD, !0);
          return new bD(FD)
        }), (JD => {
          throw this.petNodes.delete(DD), console.error(`Failed to load preview pet ${DD}:`, JD), JD
        })), this.petNodes.set(DD, JD)), JD
      }
      particleTexture(DD) {
        let JD = this.particleTextures.get(DD);
        return JD || (JD = (0, SD.n)(this.OF, (0, CD.e)(DD)), this.particleTextures.set(DD, JD)), JD
      }
    }
    var mD = FD(43691),
      KD = FD(43704),
      ED = FD(43721);

    function YD(DD) {
      const JD = [],
        FD = [],
        kD = [],
        sD = [],
        UD = void 0 !== DD.width ? DD.width : void 0 !== DD.size ? DD.size : 1,
        xD = void 0 !== DD.height ? DD.height : void 0 !== DD.size ? DD.size : 1,
        dD = 0 === DD.sideOrientation ? 0 : DD.sideOrientation || KD.c.DEFAULTSIDE,
        uD = UD / 2,
        pD = xD / 2;
      FD.push(-uD, -pD, 0), kD.push(0, 0, -1), sD.push(0, ED.c ? 1 : 0), FD.push(uD, -pD, 0), kD.push(0, 0, -1), sD.push(1, ED.c ? 1 : 0), FD.push(uD, pD, 0), kD.push(0, 0, -1), sD.push(1, ED.c ? 0 : 1), FD.push(-uD, pD, 0), kD.push(0, 0, -1), sD.push(0, ED.c ? 0 : 1), JD.push(0), JD.push(1), JD.push(2), JD.push(0), JD.push(2), JD.push(3), KD.c._ComputeSides(dD, FD, JD, kD, sD, DD.frontUVs, DD.backUVs);
      const zD = new KD.c;
      return zD.indices = JD, zD.positions = FD, zD.normals = kD, zD.uvs = sD, zD
    }

    function MD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kD = new mD.b(DD, FD);
      JD.sideOrientation = mD.b._GetDefaultSideOrientation(JD.sideOrientation), kD._originalBuilderSideOrientation = JD.sideOrientation;
      return YD(JD).applyToMesh(kD, JD.updatable), JD.sourcePlane && (kD.translate(JD.sourcePlane.normal, -JD.sourcePlane.d), kD.setDirection(JD.sourcePlane.normal.scale(-1))), kD
    }
    let ND = !1;
    ND || (ND = !0, KD.c.CreatePlane = YD, mD.b.CreatePlane = (DD, JD, FD, kD, sD) => MD(DD, {
      size: JD,
      width: JD,
      height: JD,
      sideOrientation: sD,
      updatable: kD
    }, FD));
    var aD = FD(45748),
      RD = FD(45737),
      HD = FD(41240),
      oD = FD(41260),
      gD = FD(41337);
    FD(1447), FD(1495), FD(2852), FD(1801), FD(439);
    new WeakMap;
    FD(45349), FD(45750);
    FD(44925), FD(1508), FD(2719), FD(5916), FD(2686), FD(12082);
    FD(44204);
    FD(41253), FD(41267);
    Object.create(null), Object.create(null);
    const vD = .2 / 64;
    class PD {
      constructor(DD, JD) {
        this.scale = JD, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new aD.b("previewNametag", this.canvas, DD, !1, rD.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const FD = new hD.c("previewNametag", DD);
        FD.diffuseTexture = this.texture, FD.useAlphaFromDiffuseTexture = !0, FD.emissiveColor = yD.d.White(), FD.disableLighting = !0, this.plane = MD("previewNametag", {
          size: 1
        }, DD), this.plane.material = FD, this.plane.billboardMode = RD.d.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.pM = !1, this.plane.pI(!1)
      }
      set(DD) {
        var JD;
        if (DD !== this.shown) {
          if (this.shown = DD, null === (JD = this.stopRedrawing) || void 0 === JD || JD.call(this), this.stopRedrawing = null, null === DD || void 0 === DD || !DD.name) return this.heightPx = 0, void this.plane.pI(!1);
          gD.k.untilLoadedFor(DD.name).then((() => {
            this.shown === DD && (this.draw(DD), this.stopRedrawing = (0, gD.g)((() => {
              this.draw(DD)
            })))
          }))
        }
      }
      update(DD, JD) {
        if (0 === this.heightPx) return;
        const FD = -this.scale,
          kD = 2.2 + JD,
          sD = kD * this.scale + FD,
          UD = DD.position,
          xD = Math.hypot(UD.x, UD.y - sD, UD.z) / this.scale,
          dD = 2 * xD * Math.tan(DD.fov / 2) * DD.vG().getAspectRatio(DD),
          uD = Math.min(function(DD) {
            let JD = 0;
            return DD > 5 && (JD = .12 * Math.min(DD - 5, 15), DD > 20 && (JD += .01 * (DD - 20))), 1.4 + JD
          }(xD), .9 * dD / (vD * this.widthPx)),
          pD = uD * vD * this.heightPx;
        this.plane.position.set(0, FD + (kD + .5 * pD - .05) * this.scale, 0);
        const zD = uD * vD * this.scale;
        this.plane.ij.set(zD * this.widthPx, zD * this.heightPx, 1)
      }
      draw(DD) {
        const JD = (0, HD.c)(this.canvas),
          FD = (0, oD.c)({
            name: DD.name,
            ranks: DD.ranks,
            colour: DD.nameColour,
            mesh: !0
          }, JD, gD.s);
        if (null === FD) return this.heightPx = 0, void this.plane.pI(!1);
        this.texture.scaleTo(Math.ceil(2 * FD.width), Math.ceil(2 * FD.height)), JD.scale(2, 2), FD.draw(JD), this.texture.update(), this.widthPx = FD.width, this.heightPx = FD.height, this.plane.pI(!0)
      }
    }
    var lD = FD(132),
      OD = FD(4716);
    const QD = 2.2 - .05;
    class XD {
      constructor(DD, JD, FD) {
        this.camera = DD, this.scale = JD, this.pitch = FD, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(DD, JD) {
        this.worn.set(DD, JD), this.raise()
      }
      setFits(DD) {
        this.fits = DD, this.raise()
      }
      orbit(DD) {
        this.raiseTo(0), DD(), this.raise()
      }
      raise() {
        let DD = 0;
        for (const [FD, kD] of this.worn) {
          var JD;
          DD = Math.max(DD, null !== (JD = (0, lD.b)(OD.c[FD], kD)) && void 0 !== JD ? JD : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, DD / 64 + .1 - QD) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(DD) {
        const {
          fov: JD
        } = this.camera, FD = this.pitch, kD = DD => Math.cos(FD) + Math.sin(FD) * Math.tan(FD - Math.PI / 2 + DD), sD = (DD - this.applied) / (kD(JD / 2) - kD(-JD / 2));
        this.camera.radius += sD, this.camera.target.y -= sD * kD(-JD / 2), this.applied = DD
      }
    }
    var wD = FD(45653);
    const WD = (AD = 4, DJ = wD.o, AD / (8 * DJ));
    var AD, DJ;
    class JJ {
      constructor(DD, JD) {
        this.animator = DD, this.attachments = JD, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(DD) {
        DD !== this.walk && (this.release(), this.walk = DD, this.cycle = 0)
      }
      write(DD) {
        const {
          walk: JD,
          animator: FD
        } = this;
        null !== JD && (FD.isAnimationPlaying(uD.f.Emote) ? this.release() : (this.cycle = (this.cycle + DD * WD) % 1, JD.bodyPose(FD).apply(FD, JD.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(JD, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var FJ = FD(45255),
      kJ = FD(45660),
      sJ = (FD(45672), FD(43745), FD(45679), FD(4706)),
      UJ = FD(41205),
      xJ = FD(45769);
    let dJ, uJ, pJ, zJ, jJ, tJ, eJ, yJ, hJ, rJ, GJ, BJ, LJ, SJ;
    const fJ = 8.33,
      nJ = document.createElement("canvas");
    async function qJ() {
      await new Promise((DD => {
        setTimeout((() => {
          DD()
        }), 100)
      }))
    }
    nJ.classList.add("CharCustomisationPreviewCanvas");
    const IJ = {};

    function cJ(DD, JD) {
      if (!zJ) return;
      const xD = (0, sD.e)();
      if (xD.iK(!1), kD.e.Player.meshApi.updatePlayerCosmetic(xD.pY, eJ, DD, JD, !0), BJ.wear(DD, JD), "cape" === DD)
        if (JD === UD.f) jJ.pI(!1);
        else {
          jJ.pI(!0);
          jJ.material.diffuseTexture = new rD.c(FD(45774)(`./cape_${JD}.png`), jJ.pW(), {
            invertY: !1,
            samplingMode: rD.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== DD ? "pet" === DD ? IJ.pet = rJ.setPet(JD) : "aura" === DD ? IJ.aura = rJ.setAura(JD) : IJ[DD] = hJ.update(DD, JD) : SJ.set((0, FJ.d)(JD))
    }

    function CJ(DD, JD) {
      const [FD, kD] = (0, UJ.h)(DD, JD, window.devicePixelRatio);
      dJ.setSize(Math.max(FD, Math.floor(DD)), Math.max(kD, Math.floor(JD)))
    }
    let ZJ = 0;
    class VJ {
      constructor(DD, JD) {
        var FD;
        this.framing = JD, this.ready = LJ, this.dev = {
          canvas: () => nJ,
          captureFrame: DD => (0, xJ.e)((() => this.closed ? null : nJ), (DD => {
            const JD = pJ.onAfterRenderObservable.addOnce(DD);
            return () => {
              pJ.onAfterRenderObservable.remove(JD)
            }
          }), DD),
          isolateHead(DD) {
            const JD = tJ.getNodeNames(eJ);
            for (let FD = 0; FD < JD.length; FD++) "HeadMesh" !== JD[FD] && "__root__" !== JD[FD] && "TorsoNode" !== JD[FD] && tJ.setNodeEnabled(eJ, FD, !1);
            if (DD) {
              const DD = tJ.getNamedNode(eJ, "HeadMesh");
              tJ.setNodeDisableColorWrite(eJ, DD, !0, (DD => {
                const JD = new hD.c(`${DD.name}_depthOnly`, DD.pW());
                return JD.disableColorWrite = !0, JD
              }))
            }
            tJ.setPosition(eJ, 0, -12, 0), GJ.set(null), cJ("pet", "pet_none"), cJ("aura", "aura_none"), cJ("walk", "walk_none")
          },
          fitOutfit: DD => {
            BJ.setFits(DD && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const DD = tJ.getNodeNames(eJ).length;
            for (let JD = 0; JD < DD; JD++) tJ.setNodeEnabled(eJ, JD, !1);
            jJ.pI(!1), cJ("aura", "aura_none"), GJ.set(null), rJ.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (FD = GJ) || void 0 === FD || FD.set(null);
        const kD = DD.getBoundingClientRect();
        CJ(kD.width, kD.height), ZJ++, dJ.stopRenderLoop(), dJ.runRenderLoop((() => {
          var DD, JD, FD, kD, sD;
          const UD = dJ.getDeltaTime();
          null === (DD = SJ) || void 0 === DD || DD.write(UD), null === (JD = yJ) || void 0 === JD || JD.render(UD);
          const xD = performance.now() / 1e3;
          null === (FD = hJ) || void 0 === FD || FD.writePoses(xD), null === (kD = rJ) || void 0 === kD || kD.writePose(xD), null === (sD = GJ) || void 0 === sD || sD.update(uJ, BJ.rise), pJ.render()
        }))
      }
      isReady() {
        return !!zJ
      }
      setCosmetic(DD, JD) {
        cJ(DD, JD)
      }
      setArmour(DD) {}
      setParked(DD) {}
      setStill(DD) {}
      setNametag(DD) {
        var JD;
        null === (JD = GJ) || void 0 === JD || JD.set(DD)
      }
      playEmote(DD) {
        if (!yJ) return;
        if (!DD) return void yJ.stopAnimation(uD.f.Emote);
        const JD = (0, xD.h)((0, dD.k)(DD).animation);
        yJ.startAnimation(JD, uD.f.Emote, 0, dD.e)
      }
      async untilDrawn(DD) {
        if (await qJ(), "cape" === DD && jJ) {
          const DD = jJ.material,
            JD = null === DD || void 0 === DD ? void 0 : DD.diffuseTexture;
          JD && !JD.isReady() && (await new Promise((DD => {
            JD.onLoadObservable.addOnce((() => {
              DD()
            }))
          })), await qJ())
        }
        IJ[DD] && (await IJ[DD], await qJ()), await pJ.whenReadyAsync(), await new Promise((DD => {
          pJ.onAfterRenderObservable.addOnce((() => {
            DD()
          }))
        }))
      }
      setOrbit(DD) {
        bJ(DD)
      }
      resetCamera() {
        uJ.inertialAlphaOffset = 0, uJ.inertialBetaOffset = 0, uJ.inertialRadiusOffset = 0, this.setZoom(null), BJ.setFits("player" === this.framing), bJ(sJ.c[this.framing])
      }
      setZoom(DD) {
        var JD, FD;
        uJ.lowerRadiusLimit = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.min) && void 0 !== JD ? JD : null, uJ.upperRadiusLimit = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.max) && void 0 !== FD ? FD : null, null !== DD && bJ({
          yaw: uJ.alpha,
          pitch: uJ.beta,
          radius: DD.radius
        })
      }
      resize(DD, JD) {
        CJ(DD, JD)
      }
      close() {
        var DD;
        this.closed || (this.closed = !0, ZJ--, 0 === ZJ && (dJ.stopRenderLoop(), null === (DD = GJ) || void 0 === DD || DD.set(null)))
      }
    }

    function bJ(DD) {
      let {
        yaw: JD,
        pitch: FD,
        radius: kD,
        target: sD
      } = DD;
      BJ.orbit((() => {
        uJ.alpha = JD, uJ.beta = FD, kD && (uJ.radius = kD), sD && uJ.target.set(sD[0], sD[1], sD[2])
      }))
    }

    function TJ(DD, JD) {
      return DD.appendChild(nJ), dJ || function() {
        dJ = new pD.d(nJ, !0, {
          preserveDrawingBuffer: !0
        });
        const DD = (0, sD.e)();
        dJ.YH = DD.Kj.engine.YH, pJ = new zD.d(dJ), pJ.clearColor = new yD.f(0, 0, 0, 0), pJ.ambientColor = new yD.d(1, 1, 1), uJ = new jD.d("Qt", 0, 0, 1, tD.g.Zero(), pJ), uJ.attachControl(nJ, !0), uJ.panningSensibility = 0, BJ = new XD(uJ, fJ, sJ.c.player.pitch), LJ = (0, kD.n)("Player", pJ, !0).then((JD => {
          zJ = JD.meshApi, jJ = JD.capeMesh, tJ = DD.Kj.iH, eJ = (0, kD.h)("Player", fJ, !0, !0), tJ.setPosition(eJ, 0, -fJ, 0);
          const FD = tJ.getNamedNode(eJ, "BodyMesh");
          tJ.attachTransformNode(jJ, eJ, FD), tJ.set(eJ, "aOpacity", 1), tJ.G9(eJ, "aOpacity", 1), hJ = new BD.b(pJ, tJ, eJ), rJ = new iD(pJ, fJ), GJ = new PD(pJ, fJ), yJ = new GD.e, yJ.ot = DD, yJ.thinInstMgr = tJ, yJ.ZH = eJ, yJ.WH = tJ.vY(eJ, 0), yJ.modelLifeformType = "Player", yJ.nodeNameAliases = (0, kJ.c)("Player").nodeNameAliases, SJ = new JJ(yJ, hJ);
          const sD = jJ.zW().boundingBox;
          jJ.position.y = ((24 - sD.maximum.y + sD.minimum.y) / 2 - 1 / 32) / fJ, jJ.position.z = -1 / fJ, jJ.rotationQuaternion = null;
          const UD = Math.PI / 18,
            xD = sD.maximum.y / fJ;
          jJ.rotation.x = UD;
          const dD = Math.cos(UD),
            uD = Math.sin(UD);
          jJ.position.y += xD * (1 - dD) + 0 * uD, jJ.position.z -= xD * uD + 0 * (1 - dD);
          const pD = new hD.c("capeMaterial", jJ.pW());
          jJ.material = pD;
          const zD = new yD.d(1, 1, 1);
          pD.diffuseColor = new yD.d, pD.specularColor = new yD.d, pD.emissiveColor = new yD.d, pD.ambientColor = new yD.d, zD.scaleToRef(.43, pD.diffuseColor), zD.scaleToRef(1.75, pD.ambientColor), pD.freeze();
          const jD = new eD.b("light", new tD.g(-.1, 1, -.3), pJ);
          jD.diffuse = new yD.d(1, 1, 1), jD.specular = new yD.d(1, 1, 1), jD.groundColor = new yD.d(.5, .5, .5)
        }))
      }(), new VJ(DD, JD)
    }
  },
  41240: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
      const kD = document.createElement("canvas");
      return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
    }

    function sD(DD, JD) {
      return DD.getContext("2d", JD)
    }
    FD.d(JD, {
      c: () => sD,
      f: () => kD
    })
  },
  45769: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      return new Promise((kD => {
        const sD = setTimeout((() => {
            UD(), kD(null)
          }), FD),
          UD = JD((() => {
            clearTimeout(sD);
            const JD = DD();
            kD(null === JD ? null : function(DD) {
              if (0 === DD.width || 0 === DD.height) return null;
              const JD = document.createElement("canvas");
              JD.width = DD.width, JD.height = DD.height;
              const FD = JD.getContext("2d");
              return FD ? (FD.drawImage(DD, 0, 0), JD) : null
            }(JD))
          }))
      }))
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  41205: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      h: () => UD
    });
    const kD = 4e5,
      sD = 2;

    function UD(DD, JD, FD) {
      let [UD, xD] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [DD, JD], dD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kD, uD = Math.min(Number.isFinite(FD) && FD > 0 ? FD : 1, sD);
      const pD = Math.max(0, UD, DD) * Math.max(0, xD, JD) * uD * uD;
      return pD > dD && (uD *= Math.sqrt(dD / pD)), [Math.max(1, Math.floor(Math.max(0, DD) * uD)), Math.max(1, Math.floor(Math.max(0, JD) * uD))]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);