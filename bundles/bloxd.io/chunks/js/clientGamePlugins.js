export const id = 37;
export const ids = [37];
export const modules = {
  45589: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      f: () => kD,
      g: () => pD,
      j: () => sD,
      n: () => xD,
      r: () => dD,
      s: () => uD
    });
    const kD = 1.001,
      sD = .501,
      UD = .025,
      xD = .75,
      dD = .375,
      uD = 1 - (1 - xD) / (1 - dD);
    const pD = .08,
      zD = 4;

    function jD() {
      const DD = sD,
        JD = UD,
        FD = DD - JD / 2,
        kD = (2 * DD - 2 * JD) / (2 * zD - 1),
        xD = [];
      for (const sD of [-FD, FD])
        for (const UD of [-FD, FD])
          for (let FD = 0; FD < zD; FD++) {
            const dD = -DD + JD + kD * (2 * FD + .5);
            xD.push([kD, JD, JD, dD, sD, UD]), xD.push([JD, kD, JD, sD, dD, UD]), xD.push([JD, JD, kD, sD, UD, dD])
          }
      for (const sD of [-FD, FD])
        for (const DD of [-FD, FD])
          for (const kD of [-FD, FD]) xD.push([JD, JD, JD, sD, DD, kD]);
      return xD
    }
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
  7613: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      g: () => jD
    });
    var kD = FD(7616),
      sD = FD(18);
    const UD = .25,
      xD = .85,
      dD = .02,
      uD = .01;

    function pD(DD, JD, FD, kD, sD, UD, dD) {
      const {
        waveform: uD,
        pitchHz: pD,
        attackMs: zD,
        releaseMs: jD,
        lowpassHz: tD
      } = FD, eD = sD + kD.durationMs / 1e3, yD = pD * 2 ** (kD.semitones / 12), hD = DD.createOscillator();
      hD.type = uD, hD.frequency.setValueAtTime(yD, sD), hD.frequency.exponentialRampToValueAtTime(yD * 2 ** (kD.glideSemitones / 12), eD);
      const rD = sD + Math.min(zD, kD.durationMs) / 1e3,
        GD = DD.createGain();
      GD.gain.setValueAtTime(0, sD), GD.gain.linearRampToValueAtTime(UD, rD), GD.gain.linearRampToValueAtTime(UD * xD, Math.max(rD, eD - jD / 1e3)), GD.gain.linearRampToValueAtTime(0, eD);
      const BD = [hD];
      if (null !== tD) {
        const JD = DD.createBiquadFilter();
        JD.type = "lowpass", JD.frequency.value = tD, BD.push(JD)
      }
      BD.push(GD, JD);
      for (let xD = 1; xD < BD.length; xD++) BD[xD - 1].connect(BD[xD]);
      return hD.onended = () => {
        for (const DD of BD.slice(0, -1)) DD.disconnect();
        dD()
      }, hD.start(sD), hD.stop(eD), hD
    }

    function zD(DD, JD, FD, kD, sD, xD) {
      if (0 === kD.length) return xD(), () => {};
      const zD = UD * FD.volume * sD,
        jD = DD.createGain();
      jD.connect(JD);
      const tD = DD.currentTime + dD,
        eD = new Set;
      for (const UD of kD) {
        const JD = pD(DD, jD, FD, UD, tD + UD.atMs / 1e3, zD * UD.level, (() => {
          eD.delete(JD), 0 === eD.size && (jD.disconnect(), xD())
        }));
        eD.add(JD)
      }
      return () => {
        const JD = DD.currentTime;
        jD.gain.setTargetAtTime(0, JD, uD);
        for (const DD of eD) try {
          DD.stop(JD + 5 * uD)
        } catch {}
      }
    }

    function jD(DD, JD) {
      var FD;
      const UD = kD.Howler.ctx,
        xD = kD.Howler.masterGain;
      if (!UD || !xD || !sD.e.get("soundOnFromAd")) return () => {};
      const dD = kD.Howler;
      return null === (FD = dD._autoResume) || void 0 === FD || FD.call(dD), zD(UD, xD, DD, JD, sD.e.get("soundVolume"), (() => {
        var DD;
        null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
      }))
    }
  },
  66269: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      closeClientGame: () => CJ,
      createDefaultClientPlugins: () => cJ
    });
    var kD = FD(424);

    function sD() {
      let DD;
      return {
        onCreate(JD) {
          DD = JD
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(JD, FD, sD, UD, xD, dD) {
          var uD, pD;
          if ("Iron Chest" !== DD.getMetaInfo(xD).rootName) return;
          if (!DD.hasEffect(JD, "Thief")) return;
          const zD = DD.getBlockData(FD, sD, UD);
          return DD.getPlayerDbId(JD) !== (null === zD || void 0 === zD || null === (uD = zD.persisted) || void 0 === uD || null === (pD = uD.shared) || void 0 === pD ? void 0 : pD.ownerDbId) ? (DD.sendMessage(JD, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: kD.F.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var UD = FD(3853),
      xD = FD(757);
    const dD = 8.4,
      uD = 1e-4,
      pD = .15,
      zD = .04,
      jD = [.12, .04, .12],
      tD = 26,
      eD = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: uD,
        maxLifeTime: uD,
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
        blendMode: UD.e.Standard
      },
      yD = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: tD,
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
        blendMode: UD.e.Standard
      },
      hD = [0, 0, 0],
      rD = [0, 0, 0];

    function GD(DD) {
      const JD = new Map;
      let FD = null;

      function kD(DD) {
        var JD, FD;
        null === (JD = DD.bubbles) || void 0 === JD || JD.stop(), null === (FD = DD.fish) || void 0 === FD || FD.stop()
      }

      function sD(FD) {
        if (!FD.readDrawnPosition(DD, rD)) {
          for (const DD of JD.values()) {
            var kD;
            null === (kD = DD.bubbles) || void 0 === kD || kD.setEmitRate(0)
          }
          return
        }
        const sD = performance.now();
        for (const [DD, xD] of JD) {
          var UD;
          if (null === (UD = xD.bubbles) || void 0 === UD || UD.setEmitRate(0), !FD.readDrawnPosition(DD, hD)) continue;
          if (!((hD[0] - rD[0]) ** 2 + (hD[1] - rD[1]) ** 2 + (hD[2] - rD[2]) ** 2 < 900)) continue;
          const JD = Math.max(0, xD.biteAt - sD),
            kD = xD.approachDurationMs > 0 ? Math.min(1, 1 - JD / xD.approachDurationMs) : 1,
            uD = (xD.approachDurationMs - JD) / 1e3,
            GD = xD.phase + .25 * Math.sin(1.7 * uD + xD.phase),
            BD = Math.min(xD.approachDurationMs / 3e3 * 2.8, dD) * (1 - kD) * (1 + .15 * Math.sin(2.1 * uD + xD.phase)),
            LD = Math.min(1, 4 * (1 - kD)),
            SD = (.45 * Math.sin(4.1 * uD + xD.phase) + .18 * Math.sin(9.7 * uD + 2 * xD.phase)) * LD,
            fD = hD[0] + Math.cos(GD) * BD - Math.sin(GD) * SD,
            nD = Math.ceil(xD.surfaceY),
            qD = hD[2] + Math.sin(GD) * BD + Math.cos(GD) * SD,
            {
              fishAt: ID,
              bubblesAt: cD
            } = xD;
          ID[0] = cD[0] = fD, ID[1] = nD + pD, cD[1] = nD + zD, ID[2] = cD[2] = qD, xD.fish ??= FD.createParticles(eD, {
            pos: ID
          }), xD.fish.moveTo(ID), xD.fish.emit(1), xD.bubbles ??= FD.createParticles(yD, {
            pos: cD,
            half: jD
          }), xD.bubbles.moveTo(cD), xD.bubbles.setEmitRate(tD + 32 * (.5 + .5 * Math.sin(9 * uD + xD.phase)) ** 4 + 13 * kD)
        }
      }
      return {
        onCreate(DD) {
          FD = DD
        },
        onAfterRender() {
          FD && sD(FD)
        },
        onClose() {
          for (const DD of JD.values()) kD(DD);
          JD.clear(), FD = null
        },
        onReceivedMessageFromServer(DD, FD) {
          if (DD !== xD.y) return;
          const {
            hookId: sD,
            waiting: UD
          } = FD;
          if (UD) JD.has(sD) || JD.set(sD, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + UD.remainingMs,
            approachDurationMs: UD.durationMs,
            surfaceY: UD.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const DD = JD.get(sD);
            DD && kD(DD), JD.delete(sD)
          }
        }
      }
    }
    var BD = FD(7613),
      LD = FD(7600);

    function SD(DD) {
      let JD, FD = null,
        kD = null;
      const sD = () => {
        var DD;
        null === (DD = kD) || void 0 === DD || DD(), kD = null
      };
      return {
        onCreate(kD) {
          JD = kD, FD = JD.getClientOption(DD, "dialogue")
        },
        onAfterRender() {
          if (!JD) return;
          const UD = JD.getClientOption(DD, "dialogue");
          if (UD === FD) return;
          if (FD = UD, sD(), !UD || !1 === UD.animateIn) return;
          const {
            plan: xD,
            synth: dD
          } = (0, LD.g)(UD);
          dD && (kD = (0, BD.g)(dD, xD.blips))
        },
        onClose: sD
      }
    }
    var fD = FD(66278);
    const nD = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      qD = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      ID = [0, 1, 2, 0, 2, 3];

    function cD(DD, JD, FD) {
      var kD;
      let [sD, UD, xD] = JD;
      if (DD.hasPackModel("Furnace")) return null;
      const dD = ((null !== (kD = DD.getMetaInfo(FD).rot) && void 0 !== kD ? kD : 1) - 1) * Math.PI / 2,
        uD = Math.PI + dD,
        pD = Math.cos(uD),
        zD = Math.sin(uD),
        jD = [];
      for (const [yD, hD] of nD) jD.push(yD * pD, hD, -yD * zD);
      const tD = {
          positions: jD,
          indices: ID,
          uvs: qD
        },
        eD = [sD + .5 + .51 * Math.sin(dD), UD + .375, xD + .5 + .51 * Math.cos(dD)];
      return DD.createGameMesh(tD, {
        kind: "furnaceFire"
      }, eD)
    }

    function CD(DD) {
      return Math.floor(DD / 200) % 3
    }

    function ZD(DD, JD, FD) {
      DD.setGameMesh(JD, {
        uvOffset: [0, FD / 3]
      })
    }
    const VD = [.12, .025, .12],
      bD = [{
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
          blendMode: UD.e.Standard,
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
          blendMode: UD.e.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class TD {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(DD, JD) {
        const FD = DD.getBlockId(JD[0], JD[1], JD[2]);
        if ("Furnace" !== DD.getMetaInfo(FD).rootName) return;
        const kD = performance.now();
        let sD = this.smokes.find((DD => DD.pos[0] === JD[0] && DD.pos[1] === JD[1] && DD.pos[2] === JD[2] && DD.az === FD));
        if (sD || (sD = {
            pos: [JD[0], JD[1], JD[2]],
            az: FD,
            endMs: kD,
            lastBurstMs: -1 / 0,
            pending: new Array(bD.length).fill(0),
            fire: cD(DD, JD, FD)
          }, this.smokes.push(sD), null !== sD.fire && (ZD(DD, sD.fire, CD(kD)), this.shownFireFrame = -1)), sD.endMs = kD + 6e3, this.smokes.length > 4) {
          const JD = this.smokes.reduce(((DD, JD) => JD.endMs < DD.endMs ? JD : DD));
          iD(DD, JD), this.smokes.splice(this.smokes.indexOf(JD), 1)
        }
        kD - sD.lastBurstMs >= 300 && (sD.lastBurstMs = kD, bD.forEach(((DD, JD) => {
          sD.pending[JD] += DD.style.count
        })))
      }
      onAfterRender(DD, JD) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const FD = performance.now();
        this.smokes = this.smokes.filter((JD => {
          const [kD, sD, UD] = JD.pos, xD = FD < JD.endMs && DD.getBlockId(kD, sD, UD) === JD.az;
          return xD || iD(DD, JD), xD
        }));
        const kD = CD(FD);
        if (kD !== this.shownFireFrame) {
          this.shownFireFrame = kD;
          for (const JD of this.smokes) null !== JD.fire && ZD(DD, JD.fire, kD)
        }
        if (!DD.particlesEnabled()) {
          for (const DD of this.smokes) DD.pending.fill(0);
          return
        }
        const sD = Math.min(JD, 250) / 1e3;
        for (const UD of this.smokes) {
          const [JD, kD, xD] = UD.pos;
          if (0 !== DD.getBlockId(JD, kD + 1, xD)) {
            UD.pending.fill(0);
            continue
          }
          const dD = (UD.endMs - FD) / 6e3,
            uD = this.centre;
          uD[0] = JD + .5, uD[1] = kD + 1.275, uD[2] = xD + .5, bD.forEach(((JD, FD) => {
            UD.pending[FD] += JD.perSecond * dD * sD;
            const kD = Math.floor(UD.pending[FD]);
            kD > 0 && this.emit(DD, FD, uD, kD) && (UD.pending[FD] -= kD)
          }))
        }
      }
      dispose(DD) {
        for (const FD of this.smokes) iD(DD, FD);
        this.smokes = [];
        for (const FD of null !== (JD = this.puffers) && void 0 !== JD ? JD : []) {
          var JD;
          FD.dispose()
        }
        this.puffers = null
      }
      emit(DD, JD, FD, kD) {
        return this.puffers ??= bD.map((DD => {
          let {
            style: JD,
            perSecond: FD
          } = DD;
          const kD = (JD.count / .3 + FD) * JD.life[1];
          return new fD.g(JD, Math.ceil(4 * kD), VD)
        })), this.puffers[JD].emit(DD, FD, this.renderFrame, kD)
      }
    }

    function iD(DD, JD) {
      null !== JD.fire && (DD.disposeGameMesh(JD.fire), JD.fire = null)
    }

    function mD() {
      let DD;
      const JD = new TD;
      return {
        onCreate(JD) {
          DD = JD
        },
        onReceivedMessageFromServer(FD, kD) {
          FD === xD.C && JD.start(DD, kD)
        },
        onAfterRender(FD) {
          JD.onAfterRender(DD, FD)
        },
        onClose() {
          JD.dispose(DD)
        }
      }
    }
    var KD = FD(870),
      ED = FD(44955),
      YD = FD(45762),
      MD = FD(45764);
    class ND {
      constructor(DD, JD, FD) {
        this.api = DD, this.wearer = JD, this.name = FD, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new YD.e, this.trail = void 0, this.trailAllowed = !1, this.shown = !1, this.raised = 0, this.rise = 0, this.trail = new aD(DD, {
          local: !1
        })
      }
      update(DD) {
        var JD;
        const FD = (0, ED.i)(this.name);
        if (!FD) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === FD.model && this.madeFrom.scale === FD.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(FD.model, FD.scale), this.madeFrom = FD, !this.model)) return this.trail.stop(), void this.raiseNametag(0);
        if (!DD.petShown) return this.trail.update(this.trailOf(FD), null, 0), this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const kD = this.motion.step({
          dt: DD.dt,
          feet: DD.feet,
          heading: DD.heading,
          headTopY: DD.headTopY + this.rise,
          tuning: FD,
          timeS: DD.timeS
        });
        this.model.setPose(kD.pos, kD.yaw + Math.PI), this.model.setClip(null !== (JD = kD.clip) && void 0 !== JD ? JD : null);
        const sD = kD.seated && DD.onDrawnHead ? FD : null;
        sD !== this.perchedWith && (this.perchedWith = sD, this.setPerch()), this.setShown(!0), this.raiseNametag(FD.nametagRaise + this.rise), this.trail.update(this.trailOf(FD), "flying" === kD.mode && kD.moving ? kD.pos : null, kD.yaw)
      }
      allowTrail(DD) {
        this.trailAllowed = DD
      }
      wearOver(DD) {
        DD !== this.rise && (this.rise = DD, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.trail.stop(), this.raiseNametag(0)
      }
      trailOf(DD) {
        var JD;
        return this.trailAllowed && null !== (JD = DD.trail) && void 0 !== JD ? JD : null
      }
      raiseNametag(DD) {
        DD !== this.raised && (this.raised = DD, this.api.setNametagOffset(this.wearer, DD))
      }
      freeModel() {
        var DD;
        null === (DD = this.model) || void 0 === DD || DD.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var DD;
        const JD = this.perchedWith;
        var FD;
        if (!JD) return void(null === (FD = this.model) || void 0 === FD || FD.setPerch(null));
        const [kD, sD, UD] = JD.perchOffset;
        null === (DD = this.model) || void 0 === DD || DD.setPerch({
          bJ: this.wearer,
          offset: [kD, sD + this.rise, UD],
          yaw: JD.yawOffset
        })
      }
      setShown(DD) {
        this.model && DD !== this.shown && (this.shown = DD, this.model.setVisible(DD))
      }
    }
    class aD {
      constructor(DD, JD) {
        this.api = DD, this.opts = JD, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !1, this.centre = [0, 0, 0]
      }
      update(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== JD;
        if (DD !== this.madeFrom && this.stop(), !DD) return;
        const sD = kD && null !== JD;
        if (JD) {
          const {
            centre: kD
          } = this;
          if ((0, YD.n)(kD, JD, DD.offset, Math.sin(FD), Math.cos(FD)), this.particles) this.particles.moveTo(kD, this.half);
          else if (sD) {
            const JD = (0, MD.b)(DD);
            this.half = JD.half, this.particles = this.api.createParticles({
              ...JD.opts,
              isLocal: this.opts.local
            }, {
              pos: kD,
              half: JD.half
            }), this.madeFrom = DD, this.emitting = !0
          }
        }
        this.particles && sD !== this.emitting && (this.emitting = sD, this.particles.setEmitRate(sD ? DD.particles.emitRate : 0))
      }
      stop() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.madeFrom = null
      }
    }
    class RD {
      constructor(DD, JD) {
        this.name = JD, this.particles = void 0, this.particles = new aD(DD, {
          local: !0
        })
      }
      update(DD) {
        const JD = (0, ED.f)(this.name),
          FD = null !== JD && DD.auraShown;
        this.particles.update(JD, DD.placed ? DD.feet : null, DD.heading, FD)
      }
      stop() {
        this.particles.stop()
      }
    }
    const HD = .25,
      oD = 48,
      gD = 4,
      vD = 24,
      PD = 12,
      lD = 12,
      OD = .6,
      QD = 1 / KD.g.playerEyeToHeightRatio;

    function XD(DD, JD, FD) {
      const kD = DD.filter((DD => DD[JD] <= oD));
      return kD.sort(((DD, FD) => DD[JD] - FD[JD])), new Set(kD.slice(0, FD).map((DD => DD.id)))
    }

    function wD() {
      let DD;
      const JD = new Map;
      let FD = 0,
        kD = 0;
      const sD = [0, 0, 0],
        UD = {
          feet: sD,
          placed: !1,
          heading: 0,
          headTopY: 0,
          petShown: !1,
          auraShown: !1,
          onDrawnHead: !0,
          dt: 0,
          timeS: 0
        };

      function xD(DD) {
        var JD, FD;
        null === (JD = DD.pet) || void 0 === JD || JD.dispose(), null === (FD = DD.aura) || void 0 === FD || FD.stop()
      }

      function dD(JD, FD) {
        var kD, xD;
        const {
          id: dD
        } = JD, uD = DD.readDrawnPosition(dD, sD) ? DD.getDrawnHeading(dD) : null, pD = null === uD ? null : DD.getDrawnEyeHeight(dD);
        if (UD.placed = null !== uD && null !== pD, UD.petShown = !1, UD.auraShown = !1, null !== uD && null !== pD) {
          const kD = FD.cameraPosition;
          UD.heading = uD, UD.headTopY = sD[1] + pD * QD;
          const xD = DD.isAlive(dD),
            zD = xD && DD.isLocalPlayer(dD) && Math.hypot(kD[0] - sD[0], kD[1] - sD[1] - pD, kD[2] - sD[2]) < OD;
          UD.onDrawnHead = !zD, zD ? (UD.heading = FD.cameraHeading, UD.petShown = null !== JD.pet && DD.showOwnInFirstPerson(JD.pet.name), UD.auraShown = null !== JD.aura && DD.showOwnInFirstPerson(JD.aura.name)) : UD.petShown = UD.auraShown = xD && DD.isEntityDrawn(dD)
        }
        null === (kD = JD.pet) || void 0 === kD || kD.update(UD), null === (xD = JD.aura) || void 0 === xD || xD.update(UD)
      }
      return {
        onCreate(JD) {
          DD = JD
        },
        onAfterRender(uD, pD) {
          const zD = uD / 1e3;
          kD += zD, FD -= zD, FD <= 0 && (FD = HD, function(FD) {
            const kD = [];
            for (const xD of DD.getPlayerIds()) {
              const UD = DD.getPlayerCosmetics(xD);
              if (!UD) continue;
              const dD = (0, ED.d)(UD, "pet"),
                uD = (0, ED.d)(UD, "aura");
              if (null === dD && null === uD || !DD.readDrawnPosition(xD, sD)) continue;
              const pD = Math.hypot(sD[0] - FD[0], sD[1] - FD[1], sD[2] - FD[2]),
                zD = JD.get(xD);
              kD.push({
                id: xD,
                pet: dD,
                aura: uD,
                rise: null === dD ? 0 : (0, YD.f)(UD, (JD => DD.isArmourPartWorn(xD, JD))),
                petDist: null === dD ? 1 / 0 : pD - (null !== zD && void 0 !== zD && zD.pet ? gD : 0),
                auraDist: null === uD ? 1 / 0 : pD - (null !== zD && void 0 !== zD && zD.aura ? gD : 0)
              })
            }
            const UD = XD(kD, "petDist", vD),
              dD = DD.particlesEnabled(),
              uD = dD ? XD(kD, "auraDist", PD) : new Set,
              pD = dD ? XD(kD.filter((DD => {
                var JD;
                return null !== DD.pet && UD.has(DD.id) && void 0 !== (null === (JD = (0, ED.i)(DD.pet)) || void 0 === JD ? void 0 : JD.trail)
              })), "petDist", lD) : new Set,
              zD = new Set;
            for (const {
                id: sD,
                pet: xD,
                aura: LD,
                rise: SD
              }
              of kD) {
              var jD, tD, eD, yD, hD;
              const FD = null !== (jD = JD.get(sD)) && void 0 !== jD ? jD : {
                  id: sD,
                  pet: null,
                  aura: null
                },
                kD = UD.has(sD) ? xD : null,
                dD = uD.has(sD) ? LD : null;
              var rD, GD, BD;
              (null === (tD = FD.pet) || void 0 === tD ? void 0 : tD.name) !== kD ? (null === (rD = FD.pet) || void 0 === rD || rD.dispose(), FD.pet = null === kD ? null : new ND(DD, sD, kD)) : null === (GD = FD.pet) || void 0 === GD || GD.refreshNametag(), null === (eD = FD.pet) || void 0 === eD || eD.wearOver(SD), null === (yD = FD.pet) || void 0 === yD || yD.allowTrail(pD.has(sD)), (null === (hD = FD.aura) || void 0 === hD ? void 0 : hD.name) !== dD && (null === (BD = FD.aura) || void 0 === BD || BD.stop(), FD.aura = null === dD ? null : new RD(DD, dD)), (FD.pet || FD.aura) && (JD.set(sD, FD), zD.add(sD))
            }
            for (const [DD, sD] of JD) zD.has(DD) || (xD(sD), JD.delete(DD))
          }(pD.cameraPosition)), UD.dt = zD, UD.timeS = kD;
          for (const DD of JD.values()) dD(DD, pD)
        },
        onClose() {
          for (const DD of JD.values()) xD(DD);
          JD.clear()
        }
      }
    }
    var WD = FD(11952);
    const AD = "skyblockLoot",
      DJ = "autoPickupClick";
    var JJ = FD(2188);

    function FJ(DD, JD) {
      return [{
        timeFraction: 0,
        minColor: [255 * DD[0], 255 * DD[1], 255 * DD[2], 1],
        maxColor: [255 * JD[0], 255 * JD[1], 255 * JD[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const kJ = [0, 0, 0],
      sJ = {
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
        dir1: kJ,
        dir2: kJ,
        blendMode: UD.e.OneOne
      },
      UJ = {
        ...sJ,
        colorGradients: FJ([1, .88, .38], [1, .65, .15])
      },
      xJ = {
        ...sJ,
        colorGradients: FJ([.55, .95, 1], [.9, 1, 1])
      },
      dJ = [.5, .5, .5],
      uJ = {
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
        colorGradients: FJ([1, .12, .12], [1, .35, .2]),
        blendMode: UD.e.OneOne
      };
    class pJ {
      constructor() {
        this.drops = new Map
      }
      mj(DD, JD) {
        if ("overflowFlash" === JD.kind) {
          const [FD, kD, sD] = JD.position, UD = DD.createParticles(uJ, {
            pos: [FD, kD, sD],
            half: dJ
          });
          return UD.emit(18), void UD.stop()
        }
        this.drops.has(JD.itemId) || this.drops.set(JD.itemId, {
          owner: JD.owner,
          cosmetic: JD.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Yj(DD) {
        if (0 === this.drops.size) return;
        const JD = performance.now(),
          FD = DD.getCameraPosition();
        let kD = 0;
        for (const UD of this.drops.values()) null !== UD.particles && kD++;
        for (const [UD, xD] of this.drops) {
          const dD = DD.getPositionView(UD);
          if (null === dD) {
            var sD;
            if (xD.seen || JD - xD.markedAt > 5e3) null !== xD.particles && kD--, null === (sD = xD.particles) || void 0 === sD || sD.stop(), this.drops.delete(UD);
            continue
          }
          xD.cosmetic || !DD.isLocalPlayer(xD.owner) || xD.pickupDelayCleared || (DD.clearPickupDelay(UD), xD.pickupDelayCleared = !0);
          const uD = xD.lastPosition,
            pD = xD.seen && (dD[0] - uD[0]) ** 2 + (dD[1] - uD[1]) ** 2 + (dD[2] - uD[2]) ** 2 > 4e-4,
            zD = (dD[0] - FD[0]) ** 2 + (dD[1] - FD[1]) ** 2 + (dD[2] - FD[2]) ** 2 < 2025;
          xD.seen = !0, uD[0] = dD[0], uD[1] = dD[1], uD[2] = dD[2], pD && (xD.lastMovingAt = JD), null !== xD.particles && (!zD || JD - xD.lastMovingAt > 500) && (xD.particles.stop(), xD.particles = null, kD--), pD && zD && null === xD.particles && kD < 32 && (xD.particles = DD.createParticles(xD.cosmetic ? xJ : UJ, {
            pos: dD
          }), kD++), null !== xD.particles && (xD.particles.moveTo(dD), xD.particles.setEmitRate(pD ? 12 : 0)), !pD && null === xD.particles && JD - Math.max(xD.lastMovingAt, xD.markedAt) > 2e3 && this.drops.delete(UD)
        }
      }
      dispose() {
        for (const JD of this.drops.values()) {
          var DD;
          null === (DD = JD.particles) || void 0 === DD || DD.stop()
        }
        this.drops.clear()
      }
    }
    const zJ = new Set;

    function jJ() {
      let DD;
      const JD = new pJ;
      return {
        onCreate(JD) {
          DD = JD
        },
        onReceivedMessageFromServer(FD, kD) {
          if (FD === AD) JD.mj(DD, kD);
          else if (FD === DJ) {
            const DD = kD,
              JD = `${DD.id}|${DD.value}`;
            zJ.has(JD) || (zJ.add(JD), (0, JJ.h)({
              id: DD.id,
              value: DD.value
            }))
          }
        },
        Yj() {
          JD.Yj(DD)
        },
        onClose() {
          JD.dispose()
        }
      }
    }
    var tJ = FD(66281),
      eJ = FD(42345);
    const yJ = "worldBuilderSelection";
    var hJ = FD(45589),
      rJ = FD(66286);
    const GJ = .06,
      BJ = .02,
      LJ = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      SJ = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      fJ = (hJ.j + BJ) / hJ.j,
      nJ = (0, hJ.d)().map((DD => {
        let [JD, FD, kD, sD, UD, xD] = DD;
        return [JD * fJ, FD * fJ, kD * fJ, sD * fJ, UD * fJ, xD * fJ]
      })),
      qJ = [{
        rgb: [1, .45, .35],
        alpha: hJ.n
      }, {
        rgb: [.35, .65, 1],
        alpha: hJ.n
      }];

    function IJ() {
      let DD, JD = [];
      const FD = [null, null];

      function sD(JD, kD) {
        const sD = FD[JD];
        null !== sD ? DD.setGameMesh(sD, kD ? {
          anchor: kD,
          visible: !0
        } : {
          visible: !1
        }) : kD && (FD[JD] = (0, rJ.s)(DD, nJ, qJ[JD], kD))
      }
      return {
        onCreate(JD) {
          DD = JD
        },
        onReceivedMessageFromServer(FD, UD) {
          FD === yJ && function(FD) {
            let [UD, xD] = FD;
            for (const kD of JD) DD.disposeGameMesh(kD);
            if (JD = [], UD && xD) {
              const {
                low: FD,
                high: sD
              } = (0, kD.hc)(UD, xD), dD = [sD[0] + 1, sD[1] + 1, sD[2] + 1], uD = [(FD[0] + dD[0]) / 2, (FD[1] + dD[1]) / 2, (FD[2] + dD[2]) / 2], pD = [dD[0] - FD[0] + 2 * BJ, dD[1] - FD[1] + 2 * BJ, dD[2] - FD[2] + 2 * BJ];
              JD = [(0, rJ.r)(DD, [
                [uD, pD]
              ], SJ), (0, rJ.r)(DD, (0, rJ.w)(FD, dD, GJ), LJ)]
            }
            sD(0, UD), sD(1, (0, eJ.f)(UD, xD) ? null : xD)
          }(UD)
        }
      }
    }

    function cJ(DD, JD, FD, kD) {
      return {
        cosmeticCompanions: wD(),
        dialogue: SD(kD.localPlayerId),
        fishing: GD(kD.localPlayerId),
        furnaceSmoke: mD(),
        ironChest: sD(),
        lavaParticles: (0, tJ.e)(kD.localPlayerId),
        localBlockBroken: (0, WD.d)(),
        magnetLoot: jJ(),
        worldBuilderSelection: IJ()
      }
    }

    function CJ(DD, JD) {
      for (const sD of [DD, ...null !== JD && void 0 !== JD ? JD : []]) try {
        var FD;
        null === sD || void 0 === sD || null === (FD = sD.onClose) || void 0 === FD || FD.call(sD)
      } catch (kD) {
        console.error("Error in client onClose callback", kD)
      }
    }
  },
  66286: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => xD,
      k: () => dD,
      o: () => pD,
      r: () => jD,
      s: () => tD,
      w: () => zD
    });
    const kD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sD = [0, 1, 2, 0, 2, 3],
      UD = [4, 5];

    function xD(DD, JD, FD, kD, sD) {
      for (let xD = 0; xD < 6; xD++) UD.includes(xD) === sD && eD(DD, JD, FD, kD, xD)
    }

    function dD(DD, JD, FD, kD) {
      for (let sD = 0; sD < 6; sD++) eD(DD, JD, FD, kD, sD)
    }

    function uD(DD, JD, FD, kD, sD) {
      for (let UD = 0; UD < 3; UD++) {
        const [xD, uD] = [(UD + 1) % 3, (UD + 2) % 3];
        for (const pD of [-1, 1])
          for (const zD of [-1, 1]) {
            const jD = [FD[0], FD[1], FD[2]];
            jD[xD] += pD * kD[xD] / 2, jD[uD] += zD * kD[uD] / 2;
            const tD = [sD, sD, sD];
            tD[UD] = kD[UD] + sD, dD(DD, JD, jD, tD)
          }
      }
    }

    function pD(DD, JD, FD, UD, xD) {
      for (let dD = 0; dD < 6; dD++)
        for (const uD of [0, 1]) {
          const [pD, zD, jD] = [uD + 2, uD + 1, (uD + 3) % 4], tD = DD.length / 3;
          for (const [JD, sD] of [
              [uD, zD],
              [pD, zD],
              [pD, jD],
              [uD, jD]
            ])
            for (let uD = 0; uD < 3; uD++) {
              const pD = kD[3 * (4 * dD + JD) + uD],
                zD = kD[3 * (4 * dD + sD) + uD];
              DD.push((pD + (zD - pD) * xD) * UD / 2 + FD[uD])
            }
          for (const DD of sD) JD.push(tD + DD)
        }
    }

    function zD(DD, JD, FD) {
      const kD = [JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2]],
        sD = [(DD[0] + JD[0]) / 2, (DD[1] + JD[1]) / 2, (DD[2] + JD[2]) / 2],
        UD = [];
      for (let xD = 0; xD < 3; xD++) {
        const dD = (xD + 1) % 3,
          uD = (xD + 2) % 3;
        for (const pD of [DD[dD], JD[dD]])
          for (const zD of [DD[uD], JD[uD]]) {
            const DD = [0, 0, 0],
              JD = [FD, FD, FD];
            DD[xD] = sD[xD], JD[xD] = kD[xD] + FD, DD[dD] = pD, DD[uD] = zD, UD.push([DD, JD])
          }
      }
      return UD
    }

    function jD(DD, JD, FD) {
      const kD = JD[0][0],
        sD = [],
        UD = [];
      for (const [xD, uD] of JD) dD(sD, UD, [xD[0] - kD[0], xD[1] - kD[1], xD[2] - kD[2]], uD);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function tD(DD, JD, FD, kD) {
      const sD = [],
        UD = [];
      for (const [xD, uD, pD, zD, jD, tD] of JD) dD(sD, UD, [zD + .5, jD + .5, tD + .5], [xD, uD, pD]);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function eD(DD, JD, FD, UD, xD) {
      let [dD, uD, pD] = FD, [zD, jD, tD] = UD;
      const eD = DD.length / 3;
      for (let sD = 4 * xD; sD < 4 * xD + 4; sD++) DD.push(kD[3 * sD] * zD / 2 + dD, kD[3 * sD + 1] * jD / 2 + uD, kD[3 * sD + 2] * tD / 2 + pD);
      for (const kD of sD) JD.push(eD + kD)
    }
  },
  11952: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    var kD = FD(22);
    const sD = "localBlockBroken";

    function UD() {
      return {
        onPlayerChangeBlock(DD, JD, FD, UD, xD, dD) {
          "Air" === dD && kD.h.zj(sD)
        }
      }
    }
  },
  42345: (DD, JD, FD) => {
    function kD(DD, JD) {
      return null === DD || null === JD ? DD === JD : DD[0] === JD[0] && DD[1] === JD[1] && DD[2] === JD[2]
    }

    function sD(DD) {
      return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
    }
    FD.d(JD, {
      c: () => sD,
      f: () => kD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);