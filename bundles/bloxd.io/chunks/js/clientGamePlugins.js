export const id = 37;
export const ids = [37];
export const modules = {
  45514: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => rk,
      k: () => yk,
      m: () => Yk,
      n: () => wk,
      p: () => Tk,
      s: () => ck
    });
    const rk = 1.001,
      Yk = .501,
      Qk = .025,
      wk = .75,
      Tk = .375,
      ck = 1 - (1 - wk) / (1 - Tk);
    const yk = .08,
      Uk = 4;

    function Ak() {
      const kk = Yk,
        Rk = Qk,
        jk = kk - Rk / 2,
        rk = (2 * kk - 2 * Rk) / (2 * Uk - 1),
        wk = [];
      for (const Yk of [-jk, jk])
        for (const Qk of [-jk, jk])
          for (let jk = 0; jk < Uk; jk++) {
            const Tk = -kk + Rk + rk * (2 * jk + .5);
            wk.push([rk, Rk, Rk, Tk, Yk, Qk]), wk.push([Rk, rk, Rk, Yk, Tk, Qk]), wk.push([Rk, Rk, rk, Yk, Qk, Tk])
          }
      for (const Yk of [-jk, jk])
        for (const kk of [-jk, jk])
          for (const rk of [-jk, jk]) wk.push([Rk, Rk, Rk, Yk, kk, rk]);
      return wk
    }
  },
  45675: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => wk
    });
    var rk = jk(3992);

    function Yk(kk) {
      return void 0 === kk ? void 0 : [kk[0], kk[1], kk[2]]
    }

    function Qk(kk) {
      const Rk = kk.particles;
      return {
        opts: {
          texture: Rk.texture,
          capacity: Rk.capacity,
          minLifeTime: Rk.minLifeTime,
          maxLifeTime: Rk.maxLifeTime,
          minSize: Rk.minSize,
          maxSize: Rk.maxSize,
          minEmitPower: Rk.minEmitPower,
          maxEmitPower: Rk.maxEmitPower,
          emitRate: Rk.emitRate,
          gravity: Yk(Rk.gravity),
          dir1: Yk(Rk.dir1),
          dir2: Yk(Rk.dir2),
          colorGradients: Rk.colorGradients,
          blendMode: Rk.blendMode
        },
        half: [Rk.width / 2, Rk.height / 2, Rk.depth / 2]
      }
    }

    function wk(kk, Rk) {
      const jk = jk => {
        switch (kk.blendMode) {
          case rk.g.OneOne:
            return [jk[0] * Rk, jk[1] * Rk, jk[2] * Rk, jk[3]];
          case rk.g.Multiply:
            return [255 - (255 - jk[0]) * Rk, 255 - (255 - jk[1]) * Rk, 255 - (255 - jk[2]) * Rk, jk[3]];
          default:
            return [jk[0], jk[1], jk[2], jk[3] * Rk]
        }
      };
      return {
        ...kk,
        colorGradients: kk.colorGradients.map((kk => ({
          ...kk,
          minColor: jk(kk.minColor),
          ...kk.maxColor && {
            maxColor: jk(kk.maxColor)
          }
        })))
      }
    }
  },
  45668: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      i: () => Uk,
      k: () => yk,
      n: () => Ck
    });
    var rk = jk(163),
      Yk = jk(3284),
      Qk = jk(4917);
    const wk = {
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
      Tk = ["hat", "head"];
    class ck {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = kk, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.RD = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(kk) {
        var Rk;
        const {
          feet: jk,
          heading: rk,
          tuning: Yk
        } = kk, Qk = Math.min(Math.max(kk.dt, 0), .1), {
          pose: wk,
          RD: Tk,
          target: ck
        } = this;
        if (this.started && Qk > 0) {
          const kk = Math.hypot(jk[0] - this.lastFeet[0], jk[1] - this.lastFeet[1], jk[2] - this.lastFeet[2]);
          this.speed += (kk / Qk - this.speed) * Math.min(Qk / .15, 1)
        }
        this.lastFeet[0] = jk[0], this.lastFeet[1] = jk[1], this.lastFeet[2] = jk[2];
        const Uk = this.speed > .3;
        this.stillS = Uk ? 0 : this.stillS + Qk;
        const Ak = this.stillS >= .6 && !this.tricking(Yk) ? "perched" : "flying";
        "flying" === Ak && "perched" === wk.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += Qk, this.stepTrick(Yk, "flying" === Ak && Uk && this.sinceTakeOffS >= .4, Qk), wk.mode = Ak, wk.moving = Uk;
        const Ek = Math.sin(rk),
          Gk = Math.cos(rk);
        "perched" === Ak ? (Ck(ck, jk, Yk.perchOffset, Ek, Gk), ck[1] += kk.headTopY - jk[1]) : (Ck(ck, jk, Yk.followOffset, Ek, Gk), ck[1] += yk(Yk, kk.timeS));
        const {
          pos: Lk
        } = wk, Dk = Math.hypot(ck[0] - Lk[0], ck[1] - Lk[1], ck[2] - Lk[2]);
        if (!this.started || Dk > 8 || "perched" === Ak && (this.perchLocked || Dk < .05)) this.perchLocked = this.started && "perched" === Ak, Lk[0] = ck[0], Lk[1] = ck[1], Lk[2] = ck[2], Tk[0] = Tk[1] = Tk[2] = 0;
        else {
          const kk = Yk.followStiffness;
          for (let Rk = 0; Rk < 3; Rk++) Tk[Rk] += (kk * kk * (ck[Rk] - Lk[Rk]) - 2 * kk * Tk[Rk]) * Qk, Lk[Rk] += Tk[Rk] * Qk
        }
        const bk = rk + Yk.yawOffset;
        var Bk;
        return this.started ? wk.yaw += ((Bk = bk - wk.yaw) - 2 * Math.PI * Math.round(Bk / (2 * Math.PI))) * Math.min(8 * Qk, 1) : wk.yaw = bk, this.started = !0, wk.seated = "perched" === Ak && this.perchLocked, wk.clip = null === (Rk = Yk.clips) || void 0 === Rk ? void 0 : Rk[this.tQ(Ak, Yk)], wk
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(kk) {
        return void 0 !== kk.trick && this.trickS < kk.trick.lengthS
      }
      stepTrick(kk, Rk, jk) {
        var rk;
        this.trickS += jk;
        const {
          trick: Yk
        } = kk;
        Yk && void 0 !== (null === (rk = kk.clips) || void 0 === rk ? void 0 : rk.trick) && Rk && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Yk)), this.untilTrickS -= jk, this.untilTrickS <= 0 && !this.tricking(kk) && (this.trickS = 0, this.untilTrickS = this.trickGap(Yk)))
      }
      trickGap(kk) {
        let {
          minGapS: Rk,
          maxGapS: jk
        } = kk;
        return Rk + (jk - Rk) * this.random()
      }
      tQ(kk, Rk) {
        return "perched" === kk ? this.perchLocked ? "perch" : "land" : this.tricking(Rk) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function yk(kk, Rk) {
      return kk.bobAmplitude * Math.sin(2 * Math.PI * kk.bobHz * Rk)
    }

    function Uk(kk, Rk) {
      let jk = Qk.f;
      for (const Qk of Tk) {
        const Tk = kk[Qk];
        if (void 0 === Tk) continue;
        const ck = (0, rk.b)(wk[Qk], Tk);
        void 0 !== ck && ck > jk && !Ak((0, rk.b)(Yk.i[Qk], Tk), Rk) && (jk = ck)
      }
      return (jk - Qk.f) / 64
    }

    function Ak(kk, Rk) {
      var jk;
      const rk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.attachments) && void 0 !== jk ? jk : [];
      return rk.length > 0 && rk.every((kk => {
        var jk, rk;
        return null !== (jk = null === (rk = kk.hideOnArmourPartsEquip) || void 0 === rk ? void 0 : rk.some(Rk)) && void 0 !== jk && jk
      }))
    }

    function Ck(kk, Rk, jk, rk, Yk) {
      const [Qk, wk, Tk] = jk;
      kk[0] = Rk[0] + Qk * Yk + Tk * rk, kk[1] = Rk[1] + wk, kk[2] = Rk[2] - Qk * rk + Tk * Yk
    }
  },
  7864: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      i: () => Ak
    });
    var rk = jk(7872),
      Yk = jk(21);
    const Qk = .25,
      wk = .85,
      Tk = .02,
      ck = .01;

    function yk(kk, Rk, jk, rk, Yk, Qk, Tk) {
      const {
        waveform: ck,
        pitchHz: yk,
        attackMs: Uk,
        releaseMs: Ak,
        lowpassHz: Ck
      } = jk, Ek = Yk + rk.durationMs / 1e3, Gk = yk * 2 ** (rk.semitones / 12), Lk = kk.createOscillator();
      Lk.type = ck, Lk.frequency.setValueAtTime(Gk, Yk), Lk.frequency.exponentialRampToValueAtTime(Gk * 2 ** (rk.glideSemitones / 12), Ek);
      const Dk = Yk + Math.min(Uk, rk.durationMs) / 1e3,
        bk = kk.createGain();
      bk.gain.setValueAtTime(0, Yk), bk.gain.linearRampToValueAtTime(Qk, Dk), bk.gain.linearRampToValueAtTime(Qk * wk, Math.max(Dk, Ek - Ak / 1e3)), bk.gain.linearRampToValueAtTime(0, Ek);
      const Bk = [Lk];
      if (null !== Ck) {
        const Rk = kk.createBiquadFilter();
        Rk.type = "lowpass", Rk.frequency.value = Ck, Bk.push(Rk)
      }
      Bk.push(bk, Rk);
      for (let wk = 1; wk < Bk.length; wk++) Bk[wk - 1].connect(Bk[wk]);
      return Lk.onended = () => {
        for (const kk of Bk.slice(0, -1)) kk.disconnect();
        Tk()
      }, Lk.start(Yk), Lk.stop(Ek), Lk
    }

    function Uk(kk, Rk, jk, rk, Yk, wk) {
      if (0 === rk.length) return wk(), () => {};
      const Uk = Qk * jk.volume * Yk,
        Ak = kk.createGain();
      Ak.connect(Rk);
      const Ck = kk.currentTime + Tk,
        Ek = new Set;
      for (const Qk of rk) {
        const Rk = yk(kk, Ak, jk, Qk, Ck + Qk.atMs / 1e3, Uk * Qk.level, (() => {
          Ek.delete(Rk), 0 === Ek.size && (Ak.disconnect(), wk())
        }));
        Ek.add(Rk)
      }
      return () => {
        const Rk = kk.currentTime;
        Ak.gain.setTargetAtTime(0, Rk, ck);
        for (const kk of Ek) try {
          kk.stop(Rk + 5 * ck)
        } catch {}
      }
    }

    function Ak(kk, Rk) {
      var jk;
      const Qk = rk.Howler.ctx,
        wk = rk.Howler.masterGain;
      if (!Qk || !wk || !Yk.c.get("soundOnFromAd")) return () => {};
      const Tk = rk.Howler;
      return null === (jk = Tk._autoResume) || void 0 === jk || jk.call(Tk), Uk(Qk, wk, kk, Rk, Yk.c.get("soundVolume"), (() => {
        var kk;
        null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
      }))
    }
  },
  66152: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      closeClientGame: () => HR,
      createDefaultClientPlugins: () => FR
    });
    var rk = jk(472);

    function Yk() {
      let kk;
      return {
        onCreate(Rk) {
          kk = Rk
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(Rk, jk, Yk, Qk, wk, Tk) {
          var ck, yk;
          if ("Iron Chest" !== kk.getMetaInfo(wk).rootName) return;
          if (!kk.hasEffect(Rk, "Thief")) return;
          const Uk = kk.getBlockData(jk, Yk, Qk);
          return kk.getPlayerDbId(Rk) !== (null === Uk || void 0 === Uk || null === (ck = Uk.persisted) || void 0 === ck || null === (yk = ck.shared) || void 0 === yk ? void 0 : yk.ownerDbId) ? (kk.sendMessage(Rk, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: rk.B.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var Qk = jk(3992),
      wk = jk(791);
    const Tk = 8.4,
      ck = 1e-4,
      yk = .15,
      Uk = .04,
      Ak = [.12, .04, .12],
      Ck = 26,
      Ek = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: ck,
        maxLifeTime: ck,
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
        blendMode: Qk.g.Standard
      },
      Gk = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: Ck,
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
        blendMode: Qk.g.Standard
      },
      Lk = [0, 0, 0],
      Dk = [0, 0, 0];

    function bk(kk) {
      const Rk = new Map;
      let jk = null;

      function rk(kk) {
        var Rk, jk;
        null === (Rk = kk.bubbles) || void 0 === Rk || Rk.stop(), null === (jk = kk.fish) || void 0 === jk || jk.stop()
      }

      function Yk(jk) {
        if (!jk.readDrawnPosition(kk, Dk)) {
          for (const kk of Rk.values()) {
            var rk;
            null === (rk = kk.bubbles) || void 0 === rk || rk.setEmitRate(0)
          }
          return
        }
        const Yk = performance.now();
        for (const [kk, wk] of Rk) {
          var Qk;
          if (null === (Qk = wk.bubbles) || void 0 === Qk || Qk.setEmitRate(0), !jk.readDrawnPosition(kk, Lk)) continue;
          if (!((Lk[0] - Dk[0]) ** 2 + (Lk[1] - Dk[1]) ** 2 + (Lk[2] - Dk[2]) ** 2 < 900)) continue;
          const Rk = Math.max(0, wk.biteAt - Yk),
            rk = wk.approachDurationMs > 0 ? Math.min(1, 1 - Rk / wk.approachDurationMs) : 1,
            ck = (wk.approachDurationMs - Rk) / 1e3,
            bk = wk.phase + .25 * Math.sin(1.7 * ck + wk.phase),
            Bk = Math.min(wk.approachDurationMs / 3e3 * 2.8, Tk) * (1 - rk) * (1 + .15 * Math.sin(2.1 * ck + wk.phase)),
            Ik = Math.min(1, 4 * (1 - rk)),
            dk = (.45 * Math.sin(4.1 * ck + wk.phase) + .18 * Math.sin(9.7 * ck + 2 * wk.phase)) * Ik,
            lk = Lk[0] + Math.cos(bk) * Bk - Math.sin(bk) * dk,
            Sk = Math.ceil(wk.surfaceY),
            qk = Lk[2] + Math.sin(bk) * Bk + Math.cos(bk) * dk,
            {
              fishAt: nk,
              bubblesAt: Kk
            } = wk;
          nk[0] = Kk[0] = lk, nk[1] = Sk + yk, Kk[1] = Sk + Uk, nk[2] = Kk[2] = qk, wk.fish ??= jk.createParticles(Ek, {
            pos: nk
          }), wk.fish.moveTo(nk), wk.fish.emit(1), wk.bubbles ??= jk.createParticles(Gk, {
            pos: Kk,
            half: Ak
          }), wk.bubbles.moveTo(Kk), wk.bubbles.setEmitRate(Ck + 32 * (.5 + .5 * Math.sin(9 * ck + wk.phase)) ** 4 + 13 * rk)
        }
      }
      return {
        onCreate(kk) {
          jk = kk
        },
        onAfterRender() {
          jk && Yk(jk)
        },
        onClose() {
          for (const kk of Rk.values()) rk(kk);
          Rk.clear(), jk = null
        },
        onReceivedMessageFromServer(kk, jk) {
          if (kk !== wk.B) return;
          const {
            hookId: Yk,
            waiting: Qk
          } = jk;
          if (Qk) Rk.has(Yk) || Rk.set(Yk, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + Qk.remainingMs,
            approachDurationMs: Qk.durationMs,
            surfaceY: Qk.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const kk = Rk.get(Yk);
            kk && rk(kk), Rk.delete(Yk)
          }
        }
      }
    }
    var Bk = jk(7864),
      Ik = jk(7853);

    function dk(kk) {
      let Rk, jk = null,
        rk = null;
      const Yk = () => {
        var kk;
        null === (kk = rk) || void 0 === kk || kk(), rk = null
      };
      return {
        onCreate(rk) {
          Rk = rk, jk = Rk.getClientOption(kk, "dialogue")
        },
        onAfterRender() {
          if (!Rk) return;
          const Qk = Rk.getClientOption(kk, "dialogue");
          if (Qk === jk) return;
          if (jk = Qk, Yk(), !Qk || !1 === Qk.animateIn) return;
          const {
            plan: wk,
            synth: Tk
          } = (0, Ik.e)(Qk);
          Tk && (rk = (0, Bk.i)(Tk, wk.blips))
        },
        onClose: Yk
      }
    }
    var lk = jk(66154);
    const Sk = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      qk = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      nk = [0, 1, 2, 0, 2, 3];

    function Kk(kk, Rk, jk) {
      var rk;
      let [Yk, Qk, wk] = Rk;
      if (kk.hasPackModel("Furnace")) return null;
      const Tk = ((null !== (rk = kk.getMetaInfo(jk).rot) && void 0 !== rk ? rk : 1) - 1) * Math.PI / 2,
        ck = Math.PI + Tk,
        yk = Math.cos(ck),
        Uk = Math.sin(ck),
        Ak = [];
      for (const [Gk, Lk] of Sk) Ak.push(Gk * yk, Lk, -Gk * Uk);
      const Ck = {
          positions: Ak,
          indices: nk,
          uvs: qk
        },
        Ek = [Yk + .5 + .51 * Math.sin(Tk), Qk + .375, wk + .5 + .51 * Math.cos(Tk)];
      return kk.createGameMesh(Ck, {
        kind: "furnaceFire"
      }, Ek)
    }

    function ak(kk) {
      return Math.floor(kk / 200) % 3
    }

    function pk(kk, Rk, jk) {
      kk.setGameMesh(Rk, {
        uvOffset: [0, jk / 3]
      })
    }
    const zk = [.12, .025, .12],
      Fk = [{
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
          blendMode: Qk.g.Standard,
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
          blendMode: Qk.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class Hk {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(kk, Rk) {
        const jk = kk.getBlockId(Rk[0], Rk[1], Rk[2]);
        if ("Furnace" !== kk.getMetaInfo(jk).rootName) return;
        const rk = performance.now();
        let Yk = this.smokes.find((kk => kk.pos[0] === Rk[0] && kk.pos[1] === Rk[1] && kk.pos[2] === Rk[2] && kk.wT === jk));
        if (Yk || (Yk = {
            pos: [Rk[0], Rk[1], Rk[2]],
            wT: jk,
            endMs: rk,
            lastBurstMs: -1 / 0,
            pending: new Array(Fk.length).fill(0),
            fire: Kk(kk, Rk, jk)
          }, this.smokes.push(Yk), null !== Yk.fire && (pk(kk, Yk.fire, ak(rk)), this.shownFireFrame = -1)), Yk.endMs = rk + 6e3, this.smokes.length > 4) {
          const Rk = this.smokes.reduce(((kk, Rk) => Rk.endMs < kk.endMs ? Rk : kk));
          Zk(kk, Rk), this.smokes.splice(this.smokes.indexOf(Rk), 1)
        }
        rk - Yk.lastBurstMs >= 300 && (Yk.lastBurstMs = rk, Fk.forEach(((kk, Rk) => {
          Yk.pending[Rk] += kk.style.count
        })))
      }
      onAfterRender(kk, Rk) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const jk = performance.now();
        this.smokes = this.smokes.filter((Rk => {
          const [rk, Yk, Qk] = Rk.pos, wk = jk < Rk.endMs && kk.getBlockId(rk, Yk, Qk) === Rk.wT;
          return wk || Zk(kk, Rk), wk
        }));
        const rk = ak(jk);
        if (rk !== this.shownFireFrame) {
          this.shownFireFrame = rk;
          for (const Rk of this.smokes) null !== Rk.fire && pk(kk, Rk.fire, rk)
        }
        if (!kk.particlesEnabled()) {
          for (const kk of this.smokes) kk.pending.fill(0);
          return
        }
        const Yk = Math.min(Rk, 250) / 1e3;
        for (const Qk of this.smokes) {
          const [Rk, rk, wk] = Qk.pos;
          if (0 !== kk.getBlockId(Rk, rk + 1, wk)) {
            Qk.pending.fill(0);
            continue
          }
          const Tk = (Qk.endMs - jk) / 6e3,
            ck = this.centre;
          ck[0] = Rk + .5, ck[1] = rk + 1.275, ck[2] = wk + .5, Fk.forEach(((Rk, jk) => {
            Qk.pending[jk] += Rk.perSecond * Tk * Yk;
            const rk = Math.floor(Qk.pending[jk]);
            rk > 0 && this.emit(kk, jk, ck, rk) && (Qk.pending[jk] -= rk)
          }))
        }
      }
      dispose(kk) {
        for (const jk of this.smokes) Zk(kk, jk);
        this.smokes = [];
        for (const jk of null !== (Rk = this.puffers) && void 0 !== Rk ? Rk : []) {
          var Rk;
          jk.dispose()
        }
        this.puffers = null
      }
      emit(kk, Rk, jk, rk) {
        return this.puffers ??= Fk.map((kk => {
          let {
            style: Rk,
            perSecond: jk
          } = kk;
          const rk = (Rk.count / .3 + jk) * Rk.life[1];
          return new lk.h(Rk, Math.ceil(4 * rk), zk)
        })), this.puffers[Rk].emit(kk, jk, this.renderFrame, rk)
      }
    }

    function Zk(kk, Rk) {
      null !== Rk.fire && (kk.disposeGameMesh(Rk.fire), Rk.fire = null)
    }

    function tk() {
      let kk;
      const Rk = new Hk;
      return {
        onCreate(Rk) {
          kk = Rk
        },
        onReceivedMessageFromServer(jk, rk) {
          jk === wk.C && Rk.start(kk, rk)
        },
        onAfterRender(jk) {
          Rk.onAfterRender(kk, jk)
        },
        onClose() {
          Rk.dispose(kk)
        }
      }
    }
    var Xk = jk(933),
      xk = jk(5819),
      Jk = jk(39153),
      Nk = jk(45668),
      vk = jk(45675);
    class fk {
      constructor(kk, Rk, jk) {
        this.api = kk, this.wearer = Rk, this.name = jk, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new Nk.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new sk(kk, {
          local: !1
        })
      }
      update(kk) {
        var Rk;
        const jk = (0, Jk.i)(this.name);
        if (!jk) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === jk.model && this.madeFrom.scale === jk.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(jk.model, jk.scale), this.madeFrom = jk, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (this.model.setOpacity(kk.opacity), !kk.petShown) return this.trail.update(this.trailOf(jk, kk.opacity), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const rk = this.motion.step({
          dt: kk.dt,
          feet: kk.feet,
          heading: kk.heading,
          headTopY: kk.headTopY + this.rise,
          tuning: jk,
          timeS: kk.timeS
        });
        this.model.setPose(rk.pos, rk.yaw + Math.PI), this.model.setClip(null !== (Rk = rk.clip) && void 0 !== Rk ? Rk : null);
        const Yk = rk.seated && kk.onDrawnHead ? jk : null;
        Yk !== this.perchedWith && (this.perchedWith = Yk, this.setPerch()), this.setShown(!0), this.raiseNametag(jk.nametagRaise + this.rise), this.trail.update(this.trailOf(jk, kk.opacity), "flying" === rk.mode && rk.moving ? rk.pos : null, rk.yaw)
      }
      allowTrail(kk) {
        this.trailAllowed = kk
      }
      wearOver(kk) {
        kk !== this.rise && (this.rise = kk, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(kk, Rk) {
        return this.trailAllowed && kk.trail ? Vk(kk.trail, Rk) : null
      }
      raiseNametag(kk) {
        kk !== this.raised && (this.raised = kk, this.api.setNametagOffset(this.wearer, kk))
      }
      freeModel() {
        var kk;
        null === (kk = this.model) || void 0 === kk || kk.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var kk;
        const Rk = this.perchedWith;
        var jk;
        if (!Rk) return void(null === (jk = this.model) || void 0 === jk || jk.setPerch(null));
        const [rk, Yk, Qk] = Rk.perchOffset;
        null === (kk = this.model) || void 0 === kk || kk.setPerch({
          zQ: this.wearer,
          offset: [rk, Yk + this.rise, Qk],
          yaw: Rk.yawOffset
        })
      }
      setShown(kk) {
        this.model && kk !== this.shown && (this.shown = kk, this.model.setVisible(kk))
      }
    }
    const ik = new WeakMap;

    function Vk(kk, Rk) {
      if (Rk >= 1) return kk;
      let jk = ik.get(kk);
      jk || (jk = new Map, ik.set(kk, jk));
      let rk = jk.get(Rk);
      return rk || (rk = {
        particles: (0, vk.g)(kk.particles, Rk),
        offset: kk.offset
      }, jk.set(Rk, rk)), rk
    }
    class sk {
      constructor(kk, Rk) {
        this.api = kk, this.opts = Rk, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== Rk;
        if (kk !== this.madeFrom && this.stop(), !kk) return;
        const Yk = rk && null !== Rk;
        if (Rk) {
          const {
            centre: rk
          } = this;
          if ((0, Nk.n)(rk, Rk, kk.offset, Math.sin(jk), Math.cos(jk)), this.particles) this.particles.moveTo(rk, this.half);
          else if (Yk) {
            const Rk = (0, vk.d)(kk);
            this.half = Rk.half, this.particles = this.api.createParticles({
              ...Rk.opts,
              isLocal: this.opts.local
            }, {
              pos: rk,
              half: Rk.half
            }), this.madeFrom = kk, this.emitting = !0
          }
        }
        this.particles && Yk !== this.emitting && (this.emitting = Yk, this.particles.setEmitRate(Yk ? kk.particles.emitRate : 0))
      }
      stop() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class uk {
      constructor(kk, Rk) {
        this.name = Rk, this.particles = void 0, this.particles = new sk(kk, {
          local: !0
        })
      }
      update(kk) {
        const Rk = (0, Jk.e)(this.name),
          jk = null !== Rk && kk.auraShown;
        this.particles.update(Rk && Vk(Rk, kk.opacity), kk.placed ? kk.feet : null, kk.heading, jk)
      }
      stop() {
        this.particles.stop()
      }
    }
    const Pk = .25,
      mk = 48,
      hk = 4,
      gk = 24,
      ek = 12,
      Wk = 12,
      Ok = .6,
      Mk = 1 / Xk.e.playerEyeToHeightRatio;

    function kR(kk, Rk, jk) {
      const rk = kk.filter((kk => kk[Rk] <= mk));
      return rk.sort(((kk, jk) => kk[Rk] - jk[Rk])), new Set(rk.slice(0, jk).map((kk => kk.id)))
    }

    function RR() {
      let kk;
      const Rk = new Map;
      let jk = 0,
        rk = 0;
      const Yk = [0, 0, 0],
        Qk = (0, xk.e)();
      let wk = !1,
        Tk = 0;
      const ck = {
        feet: Yk,
        placed: !1,
        heading: 0,
        headTopY: 0,
        petShown: !1,
        auraShown: !1,
        opacity: 1,
        onDrawnHead: !0,
        dt: 0,
        timeS: 0
      };

      function yk(kk) {
        var Rk, jk;
        null === (Rk = kk.pet) || void 0 === Rk || Rk.dispose(), null === (jk = kk.aura) || void 0 === jk || jk.stop()
      }

      function Uk(Rk, jk) {
        var rk, Qk;
        const {
          id: wk
        } = Rk, yk = kk.readDrawnPosition(wk, Yk) ? kk.getDrawnHeading(wk) : null, Uk = null === yk ? null : kk.getDrawnEyeHeight(wk);
        ck.placed = null !== yk && null !== Uk, ck.petShown = !1, ck.auraShown = !1;
        let Ak = !1;
        if (null !== yk && null !== Uk) {
          const rk = jk.cameraPosition;
          ck.heading = yk, ck.headTopY = Yk[1] + Uk * Mk;
          const Qk = kk.isAlive(wk);
          if (Ak = Qk && kk.isLocalPlayer(wk) && Math.hypot(rk[0] - Yk[0], rk[1] - Yk[1] - Uk, rk[2] - Yk[2]) < Ok, ck.onDrawnHead = !Ak, Ak) ck.heading = jk.cameraHeading, ck.petShown = null !== Rk.pet && kk.showOwnInFirstPerson(Rk.pet.name), ck.auraShown = null !== Rk.aura && kk.showOwnInFirstPerson(Rk.aura.name);
          else {
            const jk = Qk && kk.isEntityDrawn(wk);
            ck.petShown = jk, ck.auraShown = jk, jk && (Rk.opacity = kk.getServerOpacity(wk))
          }
        }
        ck.opacity = Ak ? 1 : Rk.opacity, null === (rk = Rk.pet) || void 0 === rk || rk.update(ck), null === (Qk = Rk.aura) || void 0 === Qk || Qk.update(ck), Tk += (Rk.pet && ck.petShown ? 1 : 0) + (Rk.aura && ck.auraShown ? 1 : 0)
      }
      return {
        onCreate(Rk) {
          kk = Rk
        },
        onAfterRender(Ak, Ck) {
          const Ek = Ak / 1e3;
          rk += Ek, jk -= Ek, jk <= 0 && (jk = Pk, function(jk) {
            const rk = [];
            (0, xk.b)(Qk);
            for (const wk of kk.getPlayerIds()) {
              const Tk = kk.getPlayerCosmetics(wk);
              if (!Tk || !kk.readDrawnPosition(wk, Yk)) continue;
              const ck = (0, Jk.c)(Tk, "pet"),
                yk = (0, Jk.c)(Tk, "aura"),
                Uk = Math.hypot(Yk[0] - jk[0], Yk[1] - jk[1], Yk[2] - jk[2]);
              if (Uk <= mk && kk.isAlive(wk) && (kk.isLocalPlayer(wk) || kk.isEntityDrawn(wk)) && (0, xk.o)(Qk, Tk, null !== yk, null !== ck), null === ck && null === yk) continue;
              const Ak = Rk.get(wk);
              rk.push({
                id: wk,
                pet: ck,
                aura: yk,
                rise: null === ck ? 0 : (0, Nk.i)(Tk, (Rk => kk.isArmourPartWorn(wk, Rk))),
                petDist: null === ck ? 1 / 0 : Uk - (null !== Ak && void 0 !== Ak && Ak.pet ? hk : 0),
                auraDist: null === yk ? 1 / 0 : Uk - (null !== Ak && void 0 !== Ak && Ak.aura ? hk : 0)
              })
            }
            const Tk = kR(rk, "petDist", gk),
              ck = kk.particlesEnabled(),
              Uk = ck ? kR(rk, "auraDist", ek) : new Set,
              Ak = ck ? kR(rk.filter((kk => {
                var Rk;
                return null !== kk.pet && Tk.has(kk.id) && void 0 !== (null === (Rk = (0, Jk.i)(kk.pet)) || void 0 === Rk ? void 0 : Rk.trail)
              })), "petDist", Wk) : new Set,
              Ck = new Set;
            for (const {
                id: Yk,
                pet: Qk,
                aura: wk,
                rise: yk
              }
              of rk) {
              var Ek, Gk, Lk, Dk, bk;
              const jk = null !== (Ek = Rk.get(Yk)) && void 0 !== Ek ? Ek : {
                  id: Yk,
                  pet: null,
                  aura: null,
                  opacity: 1
                },
                rk = Tk.has(Yk) ? Qk : null,
                ck = Uk.has(Yk) ? wk : null;
              var Bk, Ik, dk;
              (null === (Gk = jk.pet) || void 0 === Gk ? void 0 : Gk.name) !== rk ? (null === (Bk = jk.pet) || void 0 === Bk || Bk.dispose(), jk.pet = null === rk ? null : new fk(kk, Yk, rk)) : null === (Ik = jk.pet) || void 0 === Ik || Ik.refreshNametag(), null === (Lk = jk.pet) || void 0 === Lk || Lk.wearOver(yk), null === (Dk = jk.pet) || void 0 === Dk || Dk.allowTrail(Ak.has(Yk)), (null === (bk = jk.aura) || void 0 === bk ? void 0 : bk.name) !== ck && (null === (dk = jk.aura) || void 0 === dk || dk.stop(), jk.aura = null === ck ? null : new uk(kk, ck)), (jk.pet || jk.aura) && (Rk.set(Yk, jk), Ck.add(Yk))
            }
            for (const [kk, Yk] of Rk) Ck.has(kk) || (yk(Yk), Rk.delete(kk));
            wk = !0
          }(Ck.cameraPosition)), ck.dt = Ek, ck.timeS = rk, Tk = 0;
          for (const kk of Rk.values()) Uk(kk, Ck);
          wk && (wk = !1, (0, xk.j)(Qk, Tk))
        },
        onClose() {
          for (const kk of Rk.values()) yk(kk);
          Rk.clear()
        }
      }
    }
    var jR = jk(12598);
    const rR = "skyblockLoot",
      YR = "autoPickupClick";
    var QR = jk(2287);

    function wR(kk, Rk) {
      return [{
        timeFraction: 0,
        minColor: [255 * kk[0], 255 * kk[1], 255 * kk[2], 1],
        maxColor: [255 * Rk[0], 255 * Rk[1], 255 * Rk[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const TR = [0, 0, 0],
      cR = {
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
        dir1: TR,
        dir2: TR,
        blendMode: Qk.g.OneOne
      },
      yR = {
        ...cR,
        colorGradients: wR([1, .88, .38], [1, .65, .15])
      },
      UR = {
        ...cR,
        colorGradients: wR([.55, .95, 1], [.9, 1, 1])
      },
      AR = [.5, .5, .5],
      CR = {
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
        colorGradients: wR([1, .12, .12], [1, .35, .2]),
        blendMode: Qk.g.OneOne
      };
    class ER {
      constructor() {
        this.drops = new Map
      }
      xA(kk, Rk) {
        if ("overflowFlash" === Rk.kind) {
          const [jk, rk, Yk] = Rk.position, Qk = kk.createParticles(CR, {
            pos: [jk, rk, Yk],
            half: AR
          });
          return Qk.emit(18), void Qk.stop()
        }
        this.drops.has(Rk.itemId) || this.drops.set(Rk.itemId, {
          owner: Rk.owner,
          cosmetic: Rk.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      vA(kk) {
        if (0 === this.drops.size) return;
        const Rk = performance.now(),
          jk = kk.getCameraPosition();
        let rk = 0;
        for (const Qk of this.drops.values()) null !== Qk.particles && rk++;
        for (const [Qk, wk] of this.drops) {
          const Tk = kk.getPositionView(Qk);
          if (null === Tk) {
            var Yk;
            if (wk.seen || Rk - wk.markedAt > 5e3) null !== wk.particles && rk--, null === (Yk = wk.particles) || void 0 === Yk || Yk.stop(), this.drops.delete(Qk);
            continue
          }
          wk.cosmetic || !kk.isLocalPlayer(wk.owner) || wk.pickupDelayCleared || (kk.clearPickupDelay(Qk), wk.pickupDelayCleared = !0);
          const ck = wk.lastPosition,
            yk = wk.seen && (Tk[0] - ck[0]) ** 2 + (Tk[1] - ck[1]) ** 2 + (Tk[2] - ck[2]) ** 2 > 4e-4,
            Uk = (Tk[0] - jk[0]) ** 2 + (Tk[1] - jk[1]) ** 2 + (Tk[2] - jk[2]) ** 2 < 2025;
          wk.seen = !0, ck[0] = Tk[0], ck[1] = Tk[1], ck[2] = Tk[2], yk && (wk.lastMovingAt = Rk), null !== wk.particles && (!Uk || Rk - wk.lastMovingAt > 500) && (wk.particles.stop(), wk.particles = null, rk--), yk && Uk && null === wk.particles && rk < 32 && (wk.particles = kk.createParticles(wk.cosmetic ? UR : yR, {
            pos: Tk
          }), rk++), null !== wk.particles && (wk.particles.moveTo(Tk), wk.particles.setEmitRate(yk ? 12 : 0)), !yk && null === wk.particles && Rk - Math.max(wk.lastMovingAt, wk.markedAt) > 2e3 && this.drops.delete(Qk)
        }
      }
      dispose() {
        for (const Rk of this.drops.values()) {
          var kk;
          null === (kk = Rk.particles) || void 0 === kk || kk.stop()
        }
        this.drops.clear()
      }
    }
    const GR = new Set;

    function LR() {
      let kk;
      const Rk = new ER;
      return {
        onCreate(Rk) {
          kk = Rk
        },
        onReceivedMessageFromServer(jk, rk) {
          if (jk === rR) Rk.xA(kk, rk);
          else if (jk === YR) {
            const kk = rk,
              Rk = `${kk.id}|${kk.value}`;
            GR.has(Rk) || (GR.add(Rk), (0, QR.c)({
              id: kk.id,
              value: kk.value
            }))
          }
        },
        vA() {
          Rk.vA(kk)
        },
        onClose() {
          Rk.dispose()
        }
      }
    }
    var DR = jk(66156),
      bR = jk(42490);
    const BR = "worldBuilderSelection";
    var IR = jk(45514),
      dR = jk(66161);
    const lR = .06,
      SR = .02,
      qR = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      nR = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      KR = (IR.m + SR) / IR.m,
      aR = (0, IR.d)().map((kk => {
        let [Rk, jk, rk, Yk, Qk, wk] = kk;
        return [Rk * KR, jk * KR, rk * KR, Yk * KR, Qk * KR, wk * KR]
      })),
      pR = [{
        rgb: [1, .45, .35],
        alpha: IR.n
      }, {
        rgb: [.35, .65, 1],
        alpha: IR.n
      }];

    function zR() {
      let kk, Rk = [];
      const jk = [null, null];

      function Yk(Rk, rk) {
        const Yk = jk[Rk];
        null !== Yk ? kk.setGameMesh(Yk, rk ? {
          anchor: rk,
          visible: !0
        } : {
          visible: !1
        }) : rk && (jk[Rk] = (0, dR.r)(kk, aR, pR[Rk], rk))
      }
      return {
        onCreate(Rk) {
          kk = Rk
        },
        onReceivedMessageFromServer(jk, Qk) {
          jk === BR && function(jk) {
            let [Qk, wk] = jk;
            for (const rk of Rk) kk.disposeGameMesh(rk);
            if (Rk = [], Qk && wk) {
              const {
                low: jk,
                high: Yk
              } = (0, rk._b)(Qk, wk), Tk = [Yk[0] + 1, Yk[1] + 1, Yk[2] + 1], ck = [(jk[0] + Tk[0]) / 2, (jk[1] + Tk[1]) / 2, (jk[2] + Tk[2]) / 2], yk = [Tk[0] - jk[0] + 2 * SR, Tk[1] - jk[1] + 2 * SR, Tk[2] - jk[2] + 2 * SR];
              Rk = [(0, dR.p)(kk, [
                [ck, yk]
              ], nR), (0, dR.p)(kk, (0, dR.v)(jk, Tk, lR), qR)]
            }
            Yk(0, Qk), Yk(1, (0, bR.h)(Qk, wk) ? null : wk)
          }(Qk)
        }
      }
    }

    function FR(kk, Rk, jk, rk) {
      return {
        cosmeticCompanions: RR(),
        dialogue: dk(rk.localPlayerId),
        fishing: bk(rk.localPlayerId),
        furnaceSmoke: tk(),
        ironChest: Yk(),
        lavaParticles: (0, DR.b)(rk.localPlayerId),
        localBlockBroken: (0, jR.b)(),
        magnetLoot: LR(),
        worldBuilderSelection: zR()
      }
    }

    function HR(kk, Rk) {
      for (const Yk of [kk, ...null !== Rk && void 0 !== Rk ? Rk : []]) try {
        var jk;
        null === Yk || void 0 === Yk || null === (jk = Yk.onClose) || void 0 === jk || jk.call(Yk)
      } catch (rk) {
        console.error("Error in client onClose callback", rk)
      }
    }
  },
  66161: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => ck,
      f: () => wk,
      j: () => Tk,
      n: () => yk,
      p: () => Ak,
      r: () => Ck,
      v: () => Uk
    });
    const rk = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Yk = [0, 1, 2, 0, 2, 3],
      Qk = [4, 5];

    function wk(kk, Rk, jk, rk, Yk) {
      for (let wk = 0; wk < 6; wk++) Qk.includes(wk) === Yk && Ek(kk, Rk, jk, rk, wk)
    }

    function Tk(kk, Rk, jk, rk) {
      for (let Yk = 0; Yk < 6; Yk++) Ek(kk, Rk, jk, rk, Yk)
    }

    function ck(kk, Rk, jk, rk, Yk) {
      for (let Qk = 0; Qk < 3; Qk++) {
        const [wk, ck] = [(Qk + 1) % 3, (Qk + 2) % 3];
        for (const yk of [-1, 1])
          for (const Uk of [-1, 1]) {
            const Ak = [jk[0], jk[1], jk[2]];
            Ak[wk] += yk * rk[wk] / 2, Ak[ck] += Uk * rk[ck] / 2;
            const Ck = [Yk, Yk, Yk];
            Ck[Qk] = rk[Qk] + Yk, Tk(kk, Rk, Ak, Ck)
          }
      }
    }

    function yk(kk, Rk, jk, Qk, wk) {
      for (let Tk = 0; Tk < 6; Tk++)
        for (const ck of [0, 1]) {
          const [yk, Uk, Ak] = [ck + 2, ck + 1, (ck + 3) % 4], Ck = kk.length / 3;
          for (const [Rk, Yk] of [
              [ck, Uk],
              [yk, Uk],
              [yk, Ak],
              [ck, Ak]
            ])
            for (let ck = 0; ck < 3; ck++) {
              const yk = rk[3 * (4 * Tk + Rk) + ck],
                Uk = rk[3 * (4 * Tk + Yk) + ck];
              kk.push((yk + (Uk - yk) * wk) * Qk / 2 + jk[ck])
            }
          for (const kk of Yk) Rk.push(Ck + kk)
        }
    }

    function Uk(kk, Rk, jk) {
      const rk = [Rk[0] - kk[0], Rk[1] - kk[1], Rk[2] - kk[2]],
        Yk = [(kk[0] + Rk[0]) / 2, (kk[1] + Rk[1]) / 2, (kk[2] + Rk[2]) / 2],
        Qk = [];
      for (let wk = 0; wk < 3; wk++) {
        const Tk = (wk + 1) % 3,
          ck = (wk + 2) % 3;
        for (const yk of [kk[Tk], Rk[Tk]])
          for (const Uk of [kk[ck], Rk[ck]]) {
            const kk = [0, 0, 0],
              Rk = [jk, jk, jk];
            kk[wk] = Yk[wk], Rk[wk] = rk[wk] + jk, kk[Tk] = yk, kk[ck] = Uk, Qk.push([kk, Rk])
          }
      }
      return Qk
    }

    function Ak(kk, Rk, jk) {
      const rk = Rk[0][0],
        Yk = [],
        Qk = [];
      for (const [wk, ck] of Rk) Tk(Yk, Qk, [wk[0] - rk[0], wk[1] - rk[1], wk[2] - rk[2]], ck);
      return kk.createGameMesh({
        positions: Yk,
        indices: Qk
      }, jk, rk)
    }

    function Ck(kk, Rk, jk, rk) {
      const Yk = [],
        Qk = [];
      for (const [wk, ck, yk, Uk, Ak, Ck] of Rk) Tk(Yk, Qk, [Uk + .5, Ak + .5, Ck + .5], [wk, ck, yk]);
      return kk.createGameMesh({
        positions: Yk,
        indices: Qk
      }, jk, rk)
    }

    function Ek(kk, Rk, jk, Qk, wk) {
      let [Tk, ck, yk] = jk, [Uk, Ak, Ck] = Qk;
      const Ek = kk.length / 3;
      for (let Yk = 4 * wk; Yk < 4 * wk + 4; Yk++) kk.push(rk[3 * Yk] * Uk / 2 + Tk, rk[3 * Yk + 1] * Ak / 2 + ck, rk[3 * Yk + 2] * Ck / 2 + yk);
      for (const rk of Yk) Rk.push(Ek + rk)
    }
  },
  12598: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      e: () => Yk
    });
    var rk = jk(29);
    const Yk = "localBlockBroken";

    function Qk() {
      return {
        onPlayerChangeBlock(kk, Rk, jk, Qk, wk, Tk) {
          "Air" === Tk && rk.l.EA(Yk)
        }
      }
    }
  },
  42490: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return null === kk || null === Rk ? kk === Rk : kk[0] === Rk[0] && kk[1] === Rk[1] && kk[2] === Rk[2]
    }

    function Yk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    jk.d(Rk, {
      e: () => Yk,
      h: () => rk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);