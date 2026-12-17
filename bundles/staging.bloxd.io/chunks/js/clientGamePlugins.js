export const id = 37;
export const ids = [37];
export const modules = {
  45863: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      e: () => nU,
      i: () => wU,
      l: () => FU,
      o: () => pU,
      s: () => KU,
      u: () => TU
    });
    const nU = 1.001,
      FU = .501,
      OU = .025,
      pU = .75,
      KU = .375,
      TU = 1 - (1 - pU) / (1 - KU);
    const wU = .08,
      qU = 4;

    function uU() {
      const UU = FU,
        jU = OU,
        eU = UU - jU / 2,
        nU = (2 * UU - 2 * jU) / (2 * qU - 1),
        pU = [];
      for (const FU of [-eU, eU])
        for (const OU of [-eU, eU])
          for (let eU = 0; eU < qU; eU++) {
            const KU = -UU + jU + nU * (2 * eU + .5);
            pU.push([nU, jU, jU, KU, FU, OU]), pU.push([jU, nU, jU, FU, KU, OU]), pU.push([jU, jU, nU, FU, OU, KU])
          }
      for (const FU of [-eU, eU])
        for (const UU of [-eU, eU])
          for (const nU of [-eU, eU]) pU.push([jU, jU, jU, FU, UU, nU]);
      return pU
    }
  },
  46026: (UU, jU, eU) => {
    function nU(UU) {
      return void 0 === UU ? void 0 : [UU[0], UU[1], UU[2]]
    }

    function FU(UU) {
      const jU = UU.particles;
      return {
        opts: {
          texture: jU.texture,
          capacity: jU.capacity,
          minLifeTime: jU.minLifeTime,
          maxLifeTime: jU.maxLifeTime,
          minSize: jU.minSize,
          maxSize: jU.maxSize,
          minEmitPower: jU.minEmitPower,
          maxEmitPower: jU.maxEmitPower,
          emitRate: jU.emitRate,
          gravity: nU(jU.gravity),
          dir1: nU(jU.dir1),
          dir2: nU(jU.dir2),
          colorGradients: jU.colorGradients,
          blendMode: jU.blendMode
        },
        half: [jU.width / 2, jU.height / 2, jU.depth / 2]
      }
    }
    eU.d(jU, {
      e: () => FU
    })
  },
  46024: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      f: () => qU,
      h: () => wU,
      k: () => AU
    });
    var nU = eU(144),
      FU = eU(3368),
      OU = eU(4978);
    const pU = {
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
      KU = ["hat", "head"];
    class TU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = UU, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.xW = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(UU) {
        var jU;
        const {
          feet: eU,
          heading: nU,
          tuning: FU
        } = UU, OU = Math.min(Math.max(UU.dt, 0), .1), {
          pose: pU,
          xW: KU,
          target: TU
        } = this;
        if (this.started && OU > 0) {
          const UU = Math.hypot(eU[0] - this.lastFeet[0], eU[1] - this.lastFeet[1], eU[2] - this.lastFeet[2]);
          this.speed += (UU / OU - this.speed) * Math.min(OU / .15, 1)
        }
        this.lastFeet[0] = eU[0], this.lastFeet[1] = eU[1], this.lastFeet[2] = eU[2];
        const qU = this.speed > .3;
        this.stillS = qU ? 0 : this.stillS + OU;
        const uU = this.stillS >= .6 && !this.tricking(FU) ? "perched" : "flying";
        "flying" === uU && "perched" === pU.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += OU, this.stepTrick(FU, "flying" === uU && qU && this.sinceTakeOffS >= .4, OU), pU.mode = uU, pU.moving = qU;
        const lU = Math.sin(nU),
          JU = Math.cos(nU);
        "perched" === uU ? (AU(TU, eU, FU.perchOffset, lU, JU), TU[1] += UU.headTopY - eU[1]) : (AU(TU, eU, FU.followOffset, lU, JU), TU[1] += wU(FU, UU.timeS));
        const {
          pos: WU
        } = pU, aU = Math.hypot(TU[0] - WU[0], TU[1] - WU[1], TU[2] - WU[2]);
        if (!this.started || aU > 8 || "perched" === uU && (this.perchLocked || aU < .05)) this.perchLocked = this.started && "perched" === uU, WU[0] = TU[0], WU[1] = TU[1], WU[2] = TU[2], KU[0] = KU[1] = KU[2] = 0;
        else {
          const UU = FU.followStiffness;
          for (let jU = 0; jU < 3; jU++) KU[jU] += (UU * UU * (TU[jU] - WU[jU]) - 2 * UU * KU[jU]) * OU, WU[jU] += KU[jU] * OU
        }
        const zU = nU + FU.yawOffset;
        var fU;
        return this.started ? pU.yaw += ((fU = zU - pU.yaw) - 2 * Math.PI * Math.round(fU / (2 * Math.PI))) * Math.min(8 * OU, 1) : pU.yaw = zU, this.started = !0, pU.seated = "perched" === uU && this.perchLocked, pU.clip = null === (jU = FU.clips) || void 0 === jU ? void 0 : jU[this.Tn(uU, FU)], pU
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(UU) {
        return void 0 !== UU.trick && this.trickS < UU.trick.lengthS
      }
      stepTrick(UU, jU, eU) {
        var nU;
        this.trickS += eU;
        const {
          trick: FU
        } = UU;
        FU && void 0 !== (null === (nU = UU.clips) || void 0 === nU ? void 0 : nU.trick) && jU && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(FU)), this.untilTrickS -= eU, this.untilTrickS <= 0 && !this.tricking(UU) && (this.trickS = 0, this.untilTrickS = this.trickGap(FU)))
      }
      trickGap(UU) {
        let {
          minGapS: jU,
          maxGapS: eU
        } = UU;
        return jU + (eU - jU) * this.random()
      }
      Tn(UU, jU) {
        return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.tricking(jU) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function wU(UU, jU) {
      return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * jU)
    }

    function qU(UU, jU) {
      let eU = OU.h;
      for (const OU of KU) {
        const KU = UU[OU];
        if (void 0 === KU) continue;
        const TU = (0, nU.c)(pU[OU], KU);
        void 0 !== TU && TU > eU && !uU((0, nU.c)(FU.g[OU], KU), jU) && (eU = TU)
      }
      return (eU - OU.h) / 64
    }

    function uU(UU, jU) {
      var eU;
      const nU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== eU ? eU : [];
      return nU.length > 0 && nU.every((UU => {
        var eU, nU;
        return null !== (eU = null === (nU = UU.hideOnArmourPartsEquip) || void 0 === nU ? void 0 : nU.some(jU)) && void 0 !== eU && eU
      }))
    }

    function AU(UU, jU, eU, nU, FU) {
      const [OU, pU, KU] = eU;
      UU[0] = jU[0] + OU * FU + KU * nU, UU[1] = jU[1] + pU, UU[2] = jU[2] - OU * nU + KU * FU
    }
  },
  8047: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      f: () => uU
    });
    var nU = eU(8051),
      FU = eU(15);
    const OU = .25,
      pU = .85,
      KU = .02,
      TU = .01;

    function wU(UU, jU, eU, nU, FU, OU, KU) {
      const {
        waveform: TU,
        pitchHz: wU,
        attackMs: qU,
        releaseMs: uU,
        lowpassHz: AU
      } = eU, lU = FU + nU.durationMs / 1e3, JU = wU * 2 ** (nU.semitones / 12), WU = UU.createOscillator();
      WU.type = TU, WU.frequency.setValueAtTime(JU, FU), WU.frequency.exponentialRampToValueAtTime(JU * 2 ** (nU.glideSemitones / 12), lU);
      const aU = FU + Math.min(qU, nU.durationMs) / 1e3,
        zU = UU.createGain();
      zU.gain.setValueAtTime(0, FU), zU.gain.linearRampToValueAtTime(OU, aU), zU.gain.linearRampToValueAtTime(OU * pU, Math.max(aU, lU - uU / 1e3)), zU.gain.linearRampToValueAtTime(0, lU);
      const fU = [WU];
      if (null !== AU) {
        const jU = UU.createBiquadFilter();
        jU.type = "lowpass", jU.frequency.value = AU, fU.push(jU)
      }
      fU.push(zU, jU);
      for (let pU = 1; pU < fU.length; pU++) fU[pU - 1].connect(fU[pU]);
      return WU.onended = () => {
        for (const UU of fU.slice(0, -1)) UU.disconnect();
        KU()
      }, WU.start(FU), WU.stop(lU), WU
    }

    function qU(UU, jU, eU, nU, FU, pU) {
      if (0 === nU.length) return pU(), () => {};
      const qU = OU * eU.volume * FU,
        uU = UU.createGain();
      uU.connect(jU);
      const AU = UU.currentTime + KU,
        lU = new Set;
      for (const OU of nU) {
        const jU = wU(UU, uU, eU, OU, AU + OU.atMs / 1e3, qU * OU.level, (() => {
          lU.delete(jU), 0 === lU.size && (uU.disconnect(), pU())
        }));
        lU.add(jU)
      }
      return () => {
        const jU = UU.currentTime;
        uU.gain.setTargetAtTime(0, jU, TU);
        for (const UU of lU) try {
          UU.stop(jU + 5 * TU)
        } catch {}
      }
    }

    function uU(UU, jU) {
      var eU;
      const OU = nU.Howler.ctx,
        pU = nU.Howler.masterGain;
      if (!OU || !pU || !FU.e.get("soundOnFromAd")) return () => {};
      const KU = nU.Howler;
      return null === (eU = KU._autoResume) || void 0 === eU || eU.call(KU), qU(OU, pU, UU, jU, FU.e.get("soundVolume"), (() => {
        var UU;
        null === (UU = KU._autoSuspend) || void 0 === UU || UU.call(KU)
      }))
    }
  },
  66374: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      closeClientGame: () => Xj,
      createDefaultClientPlugins: () => Nj
    });
    var nU = eU(474);

    function FU() {
      let UU;
      return {
        onCreate(jU) {
          UU = jU
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(jU, eU, FU, OU, pU, KU) {
          var TU, wU;
          if ("Iron Chest" !== UU.getMetaInfo(pU).rootName) return;
          if (!UU.hasEffect(jU, "Thief")) return;
          const qU = UU.getBlockData(eU, FU, OU);
          return UU.getPlayerDbId(jU) !== (null === qU || void 0 === qU || null === (TU = qU.persisted) || void 0 === TU || null === (wU = TU.shared) || void 0 === wU ? void 0 : wU.ownerDbId) ? (UU.sendMessage(jU, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: nU.B.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var OU = eU(4005),
      pU = eU(811);
    const KU = 8.4,
      TU = 1e-4,
      wU = .15,
      qU = .04,
      uU = [.12, .04, .12],
      AU = 26,
      lU = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: TU,
        maxLifeTime: TU,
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
        blendMode: OU.h.Standard
      },
      JU = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: AU,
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
        blendMode: OU.h.Standard
      },
      WU = [0, 0, 0],
      aU = [0, 0, 0];

    function zU(UU) {
      const jU = new Map;
      let eU = null;

      function nU(UU) {
        var jU, eU;
        null === (jU = UU.bubbles) || void 0 === jU || jU.stop(), null === (eU = UU.fish) || void 0 === eU || eU.stop()
      }

      function FU(eU) {
        if (!eU.readDrawnPosition(UU, aU)) {
          for (const UU of jU.values()) {
            var nU;
            null === (nU = UU.bubbles) || void 0 === nU || nU.setEmitRate(0)
          }
          return
        }
        const FU = performance.now();
        for (const [UU, pU] of jU) {
          var OU;
          if (null === (OU = pU.bubbles) || void 0 === OU || OU.setEmitRate(0), !eU.readDrawnPosition(UU, WU)) continue;
          if (!((WU[0] - aU[0]) ** 2 + (WU[1] - aU[1]) ** 2 + (WU[2] - aU[2]) ** 2 < 900)) continue;
          const jU = Math.max(0, pU.biteAt - FU),
            nU = pU.approachDurationMs > 0 ? Math.min(1, 1 - jU / pU.approachDurationMs) : 1,
            TU = (pU.approachDurationMs - jU) / 1e3,
            zU = pU.phase + .25 * Math.sin(1.7 * TU + pU.phase),
            fU = Math.min(pU.approachDurationMs / 3e3 * 2.8, KU) * (1 - nU) * (1 + .15 * Math.sin(2.1 * TU + pU.phase)),
            tU = Math.min(1, 4 * (1 - nU)),
            HU = (.45 * Math.sin(4.1 * TU + pU.phase) + .18 * Math.sin(9.7 * TU + 2 * pU.phase)) * tU,
            DU = WU[0] + Math.cos(zU) * fU - Math.sin(zU) * HU,
            RU = Math.ceil(pU.surfaceY),
            LU = WU[2] + Math.sin(zU) * fU + Math.cos(zU) * HU,
            {
              fishAt: SU,
              bubblesAt: cU
            } = pU;
          SU[0] = cU[0] = DU, SU[1] = RU + wU, cU[1] = RU + qU, SU[2] = cU[2] = LU, pU.fish ??= eU.createParticles(lU, {
            pos: SU
          }), pU.fish.moveTo(SU), pU.fish.emit(1), pU.bubbles ??= eU.createParticles(JU, {
            pos: cU,
            half: uU
          }), pU.bubbles.moveTo(cU), pU.bubbles.setEmitRate(AU + 32 * (.5 + .5 * Math.sin(9 * TU + pU.phase)) ** 4 + 13 * nU)
        }
      }
      return {
        onCreate(UU) {
          eU = UU
        },
        onAfterRender() {
          eU && FU(eU)
        },
        onClose() {
          for (const UU of jU.values()) nU(UU);
          jU.clear(), eU = null
        },
        onReceivedMessageFromServer(UU, eU) {
          if (UU !== pU.u) return;
          const {
            hookId: FU,
            waiting: OU
          } = eU;
          if (OU) jU.has(FU) || jU.set(FU, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + OU.remainingMs,
            approachDurationMs: OU.durationMs,
            surfaceY: OU.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const UU = jU.get(FU);
            UU && nU(UU), jU.delete(FU)
          }
        }
      }
    }
    var fU = eU(8047),
      tU = eU(8029);

    function HU(UU) {
      let jU, eU = null,
        nU = null;
      const FU = () => {
        var UU;
        null === (UU = nU) || void 0 === UU || UU(), nU = null
      };
      return {
        onCreate(nU) {
          jU = nU, eU = jU.getClientOption(UU, "dialogue")
        },
        onAfterRender() {
          if (!jU) return;
          const OU = jU.getClientOption(UU, "dialogue");
          if (OU === eU) return;
          if (eU = OU, FU(), !OU || !1 === OU.animateIn) return;
          const {
            plan: pU,
            synth: KU
          } = (0, tU.f)(OU);
          KU && (nU = (0, fU.f)(KU, pU.blips))
        },
        onClose: FU
      }
    }
    var DU = eU(66381);
    const RU = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      LU = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      SU = [0, 1, 2, 0, 2, 3];

    function cU(UU, jU, eU) {
      var nU;
      let [FU, OU, pU] = jU;
      if (UU.hasPackModel("Furnace")) return null;
      const KU = ((null !== (nU = UU.getMetaInfo(eU).rot) && void 0 !== nU ? nU : 1) - 1) * Math.PI / 2,
        TU = Math.PI + KU,
        wU = Math.cos(TU),
        qU = Math.sin(TU),
        uU = [];
      for (const [JU, WU] of RU) uU.push(JU * wU, WU, -JU * qU);
      const AU = {
          positions: uU,
          indices: SU,
          uvs: LU
        },
        lU = [FU + .5 + .51 * Math.sin(KU), OU + .375, pU + .5 + .51 * Math.cos(KU)];
      return UU.createGameMesh(AU, {
        kind: "furnaceFire"
      }, lU)
    }

    function NU(UU) {
      return Math.floor(UU / 200) % 3
    }

    function XU(UU, jU, eU) {
      UU.setGameMesh(jU, {
        uvOffset: [0, eU / 3]
      })
    }
    const oU = [.12, .025, .12],
      EU = [{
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
          blendMode: OU.h.Standard,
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
          blendMode: OU.h.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class BU {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(UU, jU) {
        const eU = UU.getBlockId(jU[0], jU[1], jU[2]);
        if ("Furnace" !== UU.getMetaInfo(eU).rootName) return;
        const nU = performance.now();
        let FU = this.smokes.find((UU => UU.pos[0] === jU[0] && UU.pos[1] === jU[1] && UU.pos[2] === jU[2] && UU.Qq === eU));
        if (FU || (FU = {
            pos: [jU[0], jU[1], jU[2]],
            Qq: eU,
            endMs: nU,
            lastBurstMs: -1 / 0,
            pending: new Array(EU.length).fill(0),
            fire: cU(UU, jU, eU)
          }, this.smokes.push(FU), null !== FU.fire && (XU(UU, FU.fire, NU(nU)), this.shownFireFrame = -1)), FU.endMs = nU + 6e3, this.smokes.length > 4) {
          const jU = this.smokes.reduce(((UU, jU) => jU.endMs < UU.endMs ? jU : UU));
          ZU(UU, jU), this.smokes.splice(this.smokes.indexOf(jU), 1)
        }
        nU - FU.lastBurstMs >= 300 && (FU.lastBurstMs = nU, EU.forEach(((UU, jU) => {
          FU.pending[jU] += UU.style.count
        })))
      }
      onAfterRender(UU, jU) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const eU = performance.now();
        this.smokes = this.smokes.filter((jU => {
          const [nU, FU, OU] = jU.pos, pU = eU < jU.endMs && UU.getBlockId(nU, FU, OU) === jU.Qq;
          return pU || ZU(UU, jU), pU
        }));
        const nU = NU(eU);
        if (nU !== this.shownFireFrame) {
          this.shownFireFrame = nU;
          for (const jU of this.smokes) null !== jU.fire && XU(UU, jU.fire, nU)
        }
        if (!UU.particlesEnabled()) {
          for (const UU of this.smokes) UU.pending.fill(0);
          return
        }
        const FU = Math.min(jU, 250) / 1e3;
        for (const OU of this.smokes) {
          const [jU, nU, pU] = OU.pos;
          if (0 !== UU.getBlockId(jU, nU + 1, pU)) {
            OU.pending.fill(0);
            continue
          }
          const KU = (OU.endMs - eU) / 6e3,
            TU = this.centre;
          TU[0] = jU + .5, TU[1] = nU + 1.275, TU[2] = pU + .5, EU.forEach(((jU, eU) => {
            OU.pending[eU] += jU.perSecond * KU * FU;
            const nU = Math.floor(OU.pending[eU]);
            nU > 0 && this.emit(UU, eU, TU, nU) && (OU.pending[eU] -= nU)
          }))
        }
      }
      dispose(UU) {
        for (const eU of this.smokes) ZU(UU, eU);
        this.smokes = [];
        for (const eU of null !== (jU = this.puffers) && void 0 !== jU ? jU : []) {
          var jU;
          eU.dispose()
        }
        this.puffers = null
      }
      emit(UU, jU, eU, nU) {
        return this.puffers ??= EU.map((UU => {
          let {
            style: jU,
            perSecond: eU
          } = UU;
          const nU = (jU.count / .3 + eU) * jU.life[1];
          return new DU.g(jU, Math.ceil(4 * nU), oU)
        })), this.puffers[jU].emit(UU, eU, this.renderFrame, nU)
      }
    }

    function ZU(UU, jU) {
      null !== jU.fire && (UU.disposeGameMesh(jU.fire), jU.fire = null)
    }

    function rU() {
      let UU;
      const jU = new BU;
      return {
        onCreate(jU) {
          UU = jU
        },
        onReceivedMessageFromServer(eU, nU) {
          eU === pU.w && jU.start(UU, nU)
        },
        onAfterRender(eU) {
          jU.onAfterRender(UU, eU)
        },
        onClose() {
          jU.dispose(UU)
        }
      }
    }
    var YU = eU(938),
      IU = eU(5907),
      GU = eU(45227),
      hU = eU(46024),
      VU = eU(46026);
    class yU {
      constructor(UU, jU, eU) {
        this.api = UU, this.wearer = jU, this.name = eU, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new hU.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new iU(UU, {
          local: !1
        })
      }
      update(UU) {
        var jU;
        const eU = (0, GU.h)(this.name);
        if (!eU) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === eU.model && this.madeFrom.scale === eU.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(eU.model, eU.scale), this.madeFrom = eU, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!UU.petShown) return this.trail.update(this.trailOf(eU), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const nU = this.motion.step({
          dt: UU.dt,
          feet: UU.feet,
          heading: UU.heading,
          headTopY: UU.headTopY + this.rise,
          tuning: eU,
          timeS: UU.timeS
        });
        this.model.setPose(nU.pos, nU.yaw + Math.PI), this.model.setClip(null !== (jU = nU.clip) && void 0 !== jU ? jU : null);
        const FU = nU.seated && UU.onDrawnHead ? eU : null;
        FU !== this.perchedWith && (this.perchedWith = FU, this.setPerch()), this.setShown(!0), this.raiseNametag(eU.nametagRaise + this.rise), this.trail.update(this.trailOf(eU), "flying" === nU.mode && nU.moving ? nU.pos : null, nU.yaw)
      }
      allowTrail(UU) {
        this.trailAllowed = UU
      }
      wearOver(UU) {
        UU !== this.rise && (this.rise = UU, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(UU) {
        var jU;
        return this.trailAllowed && null !== (jU = UU.trail) && void 0 !== jU ? jU : null
      }
      raiseNametag(UU) {
        UU !== this.raised && (this.raised = UU, this.api.setNametagOffset(this.wearer, UU))
      }
      freeModel() {
        var UU;
        null === (UU = this.model) || void 0 === UU || UU.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var UU;
        const jU = this.perchedWith;
        var eU;
        if (!jU) return void(null === (eU = this.model) || void 0 === eU || eU.setPerch(null));
        const [nU, FU, OU] = jU.perchOffset;
        null === (UU = this.model) || void 0 === UU || UU.setPerch({
          nn: this.wearer,
          offset: [nU, FU + this.rise, OU],
          yaw: jU.yawOffset
        })
      }
      setShown(UU) {
        this.model && UU !== this.shown && (this.shown = UU, this.model.setVisible(UU))
      }
    }
    class iU {
      constructor(UU, jU) {
        this.api = UU, this.opts = jU, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== jU;
        if (UU !== this.madeFrom && this.stop(), !UU) return;
        const FU = nU && null !== jU;
        if (jU) {
          const {
            centre: nU
          } = this;
          if ((0, hU.k)(nU, jU, UU.offset, Math.sin(eU), Math.cos(eU)), this.particles) this.particles.moveTo(nU, this.half);
          else if (FU) {
            const jU = (0, VU.e)(UU);
            this.half = jU.half, this.particles = this.api.createParticles({
              ...jU.opts,
              isLocal: this.opts.local
            }, {
              pos: nU,
              half: jU.half
            }), this.madeFrom = UU, this.emitting = !0
          }
        }
        this.particles && FU !== this.emitting && (this.emitting = FU, this.particles.setEmitRate(FU ? UU.particles.emitRate : 0))
      }
      stop() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class gU {
      constructor(UU, jU) {
        this.name = jU, this.particles = void 0, this.particles = new iU(UU, {
          local: !0
        })
      }
      update(UU) {
        const jU = (0, GU.f)(this.name),
          eU = null !== jU && UU.auraShown;
        this.particles.update(jU, UU.placed ? UU.feet : null, UU.heading, eU)
      }
      stop() {
        this.particles.stop()
      }
    }
    const QU = .25,
      CU = 48,
      mU = 4,
      kU = 24,
      sU = 12,
      bU = 12,
      MU = .6,
      xU = 1 / YU.g.playerEyeToHeightRatio;

    function vU(UU, jU, eU) {
      const nU = UU.filter((UU => UU[jU] <= CU));
      return nU.sort(((UU, eU) => UU[jU] - eU[jU])), new Set(nU.slice(0, eU).map((UU => UU.id)))
    }

    function PU() {
      let UU;
      const jU = new Map;
      let eU = 0,
        nU = 0;
      const FU = [0, 0, 0],
        OU = (0, IU.e)();
      let pU = !1,
        KU = 0;
      const TU = {
        feet: FU,
        placed: !1,
        heading: 0,
        headTopY: 0,
        petShown: !1,
        auraShown: !1,
        onDrawnHead: !0,
        dt: 0,
        timeS: 0
      };

      function wU(UU) {
        var jU, eU;
        null === (jU = UU.pet) || void 0 === jU || jU.dispose(), null === (eU = UU.aura) || void 0 === eU || eU.stop()
      }

      function qU(jU, eU) {
        var nU, OU;
        const {
          id: pU
        } = jU, wU = UU.readDrawnPosition(pU, FU) ? UU.getDrawnHeading(pU) : null, qU = null === wU ? null : UU.getDrawnEyeHeight(pU);
        if (TU.placed = null !== wU && null !== qU, TU.petShown = !1, TU.auraShown = !1, null !== wU && null !== qU) {
          const nU = eU.cameraPosition;
          TU.heading = wU, TU.headTopY = FU[1] + qU * xU;
          const OU = UU.isAlive(pU),
            KU = OU && UU.isLocalPlayer(pU) && Math.hypot(nU[0] - FU[0], nU[1] - FU[1] - qU, nU[2] - FU[2]) < MU;
          TU.onDrawnHead = !KU, KU ? (TU.heading = eU.cameraHeading, TU.petShown = null !== jU.pet && UU.showOwnInFirstPerson(jU.pet.name), TU.auraShown = null !== jU.aura && UU.showOwnInFirstPerson(jU.aura.name)) : TU.petShown = TU.auraShown = OU && UU.isEntityDrawn(pU)
        }
        null === (nU = jU.pet) || void 0 === nU || nU.update(TU), null === (OU = jU.aura) || void 0 === OU || OU.update(TU), KU += (jU.pet && TU.petShown ? 1 : 0) + (jU.aura && TU.auraShown ? 1 : 0)
      }
      return {
        onCreate(jU) {
          UU = jU
        },
        onAfterRender(uU, AU) {
          const lU = uU / 1e3;
          nU += lU, eU -= lU, eU <= 0 && (eU = QU, function(eU) {
            const nU = [];
            (0, IU.b)(OU);
            for (const pU of UU.getPlayerIds()) {
              const KU = UU.getPlayerCosmetics(pU);
              if (!KU || !UU.readDrawnPosition(pU, FU)) continue;
              const TU = (0, GU.c)(KU, "pet"),
                wU = (0, GU.c)(KU, "aura"),
                qU = Math.hypot(FU[0] - eU[0], FU[1] - eU[1], FU[2] - eU[2]);
              if (qU <= CU && UU.isAlive(pU) && (UU.isLocalPlayer(pU) || UU.isEntityDrawn(pU)) && (0, IU.o)(OU, KU, null !== wU, null !== TU), null === TU && null === wU) continue;
              const uU = jU.get(pU);
              nU.push({
                id: pU,
                pet: TU,
                aura: wU,
                rise: null === TU ? 0 : (0, hU.f)(KU, (jU => UU.isArmourPartWorn(pU, jU))),
                petDist: null === TU ? 1 / 0 : qU - (null !== uU && void 0 !== uU && uU.pet ? mU : 0),
                auraDist: null === wU ? 1 / 0 : qU - (null !== uU && void 0 !== uU && uU.aura ? mU : 0)
              })
            }
            const KU = vU(nU, "petDist", kU),
              TU = UU.particlesEnabled(),
              qU = TU ? vU(nU, "auraDist", sU) : new Set,
              uU = TU ? vU(nU.filter((UU => {
                var jU;
                return null !== UU.pet && KU.has(UU.id) && void 0 !== (null === (jU = (0, GU.h)(UU.pet)) || void 0 === jU ? void 0 : jU.trail)
              })), "petDist", bU) : new Set,
              AU = new Set;
            for (const {
                id: FU,
                pet: OU,
                aura: pU,
                rise: wU
              }
              of nU) {
              var lU, JU, WU, aU, zU;
              const eU = null !== (lU = jU.get(FU)) && void 0 !== lU ? lU : {
                  id: FU,
                  pet: null,
                  aura: null
                },
                nU = KU.has(FU) ? OU : null,
                TU = qU.has(FU) ? pU : null;
              var fU, tU, HU;
              (null === (JU = eU.pet) || void 0 === JU ? void 0 : JU.name) !== nU ? (null === (fU = eU.pet) || void 0 === fU || fU.dispose(), eU.pet = null === nU ? null : new yU(UU, FU, nU)) : null === (tU = eU.pet) || void 0 === tU || tU.refreshNametag(), null === (WU = eU.pet) || void 0 === WU || WU.wearOver(wU), null === (aU = eU.pet) || void 0 === aU || aU.allowTrail(uU.has(FU)), (null === (zU = eU.aura) || void 0 === zU ? void 0 : zU.name) !== TU && (null === (HU = eU.aura) || void 0 === HU || HU.stop(), eU.aura = null === TU ? null : new gU(UU, TU)), (eU.pet || eU.aura) && (jU.set(FU, eU), AU.add(FU))
            }
            for (const [UU, FU] of jU) AU.has(UU) || (wU(FU), jU.delete(UU));
            pU = !0
          }(AU.cameraPosition)), TU.dt = lU, TU.timeS = nU, KU = 0;
          for (const UU of jU.values()) qU(UU, AU);
          pU && (pU = !1, (0, IU.i)(OU, KU))
        },
        onClose() {
          for (const UU of jU.values()) wU(UU);
          jU.clear()
        }
      }
    }
    var dU = eU(12898);
    const Uj = "skyblockLoot",
      jj = "autoPickupClick";
    var ej = eU(2323);

    function nj(UU, jU) {
      return [{
        timeFraction: 0,
        minColor: [255 * UU[0], 255 * UU[1], 255 * UU[2], 1],
        maxColor: [255 * jU[0], 255 * jU[1], 255 * jU[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const Fj = [0, 0, 0],
      Oj = {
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
        dir1: Fj,
        dir2: Fj,
        blendMode: OU.h.OneOne
      },
      pj = {
        ...Oj,
        colorGradients: nj([1, .88, .38], [1, .65, .15])
      },
      Kj = {
        ...Oj,
        colorGradients: nj([.55, .95, 1], [.9, 1, 1])
      },
      Tj = [.5, .5, .5],
      wj = {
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
        colorGradients: nj([1, .12, .12], [1, .35, .2]),
        blendMode: OU.h.OneOne
      };
    class qj {
      constructor() {
        this.drops = new Map
      }
      Gu(UU, jU) {
        if ("overflowFlash" === jU.kind) {
          const [eU, nU, FU] = jU.position, OU = UU.createParticles(wj, {
            pos: [eU, nU, FU],
            half: Tj
          });
          return OU.emit(18), void OU.stop()
        }
        this.drops.has(jU.itemId) || this.drops.set(jU.itemId, {
          owner: jU.owner,
          cosmetic: jU.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      yu(UU) {
        if (0 === this.drops.size) return;
        const jU = performance.now(),
          eU = UU.getCameraPosition();
        let nU = 0;
        for (const OU of this.drops.values()) null !== OU.particles && nU++;
        for (const [OU, pU] of this.drops) {
          const KU = UU.getPositionView(OU);
          if (null === KU) {
            var FU;
            if (pU.seen || jU - pU.markedAt > 5e3) null !== pU.particles && nU--, null === (FU = pU.particles) || void 0 === FU || FU.stop(), this.drops.delete(OU);
            continue
          }
          pU.cosmetic || !UU.isLocalPlayer(pU.owner) || pU.pickupDelayCleared || (UU.clearPickupDelay(OU), pU.pickupDelayCleared = !0);
          const TU = pU.lastPosition,
            wU = pU.seen && (KU[0] - TU[0]) ** 2 + (KU[1] - TU[1]) ** 2 + (KU[2] - TU[2]) ** 2 > 4e-4,
            qU = (KU[0] - eU[0]) ** 2 + (KU[1] - eU[1]) ** 2 + (KU[2] - eU[2]) ** 2 < 2025;
          pU.seen = !0, TU[0] = KU[0], TU[1] = KU[1], TU[2] = KU[2], wU && (pU.lastMovingAt = jU), null !== pU.particles && (!qU || jU - pU.lastMovingAt > 500) && (pU.particles.stop(), pU.particles = null, nU--), wU && qU && null === pU.particles && nU < 32 && (pU.particles = UU.createParticles(pU.cosmetic ? Kj : pj, {
            pos: KU
          }), nU++), null !== pU.particles && (pU.particles.moveTo(KU), pU.particles.setEmitRate(wU ? 12 : 0)), !wU && null === pU.particles && jU - Math.max(pU.lastMovingAt, pU.markedAt) > 2e3 && this.drops.delete(OU)
        }
      }
      dispose() {
        for (const jU of this.drops.values()) {
          var UU;
          null === (UU = jU.particles) || void 0 === UU || UU.stop()
        }
        this.drops.clear()
      }
    }
    const uj = new Set;

    function Aj() {
      let UU;
      const jU = new qj;
      return {
        onCreate(jU) {
          UU = jU
        },
        onReceivedMessageFromServer(eU, nU) {
          if (eU === Uj) jU.Gu(UU, nU);
          else if (eU === jj) {
            const UU = nU,
              jU = `${UU.id}|${UU.value}`;
            uj.has(jU) || (uj.add(jU), (0, ej.e)({
              id: UU.id,
              value: UU.value
            }))
          }
        },
        yu() {
          jU.yu(UU)
        },
        onClose() {
          jU.dispose()
        }
      }
    }
    var lj = eU(66385),
      Jj = eU(42672);
    const Wj = "worldBuilderSelection";
    var aj = eU(45863),
      zj = eU(66388);
    const fj = .06,
      tj = .02,
      Hj = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      Dj = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      Rj = (aj.l + tj) / aj.l,
      Lj = (0, aj.d)().map((UU => {
        let [jU, eU, nU, FU, OU, pU] = UU;
        return [jU * Rj, eU * Rj, nU * Rj, FU * Rj, OU * Rj, pU * Rj]
      })),
      Sj = [{
        rgb: [1, .45, .35],
        alpha: aj.o
      }, {
        rgb: [.35, .65, 1],
        alpha: aj.o
      }];

    function cj() {
      let UU, jU = [];
      const eU = [null, null];

      function FU(jU, nU) {
        const FU = eU[jU];
        null !== FU ? UU.setGameMesh(FU, nU ? {
          anchor: nU,
          visible: !0
        } : {
          visible: !1
        }) : nU && (eU[jU] = (0, zj.l)(UU, Lj, Sj[jU], nU))
      }
      return {
        onCreate(jU) {
          UU = jU
        },
        onReceivedMessageFromServer(eU, OU) {
          eU === Wj && function(eU) {
            let [OU, pU] = eU;
            for (const nU of jU) UU.disposeGameMesh(nU);
            if (jU = [], OU && pU) {
              const {
                low: eU,
                high: FU
              } = (0, nU.Rb)(OU, pU), KU = [FU[0] + 1, FU[1] + 1, FU[2] + 1], TU = [(eU[0] + KU[0]) / 2, (eU[1] + KU[1]) / 2, (eU[2] + KU[2]) / 2], wU = [KU[0] - eU[0] + 2 * tj, KU[1] - eU[1] + 2 * tj, KU[2] - eU[2] + 2 * tj];
              jU = [(0, zj.k)(UU, [
                [TU, wU]
              ], Dj), (0, zj.k)(UU, (0, zj.n)(eU, KU, fj), Hj)]
            }
            FU(0, OU), FU(1, (0, Jj.e)(OU, pU) ? null : pU)
          }(OU)
        }
      }
    }

    function Nj(UU, jU, eU, nU) {
      return {
        cosmeticCompanions: PU(),
        dialogue: HU(nU.localPlayerId),
        fishing: zU(nU.localPlayerId),
        furnaceSmoke: rU(),
        ironChest: FU(),
        lavaParticles: (0, lj.d)(nU.localPlayerId),
        localBlockBroken: (0, dU.c)(),
        magnetLoot: Aj(),
        worldBuilderSelection: cj()
      }
    }

    function Xj(UU, jU) {
      for (const FU of [UU, ...null !== jU && void 0 !== jU ? jU : []]) try {
        var eU;
        null === FU || void 0 === FU || null === (eU = FU.onClose) || void 0 === eU || eU.call(FU)
      } catch (nU) {
        console.error("Error in client onClose callback", nU)
      }
    }
  },
  66388: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => pU,
      h: () => KU,
      i: () => wU,
      k: () => uU,
      l: () => AU,
      n: () => qU
    });
    const nU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      FU = [0, 1, 2, 0, 2, 3],
      OU = [4, 5];

    function pU(UU, jU, eU, nU, FU) {
      for (let pU = 0; pU < 6; pU++) OU.includes(pU) === FU && lU(UU, jU, eU, nU, pU)
    }

    function KU(UU, jU, eU, nU) {
      for (let FU = 0; FU < 6; FU++) lU(UU, jU, eU, nU, FU)
    }

    function TU(UU, jU, eU, nU, FU) {
      for (let OU = 0; OU < 3; OU++) {
        const [pU, TU] = [(OU + 1) % 3, (OU + 2) % 3];
        for (const wU of [-1, 1])
          for (const qU of [-1, 1]) {
            const uU = [eU[0], eU[1], eU[2]];
            uU[pU] += wU * nU[pU] / 2, uU[TU] += qU * nU[TU] / 2;
            const AU = [FU, FU, FU];
            AU[OU] = nU[OU] + FU, KU(UU, jU, uU, AU)
          }
      }
    }

    function wU(UU, jU, eU, OU, pU) {
      for (let KU = 0; KU < 6; KU++)
        for (const TU of [0, 1]) {
          const [wU, qU, uU] = [TU + 2, TU + 1, (TU + 3) % 4], AU = UU.length / 3;
          for (const [jU, FU] of [
              [TU, qU],
              [wU, qU],
              [wU, uU],
              [TU, uU]
            ])
            for (let TU = 0; TU < 3; TU++) {
              const wU = nU[3 * (4 * KU + jU) + TU],
                qU = nU[3 * (4 * KU + FU) + TU];
              UU.push((wU + (qU - wU) * pU) * OU / 2 + eU[TU])
            }
          for (const UU of FU) jU.push(AU + UU)
        }
    }

    function qU(UU, jU, eU) {
      const nU = [jU[0] - UU[0], jU[1] - UU[1], jU[2] - UU[2]],
        FU = [(UU[0] + jU[0]) / 2, (UU[1] + jU[1]) / 2, (UU[2] + jU[2]) / 2],
        OU = [];
      for (let pU = 0; pU < 3; pU++) {
        const KU = (pU + 1) % 3,
          TU = (pU + 2) % 3;
        for (const wU of [UU[KU], jU[KU]])
          for (const qU of [UU[TU], jU[TU]]) {
            const UU = [0, 0, 0],
              jU = [eU, eU, eU];
            UU[pU] = FU[pU], jU[pU] = nU[pU] + eU, UU[KU] = wU, UU[TU] = qU, OU.push([UU, jU])
          }
      }
      return OU
    }

    function uU(UU, jU, eU) {
      const nU = jU[0][0],
        FU = [],
        OU = [];
      for (const [pU, TU] of jU) KU(FU, OU, [pU[0] - nU[0], pU[1] - nU[1], pU[2] - nU[2]], TU);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function AU(UU, jU, eU, nU) {
      const FU = [],
        OU = [];
      for (const [pU, TU, wU, qU, uU, AU] of jU) KU(FU, OU, [qU + .5, uU + .5, AU + .5], [pU, TU, wU]);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function lU(UU, jU, eU, OU, pU) {
      let [KU, TU, wU] = eU, [qU, uU, AU] = OU;
      const lU = UU.length / 3;
      for (let FU = 4 * pU; FU < 4 * pU + 4; FU++) UU.push(nU[3 * FU] * qU / 2 + KU, nU[3 * FU + 1] * uU / 2 + TU, nU[3 * FU + 2] * AU / 2 + wU);
      for (const nU of FU) jU.push(lU + nU)
    }
  },
  12898: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      d: () => FU
    });
    var nU = eU(22);
    const FU = "localBlockBroken";

    function OU() {
      return {
        onPlayerChangeBlock(UU, jU, eU, OU, pU, KU) {
          "Air" === KU && nU.m.Au(FU)
        }
      }
    }
  },
  42672: (UU, jU, eU) => {
    function nU(UU, jU) {
      return null === UU || null === jU ? UU === jU : UU[0] === jU[0] && UU[1] === jU[1] && UU[2] === jU[2]
    }

    function FU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    eU.d(jU, {
      c: () => FU,
      e: () => nU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);