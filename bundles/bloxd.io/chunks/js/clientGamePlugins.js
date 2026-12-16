export const id = 37;
export const ids = [37];
export const modules = {
  46072: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      g: () => pI,
      k: () => MI,
      m: () => rI,
      p: () => EI,
      s: () => gI,
      w: () => wI
    });
    const pI = 1.001,
      rI = .501,
      mI = .025,
      EI = .75,
      gI = .375,
      wI = 1 - (1 - EI) / (1 - gI);
    const MI = .08,
      uI = 4;

    function xI() {
      const II = rI,
        JI = mI,
        iI = II - JI / 2,
        pI = (2 * II - 2 * JI) / (2 * uI - 1),
        EI = [];
      for (const rI of [-iI, iI])
        for (const mI of [-iI, iI])
          for (let iI = 0; iI < uI; iI++) {
            const gI = -II + JI + pI * (2 * iI + .5);
            EI.push([pI, JI, JI, gI, rI, mI]), EI.push([JI, pI, JI, rI, gI, mI]), EI.push([JI, JI, pI, rI, mI, gI])
          }
      for (const rI of [-iI, iI])
        for (const II of [-iI, iI])
          for (const pI of [-iI, iI]) EI.push([JI, JI, JI, rI, II, pI]);
      return EI
    }
  },
  46243: (II, JI, iI) => {
    function pI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function rI(II) {
      const JI = II.particles;
      return {
        opts: {
          texture: JI.texture,
          capacity: JI.capacity,
          minLifeTime: JI.minLifeTime,
          maxLifeTime: JI.maxLifeTime,
          minSize: JI.minSize,
          maxSize: JI.maxSize,
          minEmitPower: JI.minEmitPower,
          maxEmitPower: JI.maxEmitPower,
          emitRate: JI.emitRate,
          gravity: pI(JI.gravity),
          dir1: pI(JI.dir1),
          dir2: pI(JI.dir2),
          colorGradients: JI.colorGradients,
          blendMode: JI.blendMode
        },
        half: [JI.width / 2, JI.height / 2, JI.depth / 2]
      }
    }
    iI.d(JI, {
      e: () => rI
    })
  },
  46241: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      f: () => uI,
      i: () => MI,
      m: () => kI
    });
    var pI = iI(139),
      rI = iI(3366),
      mI = iI(5e3);
    const EI = {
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
      gI = ["hat", "head"];
    class wI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = II, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.xL = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(II) {
        var JI;
        const {
          feet: iI,
          heading: pI,
          tuning: rI
        } = II, mI = Math.min(Math.max(II.dt, 0), .1), {
          pose: EI,
          xL: gI,
          target: wI
        } = this;
        if (this.started && mI > 0) {
          const II = Math.hypot(iI[0] - this.lastFeet[0], iI[1] - this.lastFeet[1], iI[2] - this.lastFeet[2]);
          this.speed += (II / mI - this.speed) * Math.min(mI / .15, 1)
        }
        this.lastFeet[0] = iI[0], this.lastFeet[1] = iI[1], this.lastFeet[2] = iI[2];
        const uI = this.speed > .3;
        this.stillS = uI ? 0 : this.stillS + mI;
        const xI = this.stillS >= .6 && !this.tricking(rI) ? "perched" : "flying";
        "flying" === xI && "perched" === EI.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += mI, this.stepTrick(rI, "flying" === xI && uI && this.sinceTakeOffS >= .4, mI), EI.mode = xI, EI.moving = uI;
        const eI = Math.sin(pI),
          PI = Math.cos(pI);
        "perched" === xI ? (kI(wI, iI, rI.perchOffset, eI, PI), wI[1] += II.headTopY - iI[1]) : (kI(wI, iI, rI.followOffset, eI, PI), wI[1] += MI(rI, II.timeS));
        const {
          pos: DI
        } = EI, LI = Math.hypot(wI[0] - DI[0], wI[1] - DI[1], wI[2] - DI[2]);
        if (!this.started || LI > 8 || "perched" === xI && (this.perchLocked || LI < .05)) this.perchLocked = this.started && "perched" === xI, DI[0] = wI[0], DI[1] = wI[1], DI[2] = wI[2], gI[0] = gI[1] = gI[2] = 0;
        else {
          const II = rI.followStiffness;
          for (let JI = 0; JI < 3; JI++) gI[JI] += (II * II * (wI[JI] - DI[JI]) - 2 * II * gI[JI]) * mI, DI[JI] += gI[JI] * mI
        }
        const XI = pI + rI.yawOffset;
        var HI;
        return this.started ? EI.yaw += ((HI = XI - EI.yaw) - 2 * Math.PI * Math.round(HI / (2 * Math.PI))) * Math.min(8 * mI, 1) : EI.yaw = XI, this.started = !0, EI.seated = "perched" === xI && this.perchLocked, EI.clip = null === (JI = rI.clips) || void 0 === JI ? void 0 : JI[this.Di(xI, rI)], EI
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(II) {
        return void 0 !== II.trick && this.trickS < II.trick.lengthS
      }
      stepTrick(II, JI, iI) {
        var pI;
        this.trickS += iI;
        const {
          trick: rI
        } = II;
        rI && void 0 !== (null === (pI = II.clips) || void 0 === pI ? void 0 : pI.trick) && JI && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(rI)), this.untilTrickS -= iI, this.untilTrickS <= 0 && !this.tricking(II) && (this.trickS = 0, this.untilTrickS = this.trickGap(rI)))
      }
      trickGap(II) {
        let {
          minGapS: JI,
          maxGapS: iI
        } = II;
        return JI + (iI - JI) * this.random()
      }
      Di(II, JI) {
        return "perched" === II ? this.perchLocked ? "perch" : "land" : this.tricking(JI) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function MI(II, JI) {
      return II.bobAmplitude * Math.sin(2 * Math.PI * II.bobHz * JI)
    }

    function uI(II, JI) {
      let iI = mI.f;
      for (const mI of gI) {
        const gI = II[mI];
        if (void 0 === gI) continue;
        const wI = (0, pI.b)(EI[mI], gI);
        void 0 !== wI && wI > iI && !xI((0, pI.b)(rI.e[mI], gI), JI) && (iI = wI)
      }
      return (iI - mI.f) / 64
    }

    function xI(II, JI) {
      var iI;
      const pI = null !== (iI = null === II || void 0 === II ? void 0 : II.attachments) && void 0 !== iI ? iI : [];
      return pI.length > 0 && pI.every((II => {
        var iI, pI;
        return null !== (iI = null === (pI = II.hideOnArmourPartsEquip) || void 0 === pI ? void 0 : pI.some(JI)) && void 0 !== iI && iI
      }))
    }

    function kI(II, JI, iI, pI, rI) {
      const [mI, EI, gI] = iI;
      II[0] = JI[0] + mI * rI + gI * pI, II[1] = JI[1] + EI, II[2] = JI[2] - mI * pI + gI * rI
    }
  },
  7923: (II, JI, iI) => {
    iI.d(JI, {
      b: () => uI,
      e: () => xI
    });
    var pI = iI(7927),
      rI = iI(12);
    const mI = .25,
      EI = .85,
      gI = .02,
      wI = .01;

    function MI(II, JI, iI, pI, rI, mI, gI) {
      const {
        waveform: wI,
        pitchHz: MI,
        attackMs: uI,
        releaseMs: xI,
        lowpassHz: kI
      } = iI, eI = rI + pI.durationMs / 1e3, PI = MI * 2 ** (pI.semitones / 12), DI = II.createOscillator();
      DI.type = wI, DI.frequency.setValueAtTime(PI, rI), DI.frequency.exponentialRampToValueAtTime(PI * 2 ** (pI.glideSemitones / 12), eI);
      const LI = rI + Math.min(uI, pI.durationMs) / 1e3,
        XI = II.createGain();
      XI.gain.setValueAtTime(0, rI), XI.gain.linearRampToValueAtTime(mI, LI), XI.gain.linearRampToValueAtTime(mI * EI, Math.max(LI, eI - xI / 1e3)), XI.gain.linearRampToValueAtTime(0, eI);
      const HI = [DI];
      if (null !== kI) {
        const JI = II.createBiquadFilter();
        JI.type = "lowpass", JI.frequency.value = kI, HI.push(JI)
      }
      HI.push(XI, JI);
      for (let EI = 1; EI < HI.length; EI++) HI[EI - 1].connect(HI[EI]);
      return DI.onended = () => {
        for (const II of HI.slice(0, -1)) II.disconnect();
        gI()
      }, DI.start(rI), DI.stop(eI), DI
    }

    function uI(II, JI, iI, pI, rI, EI) {
      if (0 === pI.length) return EI(), () => {};
      const uI = mI * iI.volume * rI,
        xI = II.createGain();
      xI.connect(JI);
      const kI = II.currentTime + gI,
        eI = new Set;
      for (const mI of pI) {
        const JI = MI(II, xI, iI, mI, kI + mI.atMs / 1e3, uI * mI.level, (() => {
          eI.delete(JI), 0 === eI.size && (xI.disconnect(), EI())
        }));
        eI.add(JI)
      }
      return () => {
        const JI = II.currentTime;
        xI.gain.setTargetAtTime(0, JI, wI);
        for (const II of eI) try {
          II.stop(JI + 5 * wI)
        } catch {}
      }
    }

    function xI(II, JI) {
      var iI;
      const mI = pI.Howler.ctx,
        EI = pI.Howler.masterGain;
      if (!mI || !EI || !rI.d.get("soundOnFromAd")) return () => {};
      const gI = pI.Howler;
      return null === (iI = gI._autoResume) || void 0 === iI || iI.call(gI), uI(mI, EI, II, JI, rI.d.get("soundVolume"), (() => {
        var II;
        null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
      }))
    }
  },
  66745: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      closeClientGame: () => FJ,
      createDefaultClientPlugins: () => CJ
    });
    var pI = iI(468);

    function rI() {
      let II;
      return {
        onCreate(JI) {
          II = JI
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(JI, iI, rI, mI, EI, gI) {
          var wI, MI;
          if ("Iron Chest" !== II.getMetaInfo(EI).rootName) return;
          if (!II.hasEffect(JI, "Thief")) return;
          const uI = II.getBlockData(iI, rI, mI);
          return II.getPlayerDbId(JI) !== (null === uI || void 0 === uI || null === (wI = uI.persisted) || void 0 === wI || null === (MI = wI.shared) || void 0 === MI ? void 0 : MI.ownerDbId) ? (II.sendMessage(JI, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: pI.D.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var mI = iI(4034),
      EI = iI(813);
    const gI = 8.4,
      wI = 1e-4,
      MI = .15,
      uI = .04,
      xI = [.12, .04, .12],
      kI = 26,
      eI = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: wI,
        maxLifeTime: wI,
        minSize: .55,
        maxSize: .55,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [255, 255, 255, 1]
        }, {
          timeFraction: 1,
          minColor: [0, 0, 0, 1]
        }],
        blendMode: mI.f.Standard
      },
      PI = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: kI,
        gravity: [0, .3, 0],
        dir1: [-.3, .3, -.3],
        dir2: [.3, .7, .3],
        colorGradients: [{
          timeFraction: 0,
          minColor: [216.75, 242.25, 255, 1]
        }, {
          timeFraction: .4,
          minColor: [216.75, 242.25, 255, .9]
        }, {
          timeFraction: 1,
          minColor: [178.5, 229.5, 255, 0]
        }],
        blendMode: mI.f.Standard
      },
      DI = [0, 0, 0],
      LI = [0, 0, 0];

    function XI(II) {
      const JI = new Map;
      let iI = null;

      function pI(II) {
        var JI, iI;
        null === (JI = II.bubbles) || void 0 === JI || JI.stop(), null === (iI = II.fish) || void 0 === iI || iI.stop()
      }

      function rI(iI) {
        if (!iI.readDrawnPosition(II, LI)) {
          for (const II of JI.values()) {
            var pI;
            null === (pI = II.bubbles) || void 0 === pI || pI.setEmitRate(0)
          }
          return
        }
        const rI = performance.now();
        for (const [II, EI] of JI) {
          var mI;
          if (null === (mI = EI.bubbles) || void 0 === mI || mI.setEmitRate(0), !iI.readDrawnPosition(II, DI)) continue;
          if (!((DI[0] - LI[0]) ** 2 + (DI[1] - LI[1]) ** 2 + (DI[2] - LI[2]) ** 2 < 900)) continue;
          const JI = Math.max(0, EI.biteAt - rI),
            pI = EI.approachDurationMs > 0 ? Math.min(1, 1 - JI / EI.approachDurationMs) : 1,
            wI = (EI.approachDurationMs - JI) / 1e3,
            XI = EI.phase + .25 * Math.sin(1.7 * wI + EI.phase),
            HI = Math.min(EI.approachDurationMs / 3e3 * 2.8, gI) * (1 - pI) * (1 + .15 * Math.sin(2.1 * wI + EI.phase)),
            qI = Math.min(1, 4 * (1 - pI)),
            hI = (.45 * Math.sin(4.1 * wI + EI.phase) + .18 * Math.sin(9.7 * wI + 2 * EI.phase)) * qI,
            ZI = DI[0] + Math.cos(XI) * HI - Math.sin(XI) * hI,
            KI = Math.ceil(EI.surfaceY),
            yI = DI[2] + Math.sin(XI) * HI + Math.cos(XI) * hI,
            {
              fishAt: cI,
              bubblesAt: nI
            } = EI;
          cI[0] = nI[0] = ZI, cI[1] = KI + MI, nI[1] = KI + uI, cI[2] = nI[2] = yI, EI.fish ??= iI.createParticles(eI, {
            pos: cI
          }), EI.fish.moveTo(cI), EI.fish.emit(1), EI.bubbles ??= iI.createParticles(PI, {
            pos: nI,
            half: xI
          }), EI.bubbles.moveTo(nI), EI.bubbles.setEmitRate(kI + 32 * (.5 + .5 * Math.sin(9 * wI + EI.phase)) ** 4 + 13 * pI)
        }
      }
      return {
        onCreate(II) {
          iI = II
        },
        onAfterRender() {
          iI && rI(iI)
        },
        onClose() {
          for (const II of JI.values()) pI(II);
          JI.clear(), iI = null
        },
        onReceivedMessageFromServer(II, iI) {
          if (II !== EI.z) return;
          const {
            hookId: rI,
            waiting: mI
          } = iI;
          if (mI) JI.has(rI) || JI.set(rI, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + mI.remainingMs,
            approachDurationMs: mI.durationMs,
            surfaceY: mI.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const II = JI.get(rI);
            II && pI(II), JI.delete(rI)
          }
        }
      }
    }
    var HI = iI(7923),
      qI = iI(7915);

    function hI(II) {
      let JI, iI = null,
        pI = null;
      const rI = () => {
        var II;
        null === (II = pI) || void 0 === II || II(), pI = null
      };
      return {
        onCreate(pI) {
          JI = pI, iI = JI.getClientOption(II, "dialogue")
        },
        onAfterRender() {
          if (!JI) return;
          const mI = JI.getClientOption(II, "dialogue");
          if (mI === iI) return;
          if (iI = mI, rI(), !mI || !1 === mI.animateIn) return;
          const {
            plan: EI,
            synth: gI
          } = (0, qI.e)(mI);
          gI && (pI = (0, HI.e)(gI, EI.blips))
        },
        onClose: rI
      }
    }
    var ZI = iI(66752);
    const KI = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      yI = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      cI = [0, 1, 2, 0, 2, 3];

    function nI(II, JI, iI) {
      var pI;
      let [rI, mI, EI] = JI;
      if (II.hasPackModel("Furnace")) return null;
      const gI = ((null !== (pI = II.getMetaInfo(iI).rot) && void 0 !== pI ? pI : 1) - 1) * Math.PI / 2,
        wI = Math.PI + gI,
        MI = Math.cos(wI),
        uI = Math.sin(wI),
        xI = [];
      for (const [PI, DI] of KI) xI.push(PI * MI, DI, -PI * uI);
      const kI = {
          positions: xI,
          indices: cI,
          uvs: yI
        },
        eI = [rI + .5 + .51 * Math.sin(gI), mI + .375, EI + .5 + .51 * Math.cos(gI)];
      return II.createGameMesh(kI, {
        kind: "furnaceFire"
      }, eI)
    }

    function CI(II) {
      return Math.floor(II / 200) % 3
    }

    function FI(II, JI, iI) {
      II.setGameMesh(JI, {
        uvOffset: [0, iI / 3]
      })
    }
    const NI = [.12, .025, .12],
      AI = [{
        style: {
          colours: [
            [176, 176, 182],
            [128, 128, 134]
          ],
          alpha: .6,
          size: [.18, .32],
          life: [1.6, 2.6],
          power: [.5, .8],
          lift: .12,
          spread: .12,
          count: 6,
          blendMode: mI.f.Standard,
          soft: !0
        },
        perSecond: 7
      }, {
        style: {
          colours: [
            [255, 190, 80],
            [255, 110, 35]
          ],
          alpha: 1,
          size: [.04, .07],
          life: [.6, 1.1],
          power: [1, 1.8],
          lift: -.6,
          spread: .35,
          count: 10,
          blendMode: mI.f.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class VI {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(II, JI) {
        const iI = II.getBlockId(JI[0], JI[1], JI[2]);
        if ("Furnace" !== II.getMetaInfo(iI).rootName) return;
        const pI = performance.now();
        let rI = this.smokes.find((II => II.pos[0] === JI[0] && II.pos[1] === JI[1] && II.pos[2] === JI[2] && II.XE === iI));
        if (rI || (rI = {
            pos: [JI[0], JI[1], JI[2]],
            XE: iI,
            endMs: pI,
            lastBurstMs: -1 / 0,
            pending: new Array(AI.length).fill(0),
            fire: nI(II, JI, iI)
          }, this.smokes.push(rI), null !== rI.fire && (FI(II, rI.fire, CI(pI)), this.shownFireFrame = -1)), rI.endMs = pI + 6e3, this.smokes.length > 4) {
          const JI = this.smokes.reduce(((II, JI) => JI.endMs < II.endMs ? JI : II));
          bI(II, JI), this.smokes.splice(this.smokes.indexOf(JI), 1)
        }
        pI - rI.lastBurstMs >= 300 && (rI.lastBurstMs = pI, AI.forEach(((II, JI) => {
          rI.pending[JI] += II.style.count
        })))
      }
      onAfterRender(II, JI) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const iI = performance.now();
        this.smokes = this.smokes.filter((JI => {
          const [pI, rI, mI] = JI.pos, EI = iI < JI.endMs && II.getBlockId(pI, rI, mI) === JI.XE;
          return EI || bI(II, JI), EI
        }));
        const pI = CI(iI);
        if (pI !== this.shownFireFrame) {
          this.shownFireFrame = pI;
          for (const JI of this.smokes) null !== JI.fire && FI(II, JI.fire, pI)
        }
        if (!II.particlesEnabled()) {
          for (const II of this.smokes) II.pending.fill(0);
          return
        }
        const rI = Math.min(JI, 250) / 1e3;
        for (const mI of this.smokes) {
          const [JI, pI, EI] = mI.pos;
          if (0 !== II.getBlockId(JI, pI + 1, EI)) {
            mI.pending.fill(0);
            continue
          }
          const gI = (mI.endMs - iI) / 6e3,
            wI = this.centre;
          wI[0] = JI + .5, wI[1] = pI + 1.275, wI[2] = EI + .5, AI.forEach(((JI, iI) => {
            mI.pending[iI] += JI.perSecond * gI * rI;
            const pI = Math.floor(mI.pending[iI]);
            pI > 0 && this.emit(II, iI, wI, pI) && (mI.pending[iI] -= pI)
          }))
        }
      }
      dispose(II) {
        for (const iI of this.smokes) bI(II, iI);
        this.smokes = [];
        for (const iI of null !== (JI = this.puffers) && void 0 !== JI ? JI : []) {
          var JI;
          iI.dispose()
        }
        this.puffers = null
      }
      emit(II, JI, iI, pI) {
        return this.puffers ??= AI.map((II => {
          let {
            style: JI,
            perSecond: iI
          } = II;
          const pI = (JI.count / .3 + iI) * JI.life[1];
          return new ZI.e(JI, Math.ceil(4 * pI), NI)
        })), this.puffers[JI].emit(II, iI, this.renderFrame, pI)
      }
    }

    function bI(II, JI) {
      null !== JI.fire && (II.disposeGameMesh(JI.fire), JI.fire = null)
    }

    function WI() {
      let II;
      const JI = new VI;
      return {
        onCreate(JI) {
          II = JI
        },
        onReceivedMessageFromServer(iI, pI) {
          iI === EI.D && JI.start(II, pI)
        },
        onAfterRender(iI) {
          JI.onAfterRender(II, iI)
        },
        onClose() {
          JI.dispose(II)
        }
      }
    }
    var GI = iI(955),
      jI = iI(5867),
      oI = iI(45392),
      fI = iI(46241),
      sI = iI(46243);
    class tI {
      constructor(II, JI, iI) {
        this.api = II, this.wearer = JI, this.name = iI, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new fI.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new SI(II, {
          local: !1
        })
      }
      update(II) {
        var JI;
        const iI = (0, oI.k)(this.name);
        if (!iI) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === iI.model && this.madeFrom.scale === iI.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(iI.model, iI.scale), this.madeFrom = iI, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!II.petShown) return this.trail.update(this.trailOf(iI), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const pI = this.motion.step({
          dt: II.dt,
          feet: II.feet,
          heading: II.heading,
          headTopY: II.headTopY + this.rise,
          tuning: iI,
          timeS: II.timeS
        });
        this.model.setPose(pI.pos, pI.yaw + Math.PI), this.model.setClip(null !== (JI = pI.clip) && void 0 !== JI ? JI : null);
        const rI = pI.seated && II.onDrawnHead ? iI : null;
        rI !== this.perchedWith && (this.perchedWith = rI, this.setPerch()), this.setShown(!0), this.raiseNametag(iI.nametagRaise + this.rise), this.trail.update(this.trailOf(iI), "flying" === pI.mode && pI.moving ? pI.pos : null, pI.yaw)
      }
      allowTrail(II) {
        this.trailAllowed = II
      }
      wearOver(II) {
        II !== this.rise && (this.rise = II, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(II) {
        var JI;
        return this.trailAllowed && null !== (JI = II.trail) && void 0 !== JI ? JI : null
      }
      raiseNametag(II) {
        II !== this.raised && (this.raised = II, this.api.setNametagOffset(this.wearer, II))
      }
      freeModel() {
        var II;
        null === (II = this.model) || void 0 === II || II.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var II;
        const JI = this.perchedWith;
        var iI;
        if (!JI) return void(null === (iI = this.model) || void 0 === iI || iI.setPerch(null));
        const [pI, rI, mI] = JI.perchOffset;
        null === (II = this.model) || void 0 === II || II.setPerch({
          xi: this.wearer,
          offset: [pI, rI + this.rise, mI],
          yaw: JI.yawOffset
        })
      }
      setShown(II) {
        this.model && II !== this.shown && (this.shown = II, this.model.setVisible(II))
      }
    }
    class SI {
      constructor(II, JI) {
        this.api = II, this.opts = JI, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== JI;
        if (II !== this.madeFrom && this.stop(), !II) return;
        const rI = pI && null !== JI;
        if (JI) {
          const {
            centre: pI
          } = this;
          if ((0, fI.m)(pI, JI, II.offset, Math.sin(iI), Math.cos(iI)), this.particles) this.particles.moveTo(pI, this.half);
          else if (rI) {
            const JI = (0, sI.e)(II);
            this.half = JI.half, this.particles = this.api.createParticles({
              ...JI.opts,
              isLocal: this.opts.local
            }, {
              pos: pI,
              half: JI.half
            }), this.madeFrom = II, this.emitting = !0
          }
        }
        this.particles && rI !== this.emitting && (this.emitting = rI, this.particles.setEmitRate(rI ? II.particles.emitRate : 0))
      }
      stop() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class TI {
      constructor(II, JI) {
        this.name = JI, this.particles = void 0, this.particles = new SI(II, {
          local: !0
        })
      }
      update(II) {
        const JI = (0, oI.h)(this.name),
          iI = null !== JI && II.auraShown;
        this.particles.update(JI, II.placed ? II.feet : null, II.heading, iI)
      }
      stop() {
        this.particles.stop()
      }
    }
    const dI = .25,
      aI = 48,
      OI = 4,
      YI = 24,
      RI = 12,
      QI = 12,
      UI = .6,
      lI = 1 / GI.g.playerEyeToHeightRatio;

    function vI(II, JI, iI) {
      const pI = II.filter((II => II[JI] <= aI));
      return pI.sort(((II, iI) => II[JI] - iI[JI])), new Set(pI.slice(0, iI).map((II => II.id)))
    }

    function zI() {
      let II;
      const JI = new Map;
      let iI = 0,
        pI = 0;
      const rI = [0, 0, 0],
        mI = (0, jI.f)();
      let EI = !1,
        gI = 0;
      const wI = {
        feet: rI,
        placed: !1,
        heading: 0,
        headTopY: 0,
        petShown: !1,
        auraShown: !1,
        onDrawnHead: !0,
        dt: 0,
        timeS: 0
      };

      function MI(II) {
        var JI, iI;
        null === (JI = II.pet) || void 0 === JI || JI.dispose(), null === (iI = II.aura) || void 0 === iI || iI.stop()
      }

      function uI(JI, iI) {
        var pI, mI;
        const {
          id: EI
        } = JI, MI = II.readDrawnPosition(EI, rI) ? II.getDrawnHeading(EI) : null, uI = null === MI ? null : II.getDrawnEyeHeight(EI);
        if (wI.placed = null !== MI && null !== uI, wI.petShown = !1, wI.auraShown = !1, null !== MI && null !== uI) {
          const pI = iI.cameraPosition;
          wI.heading = MI, wI.headTopY = rI[1] + uI * lI;
          const mI = II.isAlive(EI),
            gI = mI && II.isLocalPlayer(EI) && Math.hypot(pI[0] - rI[0], pI[1] - rI[1] - uI, pI[2] - rI[2]) < UI;
          wI.onDrawnHead = !gI, gI ? (wI.heading = iI.cameraHeading, wI.petShown = null !== JI.pet && II.showOwnInFirstPerson(JI.pet.name), wI.auraShown = null !== JI.aura && II.showOwnInFirstPerson(JI.aura.name)) : wI.petShown = wI.auraShown = mI && II.isEntityDrawn(EI)
        }
        null === (pI = JI.pet) || void 0 === pI || pI.update(wI), null === (mI = JI.aura) || void 0 === mI || mI.update(wI), gI += (JI.pet && wI.petShown ? 1 : 0) + (JI.aura && wI.auraShown ? 1 : 0)
      }
      return {
        onCreate(JI) {
          II = JI
        },
        onAfterRender(xI, kI) {
          const eI = xI / 1e3;
          pI += eI, iI -= eI, iI <= 0 && (iI = dI, function(iI) {
            const pI = [];
            (0, jI.e)(mI);
            for (const EI of II.getPlayerIds()) {
              const gI = II.getPlayerCosmetics(EI);
              if (!gI || !II.readDrawnPosition(EI, rI)) continue;
              const wI = (0, oI.d)(gI, "pet"),
                MI = (0, oI.d)(gI, "aura"),
                uI = Math.hypot(rI[0] - iI[0], rI[1] - iI[1], rI[2] - iI[2]);
              if (uI <= aI && II.isAlive(EI) && (II.isLocalPlayer(EI) || II.isEntityDrawn(EI)) && (0, jI.p)(mI, gI, null !== MI, null !== wI), null === wI && null === MI) continue;
              const xI = JI.get(EI);
              pI.push({
                id: EI,
                pet: wI,
                aura: MI,
                rise: null === wI ? 0 : (0, fI.f)(gI, (JI => II.isArmourPartWorn(EI, JI))),
                petDist: null === wI ? 1 / 0 : uI - (null !== xI && void 0 !== xI && xI.pet ? OI : 0),
                auraDist: null === MI ? 1 / 0 : uI - (null !== xI && void 0 !== xI && xI.aura ? OI : 0)
              })
            }
            const gI = vI(pI, "petDist", YI),
              wI = II.particlesEnabled(),
              uI = wI ? vI(pI, "auraDist", RI) : new Set,
              xI = wI ? vI(pI.filter((II => {
                var JI;
                return null !== II.pet && gI.has(II.id) && void 0 !== (null === (JI = (0, oI.k)(II.pet)) || void 0 === JI ? void 0 : JI.trail)
              })), "petDist", QI) : new Set,
              kI = new Set;
            for (const {
                id: rI,
                pet: mI,
                aura: EI,
                rise: MI
              }
              of pI) {
              var eI, PI, DI, LI, XI;
              const iI = null !== (eI = JI.get(rI)) && void 0 !== eI ? eI : {
                  id: rI,
                  pet: null,
                  aura: null
                },
                pI = gI.has(rI) ? mI : null,
                wI = uI.has(rI) ? EI : null;
              var HI, qI, hI;
              (null === (PI = iI.pet) || void 0 === PI ? void 0 : PI.name) !== pI ? (null === (HI = iI.pet) || void 0 === HI || HI.dispose(), iI.pet = null === pI ? null : new tI(II, rI, pI)) : null === (qI = iI.pet) || void 0 === qI || qI.refreshNametag(), null === (DI = iI.pet) || void 0 === DI || DI.wearOver(MI), null === (LI = iI.pet) || void 0 === LI || LI.allowTrail(xI.has(rI)), (null === (XI = iI.aura) || void 0 === XI ? void 0 : XI.name) !== wI && (null === (hI = iI.aura) || void 0 === hI || hI.stop(), iI.aura = null === wI ? null : new TI(II, wI)), (iI.pet || iI.aura) && (JI.set(rI, iI), kI.add(rI))
            }
            for (const [II, rI] of JI) kI.has(II) || (MI(rI), JI.delete(II));
            EI = !0
          }(kI.cameraPosition)), wI.dt = eI, wI.timeS = pI, gI = 0;
          for (const II of JI.values()) uI(II, kI);
          EI && (EI = !1, (0, jI.k)(mI, gI))
        },
        onClose() {
          for (const II of JI.values()) MI(II);
          JI.clear()
        }
      }
    }
    var BI = iI(12294);
    const IJ = "skyblockLoot",
      JJ = "autoPickupClick";
    var iJ = iI(2322);

    function pJ(II, JI) {
      return [{
        timeFraction: 0,
        minColor: [255 * II[0], 255 * II[1], 255 * II[2], 1],
        maxColor: [255 * JI[0], 255 * JI[1], 255 * JI[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const rJ = [0, 0, 0],
      mJ = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: rJ,
        dir2: rJ,
        blendMode: mI.f.OneOne
      },
      EJ = {
        ...mJ,
        colorGradients: pJ([1, .88, .38], [1, .65, .15])
      },
      gJ = {
        ...mJ,
        colorGradients: pJ([.55, .95, 1], [.9, 1, 1])
      },
      wJ = [.5, .5, .5],
      MJ = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: pJ([1, .12, .12], [1, .35, .2]),
        blendMode: mI.f.OneOne
      };
    class uJ {
      constructor() {
        this.drops = new Map
      }
      jx(II, JI) {
        if ("overflowFlash" === JI.kind) {
          const [iI, pI, rI] = JI.position, mI = II.createParticles(MJ, {
            pos: [iI, pI, rI],
            half: wJ
          });
          return mI.emit(18), void mI.stop()
        }
        this.drops.has(JI.itemId) || this.drops.set(JI.itemId, {
          owner: JI.owner,
          cosmetic: JI.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Tx(II) {
        if (0 === this.drops.size) return;
        const JI = performance.now(),
          iI = II.getCameraPosition();
        let pI = 0;
        for (const mI of this.drops.values()) null !== mI.particles && pI++;
        for (const [mI, EI] of this.drops) {
          const gI = II.getPositionView(mI);
          if (null === gI) {
            var rI;
            if (EI.seen || JI - EI.markedAt > 5e3) null !== EI.particles && pI--, null === (rI = EI.particles) || void 0 === rI || rI.stop(), this.drops.delete(mI);
            continue
          }
          EI.cosmetic || !II.isLocalPlayer(EI.owner) || EI.pickupDelayCleared || (II.clearPickupDelay(mI), EI.pickupDelayCleared = !0);
          const wI = EI.lastPosition,
            MI = EI.seen && (gI[0] - wI[0]) ** 2 + (gI[1] - wI[1]) ** 2 + (gI[2] - wI[2]) ** 2 > 4e-4,
            uI = (gI[0] - iI[0]) ** 2 + (gI[1] - iI[1]) ** 2 + (gI[2] - iI[2]) ** 2 < 2025;
          EI.seen = !0, wI[0] = gI[0], wI[1] = gI[1], wI[2] = gI[2], MI && (EI.lastMovingAt = JI), null !== EI.particles && (!uI || JI - EI.lastMovingAt > 500) && (EI.particles.stop(), EI.particles = null, pI--), MI && uI && null === EI.particles && pI < 32 && (EI.particles = II.createParticles(EI.cosmetic ? gJ : EJ, {
            pos: gI
          }), pI++), null !== EI.particles && (EI.particles.moveTo(gI), EI.particles.setEmitRate(MI ? 12 : 0)), !MI && null === EI.particles && JI - Math.max(EI.lastMovingAt, EI.markedAt) > 2e3 && this.drops.delete(mI)
        }
      }
      dispose() {
        for (const JI of this.drops.values()) {
          var II;
          null === (II = JI.particles) || void 0 === II || II.stop()
        }
        this.drops.clear()
      }
    }
    const xJ = new Set;

    function kJ() {
      let II;
      const JI = new uJ;
      return {
        onCreate(JI) {
          II = JI
        },
        onReceivedMessageFromServer(iI, pI) {
          if (iI === IJ) JI.jx(II, pI);
          else if (iI === JJ) {
            const II = pI,
              JI = `${II.id}|${II.value}`;
            xJ.has(JI) || (xJ.add(JI), (0, iJ.c)({
              id: II.id,
              value: II.value
            }))
          }
        },
        Tx() {
          JI.Tx(II)
        },
        onClose() {
          JI.dispose()
        }
      }
    }
    var eJ = iI(66761),
      PJ = iI(42691);
    const DJ = "worldBuilderSelection";
    var LJ = iI(46072),
      XJ = iI(66766);
    const HJ = .06,
      qJ = .02,
      hJ = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      ZJ = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      KJ = (LJ.m + qJ) / LJ.m,
      yJ = (0, LJ.c)().map((II => {
        let [JI, iI, pI, rI, mI, EI] = II;
        return [JI * KJ, iI * KJ, pI * KJ, rI * KJ, mI * KJ, EI * KJ]
      })),
      cJ = [{
        rgb: [1, .45, .35],
        alpha: LJ.p
      }, {
        rgb: [.35, .65, 1],
        alpha: LJ.p
      }];

    function nJ() {
      let II, JI = [];
      const iI = [null, null];

      function rI(JI, pI) {
        const rI = iI[JI];
        null !== rI ? II.setGameMesh(rI, pI ? {
          anchor: pI,
          visible: !0
        } : {
          visible: !1
        }) : pI && (iI[JI] = (0, XJ.p)(II, yJ, cJ[JI], pI))
      }
      return {
        onCreate(JI) {
          II = JI
        },
        onReceivedMessageFromServer(iI, mI) {
          iI === DJ && function(iI) {
            let [mI, EI] = iI;
            for (const pI of JI) II.disposeGameMesh(pI);
            if (JI = [], mI && EI) {
              const {
                low: iI,
                high: rI
              } = (0, pI.dc)(mI, EI), gI = [rI[0] + 1, rI[1] + 1, rI[2] + 1], wI = [(iI[0] + gI[0]) / 2, (iI[1] + gI[1]) / 2, (iI[2] + gI[2]) / 2], MI = [gI[0] - iI[0] + 2 * qJ, gI[1] - iI[1] + 2 * qJ, gI[2] - iI[2] + 2 * qJ];
              JI = [(0, XJ.l)(II, [
                [wI, MI]
              ], ZJ), (0, XJ.l)(II, (0, XJ.q)(iI, gI, HJ), hJ)]
            }
            rI(0, mI), rI(1, (0, PJ.i)(mI, EI) ? null : EI)
          }(mI)
        }
      }
    }

    function CJ(II, JI, iI, pI) {
      return {
        cosmeticCompanions: zI(),
        dialogue: hI(pI.localPlayerId),
        fishing: XI(pI.localPlayerId),
        furnaceSmoke: WI(),
        ironChest: rI(),
        lavaParticles: (0, eJ.c)(pI.localPlayerId),
        localBlockBroken: (0, BI.b)(),
        magnetLoot: kJ(),
        worldBuilderSelection: nJ()
      }
    }

    function FJ(II, JI) {
      for (const rI of [II, ...null !== JI && void 0 !== JI ? JI : []]) try {
        var iI;
        null === rI || void 0 === rI || null === (iI = rI.onClose) || void 0 === iI || iI.call(rI)
      } catch (pI) {
        console.error("Error in client onClose callback", pI)
      }
    }
  },
  66766: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      c: () => EI,
      g: () => gI,
      k: () => MI,
      l: () => xI,
      p: () => kI,
      q: () => uI
    });
    const pI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      rI = [0, 1, 2, 0, 2, 3],
      mI = [4, 5];

    function EI(II, JI, iI, pI, rI) {
      for (let EI = 0; EI < 6; EI++) mI.includes(EI) === rI && eI(II, JI, iI, pI, EI)
    }

    function gI(II, JI, iI, pI) {
      for (let rI = 0; rI < 6; rI++) eI(II, JI, iI, pI, rI)
    }

    function wI(II, JI, iI, pI, rI) {
      for (let mI = 0; mI < 3; mI++) {
        const [EI, wI] = [(mI + 1) % 3, (mI + 2) % 3];
        for (const MI of [-1, 1])
          for (const uI of [-1, 1]) {
            const xI = [iI[0], iI[1], iI[2]];
            xI[EI] += MI * pI[EI] / 2, xI[wI] += uI * pI[wI] / 2;
            const kI = [rI, rI, rI];
            kI[mI] = pI[mI] + rI, gI(II, JI, xI, kI)
          }
      }
    }

    function MI(II, JI, iI, mI, EI) {
      for (let gI = 0; gI < 6; gI++)
        for (const wI of [0, 1]) {
          const [MI, uI, xI] = [wI + 2, wI + 1, (wI + 3) % 4], kI = II.length / 3;
          for (const [JI, rI] of [
              [wI, uI],
              [MI, uI],
              [MI, xI],
              [wI, xI]
            ])
            for (let wI = 0; wI < 3; wI++) {
              const MI = pI[3 * (4 * gI + JI) + wI],
                uI = pI[3 * (4 * gI + rI) + wI];
              II.push((MI + (uI - MI) * EI) * mI / 2 + iI[wI])
            }
          for (const II of rI) JI.push(kI + II)
        }
    }

    function uI(II, JI, iI) {
      const pI = [JI[0] - II[0], JI[1] - II[1], JI[2] - II[2]],
        rI = [(II[0] + JI[0]) / 2, (II[1] + JI[1]) / 2, (II[2] + JI[2]) / 2],
        mI = [];
      for (let EI = 0; EI < 3; EI++) {
        const gI = (EI + 1) % 3,
          wI = (EI + 2) % 3;
        for (const MI of [II[gI], JI[gI]])
          for (const uI of [II[wI], JI[wI]]) {
            const II = [0, 0, 0],
              JI = [iI, iI, iI];
            II[EI] = rI[EI], JI[EI] = pI[EI] + iI, II[gI] = MI, II[wI] = uI, mI.push([II, JI])
          }
      }
      return mI
    }

    function xI(II, JI, iI) {
      const pI = JI[0][0],
        rI = [],
        mI = [];
      for (const [EI, wI] of JI) gI(rI, mI, [EI[0] - pI[0], EI[1] - pI[1], EI[2] - pI[2]], wI);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function kI(II, JI, iI, pI) {
      const rI = [],
        mI = [];
      for (const [EI, wI, MI, uI, xI, kI] of JI) gI(rI, mI, [uI + .5, xI + .5, kI + .5], [EI, wI, MI]);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function eI(II, JI, iI, mI, EI) {
      let [gI, wI, MI] = iI, [uI, xI, kI] = mI;
      const eI = II.length / 3;
      for (let rI = 4 * EI; rI < 4 * EI + 4; rI++) II.push(pI[3 * rI] * uI / 2 + gI, pI[3 * rI + 1] * xI / 2 + wI, pI[3 * rI + 2] * kI / 2 + MI);
      for (const pI of rI) JI.push(eI + pI)
    }
  },
  12294: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      f: () => rI
    });
    var pI = iI(19);
    const rI = "localBlockBroken";

    function mI() {
      return {
        onPlayerChangeBlock(II, JI, iI, mI, EI, gI) {
          "Air" === gI && pI.p.Mx(rI)
        }
      }
    }
  },
  42691: (II, JI, iI) => {
    function pI(II, JI) {
      return null === II || null === JI ? II === JI : II[0] === JI[0] && II[1] === JI[1] && II[2] === JI[2]
    }

    function rI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    iI.d(JI, {
      e: () => rI,
      i: () => pI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);