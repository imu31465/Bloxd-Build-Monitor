export const id = 206;
export const ids = [206];
export const modules = {
  44799: (YY, QY, bY) => {
    function lY(YY) {
      return void 0 === YY ? void 0 : [YY[0], YY[1], YY[2]]
    }

    function HY(YY) {
      const QY = YY.particles;
      return {
        opts: {
          texture: QY.texture,
          capacity: QY.capacity,
          minLifeTime: QY.minLifeTime,
          maxLifeTime: QY.maxLifeTime,
          minSize: QY.minSize,
          maxSize: QY.maxSize,
          minEmitPower: QY.minEmitPower,
          maxEmitPower: QY.maxEmitPower,
          emitRate: QY.emitRate,
          gravity: lY(QY.gravity),
          dir1: lY(QY.dir1),
          dir2: lY(QY.dir2),
          colorGradients: QY.colorGradients,
          blendMode: QY.blendMode
        },
        half: [QY.width / 2, QY.height / 2, QY.depth / 2]
      }
    }
    bY.d(QY, {
      d: () => HY
    })
  },
  44797: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      e: () => lY
    });
    const lY = 130,
      HY = {
        hat: {
          hat_0_0: 141,
          hat_0_1: 141,
          hat_0_2: 141,
          hat_0_3: 141,
          hat_0_4: 141,
          hat_0_5: 141,
          hat_0_6: 141,
          hat_13_0: 148,
          hat_13_1: 148,
          hat_13_2: 148,
          hat_13_3: 148,
          hat_13_4: 148,
          hat_13_5: 148,
          hat_13_6: 148,
          hat_14_0: 170,
          hat_14_1: 170,
          hat_14_2: 170,
          hat_14_3: 170,
          hat_14_4: 170,
          hat_14_5: 170,
          hat_14_6: 170,
          hat_15_0: 137,
          hat_15_1: 137,
          hat_15_2: 137,
          hat_15_3: 137,
          hat_15_4: 137,
          hat_15_5: 137,
          hat_15_6: 137,
          hat_16_0: 138,
          hat_16_1: 138,
          hat_16_2: 138,
          hat_16_3: 138,
          hat_16_4: 138,
          hat_16_5: 138,
          hat_17_0: 164,
          hat_17_1: 164,
          hat_17_2: 164,
          hat_17_3: 164,
          hat_17_4: 164,
          hat_18_0: 131,
          hat_18_1: 131,
          hat_18_2: 131,
          hat_18_3: 131,
          hat_18_4: 131,
          hat_18_5: 131,
          hat_19_0: 150,
          hat_19_1: 150,
          hat_19_2: 150,
          hat_19_3: 150,
          hat_19_4: 150,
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
          hat_22_0: 139,
          hat_22_1: 139,
          hat_22_2: 139,
          hat_22_3: 139,
          hat_22_4: 139,
          hat_22_5: 139,
          hat_22_6: 139,
          hat_22_7: 139,
          hat_23_0: 160,
          hat_24_0: 136,
          hat_24_1: 136,
          hat_24_2: 136,
          hat_25_0: 136,
          hat_25_1: 136,
          hat_25_2: 136,
          hat_26_0: 147,
          hat_27_0: 199,
          hat_27_1: 199,
          hat_27_2: 199,
          hat_27_3: 199,
          hat_27_4: 199,
          hat_28_0: 161,
          hat_28_1: 161,
          hat_28_2: 161,
          hat_29_0: 161,
          hat_29_1: 161,
          hat_29_2: 161,
          hat_29_3: 161,
          hat_2_0: 134,
          hat_2_1: 134,
          hat_2_2: 134,
          hat_2_3: 134,
          hat_2_4: 134,
          hat_2_5: 134,
          hat_2_6: 134,
          hat_30_0: 172,
          hat_30_1: 172,
          hat_30_2: 172,
          hat_31: 142,
          hat_32: 154,
          hat_33: 154,
          hat_34: 153,
          hat_35: 151,
          hat_36: 170,
          hat_37: 151,
          hat_38: 168,
          hat_39: 172,
          hat_40: 141,
          hat_41: 144,
          hat_42: 162
        },
        head: {
          head_10_0: 139,
          head_10_1: 139,
          head_10_2: 139,
          head_10_3: 139,
          head_10_4: 139,
          head_10_5: 139,
          head_10_6: 139,
          head_11_0: 156,
          head_11_1: 156,
          head_11_2: 156,
          head_11_3: 156,
          head_11_4: 156,
          head_11_5: 156,
          head_11_6: 156,
          head_14_0: 141,
          head_14_1: 141,
          head_14_2: 141,
          head_14_3: 141,
          head_14_4: 141,
          head_14_5: 141,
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
          head_21_4: 131,
          head_26: 137
        },
        back: {
          back_11: 135
        }
      }
  },
  44789: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      g: () => pY,
      j: () => yY,
      n: () => fY
    });
    var lY = bY(139),
      HY = bY(3148),
      vY = bY(44797);
    const qY = {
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
      BY = ["hat", "head"];
    class VY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = YY, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.kF = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(YY) {
        var QY;
        const {
          feet: bY,
          heading: lY,
          tuning: HY
        } = YY, vY = Math.min(Math.max(YY.dt, 0), .1), {
          pose: qY,
          kF: BY,
          target: VY
        } = this;
        if (this.started && vY > 0) {
          const YY = Math.hypot(bY[0] - this.lastFeet[0], bY[1] - this.lastFeet[1], bY[2] - this.lastFeet[2]);
          this.speed += (YY / vY - this.speed) * Math.min(vY / .15, 1)
        }
        this.lastFeet[0] = bY[0], this.lastFeet[1] = bY[1], this.lastFeet[2] = bY[2];
        const pY = this.speed > .3;
        this.stillS = pY ? 0 : this.stillS + vY;
        const ZY = this.stillS >= .6 && !this.tricking(HY) ? "perched" : "flying";
        "flying" === ZY && "perched" === qY.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += vY, this.stepTrick(HY, "flying" === ZY && pY && this.sinceTakeOffS >= .4, vY), qY.mode = ZY, qY.moving = pY;
        const CY = Math.sin(lY),
          oY = Math.cos(lY);
        "perched" === ZY ? (fY(VY, bY, HY.perchOffset, CY, oY), VY[1] += YY.headTopY - bY[1]) : (fY(VY, bY, HY.followOffset, CY, oY), VY[1] += yY(HY, YY.timeS));
        const {
          pos: FY
        } = qY, xY = Math.hypot(VY[0] - FY[0], VY[1] - FY[1], VY[2] - FY[2]);
        if (!this.started || xY > 8 || "perched" === ZY && (this.perchLocked || xY < .05)) this.perchLocked = this.started && "perched" === ZY, FY[0] = VY[0], FY[1] = VY[1], FY[2] = VY[2], BY[0] = BY[1] = BY[2] = 0;
        else {
          const YY = HY.followStiffness;
          for (let QY = 0; QY < 3; QY++) BY[QY] += (YY * YY * (VY[QY] - FY[QY]) - 2 * YY * BY[QY]) * vY, FY[QY] += BY[QY] * vY
        }
        const KY = lY + HY.yawOffset;
        var eY;
        return this.started ? qY.yaw += ((eY = KY - qY.yaw) - 2 * Math.PI * Math.round(eY / (2 * Math.PI))) * Math.min(8 * vY, 1) : qY.yaw = KY, this.started = !0, qY.seated = "perched" === ZY && this.perchLocked, qY.clip = null === (QY = HY.clips) || void 0 === QY ? void 0 : QY[this.iv(ZY, HY)], qY
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(YY) {
        return void 0 !== YY.trick && this.trickS < YY.trick.lengthS
      }
      stepTrick(YY, QY, bY) {
        var lY;
        this.trickS += bY;
        const {
          trick: HY
        } = YY;
        HY && void 0 !== (null === (lY = YY.clips) || void 0 === lY ? void 0 : lY.trick) && QY && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(HY)), this.untilTrickS -= bY, this.untilTrickS <= 0 && !this.tricking(YY) && (this.trickS = 0, this.untilTrickS = this.trickGap(HY)))
      }
      trickGap(YY) {
        let {
          minGapS: QY,
          maxGapS: bY
        } = YY;
        return QY + (bY - QY) * this.random()
      }
      iv(YY, QY) {
        return "perched" === YY ? this.perchLocked ? "perch" : "land" : this.tricking(QY) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function yY(YY, QY) {
      return YY.bobAmplitude * Math.sin(2 * Math.PI * YY.bobHz * QY)
    }

    function pY(YY, QY) {
      let bY = vY.e;
      for (const vY of BY) {
        const BY = YY[vY];
        if (void 0 === BY) continue;
        const VY = (0, lY.e)(qY[vY], BY);
        void 0 !== VY && VY > bY && !ZY((0, lY.e)(HY.f[vY], BY), QY) && (bY = VY)
      }
      return (bY - vY.e) / 64
    }

    function ZY(YY, QY) {
      var bY;
      const lY = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.attachments) && void 0 !== bY ? bY : [];
      return lY.length > 0 && lY.every((YY => {
        var bY, lY;
        return null !== (bY = null === (lY = YY.hideOnArmourPartsEquip) || void 0 === lY ? void 0 : lY.some(QY)) && void 0 !== bY && bY
      }))
    }

    function fY(YY, QY, bY, lY, HY) {
      const [vY, qY, BY] = bY;
      YY[0] = QY[0] + vY * HY + BY * lY, YY[1] = QY[1] + qY, YY[2] = QY[2] - vY * lY + BY * HY
    }
  },
  43508: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY,
      g: () => qY
    });
    var lY = bY(7501);
    const HY = "particle-",
      vY = new Set(lY.b);

    function qY(YY) {
      return vY.has(YY)
    }
  },
  11978: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      e: () => VY,
      f: () => BY
    });
    bY(18);
    var lY = bY(2540),
      HY = bY(1853),
      vY = bY(1843);
    const qY = YY => {
        var QY, bY;
        return (0, vY.k)() && null !== (QY = null === (bY = (0, HY.e)()) || void 0 === bY ? void 0 : bY.getGlyphForNoaAction(YY)) && void 0 !== QY ? QY : null
      },
      BY = "controllerGlyph:",
      VY = YY => YY.startsWith(BY);
    vY.e, lY.f, lY.d
  },
  44786: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      openCharacterPreview: () => dQ
    });
    var lY = bY(43867),
      HY = bY(3213),
      vY = bY(717),
      qY = bY(41388),
      BY = bY(3152),
      VY = bY(41402),
      yY = bY(42412),
      pY = bY(42690),
      ZY = bY(43811),
      fY = bY(42996),
      CY = bY(42880),
      oY = bY(42991),
      FY = bY(42889),
      xY = bY(44745),
      KY = bY(43829),
      eY = bY(44717),
      DY = bY(43822),
      GY = bY(43940);
    bY(5457), bY(5466);
    new Set;
    bY(16), bY(6599), bY(5615);
    bY(118), bY(105), bY(29), bY(1021), bY(789);

    function AY() {
      return Promise.all([bY.e(321), bY.e(390), bY.e(0)]).then((() => bY(65494)))
    }
    var LY = bY(43953),
      mY = bY(44789),
      PY = bY(44799),
      rY = bY(44262);
    var jY = bY(5796),
      cY = bY(44129);
    const hY = [0, 1, 0];
    class wY {
      constructor(YY) {
        this.node = YY, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
        for (const QY of YY.getChildTransformNodes()) this.nodesByName.set(QY.name, QY), this.rests.set(QY.name, (0, cY.c)(QY))
      }
      play(YY, QY) {
        const bY = this.clip(YY);
        bY && (bY.pose.pose(QY), (0, cY.i)(bY.pose, bY.nodes))
      }
      clip(YY) {
        let QY = this.clips.get(YY);
        if (void 0 === QY) {
          const bY = (0, cY.d)(YY, (YY => {
            var QY;
            return null !== (QY = this.rests.get(YY)) && void 0 !== QY ? QY : null
          }));
          QY = bY && {
            pose: bY,
            nodes: bY.boneNames.map((YY => this.nodesByName.get(YY)))
          }, this.clips.set(YY, QY)
        }
        return QY
      }
    }

    function dY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return new fY.l(YY[0] * QY, YY[1] * QY, YY[2] * QY)
    }
    class gY {
      constructor(YY, QY) {
        this.KB = YY, this.scale = QY, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promise.resolve()
      }
      async setPet(YY) {
        var QY;
        this.petName = YY, null === (QY = this.shownPet) || void 0 === QY || QY.node.sG(!1), this.shownPet = null;
        const bY = (0, LY.f)(YY);
        if (!bY) return;
        let lY;
        try {
          lY = await this.petNode(bY.model)
        } catch {
          return
        }
        this.petName === YY && (lY.node.sG(!0), this.shownPet = lY)
      }
      setAura(YY) {
        const QY = (0, LY.e)(YY);
        return YY === this.auraName && QY === this.auraTuning || (this.auraName = YY, this.auraTuning = QY, this.auraDrawn = this.showAura(YY, QY)), this.auraDrawn
      }
      async showAura(YY, QY) {
        var bY, lY, HY;
        const vY = ++this.auraSeq;
        if (null === (bY = this.aura) || void 0 === bY || bY.dispose(!1), this.aura = null, !QY) return;
        const qY = await async function() {
          return (await AY()).createSceneParticleSystem
        }().catch((QY => (console.error(`Couldn't load the preview's particles for ${YY}:`, QY), null)));
        if (!qY || vY !== this.auraSeq) return;
        const {
          scale: BY
        } = this, {
          opts: VY,
          half: yY
        } = (0, PY.d)(QY), pY = qY(this.KB, `aura|${YY}`, VY.capacity), ZY = this.particleTexture(QY.particles.texture);
        pY.texture = ZY,
          function(YY, QY) {
            var bY;
            YY.blendMode = QY.blendMode, YY.minLifeTime = QY.minLifeTime, YY.maxLifeTime = QY.maxLifeTime, YY.minSize = QY.minSize, YY.maxSize = QY.maxSize, YY.minEmitPower = QY.minEmitPower, YY.maxEmitPower = QY.maxEmitPower;
            const lY = null !== (bY = QY.gravity) && void 0 !== bY ? bY : [0, 0, 0];
            YY.gravity = new fY.l(lY[0], lY[1], lY[2]);
            for (const HY of QY.colorGradients) YY.addColorGradient(HY.timeFraction, (0, rY.k)(HY.minColor), HY.maxColor ? (0, rY.k)(HY.maxColor) : void 0)
          }(pY, {
            ...VY,
            minSize: VY.minSize * BY,
            maxSize: VY.maxSize * BY,
            minEmitPower: VY.minEmitPower * BY,
            maxEmitPower: VY.maxEmitPower * BY,
            gravity: VY.gravity && [VY.gravity[0] * BY, VY.gravity[1] * BY, VY.gravity[2] * BY]
          }), pY.emitRate = VY.emitRate, pY.createBoxEmitter(dY(null !== (lY = VY.dir1) && void 0 !== lY ? lY : hY), dY(null !== (HY = VY.dir2) && void 0 !== HY ? HY : hY), dY(yY, -BY), dY(yY, BY));
        const [CY, oY, FY] = QY.offset;
        pY.emitter = new fY.l(CY * BY, (oY - 1) * BY, FY * BY), pY.start(), this.aura = pY;
        const xY = ZY.mirror;
        xY.isReady() || xY.loadingError || await new Promise((QY => {
          xY.onLoadObservable.addOnce((() => {
            QY()
          })), xY.getInternalTexture().onErrorObservable.addOnce((bY => {
            let {
              message: lY
            } = bY;
            console.error(`Preview aura ${YY}'s texture failed to load: ${lY}`), QY()
          }))
        }))
      }
      writePose(YY) {
        var QY;
        if (!this.shownPet) return;
        const bY = (0, LY.f)(this.petName),
          {
            scale: lY
          } = this;
        if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, bY);
        const [HY, vY, qY] = bY.followOffset, {
          node: BY
        } = this.shownPet;
        BY.position.set(HY * lY, (vY + (0, mY.j)(bY, YY) - 1) * lY, qY * lY), BY.rotation.y = bY.yawOffset, BY.KZ.W8(bY.scale * lY), null !== (QY = bY.clips) && void 0 !== QY && QY.fly && this.shownPet.play(bY.clips.fly, YY)
      }
      isolatePet() {
        this.petIsolated = !0
      }
      writeIsolatedPose(YY, QY) {
        var bY, lY, HY;
        const {
          node: vY
        } = YY;
        vY.position.W8(0), vY.rotation.y = QY.yawOffset, vY.KZ.W8(1);
        const qY = null !== (bY = null === (lY = QY.clips) || void 0 === lY ? void 0 : lY.perch) && void 0 !== bY ? bY : null === (HY = QY.clips) || void 0 === HY ? void 0 : HY.fly;
        qY && YY.play(qY, 0);
        const {
          min: BY,
          max: VY
        } = vY.getHierarchyBoundingVectors(!0), yY = 2 * this.scale / (VY.y - BY.y);
        vY.KZ.W8(yY), vY.position.set(-(BY.x + VY.x) / 2 * yY, -(BY.y + VY.y) / 2 * yY, -(BY.z + VY.z) / 2 * yY)
      }
      petNode(YY) {
        let QY = this.petNodes.get(YY);
        return QY || (QY = (0, eY.e)(this.KB, YY, void 0, {
          keepTransforms: !0,
          backFaceCulling: !0
        }).then((QY => {
          const bY = new DY.d(`pet|${YY}`, this.KB);
          bY.sG(!1);
          for (const YY of QY.rootNodes) YY.parent = bY, (0, eY.j)(YY, !0);
          return new wY(bY)
        }), (QY => {
          throw this.petNodes.delete(YY), console.error(`Failed to load preview pet ${YY}:`, QY), QY
        })), this.petNodes.set(YY, QY)), QY
      }
      particleTexture(YY) {
        let QY = this.particleTextures.get(YY);
        return QY || (QY = (0, GY.h)(this.KB, (0, jY.f)(YY)), this.particleTextures.set(YY, QY)), QY
      }
    }
    var zY = bY(43003),
      iY = bY(43015),
      uY = bY(43031);

    function OY(YY) {
      const QY = [],
        bY = [],
        lY = [],
        HY = [],
        vY = void 0 !== YY.width ? YY.width : void 0 !== YY.size ? YY.size : 1,
        qY = void 0 !== YY.height ? YY.height : void 0 !== YY.size ? YY.size : 1,
        BY = 0 === YY.sideOrientation ? 0 : YY.sideOrientation || iY.b.DEFAULTSIDE,
        VY = vY / 2,
        yY = qY / 2;
      bY.push(-VY, -yY, 0), lY.push(0, 0, -1), HY.push(0, uY.c ? 1 : 0), bY.push(VY, -yY, 0), lY.push(0, 0, -1), HY.push(1, uY.c ? 1 : 0), bY.push(VY, yY, 0), lY.push(0, 0, -1), HY.push(1, uY.c ? 0 : 1), bY.push(-VY, yY, 0), lY.push(0, 0, -1), HY.push(0, uY.c ? 0 : 1), QY.push(0), QY.push(1), QY.push(2), QY.push(0), QY.push(2), QY.push(3), iY.b._ComputeSides(BY, bY, QY, lY, HY, YY.frontUVs, YY.backUVs);
      const pY = new iY.b;
      return pY.indices = QY, pY.positions = bY, pY.normals = lY, pY.uvs = HY, pY
    }

    function WY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const lY = new zY.d(YY, bY);
      QY.sideOrientation = zY.d._GetDefaultSideOrientation(QY.sideOrientation), lY._originalBuilderSideOrientation = QY.sideOrientation;
      return OY(QY).applyToMesh(lY, QY.updatable), QY.sourcePlane && (lY.translate(QY.sourcePlane.normal, -QY.sourcePlane.d), lY.setDirection(QY.sourcePlane.normal.scale(-1))), lY
    }
    let tY = !1;
    tY || (tY = !0, iY.b.CreatePlane = OY, zY.d.CreatePlane = (YY, QY, bY, lY, HY) => WY(YY, {
      size: QY,
      width: QY,
      height: QY,
      sideOrientation: HY,
      updatable: lY
    }, bY));
    var EY = bY(44778),
      UY = bY(44768),
      NY = bY(40885),
      IY = bY(40898),
      sY = bY(40951);
    bY(1517), bY(1561), bY(2696), bY(1827), bY(457);
    new WeakMap;
    bY(44424), bY(44781);
    bY(43928), bY(1574), bY(2553), bY(5805), bY(2520), bY(11978);
    bY(43508);
    bY(40895), bY(40901);
    Object.create(null), Object.create(null);
    const nY = .2 / 64;
    class MY {
      constructor(YY, QY) {
        this.scale = QY, this.plane = void 0, this.canvas = document.createElement("canvas"), this.texture = void 0, this.widthPx = 0, this.heightPx = 0, this.shown = null, this.stopRedrawing = null, this.texture = new EY.e("previewNametag", this.canvas, YY, !1, xY.c.BILINEAR_SAMPLINGMODE), this.texture.hasAlpha = !0, this.texture.update(), this.texture.isBlocking = !1;
        const bY = new FY.c("previewNametag", YY);
        bY.diffuseTexture = this.texture, bY.useAlphaFromDiffuseTexture = !0, bY.emissiveColor = oY.d.White(), bY.disableLighting = !0, this.plane = WY("previewNametag", {
          size: 1
        }, YY), this.plane.material = bY, this.plane.billboardMode = UY.c.BILLBOARDMODE_ALL, this.plane.renderingGroupId = 1, this.plane.rT = !1, this.plane.sG(!1)
      }
      set(YY) {
        var QY;
        if (YY !== this.shown) {
          if (this.shown = YY, null === (QY = this.stopRedrawing) || void 0 === QY || QY.call(this), this.stopRedrawing = null, null === YY || void 0 === YY || !YY.name) return this.heightPx = 0, void this.plane.sG(!1);
          sY.j.untilLoadedFor(YY.name).then((() => {
            this.shown === YY && (this.draw(YY), this.stopRedrawing = (0, sY.f)((() => {
              this.draw(YY)
            })))
          }))
        }
      }
      update(YY, QY) {
        if (0 === this.heightPx) return;
        const bY = -this.scale,
          lY = 2.2 + QY,
          HY = lY * this.scale + bY,
          vY = YY.position,
          qY = Math.hypot(vY.x, vY.y - HY, vY.z) / this.scale,
          BY = 2 * qY * Math.tan(YY.fov / 2) * YY.GK().getAspectRatio(YY),
          VY = Math.min(function(YY) {
            let QY = 0;
            return YY > 5 && (QY = .12 * Math.min(YY - 5, 15), YY > 20 && (QY += .01 * (YY - 20))), 1.4 + QY
          }(qY), .9 * BY / (nY * this.widthPx)),
          yY = VY * nY * this.heightPx;
        this.plane.position.set(0, bY + (lY + .5 * yY - .05) * this.scale, 0);
        const pY = VY * nY * this.scale;
        this.plane.KZ.set(pY * this.widthPx, pY * this.heightPx, 1)
      }
      draw(YY) {
        const QY = (0, NY.b)(this.canvas),
          bY = (0, IY.d)({
            name: YY.name,
            ranks: YY.ranks,
            colour: YY.nameColour,
            mesh: !0
          }, QY, sY.o);
        if (null === bY) return this.heightPx = 0, void this.plane.sG(!1);
        this.texture.scaleTo(Math.ceil(2 * bY.width), Math.ceil(2 * bY.height)), QY.scale(2, 2), bY.draw(QY), this.texture.update(), this.widthPx = bY.width, this.heightPx = bY.height, this.plane.sG(!0)
      }
    }
    var aY = bY(139),
      XY = bY(44797);
    const TY = 2.2 - .05;
    class RY {
      constructor(YY, QY, bY) {
        this.camera = YY, this.scale = QY, this.pitch = bY, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
      }
      get rise() {
        return this.nametagRise
      }
      wear(YY, QY) {
        this.worn.set(YY, QY), this.raise()
      }
      setFits(YY) {
        this.fits = YY, this.raise()
      }
      orbit(YY) {
        this.raiseTo(0), YY(), this.raise()
      }
      raise() {
        let YY = 0;
        for (const [bY, lY] of this.worn) {
          var QY;
          YY = Math.max(YY, null !== (QY = (0, aY.e)(XY.d[bY], lY)) && void 0 !== QY ? QY : 0)
        }
        this.nametagRise = this.fits ? Math.max(0, YY / 64 + .1 - TY) : 0, this.raiseTo(this.nametagRise * this.scale)
      }
      raiseTo(YY) {
        const {
          fov: QY
        } = this.camera, bY = this.pitch, lY = YY => Math.cos(bY) + Math.sin(bY) * Math.tan(bY - Math.PI / 2 + YY), HY = (YY - this.applied) / (lY(QY / 2) - lY(-QY / 2));
        this.camera.radius += HY, this.camera.target.y -= HY * lY(-QY / 2), this.applied = YY
      }
    }
    var SY = bY(44702);
    const JY = (kY = 4, YQ = SY.l, kY / (8 * YQ));
    var kY, YQ;
    class QQ {
      constructor(YY, QY) {
        this.animator = YY, this.attachments = QY, this.walk = null, this.cycle = 0, this.shown = !1
      }
      set(YY) {
        YY !== this.walk && (this.release(), this.walk = YY, this.cycle = 0)
      }
      write(YY) {
        const {
          walk: QY,
          animator: bY
        } = this;
        null !== QY && (bY.isAnimationPlaying(VY.g.Emote) ? this.release() : (this.cycle = (this.cycle + YY * JY) % 1, QY.bodyPose(bY).apply(bY, QY.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(QY, this.cycle, 1), this.shown = !0))
      }
      release() {
        null !== this.walk && this.shown && (this.walk.bodyPose(this.animator).release(this.animator, !0), this.attachments.writeWalk(this.walk, 0, 0), this.shown = !1)
      }
    }
    var bQ = bY(44294),
      lQ = bY(44712),
      HQ = (bY(44719), bY(43059), bY(44726), bY(38525)),
      vQ = bY(40844),
      qQ = bY(44807);
    let BQ, VQ, yQ, pQ, ZQ, fQ, CQ, oQ, FQ, xQ, KQ, eQ, DQ, GQ;
    const AQ = 8.33,
      LQ = document.createElement("canvas");
    async function mQ() {
      await new Promise((YY => {
        setTimeout((() => {
          YY()
        }), 100)
      }))
    }
    LQ.classList.add("CharCustomisationPreviewCanvas");
    const PQ = {};

    function rQ(YY, QY) {
      if (!pQ) return;
      const qY = (0, HY.d)();
      if (qY.pN(!1), lY.d.Player.meshApi.updatePlayerCosmetic(qY.pM, CQ, YY, QY, !0), eQ.wear(YY, QY), "cape" === YY)
        if (QY === vY.i) ZQ.sG(!1);
        else {
          ZQ.sG(!0);
          ZQ.material.diffuseTexture = new xY.c(bY(44813)(`./cape_${QY}.png`), ZQ.F_(), {
            invertY: !1,
            samplingMode: xY.c.NEAREST_NEAREST_MIPLINEAR
          })
        }
      "walk" !== YY ? "pet" === YY ? PQ.pet = xQ.setPet(QY) : "aura" === YY ? PQ.aura = xQ.setAura(QY) : PQ[YY] = FQ.update(YY, QY) : GQ.set((0, bQ.b)(QY))
    }

    function jQ(YY, QY) {
      const [bY, lY] = (0, vQ.f)(YY, QY, window.devicePixelRatio);
      BQ.setSize(Math.max(bY, Math.floor(YY)), Math.max(lY, Math.floor(QY)))
    }
    let cQ = 0;
    class hQ {
      constructor(YY, QY) {
        var bY;
        this.framing = QY, this.ready = DQ, this.dev = {
          canvas: () => LQ,
          captureFrame: YY => (0, qQ.d)((() => this.closed ? null : LQ), (YY => {
            const QY = yQ.onAfterRenderObservable.addOnce(YY);
            return () => {
              yQ.onAfterRenderObservable.remove(QY)
            }
          }), YY),
          isolateHead(YY) {
            const QY = fQ.getNodeNames(CQ);
            for (let bY = 0; bY < QY.length; bY++) "HeadMesh" !== QY[bY] && "__root__" !== QY[bY] && "TorsoNode" !== QY[bY] && fQ.setNodeEnabled(CQ, bY, !1);
            if (YY) {
              const YY = fQ.getNamedNode(CQ, "HeadMesh");
              fQ.setNodeDisableColorWrite(CQ, YY, !0, (YY => {
                const QY = new FY.c(`${YY.name}_depthOnly`, YY.F_());
                return QY.disableColorWrite = !0, QY
              }))
            }
            fQ.setPosition(CQ, 0, -12, 0), KQ.set(null), rQ("pet", "pet_none"), rQ("aura", "aura_none"), rQ("walk", "walk_none")
          },
          fitOutfit: YY => {
            eQ.setFits(YY && "player" === this.framing)
          },
          drawAt() {
            console.warn("drawAt: the wasm client's character preview only")
          },
          isolatePet() {
            const YY = fQ.getNodeNames(CQ).length;
            for (let QY = 0; QY < YY; QY++) fQ.setNodeEnabled(CQ, QY, !1);
            ZQ.sG(!1), rQ("aura", "aura_none"), KQ.set(null), xQ.isolatePet()
          }
        }, this.closed = !1, this.resetCamera(), null === (bY = KQ) || void 0 === bY || bY.set(null);
        const lY = YY.getBoundingClientRect();
        jQ(lY.width, lY.height), cQ++, BQ.stopRenderLoop(), BQ.runRenderLoop((() => {
          var YY, QY, bY, lY, HY;
          const vY = BQ.getDeltaTime();
          null === (YY = GQ) || void 0 === YY || YY.write(vY), null === (QY = oQ) || void 0 === QY || QY.render(vY);
          const qY = performance.now() / 1e3;
          null === (bY = FQ) || void 0 === bY || bY.writePoses(qY), null === (lY = xQ) || void 0 === lY || lY.writePose(qY), null === (HY = KQ) || void 0 === HY || HY.update(VQ, eQ.rise), yQ.render()
        }))
      }
      isReady() {
        return !!pQ
      }
      setCosmetic(YY, QY) {
        rQ(YY, QY)
      }
      setArmour(YY) {}
      setParked(YY) {}
      setStill(YY) {}
      setNametag(YY) {
        var QY;
        null === (QY = KQ) || void 0 === QY || QY.set(YY)
      }
      playEmote(YY) {
        if (!oQ) return;
        if (!YY) return void oQ.stopAnimation(VY.g.Emote);
        const QY = (0, qY.h)((0, BY.g)(YY).animation);
        oQ.startAnimation(QY, VY.g.Emote, 0, BY.b)
      }
      async untilDrawn(YY) {
        if (await mQ(), "cape" === YY && ZQ) {
          const YY = ZQ.material,
            QY = null === YY || void 0 === YY ? void 0 : YY.diffuseTexture;
          QY && !QY.isReady() && (await new Promise((YY => {
            QY.onLoadObservable.addOnce((() => {
              YY()
            }))
          })), await mQ())
        }
        PQ[YY] && (await PQ[YY], await mQ()), await yQ.whenReadyAsync(), await new Promise((YY => {
          yQ.onAfterRenderObservable.addOnce((() => {
            YY()
          }))
        }))
      }
      setOrbit(YY) {
        wQ(YY)
      }
      resetCamera() {
        VQ.inertialAlphaOffset = 0, VQ.inertialBetaOffset = 0, VQ.inertialRadiusOffset = 0, this.setZoom(null), eQ.setFits("player" === this.framing), wQ(HQ.b[this.framing])
      }
      setZoom(YY) {
        var QY, bY;
        VQ.lowerRadiusLimit = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.min) && void 0 !== QY ? QY : null, VQ.upperRadiusLimit = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.max) && void 0 !== bY ? bY : null, null !== YY && wQ({
          yaw: VQ.alpha,
          pitch: VQ.beta,
          radius: YY.radius
        })
      }
      resize(YY, QY) {
        jQ(YY, QY)
      }
      close() {
        var YY;
        this.closed || (this.closed = !0, cQ--, 0 === cQ && (BQ.stopRenderLoop(), null === (YY = KQ) || void 0 === YY || YY.set(null)))
      }
    }

    function wQ(YY) {
      let {
        yaw: QY,
        pitch: bY,
        radius: lY,
        target: HY
      } = YY;
      eQ.orbit((() => {
        VQ.alpha = QY, VQ.beta = bY, lY && (VQ.radius = lY), HY && VQ.target.set(HY[0], HY[1], HY[2])
      }))
    }

    function dQ(YY, QY) {
      return YY.appendChild(LQ), BQ || function() {
        BQ = new yY.c(LQ, !0, {
          preserveDrawingBuffer: !0
        });
        const YY = (0, HY.d)();
        BQ.B3 = YY.DZ.engine.B3, yQ = new pY.e(BQ), yQ.clearColor = new oY.g(0, 0, 0, 0), yQ.ambientColor = new oY.d(1, 1, 1), VQ = new ZY.d("Wf", 0, 0, 1, fY.l.Zero(), yQ), VQ.attachControl(LQ, !0), VQ.panningSensibility = 0, eQ = new RY(VQ, AQ, HQ.b.player.pitch), DQ = (0, lY.q)("Player", yQ, !0).then((QY => {
          pQ = QY.meshApi, ZQ = QY.capeMesh, fQ = YY.DZ.O4, CQ = (0, lY.g)("Player", AQ, !0, !0), fQ.setPosition(CQ, 0, -AQ, 0);
          const bY = fQ.getNamedNode(CQ, "BodyMesh");
          fQ.attachTransformNode(ZQ, CQ, bY), fQ.set(CQ, "aOpacity", 1), fQ.i_(CQ, "aOpacity", 1), FQ = new eY.d(yQ, fQ, CQ), xQ = new gY(yQ, AQ), KQ = new MY(yQ, AQ), oQ = new KY.e, oQ.hf = YY, oQ.thinInstMgr = fQ, oQ.K4 = CQ, oQ.J3 = fQ.eT(CQ, 0), oQ.modelLifeformType = "Player", oQ.nodeNameAliases = (0, lQ.d)("Player").nodeNameAliases, GQ = new QQ(oQ, FQ);
          const HY = ZQ.x_().boundingBox;
          ZQ.position.y = ((24 - HY.maximum.y + HY.minimum.y) / 2 - 1 / 32) / AQ, ZQ.position.z = -1 / AQ, ZQ.rotationQuaternion = null;
          const vY = Math.PI / 18,
            qY = HY.maximum.y / AQ;
          ZQ.rotation.x = vY;
          const BY = Math.cos(vY),
            VY = Math.sin(vY);
          ZQ.position.y += qY * (1 - BY) + 0 * VY, ZQ.position.z -= qY * VY + 0 * (1 - BY);
          const yY = new FY.c("capeMaterial", ZQ.F_());
          ZQ.material = yY;
          const pY = new oY.d(1, 1, 1);
          yY.diffuseColor = new oY.d, yY.specularColor = new oY.d, yY.emissiveColor = new oY.d, yY.ambientColor = new oY.d, pY.scaleToRef(.43, yY.diffuseColor), pY.scaleToRef(1.75, yY.ambientColor), yY.freeze();
          const ZY = new CY.c("light", new fY.l(-.1, 1, -.3), yQ);
          ZY.diffuse = new oY.d(1, 1, 1), ZY.specular = new oY.d(1, 1, 1), ZY.groundColor = new oY.d(.5, .5, .5)
        }))
      }(), new hQ(YY, QY)
    }
  },
  40885: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(YY, QY).getContext("2d", bY);
      const lY = document.createElement("canvas");
      return lY.width = YY, lY.height = QY, lY.getContext("2d", bY)
    }

    function HY(YY, QY) {
      return YY.getContext("2d", QY)
    }
    bY.d(QY, {
      b: () => HY,
      e: () => lY
    })
  },
  44807: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      return new Promise((lY => {
        const HY = setTimeout((() => {
            vY(), lY(null)
          }), bY),
          vY = QY((() => {
            clearTimeout(HY);
            const QY = YY();
            lY(null === QY ? null : function(YY) {
              if (0 === YY.width || 0 === YY.height) return null;
              const QY = document.createElement("canvas");
              QY.width = YY.width, QY.height = YY.height;
              const bY = QY.getContext("2d");
              return bY ? (bY.drawImage(YY, 0, 0), QY) : null
            }(QY))
          }))
      }))
    }
    bY.d(QY, {
      d: () => lY
    })
  },
  40844: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY,
      f: () => vY
    });
    const lY = 4e5,
      HY = 2;

    function vY(YY, QY, bY) {
      let [vY, qY] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [YY, QY], BY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lY, VY = Math.min(Number.isFinite(bY) && bY > 0 ? bY : 1, HY);
      const yY = Math.max(0, vY, YY) * Math.max(0, qY, QY) * VY * VY;
      return yY > BY && (VY *= Math.sqrt(BY / yY)), [Math.max(1, Math.floor(Math.max(0, YY) * VY)), Math.max(1, Math.floor(Math.max(0, QY) * VY))]
    }
  },
  44813: (YY, QY, bY) => {
    var lY = {
      "./cape_cow_cream.png": 31146,
      "./cape_cow_normal.png": 31154,
      "./cape_creator_level1.png": 31160,
      "./cape_creator_level2.png": 31162,
      "./cape_creator_level3.png": 31164,
      "./cape_gift.png": 31172,
      "./cape_none.png": 31177,
      "./cape_pig.png": 31184,
      "./cape_sheep.png": 31190,
      "./cape_super.png": 31195,
      "./cape_super_inverted.png": 31204,
      "./cape_youtuber.png": 31208
    };

    function HY(YY) {
      var QY = vY(YY);
      return bY(QY)
    }

    function vY(YY) {
      if (!bY.o(lY, YY)) {
        var QY = new Error("Cannot find module '" + YY + "'");
        throw QY.code = "MODULE_NOT_FOUND", QY
      }
      return lY[YY]
    }
    HY.keys = function() {
      return Object.keys(lY)
    }, HY.resolve = vY, YY.exports = HY, HY.id = 44813
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);