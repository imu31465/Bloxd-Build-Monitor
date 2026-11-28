export const id = 33;
export const ids = [33];
export const modules = {
  40772: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return void 0 === JJ ? void 0 : [JJ[0], JJ[1], JJ[2]]
    }

    function sJ(JJ) {
      const ZJ = JJ.particles;
      return {
        opts: {
          texture: ZJ.texture,
          tS: ZJ.tS,
          minLifeTime: ZJ.minLifeTime,
          maxLifeTime: ZJ.maxLifeTime,
          minSize: ZJ.minSize,
          maxSize: ZJ.maxSize,
          minEmitPower: ZJ.minEmitPower,
          maxEmitPower: ZJ.maxEmitPower,
          emitRate: ZJ.emitRate,
          gravity: eJ(ZJ.gravity),
          dir1: eJ(ZJ.dir1),
          dir2: eJ(ZJ.dir2),
          colorGradients: ZJ.colorGradients,
          blendMode: ZJ.blendMode
        },
        half: [ZJ.width / 2, ZJ.height / 2, ZJ.depth / 2]
      }
    }
    cJ.d(ZJ, {
      c: () => sJ
    })
  },
  40730: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => FJ,
      i: () => xJ,
      l: () => WJ
    });
    var eJ = cJ(202);
    const sJ = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      nJ = "PetRoot";
    let WJ = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      PJ = sJ;
    new Map, new Map;

    function xJ(JJ) {
      var ZJ;
      return null !== (ZJ = (0, eJ.b)(WJ, JJ)) && void 0 !== ZJ ? ZJ : null
    }

    function FJ(JJ) {
      var ZJ;
      return null !== (ZJ = (0, eJ.b)(PJ, JJ)) && void 0 !== ZJ ? ZJ : null
    }
  },
  40777: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ,
      e: () => sJ,
      h: () => nJ
    });
    class eJ {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Kg = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(JJ) {
        var ZJ;
        const {
          feet: cJ,
          heading: eJ,
          tuning: WJ
        } = JJ, PJ = Math.min(Math.max(JJ.dt, 0), .1), {
          pose: xJ,
          Kg: FJ,
          target: iJ
        } = this;
        if (this.started && PJ > 0) {
          const JJ = Math.hypot(cJ[0] - this.lastFeet[0], cJ[1] - this.lastFeet[1], cJ[2] - this.lastFeet[2]);
          this.speed += (JJ / PJ - this.speed) * Math.min(PJ / .15, 1)
        }
        this.lastFeet[0] = cJ[0], this.lastFeet[1] = cJ[1], this.lastFeet[2] = cJ[2], this.stillS = this.speed > .3 ? 0 : this.stillS + PJ;
        const hJ = this.stillS >= .6 ? "perched" : "flying";
        "flying" === hJ && "perched" === xJ.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += PJ, xJ.mode = hJ;
        const SJ = Math.sin(eJ),
          RJ = Math.cos(eJ);
        "perched" === hJ ? (nJ(iJ, cJ, WJ.perchOffset, SJ, RJ), iJ[1] += JJ.headTopY - cJ[1]) : (nJ(iJ, cJ, WJ.followOffset, SJ, RJ), iJ[1] += sJ(WJ, JJ.timeS));
        const {
          pos: CJ
        } = xJ, tJ = Math.hypot(iJ[0] - CJ[0], iJ[1] - CJ[1], iJ[2] - CJ[2]);
        if (!this.started || tJ > 8 || "perched" === hJ && (this.perchLocked || tJ < .05)) this.perchLocked = this.started && "perched" === hJ, CJ[0] = iJ[0], CJ[1] = iJ[1], CJ[2] = iJ[2], FJ[0] = FJ[1] = FJ[2] = 0;
        else {
          const JJ = WJ.followStiffness;
          for (let ZJ = 0; ZJ < 3; ZJ++) FJ[ZJ] += (JJ * JJ * (iJ[ZJ] - CJ[ZJ]) - 2 * JJ * FJ[ZJ]) * PJ, CJ[ZJ] += FJ[ZJ] * PJ
        }
        const gJ = eJ + WJ.yawOffset;
        var pJ;
        return this.started ? xJ.yaw += ((pJ = gJ - xJ.yaw) - 2 * Math.PI * Math.round(pJ / (2 * Math.PI))) * Math.min(8 * PJ, 1) : xJ.yaw = gJ, this.started = !0, xJ.seated = "perched" === hJ && this.perchLocked, xJ.clip = null === (ZJ = WJ.clips) || void 0 === ZJ ? void 0 : ZJ[this.Sc(hJ)], xJ
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      Sc(JJ) {
        return "perched" === JJ ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function sJ(JJ, ZJ) {
      return JJ.bobAmplitude * Math.sin(2 * Math.PI * JJ.bobHz * ZJ)
    }

    function nJ(JJ, ZJ, cJ, eJ, sJ) {
      const [nJ, WJ, PJ] = cJ;
      JJ[0] = ZJ[0] + nJ * sJ + PJ * eJ, JJ[1] = ZJ[1] + WJ, JJ[2] = ZJ[2] - nJ * eJ + PJ * sJ
    }
  },
  5717: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => kJ,
      e: () => GJ
    });
    var eJ = cJ(5719),
      sJ = cJ(365);
    const nJ = 120,
      WJ = 260,
      PJ = 1.15,
      xJ = 1.2,
      FJ = 2,
      iJ = 1.08,
      hJ = .8,
      SJ = .95,
      RJ = 8,
      CJ = "[\"')\\]\u300d\u300f\uff09]*",
      tJ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${CJ}$`),
      gJ = new RegExp(`[?\uff1f]${CJ}$`),
      pJ = new RegExp(`[!\uff01]${CJ}$`),
      qJ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      jJ = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      IJ = new RegExp(`[${jJ}]`),
      wJ = new RegExp(`[${jJ}]|[^${jJ}]+`, "g"),
      LJ = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function AJ(JJ) {
      let ZJ = 2166136261;
      for (let cJ = 0; cJ < JJ.length; cJ++) ZJ ^= JJ.charCodeAt(cJ), ZJ = Math.imul(ZJ, 16777619);
      return (ZJ >>> 0) / 4294967295 * 2 - 1
    }

    function bJ(JJ) {
      var ZJ;
      if (IJ.test(JJ)) return 1;
      const cJ = JJ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        eJ = cJ.replace(/[^0-9]/g, "");
      if (eJ.length > 0 && !/\p{L}/u.test(cJ)) return Math.min(eJ.length, 4);
      const sJ = null !== (ZJ = cJ.match(LJ)) && void 0 !== ZJ ? ZJ : [];
      if (0 === sJ.length) {
        var nJ, WJ;
        const JJ = null !== (nJ = null === (WJ = cJ.match(/\p{L}/gu)) || void 0 === WJ ? void 0 : WJ.length) && void 0 !== nJ ? nJ : 0;
        return 0 === JJ ? 0 : Math.min(Math.max(1, Math.round(JJ / 2.5)), RJ)
      }
      const PJ = cJ.replace(/[^\p{L}]/gu, ""),
        xJ = sJ.length > 1 && "e" === sJ.at(-1) && PJ.endsWith("e") && !PJ.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(JJ.replace(/[^\p{L}]/gu, ""));
      return Math.min(sJ.length - (xJ ? 1 : 0), RJ)
    }

    function EJ(JJ) {
      return JJ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function HJ(JJ) {
      const ZJ = JJ.replace(/[^\p{L}]/gu, "");
      return ZJ.length >= 2 && ZJ === ZJ.toUpperCase() && ZJ !== ZJ.toLowerCase()
    }

    function aJ(JJ, ZJ) {
      var cJ;
      const RJ = ZJ && (0, eJ.k)(ZJ),
        CJ = null !== (cJ = null === RJ || void 0 === RJ ? void 0 : RJ.syllableMs) && void 0 !== cJ ? cJ : eJ.c,
        jJ = function(JJ) {
          const ZJ = [];
          for (const eJ of (0, sJ.ic)(JJ))
            if ("string" === typeof eJ)
              for (const JJ of eJ.split(/(\s+)/)) {
                if ("" === JJ) continue;
                if (/^\s+$/.test(JJ)) {
                  ZJ.push({
                    kind: "space",
                    text: JJ
                  });
                  continue
                }
                if (!IJ.test(JJ)) {
                  ZJ.push({
                    kind: "word",
                    text: JJ,
                    delayMs: 0
                  });
                  continue
                }
                let eJ = !0;
                for (const sJ of null !== (cJ = JJ.match(wJ)) && void 0 !== cJ ? cJ : []) {
                  var cJ;
                  const JJ = ZJ.at(-1);
                  eJ || "word" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) || IJ.test(sJ) || /[\p{L}\p{N}]/u.test(sJ) ? (eJ || ZJ.push({
                    kind: "space",
                    text: "\u200b"
                  }), ZJ.push({
                    kind: "word",
                    text: sJ,
                    delayMs: 0
                  }), eJ = !1) : JJ.text += sJ
                }
              } else ZJ.push({
                kind: "icon",
                text: eJ.icon,
                delayMs: 0
              });
          return ZJ
        }(JJ),
        LJ = [];
      let aJ = [];
      for (const eJ of jJ) "space" !== eJ.kind && (aJ.push(eJ), tJ.test(eJ.text) && (LJ.push(aJ), aJ = []));
      LJ.push(aJ);
      const vJ = [];
      let zJ = 0;
      for (const eJ of LJ) {
        var QJ, VJ;
        const JJ = null !== (QJ = null === (VJ = eJ.at(-1)) || void 0 === VJ ? void 0 : VJ.text) && void 0 !== QJ ? QJ : "",
          ZJ = gJ.test(JJ),
          cJ = pJ.test(JJ),
          sJ = eJ.map((JJ => "word" === JJ.kind ? bJ(JJ.text) : 1)),
          jJ = sJ.findLastIndex((JJ => JJ > 0));
        for (const [gJ, pJ] of eJ.entries()) {
          const JJ = "word" === pJ.kind,
            eJ = sJ[gJ];
          pJ.delayMs = zJ;
          for (let sJ = 0; RJ && sJ < eJ; sJ++) {
            const {
              intonation: nJ
            } = RJ;
            let WJ = jJ > 0 ? -nJ.declineSemitones * (gJ / jJ) : 0;
            WJ += AJ(`${EJ(pJ.text)}|${sJ}`) * nJ.variationSemitones;
            const tJ = Math.min(1, nJ.variationSemitones);
            let qJ = RJ.glideSemitones,
              IJ = 1;
            cJ && (WJ += nJ.exclaimLiftSemitones, IJ *= PJ), ZJ && gJ === jJ && (WJ += nJ.questionRiseSemitones * (eJ > 1 ? .5 + .5 * sJ / (eJ - 1) : 1), sJ === eJ - 1 && (qJ = Math.abs(qJ) + nJ.questionRiseSemitones / 2)), JJ && HJ(pJ.text) && (WJ += FJ * tJ, IJ *= xJ), eJ > 1 && 0 === sJ && (WJ += hJ * tJ, IJ *= iJ), vJ.push({
              atMs: zJ + sJ * CJ,
              semitones: WJ,
              glideSemitones: qJ,
              durationMs: sJ < eJ - 1 ? Math.min(RJ.durationMs, CJ * SJ) : RJ.durationMs,
              level: IJ
            })
          }
          zJ += eJ * CJ + (tJ.test(pJ.text) ? WJ : qJ.test(pJ.text) ? nJ : 0)
        }
      }
      return {
        pieces: jJ.map((JJ => "space" === JJ.kind ? JJ : "icon" === JJ.kind ? {
          kind: "icon",
          icon: JJ.text,
          delayMs: JJ.delayMs
        } : {
          kind: "word",
          text: JJ.text,
          delayMs: JJ.delayMs
        })),
        blips: vJ
      }
    }
    var vJ = cJ(1201),
      zJ = cJ(1278),
      QJ = cJ(2092);

    function VJ(JJ) {
      if ("string" === typeof JJ) return JJ;
      const ZJ = zJ.d.get().getCurrentLanguageCode();
      return (0, vJ.q)(ZJ, JJ.translationKey, (0, vJ.p)(JJ.params, QJ.d.shown))
    }

    function GJ(JJ) {
      const ZJ = void 0 === JJ.voice ? null : (0, eJ.o)(JJ.voice),
        cJ = ZJ && (0, eJ.k)(ZJ);
      return {
        plan: aJ(VJ(JJ.line), cJ),
        synth: cJ
      }
    }

    function kJ(JJ) {
      const ZJ = [];
      let cJ = [];
      for (const [sJ, nJ] of JJ.entries()) {
        var eJ;
        "space" === nJ.kind && (" " !== nJ.text || "icon" !== (null === (eJ = JJ[sJ + 1]) || void 0 === eJ ? void 0 : eJ.kind)) ? (cJ.length > 0 && ZJ.push(cJ), ZJ.push([nJ]), cJ = []) : cJ.push(nJ)
      }
      return cJ.length > 0 && ZJ.push(cJ), ZJ
    }
  },
  5726: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      e: () => hJ
    });
    var eJ = cJ(5730),
      sJ = cJ(16);
    const nJ = .25,
      WJ = .85,
      PJ = .02,
      xJ = .01;

    function FJ(JJ, ZJ, cJ, eJ, sJ, nJ, PJ) {
      const {
        waveform: xJ,
        pitchHz: FJ,
        attackMs: iJ,
        releaseMs: hJ,
        lowpassHz: SJ
      } = cJ, RJ = sJ + eJ.durationMs / 1e3, CJ = FJ * 2 ** (eJ.semitones / 12), tJ = JJ.createOscillator();
      tJ.type = xJ, tJ.frequency.setValueAtTime(CJ, sJ), tJ.frequency.exponentialRampToValueAtTime(CJ * 2 ** (eJ.glideSemitones / 12), RJ);
      const gJ = sJ + Math.min(iJ, eJ.durationMs) / 1e3,
        pJ = JJ.createGain();
      pJ.gain.setValueAtTime(0, sJ), pJ.gain.linearRampToValueAtTime(nJ, gJ), pJ.gain.linearRampToValueAtTime(nJ * WJ, Math.max(gJ, RJ - hJ / 1e3)), pJ.gain.linearRampToValueAtTime(0, RJ);
      const qJ = [tJ];
      if (null !== SJ) {
        const ZJ = JJ.createBiquadFilter();
        ZJ.type = "lowpass", ZJ.frequency.value = SJ, qJ.push(ZJ)
      }
      qJ.push(pJ, ZJ);
      for (let WJ = 1; WJ < qJ.length; WJ++) qJ[WJ - 1].connect(qJ[WJ]);
      return tJ.onended = () => {
        for (const JJ of qJ.slice(0, -1)) JJ.disconnect();
        PJ()
      }, tJ.start(sJ), tJ.stop(RJ), tJ
    }

    function iJ(JJ, ZJ, cJ, eJ, sJ, WJ) {
      if (0 === eJ.length) return WJ(), () => {};
      const iJ = nJ * cJ.volume * sJ,
        hJ = JJ.createGain();
      hJ.connect(ZJ);
      const SJ = JJ.currentTime + PJ,
        RJ = new Set;
      for (const nJ of eJ) {
        const ZJ = FJ(JJ, hJ, cJ, nJ, SJ + nJ.atMs / 1e3, iJ * nJ.level, (() => {
          RJ.delete(ZJ), 0 === RJ.size && (hJ.disconnect(), WJ())
        }));
        RJ.add(ZJ)
      }
      return () => {
        const ZJ = JJ.currentTime;
        hJ.gain.setTargetAtTime(0, ZJ, xJ);
        for (const JJ of RJ) try {
          JJ.stop(ZJ + 5 * xJ)
        } catch {}
      }
    }

    function hJ(JJ, ZJ) {
      var cJ;
      const nJ = eJ.Howler.ctx,
        WJ = eJ.Howler.masterGain;
      if (!nJ || !WJ || !sJ.d.get("soundOnFromAd")) return () => {};
      const PJ = eJ.Howler;
      return null === (cJ = PJ._autoResume) || void 0 === cJ || cJ.call(PJ), iJ(nJ, WJ, JJ, ZJ, sJ.d.get("soundVolume"), (() => {
        var JJ;
        null === (JJ = PJ._autoSuspend) || void 0 === JJ || JJ.call(PJ)
      }))
    }
  },
  40757: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      closeClientGame: () => hZ,
      createDefaultClientPlugins: () => iZ
    });
    var eJ = cJ(378);

    function sJ() {
      let JJ;
      return {
        onCreate(ZJ) {
          JJ = ZJ
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(ZJ, cJ, sJ, nJ, WJ, PJ) {
          var xJ, FJ;
          if ("Iron Chest" !== JJ.getMetaInfo(WJ).rootName) return;
          if (!JJ.hasEffect(ZJ, "Thief")) return;
          const iJ = JJ.getBlockData(cJ, sJ, nJ);
          return JJ.getPlayerDbId(ZJ) !== (null === iJ || void 0 === iJ || null === (xJ = iJ.persisted) || void 0 === xJ || null === (FJ = xJ.shared) || void 0 === FJ ? void 0 : FJ.ownerDbId) ? (JJ.sendMessage(ZJ, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: eJ.L.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var nJ = cJ(3034),
      WJ = cJ(1266);
    const PJ = 8.4,
      xJ = 1e-4,
      FJ = .15,
      iJ = .04,
      hJ = [.12, .04, .12],
      SJ = 26,
      RJ = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        tS: 1,
        minLifeTime: xJ,
        maxLifeTime: xJ,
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
        blendMode: nJ.g.Standard
      },
      CJ = {
        texture: "bubble",
        mipmaps: !1,
        tS: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: SJ,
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
        blendMode: nJ.g.Standard
      },
      tJ = [0, 0, 0],
      gJ = [0, 0, 0];

    function pJ(JJ) {
      const ZJ = new Map;
      let cJ = null;

      function eJ(JJ) {
        var ZJ, cJ;
        null === (ZJ = JJ.bubbles) || void 0 === ZJ || ZJ.stop(), null === (cJ = JJ.fish) || void 0 === cJ || cJ.stop()
      }

      function sJ(cJ) {
        if (!cJ.readDrawnPosition(JJ, gJ)) {
          for (const JJ of ZJ.values()) {
            var eJ;
            null === (eJ = JJ.bubbles) || void 0 === eJ || eJ.setEmitRate(0)
          }
          return
        }
        const sJ = performance.now();
        for (const [JJ, WJ] of ZJ) {
          var nJ;
          if (null === (nJ = WJ.bubbles) || void 0 === nJ || nJ.setEmitRate(0), !cJ.readDrawnPosition(JJ, tJ)) continue;
          if (!((tJ[0] - gJ[0]) ** 2 + (tJ[1] - gJ[1]) ** 2 + (tJ[2] - gJ[2]) ** 2 < 900)) continue;
          const ZJ = Math.max(0, WJ.biteAt - sJ),
            eJ = WJ.approachDurationMs > 0 ? Math.min(1, 1 - ZJ / WJ.approachDurationMs) : 1,
            xJ = (WJ.approachDurationMs - ZJ) / 1e3,
            pJ = WJ.phase + .25 * Math.sin(1.7 * xJ + WJ.phase),
            qJ = Math.min(WJ.approachDurationMs / 3e3 * 2.8, PJ) * (1 - eJ) * (1 + .15 * Math.sin(2.1 * xJ + WJ.phase)),
            jJ = Math.min(1, 4 * (1 - eJ)),
            IJ = (.45 * Math.sin(4.1 * xJ + WJ.phase) + .18 * Math.sin(9.7 * xJ + 2 * WJ.phase)) * jJ,
            wJ = tJ[0] + Math.cos(pJ) * qJ - Math.sin(pJ) * IJ,
            LJ = Math.ceil(WJ.surfaceY),
            AJ = tJ[2] + Math.sin(pJ) * qJ + Math.cos(pJ) * IJ,
            {
              fishAt: bJ,
              bubblesAt: EJ
            } = WJ;
          bJ[0] = EJ[0] = wJ, bJ[1] = LJ + FJ, EJ[1] = LJ + iJ, bJ[2] = EJ[2] = AJ, WJ.fish ??= cJ.createParticles(RJ, {
            pos: bJ
          }), WJ.fish.moveTo(bJ), WJ.fish.emit(1), WJ.bubbles ??= cJ.createParticles(CJ, {
            pos: EJ,
            half: hJ
          }), WJ.bubbles.moveTo(EJ), WJ.bubbles.setEmitRate(SJ + 32 * (.5 + .5 * Math.sin(9 * xJ + WJ.phase)) ** 4 + 13 * eJ)
        }
      }
      return {
        onCreate(JJ) {
          cJ = JJ
        },
        onAfterRender() {
          cJ && sJ(cJ)
        },
        onClose() {
          for (const JJ of ZJ.values()) eJ(JJ);
          ZJ.clear(), cJ = null
        },
        onReceivedMessageFromServer(JJ, cJ) {
          if (JJ !== WJ.v) return;
          const {
            hookId: sJ,
            waiting: nJ
          } = cJ;
          if (nJ) ZJ.has(sJ) || ZJ.set(sJ, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + nJ.remainingMs,
            approachDurationMs: nJ.durationMs,
            surfaceY: nJ.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const JJ = ZJ.get(sJ);
            JJ && eJ(JJ), ZJ.delete(sJ)
          }
        }
      }
    }
    var qJ = cJ(5726),
      jJ = cJ(5717);

    function IJ(JJ) {
      let ZJ, cJ = null,
        eJ = null;
      const sJ = () => {
        var JJ;
        null === (JJ = eJ) || void 0 === JJ || JJ(), eJ = null
      };
      return {
        onCreate(eJ) {
          ZJ = eJ, cJ = ZJ.getClientOption(JJ, "dialogue")
        },
        onAfterRender() {
          if (!ZJ) return;
          const nJ = ZJ.getClientOption(JJ, "dialogue");
          if (nJ === cJ) return;
          if (cJ = nJ, sJ(), !nJ || !1 === nJ.animateIn) return;
          const {
            plan: WJ,
            synth: PJ
          } = (0, jJ.e)(nJ);
          PJ && (eJ = (0, qJ.e)(PJ, WJ.blips))
        },
        onClose: sJ
      }
    }
    var wJ = cJ(40764);
    const LJ = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      AJ = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      bJ = [0, 1, 2, 0, 2, 3];

    function EJ(JJ, ZJ, cJ) {
      var eJ;
      let [sJ, nJ, WJ] = ZJ;
      if (JJ.hasPackModel("Furnace")) return null;
      const PJ = ((null !== (eJ = JJ.getMetaInfo(cJ).rot) && void 0 !== eJ ? eJ : 1) - 1) * Math.PI / 2,
        xJ = Math.PI + PJ,
        FJ = Math.cos(xJ),
        iJ = Math.sin(xJ),
        hJ = [];
      for (const [CJ, tJ] of LJ) hJ.push(CJ * FJ, tJ, -CJ * iJ);
      const SJ = {
          positions: hJ,
          indices: bJ,
          uvs: AJ
        },
        RJ = [sJ + .5 + .51 * Math.sin(PJ), nJ + .375, WJ + .5 + .51 * Math.cos(PJ)];
      return JJ.createGameMesh(SJ, {
        kind: "furnaceFire"
      }, RJ)
    }

    function HJ(JJ) {
      return Math.floor(JJ / 200) % 3
    }

    function aJ(JJ, ZJ, cJ) {
      JJ.setGameMesh(ZJ, {
        uvOffset: [0, cJ / 3]
      })
    }
    const vJ = [.12, .025, .12],
      zJ = [{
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
          blendMode: nJ.g.Standard,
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
          blendMode: nJ.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class QJ {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(JJ, ZJ) {
        const cJ = JJ.getBlockId(ZJ[0], ZJ[1], ZJ[2]);
        if ("Furnace" !== JJ.getMetaInfo(cJ).rootName) return;
        const eJ = performance.now();
        let sJ = this.smokes.find((JJ => JJ.pos[0] === ZJ[0] && JJ.pos[1] === ZJ[1] && JJ.pos[2] === ZJ[2] && JJ.IP === cJ));
        if (sJ || (sJ = {
            pos: [ZJ[0], ZJ[1], ZJ[2]],
            IP: cJ,
            endMs: eJ,
            lastBurstMs: -1 / 0,
            pending: new Array(zJ.length).fill(0),
            fire: EJ(JJ, ZJ, cJ)
          }, this.smokes.push(sJ), null !== sJ.fire && (aJ(JJ, sJ.fire, HJ(eJ)), this.shownFireFrame = -1)), sJ.endMs = eJ + 6e3, this.smokes.length > 4) {
          const ZJ = this.smokes.reduce(((JJ, ZJ) => ZJ.endMs < JJ.endMs ? ZJ : JJ));
          VJ(JJ, ZJ), this.smokes.splice(this.smokes.indexOf(ZJ), 1)
        }
        eJ - sJ.lastBurstMs >= 300 && (sJ.lastBurstMs = eJ, zJ.forEach(((JJ, ZJ) => {
          sJ.pending[ZJ] += JJ.style.count
        })))
      }
      onAfterRender(JJ, ZJ) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const cJ = performance.now();
        this.smokes = this.smokes.filter((ZJ => {
          const [eJ, sJ, nJ] = ZJ.pos, WJ = cJ < ZJ.endMs && JJ.getBlockId(eJ, sJ, nJ) === ZJ.IP;
          return WJ || VJ(JJ, ZJ), WJ
        }));
        const eJ = HJ(cJ);
        if (eJ !== this.shownFireFrame) {
          this.shownFireFrame = eJ;
          for (const ZJ of this.smokes) null !== ZJ.fire && aJ(JJ, ZJ.fire, eJ)
        }
        if (!JJ.particlesEnabled()) {
          for (const JJ of this.smokes) JJ.pending.fill(0);
          return
        }
        const sJ = Math.min(ZJ, 250) / 1e3;
        for (const nJ of this.smokes) {
          const [ZJ, eJ, WJ] = nJ.pos;
          if (0 !== JJ.getBlockId(ZJ, eJ + 1, WJ)) {
            nJ.pending.fill(0);
            continue
          }
          const PJ = (nJ.endMs - cJ) / 6e3,
            xJ = this.centre;
          xJ[0] = ZJ + .5, xJ[1] = eJ + 1.275, xJ[2] = WJ + .5, zJ.forEach(((ZJ, cJ) => {
            nJ.pending[cJ] += ZJ.perSecond * PJ * sJ;
            const eJ = Math.floor(nJ.pending[cJ]);
            eJ > 0 && this.emit(JJ, cJ, xJ, eJ) && (nJ.pending[cJ] -= eJ)
          }))
        }
      }
      dispose(JJ) {
        for (const cJ of this.smokes) VJ(JJ, cJ);
        this.smokes = [];
        for (const cJ of null !== (ZJ = this.puffers) && void 0 !== ZJ ? ZJ : []) {
          var ZJ;
          cJ.dispose()
        }
        this.puffers = null
      }
      emit(JJ, ZJ, cJ, eJ) {
        return this.puffers ??= zJ.map((JJ => {
          let {
            style: ZJ,
            perSecond: cJ
          } = JJ;
          const eJ = (ZJ.count / .3 + cJ) * ZJ.life[1];
          return new wJ.f(ZJ, Math.ceil(4 * eJ), vJ)
        })), this.puffers[ZJ].emit(JJ, cJ, this.renderFrame, eJ)
      }
    }

    function VJ(JJ, ZJ) {
      null !== ZJ.fire && (JJ.disposeGameMesh(ZJ.fire), ZJ.fire = null)
    }

    function GJ() {
      let JJ;
      const ZJ = new QJ;
      return {
        onCreate(ZJ) {
          JJ = ZJ
        },
        onReceivedMessageFromServer(cJ, eJ) {
          cJ === WJ.z && ZJ.start(JJ, eJ)
        },
        onAfterRender(cJ) {
          ZJ.onAfterRender(JJ, cJ)
        },
        onClose() {
          ZJ.dispose(JJ)
        }
      }
    }
    var kJ = cJ(186),
      dJ = cJ(40730),
      MJ = cJ(40772),
      YJ = cJ(40777);
    class uJ {
      constructor(JJ, ZJ, cJ) {
        this.api = JJ, this.wearer = ZJ, this.name = cJ, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new YJ.b, this.shown = !1, this.raised = 0
      }
      update(JJ) {
        var ZJ;
        const cJ = (0, dJ.i)(this.name);
        if (!cJ) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === cJ.model && this.madeFrom.scale === cJ.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(cJ.model, cJ.scale), this.madeFrom = cJ, !this.model)) return void this.raiseNametag(0);
        if (!(JJ.drawn && !JJ.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const eJ = this.motion.step({
          dt: JJ.dt,
          feet: JJ.feet,
          heading: JJ.heading,
          headTopY: JJ.headTopY,
          tuning: cJ,
          timeS: JJ.timeS
        });
        this.model.setPose(eJ.pos, eJ.yaw + Math.PI), this.model.setClip(null !== (ZJ = eJ.clip) && void 0 !== ZJ ? ZJ : null);
        const sJ = eJ.seated ? cJ : null;
        sJ !== this.perchedWith && (this.perchedWith = sJ, this.model.setPerch(sJ && {
          Pc: this.wearer,
          offset: sJ.perchOffset,
          yaw: sJ.yawOffset
        })), this.setShown(!0), this.raiseNametag(cJ.nametagRaise)
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(JJ) {
        JJ !== this.raised && (this.raised = JJ, this.api.setNametagOffset(this.wearer, JJ))
      }
      freeModel() {
        var JJ;
        null === (JJ = this.model) || void 0 === JJ || JJ.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setShown(JJ) {
        this.model && JJ !== this.shown && (this.shown = JJ, this.model.setVisible(JJ))
      }
    }
    class OJ {
      constructor(JJ, ZJ) {
        this.api = JJ, this.name = ZJ, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(JJ) {
        const ZJ = (0, dJ.f)(this.name);
        if (ZJ !== this.madeFrom && this.stop(), !ZJ) return;
        const cJ = JJ.ownFirstPerson ? ZJ.ownInFirstPerson : JJ.drawn;
        if (cJ) {
          const {
            centre: cJ
          } = this;
          if ((0, YJ.h)(cJ, JJ.feet, ZJ.offset, Math.sin(JJ.heading), Math.cos(JJ.heading)), this.particles) this.particles.moveTo(cJ, this.half);
          else {
            const JJ = (0, MJ.c)(ZJ);
            this.half = JJ.half, this.particles = this.api.createParticles(JJ.opts, {
              pos: cJ,
              half: JJ.half
            }), this.madeFrom = ZJ, this.emitting = !0
          }
        }
        this.particles && cJ !== this.emitting && (this.emitting = cJ, this.particles.setEmitRate(cJ ? ZJ.particles.emitRate : 0))
      }
      stop() {
        var JJ;
        null === (JJ = this.particles) || void 0 === JJ || JJ.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const KJ = .25,
      lJ = 48,
      NJ = 4,
      yJ = 24,
      DJ = 12,
      BJ = .6,
      rJ = 1 / kJ.h.playerEyeToHeightRatio;

    function mJ(JJ, ZJ, cJ) {
      const eJ = JJ.filter((JJ => JJ[ZJ] <= lJ));
      return eJ.sort(((JJ, cJ) => JJ[ZJ] - cJ[ZJ])), new Set(eJ.slice(0, cJ).map((JJ => JJ.id)))
    }

    function fJ() {
      let JJ;
      const ZJ = new Map;
      let cJ = 0,
        eJ = 0;
      const sJ = [0, 0, 0],
        nJ = {
          feet: sJ,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function WJ(JJ) {
        var ZJ, cJ;
        null === (ZJ = JJ.pet) || void 0 === ZJ || ZJ.dispose(), null === (cJ = JJ.aura) || void 0 === cJ || cJ.stop()
      }

      function PJ(ZJ, cJ) {
        var eJ, WJ;
        const {
          id: PJ
        } = ZJ, xJ = JJ.readDrawnPosition(PJ, sJ) ? JJ.getDrawnHeading(PJ) : null, FJ = null === xJ ? null : JJ.getDrawnEyeHeight(PJ);
        if (null === xJ || null === FJ) nJ.drawn = !1, nJ.ownFirstPerson = !1;
        else {
          const ZJ = cJ.cameraPosition;
          nJ.heading = xJ, nJ.headTopY = sJ[1] + FJ * rJ, nJ.drawn = JJ.isAlive(PJ) && JJ.isEntityDrawn(PJ), nJ.ownFirstPerson = JJ.isLocalPlayer(PJ) && JJ.isAlive(PJ) && Math.hypot(ZJ[0] - sJ[0], ZJ[1] - sJ[1] - FJ, ZJ[2] - sJ[2]) < BJ
        }
        null === (eJ = ZJ.pet) || void 0 === eJ || eJ.update(nJ), null === (WJ = ZJ.aura) || void 0 === WJ || WJ.update(nJ)
      }
      return {
        onCreate(ZJ) {
          JJ = ZJ
        },
        onAfterRender(xJ, FJ) {
          const iJ = xJ / 1e3;
          eJ += iJ, cJ -= iJ, cJ <= 0 && (cJ = KJ, function(cJ) {
            const eJ = [];
            for (const WJ of JJ.getPlayerIds()) {
              const nJ = JJ.getPlayerCosmetics(WJ),
                PJ = void 0 !== (null === nJ || void 0 === nJ ? void 0 : nJ.pet) && (0, dJ.i)(nJ.pet) ? nJ.pet : null,
                xJ = void 0 !== (null === nJ || void 0 === nJ ? void 0 : nJ.aura) && (0, dJ.f)(nJ.aura) ? nJ.aura : null;
              if (null === PJ && null === xJ || !JJ.readDrawnPosition(WJ, sJ)) continue;
              const FJ = Math.hypot(sJ[0] - cJ[0], sJ[1] - cJ[1], sJ[2] - cJ[2]),
                iJ = ZJ.get(WJ);
              eJ.push({
                id: WJ,
                pet: PJ,
                aura: xJ,
                petDist: null === PJ ? 1 / 0 : FJ - (null !== iJ && void 0 !== iJ && iJ.pet ? NJ : 0),
                auraDist: null === xJ ? 1 / 0 : FJ - (null !== iJ && void 0 !== iJ && iJ.aura ? NJ : 0)
              })
            }
            const nJ = mJ(eJ, "petDist", yJ),
              PJ = JJ.particlesEnabled() ? mJ(eJ, "auraDist", DJ) : new Set,
              xJ = new Set;
            for (const {
                id: sJ,
                pet: WJ,
                aura: tJ
              }
              of eJ) {
              var FJ, iJ, hJ;
              const cJ = null !== (FJ = ZJ.get(sJ)) && void 0 !== FJ ? FJ : {
                  id: sJ,
                  pet: null,
                  aura: null
                },
                eJ = nJ.has(sJ) ? WJ : null,
                gJ = PJ.has(sJ) ? tJ : null;
              var SJ, RJ, CJ;
              (null === (iJ = cJ.pet) || void 0 === iJ ? void 0 : iJ.name) !== eJ ? (null === (SJ = cJ.pet) || void 0 === SJ || SJ.dispose(), cJ.pet = null === eJ ? null : new uJ(JJ, sJ, eJ)) : null === (RJ = cJ.pet) || void 0 === RJ || RJ.refreshNametag(), (null === (hJ = cJ.aura) || void 0 === hJ ? void 0 : hJ.name) !== gJ && (null === (CJ = cJ.aura) || void 0 === CJ || CJ.stop(), cJ.aura = null === gJ ? null : new OJ(JJ, gJ)), (cJ.pet || cJ.aura) && (ZJ.set(sJ, cJ), xJ.add(sJ))
            }
            for (const [JJ, sJ] of ZJ) xJ.has(JJ) || (WJ(sJ), ZJ.delete(JJ))
          }(FJ.cameraPosition)), nJ.dt = iJ, nJ.timeS = eJ;
          for (const JJ of ZJ.values()) PJ(JJ, FJ)
        },
        onClose() {
          for (const JJ of ZJ.values()) WJ(JJ);
          ZJ.clear()
        }
      }
    }
    var XJ = cJ(10028);
    const UJ = "skyblockLoot",
      TJ = "autoPickupClick";
    var oJ = cJ(1789);

    function JZ(JJ, ZJ) {
      return [{
        timeFraction: 0,
        minColor: [255 * JJ[0], 255 * JJ[1], 255 * JJ[2], 1],
        maxColor: [255 * ZJ[0], 255 * ZJ[1], 255 * ZJ[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const ZZ = [0, 0, 0],
      cZ = {
        texture: "glint",
        mipmaps: !1,
        tS: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: ZZ,
        dir2: ZZ,
        blendMode: nJ.g.OneOne
      },
      eZ = {
        ...cZ,
        colorGradients: JZ([1, .88, .38], [1, .65, .15])
      },
      sZ = {
        ...cZ,
        colorGradients: JZ([.55, .95, 1], [.9, 1, 1])
      },
      nZ = [.5, .5, .5],
      WZ = {
        texture: "glint",
        mipmaps: !1,
        tS: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: JZ([1, .12, .12], [1, .35, .2]),
        blendMode: nJ.g.OneOne
      };
    class PZ {
      constructor() {
        this.drops = new Map
      }
      yh(JJ, ZJ) {
        if ("overflowFlash" === ZJ.kind) {
          const [cJ, eJ, sJ] = ZJ.position, nJ = JJ.createParticles(WZ, {
            pos: [cJ, eJ, sJ],
            half: nZ
          });
          return nJ.emit(18), void nJ.stop()
        }
        this.drops.has(ZJ.itemId) || this.drops.set(ZJ.itemId, {
          owner: ZJ.owner,
          cosmetic: ZJ.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      rh(JJ) {
        if (0 === this.drops.size) return;
        const ZJ = performance.now(),
          cJ = JJ.getCameraPosition();
        let eJ = 0;
        for (const nJ of this.drops.values()) null !== nJ.particles && eJ++;
        for (const [nJ, WJ] of this.drops) {
          const PJ = JJ.getPositionView(nJ);
          if (null === PJ) {
            var sJ;
            if (WJ.seen || ZJ - WJ.markedAt > 5e3) null !== WJ.particles && eJ--, null === (sJ = WJ.particles) || void 0 === sJ || sJ.stop(), this.drops.delete(nJ);
            continue
          }
          WJ.cosmetic || !JJ.isLocalPlayer(WJ.owner) || WJ.pickupDelayCleared || (JJ.clearPickupDelay(nJ), WJ.pickupDelayCleared = !0);
          const xJ = WJ.lastPosition,
            FJ = WJ.seen && (PJ[0] - xJ[0]) ** 2 + (PJ[1] - xJ[1]) ** 2 + (PJ[2] - xJ[2]) ** 2 > 4e-4,
            iJ = (PJ[0] - cJ[0]) ** 2 + (PJ[1] - cJ[1]) ** 2 + (PJ[2] - cJ[2]) ** 2 < 2025;
          WJ.seen = !0, xJ[0] = PJ[0], xJ[1] = PJ[1], xJ[2] = PJ[2], FJ && (WJ.lastMovingAt = ZJ), null !== WJ.particles && (!iJ || ZJ - WJ.lastMovingAt > 500) && (WJ.particles.stop(), WJ.particles = null, eJ--), FJ && iJ && null === WJ.particles && eJ < 32 && (WJ.particles = JJ.createParticles(WJ.cosmetic ? sZ : eZ, {
            pos: PJ
          }), eJ++), null !== WJ.particles && (WJ.particles.moveTo(PJ), WJ.particles.setEmitRate(FJ ? 12 : 0)), !FJ && null === WJ.particles && ZJ - Math.max(WJ.lastMovingAt, WJ.markedAt) > 2e3 && this.drops.delete(nJ)
        }
      }
      dispose() {
        for (const ZJ of this.drops.values()) {
          var JJ;
          null === (JJ = ZJ.particles) || void 0 === JJ || JJ.stop()
        }
        this.drops.clear()
      }
    }
    const xZ = new Set;

    function FZ() {
      let JJ;
      const ZJ = new PZ;
      return {
        onCreate(ZJ) {
          JJ = ZJ
        },
        onReceivedMessageFromServer(cJ, eJ) {
          if (cJ === UJ) ZJ.yh(JJ, eJ);
          else if (cJ === TJ) {
            const JJ = eJ,
              ZJ = `${JJ.id}|${JJ.value}`;
            xZ.has(ZJ) || (xZ.add(ZJ), (0, oJ.f)({
              id: JJ.id,
              value: JJ.value
            }))
          }
        },
        rh() {
          ZJ.rh(JJ)
        },
        onClose() {
          ZJ.dispose()
        }
      }
    }

    function iZ(JJ, ZJ, cJ, eJ) {
      return {
        cosmeticCompanions: fJ(),
        dialogue: IJ(eJ.localPlayerId),
        fishing: pJ(eJ.localPlayerId),
        furnaceSmoke: GJ(),
        ironChest: sJ(),
        localBlockBroken: (0, XJ.b)(),
        magnetLoot: FZ()
      }
    }

    function hZ(JJ, ZJ) {
      for (const sJ of [JJ, ...null !== ZJ && void 0 !== ZJ ? ZJ : []]) try {
        var cJ;
        null === sJ || void 0 === sJ || null === (cJ = sJ.onClose) || void 0 === cJ || cJ.call(sJ)
      } catch (eJ) {
        console.error("Error in client onClose callback", eJ)
      }
    }
  },
  10028: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      f: () => sJ
    });
    var eJ = cJ(18);
    const sJ = "localBlockBroken";

    function nJ() {
      return {
        onPlayerChangeBlock(JJ, ZJ, cJ, nJ, WJ, PJ) {
          "Air" === PJ && eJ.j.ph(sJ)
        }
      }
    }
  },
  40764: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      f: () => nJ
    });
    const eJ = 1 / .6,
      sJ = {
        kind: "smokePuff"
      };
    class nJ {
      constructor(JJ, ZJ, cJ) {
        this.style = JJ, this.tS = ZJ, this.half = cJ, this.particles = null, this.lastFrame = -1
      }
      emit(JJ, ZJ, cJ) {
        let nJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return cJ !== this.lastFrame && (this.lastFrame = cJ, this.particles || (this.particles = JJ.createParticles(function(JJ, ZJ) {
          const [
            [cJ, nJ, WJ],
            [PJ, xJ, FJ]
          ] = JJ.colours;
          return {
            texture: JJ.soft ? sJ : "square_particle",
            tS: ZJ,
            minLifeTime: JJ.life[0] / eJ,
            maxLifeTime: JJ.life[1] / eJ,
            minEmitPower: JJ.power[0] * eJ,
            maxEmitPower: JJ.power[1] * eJ,
            minSize: JJ.size[0],
            maxSize: JJ.size[1],
            emitRate: 0,
            gravity: [0, JJ.lift * eJ * eJ, 0],
            dir1: [-JJ.spread, 1, -JJ.spread],
            dir2: [JJ.spread, 1, JJ.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cJ, nJ, WJ, JJ.alpha],
              maxColor: [PJ, xJ, FJ, JJ.alpha]
            }, {
              timeFraction: 1,
              minColor: [cJ, nJ, WJ, 0],
              maxColor: [PJ, xJ, FJ, 0]
            }],
            blendMode: JJ.blendMode
          }
        }(this.style, this.tS), {
          pos: ZJ,
          half: this.half
        })), this.particles.moveTo(ZJ, this.half), this.particles.emit(nJ), !0)
      }
      dispose() {
        var JJ;
        null === (JJ = this.particles) || void 0 === JJ || JJ.stop(), this.particles = null
      }
    }
  },
  5719: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      e: () => eJ,
      g: () => nJ,
      k: () => xJ,
      o: () => WJ
    });
    const eJ = ["sine", "triangle", "square", "sawtooth"],
      sJ = 55,
      nJ = {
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

    function WJ(JJ) {
      return "string" !== typeof JJ ? JJ : Object.hasOwn(nJ, JJ) ? nJ[JJ] : null
    }

    function PJ(JJ, ZJ, cJ) {
      return Math.min(cJ, Math.max(ZJ, JJ))
    }

    function xJ(JJ) {
      const ZJ = PJ(JJ.durationMs, 10, 500),
        cJ = PJ(JJ.attackMs, 0, ZJ),
        {
          intonation: sJ
        } = JJ;
      return {
        waveform: eJ.includes(JJ.waveform) ? JJ.waveform : "sine",
        pitchHz: PJ(JJ.pitchHz, 20, 4e3),
        glideSemitones: PJ(JJ.glideSemitones, -24, 24),
        durationMs: ZJ,
        attackMs: cJ,
        releaseMs: PJ(JJ.releaseMs, 0, ZJ - cJ),
        lowpassHz: null === JJ.lowpassHz ? null : PJ(JJ.lowpassHz, 20, 2e4),
        volume: PJ(JJ.volume, 0, 2),
        intonation: {
          variationSemitones: PJ(sJ.variationSemitones, 0, 6),
          declineSemitones: PJ(sJ.declineSemitones, 0, 12),
          questionRiseSemitones: PJ(sJ.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: PJ(sJ.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: PJ(JJ.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);