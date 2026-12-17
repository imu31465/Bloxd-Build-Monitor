export const id = 37;
export const ids = [37];
export const modules = {
  45565: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      i: () => TO,
      l: () => aO,
      m: () => SO,
      n: () => IO,
      q: () => uO,
      t: () => kO
    });
    const TO = 1.001,
      SO = .501,
      HO = .025,
      IO = .75,
      uO = .375,
      kO = 1 - (1 - IO) / (1 - uO);
    const aO = .08,
      QO = 4;

    function LO() {
      const OO = SO,
        DO = HO,
        MO = OO - DO / 2,
        TO = (2 * OO - 2 * DO) / (2 * QO - 1),
        IO = [];
      for (const SO of [-MO, MO])
        for (const HO of [-MO, MO])
          for (let MO = 0; MO < QO; MO++) {
            const uO = -OO + DO + TO * (2 * MO + .5);
            IO.push([TO, DO, DO, uO, SO, HO]), IO.push([DO, TO, DO, SO, uO, HO]), IO.push([DO, DO, TO, SO, HO, uO])
          }
      for (const SO of [-MO, MO])
        for (const OO of [-MO, MO])
          for (const TO of [-MO, MO]) IO.push([DO, DO, DO, SO, OO, TO]);
      return IO
    }
  },
  45730: (OO, DO, MO) => {
    function TO(OO) {
      return void 0 === OO ? void 0 : [OO[0], OO[1], OO[2]]
    }

    function SO(OO) {
      const DO = OO.particles;
      return {
        opts: {
          texture: DO.texture,
          capacity: DO.capacity,
          minLifeTime: DO.minLifeTime,
          maxLifeTime: DO.maxLifeTime,
          minSize: DO.minSize,
          maxSize: DO.maxSize,
          minEmitPower: DO.minEmitPower,
          maxEmitPower: DO.maxEmitPower,
          emitRate: DO.emitRate,
          gravity: TO(DO.gravity),
          dir1: TO(DO.dir1),
          dir2: TO(DO.dir2),
          colorGradients: DO.colorGradients,
          blendMode: DO.blendMode
        },
        half: [DO.width / 2, DO.height / 2, DO.depth / 2]
      }
    }
    MO.d(DO, {
      b: () => SO
    })
  },
  45727: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      e: () => QO,
      i: () => aO,
      j: () => gO
    });
    var TO = MO(115),
      SO = MO(3269),
      HO = MO(4820);
    const IO = {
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
      uO = ["hat", "head"];
    class kO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        this.random = OO, this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          moving: !1,
          clip: void 0
        }, this.Tx = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
      }
      step(OO) {
        var DO;
        const {
          feet: MO,
          heading: TO,
          tuning: SO
        } = OO, HO = Math.min(Math.max(OO.dt, 0), .1), {
          pose: IO,
          Tx: uO,
          target: kO
        } = this;
        if (this.started && HO > 0) {
          const OO = Math.hypot(MO[0] - this.lastFeet[0], MO[1] - this.lastFeet[1], MO[2] - this.lastFeet[2]);
          this.speed += (OO / HO - this.speed) * Math.min(HO / .15, 1)
        }
        this.lastFeet[0] = MO[0], this.lastFeet[1] = MO[1], this.lastFeet[2] = MO[2];
        const QO = this.speed > .3;
        this.stillS = QO ? 0 : this.stillS + HO;
        const LO = this.stillS >= .6 && !this.tricking(SO) ? "perched" : "flying";
        "flying" === LO && "perched" === IO.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += HO, this.stepTrick(SO, "flying" === LO && QO && this.sinceTakeOffS >= .4, HO), IO.mode = LO, IO.moving = QO;
        const zO = Math.sin(TO),
          EO = Math.cos(TO);
        "perched" === LO ? (gO(kO, MO, SO.perchOffset, zO, EO), kO[1] += OO.headTopY - MO[1]) : (gO(kO, MO, SO.followOffset, zO, EO), kO[1] += aO(SO, OO.timeS));
        const {
          pos: PO
        } = IO, xO = Math.hypot(kO[0] - PO[0], kO[1] - PO[1], kO[2] - PO[2]);
        if (!this.started || xO > 8 || "perched" === LO && (this.perchLocked || xO < .05)) this.perchLocked = this.started && "perched" === LO, PO[0] = kO[0], PO[1] = kO[1], PO[2] = kO[2], uO[0] = uO[1] = uO[2] = 0;
        else {
          const OO = SO.followStiffness;
          for (let DO = 0; DO < 3; DO++) uO[DO] += (OO * OO * (kO[DO] - PO[DO]) - 2 * OO * uO[DO]) * HO, PO[DO] += uO[DO] * HO
        }
        const XO = TO + SO.yawOffset;
        var pO;
        return this.started ? IO.yaw += ((pO = XO - IO.yaw) - 2 * Math.PI * Math.round(pO / (2 * Math.PI))) * Math.min(8 * HO, 1) : IO.yaw = XO, this.started = !0, IO.seated = "perched" === LO && this.perchLocked, IO.clip = null === (DO = SO.clips) || void 0 === DO ? void 0 : DO[this.ST(LO, SO)], IO
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
      }
      tricking(OO) {
        return void 0 !== OO.trick && this.trickS < OO.trick.lengthS
      }
      stepTrick(OO, DO, MO) {
        var TO;
        this.trickS += MO;
        const {
          trick: SO
        } = OO;
        SO && void 0 !== (null === (TO = OO.clips) || void 0 === TO ? void 0 : TO.trick) && DO && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(SO)), this.untilTrickS -= MO, this.untilTrickS <= 0 && !this.tricking(OO) && (this.trickS = 0, this.untilTrickS = this.trickGap(SO)))
      }
      trickGap(OO) {
        let {
          minGapS: DO,
          maxGapS: MO
        } = OO;
        return DO + (MO - DO) * this.random()
      }
      ST(OO, DO) {
        return "perched" === OO ? this.perchLocked ? "perch" : "land" : this.tricking(DO) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function aO(OO, DO) {
      return OO.bobAmplitude * Math.sin(2 * Math.PI * OO.bobHz * DO)
    }

    function QO(OO, DO) {
      let MO = HO.g;
      for (const HO of uO) {
        const uO = OO[HO];
        if (void 0 === uO) continue;
        const kO = (0, TO.e)(IO[HO], uO);
        void 0 !== kO && kO > MO && !LO((0, TO.e)(SO.c[HO], uO), DO) && (MO = kO)
      }
      return (MO - HO.g) / 64
    }

    function LO(OO, DO) {
      var MO;
      const TO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.attachments) && void 0 !== MO ? MO : [];
      return TO.length > 0 && TO.every((OO => {
        var MO, TO;
        return null !== (MO = null === (TO = OO.hideOnArmourPartsEquip) || void 0 === TO ? void 0 : TO.some(DO)) && void 0 !== MO && MO
      }))
    }

    function gO(OO, DO, MO, TO, SO) {
      const [HO, IO, uO] = MO;
      OO[0] = DO[0] + HO * SO + uO * TO, OO[1] = DO[1] + IO, OO[2] = DO[2] - HO * TO + uO * SO
    }
  },
  7792: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      c: () => LO
    });
    var TO = MO(7799),
      SO = MO(13);
    const HO = .25,
      IO = .85,
      uO = .02,
      kO = .01;

    function aO(OO, DO, MO, TO, SO, HO, uO) {
      const {
        waveform: kO,
        pitchHz: aO,
        attackMs: QO,
        releaseMs: LO,
        lowpassHz: gO
      } = MO, zO = SO + TO.durationMs / 1e3, EO = aO * 2 ** (TO.semitones / 12), PO = OO.createOscillator();
      PO.type = kO, PO.frequency.setValueAtTime(EO, SO), PO.frequency.exponentialRampToValueAtTime(EO * 2 ** (TO.glideSemitones / 12), zO);
      const xO = SO + Math.min(QO, TO.durationMs) / 1e3,
        XO = OO.createGain();
      XO.gain.setValueAtTime(0, SO), XO.gain.linearRampToValueAtTime(HO, xO), XO.gain.linearRampToValueAtTime(HO * IO, Math.max(xO, zO - LO / 1e3)), XO.gain.linearRampToValueAtTime(0, zO);
      const pO = [PO];
      if (null !== gO) {
        const DO = OO.createBiquadFilter();
        DO.type = "lowpass", DO.frequency.value = gO, pO.push(DO)
      }
      pO.push(XO, DO);
      for (let IO = 1; IO < pO.length; IO++) pO[IO - 1].connect(pO[IO]);
      return PO.onended = () => {
        for (const OO of pO.slice(0, -1)) OO.disconnect();
        uO()
      }, PO.start(SO), PO.stop(zO), PO
    }

    function QO(OO, DO, MO, TO, SO, IO) {
      if (0 === TO.length) return IO(), () => {};
      const QO = HO * MO.volume * SO,
        LO = OO.createGain();
      LO.connect(DO);
      const gO = OO.currentTime + uO,
        zO = new Set;
      for (const HO of TO) {
        const DO = aO(OO, LO, MO, HO, gO + HO.atMs / 1e3, QO * HO.level, (() => {
          zO.delete(DO), 0 === zO.size && (LO.disconnect(), IO())
        }));
        zO.add(DO)
      }
      return () => {
        const DO = OO.currentTime;
        LO.gain.setTargetAtTime(0, DO, kO);
        for (const OO of zO) try {
          OO.stop(DO + 5 * kO)
        } catch {}
      }
    }

    function LO(OO, DO) {
      var MO;
      const HO = TO.Howler.ctx,
        IO = TO.Howler.masterGain;
      if (!HO || !IO || !SO.e.get("soundOnFromAd")) return () => {};
      const uO = TO.Howler;
      return null === (MO = uO._autoResume) || void 0 === MO || MO.call(uO), QO(HO, IO, OO, DO, SO.e.get("soundVolume"), (() => {
        var OO;
        null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
      }))
    }
  },
  66425: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      closeClientGame: () => jD,
      createDefaultClientPlugins: () => RD
    });
    var TO = MO(390);

    function SO() {
      let OO;
      return {
        onCreate(DO) {
          OO = DO
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(DO, MO, SO, HO, IO, uO) {
          var kO, aO;
          if ("Iron Chest" !== OO.getMetaInfo(IO).rootName) return;
          if (!OO.hasEffect(DO, "Thief")) return;
          const QO = OO.getBlockData(MO, SO, HO);
          return OO.getPlayerDbId(DO) !== (null === QO || void 0 === QO || null === (kO = QO.persisted) || void 0 === kO || null === (aO = kO.shared) || void 0 === aO ? void 0 : aO.ownerDbId) ? (OO.sendMessage(DO, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: TO.H.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var HO = MO(3911),
      IO = MO(706);
    const uO = 8.4,
      kO = 1e-4,
      aO = .15,
      QO = .04,
      LO = [.12, .04, .12],
      gO = 26,
      zO = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: kO,
        maxLifeTime: kO,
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
        blendMode: HO.h.Standard
      },
      EO = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: gO,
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
        blendMode: HO.h.Standard
      },
      PO = [0, 0, 0],
      xO = [0, 0, 0];

    function XO(OO) {
      const DO = new Map;
      let MO = null;

      function TO(OO) {
        var DO, MO;
        null === (DO = OO.bubbles) || void 0 === DO || DO.stop(), null === (MO = OO.fish) || void 0 === MO || MO.stop()
      }

      function SO(MO) {
        if (!MO.readDrawnPosition(OO, xO)) {
          for (const OO of DO.values()) {
            var TO;
            null === (TO = OO.bubbles) || void 0 === TO || TO.setEmitRate(0)
          }
          return
        }
        const SO = performance.now();
        for (const [OO, IO] of DO) {
          var HO;
          if (null === (HO = IO.bubbles) || void 0 === HO || HO.setEmitRate(0), !MO.readDrawnPosition(OO, PO)) continue;
          if (!((PO[0] - xO[0]) ** 2 + (PO[1] - xO[1]) ** 2 + (PO[2] - xO[2]) ** 2 < 900)) continue;
          const DO = Math.max(0, IO.biteAt - SO),
            TO = IO.approachDurationMs > 0 ? Math.min(1, 1 - DO / IO.approachDurationMs) : 1,
            kO = (IO.approachDurationMs - DO) / 1e3,
            XO = IO.phase + .25 * Math.sin(1.7 * kO + IO.phase),
            pO = Math.min(IO.approachDurationMs / 3e3 * 2.8, uO) * (1 - TO) * (1 + .15 * Math.sin(2.1 * kO + IO.phase)),
            wO = Math.min(1, 4 * (1 - TO)),
            CO = (.45 * Math.sin(4.1 * kO + IO.phase) + .18 * Math.sin(9.7 * kO + 2 * IO.phase)) * wO,
            ZO = PO[0] + Math.cos(XO) * pO - Math.sin(XO) * CO,
            KO = Math.ceil(IO.surfaceY),
            UO = PO[2] + Math.sin(XO) * pO + Math.cos(XO) * CO,
            {
              fishAt: sO,
              bubblesAt: AO
            } = IO;
          sO[0] = AO[0] = ZO, sO[1] = KO + aO, AO[1] = KO + QO, sO[2] = AO[2] = UO, IO.fish ??= MO.createParticles(zO, {
            pos: sO
          }), IO.fish.moveTo(sO), IO.fish.emit(1), IO.bubbles ??= MO.createParticles(EO, {
            pos: AO,
            half: LO
          }), IO.bubbles.moveTo(AO), IO.bubbles.setEmitRate(gO + 32 * (.5 + .5 * Math.sin(9 * kO + IO.phase)) ** 4 + 13 * TO)
        }
      }
      return {
        onCreate(OO) {
          MO = OO
        },
        onAfterRender() {
          MO && SO(MO)
        },
        onClose() {
          for (const OO of DO.values()) TO(OO);
          DO.clear(), MO = null
        },
        onReceivedMessageFromServer(OO, MO) {
          if (OO !== IO.z) return;
          const {
            hookId: SO,
            waiting: HO
          } = MO;
          if (HO) DO.has(SO) || DO.set(SO, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + HO.remainingMs,
            approachDurationMs: HO.durationMs,
            surfaceY: HO.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const OO = DO.get(SO);
            OO && TO(OO), DO.delete(SO)
          }
        }
      }
    }
    var pO = MO(7792),
      wO = MO(7782);

    function CO(OO) {
      let DO, MO = null,
        TO = null;
      const SO = () => {
        var OO;
        null === (OO = TO) || void 0 === OO || OO(), TO = null
      };
      return {
        onCreate(TO) {
          DO = TO, MO = DO.getClientOption(OO, "dialogue")
        },
        onAfterRender() {
          if (!DO) return;
          const HO = DO.getClientOption(OO, "dialogue");
          if (HO === MO) return;
          if (MO = HO, SO(), !HO || !1 === HO.animateIn) return;
          const {
            plan: IO,
            synth: uO
          } = (0, wO.f)(HO);
          uO && (TO = (0, pO.c)(uO, IO.blips))
        },
        onClose: SO
      }
    }
    var ZO = MO(66430);
    const KO = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      UO = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      sO = [0, 1, 2, 0, 2, 3];

    function AO(OO, DO, MO) {
      var TO;
      let [SO, HO, IO] = DO;
      if (OO.hasPackModel("Furnace")) return null;
      const uO = ((null !== (TO = OO.getMetaInfo(MO).rot) && void 0 !== TO ? TO : 1) - 1) * Math.PI / 2,
        kO = Math.PI + uO,
        aO = Math.cos(kO),
        QO = Math.sin(kO),
        LO = [];
      for (const [EO, PO] of KO) LO.push(EO * aO, PO, -EO * QO);
      const gO = {
          positions: LO,
          indices: sO,
          uvs: UO
        },
        zO = [SO + .5 + .51 * Math.sin(uO), HO + .375, IO + .5 + .51 * Math.cos(uO)];
      return OO.createGameMesh(gO, {
        kind: "furnaceFire"
      }, zO)
    }

    function RO(OO) {
      return Math.floor(OO / 200) % 3
    }

    function jO(OO, DO, MO) {
      OO.setGameMesh(DO, {
        uvOffset: [0, MO / 3]
      })
    }
    const eO = [.12, .025, .12],
      yO = [{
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
          blendMode: HO.h.Standard,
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
          blendMode: HO.h.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class iO {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(OO, DO) {
        const MO = OO.getBlockId(DO[0], DO[1], DO[2]);
        if ("Furnace" !== OO.getMetaInfo(MO).rootName) return;
        const TO = performance.now();
        let SO = this.smokes.find((OO => OO.pos[0] === DO[0] && OO.pos[1] === DO[1] && OO.pos[2] === DO[2] && OO.dQ === MO));
        if (SO || (SO = {
            pos: [DO[0], DO[1], DO[2]],
            dQ: MO,
            endMs: TO,
            lastBurstMs: -1 / 0,
            pending: new Array(yO.length).fill(0),
            fire: AO(OO, DO, MO)
          }, this.smokes.push(SO), null !== SO.fire && (jO(OO, SO.fire, RO(TO)), this.shownFireFrame = -1)), SO.endMs = TO + 6e3, this.smokes.length > 4) {
          const DO = this.smokes.reduce(((OO, DO) => DO.endMs < OO.endMs ? DO : OO));
          YO(OO, DO), this.smokes.splice(this.smokes.indexOf(DO), 1)
        }
        TO - SO.lastBurstMs >= 300 && (SO.lastBurstMs = TO, yO.forEach(((OO, DO) => {
          SO.pending[DO] += OO.style.count
        })))
      }
      onAfterRender(OO, DO) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const MO = performance.now();
        this.smokes = this.smokes.filter((DO => {
          const [TO, SO, HO] = DO.pos, IO = MO < DO.endMs && OO.getBlockId(TO, SO, HO) === DO.dQ;
          return IO || YO(OO, DO), IO
        }));
        const TO = RO(MO);
        if (TO !== this.shownFireFrame) {
          this.shownFireFrame = TO;
          for (const DO of this.smokes) null !== DO.fire && jO(OO, DO.fire, TO)
        }
        if (!OO.particlesEnabled()) {
          for (const OO of this.smokes) OO.pending.fill(0);
          return
        }
        const SO = Math.min(DO, 250) / 1e3;
        for (const HO of this.smokes) {
          const [DO, TO, IO] = HO.pos;
          if (0 !== OO.getBlockId(DO, TO + 1, IO)) {
            HO.pending.fill(0);
            continue
          }
          const uO = (HO.endMs - MO) / 6e3,
            kO = this.centre;
          kO[0] = DO + .5, kO[1] = TO + 1.275, kO[2] = IO + .5, yO.forEach(((DO, MO) => {
            HO.pending[MO] += DO.perSecond * uO * SO;
            const TO = Math.floor(HO.pending[MO]);
            TO > 0 && this.emit(OO, MO, kO, TO) && (HO.pending[MO] -= TO)
          }))
        }
      }
      dispose(OO) {
        for (const MO of this.smokes) YO(OO, MO);
        this.smokes = [];
        for (const MO of null !== (DO = this.puffers) && void 0 !== DO ? DO : []) {
          var DO;
          MO.dispose()
        }
        this.puffers = null
      }
      emit(OO, DO, MO, TO) {
        return this.puffers ??= yO.map((OO => {
          let {
            style: DO,
            perSecond: MO
          } = OO;
          const TO = (DO.count / .3 + MO) * DO.life[1];
          return new ZO.d(DO, Math.ceil(4 * TO), eO)
        })), this.puffers[DO].emit(OO, MO, this.renderFrame, TO)
      }
    }

    function YO(OO, DO) {
      null !== DO.fire && (OO.disposeGameMesh(DO.fire), DO.fire = null)
    }

    function WO() {
      let OO;
      const DO = new iO;
      return {
        onCreate(DO) {
          OO = DO
        },
        onReceivedMessageFromServer(MO, TO) {
          MO === IO.B && DO.start(OO, TO)
        },
        onAfterRender(MO) {
          DO.onAfterRender(OO, MO)
        },
        onClose() {
          DO.dispose(OO)
        }
      }
    }
    var fO = MO(861),
      NO = MO(5719),
      lO = MO(44901),
      dO = MO(45727),
      qO = MO(45730);
    class hO {
      constructor(OO, DO, MO) {
        this.api = OO, this.wearer = DO, this.name = MO, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new dO.c, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new rO(OO, {
          local: !1
        })
      }
      update(OO) {
        var DO;
        const MO = (0, lO.h)(this.name);
        if (!MO) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === MO.model && this.madeFrom.scale === MO.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(MO.model, MO.scale), this.madeFrom = MO, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!OO.petShown) return this.trail.update(this.trailOf(MO), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const TO = this.motion.step({
          dt: OO.dt,
          feet: OO.feet,
          heading: OO.heading,
          headTopY: OO.headTopY + this.rise,
          tuning: MO,
          timeS: OO.timeS
        });
        this.model.setPose(TO.pos, TO.yaw + Math.PI), this.model.setClip(null !== (DO = TO.clip) && void 0 !== DO ? DO : null);
        const SO = TO.seated && OO.onDrawnHead ? MO : null;
        SO !== this.perchedWith && (this.perchedWith = SO, this.setPerch()), this.setShown(!0), this.raiseNametag(MO.nametagRaise + this.rise), this.trail.update(this.trailOf(MO), "flying" === TO.mode && TO.moving ? TO.pos : null, TO.yaw)
      }
      allowTrail(OO) {
        this.trailAllowed = OO
      }
      wearOver(OO) {
        OO !== this.rise && (this.rise = OO, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(OO) {
        var DO;
        return this.trailAllowed && null !== (DO = OO.trail) && void 0 !== DO ? DO : null
      }
      raiseNametag(OO) {
        OO !== this.raised && (this.raised = OO, this.api.setNametagOffset(this.wearer, OO))
      }
      freeModel() {
        var OO;
        null === (OO = this.model) || void 0 === OO || OO.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var OO;
        const DO = this.perchedWith;
        var MO;
        if (!DO) return void(null === (MO = this.model) || void 0 === MO || MO.setPerch(null));
        const [TO, SO, HO] = DO.perchOffset;
        null === (OO = this.model) || void 0 === OO || OO.setPerch({
          OT: this.wearer,
          offset: [TO, SO + this.rise, HO],
          yaw: DO.yawOffset
        })
      }
      setShown(OO) {
        this.model && OO !== this.shown && (this.shown = OO, this.model.setVisible(OO))
      }
    }
    class rO {
      constructor(OO, DO) {
        this.api = OO, this.opts = DO, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== DO;
        if (OO !== this.madeFrom && this.stop(), !OO) return;
        const SO = TO && null !== DO;
        if (DO) {
          const {
            centre: TO
          } = this;
          if ((0, dO.j)(TO, DO, OO.offset, Math.sin(MO), Math.cos(MO)), this.particles) this.particles.moveTo(TO, this.half);
          else if (SO) {
            const DO = (0, qO.b)(OO);
            this.half = DO.half, this.particles = this.api.createParticles({
              ...DO.opts,
              isLocal: this.opts.local
            }, {
              pos: TO,
              half: DO.half
            }), this.madeFrom = OO, this.emitting = !0
          }
        }
        this.particles && SO !== this.emitting && (this.emitting = SO, this.particles.setEmitRate(SO ? OO.particles.emitRate : 0))
      }
      stop() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class cO {
      constructor(OO, DO) {
        this.name = DO, this.particles = void 0, this.particles = new rO(OO, {
          local: !0
        })
      }
      update(OO) {
        const DO = (0, lO.d)(this.name),
          MO = null !== DO && OO.auraShown;
        this.particles.update(DO, OO.placed ? OO.feet : null, OO.heading, MO)
      }
      stop() {
        this.particles.stop()
      }
    }
    const JO = .25,
      BO = 48,
      mO = 4,
      FO = 24,
      tO = 12,
      oO = 12,
      vO = .6,
      VO = 1 / fO.g.playerEyeToHeightRatio;

    function bO(OO, DO, MO) {
      const TO = OO.filter((OO => OO[DO] <= BO));
      return TO.sort(((OO, MO) => OO[DO] - MO[DO])), new Set(TO.slice(0, MO).map((OO => OO.id)))
    }

    function GO() {
      let OO;
      const DO = new Map;
      let MO = 0,
        TO = 0;
      const SO = [0, 0, 0],
        HO = (0, NO.g)();
      let IO = !1,
        uO = 0;
      const kO = {
        feet: SO,
        placed: !1,
        heading: 0,
        headTopY: 0,
        petShown: !1,
        auraShown: !1,
        onDrawnHead: !0,
        dt: 0,
        timeS: 0
      };

      function aO(OO) {
        var DO, MO;
        null === (DO = OO.pet) || void 0 === DO || DO.dispose(), null === (MO = OO.aura) || void 0 === MO || MO.stop()
      }

      function QO(DO, MO) {
        var TO, HO;
        const {
          id: IO
        } = DO, aO = OO.readDrawnPosition(IO, SO) ? OO.getDrawnHeading(IO) : null, QO = null === aO ? null : OO.getDrawnEyeHeight(IO);
        if (kO.placed = null !== aO && null !== QO, kO.petShown = !1, kO.auraShown = !1, null !== aO && null !== QO) {
          const TO = MO.cameraPosition;
          kO.heading = aO, kO.headTopY = SO[1] + QO * VO;
          const HO = OO.isAlive(IO),
            uO = HO && OO.isLocalPlayer(IO) && Math.hypot(TO[0] - SO[0], TO[1] - SO[1] - QO, TO[2] - SO[2]) < vO;
          kO.onDrawnHead = !uO, uO ? (kO.heading = MO.cameraHeading, kO.petShown = null !== DO.pet && OO.showOwnInFirstPerson(DO.pet.name), kO.auraShown = null !== DO.aura && OO.showOwnInFirstPerson(DO.aura.name)) : kO.petShown = kO.auraShown = HO && OO.isEntityDrawn(IO)
        }
        null === (TO = DO.pet) || void 0 === TO || TO.update(kO), null === (HO = DO.aura) || void 0 === HO || HO.update(kO), uO += (DO.pet && kO.petShown ? 1 : 0) + (DO.aura && kO.auraShown ? 1 : 0)
      }
      return {
        onCreate(DO) {
          OO = DO
        },
        onAfterRender(LO, gO) {
          const zO = LO / 1e3;
          TO += zO, MO -= zO, MO <= 0 && (MO = JO, function(MO) {
            const TO = [];
            (0, NO.c)(HO);
            for (const IO of OO.getPlayerIds()) {
              const uO = OO.getPlayerCosmetics(IO);
              if (!uO || !OO.readDrawnPosition(IO, SO)) continue;
              const kO = (0, lO.b)(uO, "pet"),
                aO = (0, lO.b)(uO, "aura"),
                QO = Math.hypot(SO[0] - MO[0], SO[1] - MO[1], SO[2] - MO[2]);
              if (QO <= BO && OO.isAlive(IO) && (OO.isLocalPlayer(IO) || OO.isEntityDrawn(IO)) && (0, NO.p)(HO, uO, null !== aO, null !== kO), null === kO && null === aO) continue;
              const LO = DO.get(IO);
              TO.push({
                id: IO,
                pet: kO,
                aura: aO,
                rise: null === kO ? 0 : (0, dO.e)(uO, (DO => OO.isArmourPartWorn(IO, DO))),
                petDist: null === kO ? 1 / 0 : QO - (null !== LO && void 0 !== LO && LO.pet ? mO : 0),
                auraDist: null === aO ? 1 / 0 : QO - (null !== LO && void 0 !== LO && LO.aura ? mO : 0)
              })
            }
            const uO = bO(TO, "petDist", FO),
              kO = OO.particlesEnabled(),
              QO = kO ? bO(TO, "auraDist", tO) : new Set,
              LO = kO ? bO(TO.filter((OO => {
                var DO;
                return null !== OO.pet && uO.has(OO.id) && void 0 !== (null === (DO = (0, lO.h)(OO.pet)) || void 0 === DO ? void 0 : DO.trail)
              })), "petDist", oO) : new Set,
              gO = new Set;
            for (const {
                id: SO,
                pet: HO,
                aura: IO,
                rise: aO
              }
              of TO) {
              var zO, EO, PO, xO, XO;
              const MO = null !== (zO = DO.get(SO)) && void 0 !== zO ? zO : {
                  id: SO,
                  pet: null,
                  aura: null
                },
                TO = uO.has(SO) ? HO : null,
                kO = QO.has(SO) ? IO : null;
              var pO, wO, CO;
              (null === (EO = MO.pet) || void 0 === EO ? void 0 : EO.name) !== TO ? (null === (pO = MO.pet) || void 0 === pO || pO.dispose(), MO.pet = null === TO ? null : new hO(OO, SO, TO)) : null === (wO = MO.pet) || void 0 === wO || wO.refreshNametag(), null === (PO = MO.pet) || void 0 === PO || PO.wearOver(aO), null === (xO = MO.pet) || void 0 === xO || xO.allowTrail(LO.has(SO)), (null === (XO = MO.aura) || void 0 === XO ? void 0 : XO.name) !== kO && (null === (CO = MO.aura) || void 0 === CO || CO.stop(), MO.aura = null === kO ? null : new cO(OO, kO)), (MO.pet || MO.aura) && (DO.set(SO, MO), gO.add(SO))
            }
            for (const [OO, SO] of DO) gO.has(OO) || (aO(SO), DO.delete(OO));
            IO = !0
          }(gO.cameraPosition)), kO.dt = zO, kO.timeS = TO, uO = 0;
          for (const OO of DO.values()) QO(OO, gO);
          IO && (IO = !1, (0, NO.i)(HO, uO))
        },
        onClose() {
          for (const OO of DO.values()) aO(OO);
          DO.clear()
        }
      }
    }
    var nO = MO(12565);
    const OD = "skyblockLoot",
      DD = "autoPickupClick";
    var MD = MO(2218);

    function TD(OO, DO) {
      return [{
        timeFraction: 0,
        minColor: [255 * OO[0], 255 * OO[1], 255 * OO[2], 1],
        maxColor: [255 * DO[0], 255 * DO[1], 255 * DO[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const SD = [0, 0, 0],
      HD = {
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
        dir1: SD,
        dir2: SD,
        blendMode: HO.h.OneOne
      },
      ID = {
        ...HD,
        colorGradients: TD([1, .88, .38], [1, .65, .15])
      },
      uD = {
        ...HD,
        colorGradients: TD([.55, .95, 1], [.9, 1, 1])
      },
      kD = [.5, .5, .5],
      aD = {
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
        colorGradients: TD([1, .12, .12], [1, .35, .2]),
        blendMode: HO.h.OneOne
      };
    class QD {
      constructor() {
        this.drops = new Map
      }
      iL(OO, DO) {
        if ("overflowFlash" === DO.kind) {
          const [MO, TO, SO] = DO.position, HO = OO.createParticles(aD, {
            pos: [MO, TO, SO],
            half: kD
          });
          return HO.emit(18), void HO.stop()
        }
        this.drops.has(DO.itemId) || this.drops.set(DO.itemId, {
          owner: DO.owner,
          cosmetic: DO.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      fL(OO) {
        if (0 === this.drops.size) return;
        const DO = performance.now(),
          MO = OO.getCameraPosition();
        let TO = 0;
        for (const HO of this.drops.values()) null !== HO.particles && TO++;
        for (const [HO, IO] of this.drops) {
          const uO = OO.getPositionView(HO);
          if (null === uO) {
            var SO;
            if (IO.seen || DO - IO.markedAt > 5e3) null !== IO.particles && TO--, null === (SO = IO.particles) || void 0 === SO || SO.stop(), this.drops.delete(HO);
            continue
          }
          IO.cosmetic || !OO.isLocalPlayer(IO.owner) || IO.pickupDelayCleared || (OO.clearPickupDelay(HO), IO.pickupDelayCleared = !0);
          const kO = IO.lastPosition,
            aO = IO.seen && (uO[0] - kO[0]) ** 2 + (uO[1] - kO[1]) ** 2 + (uO[2] - kO[2]) ** 2 > 4e-4,
            QO = (uO[0] - MO[0]) ** 2 + (uO[1] - MO[1]) ** 2 + (uO[2] - MO[2]) ** 2 < 2025;
          IO.seen = !0, kO[0] = uO[0], kO[1] = uO[1], kO[2] = uO[2], aO && (IO.lastMovingAt = DO), null !== IO.particles && (!QO || DO - IO.lastMovingAt > 500) && (IO.particles.stop(), IO.particles = null, TO--), aO && QO && null === IO.particles && TO < 32 && (IO.particles = OO.createParticles(IO.cosmetic ? uD : ID, {
            pos: uO
          }), TO++), null !== IO.particles && (IO.particles.moveTo(uO), IO.particles.setEmitRate(aO ? 12 : 0)), !aO && null === IO.particles && DO - Math.max(IO.lastMovingAt, IO.markedAt) > 2e3 && this.drops.delete(HO)
        }
      }
      dispose() {
        for (const DO of this.drops.values()) {
          var OO;
          null === (OO = DO.particles) || void 0 === OO || OO.stop()
        }
        this.drops.clear()
      }
    }
    const LD = new Set;

    function gD() {
      let OO;
      const DO = new QD;
      return {
        onCreate(DO) {
          OO = DO
        },
        onReceivedMessageFromServer(MO, TO) {
          if (MO === OD) DO.iL(OO, TO);
          else if (MO === DD) {
            const OO = TO,
              DO = `${OO.id}|${OO.value}`;
            LD.has(DO) || (LD.add(DO), (0, MD.e)({
              id: OO.id,
              value: OO.value
            }))
          }
        },
        fL() {
          DO.fL(OO)
        },
        onClose() {
          DO.dispose()
        }
      }
    }
    var zD = MO(66437),
      ED = MO(42317);
    const PD = "worldBuilderSelection";
    var xD = MO(45565),
      XD = MO(66441);
    const pD = .06,
      wD = .02,
      CD = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      ZD = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      KD = (xD.m + wD) / xD.m,
      UD = (0, xD.e)().map((OO => {
        let [DO, MO, TO, SO, HO, IO] = OO;
        return [DO * KD, MO * KD, TO * KD, SO * KD, HO * KD, IO * KD]
      })),
      sD = [{
        rgb: [1, .45, .35],
        alpha: xD.n
      }, {
        rgb: [.35, .65, 1],
        alpha: xD.n
      }];

    function AD() {
      let OO, DO = [];
      const MO = [null, null];

      function SO(DO, TO) {
        const SO = MO[DO];
        null !== SO ? OO.setGameMesh(SO, TO ? {
          anchor: TO,
          visible: !0
        } : {
          visible: !1
        }) : TO && (MO[DO] = (0, XD.n)(OO, UD, sD[DO], TO))
      }
      return {
        onCreate(DO) {
          OO = DO
        },
        onReceivedMessageFromServer(MO, HO) {
          MO === PD && function(MO) {
            let [HO, IO] = MO;
            for (const TO of DO) OO.disposeGameMesh(TO);
            if (DO = [], HO && IO) {
              const {
                low: MO,
                high: SO
              } = (0, TO.$b)(HO, IO), uO = [SO[0] + 1, SO[1] + 1, SO[2] + 1], kO = [(MO[0] + uO[0]) / 2, (MO[1] + uO[1]) / 2, (MO[2] + uO[2]) / 2], aO = [uO[0] - MO[0] + 2 * wD, uO[1] - MO[1] + 2 * wD, uO[2] - MO[2] + 2 * wD];
              DO = [(0, XD.m)(OO, [
                [kO, aO]
              ], ZD), (0, XD.m)(OO, (0, XD.p)(MO, uO, pD), CD)]
            }
            SO(0, HO), SO(1, (0, ED.e)(HO, IO) ? null : IO)
          }(HO)
        }
      }
    }

    function RD(OO, DO, MO, TO) {
      return {
        cosmeticCompanions: GO(),
        dialogue: CO(TO.localPlayerId),
        fishing: XO(TO.localPlayerId),
        furnaceSmoke: WO(),
        ironChest: SO(),
        lavaParticles: (0, zD.d)(TO.localPlayerId),
        localBlockBroken: (0, nO.d)(),
        magnetLoot: gD(),
        worldBuilderSelection: AD()
      }
    }

    function jD(OO, DO) {
      for (const SO of [OO, ...null !== DO && void 0 !== DO ? DO : []]) try {
        var MO;
        null === SO || void 0 === SO || null === (MO = SO.onClose) || void 0 === MO || MO.call(SO)
      } catch (TO) {
        console.error("Error in client onClose callback", TO)
      }
    }
  },
  66441: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      g: () => IO,
      i: () => uO,
      k: () => aO,
      m: () => LO,
      n: () => gO,
      p: () => QO
    });
    const TO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      SO = [0, 1, 2, 0, 2, 3],
      HO = [4, 5];

    function IO(OO, DO, MO, TO, SO) {
      for (let IO = 0; IO < 6; IO++) HO.includes(IO) === SO && zO(OO, DO, MO, TO, IO)
    }

    function uO(OO, DO, MO, TO) {
      for (let SO = 0; SO < 6; SO++) zO(OO, DO, MO, TO, SO)
    }

    function kO(OO, DO, MO, TO, SO) {
      for (let HO = 0; HO < 3; HO++) {
        const [IO, kO] = [(HO + 1) % 3, (HO + 2) % 3];
        for (const aO of [-1, 1])
          for (const QO of [-1, 1]) {
            const LO = [MO[0], MO[1], MO[2]];
            LO[IO] += aO * TO[IO] / 2, LO[kO] += QO * TO[kO] / 2;
            const gO = [SO, SO, SO];
            gO[HO] = TO[HO] + SO, uO(OO, DO, LO, gO)
          }
      }
    }

    function aO(OO, DO, MO, HO, IO) {
      for (let uO = 0; uO < 6; uO++)
        for (const kO of [0, 1]) {
          const [aO, QO, LO] = [kO + 2, kO + 1, (kO + 3) % 4], gO = OO.length / 3;
          for (const [DO, SO] of [
              [kO, QO],
              [aO, QO],
              [aO, LO],
              [kO, LO]
            ])
            for (let kO = 0; kO < 3; kO++) {
              const aO = TO[3 * (4 * uO + DO) + kO],
                QO = TO[3 * (4 * uO + SO) + kO];
              OO.push((aO + (QO - aO) * IO) * HO / 2 + MO[kO])
            }
          for (const OO of SO) DO.push(gO + OO)
        }
    }

    function QO(OO, DO, MO) {
      const TO = [DO[0] - OO[0], DO[1] - OO[1], DO[2] - OO[2]],
        SO = [(OO[0] + DO[0]) / 2, (OO[1] + DO[1]) / 2, (OO[2] + DO[2]) / 2],
        HO = [];
      for (let IO = 0; IO < 3; IO++) {
        const uO = (IO + 1) % 3,
          kO = (IO + 2) % 3;
        for (const aO of [OO[uO], DO[uO]])
          for (const QO of [OO[kO], DO[kO]]) {
            const OO = [0, 0, 0],
              DO = [MO, MO, MO];
            OO[IO] = SO[IO], DO[IO] = TO[IO] + MO, OO[uO] = aO, OO[kO] = QO, HO.push([OO, DO])
          }
      }
      return HO
    }

    function LO(OO, DO, MO) {
      const TO = DO[0][0],
        SO = [],
        HO = [];
      for (const [IO, kO] of DO) uO(SO, HO, [IO[0] - TO[0], IO[1] - TO[1], IO[2] - TO[2]], kO);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function gO(OO, DO, MO, TO) {
      const SO = [],
        HO = [];
      for (const [IO, kO, aO, QO, LO, gO] of DO) uO(SO, HO, [QO + .5, LO + .5, gO + .5], [IO, kO, aO]);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function zO(OO, DO, MO, HO, IO) {
      let [uO, kO, aO] = MO, [QO, LO, gO] = HO;
      const zO = OO.length / 3;
      for (let SO = 4 * IO; SO < 4 * IO + 4; SO++) OO.push(TO[3 * SO] * QO / 2 + uO, TO[3 * SO + 1] * LO / 2 + kO, TO[3 * SO + 2] * gO / 2 + aO);
      for (const TO of SO) DO.push(zO + TO)
    }
  },
  12565: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => SO
    });
    var TO = MO(18);
    const SO = "localBlockBroken";

    function HO() {
      return {
        onPlayerChangeBlock(OO, DO, MO, HO, IO, uO) {
          "Air" === uO && TO.k.kL(SO)
        }
      }
    }
  },
  42317: (OO, DO, MO) => {
    function TO(OO, DO) {
      return null === OO || null === DO ? OO === DO : OO[0] === DO[0] && OO[1] === DO[1] && OO[2] === DO[2]
    }

    function SO(OO) {
      return [OO[0] + .5, OO[1] + .5, OO[2] + .5]
    }
    MO.d(DO, {
      c: () => SO,
      e: () => TO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);