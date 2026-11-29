export const id = 33;
export const ids = [33];
export const modules = {
  40789: (XX, RX, CX) => {
    function fX(XX) {
      return void 0 === XX ? void 0 : [XX[0], XX[1], XX[2]]
    }

    function aX(XX) {
      const RX = XX.particles;
      return {
        opts: {
          texture: RX.texture,
          dh: RX.dh,
          minLifeTime: RX.minLifeTime,
          maxLifeTime: RX.maxLifeTime,
          minSize: RX.minSize,
          maxSize: RX.maxSize,
          minEmitPower: RX.minEmitPower,
          maxEmitPower: RX.maxEmitPower,
          emitRate: RX.emitRate,
          gravity: fX(RX.gravity),
          dir1: fX(RX.dir1),
          dir2: fX(RX.dir2),
          colorGradients: RX.colorGradients,
          blendMode: RX.blendMode
        },
        half: [RX.width / 2, RX.height / 2, RX.depth / 2]
      }
    }
    CX.d(RX, {
      e: () => aX
    })
  },
  40760: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => LX,
      g: () => iX,
      j: () => AX
    });
    var fX = CX(219);
    const aX = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}'),
      nX = "PetRoot";
    let AX = JSON.parse('{"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      oX = aX;
    new Map, new Map;

    function iX(XX) {
      var RX;
      return null !== (RX = (0, fX.d)(AX, XX)) && void 0 !== RX ? RX : null
    }

    function LX(XX) {
      var RX;
      return null !== (RX = (0, fX.d)(oX, XX)) && void 0 !== RX ? RX : null
    }
  },
  40795: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      e: () => aX,
      i: () => nX
    });
    class fX {
      constructor() {
        this.pose = {
          pos: [0, 0, 0],
          yaw: 0,
          mode: "flying",
          seated: !1,
          clip: void 0
        }, this.Ue = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
      }
      step(XX) {
        var RX;
        const {
          feet: CX,
          heading: fX,
          tuning: AX
        } = XX, oX = Math.min(Math.max(XX.dt, 0), .1), {
          pose: iX,
          Ue: LX,
          target: cX
        } = this;
        if (this.started && oX > 0) {
          const XX = Math.hypot(CX[0] - this.lastFeet[0], CX[1] - this.lastFeet[1], CX[2] - this.lastFeet[2]);
          this.speed += (XX / oX - this.speed) * Math.min(oX / .15, 1)
        }
        this.lastFeet[0] = CX[0], this.lastFeet[1] = CX[1], this.lastFeet[2] = CX[2], this.stillS = this.speed > .3 ? 0 : this.stillS + oX;
        const dX = this.stillS >= .6 ? "perched" : "flying";
        "flying" === dX && "perched" === iX.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += oX, iX.mode = dX;
        const hX = Math.sin(fX),
          PX = Math.cos(fX);
        "perched" === dX ? (nX(cX, CX, AX.perchOffset, hX, PX), cX[1] += XX.headTopY - CX[1]) : (nX(cX, CX, AX.followOffset, hX, PX), cX[1] += aX(AX, XX.timeS));
        const {
          pos: GX
        } = iX, NX = Math.hypot(cX[0] - GX[0], cX[1] - GX[1], cX[2] - GX[2]);
        if (!this.started || NX > 8 || "perched" === dX && (this.perchLocked || NX < .05)) this.perchLocked = this.started && "perched" === dX, GX[0] = cX[0], GX[1] = cX[1], GX[2] = cX[2], LX[0] = LX[1] = LX[2] = 0;
        else {
          const XX = AX.followStiffness;
          for (let RX = 0; RX < 3; RX++) LX[RX] += (XX * XX * (cX[RX] - GX[RX]) - 2 * XX * LX[RX]) * oX, GX[RX] += LX[RX] * oX
        }
        const eX = fX + AX.yawOffset;
        var bX;
        return this.started ? iX.yaw += ((bX = eX - iX.yaw) - 2 * Math.PI * Math.round(bX / (2 * Math.PI))) * Math.min(8 * oX, 1) : iX.yaw = eX, this.started = !0, iX.seated = "perched" === dX && this.perchLocked, iX.clip = null === (RX = AX.clips) || void 0 === RX ? void 0 : RX[this.NC(dX)], iX
      }
      reset() {
        this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
      }
      NC(XX) {
        return "perched" === XX ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
      }
    }

    function aX(XX, RX) {
      return XX.bobAmplitude * Math.sin(2 * Math.PI * XX.bobHz * RX)
    }

    function nX(XX, RX, CX, fX, aX) {
      const [nX, AX, oX] = CX;
      XX[0] = RX[0] + nX * aX + oX * fX, XX[1] = RX[1] + AX, XX[2] = RX[2] - nX * fX + oX * aX
    }
  },
  5577: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => xX,
      g: () => FX
    });
    var fX = CX(5581),
      aX = CX(381);
    const nX = 120,
      AX = 260,
      oX = 1.15,
      iX = 1.2,
      LX = 2,
      cX = 1.08,
      dX = .8,
      hX = .95,
      PX = 8,
      GX = "[\"')\\]\u300d\u300f\uff09]*",
      NX = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${GX}$`),
      eX = new RegExp(`[?\uff1f]${GX}$`),
      bX = new RegExp(`[!\uff01]${GX}$`),
      QX = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      TX = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      uX = new RegExp(`[${TX}]`),
      jX = new RegExp(`[${TX}]|[^${TX}]+`, "g"),
      SX = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function zX(XX) {
      let RX = 2166136261;
      for (let CX = 0; CX < XX.length; CX++) RX ^= XX.charCodeAt(CX), RX = Math.imul(RX, 16777619);
      return (RX >>> 0) / 4294967295 * 2 - 1
    }

    function WX(XX) {
      var RX;
      if (uX.test(XX)) return 1;
      const CX = XX.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        fX = CX.replace(/[^0-9]/g, "");
      if (fX.length > 0 && !/\p{L}/u.test(CX)) return Math.min(fX.length, 4);
      const aX = null !== (RX = CX.match(SX)) && void 0 !== RX ? RX : [];
      if (0 === aX.length) {
        var nX, AX;
        const XX = null !== (nX = null === (AX = CX.match(/\p{L}/gu)) || void 0 === AX ? void 0 : AX.length) && void 0 !== nX ? nX : 0;
        return 0 === XX ? 0 : Math.min(Math.max(1, Math.round(XX / 2.5)), PX)
      }
      const oX = CX.replace(/[^\p{L}]/gu, ""),
        iX = aX.length > 1 && "e" === aX.at(-1) && oX.endsWith("e") && !oX.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(XX.replace(/[^\p{L}]/gu, ""));
      return Math.min(aX.length - (iX ? 1 : 0), PX)
    }

    function ZX(XX) {
      return XX.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function JX(XX) {
      const RX = XX.replace(/[^\p{L}]/gu, "");
      return RX.length >= 2 && RX === RX.toUpperCase() && RX !== RX.toLowerCase()
    }

    function pX(XX, RX) {
      var CX;
      const PX = RX && (0, fX.k)(RX),
        GX = null !== (CX = null === PX || void 0 === PX ? void 0 : PX.syllableMs) && void 0 !== CX ? CX : fX.d,
        TX = function(XX) {
          const RX = [];
          for (const fX of (0, aX.pc)(XX))
            if ("string" === typeof fX)
              for (const XX of fX.split(/(\s+)/)) {
                if ("" === XX) continue;
                if (/^\s+$/.test(XX)) {
                  RX.push({
                    kind: "space",
                    text: XX
                  });
                  continue
                }
                if (!uX.test(XX)) {
                  RX.push({
                    kind: "word",
                    text: XX,
                    delayMs: 0
                  });
                  continue
                }
                let fX = !0;
                for (const aX of null !== (CX = XX.match(jX)) && void 0 !== CX ? CX : []) {
                  var CX;
                  const XX = RX.at(-1);
                  fX || "word" !== (null === XX || void 0 === XX ? void 0 : XX.kind) || uX.test(aX) || /[\p{L}\p{N}]/u.test(aX) ? (fX || RX.push({
                    kind: "space",
                    text: "\u200b"
                  }), RX.push({
                    kind: "word",
                    text: aX,
                    delayMs: 0
                  }), fX = !1) : XX.text += aX
                }
              } else RX.push({
                kind: "icon",
                text: fX.icon,
                delayMs: 0
              });
          return RX
        }(XX),
        SX = [];
      let pX = [];
      for (const fX of TX) "space" !== fX.kind && (pX.push(fX), NX.test(fX.text) && (SX.push(pX), pX = []));
      SX.push(pX);
      const BX = [];
      let VX = 0;
      for (const fX of SX) {
        var MX, UX;
        const XX = null !== (MX = null === (UX = fX.at(-1)) || void 0 === UX ? void 0 : UX.text) && void 0 !== MX ? MX : "",
          RX = eX.test(XX),
          CX = bX.test(XX),
          aX = fX.map((XX => "word" === XX.kind ? WX(XX.text) : 1)),
          TX = aX.findLastIndex((XX => XX > 0));
        for (const [eX, bX] of fX.entries()) {
          const XX = "word" === bX.kind,
            fX = aX[eX];
          bX.delayMs = VX;
          for (let aX = 0; PX && aX < fX; aX++) {
            const {
              intonation: nX
            } = PX;
            let AX = TX > 0 ? -nX.declineSemitones * (eX / TX) : 0;
            AX += zX(`${ZX(bX.text)}|${aX}`) * nX.variationSemitones;
            const NX = Math.min(1, nX.variationSemitones);
            let QX = PX.glideSemitones,
              uX = 1;
            CX && (AX += nX.exclaimLiftSemitones, uX *= oX), RX && eX === TX && (AX += nX.questionRiseSemitones * (fX > 1 ? .5 + .5 * aX / (fX - 1) : 1), aX === fX - 1 && (QX = Math.abs(QX) + nX.questionRiseSemitones / 2)), XX && JX(bX.text) && (AX += LX * NX, uX *= iX), fX > 1 && 0 === aX && (AX += dX * NX, uX *= cX), BX.push({
              atMs: VX + aX * GX,
              semitones: AX,
              glideSemitones: QX,
              durationMs: aX < fX - 1 ? Math.min(PX.durationMs, GX * hX) : PX.durationMs,
              level: uX
            })
          }
          VX += fX * GX + (NX.test(bX.text) ? AX : QX.test(bX.text) ? nX : 0)
        }
      }
      return {
        pieces: TX.map((XX => "space" === XX.kind ? XX : "icon" === XX.kind ? {
          kind: "icon",
          icon: XX.text,
          delayMs: XX.delayMs
        } : {
          kind: "word",
          text: XX.text,
          delayMs: XX.delayMs
        })),
        blips: BX
      }
    }
    var BX = CX(1275),
      VX = CX(1335),
      MX = CX(2148);

    function UX(XX) {
      if ("string" === typeof XX) return XX;
      const RX = VX.d.get().getCurrentLanguageCode();
      return (0, BX.r)(RX, XX.translationKey, (0, BX.q)(XX.params, MX.d.shown))
    }

    function FX(XX) {
      const RX = void 0 === XX.voice ? null : (0, fX.m)(XX.voice),
        CX = RX && (0, fX.k)(RX);
      return {
        plan: pX(UX(XX.line), CX),
        synth: CX
      }
    }

    function xX(XX) {
      const RX = [];
      let CX = [];
      for (const [aX, nX] of XX.entries()) {
        var fX;
        "space" === nX.kind && (" " !== nX.text || "icon" !== (null === (fX = XX[aX + 1]) || void 0 === fX ? void 0 : fX.kind)) ? (CX.length > 0 && RX.push(CX), RX.push([nX]), CX = []) : CX.push(nX)
      }
      return CX.length > 0 && RX.push(CX), RX
    }
  },
  5590: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      f: () => dX
    });
    var fX = CX(5599),
      aX = CX(23);
    const nX = .25,
      AX = .85,
      oX = .02,
      iX = .01;

    function LX(XX, RX, CX, fX, aX, nX, oX) {
      const {
        waveform: iX,
        pitchHz: LX,
        attackMs: cX,
        releaseMs: dX,
        lowpassHz: hX
      } = CX, PX = aX + fX.durationMs / 1e3, GX = LX * 2 ** (fX.semitones / 12), NX = XX.createOscillator();
      NX.type = iX, NX.frequency.setValueAtTime(GX, aX), NX.frequency.exponentialRampToValueAtTime(GX * 2 ** (fX.glideSemitones / 12), PX);
      const eX = aX + Math.min(cX, fX.durationMs) / 1e3,
        bX = XX.createGain();
      bX.gain.setValueAtTime(0, aX), bX.gain.linearRampToValueAtTime(nX, eX), bX.gain.linearRampToValueAtTime(nX * AX, Math.max(eX, PX - dX / 1e3)), bX.gain.linearRampToValueAtTime(0, PX);
      const QX = [NX];
      if (null !== hX) {
        const RX = XX.createBiquadFilter();
        RX.type = "lowpass", RX.frequency.value = hX, QX.push(RX)
      }
      QX.push(bX, RX);
      for (let AX = 1; AX < QX.length; AX++) QX[AX - 1].connect(QX[AX]);
      return NX.onended = () => {
        for (const XX of QX.slice(0, -1)) XX.disconnect();
        oX()
      }, NX.start(aX), NX.stop(PX), NX
    }

    function cX(XX, RX, CX, fX, aX, AX) {
      if (0 === fX.length) return AX(), () => {};
      const cX = nX * CX.volume * aX,
        dX = XX.createGain();
      dX.connect(RX);
      const hX = XX.currentTime + oX,
        PX = new Set;
      for (const nX of fX) {
        const RX = LX(XX, dX, CX, nX, hX + nX.atMs / 1e3, cX * nX.level, (() => {
          PX.delete(RX), 0 === PX.size && (dX.disconnect(), AX())
        }));
        PX.add(RX)
      }
      return () => {
        const RX = XX.currentTime;
        dX.gain.setTargetAtTime(0, RX, iX);
        for (const XX of PX) try {
          XX.stop(RX + 5 * iX)
        } catch {}
      }
    }

    function dX(XX, RX) {
      var CX;
      const nX = fX.Howler.ctx,
        AX = fX.Howler.masterGain;
      if (!nX || !AX || !aX.d.get("soundOnFromAd")) return () => {};
      const oX = fX.Howler;
      return null === (CX = oX._autoResume) || void 0 === CX || CX.call(oX), cX(nX, AX, XX, RX, aX.d.get("soundVolume"), (() => {
        var XX;
        null === (XX = oX._autoSuspend) || void 0 === XX || XX.call(oX)
      }))
    }
  },
  40778: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      closeClientGame: () => dR,
      createDefaultClientPlugins: () => cR
    });
    var fX = CX(395);

    function aX() {
      let XX;
      return {
        onCreate(RX) {
          XX = RX
        },
        altVetoBlocks: ["Iron Chest"],
        onPlayerAttemptAltAction(RX, CX, aX, nX, AX, oX) {
          var iX, LX;
          if ("Iron Chest" !== XX.getMetaInfo(AX).rootName) return;
          if (!XX.hasEffect(RX, "Thief")) return;
          const cX = XX.getBlockData(CX, aX, nX);
          return XX.getPlayerDbId(RX) !== (null === cX || void 0 === cX || null === (iX = cX.persisted) || void 0 === iX || null === (LX = iX.shared) || void 0 === LX ? void 0 : LX.ownerDbId) ? (XX.sendMessage(RX, [{
            str: {
              translationKey: "ironChest:thievesCannotOpen"
            },
            style: {
              color: fX.T.redUiText
            }
          }]), "preventAction") : void 0
        }
      }
    }
    var nX = CX(3047),
      AX = CX(1329);
    const oX = 8.4,
      iX = 1e-4,
      LX = .15,
      cX = .04,
      dX = [.12, .04, .12],
      hX = 26,
      PX = {
        texture: "fishingFishSilhouette",
        mipmaps: !1,
        dh: 1,
        minLifeTime: iX,
        maxLifeTime: iX,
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
        blendMode: nX.g.Standard
      },
      GX = {
        texture: "bubble",
        mipmaps: !1,
        dh: 96,
        minLifeTime: .3,
        maxLifeTime: .65,
        minSize: .08,
        maxSize: .19,
        minEmitPower: .2,
        maxEmitPower: .55,
        emitRate: hX,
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
        blendMode: nX.g.Standard
      },
      NX = [0, 0, 0],
      eX = [0, 0, 0];

    function bX(XX) {
      const RX = new Map;
      let CX = null;

      function fX(XX) {
        var RX, CX;
        null === (RX = XX.bubbles) || void 0 === RX || RX.stop(), null === (CX = XX.fish) || void 0 === CX || CX.stop()
      }

      function aX(CX) {
        if (!CX.readDrawnPosition(XX, eX)) {
          for (const XX of RX.values()) {
            var fX;
            null === (fX = XX.bubbles) || void 0 === fX || fX.setEmitRate(0)
          }
          return
        }
        const aX = performance.now();
        for (const [XX, AX] of RX) {
          var nX;
          if (null === (nX = AX.bubbles) || void 0 === nX || nX.setEmitRate(0), !CX.readDrawnPosition(XX, NX)) continue;
          if (!((NX[0] - eX[0]) ** 2 + (NX[1] - eX[1]) ** 2 + (NX[2] - eX[2]) ** 2 < 900)) continue;
          const RX = Math.max(0, AX.biteAt - aX),
            fX = AX.approachDurationMs > 0 ? Math.min(1, 1 - RX / AX.approachDurationMs) : 1,
            iX = (AX.approachDurationMs - RX) / 1e3,
            bX = AX.phase + .25 * Math.sin(1.7 * iX + AX.phase),
            QX = Math.min(AX.approachDurationMs / 3e3 * 2.8, oX) * (1 - fX) * (1 + .15 * Math.sin(2.1 * iX + AX.phase)),
            TX = Math.min(1, 4 * (1 - fX)),
            uX = (.45 * Math.sin(4.1 * iX + AX.phase) + .18 * Math.sin(9.7 * iX + 2 * AX.phase)) * TX,
            jX = NX[0] + Math.cos(bX) * QX - Math.sin(bX) * uX,
            SX = Math.ceil(AX.surfaceY),
            zX = NX[2] + Math.sin(bX) * QX + Math.cos(bX) * uX,
            {
              fishAt: WX,
              bubblesAt: ZX
            } = AX;
          WX[0] = ZX[0] = jX, WX[1] = SX + LX, ZX[1] = SX + cX, WX[2] = ZX[2] = zX, AX.fish ??= CX.createParticles(PX, {
            pos: WX
          }), AX.fish.moveTo(WX), AX.fish.emit(1), AX.bubbles ??= CX.createParticles(GX, {
            pos: ZX,
            half: dX
          }), AX.bubbles.moveTo(ZX), AX.bubbles.setEmitRate(hX + 32 * (.5 + .5 * Math.sin(9 * iX + AX.phase)) ** 4 + 13 * fX)
        }
      }
      return {
        onCreate(XX) {
          CX = XX
        },
        onAfterRender() {
          CX && aX(CX)
        },
        onClose() {
          for (const XX of RX.values()) fX(XX);
          RX.clear(), CX = null
        },
        onReceivedMessageFromServer(XX, CX) {
          if (XX !== AX.z) return;
          const {
            hookId: aX,
            waiting: nX
          } = CX;
          if (nX) RX.has(aX) || RX.set(aX, {
            bubbles: null,
            fish: null,
            fishAt: [0, 0, 0],
            bubblesAt: [0, 0, 0],
            biteAt: performance.now() + nX.remainingMs,
            approachDurationMs: nX.durationMs,
            surfaceY: nX.surfaceY,
            phase: Math.random() * Math.PI * 2
          });
          else {
            const XX = RX.get(aX);
            XX && fX(XX), RX.delete(aX)
          }
        }
      }
    }
    var QX = CX(5590),
      TX = CX(5577);

    function uX(XX) {
      let RX, CX = null,
        fX = null;
      const aX = () => {
        var XX;
        null === (XX = fX) || void 0 === XX || XX(), fX = null
      };
      return {
        onCreate(fX) {
          RX = fX, CX = RX.getClientOption(XX, "dialogue")
        },
        onAfterRender() {
          if (!RX) return;
          const nX = RX.getClientOption(XX, "dialogue");
          if (nX === CX) return;
          if (CX = nX, aX(), !nX || !1 === nX.animateIn) return;
          const {
            plan: AX,
            synth: oX
          } = (0, TX.g)(nX);
          oX && (fX = (0, QX.f)(oX, AX.blips))
        },
        onClose: aX
      }
    }
    var jX = CX(40786);
    const SX = [
        [-.3125, -.25],
        [.3125, -.25],
        [.3125, .25],
        [-.3125, .25]
      ],
      zX = [0, 1 / 3, 1, 1 / 3, 1, 0, 0, 0],
      WX = [0, 1, 2, 0, 2, 3];

    function ZX(XX, RX, CX) {
      var fX;
      let [aX, nX, AX] = RX;
      if (XX.hasPackModel("Furnace")) return null;
      const oX = ((null !== (fX = XX.getMetaInfo(CX).rot) && void 0 !== fX ? fX : 1) - 1) * Math.PI / 2,
        iX = Math.PI + oX,
        LX = Math.cos(iX),
        cX = Math.sin(iX),
        dX = [];
      for (const [GX, NX] of SX) dX.push(GX * LX, NX, -GX * cX);
      const hX = {
          positions: dX,
          indices: WX,
          uvs: zX
        },
        PX = [aX + .5 + .51 * Math.sin(oX), nX + .375, AX + .5 + .51 * Math.cos(oX)];
      return XX.createGameMesh(hX, {
        kind: "furnaceFire"
      }, PX)
    }

    function JX(XX) {
      return Math.floor(XX / 200) % 3
    }

    function pX(XX, RX, CX) {
      XX.setGameMesh(RX, {
        uvOffset: [0, CX / 3]
      })
    }
    const BX = [.12, .025, .12],
      VX = [{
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
          blendMode: nX.g.Standard,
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
          blendMode: nX.g.Add,
          soft: !1
        },
        perSecond: 6
      }];
    class MX {
      constructor() {
        this.puffers = null, this.smokes = [], this.renderFrame = 0, this.shownFireFrame = -1, this.centre = [0, 0, 0]
      }
      start(XX, RX) {
        const CX = XX.getBlockId(RX[0], RX[1], RX[2]);
        if ("Furnace" !== XX.getMetaInfo(CX).rootName) return;
        const fX = performance.now();
        let aX = this.smokes.find((XX => XX.pos[0] === RX[0] && XX.pos[1] === RX[1] && XX.pos[2] === RX[2] && XX.eo === CX));
        if (aX || (aX = {
            pos: [RX[0], RX[1], RX[2]],
            eo: CX,
            endMs: fX,
            lastBurstMs: -1 / 0,
            pending: new Array(VX.length).fill(0),
            fire: ZX(XX, RX, CX)
          }, this.smokes.push(aX), null !== aX.fire && (pX(XX, aX.fire, JX(fX)), this.shownFireFrame = -1)), aX.endMs = fX + 6e3, this.smokes.length > 4) {
          const RX = this.smokes.reduce(((XX, RX) => RX.endMs < XX.endMs ? RX : XX));
          UX(XX, RX), this.smokes.splice(this.smokes.indexOf(RX), 1)
        }
        fX - aX.lastBurstMs >= 300 && (aX.lastBurstMs = fX, VX.forEach(((XX, RX) => {
          aX.pending[RX] += XX.style.count
        })))
      }
      onAfterRender(XX, RX) {
        if (0 === this.smokes.length) return;
        this.renderFrame++;
        const CX = performance.now();
        this.smokes = this.smokes.filter((RX => {
          const [fX, aX, nX] = RX.pos, AX = CX < RX.endMs && XX.getBlockId(fX, aX, nX) === RX.eo;
          return AX || UX(XX, RX), AX
        }));
        const fX = JX(CX);
        if (fX !== this.shownFireFrame) {
          this.shownFireFrame = fX;
          for (const RX of this.smokes) null !== RX.fire && pX(XX, RX.fire, fX)
        }
        if (!XX.particlesEnabled()) {
          for (const XX of this.smokes) XX.pending.fill(0);
          return
        }
        const aX = Math.min(RX, 250) / 1e3;
        for (const nX of this.smokes) {
          const [RX, fX, AX] = nX.pos;
          if (0 !== XX.getBlockId(RX, fX + 1, AX)) {
            nX.pending.fill(0);
            continue
          }
          const oX = (nX.endMs - CX) / 6e3,
            iX = this.centre;
          iX[0] = RX + .5, iX[1] = fX + 1.275, iX[2] = AX + .5, VX.forEach(((RX, CX) => {
            nX.pending[CX] += RX.perSecond * oX * aX;
            const fX = Math.floor(nX.pending[CX]);
            fX > 0 && this.emit(XX, CX, iX, fX) && (nX.pending[CX] -= fX)
          }))
        }
      }
      dispose(XX) {
        for (const CX of this.smokes) UX(XX, CX);
        this.smokes = [];
        for (const CX of null !== (RX = this.puffers) && void 0 !== RX ? RX : []) {
          var RX;
          CX.dispose()
        }
        this.puffers = null
      }
      emit(XX, RX, CX, fX) {
        return this.puffers ??= VX.map((XX => {
          let {
            style: RX,
            perSecond: CX
          } = XX;
          const fX = (RX.count / .3 + CX) * RX.life[1];
          return new jX.h(RX, Math.ceil(4 * fX), BX)
        })), this.puffers[RX].emit(XX, CX, this.renderFrame, fX)
      }
    }

    function UX(XX, RX) {
      null !== RX.fire && (XX.disposeGameMesh(RX.fire), RX.fire = null)
    }

    function FX() {
      let XX;
      const RX = new MX;
      return {
        onCreate(RX) {
          XX = RX
        },
        onReceivedMessageFromServer(CX, fX) {
          CX === AX.C && RX.start(XX, fX)
        },
        onAfterRender(CX) {
          RX.onAfterRender(XX, CX)
        },
        onClose() {
          RX.dispose(XX)
        }
      }
    }
    var xX = CX(210),
      yX = CX(40760),
      kX = CX(40789),
      mX = CX(40795);
    class vX {
      constructor(XX, RX, CX) {
        this.api = XX, this.wearer = RX, this.name = CX, this.model = null, this.madeFrom = null, this.perchedWith = null, this.motion = new mX.c, this.shown = !1, this.raised = 0
      }
      update(XX) {
        var RX;
        const CX = (0, yX.g)(this.name);
        if (!CX) return void this.dispose();
        if (!this.madeFrom || this.madeFrom.model === CX.model && this.madeFrom.scale === CX.scale || this.freeModel(), !this.model && (this.model = this.api.createCosmeticModel(CX.model, CX.scale), this.madeFrom = CX, !this.model)) return void this.raiseNametag(0);
        if (!(XX.drawn && !XX.ownFirstPerson)) return this.setShown(!1), this.raiseNametag(0), void this.motion.reset();
        const fX = this.motion.step({
          dt: XX.dt,
          feet: XX.feet,
          heading: XX.heading,
          headTopY: XX.headTopY,
          tuning: CX,
          timeS: XX.timeS
        });
        this.model.setPose(fX.pos, fX.yaw + Math.PI), this.model.setClip(null !== (RX = fX.clip) && void 0 !== RX ? RX : null);
        const aX = fX.seated ? CX : null;
        aX !== this.perchedWith && (this.perchedWith = aX, this.model.setPerch(aX && {
          cC: this.wearer,
          offset: aX.perchOffset,
          yaw: aX.yawOffset
        })), this.setShown(!0), this.raiseNametag(CX.nametagRaise)
      }
      refreshNametag() {
        0 !== this.raised && this.api.setNametagOffset(this.wearer, this.raised)
      }
      dispose() {
        this.freeModel(), this.raiseNametag(0)
      }
      raiseNametag(XX) {
        XX !== this.raised && (this.raised = XX, this.api.setNametagOffset(this.wearer, XX))
      }
      freeModel() {
        var XX;
        null === (XX = this.model) || void 0 === XX || XX.dispose(), this.model = null, this.madeFrom = null, this.perchedWith = null, this.shown = !1, this.motion.reset()
      }
      setShown(XX) {
        this.model && XX !== this.shown && (this.shown = XX, this.model.setVisible(XX))
      }
    }
    class KX {
      constructor(XX, RX) {
        this.api = XX, this.name = RX, this.particles = null, this.madeFrom = null, this.half = [0, 0, 0], this.emitting = !0, this.centre = [0, 0, 0]
      }
      update(XX) {
        const RX = (0, yX.f)(this.name);
        if (RX !== this.madeFrom && this.stop(), !RX) return;
        const CX = XX.ownFirstPerson ? RX.ownInFirstPerson : XX.drawn;
        if (CX) {
          const {
            centre: CX
          } = this;
          if ((0, mX.i)(CX, XX.feet, RX.offset, Math.sin(XX.heading), Math.cos(XX.heading)), this.particles) this.particles.moveTo(CX, this.half);
          else {
            const XX = (0, kX.e)(RX);
            this.half = XX.half, this.particles = this.api.createParticles(XX.opts, {
              pos: CX,
              half: XX.half
            }), this.madeFrom = RX, this.emitting = !0
          }
        }
        this.particles && CX !== this.emitting && (this.emitting = CX, this.particles.setEmitRate(CX ? RX.particles.emitRate : 0))
      }
      stop() {
        var XX;
        null === (XX = this.particles) || void 0 === XX || XX.stop(), this.particles = null, this.madeFrom = null
      }
    }
    const qX = .25,
      lX = 48,
      YX = 4,
      DX = 24,
      IX = 12,
      wX = .6,
      HX = 1 / xX.d.playerEyeToHeightRatio;

    function sX(XX, RX, CX) {
      const fX = XX.filter((XX => XX[RX] <= lX));
      return fX.sort(((XX, CX) => XX[RX] - CX[RX])), new Set(fX.slice(0, CX).map((XX => XX.id)))
    }

    function OX() {
      let XX;
      const RX = new Map;
      let CX = 0,
        fX = 0;
      const aX = [0, 0, 0],
        nX = {
          feet: aX,
          heading: 0,
          headTopY: 0,
          drawn: !1,
          ownFirstPerson: !1,
          dt: 0,
          timeS: 0
        };

      function AX(XX) {
        var RX, CX;
        null === (RX = XX.pet) || void 0 === RX || RX.dispose(), null === (CX = XX.aura) || void 0 === CX || CX.stop()
      }

      function oX(RX, CX) {
        var fX, AX;
        const {
          id: oX
        } = RX, iX = XX.readDrawnPosition(oX, aX) ? XX.getDrawnHeading(oX) : null, LX = null === iX ? null : XX.getDrawnEyeHeight(oX);
        if (null === iX || null === LX) nX.drawn = !1, nX.ownFirstPerson = !1;
        else {
          const RX = CX.cameraPosition;
          nX.heading = iX, nX.headTopY = aX[1] + LX * HX, nX.drawn = XX.isAlive(oX) && XX.isEntityDrawn(oX), nX.ownFirstPerson = XX.isLocalPlayer(oX) && XX.isAlive(oX) && Math.hypot(RX[0] - aX[0], RX[1] - aX[1] - LX, RX[2] - aX[2]) < wX
        }
        null === (fX = RX.pet) || void 0 === fX || fX.update(nX), null === (AX = RX.aura) || void 0 === AX || AX.update(nX)
      }
      return {
        onCreate(RX) {
          XX = RX
        },
        onAfterRender(iX, LX) {
          const cX = iX / 1e3;
          fX += cX, CX -= cX, CX <= 0 && (CX = qX, function(CX) {
            const fX = [];
            for (const AX of XX.getPlayerIds()) {
              const nX = XX.getPlayerCosmetics(AX),
                oX = void 0 !== (null === nX || void 0 === nX ? void 0 : nX.pet) && (0, yX.g)(nX.pet) ? nX.pet : null,
                iX = void 0 !== (null === nX || void 0 === nX ? void 0 : nX.aura) && (0, yX.f)(nX.aura) ? nX.aura : null;
              if (null === oX && null === iX || !XX.readDrawnPosition(AX, aX)) continue;
              const LX = Math.hypot(aX[0] - CX[0], aX[1] - CX[1], aX[2] - CX[2]),
                cX = RX.get(AX);
              fX.push({
                id: AX,
                pet: oX,
                aura: iX,
                petDist: null === oX ? 1 / 0 : LX - (null !== cX && void 0 !== cX && cX.pet ? YX : 0),
                auraDist: null === iX ? 1 / 0 : LX - (null !== cX && void 0 !== cX && cX.aura ? YX : 0)
              })
            }
            const nX = sX(fX, "petDist", DX),
              oX = XX.particlesEnabled() ? sX(fX, "auraDist", IX) : new Set,
              iX = new Set;
            for (const {
                id: aX,
                pet: AX,
                aura: NX
              }
              of fX) {
              var LX, cX, dX;
              const CX = null !== (LX = RX.get(aX)) && void 0 !== LX ? LX : {
                  id: aX,
                  pet: null,
                  aura: null
                },
                fX = nX.has(aX) ? AX : null,
                eX = oX.has(aX) ? NX : null;
              var hX, PX, GX;
              (null === (cX = CX.pet) || void 0 === cX ? void 0 : cX.name) !== fX ? (null === (hX = CX.pet) || void 0 === hX || hX.dispose(), CX.pet = null === fX ? null : new vX(XX, aX, fX)) : null === (PX = CX.pet) || void 0 === PX || PX.refreshNametag(), (null === (dX = CX.aura) || void 0 === dX ? void 0 : dX.name) !== eX && (null === (GX = CX.aura) || void 0 === GX || GX.stop(), CX.aura = null === eX ? null : new KX(XX, eX)), (CX.pet || CX.aura) && (RX.set(aX, CX), iX.add(aX))
            }
            for (const [XX, aX] of RX) iX.has(XX) || (AX(aX), RX.delete(XX))
          }(LX.cameraPosition)), nX.dt = cX, nX.timeS = fX;
          for (const XX of RX.values()) oX(XX, LX)
        },
        onClose() {
          for (const XX of RX.values()) AX(XX);
          RX.clear()
        }
      }
    }
    var gX = CX(9895);
    const EX = "skyblockLoot",
      tX = "autoPickupClick";
    var rX = CX(1845);

    function XR(XX, RX) {
      return [{
        timeFraction: 0,
        minColor: [255 * XX[0], 255 * XX[1], 255 * XX[2], 1],
        maxColor: [255 * RX[0], 255 * RX[1], 255 * RX[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const RR = [0, 0, 0],
      CR = {
        texture: "glint",
        mipmaps: !1,
        dh: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: RR,
        dir2: RR,
        blendMode: nX.g.OneOne
      },
      fR = {
        ...CR,
        colorGradients: XR([1, .88, .38], [1, .65, .15])
      },
      aR = {
        ...CR,
        colorGradients: XR([.55, .95, 1], [.9, 1, 1])
      },
      nR = [.5, .5, .5],
      AR = {
        texture: "glint",
        mipmaps: !1,
        dh: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: XR([1, .12, .12], [1, .35, .2]),
        blendMode: nX.g.OneOne
      };
    class oR {
      constructor() {
        this.drops = new Map
      }
      ld(XX, RX) {
        if ("overflowFlash" === RX.kind) {
          const [CX, fX, aX] = RX.position, nX = XX.createParticles(AR, {
            pos: [CX, fX, aX],
            half: nR
          });
          return nX.emit(18), void nX.stop()
        }
        this.drops.has(RX.itemId) || this.drops.set(RX.itemId, {
          owner: RX.owner,
          cosmetic: RX.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Id(XX) {
        if (0 === this.drops.size) return;
        const RX = performance.now(),
          CX = XX.getCameraPosition();
        let fX = 0;
        for (const nX of this.drops.values()) null !== nX.particles && fX++;
        for (const [nX, AX] of this.drops) {
          const oX = XX.getPositionView(nX);
          if (null === oX) {
            var aX;
            if (AX.seen || RX - AX.markedAt > 5e3) null !== AX.particles && fX--, null === (aX = AX.particles) || void 0 === aX || aX.stop(), this.drops.delete(nX);
            continue
          }
          AX.cosmetic || !XX.isLocalPlayer(AX.owner) || AX.pickupDelayCleared || (XX.clearPickupDelay(nX), AX.pickupDelayCleared = !0);
          const iX = AX.lastPosition,
            LX = AX.seen && (oX[0] - iX[0]) ** 2 + (oX[1] - iX[1]) ** 2 + (oX[2] - iX[2]) ** 2 > 4e-4,
            cX = (oX[0] - CX[0]) ** 2 + (oX[1] - CX[1]) ** 2 + (oX[2] - CX[2]) ** 2 < 2025;
          AX.seen = !0, iX[0] = oX[0], iX[1] = oX[1], iX[2] = oX[2], LX && (AX.lastMovingAt = RX), null !== AX.particles && (!cX || RX - AX.lastMovingAt > 500) && (AX.particles.stop(), AX.particles = null, fX--), LX && cX && null === AX.particles && fX < 32 && (AX.particles = XX.createParticles(AX.cosmetic ? aR : fR, {
            pos: oX
          }), fX++), null !== AX.particles && (AX.particles.moveTo(oX), AX.particles.setEmitRate(LX ? 12 : 0)), !LX && null === AX.particles && RX - Math.max(AX.lastMovingAt, AX.markedAt) > 2e3 && this.drops.delete(nX)
        }
      }
      dispose() {
        for (const RX of this.drops.values()) {
          var XX;
          null === (XX = RX.particles) || void 0 === XX || XX.stop()
        }
        this.drops.clear()
      }
    }
    const iR = new Set;

    function LR() {
      let XX;
      const RX = new oR;
      return {
        onCreate(RX) {
          XX = RX
        },
        onReceivedMessageFromServer(CX, fX) {
          if (CX === EX) RX.ld(XX, fX);
          else if (CX === tX) {
            const XX = fX,
              RX = `${XX.id}|${XX.value}`;
            iR.has(RX) || (iR.add(RX), (0, rX.g)({
              id: XX.id,
              value: XX.value
            }))
          }
        },
        Id() {
          RX.Id(XX)
        },
        onClose() {
          RX.dispose()
        }
      }
    }

    function cR(XX, RX, CX, fX) {
      return {
        cosmeticCompanions: OX(),
        dialogue: uX(fX.localPlayerId),
        fishing: bX(fX.localPlayerId),
        furnaceSmoke: FX(),
        ironChest: aX(),
        localBlockBroken: (0, gX.c)(),
        magnetLoot: LR()
      }
    }

    function dR(XX, RX) {
      for (const aX of [XX, ...null !== RX && void 0 !== RX ? RX : []]) try {
        var CX;
        null === aX || void 0 === aX || null === (CX = aX.onClose) || void 0 === CX || CX.call(aX)
      } catch (fX) {
        console.error("Error in client onClose callback", fX)
      }
    }
  },
  9895: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      g: () => aX
    });
    var fX = CX(27);
    const aX = "localBlockBroken";

    function nX() {
      return {
        onPlayerChangeBlock(XX, RX, CX, nX, AX, oX) {
          "Air" === oX && fX.j.ed(aX)
        }
      }
    }
  },
  40786: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX,
      h: () => nX
    });
    const fX = 1 / .6,
      aX = {
        kind: "smokePuff"
      };
    class nX {
      constructor(XX, RX, CX) {
        this.style = XX, this.dh = RX, this.half = CX, this.particles = null, this.lastFrame = -1
      }
      emit(XX, RX, CX) {
        let nX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return CX !== this.lastFrame && (this.lastFrame = CX, this.particles || (this.particles = XX.createParticles(function(XX, RX) {
          const [
            [CX, nX, AX],
            [oX, iX, LX]
          ] = XX.colours;
          return {
            texture: XX.soft ? aX : "square_particle",
            dh: RX,
            minLifeTime: XX.life[0] / fX,
            maxLifeTime: XX.life[1] / fX,
            minEmitPower: XX.power[0] * fX,
            maxEmitPower: XX.power[1] * fX,
            minSize: XX.size[0],
            maxSize: XX.size[1],
            emitRate: 0,
            gravity: [0, XX.lift * fX * fX, 0],
            dir1: [-XX.spread, 1, -XX.spread],
            dir2: [XX.spread, 1, XX.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [CX, nX, AX, XX.alpha],
              maxColor: [oX, iX, LX, XX.alpha]
            }, {
              timeFraction: 1,
              minColor: [CX, nX, AX, 0],
              maxColor: [oX, iX, LX, 0]
            }],
            blendMode: XX.blendMode
          }
        }(this.style, this.dh), {
          pos: RX,
          half: this.half
        })), this.particles.moveTo(RX, this.half), this.particles.emit(nX), !0)
      }
      dispose() {
        var XX;
        null === (XX = this.particles) || void 0 === XX || XX.stop(), this.particles = null
      }
    }
  },
  5581: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      e: () => fX,
      i: () => nX,
      k: () => iX,
      m: () => AX
    });
    const fX = ["sine", "triangle", "square", "sawtooth"],
      aX = 55,
      nX = {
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

    function AX(XX) {
      return "string" !== typeof XX ? XX : Object.hasOwn(nX, XX) ? nX[XX] : null
    }

    function oX(XX, RX, CX) {
      return Math.min(CX, Math.max(RX, XX))
    }

    function iX(XX) {
      const RX = oX(XX.durationMs, 10, 500),
        CX = oX(XX.attackMs, 0, RX),
        {
          intonation: aX
        } = XX;
      return {
        waveform: fX.includes(XX.waveform) ? XX.waveform : "sine",
        pitchHz: oX(XX.pitchHz, 20, 4e3),
        glideSemitones: oX(XX.glideSemitones, -24, 24),
        durationMs: RX,
        attackMs: CX,
        releaseMs: oX(XX.releaseMs, 0, RX - CX),
        lowpassHz: null === XX.lowpassHz ? null : oX(XX.lowpassHz, 20, 2e4),
        volume: oX(XX.volume, 0, 2),
        intonation: {
          variationSemitones: oX(aX.variationSemitones, 0, 6),
          declineSemitones: oX(aX.declineSemitones, 0, 12),
          questionRiseSemitones: oX(aX.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: oX(aX.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: oX(XX.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);