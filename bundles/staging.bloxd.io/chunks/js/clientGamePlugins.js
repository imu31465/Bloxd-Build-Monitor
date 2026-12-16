export const id = 37;
export const ids = [37];
export const modules = {
  45500: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      e: () => Fw,
      h: () => Lw,
      k: () => Dw,
      m: () => jw,
      n: () => pw,
      p: () => ow
    });
    const Fw = 1.001,
      Dw = .501,
      uw = .025,
      jw = .75,
      pw = .375,
      ow = 1 - (1 - jw) / (1 - pw);
    const Lw = .08,
      Kw = 4;

    function tw() {
      const ww = Dw,
        Pw = uw,
        Uw = ww - Pw / 2,
        Fw = (2 * ww - 2 * Pw) / (2 * Kw - 1),
        jw = [];
      for (const Dw of [-Uw, Uw])
        for (const uw of [-Uw, Uw])
          for (let Uw = 0; Uw < Kw; Uw++) {
            const pw = -ww + Pw + Fw * (2 * Uw + .5);
            jw.push([Fw, Pw, Pw, pw, Dw, uw]), jw.push([Pw, Fw, Pw, Dw, pw, uw]), jw.push([Pw, Pw, Fw, Dw, uw, pw])
          }
      for (const Dw of [-Uw, Uw])
        for (const ww of [-Uw, Uw])
          for (const Fw of [-Uw, Uw]) jw.push([Pw, Pw, Pw, Dw, ww, Fw]);
      return jw
    }
  },
  45667: (ww, Pw, Uw) => {
    function Fw(ww) {
      return void 0 === ww ? void 0 : [ww[0], ww[1], ww[2]]
    }

    function Dw(ww) {
      const Pw = ww.particles;
      return {
        opts: {
          texture: Pw.texture,
          capacity: Pw.capacity,
          minLifeTime: Pw.minLifeTime,
          maxLifeTime: Pw.maxLifeTime,
          minSize: Pw.minSize,
          maxSize: Pw.maxSize,
          minEmitPower: Pw.minEmitPower,
          maxEmitPower: Pw.maxEmitPower,
          emitRate: Pw.emitRate,
          gravity: Fw(Pw.gravity),
          dir1: Fw(Pw.dir1),
          dir2: Fw(Pw.dir2),
          colorGradients: Pw.colorGradients,
          blendMode: Pw.blendMode
        },
        half: [Pw.width / 2, Pw.height / 2, Pw.depth / 2]
      }
    }
    Uw.d(Pw, {
      e: () => Dw
    })
  },
  45664: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      g: () => Kw,
      k: () => Lw,
      m: () => ew
    });
    var Fw = Uw(166),
      Dw = Uw(3313),
      uw = Uw(4918);
    const jw = {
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
      pw = ["hat", "head"];
    class ow {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = ww, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.jZ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(ww) {
        var Pw;
        const {
          feet: Uw,
          heading: Fw,
          tuning: Dw
        } = ww, uw = Math.min(Math.max(ww.dt, 0), .1), {
          pose: jw,
          jZ: pw,
          target: ow
        } = this;
        if (this.started && uw > 0) {
          const ww = Math.hypot(Uw[0] - this.lastFeet[0], Uw[1] - this.lastFeet[1], Uw[2] - this.lastFeet[2]);
          this.speed += (ww / uw - this.speed) * Math.min(uw / .15, 1)
        }
        this.lastFeet[0] = Uw[0], this.lastFeet[1] = Uw[1], this.lastFeet[2] = Uw[2];
        const Kw = this.speed > .3;
        this.stillS = Kw ? 0 : this.stillS + uw;
        const tw = this.stillS >= .6 && !this.tricking(Dw) ? "perched" : "flying";
        "flying" === tw && "perched" === jw.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += uw, this.stepTrick(Dw, "flying" === tw && Kw && this.sinceTakeOffS >= .4, uw), jw.mode = tw, jw.moving = Kw;
        const Qw = Math.sin(Fw),
          hw = Math.cos(Fw);
        "perched" === tw ? (ew(ow, Uw, Dw.perchOffset, Qw, hw), ow[1] += ww.headTopY - Uw[1]) : (ew(ow, Uw, Dw.followOffset, Qw, hw), ow[1] += Lw(Dw, ww.timeS));
        const {
          pos: Ew
        } = jw, Zw = Math.hypot(ow[0] - Ew[0], ow[1] - Ew[1], ow[2] - Ew[2]);
        if (!this.started || Zw > 8 || "perched" === tw && (this.perchLocked || Zw < .05)) this.perchLocked = this.started && "perched" === tw, Ew[0] = ow[0], Ew[1] = ow[1], Ew[2] = ow[2], pw[0] = pw[1] = pw[2] = 0;
        else {
          const ww = Dw.followStiffness;
          for (let Pw = 0; Pw < 3; Pw++) pw[Pw] += (ww * ww * (ow[Pw] - Ew[Pw]) - 2 * ww * pw[Pw]) * uw, Ew[Pw] += pw[Pw] * uw
        }
        const gw = Fw + Dw.yawOffset;
        var Ww;
        return this.started ? jw.yaw += ((Ww = gw - jw.yaw) - 2 * Math.PI * Math.round(Ww / (2 * Math.PI))) * Math.min(8 * uw, 1) : jw.yaw = gw, this.started = !0, jw.seated = "perched" === tw && this.perchLocked, jw.clip = null === (Pw = Dw.clips) || void 0 === Pw ? void 0 : Pw[this.gU(tw, Dw)], jw
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(ww) {
        return void 0 !== ww.trick && this.trickS < ww.trick.lengthS
      }
      stepTrick(ww, Pw, Uw) {
        var Fw;
        this.trickS += Uw;
        const {
          trick: Dw
        } = ww;
        Dw && void 0 !== (null === (Fw = ww.clips) || void 0 === Fw ? void 0 : Fw.trick) && Pw && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Dw)), this.untilTrickS -= Uw, this.untilTrickS <= 0 && !this.tricking(ww) && (this.trickS = 0, this.untilTrickS = this.trickGap(Dw)))
      }
      trickGap(ww) {
        let {
          minGapS: Pw,
          maxGapS: Uw
        } = ww;
        return Pw + (Uw - Pw) * this.random()
      }
      gU(ww, Pw) {
        return "perched" === ww ? this.perchLocked ? "perch" : "land" : this.tricking(Pw) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function Lw(ww, Pw) {
      return ww.bobAmplitude * Math.sin(2 * Math.PI * ww.bobHz * Pw)
    }

    function Kw(ww, Pw) {
      let Uw = uw.h;
      for (const uw of pw) {
        const pw = ww[uw];
        if (void 0 === pw) continue;
        const ow = (0, Fw.e)(jw[uw], pw);
        void 0 !== ow && ow > Uw && !tw((0, Fw.e)(Dw.i[uw], pw), Pw) && (Uw = ow)
      }
      return (Uw - uw.h) / 64
    }

    function tw(ww, Pw) {
      var Uw;
      const Fw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.attachments) && void 0 !== Uw ? Uw : [];
      return Fw.length > 0 && Fw.every((ww => {
        var Uw, Fw;
        return null !== (Uw = null === (Fw = ww.hideOnArmourPartsEquip) || void 0 === Fw ? void 0 : Fw.some(Pw)) && void 0 !== Uw && Uw
      }))
    }

    function ew(ww, Pw, Uw, Fw, Dw) {
      const [uw, jw, pw] = Uw;
      ww[0] = Pw[0] + uw * Dw + pw * Fw, ww[1] = Pw[1] + jw, ww[2] = Pw[2] - uw * Fw + pw * Dw
    }
  },
  7850: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Kw,
      e: () => tw
    });
    var Fw = Uw(7858),
      Dw = Uw(18);
    const uw = .25,
      jw = .85,
      pw = .02,
      ow = .01;

    function Lw(ww, Pw, Uw, Fw, Dw, uw, pw) {
      const {
        waveform: ow,
        pitchHz: Lw,
        attackMs: Kw,
        releaseMs: tw,
        lowpassHz: ew
      } = Uw, Qw = Dw + Fw.durationMs / 1e3, hw = Lw * 2 ** (Fw.semitones / 12), Ew = ww.createOscillator();
      Ew.type = ow, Ew.frequency.setValueAtTime(hw, Dw), Ew.frequency.exponentialRampToValueAtTime(hw * 2 ** (Fw.glideSemitones / 12), Qw);
      const Zw = Dw + Math.min(Kw, Fw.durationMs) / 1e3,
        gw = ww.createGain();
      gw.gain.setValueAtTime(0, Dw), gw.gain.linearRampToValueAtTime(uw, Zw), gw.gain.linearRampToValueAtTime(uw * jw, Math.max(Zw, Qw - tw / 1e3)), gw.gain.linearRampToValueAtTime(0, Qw);
      const Ww = [Ew];
      if (null !== ew) {
        const Pw = ww.createBiquadFilter();
        Pw.type = "lowpass", Pw.frequency.value = ew, Ww.push(Pw)
      }
      Ww.push(gw, Pw);
      for (let jw = 1; jw < Ww.length; jw++) Ww[jw - 1].connect(Ww[jw]);
      return Ew.onended = () => {
        for (const ww of Ww.slice(0, -1)) ww.disconnect();
        pw()
      }, Ew.start(Dw), Ew.stop(Qw), Ew
    }

    function Kw(ww, Pw, Uw, Fw, Dw, jw) {
      if (0 === Fw.length) return jw(), () => {};
      const Kw = uw * Uw.volume * Dw,
        tw = ww.createGain();
      tw.connect(Pw);
      const ew = ww.currentTime + pw,
        Qw = new Set;
      for (const uw of Fw) {
        const Pw = Lw(ww, tw, Uw, uw, ew + uw.atMs / 1e3, Kw * uw.level, (() => {
          Qw.delete(Pw), 0 === Qw.size && (tw.disconnect(), jw())
        }));
        Qw.add(Pw)
      }
      return () => {
        const Pw = ww.currentTime;
        tw.gain.setTargetAtTime(0, Pw, ow);
        for (const ww of Qw) try {
          ww.stop(Pw + 5 * ow)
        } catch {}
      }
    }

    function tw(ww, Pw) {
      var Uw;
      const uw = Fw.Howler.ctx,
        jw = Fw.Howler.masterGain;
      if (!uw || !jw || !Dw.d.get("soundOnFromAd")) return () => {};
      const pw = Fw.Howler;
      return null === (Uw = pw._autoResume) || void 0 === Uw || Uw.call(pw), Kw(uw, jw, ww, Pw, Dw.d.get("soundVolume"), (() => {
        var ww;
        null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
      }))
    }
  },
  66210: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      closeClientGame: () => mP,
      createDefaultClientPlugins: () => MP
    });
    var Fw = Uw(472);

    function Dw() {
      let ww;
      return {
        onCreate(Pw) {
          ww = Pw
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Pw, Uw, Dw, uw, jw, pw) {
          var ow, Lw;
          if ("Iron Chest" !== ww.getMetaInfo(jw).rootName) return;
          if (!ww.hasEffect(Pw, "Thief")) return;
          const Kw = ww.getBlockData(Uw, Dw, uw);
          return ww.getPlayerDbId(Pw) !== (null === Kw || void 0 === Kw || null === (ow = Kw.persisted) || void 0 === ow || null === (Lw = ow.shared) || void 0 === Lw ? void 0 : Lw.ownerDbId) ? (ww.sendMessage(Pw, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: Fw.z.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var uw = Uw(4014),
      jw = Uw(824);
    const pw = 8.4,
      ow = 1e-4,
      Lw = .15,
      Kw = .04,
      tw = [.12, .04, .12],
      ew = 26,
      Qw = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: ow,
        maxLifeTime: ow,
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
        blendMode: uw.g.Standard
      },
      hw = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: ew,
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
        blendMode: uw.g.Standard
      },
      Ew = [0, 0, 0],
      Zw = [0, 0, 0];

    function gw(ww) {
      const Pw = new Map;
      let Uw = null;

      function Fw(ww) {
        var Pw, Uw;
        null === (Pw = ww.bubbles) || void 0 === Pw || Pw.stop(), null === (Uw = ww.fish) || void 0 === Uw || Uw.stop()
      }

      function Dw(Uw) {
        if (!Uw.readDrawnPosition(ww, Zw)) {
          for (const ww of Pw.values()) {
            var Fw;
            null === (Fw = ww.bubbles) || void 0 === Fw || Fw.setEmitRate(0)
          }
          return
        }
        const Dw = performance.now();
        for (const [ww, jw] of Pw) {
          var uw;
          if (null === (uw = jw.bubbles) || void 0 === uw || uw.setEmitRate(0), !Uw.readDrawnPosition(ww, Ew)) continue;
          if (!((Ew[0] - Zw[0]) ** 2 + (Ew[1] - Zw[1]) ** 2 + (Ew[2] - Zw[2]) ** 2 < 900)) continue;
          const Pw = Math.max(0, jw.biteAt - Dw),
            Fw = jw.approachDurationMs > 0 ? Math.min(1, 1 - Pw / jw.approachDurationMs) : 1,
            ow = (jw.approachDurationMs - Pw) / 1e3,
            gw = jw.phase + .25 * Math.sin(1.7 * ow + jw.phase),
            Ww = Math.min(jw.approachDurationMs / 3e3 * 2.8, pw) * (1 - Fw) * (1 + .15 * Math.sin(2.1 * ow + jw.phase)),
            nw = Math.min(1, 4 * (1 - Fw)),
            sw = (.45 * Math.sin(4.1 * ow + jw.phase) + .18 * Math.sin(9.7 * ow + 2 * jw.phase)) * nw,
            aw = Ew[0] + Math.cos(gw) * Ww - Math.sin(gw) * sw,
            Aw = Math.ceil(jw.surfaceY),
            lw = Ew[2] + Math.sin(gw) * Ww + Math.cos(gw) * sw,
            {
              fishAt: dw,
              bubblesAt: Hw
            } = jw;
          dw[0] = Hw[0] = aw, dw[1] = Aw + Lw, Hw[1] = Aw + Kw, dw[2] = Hw[2] = lw, jw.fish ??= Uw.createParticles(Qw, {
            pos: dw
          }), jw.fish.moveTo(dw), jw.fish.emit(1), jw.bubbles ??= Uw.createParticles(hw, {
            pos: Hw,
            half: tw
          }), jw.bubbles.moveTo(Hw), jw.bubbles.setEmitRate(ew + 32 * (.5 + .5 * Math.sin(9 * ow + jw.phase)) ** 4 + 13 * Fw)
        }
      }
      return {
        onCreate(ww) {
          Uw = ww
        },
        onAfterRender() {
          Uw && Dw(Uw)
        },
        onClose() {
          for (const ww of Pw.values()) Fw(ww);
          Pw.clear(), Uw = null
        },
        onReceivedMessageFromServer(ww, Uw) {
          if (ww !== jw.s) return;
          const {
            hookId: Dw,
            waiting: uw
          } = Uw;
          if (uw) Pw.has(Dw) || Pw.set(Dw, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + uw.remainingMs,
            approachDurationMs: uw.durationMs,
            surfaceY: uw.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const ww = Pw.get(Dw);
            ww && Fw(ww), Pw.delete(Dw)
          }
        }
      }
    }
    var Ww = Uw(7850),
      nw = Uw(7836);

    function sw(ww) {
      let Pw, Uw = null,
        Fw = null;
      const Dw = () => {
        var ww;
        null === (ww = Fw) || void 0 === ww || ww(), Fw = null
      };
      return {
        onCreate(Fw) {
          Pw = Fw, Uw = Pw.getClientOption(ww, "dialogue")
        },
        onAfterRender() {
          if (!Pw) return;
          const uw = Pw.getClientOption(ww, "dialogue");
          if (uw === Uw) return;
          if (Uw = uw, Dw(), !uw || !1 === uw.animateIn) return;
          const {
            plan: jw,
            synth: pw
          } = (0, nw.f)(uw);
          pw && (Fw = (0, Ww.e)(pw, jw.blips))
        },
        onClose: Dw
      }
    }
    var aw = Uw(66214);
    const Aw = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      lw = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      dw = [0, 1, 2, 0, 2, 3];

    function Hw(ww, Pw, Uw) {
      var Fw;
      let [Dw, uw, jw] = Pw;
      if (ww.hasPackModel("Furnace")) return null;
      const pw = ((null !== (Fw = ww.getMetaInfo(Uw).rot) && void 0 !== Fw ? Fw : 1) - 1) * Math.PI / 2,
        ow = Math.PI + pw,
        Lw = Math.cos(ow),
        Kw = Math.sin(ow),
        tw = [];
      for (const [hw, Ew] of Aw) tw.push(hw * Lw, Ew, -hw * Kw);
      const ew = {
          positions: tw,
          indices: dw,
          uvs: lw
        },
        Qw = [Dw + .5 + .51 * Math.sin(pw), uw + .375, jw + .5 + .51 * Math.cos(pw)];
      return ww.createGameMesh(ew, {
        kind: "furnaceFire"
      }, Qw)
    }

    function qw(ww) {
      return Math.floor(ww / 200) % 3
    }

    function Mw(ww, Pw, Uw) {
      ww.setGameMesh(Pw, {
        uvOffset: [0, Uw / 3]
      })
    }
    const mw = [.12, .025, .12],
      fw = [{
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
          blendMode: uw.g.Standard,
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
          blendMode: uw.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Bw {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(ww, Pw) {
        const Uw = ww.getBlockId(Pw[0], Pw[1], Pw[2]);
        if ("Furnace" !== ww.getMetaInfo(Uw).rootName) return;
        const Fw = performance.now();
        let Dw = this.smokes.find((ww => ww.pos[0] === Pw[0] && ww.pos[1] === Pw[1] && ww.pos[2] === Pw[2] && ww.Kj === Uw));
        if (Dw || (Dw = {
            pos: [Pw[0], Pw[1], Pw[2]],
            Kj: Uw,
            endMs: Fw,
            lastBurstMs: -1 / 0,
            pending: new Array(fw.length).fill(0),
            fire: Hw(ww, Pw, Uw)
          }, this.smokes.push(Dw), null !== Dw.fire && (Mw(ww, Dw.fire, qw(Fw)), this.shownFireFrame = -1)), Dw.endMs = Fw + 6e3, this.smokes.length > 4) {
          const Pw = this.smokes.reduce(((ww, Pw) => Pw.endMs < ww.endMs ? Pw : ww));
          zw(ww, Pw), this.smokes.splice(this.smokes.indexOf(Pw), 1)
        }
        Fw - Dw.lastBurstMs >= 300 && (Dw.lastBurstMs = Fw, fw.forEach(((ww, Pw) => {
          Dw.pending[Pw] += ww.style.count
        })))
      }
      onAfterRender(ww, Pw) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const Uw = performance.now();
        this.smokes = this.smokes.filter((Pw => {
          const [Fw, Dw, uw] = Pw.pos, jw = Uw < Pw.endMs && ww.getBlockId(Fw, Dw, uw) === Pw.Kj;
          return jw || zw(ww, Pw), jw
        }));
        const Fw = qw(Uw);
        if (Fw !== this.shownFireFrame) {
          this.shownFireFrame = Fw;
          for (const Pw of this.smokes) null !== Pw.fire && Mw(ww, Pw.fire, Fw)
        }
        if (!ww.particlesEnabled()) {
          for (const ww of this.smokes) ww.pending.fill(0);
          return
        }
        const Dw = Math.min(Pw, 250) / 1e3;
        for (const uw of this.smokes) {
          const [Pw, Fw, jw] = uw.pos;
          if (0 !== ww.getBlockId(Pw, Fw + 1, jw)) {
            uw.pending.fill(0);
            continue
          }
          const pw = (uw.endMs - Uw) / 6e3,
            ow = this.centre;
          ow[0] = Pw + .5, ow[1] = Fw + 1.275, ow[2] = jw + .5, fw.forEach(((Pw, Uw) => {
            uw.pending[Uw] += Pw.perSecond * pw * Dw;
            const Fw = Math.floor(uw.pending[Uw]);
            Fw > 0 && this.emit(ww, Uw, ow, Fw) && (uw.pending[Uw] -= Fw)
          }))
        }
      }
      dispose(ww) {
        for (const Uw of this.smokes) zw(ww, Uw);
        this.smokes = [];
        for (const Uw of null !== (Pw = this.puffers) && void 0 !== Pw ? Pw : []) {
          var Pw;
          Uw.dispose()
        }
        this.puffers = null
      }
      emit(ww, Pw, Uw, Fw) {
        return this.puffers ??= fw.map((ww => {
          let {
            style: Pw,
            perSecond: Uw
          } = ww;
          const Fw = (Pw.count / .3 + Uw) * Pw.life[1];
          return new aw.c(Pw, Math.ceil(4 * Fw), mw)
        })), this.puffers[Pw].emit(ww, Uw, this.renderFrame, Fw)
      }
    }

    function zw(ww, Pw) {
      null !== Pw.fire && (ww.disposeGameMesh(Pw.fire), Pw.fire = null)
    }

    function Yw() {
      let ww;
      const Pw = new Bw;
      return {
        onCreate(Pw) {
          ww = Pw
        },
        onReceivedMessageFromServer(Uw, Fw) {
          Uw === jw.u && Pw.start(ww, Fw)
        },
        onAfterRender(Uw) {
          Pw.onAfterRender(ww, Uw)
        },
        onClose() {
          Pw.dispose(ww)
        }
      }
    }
    var Sw = Uw(958),
      iw = Uw(5775),
      kw = Uw(44838),
      xw = Uw(45664),
      Gw = Uw(45667);
    class vw {
      constructor(ww, Pw, Uw) {
        this.api = ww, this.wearer = Pw, this.name = Uw, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new xw.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new Cw(ww, {
          local: !1
        })
      }
      update(ww) {
        var Pw;
        const Uw = (0, kw.i)(this.name);
        if (!Uw) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === Uw.model && this.madeFrom.scale === Uw.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(Uw.model, Uw.scale), this.madeFrom = Uw, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!ww.petShown) return this.trail.update(this.trailOf(Uw), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const Fw = this.motion.step({
          dt: ww.dt,
          feet: ww.feet,
          heading: ww.heading,
          headTopY: ww.headTopY + this.rise,
          tuning: Uw,
          timeS: ww.timeS
        });
        this.model.setPose(Fw.pos, Fw.yaw + Math.PI), this.model.setClip(null !== (Pw = Fw.clip) && void 0 !== Pw ? Pw : null);
        const Dw = Fw.seated && ww.onDrawnHead ? Uw : null;
        Dw !== this.perchedWith && (this.perchedWith = Dw, this.setPerch()), this.setShown(!0), this.raiseNametag(Uw.nametagRaise + this.rise), this.trail.update(this.trailOf(Uw), "flying" === Fw.mode && Fw.moving ? Fw.pos : null, Fw.yaw)
      }
      allowTrail(ww) {
        this.trailAllowed = ww
      }
      wearOver(ww) {
        ww !== this.rise && (this.rise = ww, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(ww) {
        var Pw;
        return this.trailAllowed && null !== (Pw = ww.trail) && void 0 !== Pw ? Pw : null
      }
      raiseNametag(ww) {
        ww !== this.raised && (this.raised = ww, this.api.setNametagOffset(this.wearer, ww))
      }
      freeModel() {
        var ww;
        null === (ww = this.model) || void 0 === ww || ww.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var ww;
        const Pw = this.perchedWith;
        var Uw;
        if (!Pw) return void(null === (Uw = this.model) || void 0 === Uw || Uw.setPerch(null));
        const [Fw, Dw, uw] = Pw.perchOffset;
        null === (ww = this.model) || void 0 === ww || ww.setPerch({
          QU: this.wearer,
          offset: [Fw, Dw + this.rise, uw],
          yaw: Pw.yawOffset
        })
      }
      setShown(ww) {
        this.model && ww !== this.shown && (this.shown = ww, this.model.setVisible(ww))
      }
    }
    class Cw {
      constructor(ww, Pw) {
        this.api = ww, this.opts = Pw, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== Pw;
        if (ww !== this.madeFrom && this.stop(), !ww) return;
        const Dw = Fw && null !== Pw;
        if (Pw) {
          const {
            centre: Fw
          } = this;
          if ((0, xw.m)(Fw, Pw, ww.offset, Math.sin(Uw), Math.cos(Uw)), this.particles) this.particles.moveTo(Fw, this.half);
          else if (Dw) {
            const Pw = (0, Gw.e)(ww);
            this.half = Pw.half, this.particles = this.api.createParticles({
              ...Pw.opts,
              isLocal: this.opts.local
            }, {
              pos: Fw,
              half: Pw.half
            }), this.madeFrom = ww, this.emitting = !0
          }
        }
        this.particles && Dw !== this.emitting && (this.emitting = Dw, this.particles.setEmitRate(Dw ? ww.particles.emitRate : 0))
      }
      stop() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class yw {
      constructor(ww, Pw) {
        this.name = Pw, this.particles = void 0, this.particles = new Cw(ww, {
          local: !0
        })
      }
      update(ww) {
        const Pw = (0, kw.f)(this.name),
          Uw = null !== Pw && ww.auraShown;
        this.particles.update(Pw, ww.placed ? ww.feet : null, ww.heading, Uw)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Rw = .25,
      Ow = 48,
      Tw = 4,
      Jw = 24,
      Vw = 12,
      rw = 12,
      Iw = .6,
      Xw = 1 / Sw.h.playerEyeToHeightRatio;

    function Nw(ww, Pw, Uw) {
      const Fw = ww.filter((ww => ww[Pw] <= Ow));
      return Fw.sort(((ww, Uw) => ww[Pw] - Uw[Pw])), new Set(Fw.slice(0, Uw).map((ww => ww.id)))
    }

    function bw() {
      let ww;
      const Pw = new Map;
      let Uw = 0,
        Fw = 0;
      const Dw = [0, 0, 0],
        uw = (0, iw.d)();
      let jw = !1,
        pw = 0;
      const ow = {
        feet: Dw,
        placed: !1,
        heading: 0,
        headTopY: 0,
        petShown: !1,
        auraShown: !1,
        onDrawnHead: !0,
        dt: 0,
        timeS: 0
      };

      function Lw(ww) {
        var Pw, Uw;
        null === (Pw = ww.pet) || void 0 === Pw || Pw.dispose(), null === (Uw = ww.aura) || void 0 === Uw || Uw.stop()
      }

      function Kw(Pw, Uw) {
        var Fw, uw;
        const {
          id: jw
        } = Pw, Lw = ww.readDrawnPosition(jw, Dw) ? ww.getDrawnHeading(jw) : null, Kw = null === Lw ? null : ww.getDrawnEyeHeight(jw);
        if (ow.placed = null !== Lw && null !== Kw, ow.petShown = !1, ow.auraShown = !1, null !== Lw && null !== Kw) {
          const Fw = Uw.cameraPosition;
          ow.heading = Lw, ow.headTopY = Dw[1] + Kw * Xw;
          const uw = ww.isAlive(jw),
            pw = uw && ww.isLocalPlayer(jw) && Math.hypot(Fw[0] - Dw[0], Fw[1] - Dw[1] - Kw, Fw[2] - Dw[2]) < Iw;
          ow.onDrawnHead = !pw, pw ? (ow.heading = Uw.cameraHeading, ow.petShown = null !== Pw.pet && ww.showOwnInFirstPerson(Pw.pet.name), ow.auraShown = null !== Pw.aura && ww.showOwnInFirstPerson(Pw.aura.name)) : ow.petShown = ow.auraShown = uw && ww.isEntityDrawn(jw)
        }
        null === (Fw = Pw.pet) || void 0 === Fw || Fw.update(ow), null === (uw = Pw.aura) || void 0 === uw || uw.update(ow), pw += (Pw.pet && ow.petShown ? 1 : 0) + (Pw.aura && ow.auraShown ? 1 : 0)
      }
      return {
        onCreate(Pw) {
          ww = Pw
        },
        onAfterRender(tw, ew) {
          const Qw = tw / 1e3;
          Fw += Qw, Uw -= Qw, Uw <= 0 && (Uw = Rw, function(Uw) {
            const Fw = [];
            (0, iw.b)(uw);
            for (const jw of ww.getPlayerIds()) {
              const pw = ww.getPlayerCosmetics(jw);
              if (!pw || !ww.readDrawnPosition(jw, Dw)) continue;
              const ow = (0, kw.d)(pw, "pet"),
                Lw = (0, kw.d)(pw, "aura"),
                Kw = Math.hypot(Dw[0] - Uw[0], Dw[1] - Uw[1], Dw[2] - Uw[2]);
              if (Kw <= Ow && ww.isAlive(jw) && (ww.isLocalPlayer(jw) || ww.isEntityDrawn(jw)) && (0, iw.o)(uw, pw, null !== Lw, null !== ow), null === ow && null === Lw) continue;
              const tw = Pw.get(jw);
              Fw.push({
                id: jw,
                pet: ow,
                aura: Lw,
                rise: null === ow ? 0 : (0, xw.g)(pw, (Pw => ww.isArmourPartWorn(jw, Pw))),
                petDist: null === ow ? 1 / 0 : Kw - (null !== tw && void 0 !== tw && tw.pet ? Tw : 0),
                auraDist: null === Lw ? 1 / 0 : Kw - (null !== tw && void 0 !== tw && tw.aura ? Tw : 0)
              })
            }
            const pw = Nw(Fw, "petDist", Jw),
              ow = ww.particlesEnabled(),
              Kw = ow ? Nw(Fw, "auraDist", Vw) : new Set,
              tw = ow ? Nw(Fw.filter((ww => {
                var Pw;
                return null !== ww.pet && pw.has(ww.id) && void 0 !== (null === (Pw = (0, kw.i)(ww.pet)) || void 0 === Pw ? void 0 : Pw.trail)
              })), "petDist", rw) : new Set,
              ew = new Set;
            for (const {
                id: Dw,
                pet: uw,
                aura: jw,
                rise: Lw
              }
              of Fw) {
              var Qw, hw, Ew, Zw, gw;
              const Uw = null !== (Qw = Pw.get(Dw)) && void 0 !== Qw ? Qw : {
                  id: Dw,
                  pet: null,
                  aura: null
                },
                Fw = pw.has(Dw) ? uw : null,
                ow = Kw.has(Dw) ? jw : null;
              var Ww, nw, sw;
              (null === (hw = Uw.pet) || void 0 === hw ? void 0 : hw.name) !== Fw ? (null === (Ww = Uw.pet) || void 0 === Ww || Ww.dispose(), Uw.pet = null === Fw ? null : new vw(ww, Dw, Fw)) : null === (nw = Uw.pet) || void 0 === nw || nw.refreshNametag(), null === (Ew = Uw.pet) || void 0 === Ew || Ew.wearOver(Lw), null === (Zw = Uw.pet) || void 0 === Zw || Zw.allowTrail(tw.has(Dw)), (null === (gw = Uw.aura) || void 0 === gw ? void 0 : gw.name) !== ow && (null === (sw = Uw.aura) || void 0 === sw || sw.stop(), Uw.aura = null === ow ? null : new yw(ww, ow)), (Uw.pet || Uw.aura) && (Pw.set(Dw, Uw), ew.add(Dw))
            }
            for (const [ww, Dw] of Pw) ew.has(ww) || (Lw(Dw), Pw.delete(ww));
            jw = !0
          }(ew.cameraPosition)), ow.dt = Qw, ow.timeS = Fw, pw = 0;
          for (const ww of Pw.values()) Kw(ww, ew);
          jw && (jw = !1, (0, iw.h)(uw, pw))
        },
        onClose() {
          for (const ww of Pw.values()) Lw(ww);
          Pw.clear()
        }
      }
    }
    var wP = Uw(12084);
    const PP = "skyblockLoot",
      UP = "autoPickupClick";
    var FP = Uw(2265);

    function DP(ww, Pw) {
      return [{
        timeFraction: 0,
        minColor: [255 * ww[0], 255 * ww[1], 255 * ww[2], 1],
        maxColor: [255 * Pw[0], 255 * Pw[1], 255 * Pw[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const uP = [0, 0, 0],
      jP = {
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
        dir1: uP,
        dir2: uP,
        blendMode: uw.g.OneOne
      },
      pP = {
        ...jP,
        colorGradients: DP([1, .88, .38], [1, .65, .15])
      },
      oP = {
        ...jP,
        colorGradients: DP([.55, .95, 1], [.9, 1, 1])
      },
      LP = [.5, .5, .5],
      KP = {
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
        colorGradients: DP([1, .12, .12], [1, .35, .2]),
        blendMode: uw.g.OneOne
      };
    class tP {
      constructor() {
        this.drops = new Map
      }
      Gt(ww, Pw) {
        if ("overflowFlash" === Pw.kind) {
          const [Uw, Fw, Dw] = Pw.position, uw = ww.createParticles(KP, {
            pos: [Uw, Fw, Dw],
            half: LP
          });
          return uw.emit(18), void uw.stop()
        }
        this.drops.has(Pw.itemId) || this.drops.set(Pw.itemId, {
          owner: Pw.owner,
          cosmetic: Pw.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      yt(ww) {
        if (0 === this.drops.size) return;
        const Pw = performance.now(),
          Uw = ww.getCameraPosition();
        let Fw = 0;
        for (const uw of this.drops.values()) null !== uw.particles && Fw++;
        for (const [uw, jw] of this.drops) {
          const pw = ww.getPositionView(uw);
          if (null === pw) {
            var Dw;
            if (jw.seen || Pw - jw.markedAt > 5e3) null !== jw.particles && Fw--, null === (Dw = jw.particles) || void 0 === Dw || Dw.stop(), this.drops.delete(uw);
            continue
          }
          jw.cosmetic || !ww.isLocalPlayer(jw.owner) || jw.pickupDelayCleared || (ww.clearPickupDelay(uw), jw.pickupDelayCleared = !0);
          const ow = jw.lastPosition,
            Lw = jw.seen && (pw[0] - ow[0]) ** 2 + (pw[1] - ow[1]) ** 2 + (pw[2] - ow[2]) ** 2 > 4e-4,
            Kw = (pw[0] - Uw[0]) ** 2 + (pw[1] - Uw[1]) ** 2 + (pw[2] - Uw[2]) ** 2 < 2025;
          jw.seen = !0, ow[0] = pw[0], ow[1] = pw[1], ow[2] = pw[2], Lw && (jw.lastMovingAt = Pw), null !== jw.particles && (!Kw || Pw - jw.lastMovingAt > 500) && (jw.particles.stop(), jw.particles = null, Fw--), Lw && Kw && null === jw.particles && Fw < 32 && (jw.particles = ww.createParticles(jw.cosmetic ? oP : pP, {
            pos: pw
          }), Fw++), null !== jw.particles && (jw.particles.moveTo(pw), jw.particles.setEmitRate(Lw ? 12 : 0)), !Lw && null === jw.particles && Pw - Math.max(jw.lastMovingAt, jw.markedAt) > 2e3 && this.drops.delete(uw)
        }
      }
      dispose() {
        for (const Pw of this.drops.values()) {
          var ww;
          null === (ww = Pw.particles) || void 0 === ww || ww.stop()
        }
        this.drops.clear()
      }
    }
    const eP = new Set;

    function QP() {
      let ww;
      const Pw = new tP;
      return {
        onCreate(Pw) {
          ww = Pw
        },
        onReceivedMessageFromServer(Uw, Fw) {
          if (Uw === PP) Pw.Gt(ww, Fw);
          else if (Uw === UP) {
            const ww = Fw,
              Pw = `${ww.id}|${ww.value}`;
            eP.has(Pw) || (eP.add(Pw), (0, FP.g)({
              id: ww.id,
              value: ww.value
            }))
          }
        },
        yt() {
          Pw.yt(ww)
        },
        onClose() {
          Pw.dispose()
        }
      }
    }
    var hP = Uw(66221),
      EP = Uw(42225);
    const ZP = "worldBuilderSelection";
    var gP = Uw(45500),
      WP = Uw(66223);
    const nP = .06,
      sP = .02,
      aP = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      AP = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      lP = (gP.k + sP) / gP.k,
      dP = (0, gP.d)().map((ww => {
        let [Pw, Uw, Fw, Dw, uw, jw] = ww;
        return [Pw * lP, Uw * lP, Fw * lP, Dw * lP, uw * lP, jw * lP]
      })),
      HP = [{
        rgb: [1, .45, .35],
        alpha: gP.m
      }, {
        rgb: [.35, .65, 1],
        alpha: gP.m
      }];

    function qP() {
      let ww, Pw = [];
      const Uw = [null, null];

      function Dw(Pw, Fw) {
        const Dw = Uw[Pw];
        null !== Dw ? ww.setGameMesh(Dw, Fw ? {
          anchor: Fw,
          visible: !0
        } : {
          visible: !1
        }) : Fw && (Uw[Pw] = (0, WP.q)(ww, dP, HP[Pw], Fw))
      }
      return {
        onCreate(Pw) {
          ww = Pw
        },
        onReceivedMessageFromServer(Uw, uw) {
          Uw === ZP && function(Uw) {
            let [uw, jw] = Uw;
            for (const Fw of Pw) ww.disposeGameMesh(Fw);
            if (Pw = [], uw && jw) {
              const {
                low: Uw,
                high: Dw
              } = (0, Fw._b)(uw, jw), pw = [Dw[0] + 1, Dw[1] + 1, Dw[2] + 1], ow = [(Uw[0] + pw[0]) / 2, (Uw[1] + pw[1]) / 2, (Uw[2] + pw[2]) / 2], Lw = [pw[0] - Uw[0] + 2 * sP, pw[1] - Uw[1] + 2 * sP, pw[2] - Uw[2] + 2 * sP];
              Pw = [(0, WP.n)(ww, [
                [ow, Lw]
              ], AP), (0, WP.n)(ww, (0, WP.r)(Uw, pw, nP), aP)]
            }
            Dw(0, uw), Dw(1, (0, EP.i)(uw, jw) ? null : jw)
          }(uw)
        }
      }
    }

    function MP(ww, Pw, Uw, Fw) {
      return {
        cosmeticCompanions: bw(),
        dialogue: sw(Fw.localPlayerId),
        fishing: gw(Fw.localPlayerId),
        furnaceSmoke: Yw(),
        ironChest: Dw(),
        lavaParticles: (0, hP.c)(Fw.localPlayerId),
        localBlockBroken: (0, wP.b)(),
        magnetLoot: QP(),
        worldBuilderSelection: qP()
      }
    }

    function mP(ww, Pw) {
      for (const Dw of [ww, ...null !== Pw && void 0 !== Pw ? Pw : []]) try {
        var Uw;
        null === Dw || void 0 === Dw || null === (Uw = Dw.onClose) || void 0 === Uw || Uw.call(Dw)
      } catch (Fw) {
        console.error("Error in client onClose callback", Fw)
      }
    }
  },
  66223: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      e: () => jw,
      i: () => pw,
      j: () => Lw,
      n: () => tw,
      q: () => ew,
      r: () => Kw
    });
    const Fw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Dw = [0, 1, 2, 0, 2, 3],
      uw = [4, 5];

    function jw(ww, Pw, Uw, Fw, Dw) {
      for (let jw = 0; jw < 6; jw++) uw.includes(jw) === Dw && Qw(ww, Pw, Uw, Fw, jw)
    }

    function pw(ww, Pw, Uw, Fw) {
      for (let Dw = 0; Dw < 6; Dw++) Qw(ww, Pw, Uw, Fw, Dw)
    }

    function ow(ww, Pw, Uw, Fw, Dw) {
      for (let uw = 0; uw < 3; uw++) {
        const [jw, ow] = [(uw + 1) % 3, (uw + 2) % 3];
        for (const Lw of [-1, 1])
          for (const Kw of [-1, 1]) {
            const tw = [Uw[0], Uw[1], Uw[2]];
            tw[jw] += Lw * Fw[jw] / 2, tw[ow] += Kw * Fw[ow] / 2;
            const ew = [Dw, Dw, Dw];
            ew[uw] = Fw[uw] + Dw, pw(ww, Pw, tw, ew)
          }
      }
    }

    function Lw(ww, Pw, Uw, uw, jw) {
      for (let pw = 0; pw < 6; pw++)
        for (const ow of [0, 1]) {
          const [Lw, Kw, tw] = [ow + 2, ow + 1, (ow + 3) % 4], ew = ww.length / 3;
          for (const [Pw, Dw] of [
              [ow, Kw],
              [Lw, Kw],
              [Lw, tw],
              [ow, tw]
            ])
            for (let ow = 0; ow < 3; ow++) {
              const Lw = Fw[3 * (4 * pw + Pw) + ow],
                Kw = Fw[3 * (4 * pw + Dw) + ow];
              ww.push((Lw + (Kw - Lw) * jw) * uw / 2 + Uw[ow])
            }
          for (const ww of Dw) Pw.push(ew + ww)
        }
    }

    function Kw(ww, Pw, Uw) {
      const Fw = [Pw[0] - ww[0], Pw[1] - ww[1], Pw[2] - ww[2]],
        Dw = [(ww[0] + Pw[0]) / 2, (ww[1] + Pw[1]) / 2, (ww[2] + Pw[2]) / 2],
        uw = [];
      for (let jw = 0; jw < 3; jw++) {
        const pw = (jw + 1) % 3,
          ow = (jw + 2) % 3;
        for (const Lw of [ww[pw], Pw[pw]])
          for (const Kw of [ww[ow], Pw[ow]]) {
            const ww = [0, 0, 0],
              Pw = [Uw, Uw, Uw];
            ww[jw] = Dw[jw], Pw[jw] = Fw[jw] + Uw, ww[pw] = Lw, ww[ow] = Kw, uw.push([ww, Pw])
          }
      }
      return uw
    }

    function tw(ww, Pw, Uw) {
      const Fw = Pw[0][0],
        Dw = [],
        uw = [];
      for (const [jw, ow] of Pw) pw(Dw, uw, [jw[0] - Fw[0], jw[1] - Fw[1], jw[2] - Fw[2]], ow);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function ew(ww, Pw, Uw, Fw) {
      const Dw = [],
        uw = [];
      for (const [jw, ow, Lw, Kw, tw, ew] of Pw) pw(Dw, uw, [Kw + .5, tw + .5, ew + .5], [jw, ow, Lw]);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function Qw(ww, Pw, Uw, uw, jw) {
      let [pw, ow, Lw] = Uw, [Kw, tw, ew] = uw;
      const Qw = ww.length / 3;
      for (let Dw = 4 * jw; Dw < 4 * jw + 4; Dw++) ww.push(Fw[3 * Dw] * Kw / 2 + pw, Fw[3 * Dw + 1] * tw / 2 + ow, Fw[3 * Dw + 2] * ew / 2 + Lw);
      for (const Fw of Dw) Pw.push(Qw + Fw)
    }
  },
  12084: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => Dw
    });
    var Fw = Uw(25);
    const Dw = "localBlockBroken";

    function uw() {
      return {
        onPlayerChangeBlock(ww, Pw, Uw, uw, jw, pw) {
          "Air" === pw && Fw.l.Kt(Dw)
        }
      }
    }
  },
  42225: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return null === ww || null === Pw ? ww === Pw : ww[0] === Pw[0] && ww[1] === Pw[1] && ww[2] === Pw[2]
    }

    function Dw(ww) {
      return [ww[0] + .5, ww[1] + .5, ww[2] + .5]
    }
    Uw.d(Pw, {
      e: () => Dw,
      i: () => Fw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);