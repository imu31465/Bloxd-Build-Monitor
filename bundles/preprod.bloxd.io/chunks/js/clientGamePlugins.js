export const id = 35;
export const ids = [35];
export const modules = {
  41585: (FF, jF, pF) => {
    function HF(FF) {
      return void 0 === FF ? void 0 : [FF[0], FF[1], FF[2]]
    }

    function oF(FF) {
      const jF = FF.particles;
      return {
        opts: {
          texture: jF.texture,
          Nq: jF.Nq,
          minLifeTime: jF.minLifeTime,
          maxLifeTime: jF.maxLifeTime,
          minSize: jF.minSize,
          maxSize: jF.maxSize,
          minEmitPower: jF.minEmitPower,
          maxEmitPower: jF.maxEmitPower,
          emitRate: jF.emitRate,
          gravity: HF(jF.gravity),
          dir1: HF(jF.dir1),
          dir2: HF(jF.dir2),
          colorGradients: jF.colorGradients,
          blendMode: jF.blendMode
        },
        half: [jF.width / 2, jF.height / 2, jF.depth / 2]
      }
    }
    pF.d(jF, {
      b: () => oF
    })
  },
  41580: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      f: () => HF
    });
    const HF = 130,
      oF = {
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
          hat_20_0: 131,
          hat_20_1: 131,
          hat_20_2: 131,
          hat_20_3: 131,
          hat_20_4: 131,
          hat_20_5: 131,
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
  41542: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => zF,
      f: () => KF,
      i: () => WF
    });
    var HF = pF(192);
    const oF = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      vF = "PetRoot";
    let WF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      tF = oF;
    new Map, new Map;

    function KF(FF) {
      var jF;
      return null !== (jF = (0, HF.b)(WF, FF)) && void 0 !== jF ? jF : null
    }

    function zF(FF) {
      var jF;
      return null !== (jF = (0, HF.b)(tF, FF)) && void 0 !== jF ? jF : null
    }
  },
  41575: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      d: () => zF,
      e: () => KF,
      g: () => qF
    });
    var HF = pF(192),
      oF = pF(3232),
      vF = pF(41580);
    const WF = ["hat", "head"];
    class tF {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.aZ = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(FF) {
        var jF;
        const {
          feet: pF,
          heading: HF,
          tuning: oF
        } = FF, vF = Math.min(Math.max(FF.dt, 0), .1), {
          pose: WF,
          aZ: tF,
          target: zF
        } = this;
        if (this.started && vF > 0) {
          const FF = Math.hypot(pF[0] - this.lastFeet[0], pF[1] - this.lastFeet[1], pF[2] - this.lastFeet[2]);
          this.speed += (FF / vF - this.speed) * Math.min(vF / .15, 1)
        }
        this.lastFeet[0] = pF[0], this.lastFeet[1] = pF[1], this.lastFeet[2] = pF[2], this.stillS = this.speed > .3 ? 0 : this.stillS + vF;
        const CF = this.stillS >= .6 ? "perched" : "flying";
        "flying" === CF && "perched" === WF.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += vF, WF.mode = CF;
        const gF = Math.sin(HF),
          iF = Math.cos(HF);
        "perched" === CF ? (qF(zF, pF, oF.perchOffset, gF, iF), zF[1] += FF.headTopY - pF[1]) : (qF(zF, pF, oF.followOffset, gF, iF), zF[1] += KF(oF, FF.timeS));
        const {
          pos: lF
        } = WF, sF = Math.hypot(zF[0] - lF[0], zF[1] - lF[1], zF[2] - lF[2]);
        if (!this.started || sF > 8 || "perched" === CF && (this.perchLocked || sF < .05)) this.perchLocked = this.started && "perched" === CF, lF[0] = zF[0], lF[1] = zF[1], lF[2] = zF[2], tF[0] = tF[1] = tF[2] = 0;
        else {
          const FF = oF.followStiffness;
          for (let jF = 0; jF < 3; jF++) tF[jF] += (FF * FF * (zF[jF] - lF[jF]) - 2 * FF * tF[jF]) * vF, lF[jF] += tF[jF] * vF
        }
        const ZF = HF + oF.yawOffset;
        var yF;
        return this.started ? WF.yaw += ((yF = ZF - WF.yaw) - 2 * Math.PI * Math.round(yF / (2 * Math.PI))) * Math.min(8 * vF, 1) : WF.yaw = ZF, this.started = !0, WF.seated = "perched" === CF && this.perchLocked, WF.clip = null === (jF = oF.clips) || void 0 === jF ? void 0 : jF[this.wv(CF)], WF
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      wv(FF) {
        return "perched" === FF ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function KF(FF, jF) {
      return FF.bobAmplitude * Math.sin(2 * Math.PI * FF.bobHz * jF)
    }

    function zF(FF, jF) {
      let pF = vF.f;
      for (const tF of WF) {
        const WF = FF[tF];
        if (void 0 === WF) continue;
        const KF = (0, HF.b)(vF.c[tF], WF);
        void 0 !== KF && KF > pF && !CF((0, HF.b)(oF.f[tF], WF), jF) && (pF = KF)
      }
      return (pF - vF.f) / 64
    }

    function CF(FF, jF) {
      var pF;
      const HF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.attachments) && void 0 !== pF ? pF : [];
      return HF.length > 0 && HF.every((FF => {
        var pF, HF;
        return null !== (pF = null === (HF = FF.hideOnArmourPartsEquip) || void 0 === HF ? void 0 : HF.some(jF)) && void 0 !== pF && pF
      }))
    }

    function qF(FF, jF, pF, HF, oF) {
      const [vF, WF, tF] = pF;
      FF[0] = jF[0] + vF * oF + tF * HF, FF[1] = jF[1] + WF, FF[2] = jF[2] - vF * HF + tF * oF
    }
  },
  6115: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => fF,
      h: () => xF
    });
    var HF = pF(6121),
      oF = pF(344);
    const vF = 120,
      WF = 260,
      tF = 1.15,
      KF = 1.2,
      zF = 2,
      CF = 1.08,
      qF = .8,
      gF = .95,
      iF = 8,
      lF = "[\"')\\]\u300d\u300f\uff09]*",
      sF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${lF}$`),
      ZF = new RegExp(`[?\uff1f]${lF}$`),
      yF = new RegExp(`[!\uff01]${lF}$`),
      JF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      RF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      DF = new RegExp(`[${RF}]`),
      hF = new RegExp(`[${RF}]|[^${RF}]+`, "g"),
      bF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function OF(FF) {
      let jF = 2166136261;
      for (let pF = 0; pF < FF.length; pF++) jF ^= FF.charCodeAt(pF), jF = Math.imul(jF, 16777619);
      return (jF >>> 0) / 4294967295 * 2 - 1
    }

    function YF(FF) {
      var jF;
      if (DF.test(FF)) return 1;
      const pF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        HF = pF.replace(/[^0-9]/g, "");
      if (HF.length > 0 && !/\p{L}/u.test(pF)) return Math.min(HF.length, 4);
      const oF = null !== (jF = pF.match(bF)) && void 0 !== jF ? jF : [];
      if (0 === oF.length) {
        var vF, WF;
        const FF = null !== (vF = null === (WF = pF.match(/\p{L}/gu)) || void 0 === WF ? void 0 : WF.length) && void 0 !== vF ? vF : 0;
        return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), iF)
      }
      const tF = pF.replace(/[^\p{L}]/gu, ""),
        KF = oF.length > 1 && "e" === oF.at(-1) && tF.endsWith("e") && !tF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
      return Math.min(oF.length - (KF ? 1 : 0), iF)
    }

    function XF(FF) {
      return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function QF(FF) {
      const jF = FF.replace(/[^\p{L}]/gu, "");
      return jF.length >= 2 && jF === jF.toUpperCase() && jF !== jF.toLowerCase()
    }

    function mF(FF, jF) {
      var pF;
      const iF = jF && (0, HF.l)(jF),
        lF = null !== (pF = null === iF || void 0 === iF ? void 0 : iF.syllableMs) && void 0 !== pF ? pF : HF.d,
        RF = function(FF) {
          const jF = [];
          for (const HF of (0, oF.ec)(FF))
            if ("string" === typeof HF)
              for (const FF of HF.split(/(\s+)/)) {
                if ("" === FF) continue;
                if (/^\s+$/.test(FF)) {
                  jF.push({
                    kind: "space",
                    text: FF
                  });
                  continue
                }
                if (!DF.test(FF)) {
                  jF.push({
                    kind: "word",
                    text: FF,
                    delayMs: 0
                  });
                  continue
                }
                let HF = !0;
                for (const oF of null !== (pF = FF.match(hF)) && void 0 !== pF ? pF : []) {
                  var pF;
                  const FF = jF.at(-1);
                  HF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || DF.test(oF) || /[\p{L}\p{N}]/u.test(oF) ? (HF || jF.push({
                    kind: "space",
                    text: "\u200b"
                  }), jF.push({
                    kind: "word",
                    text: oF,
                    delayMs: 0
                  }), HF = !1) : FF.text += oF
                }
              } else jF.push({
                kind: "icon",
                text: HF.icon,
                delayMs: 0
              });
          return jF
        }(FF),
        bF = [];
      let mF = [];
      for (const HF of RF) "space" !== HF.kind && (mF.push(HF), sF.test(HF.text) && (bF.push(mF), mF = []));
      bF.push(mF);
      const IF = [];
      let MF = 0;
      for (const HF of bF) {
        var TF, LF;
        const FF = null !== (TF = null === (LF = HF.at(-1)) || void 0 === LF ? void 0 : LF.text) && void 0 !== TF ? TF : "",
          jF = ZF.test(FF),
          pF = yF.test(FF),
          oF = HF.map((FF => "word" === FF.kind ? YF(FF.text) : 1)),
          RF = oF.findLastIndex((FF => FF > 0));
        for (const [ZF, yF] of HF.entries()) {
          const FF = "word" === yF.kind,
            HF = oF[ZF];
          yF.delayMs = MF;
          for (let oF = 0; iF && oF < HF; oF++) {
            const {
              intonation: vF
            } = iF;
            let WF = RF > 0 ? -vF.declineSemitones * (ZF / RF) : 0;
            WF += OF(`${XF(yF.text)}|${oF}`) * vF.variationSemitones;
            const sF = Math.min(1, vF.variationSemitones);
            let JF = iF.glideSemitones,
              DF = 1;
            pF && (WF += vF.exclaimLiftSemitones, DF *= tF), jF && ZF === RF && (WF += vF.questionRiseSemitones * (HF > 1 ? .5 + .5 * oF / (HF - 1) : 1), oF === HF - 1 && (JF = Math.abs(JF) + vF.questionRiseSemitones / 2)), FF && QF(yF.text) && (WF += zF * sF, DF *= KF), HF > 1 && 0 === oF && (WF += qF * sF, DF *= CF), IF.push({
              atMs: MF + oF * lF,
              semitones: WF,
              glideSemitones: JF,
              durationMs: oF < HF - 1 ? Math.min(iF.durationMs, lF * gF) : iF.durationMs,
              level: DF
            })
          }
          MF += HF * lF + (sF.test(yF.text) ? WF : JF.test(yF.text) ? vF : 0)
        }
      }
      return {
        pieces: RF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
          kind: "icon",
          icon: FF.text,
          delayMs: FF.delayMs
        } : {
          kind: "word",
          text: FF.text,
          delayMs: FF.delayMs
        })),
        blips: IF
      }
    }
    var IF = pF(1314),
      MF = pF(1389),
      TF = pF(2226);

    function LF(FF) {
      if ("string" === typeof FF) return FF;
      const jF = MF.h.get().getCurrentLanguageCode();
      return (0, IF.t)(jF, FF.translationKey, (0, IF.r)(FF.params, TF.e.shown))
    }

    function xF(FF) {
      const jF = void 0 === FF.voice ? null : (0, HF.o)(FF.voice),
        pF = jF && (0, HF.l)(jF);
      return {
        plan: mF(LF(FF.line), pF),
        synth: pF
      }
    }

    function fF(FF) {
      const jF = [];
      let pF = [];
      for (const [oF, vF] of FF.entries()) {
        var HF;
        "space" === vF.kind && (" " !== vF.text || "icon" !== (null === (HF = FF[oF + 1]) || void 0 === HF ? void 0 : HF.kind)) ? (pF.length > 0 && jF.push(pF), jF.push([vF]), pF = []) : pF.push(vF)
      }
      return pF.length > 0 && jF.push(pF), jF
    }
  },
  6124: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF,
      f: () => qF
    });
    var HF = pF(6131),
      oF = pF(20);
    const vF = .25,
      WF = .85,
      tF = .02,
      KF = .01;

    function zF(FF, jF, pF, HF, oF, vF, tF) {
      const {
        waveform: KF,
        pitchHz: zF,
        attackMs: CF,
        releaseMs: qF,
        lowpassHz: gF
      } = pF, iF = oF + HF.durationMs / 1e3, lF = zF * 2 ** (HF.semitones / 12), sF = FF.createOscillator();
      sF.type = KF, sF.frequency.setValueAtTime(lF, oF), sF.frequency.exponentialRampToValueAtTime(lF * 2 ** (HF.glideSemitones / 12), iF);
      const ZF = oF + Math.min(CF, HF.durationMs) / 1e3,
        yF = FF.createGain();
      yF.gain.setValueAtTime(0, oF), yF.gain.linearRampToValueAtTime(vF, ZF), yF.gain.linearRampToValueAtTime(vF * WF, Math.max(ZF, iF - qF / 1e3)), yF.gain.linearRampToValueAtTime(0, iF);
      const JF = [sF];
      if (null !== gF) {
        const jF = FF.createBiquadFilter();
        jF.type = "lowpass", jF.frequency.value = gF, JF.push(jF)
      }
      JF.push(yF, jF);
      for (let WF = 1; WF < JF.length; WF++) JF[WF - 1].connect(JF[WF]);
      return sF.onended = () => {
        for (const FF of JF.slice(0, -1)) FF.disconnect();
        tF()
      }, sF.start(oF), sF.stop(iF), sF
    }

    function CF(FF, jF, pF, HF, oF, WF) {
      if (0 === HF.length) return WF(), () => {};
      const CF = vF * pF.volume * oF,
        qF = FF.createGain();
      qF.connect(jF);
      const gF = FF.currentTime + tF,
        iF = new Set;
      for (const vF of HF) {
        const jF = zF(FF, qF, pF, vF, gF + vF.atMs / 1e3, CF * vF.level, (() => {
          iF.delete(jF), 0 === iF.size && (qF.disconnect(), WF())
        }));
        iF.add(jF)
      }
      return () => {
        const jF = FF.currentTime;
        qF.gain.setTargetAtTime(0, jF, KF);
        for (const FF of iF) try {
          FF.stop(jF + 5 * KF)
        } catch {}
      }
    }

    function qF(FF, jF) {
      var pF;
      const vF = HF.Howler.ctx,
        WF = HF.Howler.masterGain;
      if (!vF || !WF || !oF.e.get("soundOnFromAd")) return () => {};
      const tF = HF.Howler;
      return null === (pF = tF._autoResume) || void 0 === pF || pF.call(tF), CF(vF, WF, FF, jF, oF.e.get("soundVolume"), (() => {
        var FF;
        null === (FF = tF._autoSuspend) || void 0 === FF || FF.call(tF)
      }))
    }
  },
  41563: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      closeClientGame: () => qj,
      createDefaultClientPlugins: () => Cj
    });
    var HF = pF(362);

    function oF() {
      let FF;
      return {
        onCreate(jF) {
          FF = jF
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(jF, pF, oF, vF, WF, tF) {
          var KF, zF;
          if ("Iron Chest" !== FF.getMetaInfo(WF).rootName) return;
          if (!FF.hasEffect(jF, "Thief")) return;
          const CF = FF.getBlockData(pF, oF, vF);
          return FF.getPlayerDbId(jF) !== (null === CF || void 0 === CF || null === (KF = CF.persisted) || void 0 === KF || null === (zF = KF.shared) || void 0 === zF ? void 0 : zF.ownerDbId) ? (FF.sendMessage(jF, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: HF.H.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var vF = pF(3120),
      WF = pF(1371);
    const tF = 8.4,
      KF = 1e-4,
      zF = .15,
      CF = .04,
      qF = [.12, .04, .12],
      gF = 26,
      iF = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        Nq: 1,
        minLifeTime: KF,
        maxLifeTime: KF,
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
        blendMode: vF.g.Standard
      },
      lF = {
        texture: "bubble",
        mipmaps: !1,
        Nq: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: gF,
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
        blendMode: vF.g.Standard
      },
      sF = [0, 0, 0],
      ZF = [0, 0, 0];

    function yF(FF) {
      const jF = new Map;
      let pF = null;

      function HF(FF) {
        var jF, pF;
        null === (jF = FF.bubbles) || void 0 === jF || jF.stop(), null === (pF = FF.fish) || void 0 === pF || pF.stop()
      }

      function oF(pF) {
        if (!pF.readDrawnPosition(FF, ZF)) {
          for (const FF of jF.values()) {
            var HF;
            null === (HF = FF.bubbles) || void 0 === HF || HF.setEmitRate(0)
          }
          return
        }
        const oF = performance.now();
        for (const [FF, WF] of jF) {
          var vF;
          if (null === (vF = WF.bubbles) || void 0 === vF || vF.setEmitRate(0), !pF.readDrawnPosition(FF, sF)) continue;
          if (!((sF[0] - ZF[0]) ** 2 + (sF[1] - ZF[1]) ** 2 + (sF[2] - ZF[2]) ** 2 < 900)) continue;
          const jF = Math.max(0, WF.biteAt - oF),
            HF = WF.approachDurationMs > 0 ? Math.min(1, 1 - jF / WF.approachDurationMs) : 1,
            KF = (WF.approachDurationMs - jF) / 1e3,
            yF = WF.phase + .25 * Math.sin(1.7 * KF + WF.phase),
            JF = Math.min(WF.approachDurationMs / 3e3 * 2.8, tF) * (1 - HF) * (1 + .15 * Math.sin(2.1 * KF + WF.phase)),
            RF = Math.min(1, 4 * (1 - HF)),
            DF = (.45 * Math.sin(4.1 * KF + WF.phase) + .18 * Math.sin(9.7 * KF + 2 * WF.phase)) * RF,
            hF = sF[0] + Math.cos(yF) * JF - Math.sin(yF) * DF,
            bF = Math.ceil(WF.surfaceY),
            OF = sF[2] + Math.sin(yF) * JF + Math.cos(yF) * DF,
            {
              fishAt: YF,
              bubblesAt: XF
            } = WF;
          YF[0] = XF[0] = hF, YF[1] = bF + zF, XF[1] = bF + CF, YF[2] = XF[2] = OF, WF.fish ??= pF.createParticles(iF, {
            pos: YF
          }), WF.fish.moveTo(YF), WF.fish.emit(1), WF.bubbles ??= pF.createParticles(lF, {
            pos: XF,
            half: qF
          }), WF.bubbles.moveTo(XF), WF.bubbles.setEmitRate(gF + 32 * (.5 + .5 * Math.sin(9 * KF + WF.phase)) ** 4 + 13 * HF)
        }
      }
      return {
        onCreate(FF) {
          pF = FF
        },
        onAfterRender() {
          pF && oF(pF)
        },
        onClose() {
          for (const FF of jF.values()) HF(FF);
          jF.clear(), pF = null
        },
        onReceivedMessageFromServer(FF, pF) {
          if (FF !== WF.v) return;
          const {
            hookId: oF,
            waiting: vF
          } = pF;
          if (vF) jF.has(oF) || jF.set(oF, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + vF.remainingMs,
            approachDurationMs: vF.durationMs,
            surfaceY: vF.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const FF = jF.get(oF);
            FF && HF(FF), jF.delete(oF)
          }
        }
      }
    }
    var JF = pF(6124),
      RF = pF(6115);

    function DF(FF) {
      let jF, pF = null,
        HF = null;
      const oF = () => {
        var FF;
        null === (FF = HF) || void 0 === FF || FF(), HF = null
      };
      return {
        onCreate(HF) {
          jF = HF, pF = jF.getClientOption(FF, "dialogue")
        },
        onAfterRender() {
          if (!jF) return;
          const vF = jF.getClientOption(FF, "dialogue");
          if (vF === pF) return;
          if (pF = vF, oF(), !vF || !1 === vF.animateIn) return;
          const {
            plan: WF,
            synth: tF
          } = (0, RF.h)(vF);
          tF && (HF = (0, JF.f)(tF, WF.blips))
        },
        onClose: oF
      }
    }
    var hF = pF(41568);
    const bF = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      OF = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      YF = [0, 1, 2, 0, 2, 3];

    function XF(FF, jF, pF) {
      var HF;
      let [oF, vF, WF] = jF;
      if (FF.hasPackModel("Furnace")) return null;
      const tF = ((null !== (HF = FF.getMetaInfo(pF).rot) && void 0 !== HF ? HF : 1) - 1) * Math.PI / 2,
        KF = Math.PI + tF,
        zF = Math.cos(KF),
        CF = Math.sin(KF),
        qF = [];
      for (const [lF, sF] of bF) qF.push(lF * zF, sF, -lF * CF);
      const gF = {
          positions: qF,
          indices: YF,
          uvs: OF
        },
        iF = [oF + .5 + .51 * Math.sin(tF), vF + .375, WF + .5 + .51 * Math.cos(tF)];
      return FF.createGameMesh(gF, {
        kind: "furnaceFire"
      }, iF)
    }

    function QF(FF) {
      return Math.floor(FF / 200) % 3
    }

    function mF(FF, jF, pF) {
      FF.setGameMesh(jF, {
        uvOffset: [0, pF / 3]
      })
    }
    const IF = [.12, .025, .12],
      MF = [{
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
          blendMode: vF.g.Standard,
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
          blendMode: vF.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class TF {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(FF, jF) {
        const pF = FF.getBlockId(jF[0], jF[1], jF[2]);
        if ("Furnace" !== FF.getMetaInfo(pF).rootName) return;
        const HF = performance.now();
        let oF = this.smokes.find((FF => FF.pos[0] === jF[0] && FF.pos[1] === jF[1] && FF.pos[2] === jF[2] && FF.Qt === pF));
        if (oF || (oF = {
            pos: [jF[0], jF[1], jF[2]],
            Qt: pF,
            endMs: HF,
            lastBurstMs: -1 / 0,
            pending: new Array(MF.length).fill(0),
            fire: XF(FF, jF, pF)
          }, this.smokes.push(oF), null !== oF.fire && (mF(FF, oF.fire, QF(HF)), this.shownFireFrame = -1)), oF.endMs = HF + 6e3, this.smokes.length > 4) {
          const jF = this.smokes.reduce(((FF, jF) => jF.endMs < FF.endMs ? jF : FF));
          LF(FF, jF), this.smokes.splice(this.smokes.indexOf(jF), 1)
        }
        HF - oF.lastBurstMs >= 300 && (oF.lastBurstMs = HF, MF.forEach(((FF, jF) => {
          oF.pending[jF] += FF.style.count
        })))
      }
      onAfterRender(FF, jF) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const pF = performance.now();
        this.smokes = this.smokes.filter((jF => {
          const [HF, oF, vF] = jF.pos, WF = pF < jF.endMs && FF.getBlockId(HF, oF, vF) === jF.Qt;
          return WF || LF(FF, jF), WF
        }));
        const HF = QF(pF);
        if (HF !== this.shownFireFrame) {
          this.shownFireFrame = HF;
          for (const jF of this.smokes) null !== jF.fire && mF(FF, jF.fire, HF)
        }
        if (!FF.particlesEnabled()) {
          for (const FF of this.smokes) FF.pending.fill(0);
          return
        }
        const oF = Math.min(jF, 250) / 1e3;
        for (const vF of this.smokes) {
          const [jF, HF, WF] = vF.pos;
          if (0 !== FF.getBlockId(jF, HF + 1, WF)) {
            vF.pending.fill(0);
            continue
          }
          const tF = (vF.endMs - pF) / 6e3,
            KF = this.centre;
          KF[0] = jF + .5, KF[1] = HF + 1.275, KF[2] = WF + .5, MF.forEach(((jF, pF) => {
            vF.pending[pF] += jF.perSecond * tF * oF;
            const HF = Math.floor(vF.pending[pF]);
            HF > 0 && this.emit(FF, pF, KF, HF) && (vF.pending[pF] -= HF)
          }))
        }
      }
      dispose(FF) {
        for (const pF of this.smokes) LF(FF, pF);
        this.smokes = [];
        for (const pF of null !== (jF = this.puffers) && void 0 !== jF ? jF : []) {
          var jF;
          pF.dispose()
        }
        this.puffers = null
      }
      emit(FF, jF, pF, HF) {
        return this.puffers ??= MF.map((FF => {
          let {
            style: jF,
            perSecond: pF
          } = FF;
          const HF = (jF.count / .3 + pF) * jF.life[1];
          return new hF.d(jF, Math.ceil(4 * HF), IF)
        })), this.puffers[jF].emit(FF, pF, this.renderFrame, HF)
      }
    }

    function LF(FF, jF) {
      null !== jF.fire && (FF.disposeGameMesh(jF.fire), jF.fire = null)
    }

    function xF() {
      let FF;
      const jF = new TF;
      return {
        onCreate(jF) {
          FF = jF
        },
        onReceivedMessageFromServer(pF, HF) {
          pF === WF.y && jF.start(FF, HF)
        },
        onAfterRender(pF) {
          jF.onAfterRender(FF, pF)
        },
        onClose() {
          jF.dispose(FF)
        }
      }
    }
    var fF = pF(182),
      aF = pF(41542),
      VF = pF(41575),
      EF = pF(41585);
    class dF {
      constructor(FF, jF, pF) {
        this.api = FF, this.wearer = jF, this.name = pF, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new VF.b, this.shown = !1, this.raised = 0, this.rise = 0
      }
      update(FF) {
        var jF;
        const pF = (0, aF.f)(this.name);
        if (!pF) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === pF.model && this.madeFrom.scale === pF.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(pF.model, pF.scale), this.madeFrom = pF, !this.model)) return void this.raiseNametag(0);
        if (!(FF.drawn && !FF.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const HF = this.motion.step({
          dt: FF.dt,
          feet: FF.feet,
          heading: FF.heading,
          headTopY: FF.headTopY + this.rise,
          tuning: pF,
          timeS: FF.timeS
        });
        this.model.setPose(HF.pos, HF.yaw + Math.PI), this.model.setClip(null !== (jF = HF.clip) && void 0 !== jF ? jF : null);
        const oF = HF.seated ? pF : null;
        oF !== this.perchedWith && (this.perchedWith = oF, this.setPerch()), this.setShown(!0), this.raiseNametag(pF.nametagRaise + this.rise)
      }
      wearOver(FF) {
        FF !== this.rise && (this.rise = FF, this.setPerch())
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(FF) {
        FF !== this.raised && (this.raised = FF, this.api.setNametagOffset(this.wearer, FF))
      }
      freeModel() {
        var FF;
        null === (FF = this.model) || void 0 === FF || FF.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setPerch() {
        var FF;
        const jF = this.perchedWith;
        var pF;
        if (!jF) return void(null === (pF = this.model) || void 0 === pF || pF.setPerch(null));
        const [HF, oF, vF] = jF.perchOffset;
        null === (FF = this.model) || void 0 === FF || FF.setPerch({
          Uv: this.wearer,
          offset: [HF, oF + this.rise, vF],
          yaw: jF.yawOffset
        })
      }
      setShown(FF) {
        this.model && FF !== this.shown && (this.shown = FF, this.model.setVisible(FF))
      }
    }
    class nF {
      constructor(FF, jF) {
        this.api = FF, this.name = jF, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(FF) {
        const jF = (0, aF.d)(this.name);
        if (jF !== this.madeFrom && this.stop(), !jF) return;
        const pF = FF.ownFirstPerson ? jF.ownInFirstPerson : FF.drawn;
        if (pF) {
          const {
            centre: pF
          } = this;
          if ((0, VF.g)(pF, FF.feet, jF.offset, Math.sin(FF.heading), Math.cos(FF.heading)), this.particles) this.particles.moveTo(pF, this.half);
          else {
            const FF = (0, EF.b)(jF);
            this.half = FF.half, this.particles = this.api.createParticles(FF.opts, {
              pos: pF,
              half: FF.half
            }), this.madeFrom = jF, this.emitting = !0
          }
        }
        this.particles && pF !== this.emitting && (this.emitting = pF, this.particles.setEmitRate(pF ? jF.particles.emitRate : 0))
      }
      stop() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const BF = .25,
      AF = 48,
      UF = 4,
      eF = 24,
      GF = 12,
      SF = .6,
      wF = 1 / fF.i.playerEyeToHeightRatio;

    function cF(FF, jF, pF) {
      const HF = FF.filter((FF => FF[jF] <= AF));
      return HF.sort(((FF, pF) => FF[jF] - pF[jF])), new Set(HF.slice(0, pF).map((FF => FF.id)))
    }

    function uF() {
      let FF;
      const jF = new Map;
      let pF = 0,
        HF = 0;
      const oF = [0, 0, 0],
        vF = {
          feet: oF,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function WF(FF) {
        var jF, pF;
        null === (jF = FF.pet) || void 0 === jF || jF.dispose(), null === (pF = FF.aura) || void 0 === pF || pF.stop()
      }

      function tF(jF, pF) {
        var HF, WF;
        const {
          id: tF
        } = jF, KF = FF.readDrawnPosition(tF, oF) ? FF.getDrawnHeading(tF) : null, zF = null === KF ? null : FF.getDrawnEyeHeight(tF);
        if (null === KF || null === zF) vF.drawn = !1, vF.ownFirstPerson = !1;
        else {
          const jF = pF.cameraPosition;
          vF.heading = KF, vF.headTopY = oF[1] + zF * wF, vF.drawn = FF.isAlive(tF) && FF.isEntityDrawn(tF), vF.ownFirstPerson = FF.isLocalPlayer(tF) && FF.isAlive(tF) && Math.hypot(jF[0] - oF[0], jF[1] - oF[1] - zF, jF[2] - oF[2]) < SF
        }
        null === (HF = jF.pet) || void 0 === HF || HF.update(vF), null === (WF = jF.aura) || void 0 === WF || WF.update(vF)
      }
      return {
        onCreate(jF) {
          FF = jF
        },
        onAfterRender(KF, zF) {
          const CF = KF / 1e3;
          HF += CF, pF -= CF, pF <= 0 && (pF = BF, function(pF) {
            const HF = [];
            for (const WF of FF.getPlayerIds()) {
              const vF = FF.getPlayerCosmetics(WF);
              if (!vF) continue;
              const tF = void 0 !== vF.pet && (0, aF.f)(vF.pet) ? vF.pet : null,
                KF = void 0 !== vF.aura && (0, aF.d)(vF.aura) ? vF.aura : null;
              if (null === tF && null === KF || !FF.readDrawnPosition(WF, oF)) continue;
              const zF = Math.hypot(oF[0] - pF[0], oF[1] - pF[1], oF[2] - pF[2]),
                CF = jF.get(WF);
              HF.push({
                id: WF,
                pet: tF,
                aura: KF,
                rise: null === tF ? 0 : (0, VF.d)(vF, (jF => FF.isArmourPartWorn(WF, jF))),
                petDist: null === tF ? 1 / 0 : zF - (null !== CF && void 0 !== CF && CF.pet ? UF : 0),
                auraDist: null === KF ? 1 / 0 : zF - (null !== CF && void 0 !== CF && CF.aura ? UF : 0)
              })
            }
            const vF = cF(HF, "petDist", eF),
              tF = FF.particlesEnabled() ? cF(HF, "auraDist", GF) : new Set,
              KF = new Set;
            for (const {
                id: oF,
                pet: WF,
                aura: ZF,
                rise: yF
              }
              of HF) {
              var zF, CF, qF, gF;
              const pF = null !== (zF = jF.get(oF)) && void 0 !== zF ? zF : {
                  id: oF,
                  pet: null,
                  aura: null
                },
                HF = vF.has(oF) ? WF : null,
                JF = tF.has(oF) ? ZF : null;
              var iF, lF, sF;
              (null === (CF = pF.pet) || void 0 === CF ? void 0 : CF.name) !== HF ? (null === (iF = pF.pet) || void 0 === iF || iF.dispose(), pF.pet = null === HF ? null : new dF(FF, oF, HF)) : null === (lF = pF.pet) || void 0 === lF || lF.refreshNametag(), null === (qF = pF.pet) || void 0 === qF || qF.wearOver(yF), (null === (gF = pF.aura) || void 0 === gF ? void 0 : gF.name) !== JF && (null === (sF = pF.aura) || void 0 === sF || sF.stop(), pF.aura = null === JF ? null : new nF(FF, JF)), (pF.pet || pF.aura) && (jF.set(oF, pF), KF.add(oF))
            }
            for (const [FF, oF] of jF) KF.has(FF) || (WF(oF), jF.delete(FF))
          }(zF.cameraPosition)), vF.dt = CF, vF.timeS = HF;
          for (const FF of jF.values()) tF(FF, zF)
        },
        onClose() {
          for (const FF of jF.values()) WF(FF);
          jF.clear()
        }
      }
    }
    var rF = pF(10263);
    const kF = "skyblockLoot",
      PF = "autoPickupClick";
    var NF = pF(1910);

    function Fj(FF, jF) {
      return [{
        timeFraction: 0,
        minColor: [255 * FF[0], 255 * FF[1], 255 * FF[2], 1],
        maxColor: [255 * jF[0], 255 * jF[1], 255 * jF[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const jj = [0, 0, 0],
      pj = {
        texture: "glint",
        mipmaps: !1,
        Nq: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: jj,
        dir2: jj,
        blendMode: vF.g.OneOne
      },
      Hj = {
        ...pj,
        colorGradients: Fj([1, .88, .38], [1, .65, .15])
      },
      oj = {
        ...pj,
        colorGradients: Fj([.55, .95, 1], [.9, 1, 1])
      },
      vj = [.5, .5, .5],
      Wj = {
        texture: "glint",
        mipmaps: !1,
        Nq: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: Fj([1, .12, .12], [1, .35, .2]),
        blendMode: vF.g.OneOne
      };
    class tj {
      constructor() {
        this.drops = new Map
      }
      Qq(FF, jF) {
        if ("overflowFlash" === jF.kind) {
          const [pF, HF, oF] = jF.position, vF = FF.createParticles(Wj, {
            pos: [pF, HF, oF],
            half: vj
          });
          return vF.emit(18), void vF.stop()
        }
        this.drops.has(jF.itemId) || this.drops.set(jF.itemId, {
          owner: jF.owner,
          cosmetic: jF.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Mq(FF) {
        if (0 === this.drops.size) return;
        const jF = performance.now(),
          pF = FF.getCameraPosition();
        let HF = 0;
        for (const vF of this.drops.values()) null !== vF.particles && HF++;
        for (const [vF, WF] of this.drops) {
          const tF = FF.getPositionView(vF);
          if (null === tF) {
            var oF;
            if (WF.seen || jF - WF.markedAt > 5e3) null !== WF.particles && HF--, null === (oF = WF.particles) || void 0 === oF || oF.stop(), this.drops.delete(vF);
            continue
          }
          WF.cosmetic || !FF.isLocalPlayer(WF.owner) || WF.pickupDelayCleared || (FF.clearPickupDelay(vF), WF.pickupDelayCleared = !0);
          const KF = WF.lastPosition,
            zF = WF.seen && (tF[0] - KF[0]) ** 2 + (tF[1] - KF[1]) ** 2 + (tF[2] - KF[2]) ** 2 > 4e-4,
            CF = (tF[0] - pF[0]) ** 2 + (tF[1] - pF[1]) ** 2 + (tF[2] - pF[2]) ** 2 < 2025;
          WF.seen = !0, KF[0] = tF[0], KF[1] = tF[1], KF[2] = tF[2], zF && (WF.lastMovingAt = jF), null !== WF.particles && (!CF || jF - WF.lastMovingAt > 500) && (WF.particles.stop(), WF.particles = null, HF--), zF && CF && null === WF.particles && HF < 32 && (WF.particles = FF.createParticles(WF.cosmetic ? oj : Hj, {
            pos: tF
          }), HF++), null !== WF.particles && (WF.particles.moveTo(tF), WF.particles.setEmitRate(zF ? 12 : 0)), !zF && null === WF.particles && jF - Math.max(WF.lastMovingAt, WF.markedAt) > 2e3 && this.drops.delete(vF)
        }
      }
      dispose() {
        for (const jF of this.drops.values()) {
          var FF;
          null === (FF = jF.particles) || void 0 === FF || FF.stop()
        }
        this.drops.clear()
      }
    }
    const Kj = new Set;

    function zj() {
      let FF;
      const jF = new tj;
      return {
        onCreate(jF) {
          FF = jF
        },
        onReceivedMessageFromServer(pF, HF) {
          if (pF === kF) jF.Qq(FF, HF);
          else if (pF === PF) {
            const FF = HF,
              jF = `${FF.id}|${FF.value}`;
            Kj.has(jF) || (Kj.add(jF), (0, NF.h)({
              id: FF.id,
              value: FF.value
            }))
          }
        },
        Mq() {
          jF.Mq(FF)
        },
        onClose() {
          jF.dispose()
        }
      }
    }

    function Cj(FF, jF, pF, HF) {
      return {
        cosmeticCompanions: uF(),
        dialogue: DF(HF.localPlayerId),
        fishing: yF(HF.localPlayerId),
        furnaceSmoke: xF(),
        ironChest: oF(),
        localBlockBroken: (0, rF.b)(),
        magnetLoot: zj()
      }
    }

    function qj(FF, jF) {
      for (const oF of [FF, ...null !== jF && void 0 !== jF ? jF : []]) try {
        var pF;
        null === oF || void 0 === oF || null === (pF = oF.onClose) || void 0 === pF || pF.call(oF)
      } catch (HF) {
        console.error("Error in client onClose callback", HF)
      }
    }
  },
  10263: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      e: () => oF
    });
    var HF = pF(23);
    const oF = "localBlockBroken";

    function vF() {
      return {
        onPlayerChangeBlock(FF, jF, pF, vF, WF, tF) {
          "Air" === tF && HF.l.Hq(oF)
        }
      }
    }
  },
  41568: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      d: () => vF
    });
    const HF = 1 / .6,
      oF = {
        kind: "smokePuff"
      };
    class vF {
      constructor(FF, jF, pF) {
        this.style = FF, this.Nq = jF, this.half = pF, this.particles = null, this.lastFrame = -1
      }
      emit(FF, jF, pF) {
        let vF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return pF !== this.lastFrame && (this.lastFrame = pF, this.particles || (this.particles = FF.createParticles(function(FF, jF) {
          const [
            [pF, vF, WF],
            [tF, KF, zF]
          ] = FF.colours;
          return {
            texture: FF.soft ? oF : "square_particle",
            Nq: jF,
            minLifeTime: FF.life[0] / HF,
            maxLifeTime: FF.life[1] / HF,
            minEmitPower: FF.power[0] * HF,
            maxEmitPower: FF.power[1] * HF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * HF * HF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [pF, vF, WF, FF.alpha],
              maxColor: [tF, KF, zF, FF.alpha]
            }, {
              timeFraction: 1,
              minColor: [pF, vF, WF, 0],
              maxColor: [tF, KF, zF, 0]
            }],
            blendMode: FF.blendMode
          }
        }(this.style, this.Nq), {
          pos: jF,
          half: this.half
        })), this.particles.moveTo(jF, this.half), this.particles.emit(vF), !0)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
    }
  },
  6121: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => HF,
      i: () => vF,
      l: () => KF,
      o: () => WF
    });
    const HF = ["sine", "triangle", "square", "sawtooth"],
      oF = 55,
      vF = {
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

    function WF(FF) {
      return "string" !== typeof FF ? FF : Object.hasOwn(vF, FF) ? vF[FF] : null
    }

    function tF(FF, jF, pF) {
      return Math.min(pF, Math.max(jF, FF))
    }

    function KF(FF) {
      const jF = tF(FF.durationMs, 10, 500),
        pF = tF(FF.attackMs, 0, jF),
        {
          intonation: oF
        } = FF;
      return {
        waveform: HF.includes(FF.waveform) ? FF.waveform : "sine",
        pitchHz: tF(FF.pitchHz, 20, 4e3),
        glideSemitones: tF(FF.glideSemitones, -24, 24),
        durationMs: jF,
        attackMs: pF,
        releaseMs: tF(FF.releaseMs, 0, jF - pF),
        lowpassHz: null === FF.lowpassHz ? null : tF(FF.lowpassHz, 20, 2e4),
        volume: tF(FF.volume, 0, 2),
        intonation: {
          variationSemitones: tF(oF.variationSemitones, 0, 6),
          declineSemitones: tF(oF.declineSemitones, 0, 12),
          questionRiseSemitones: tF(oF.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: tF(oF.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: tF(FF.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);