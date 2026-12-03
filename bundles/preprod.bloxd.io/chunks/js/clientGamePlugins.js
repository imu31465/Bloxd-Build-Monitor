export const id = 36;
export const ids = [36];
export const modules = {
  41226: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI,
      g: () => WI,
      h: () => lI,
      l: () => QI,
      m: () => eI,
      p: () => gI,
      t: () => MI,
      u: () => OI,
      x: () => TI
    });
    const WI = 1.001,
      QI = .501,
      TI = .025,
      eI = .75,
      gI = .25,
      MI = 1 - (1 - eI) / (1 - gI);

    function OI(II) {
      return II * (1 - gI) / (1 - gI * II)
    }
    const lI = .08,
      AI = 4;

    function cI() {
      const II = QI,
        RI = TI,
        sI = II - RI / 2,
        WI = (2 * II - 2 * RI) / (2 * AI - 1),
        eI = [];
      for (const QI of [-sI, sI])
        for (const TI of [-sI, sI])
          for (let sI = 0; sI < AI; sI++) {
            const gI = -II + RI + WI * (2 * sI + .5);
            eI.push([WI, RI, RI, gI, QI, TI]), eI.push([RI, WI, RI, QI, gI, TI]), eI.push([RI, RI, WI, QI, TI, gI])
          }
      for (const QI of [-sI, sI])
        for (const II of [-sI, sI])
          for (const WI of [-sI, sI]) eI.push([RI, RI, RI, QI, II, WI]);
      return eI
    }
  },
  42382: (II, RI, sI) => {
    function WI(II) {
      return void 0 === II ? void 0 : [II[0], II[1], II[2]]
    }

    function QI(II) {
      const RI = II.particles;
      return {
        opts: {
          texture: RI.texture,
          capacity: RI.capacity,
          minLifeTime: RI.minLifeTime,
          maxLifeTime: RI.maxLifeTime,
          minSize: RI.minSize,
          maxSize: RI.maxSize,
          minEmitPower: RI.minEmitPower,
          maxEmitPower: RI.maxEmitPower,
          emitRate: RI.emitRate,
          gravity: WI(RI.gravity),
          dir1: WI(RI.dir1),
          dir2: WI(RI.dir2),
          colorGradients: RI.colorGradients,
          blendMode: RI.blendMode
        },
        half: [RI.width / 2, RI.height / 2, RI.depth / 2]
      }
    }
    sI.d(RI, {
      d: () => QI
    })
  },
  42380: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => WI
    });
    const WI = 130,
      QI = {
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
          hat_37: 151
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
          head_21_4: 131
        },
        back: {
          back_11: 135
        }
      }
  },
  42349: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      g: () => OI,
      i: () => MI,
      m: () => eI
    });
    var WI = sI(252);
    const QI = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      TI = "PetRoot";
    let eI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      gI = QI;
    new Map, new Map;

    function MI(II) {
      var RI;
      return null !== (RI = (0, WI.c)(eI, II)) && void 0 !== RI ? RI : null
    }

    function OI(II) {
      var RI;
      return null !== (RI = (0, WI.c)(gI, II)) && void 0 !== RI ? RI : null
    }
  },
  42373: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      h: () => OI,
      j: () => MI,
      l: () => AI
    });
    var WI = sI(252),
      QI = sI(3506),
      TI = sI(42380);
    const eI = ["hat", "head"];
    class gI {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.qX = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(II) {
        var RI;
        const {
          feet: sI,
          heading: WI,
          tuning: QI
        } = II, TI = Math.min(Math.max(II.dt, 0), .1), {
          pose: eI,
          qX: gI,
          target: OI
        } = this;
        if (this.started && TI > 0) {
          const II = Math.hypot(sI[0] - this.lastFeet[0], sI[1] - this.lastFeet[1], sI[2] - this.lastFeet[2]);
          this.speed += (II / TI - this.speed) * Math.min(TI / .15, 1)
        }
        this.lastFeet[0] = sI[0], this.lastFeet[1] = sI[1], this.lastFeet[2] = sI[2], this.stillS = this.speed > .3 ? 0 : this.stillS + TI;
        const lI = this.stillS >= .6 ? "perched" : "flying";
        "flying" === lI && "perched" === eI.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += TI, eI.mode = lI;
        const cI = Math.sin(WI),
          zI = Math.cos(WI);
        "perched" === lI ? (AI(OI, sI, QI.perchOffset, cI, zI), OI[1] += II.headTopY - sI[1]) : (AI(OI, sI, QI.followOffset, cI, zI), OI[1] += MI(QI, II.timeS));
        const {
          pos: JI
        } = eI, qI = Math.hypot(OI[0] - JI[0], OI[1] - JI[1], OI[2] - JI[2]);
        if (!this.started || qI > 8 || "perched" === lI && (this.perchLocked || qI < .05)) this.perchLocked = this.started && "perched" === lI, JI[0] = OI[0], JI[1] = OI[1], JI[2] = OI[2], gI[0] = gI[1] = gI[2] = 0;
        else {
          const II = QI.followStiffness;
          for (let RI = 0; RI < 3; RI++) gI[RI] += (II * II * (OI[RI] - JI[RI]) - 2 * II * gI[RI]) * TI, JI[RI] += gI[RI] * TI
        }
        const XI = WI + QI.yawOffset;
        var wI;
        return this.started ? eI.yaw += ((wI = XI - eI.yaw) - 2 * Math.PI * Math.round(wI / (2 * Math.PI))) * Math.min(8 * TI, 1) : eI.yaw = XI, this.started = !0, eI.seated = "perched" === lI && this.perchLocked, eI.clip = null === (RI = QI.clips) || void 0 === RI ? void 0 : RI[this.ZI(lI)], eI
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      ZI(II) {
        return "perched" === II ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function MI(II, RI) {
      return II.bobAmplitude * Math.sin(2 * Math.PI * II.bobHz * RI)
    }

    function OI(II, RI) {
      let sI = TI.h;
      for (const gI of eI) {
        const eI = II[gI];
        if (void 0 === eI) continue;
        const MI = (0, WI.c)(TI.e[gI], eI);
        void 0 !== MI && MI > sI && !lI((0, WI.c)(QI.f[gI], eI), RI) && (sI = MI)
      }
      return (sI - TI.h) / 64
    }

    function lI(II, RI) {
      var sI;
      const WI = null !== (sI = null === II || void 0 === II ? void 0 : II.attachments) && void 0 !== sI ? sI : [];
      return WI.length > 0 && WI.every((II => {
        var sI, WI;
        return null !== (sI = null === (WI = II.hideOnArmourPartsEquip) || void 0 === WI ? void 0 : WI.some(RI)) && void 0 !== sI && sI
      }))
    }

    function AI(II, RI, sI, WI, QI) {
      const [TI, eI, gI] = sI;
      II[0] = RI[0] + TI * QI + gI * WI, II[1] = RI[1] + eI, II[2] = RI[2] - TI * WI + gI * QI
    }
  },
  6493: (II, RI, sI) => {
    sI.d(RI, {
      b: () => CI,
      f: () => LI
    });
    var WI = sI(6500),
      QI = sI(406);
    const TI = 120,
      eI = 260,
      gI = 1.15,
      MI = 1.2,
      OI = 2,
      lI = 1.08,
      AI = .8,
      cI = .95,
      zI = 8,
      JI = "[\"')\\]\u300d\u300f\uff09]*",
      qI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JI}$`),
      XI = new RegExp(`[?\uff1f]${JI}$`),
      wI = new RegExp(`[!\uff01]${JI}$`),
      EI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      kI = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      bI = new RegExp(`[${kI}]`),
      xI = new RegExp(`[${kI}]|[^${kI}]+`, "g"),
      SI = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function HI(II) {
      let RI = 2166136261;
      for (let sI = 0; sI < II.length; sI++) RI ^= II.charCodeAt(sI), RI = Math.imul(RI, 16777619);
      return (RI >>> 0) / 4294967295 * 2 - 1
    }

    function pI(II) {
      var RI;
      if (bI.test(II)) return 1;
      const sI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        WI = sI.replace(/[^0-9]/g, "");
      if (WI.length > 0 && !/\p{L}/u.test(sI)) return Math.min(WI.length, 4);
      const QI = null !== (RI = sI.match(SI)) && void 0 !== RI ? RI : [];
      if (0 === QI.length) {
        var TI, eI;
        const II = null !== (TI = null === (eI = sI.match(/\p{L}/gu)) || void 0 === eI ? void 0 : eI.length) && void 0 !== TI ? TI : 0;
        return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), zI)
      }
      const gI = sI.replace(/[^\p{L}]/gu, ""),
        MI = QI.length > 1 && "e" === QI.at(-1) && gI.endsWith("e") && !gI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
      return Math.min(QI.length - (MI ? 1 : 0), zI)
    }

    function vI(II) {
      return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function KI(II) {
      const RI = II.replace(/[^\p{L}]/gu, "");
      return RI.length >= 2 && RI === RI.toUpperCase() && RI !== RI.toLowerCase()
    }

    function rI(II, RI) {
      var sI;
      const zI = RI && (0, WI.o)(RI),
        JI = null !== (sI = null === zI || void 0 === zI ? void 0 : zI.syllableMs) && void 0 !== sI ? sI : WI.e,
        kI = function(II) {
          const RI = [];
          for (const WI of (0, QI.yc)(II))
            if ("string" === typeof WI)
              for (const II of WI.split(/(\s+)/)) {
                if ("" === II) continue;
                if (/^\s+$/.test(II)) {
                  RI.push({
                    kind: "space",
                    text: II
                  });
                  continue
                }
                if (!bI.test(II)) {
                  RI.push({
                    kind: "word",
                    text: II,
                    delayMs: 0
                  });
                  continue
                }
                let WI = !0;
                for (const QI of null !== (sI = II.match(xI)) && void 0 !== sI ? sI : []) {
                  var sI;
                  const II = RI.at(-1);
                  WI || "word" !== (null === II || void 0 === II ? void 0 : II.kind) || bI.test(QI) || /[\p{L}\p{N}]/u.test(QI) ? (WI || RI.push({
                    kind: "space",
                    text: "\u200b"
                  }), RI.push({
                    kind: "word",
                    text: QI,
                    delayMs: 0
                  }), WI = !1) : II.text += QI
                }
              } else RI.push({
                kind: "icon",
                text: WI.icon,
                delayMs: 0
              });
          return RI
        }(II),
        SI = [];
      let rI = [];
      for (const WI of kI) "space" !== WI.kind && (rI.push(WI), qI.test(WI.text) && (SI.push(rI), rI = []));
      SI.push(rI);
      const dI = [];
      let jI = 0;
      for (const WI of SI) {
        var nI, ZI;
        const II = null !== (nI = null === (ZI = WI.at(-1)) || void 0 === ZI ? void 0 : ZI.text) && void 0 !== nI ? nI : "",
          RI = XI.test(II),
          sI = wI.test(II),
          QI = WI.map((II => "word" === II.kind ? pI(II.text) : 1)),
          kI = QI.findLastIndex((II => II > 0));
        for (const [XI, wI] of WI.entries()) {
          const II = "word" === wI.kind,
            WI = QI[XI];
          wI.delayMs = jI;
          for (let QI = 0; zI && QI < WI; QI++) {
            const {
              intonation: TI
            } = zI;
            let eI = kI > 0 ? -TI.declineSemitones * (XI / kI) : 0;
            eI += HI(`${vI(wI.text)}|${QI}`) * TI.variationSemitones;
            const qI = Math.min(1, TI.variationSemitones);
            let EI = zI.glideSemitones,
              bI = 1;
            sI && (eI += TI.exclaimLiftSemitones, bI *= gI), RI && XI === kI && (eI += TI.questionRiseSemitones * (WI > 1 ? .5 + .5 * QI / (WI - 1) : 1), QI === WI - 1 && (EI = Math.abs(EI) + TI.questionRiseSemitones / 2)), II && KI(wI.text) && (eI += OI * qI, bI *= MI), WI > 1 && 0 === QI && (eI += AI * qI, bI *= lI), dI.push({
              atMs: jI + QI * JI,
              semitones: eI,
              glideSemitones: EI,
              durationMs: QI < WI - 1 ? Math.min(zI.durationMs, JI * cI) : zI.durationMs,
              level: bI
            })
          }
          jI += WI * JI + (qI.test(wI.text) ? eI : EI.test(wI.text) ? TI : 0)
        }
      }
      return {
        pieces: kI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
          kind: "icon",
          icon: II.text,
          delayMs: II.delayMs
        } : {
          kind: "word",
          text: II.text,
          delayMs: II.delayMs
        })),
        blips: dI
      }
    }
    var dI = sI(1468),
      jI = sI(1525),
      nI = sI(2456);

    function ZI(II) {
      if ("string" === typeof II) return II;
      const RI = jI.e.get().getCurrentLanguageCode();
      return (0, dI.v)(RI, II.translationKey, (0, dI.t)(II.params, nI.e.shown))
    }

    function LI(II) {
      const RI = void 0 === II.voice ? null : (0, WI.q)(II.voice),
        sI = RI && (0, WI.o)(RI);
      return {
        plan: rI(ZI(II.line), sI),
        synth: sI
      }
    }

    function CI(II) {
      const RI = [];
      let sI = [];
      for (const [QI, TI] of II.entries()) {
        var WI;
        "space" === TI.kind && (" " !== TI.text || "icon" !== (null === (WI = II[QI + 1]) || void 0 === WI ? void 0 : WI.kind)) ? (sI.length > 0 && RI.push(sI), RI.push([TI]), sI = []) : sI.push(TI)
      }
      return sI.length > 0 && RI.push(sI), RI
    }
  },
  6506: (II, RI, sI) => {
    sI.d(RI, {
      d: () => lI,
      h: () => AI
    });
    var WI = sI(6515),
      QI = sI(30);
    const TI = .25,
      eI = .85,
      gI = .02,
      MI = .01;

    function OI(II, RI, sI, WI, QI, TI, gI) {
      const {
        waveform: MI,
        pitchHz: OI,
        attackMs: lI,
        releaseMs: AI,
        lowpassHz: cI
      } = sI, zI = QI + WI.durationMs / 1e3, JI = OI * 2 ** (WI.semitones / 12), qI = II.createOscillator();
      qI.type = MI, qI.frequency.setValueAtTime(JI, QI), qI.frequency.exponentialRampToValueAtTime(JI * 2 ** (WI.glideSemitones / 12), zI);
      const XI = QI + Math.min(lI, WI.durationMs) / 1e3,
        wI = II.createGain();
      wI.gain.setValueAtTime(0, QI), wI.gain.linearRampToValueAtTime(TI, XI), wI.gain.linearRampToValueAtTime(TI * eI, Math.max(XI, zI - AI / 1e3)), wI.gain.linearRampToValueAtTime(0, zI);
      const EI = [qI];
      if (null !== cI) {
        const RI = II.createBiquadFilter();
        RI.type = "lowpass", RI.frequency.value = cI, EI.push(RI)
      }
      EI.push(wI, RI);
      for (let eI = 1; eI < EI.length; eI++) EI[eI - 1].connect(EI[eI]);
      return qI.onended = () => {
        for (const II of EI.slice(0, -1)) II.disconnect();
        gI()
      }, qI.start(QI), qI.stop(zI), qI
    }

    function lI(II, RI, sI, WI, QI, eI) {
      if (0 === WI.length) return eI(), () => {};
      const lI = TI * sI.volume * QI,
        AI = II.createGain();
      AI.connect(RI);
      const cI = II.currentTime + gI,
        zI = new Set;
      for (const TI of WI) {
        const RI = OI(II, AI, sI, TI, cI + TI.atMs / 1e3, lI * TI.level, (() => {
          zI.delete(RI), 0 === zI.size && (AI.disconnect(), eI())
        }));
        zI.add(RI)
      }
      return () => {
        const RI = II.currentTime;
        AI.gain.setTargetAtTime(0, RI, MI);
        for (const II of zI) try {
          II.stop(RI + 5 * MI)
        } catch {}
      }
    }

    function AI(II, RI) {
      var sI;
      const TI = WI.Howler.ctx,
        eI = WI.Howler.masterGain;
      if (!TI || !eI || !QI.b.get("soundOnFromAd")) return () => {};
      const gI = WI.Howler;
      return null === (sI = gI._autoResume) || void 0 === sI || sI.call(gI), lI(TI, eI, II, RI, QI.b.get("soundVolume"), (() => {
        var II;
        null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
      }))
    }
  },
  42366: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      closeClientGame: () => tR,
      createDefaultClientPlugins: () => BR
    });
    var WI = sI(421);

    function QI() {
      let II;
      return {
        onCreate(RI) {
          II = RI
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(RI, sI, QI, TI, eI, gI) {
          var MI, OI;
          if ("Iron Chest" !== II.getMetaInfo(eI).rootName) return;
          if (!II.hasEffect(RI, "Thief")) return;
          const lI = II.getBlockData(sI, QI, TI);
          return II.getPlayerDbId(RI) !== (null === lI || void 0 === lI || null === (MI = lI.persisted) || void 0 === MI || null === (OI = MI.shared) || void 0 === OI ? void 0 : OI.ownerDbId) ? (II.sendMessage(RI, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: WI.L.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var TI = sI(3432),
      eI = sI(1511);
    const gI = 8.4,
      MI = 1e-4,
      OI = .15,
      lI = .04,
      AI = [.12, .04, .12],
      cI = 26,
      zI = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        capacity: 1,
        minLifeTime: MI,
        maxLifeTime: MI,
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
        blendMode: TI.i.Standard
      },
      JI = {
        texture: "bubble",
        mipmaps: !1,
        capacity: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: cI,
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
        blendMode: TI.i.Standard
      },
      qI = [0, 0, 0],
      XI = [0, 0, 0];

    function wI(II) {
      const RI = new Map;
      let sI = null;

      function WI(II) {
        var RI, sI;
        null === (RI = II.bubbles) || void 0 === RI || RI.stop(), null === (sI = II.fish) || void 0 === sI || sI.stop()
      }

      function QI(sI) {
        if (!sI.readDrawnPosition(II, XI)) {
          for (const II of RI.values()) {
            var WI;
            null === (WI = II.bubbles) || void 0 === WI || WI.setEmitRate(0)
          }
          return
        }
        const QI = performance.now();
        for (const [II, eI] of RI) {
          var TI;
          if (null === (TI = eI.bubbles) || void 0 === TI || TI.setEmitRate(0), !sI.readDrawnPosition(II, qI)) continue;
          if (!((qI[0] - XI[0]) ** 2 + (qI[1] - XI[1]) ** 2 + (qI[2] - XI[2]) ** 2 < 900)) continue;
          const RI = Math.max(0, eI.biteAt - QI),
            WI = eI.approachDurationMs > 0 ? Math.min(1, 1 - RI / eI.approachDurationMs) : 1,
            MI = (eI.approachDurationMs - RI) / 1e3,
            wI = eI.phase + .25 * Math.sin(1.7 * MI + eI.phase),
            EI = Math.min(eI.approachDurationMs / 3e3 * 2.8, gI) * (1 - WI) * (1 + .15 * Math.sin(2.1 * MI + eI.phase)),
            kI = Math.min(1, 4 * (1 - WI)),
            bI = (.45 * Math.sin(4.1 * MI + eI.phase) + .18 * Math.sin(9.7 * MI + 2 * eI.phase)) * kI,
            xI = qI[0] + Math.cos(wI) * EI - Math.sin(wI) * bI,
            SI = Math.ceil(eI.surfaceY),
            HI = qI[2] + Math.sin(wI) * EI + Math.cos(wI) * bI,
            {
              fishAt: pI,
              bubblesAt: vI
            } = eI;
          pI[0] = vI[0] = xI, pI[1] = SI + OI, vI[1] = SI + lI, pI[2] = vI[2] = HI, eI.fish ??= sI.createParticles(zI, {
            pos: pI
          }), eI.fish.moveTo(pI), eI.fish.emit(1), eI.bubbles ??= sI.createParticles(JI, {
            pos: vI,
            half: AI
          }), eI.bubbles.moveTo(vI), eI.bubbles.setEmitRate(cI + 32 * (.5 + .5 * Math.sin(9 * MI + eI.phase)) ** 4 + 13 * WI)
        }
      }
      return {
        onCreate(II) {
          sI = II
        },
        onAfterRender() {
          sI && QI(sI)
        },
        onClose() {
          for (const II of RI.values()) WI(II);
          RI.clear(), sI = null
        },
        onReceivedMessageFromServer(II, sI) {
          if (II !== eI.u) return;
          const {
            hookId: QI,
            waiting: TI
          } = sI;
          if (TI) RI.has(QI) || RI.set(QI, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + TI.remainingMs,
            approachDurationMs: TI.durationMs,
            surfaceY: TI.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const II = RI.get(QI);
            II && WI(II), RI.delete(QI)
          }
        }
      }
    }
    var EI = sI(6506),
      kI = sI(6493);

    function bI(II) {
      let RI, sI = null,
        WI = null;
      const QI = () => {
        var II;
        null === (II = WI) || void 0 === II || II(), WI = null
      };
      return {
        onCreate(WI) {
          RI = WI, sI = RI.getClientOption(II, "dialogue")
        },
        onAfterRender() {
          if (!RI) return;
          const TI = RI.getClientOption(II, "dialogue");
          if (TI === sI) return;
          if (sI = TI, QI(), !TI || !1 === TI.animateIn) return;
          const {
            plan: eI,
            synth: gI
          } = (0, kI.f)(TI);
          gI && (WI = (0, EI.h)(gI, eI.blips))
        },
        onClose: QI
      }
    }
    var xI = sI(42371);
    const SI = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      HI = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      pI = [0, 1, 2, 0, 2, 3];

    function vI(II, RI, sI) {
      var WI;
      let [QI, TI, eI] = RI;
      if (II.hasPackModel("Furnace")) return null;
      const gI = ((null !== (WI = II.getMetaInfo(sI).rot) && void 0 !== WI ? WI : 1) - 1) * Math.PI / 2,
        MI = Math.PI + gI,
        OI = Math.cos(MI),
        lI = Math.sin(MI),
        AI = [];
      for (const [JI, qI] of SI) AI.push(JI * OI, qI, -JI * lI);
      const cI = {
          positions: AI,
          indices: pI,
          uvs: HI
        },
        zI = [QI + .5 + .51 * Math.sin(gI), TI + .375, eI + .5 + .51 * Math.cos(gI)];
      return II.createGameMesh(cI, {
        kind: "furnaceFire"
      }, zI)
    }

    function KI(II) {
      return Math.floor(II / 200) % 3
    }

    function rI(II, RI, sI) {
      II.setGameMesh(RI, {
        uvOffset: [0, sI / 3]
      })
    }
    const dI = [.12, .025, .12],
      jI = [{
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
          blendMode: TI.i.Standard,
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
          blendMode: TI.i.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class nI {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(II, RI) {
        const sI = II.getBlockId(RI[0], RI[1], RI[2]);
        if ("Furnace" !== II.getMetaInfo(sI).rootName) return;
        const WI = performance.now();
        let QI = this.smokes.find((II => II.pos[0] === RI[0] && II.pos[1] === RI[1] && II.pos[2] === RI[2] && II.Hl === sI));
        if (QI || (QI = {
            pos: [RI[0], RI[1], RI[2]],
            Hl: sI,
            endMs: WI,
            lastBurstMs: -1 / 0,
            pending: new Array(jI.length).fill(0),
            fire: vI(II, RI, sI)
          }, this.smokes.push(QI), null !== QI.fire && (rI(II, QI.fire, KI(WI)), this.shownFireFrame = -1)), QI.endMs = WI + 6e3, this.smokes.length > 4) {
          const RI = this.smokes.reduce(((II, RI) => RI.endMs < II.endMs ? RI : II));
          ZI(II, RI), this.smokes.splice(this.smokes.indexOf(RI), 1)
        }
        WI - QI.lastBurstMs >= 300 && (QI.lastBurstMs = WI, jI.forEach(((II, RI) => {
          QI.pending[RI] += II.style.count
        })))
      }
      onAfterRender(II, RI) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const sI = performance.now();
        this.smokes = this.smokes.filter((RI => {
          const [WI, QI, TI] = RI.pos, eI = sI < RI.endMs && II.getBlockId(WI, QI, TI) === RI.Hl;
          return eI || ZI(II, RI), eI
        }));
        const WI = KI(sI);
        if (WI !== this.shownFireFrame) {
          this.shownFireFrame = WI;
          for (const RI of this.smokes) null !== RI.fire && rI(II, RI.fire, WI)
        }
        if (!II.particlesEnabled()) {
          for (const II of this.smokes) II.pending.fill(0);
          return
        }
        const QI = Math.min(RI, 250) / 1e3;
        for (const TI of this.smokes) {
          const [RI, WI, eI] = TI.pos;
          if (0 !== II.getBlockId(RI, WI + 1, eI)) {
            TI.pending.fill(0);
            continue
          }
          const gI = (TI.endMs - sI) / 6e3,
            MI = this.centre;
          MI[0] = RI + .5, MI[1] = WI + 1.275, MI[2] = eI + .5, jI.forEach(((RI, sI) => {
            TI.pending[sI] += RI.perSecond * gI * QI;
            const WI = Math.floor(TI.pending[sI]);
            WI > 0 && this.emit(II, sI, MI, WI) && (TI.pending[sI] -= WI)
          }))
        }
      }
      dispose(II) {
        for (const sI of this.smokes) ZI(II, sI);
        this.smokes = [];
        for (const sI of null !== (RI = this.puffers) && void 0 !== RI ? RI : []) {
          var RI;
          sI.dispose()
        }
        this.puffers = null
      }
      emit(II, RI, sI, WI) {
        return this.puffers ??= jI.map((II => {
          let {
            style: RI,
            perSecond: sI
          } = II;
          const WI = (RI.count / .3 + sI) * RI.life[1];
          return new xI.d(RI, Math.ceil(4 * WI), dI)
        })), this.puffers[RI].emit(II, sI, this.renderFrame, WI)
      }
    }

    function ZI(II, RI) {
      null !== RI.fire && (II.disposeGameMesh(RI.fire), RI.fire = null)
    }

    function LI() {
      let II;
      const RI = new nI;
      return {
        onCreate(RI) {
          II = RI
        },
        onReceivedMessageFromServer(sI, WI) {
          sI === eI.y && RI.start(II, WI)
        },
        onAfterRender(sI) {
          RI.onAfterRender(II, sI)
        },
        onClose() {
          RI.dispose(II)
        }
      }
    }
    var CI = sI(237),
      FI = sI(42349),
      iI = sI(42373),
      mI = sI(42382);
    class VI {
      constructor(II, RI, sI) {
        this.api = II, this.wearer = RI, this.name = sI, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new iI.e, this.shown = !1, this.raised = 0, this.rise = 0
      }
      update(II) {
        var RI;
        const sI = (0, FI.i)(this.name);
        if (!sI) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === sI.model && this.madeFrom.scale === sI.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(sI.model, sI.scale), this.madeFrom = sI, !this.model)) return void this.raiseNametag(0);
        if (!(II.drawn && !II.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const WI = this.motion.step({
          dt: II.dt,
          feet: II.feet,
          heading: II.heading,
          headTopY: II.headTopY + this.rise,
          tuning: sI,
          timeS: II.timeS
        });
        this.model.setPose(WI.pos, WI.yaw + Math.PI), this.model.setClip(null !== (RI = WI.clip) && void 0 !== RI ? RI : null);
        const QI = WI.seated ? sI : null;
        QI !== this.perchedWith && (this.perchedWith = QI, this.setPerch()), this.setShown(!0), this.raiseNametag(sI.nametagRaise + this.rise)
      }
      wearOver(II) {
        II !== this.rise && (this.rise = II, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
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
        const RI = this.perchedWith;
        var sI;
        if (!RI) return void(null === (sI = this.model) || void 0 === sI || sI.setPerch(null));
        const [WI, QI, TI] = RI.perchOffset;
        null === (II = this.model) || void 0 === II || II.setPerch({
          rI: this.wearer,
          offset: [WI, QI + this.rise, TI],
          yaw: RI.yawOffset
        })
      }
      setShown(II) {
        this.model && II !== this.shown && (this.shown = II, this.model.setVisible(II))
      }
    }
    class DI {
      constructor(II, RI) {
        this.api = II, this.name = RI, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(II) {
        const RI = (0, FI.g)(this.name);
        if (RI !== this.madeFrom && this.stop(), !RI) return;
        const sI = II.ownFirstPerson ? RI.ownInFirstPerson : II.drawn;
        if (sI) {
          const {
            centre: sI
          } = this;
          if ((0, iI.l)(sI, II.feet, RI.offset, Math.sin(II.heading), Math.cos(II.heading)), this.particles) this.particles.moveTo(sI, this.half);
          else {
            const II = (0, mI.d)(RI);
            this.half = II.half, this.particles = this.api.createParticles(II.opts, {
              pos: sI,
              half: II.half
            }), this.madeFrom = RI, this.emitting = !0
          }
        }
        this.particles && sI !== this.emitting && (this.emitting = sI, this.particles.setEmitRate(sI ? RI.particles.emitRate : 0))
      }
      stop() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const BI = .25,
      tI = 48,
      fI = 4,
      YI = 24,
      UI = 12,
      GI = .6,
      uI = 1 / CI.i.playerEyeToHeightRatio;

    function NI(II, RI, sI) {
      const WI = II.filter((II => II[RI] <= tI));
      return WI.sort(((II, sI) => II[RI] - sI[RI])), new Set(WI.slice(0, sI).map((II => II.id)))
    }

    function aI() {
      let II;
      const RI = new Map;
      let sI = 0,
        WI = 0;
      const QI = [0, 0, 0],
        TI = {
          feet: QI,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function eI(II) {
        var RI, sI;
        null === (RI = II.pet) || void 0 === RI || RI.dispose(), null === (sI = II.aura) || void 0 === sI || sI.stop()
      }

      function gI(RI, sI) {
        var WI, eI;
        const {
          id: gI
        } = RI, MI = II.readDrawnPosition(gI, QI) ? II.getDrawnHeading(gI) : null, OI = null === MI ? null : II.getDrawnEyeHeight(gI);
        if (null === MI || null === OI) TI.drawn = !1, TI.ownFirstPerson = !1;
        else {
          const RI = sI.cameraPosition;
          TI.heading = MI, TI.headTopY = QI[1] + OI * uI, TI.drawn = II.isAlive(gI) && II.isEntityDrawn(gI), TI.ownFirstPerson = II.isLocalPlayer(gI) && II.isAlive(gI) && Math.hypot(RI[0] - QI[0], RI[1] - QI[1] - OI, RI[2] - QI[2]) < GI
        }
        null === (WI = RI.pet) || void 0 === WI || WI.update(TI), null === (eI = RI.aura) || void 0 === eI || eI.update(TI)
      }
      return {
        onCreate(RI) {
          II = RI
        },
        onAfterRender(MI, OI) {
          const lI = MI / 1e3;
          WI += lI, sI -= lI, sI <= 0 && (sI = BI, function(sI) {
            const WI = [];
            for (const eI of II.getPlayerIds()) {
              const TI = II.getPlayerCosmetics(eI);
              if (!TI) continue;
              const gI = void 0 !== TI.pet && (0, FI.i)(TI.pet) ? TI.pet : null,
                MI = void 0 !== TI.aura && (0, FI.g)(TI.aura) ? TI.aura : null;
              if (null === gI && null === MI || !II.readDrawnPosition(eI, QI)) continue;
              const OI = Math.hypot(QI[0] - sI[0], QI[1] - sI[1], QI[2] - sI[2]),
                lI = RI.get(eI);
              WI.push({
                id: eI,
                pet: gI,
                aura: MI,
                rise: null === gI ? 0 : (0, iI.h)(TI, (RI => II.isArmourPartWorn(eI, RI))),
                petDist: null === gI ? 1 / 0 : OI - (null !== lI && void 0 !== lI && lI.pet ? fI : 0),
                auraDist: null === MI ? 1 / 0 : OI - (null !== lI && void 0 !== lI && lI.aura ? fI : 0)
              })
            }
            const TI = NI(WI, "petDist", YI),
              gI = II.particlesEnabled() ? NI(WI, "auraDist", UI) : new Set,
              MI = new Set;
            for (const {
                id: QI,
                pet: eI,
                aura: XI,
                rise: wI
              }
              of WI) {
              var OI, lI, AI, cI;
              const sI = null !== (OI = RI.get(QI)) && void 0 !== OI ? OI : {
                  id: QI,
                  pet: null,
                  aura: null
                },
                WI = TI.has(QI) ? eI : null,
                EI = gI.has(QI) ? XI : null;
              var zI, JI, qI;
              (null === (lI = sI.pet) || void 0 === lI ? void 0 : lI.name) !== WI ? (null === (zI = sI.pet) || void 0 === zI || zI.dispose(), sI.pet = null === WI ? null : new VI(II, QI, WI)) : null === (JI = sI.pet) || void 0 === JI || JI.refreshNametag(), null === (AI = sI.pet) || void 0 === AI || AI.wearOver(wI), (null === (cI = sI.aura) || void 0 === cI ? void 0 : cI.name) !== EI && (null === (qI = sI.aura) || void 0 === qI || qI.stop(), sI.aura = null === EI ? null : new DI(II, EI)), (sI.pet || sI.aura) && (RI.set(QI, sI), MI.add(QI))
            }
            for (const [II, QI] of RI) MI.has(II) || (eI(QI), RI.delete(II))
          }(OI.cameraPosition)), TI.dt = lI, TI.timeS = WI;
          for (const II of RI.values()) gI(II, OI)
        },
        onClose() {
          for (const II of RI.values()) eI(II);
          RI.clear()
        }
      }
    }
    var oI = sI(10726);
    const PI = "skyblockLoot",
      yI = "autoPickupClick";
    var hI = sI(2104);

    function IR(II, RI) {
      return [{
        timeFraction: 0,
        minColor: [255 * II[0], 255 * II[1], 255 * II[2], 1],
        maxColor: [255 * RI[0], 255 * RI[1], 255 * RI[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const RR = [0, 0, 0],
      sR = {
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
        dir1: RR,
        dir2: RR,
        blendMode: TI.i.OneOne
      },
      WR = {
        ...sR,
        colorGradients: IR([1, .88, .38], [1, .65, .15])
      },
      QR = {
        ...sR,
        colorGradients: IR([.55, .95, 1], [.9, 1, 1])
      },
      TR = [.5, .5, .5],
      eR = {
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
        colorGradients: IR([1, .12, .12], [1, .35, .2]),
        blendMode: TI.i.OneOne
      };
    class gR {
      constructor() {
        this.drops = new Map
      }
      rA(II, RI) {
        if ("overflowFlash" === RI.kind) {
          const [sI, WI, QI] = RI.position, TI = II.createParticles(eR, {
            pos: [sI, WI, QI],
            half: TR
          });
          return TI.emit(18), void TI.stop()
        }
        this.drops.has(RI.itemId) || this.drops.set(RI.itemId, {
          owner: RI.owner,
          cosmetic: RI.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      nA(II) {
        if (0 === this.drops.size) return;
        const RI = performance.now(),
          sI = II.getCameraPosition();
        let WI = 0;
        for (const TI of this.drops.values()) null !== TI.particles && WI++;
        for (const [TI, eI] of this.drops) {
          const gI = II.getPositionView(TI);
          if (null === gI) {
            var QI;
            if (eI.seen || RI - eI.markedAt > 5e3) null !== eI.particles && WI--, null === (QI = eI.particles) || void 0 === QI || QI.stop(), this.drops.delete(TI);
            continue
          }
          eI.cosmetic || !II.isLocalPlayer(eI.owner) || eI.pickupDelayCleared || (II.clearPickupDelay(TI), eI.pickupDelayCleared = !0);
          const MI = eI.lastPosition,
            OI = eI.seen && (gI[0] - MI[0]) ** 2 + (gI[1] - MI[1]) ** 2 + (gI[2] - MI[2]) ** 2 > 4e-4,
            lI = (gI[0] - sI[0]) ** 2 + (gI[1] - sI[1]) ** 2 + (gI[2] - sI[2]) ** 2 < 2025;
          eI.seen = !0, MI[0] = gI[0], MI[1] = gI[1], MI[2] = gI[2], OI && (eI.lastMovingAt = RI), null !== eI.particles && (!lI || RI - eI.lastMovingAt > 500) && (eI.particles.stop(), eI.particles = null, WI--), OI && lI && null === eI.particles && WI < 32 && (eI.particles = II.createParticles(eI.cosmetic ? QR : WR, {
            pos: gI
          }), WI++), null !== eI.particles && (eI.particles.moveTo(gI), eI.particles.setEmitRate(OI ? 12 : 0)), !OI && null === eI.particles && RI - Math.max(eI.lastMovingAt, eI.markedAt) > 2e3 && this.drops.delete(TI)
        }
      }
      dispose() {
        for (const RI of this.drops.values()) {
          var II;
          null === (II = RI.particles) || void 0 === II || II.stop()
        }
        this.drops.clear()
      }
    }
    const MR = new Set;

    function OR() {
      let II;
      const RI = new gR;
      return {
        onCreate(RI) {
          II = RI
        },
        onReceivedMessageFromServer(sI, WI) {
          if (sI === PI) RI.rA(II, WI);
          else if (sI === yI) {
            const II = WI,
              RI = `${II.id}|${II.value}`;
            MR.has(RI) || (MR.add(RI), (0, hI.e)({
              id: II.id,
              value: II.value
            }))
          }
        },
        nA() {
          RI.nA(II)
        },
        onClose() {
          RI.dispose()
        }
      }
    }
    var lR = sI(40951);
    const AR = 17,
      cR = Math.ceil(4.25),
      zR = 64,
      JR = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: TI.i.Add,
        soft: !1
      },
      qR = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: TI.i.Add,
        soft: !1
      },
      XR = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: .35,
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: TI.i.Standard,
        soft: !0
      },
      wR = [.45, 0, .45],
      ER = [.04, 0, .04],
      kR = [.08, 0, .08];

    function bR(II, RI) {
      return Math.ceil((RI * II.life[1] + 1) * II.count)
    }
    const xR = bR(JR, 4),
      SR = bR(qR, .5),
      HR = bR(XR, .5);

    function pR() {
      return {
        xs: new Int32Array(zR),
        ys: new Int32Array(zR),
        zs: new Int32Array(zR),
        blockIds: new Uint16Array(zR),
        surfaceYs: new Float32Array(zR)
      }
    }
    class vR {
      constructor(II) {
        this.localPlayerId = II, this.lava = new Uint8Array(65536), this.fluidColumn = (0, lR.t)(), this.embers = new xI.d(JR, xR, wR), this.pops = new xI.d(qR, SR, ER), this.popSmoke = new xI.d(XR, HR, kR), this.live = pR(), this.count = 0, this.next = pR(), this.seen = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(cR * AR), this.heights = new Int32Array(cR * AR), this.emberBudget = 0, this.popBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const RI of (0, lR.n)("lava")) this.lava[RI] = 1
      }
      get sourceCount() {
        return this.count
      }
      onAfterRender(II, RI) {
        if (this.frame++, II.particlesEnabled()) {
          if (this.band < 4) this.sweepBand(II);
          else {
            const RI = performance.now();
            if (RI - this.lastSweepMs >= 500) {
              const sI = II.getPositionView(this.localPlayerId);
              if (!sI) return void this.reset();
              this.lastSweepMs = RI, this.startSweep(sI), this.sweepBand(II)
            }
          }
          this.emit(II, Math.min(RI, 250) / 1e3)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.reset()
      }
      reset() {
        this.count = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0
      }
      startSweep(II) {
        this.x0 = Math.floor(II[0]) - 8, this.y0 = Math.floor(II[1]) - 5, this.z0 = Math.floor(II[2]) - 8, this.seen = 0, this.band = 0
      }
      sweepBand(II) {
        const {
          ids: RI,
          heights: sI,
          next: WI,
          x0: QI,
          y0: TI
        } = this, eI = this.z0 + this.band * cR, gI = Math.min(eI + cR, this.z0 + AR), MI = (gI - eI) * AR;
        II.readColumnTops(QI, eI, QI + AR, gI, TI, TI + 5 + 3 + 1, this.lava, RI, sI);
        const OI = II.drawsLoweredFluidTops();
        for (let lI = 0; lI < MI; lI++) {
          const TI = RI[lI];
          if (0 === TI) continue;
          const gI = QI + lI % AR,
            MI = sI[lI],
            AI = eI + Math.floor(lI / AR);
          if (!II.isBlockInLoadedChunk(gI, MI + 1, AI) || 0 !== II.getBlockId(gI, MI + 1, AI)) continue;
          this.seen++;
          const cI = this.seen <= zR ? this.seen - 1 : Math.floor(Math.random() * this.seen);
          cI < zR && (WI.xs[cI] = gI, WI.ys[cI] = MI, WI.zs[cI] = AI, WI.blockIds[cI] = TI, WI.surfaceYs[cI] = MI + 1 - (OI ? (this.fluidColumn[TI] & lR.d) / 16 : 0))
        }
        this.band++, 4 === this.band && (this.count = Math.min(this.seen, zR), this.next = this.live, this.live = WI)
      }
      emit(II, RI) {
        const sI = this.count;
        if (0 === sI) return this.emberBudget = 0, void(this.popBudget = 0);
        this.emberBudget = Math.min(this.emberBudget + Math.min(sI / 3, 4) * RI, 2), this.popBudget = Math.min(this.popBudget + Math.min(sI / 14, .5) * RI, 2), this.emberBudget >= 1 && this.emitAt(II, this.embers, 0) && this.emberBudget--, this.popBudget >= 1 && this.emitAt(II, this.pops, .3) && (this.popSmoke.emit(II, this.centre, this.frame), this.popBudget--)
      }
      emitAt(II, RI, sI) {
        const WI = Math.floor(Math.random() * this.count),
          QI = this.live,
          TI = QI.xs[WI],
          eI = QI.ys[WI],
          gI = QI.zs[WI];
        if (II.getBlockId(TI, eI, gI) !== QI.blockIds[WI] || 0 !== II.getBlockId(TI, eI + 1, gI)) return !1;
        const MI = this.centre;
        return MI[0] = TI + .5 + sI * (2 * Math.random() - 1), MI[1] = QI.surfaceYs[WI], MI[2] = gI + .5 + sI * (2 * Math.random() - 1), RI.emit(II, MI, this.frame)
      }
    }

    function KR(II) {
      let RI;
      const sI = new vR(II);
      return {
        onCreate(II) {
          RI = II
        },
        onAfterRender(II) {
          sI.onAfterRender(RI, II)
        },
        onClose() {
          sI.dispose()
        }
      }
    }
    var rR = sI(40052);
    const dR = "worldBuilderSelection";
    var jR = sI(41226),
      nR = sI(41718);
    const ZR = .06,
      LR = .02,
      CR = {
        rgb: [1, 1, 1],
        alpha: .8,
        onTop: !0
      },
      FR = {
        rgb: [1, 1, 1],
        alpha: .06
      },
      iR = (jR.l + LR) / jR.l,
      mR = (0, jR.e)().map((II => {
        let [RI, sI, WI, QI, TI, eI] = II;
        return [RI * iR, sI * iR, WI * iR, QI * iR, TI * iR, eI * iR]
      })),
      VR = [{
        rgb: [1, .45, .35],
        alpha: jR.m
      }, {
        rgb: [.35, .65, 1],
        alpha: jR.m
      }];

    function DR() {
      let II, RI = [];
      const sI = [null, null];

      function QI(RI, WI) {
        const QI = sI[RI];
        null !== QI ? II.setGameMesh(QI, WI ? {
          anchor: WI,
          visible: !0
        } : {
          visible: !1
        }) : WI && (sI[RI] = (0, nR.q)(II, mR, VR[RI], WI))
      }
      return {
        onCreate(RI) {
          II = RI
        },
        onReceivedMessageFromServer(sI, TI) {
          sI === dR && function(sI) {
            let [TI, eI] = sI;
            for (const WI of RI) II.disposeGameMesh(WI);
            if (RI = [], TI && eI) {
              const {
                low: sI,
                high: QI
              } = (0, WI.jc)(TI, eI), gI = [QI[0] + 1, QI[1] + 1, QI[2] + 1], MI = [(sI[0] + gI[0]) / 2, (sI[1] + gI[1]) / 2, (sI[2] + gI[2]) / 2], OI = [gI[0] - sI[0] + 2 * LR, gI[1] - sI[1] + 2 * LR, gI[2] - sI[2] + 2 * LR];
              RI = [(0, nR.o)(II, [
                [MI, OI]
              ], FR), (0, nR.o)(II, (0, nR.s)(sI, gI, ZR), CR)]
            }
            QI(0, TI), QI(1, (0, rR.f)(TI, eI) ? null : eI)
          }(TI)
        }
      }
    }

    function BR(II, RI, sI, WI) {
      return {
        cosmeticCompanions: aI(),
        dialogue: bI(WI.localPlayerId),
        fishing: wI(WI.localPlayerId),
        furnaceSmoke: LI(),
        ironChest: QI(),
        lavaParticles: KR(WI.localPlayerId),
        localBlockBroken: (0, oI.e)(),
        magnetLoot: OR(),
        worldBuilderSelection: DR()
      }
    }

    function tR(II, RI) {
      for (const QI of [II, ...null !== RI && void 0 !== RI ? RI : []]) try {
        var sI;
        null === QI || void 0 === QI || null === (sI = QI.onClose) || void 0 === sI || sI.call(QI)
      } catch (WI) {
        console.error("Error in client onClose callback", WI)
      }
    }
  },
  41718: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      g: () => eI,
      i: () => gI,
      m: () => OI,
      o: () => AI,
      q: () => cI,
      s: () => lI
    });
    const WI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      QI = [0, 1, 2, 0, 2, 3],
      TI = [4, 5];

    function eI(II, RI, sI, WI, QI) {
      for (let eI = 0; eI < 6; eI++) TI.includes(eI) === QI && zI(II, RI, sI, WI, eI)
    }

    function gI(II, RI, sI, WI) {
      for (let QI = 0; QI < 6; QI++) zI(II, RI, sI, WI, QI)
    }

    function MI(II, RI, sI, WI, QI) {
      for (let TI = 0; TI < 3; TI++) {
        const [eI, MI] = [(TI + 1) % 3, (TI + 2) % 3];
        for (const OI of [-1, 1])
          for (const lI of [-1, 1]) {
            const AI = [sI[0], sI[1], sI[2]];
            AI[eI] += OI * WI[eI] / 2, AI[MI] += lI * WI[MI] / 2;
            const cI = [QI, QI, QI];
            cI[TI] = WI[TI] + QI, gI(II, RI, AI, cI)
          }
      }
    }

    function OI(II, RI, sI, TI, eI) {
      for (let gI = 0; gI < 6; gI++)
        for (const MI of [0, 1]) {
          const [OI, lI, AI] = [MI + 2, MI + 1, (MI + 3) % 4], cI = II.length / 3;
          for (const [RI, QI] of [
              [MI, lI],
              [OI, lI],
              [OI, AI],
              [MI, AI]
            ])
            for (let MI = 0; MI < 3; MI++) {
              const OI = WI[3 * (4 * gI + RI) + MI],
                lI = WI[3 * (4 * gI + QI) + MI];
              II.push((OI + (lI - OI) * eI) * TI / 2 + sI[MI])
            }
          for (const II of QI) RI.push(cI + II)
        }
    }

    function lI(II, RI, sI) {
      const WI = [RI[0] - II[0], RI[1] - II[1], RI[2] - II[2]],
        QI = [(II[0] + RI[0]) / 2, (II[1] + RI[1]) / 2, (II[2] + RI[2]) / 2],
        TI = [];
      for (let eI = 0; eI < 3; eI++) {
        const gI = (eI + 1) % 3,
          MI = (eI + 2) % 3;
        for (const OI of [II[gI], RI[gI]])
          for (const lI of [II[MI], RI[MI]]) {
            const II = [0, 0, 0],
              RI = [sI, sI, sI];
            II[eI] = QI[eI], RI[eI] = WI[eI] + sI, II[gI] = OI, II[MI] = lI, TI.push([II, RI])
          }
      }
      return TI
    }

    function AI(II, RI, sI) {
      const WI = RI[0][0],
        QI = [],
        TI = [];
      for (const [eI, MI] of RI) gI(QI, TI, [eI[0] - WI[0], eI[1] - WI[1], eI[2] - WI[2]], MI);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function cI(II, RI, sI, WI) {
      const QI = [],
        TI = [];
      for (const [eI, MI, OI, lI, AI, cI] of RI) gI(QI, TI, [lI + .5, AI + .5, cI + .5], [eI, MI, OI]);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function zI(II, RI, sI, TI, eI) {
      let [gI, MI, OI] = sI, [lI, AI, cI] = TI;
      const zI = II.length / 3;
      for (let QI = 4 * eI; QI < 4 * eI + 4; QI++) II.push(WI[3 * QI] * lI / 2 + gI, WI[3 * QI + 1] * AI / 2 + MI, WI[3 * QI + 2] * cI / 2 + OI);
      for (const WI of QI) RI.push(zI + WI)
    }
  },
  10726: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      f: () => QI
    });
    var WI = sI(35);
    const QI = "localBlockBroken";

    function TI() {
      return {
        onPlayerChangeBlock(II, RI, sI, TI, eI, gI) {
          "Air" === gI && WI.m.QA(QI)
        }
      }
    }
  },
  42371: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      d: () => TI
    });
    const WI = 1 / .6,
      QI = {
        kind: "smokePuff"
      };
    class TI {
      constructor(II, RI, sI) {
        this.style = II, this.capacity = RI, this.half = sI, this.particles = null, this.lastFrame = -1
      }
      emit(II, RI, sI) {
        let TI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return sI !== this.lastFrame && (this.lastFrame = sI, this.particles || (this.particles = II.createParticles(function(II, RI) {
          const [
            [sI, TI, eI],
            [gI, MI, OI]
          ] = II.colours;
          return {
            texture: II.soft ? QI : "square_particle",
            capacity: RI,
            minLifeTime: II.life[0] / WI,
            maxLifeTime: II.life[1] / WI,
            minEmitPower: II.power[0] * WI,
            maxEmitPower: II.power[1] * WI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * WI * WI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [sI, TI, eI, II.alpha],
              maxColor: [gI, MI, OI, II.alpha]
            }, {
              timeFraction: 1,
              minColor: [sI, TI, eI, 0],
              maxColor: [gI, MI, OI, 0]
            }],
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: RI,
          half: this.half
        })), this.particles.moveTo(RI, this.half), this.particles.emit(TI), !0)
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null
      }
    }
  },
  40052: (II, RI, sI) => {
    function WI(II, RI) {
      return null === II || null === RI ? II === RI : II[0] === RI[0] && II[1] === RI[1] && II[2] === RI[2]
    }

    function QI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    sI.d(RI, {
      e: () => QI,
      f: () => WI
    })
  },
  40951: (II, RI, sI) => {
    sI.d(RI, {
      d: () => XI,
      g: () => qI,
      j: () => kI,
      n: () => zI,
      o: () => AI,
      s: () => gI,
      t: () => wI,
      u: () => MI,
      y: () => cI
    });
    var WI = sI(11388),
      QI = sI(11309);
    const TI = WI.k.map((II => {
        const RI = (0, WI.h)(II.source, II.reach).map((II => QI.l[II].id)),
          sI = "water" === II.family;
        return Object.freeze({
          name: II.kind,
          family: II.family,
          reach: II.reach,
          stepTicks: sI ? 5 : 10,
          slopeDistance: sI ? 4 : 2,
          sourceId: QI.l[II.source].id,
          fallingId: QI.l[(0, WI.e)(II.source)].id,
          flowingIds: Object.freeze(RI),
          makesSources: sI,
          stillId: QI.l[II.still].id
        })
      })),
      eI = new Map;
    for (const bI of TI) eI.set(bI.sourceId, Object.freeze({
      kind: bI,
      state: "source",
      distance: 0
    })), eI.set(bI.fallingId, Object.freeze({
      kind: bI,
      state: "falling",
      distance: 0
    })), bI.flowingIds.forEach(((II, RI) => {
      eI.set(II, Object.freeze({
        kind: bI,
        state: "flowing",
        distance: RI + 1
      }))
    }));

    function gI(II) {
      return TI.find((RI => RI.name === II))
    }

    function MI(II) {
      return null === II ? void 0 : eI.get(II)
    }
    const OI = new Uint8Array(65536);
    for (const [bI, xI] of eI) OI[bI] = "source" === xI.state ? 1 : 2;
    const lI = new Map;
    for (const bI of TI) lI.set(bI.stillId, bI.family);

    function AI(II) {
      var RI, sI;
      return null !== (RI = null === (sI = MI(II)) || void 0 === sI ? void 0 : sI.kind.family) && void 0 !== RI ? RI : cI(II)
    }

    function cI(II) {
      var RI;
      return null === II ? null : null !== (RI = lI.get(II)) && void 0 !== RI ? RI : null
    }
    QI.l.Obsidian.id, QI.l["Messy Stone"].id;

    function zI(II) {
      return TI.filter((RI => RI.family === II)).flatMap((II => [II.stillId, II.sourceId, II.fallingId, ...II.flowingIds]))
    }
    const JI = 64,
      qI = 48,
      XI = 15;

    function wI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let II = 0;
        for (const RI of TI) II = Math.max(II, RI.stillId, RI.sourceId, RI.fallingId, ...RI.flowingIds);
        return II
      }() + 1;
      const RI = new Uint8Array(II);
      for (const WI of TI) {
        const QI = ("water" === WI.family ? 1 : 2) << 4;
        for (const sI of [WI.stillId, WI.sourceId]) sI < II && (RI[sI] = QI);
        for (const TI of [WI.fallingId, ...WI.flowingIds]) TI < II && (RI[TI] = QI | JI | ("flowing" !== (sI = eI.get(TI)).state ? 0 : 2 + Math.round(12 * sI.distance / sI.kind.reach)))
      }
      var sI;
      return RI
    }
    let EI = null;

    function kI() {
      return EI ??= wI(), EI
    }
  },
  6500: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      g: () => WI,
      k: () => TI,
      o: () => MI,
      q: () => eI
    });
    const WI = ["sine", "triangle", "square", "sawtooth"],
      QI = 55,
      TI = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function eI(II) {
      return "string" !== typeof II ? II : Object.hasOwn(TI, II) ? TI[II] : null
    }

    function gI(II, RI, sI) {
      return Math.min(sI, Math.max(RI, II))
    }

    function MI(II) {
      const RI = gI(II.durationMs, 10, 500),
        sI = gI(II.attackMs, 0, RI),
        {
          intonation: QI
        } = II;
      return {
        waveform: WI.includes(II.waveform) ? II.waveform : "sine",
        pitchHz: gI(II.pitchHz, 20, 4e3),
        glideSemitones: gI(II.glideSemitones, -24, 24),
        durationMs: RI,
        attackMs: sI,
        releaseMs: gI(II.releaseMs, 0, RI - sI),
        lowpassHz: null === II.lowpassHz ? null : gI(II.lowpassHz, 20, 2e4),
        volume: gI(II.volume, 0, 2),
        intonation: {
          variationSemitones: gI(QI.variationSemitones, 0, 6),
          declineSemitones: gI(QI.declineSemitones, 0, 12),
          questionRiseSemitones: gI(QI.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gI(QI.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gI(II.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);