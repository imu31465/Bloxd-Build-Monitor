export const id = 294;
export const ids = [294];
export const modules = {
  40304: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => eI,
      i: () => QI
    });
    const WI = 1024,
      QI = 16,
      TI = 36e4;
    class eI {
      constructor(II) {
        this.boneCount = II, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * II), this.position = new Float64Array(3 * II), this.scale = new Float64Array(3 * II).fill(1), this.touched = new Uint8Array(II)
      }
      clampToLimits() {
        for (let II = 0; II < this.boneCount; II++)
          if (0 !== this.touched[II])
            for (let RI = 3 * II; RI < 3 * II + 3; RI++) {
              const II = this.rotation[RI],
                sI = this.position[RI],
                eI = this.scale[RI];
              II >= -36e4 && II <= TI || (this.rotation[RI] = MI(II, TI)), sI >= -1024 && sI <= WI || (this.position[RI] = MI(sI, WI)), eI >= -QI && eI <= QI || (this.scale[RI] = MI(eI, QI, 1))
            }
      }
      reset() {
        for (let II = 0; II < this.boneCount; II++)
          if (0 !== this.touched[II]) {
            this.touched[II] = 0;
            for (let RI = 3 * II; RI < 3 * II + 3; RI++) this.rotation[RI] = 0, this.position[RI] = 0, this.scale[RI] = 1
          }
      }
    }
    class gI {
      constructor(II) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * II), this.position = new Float64Array(3 * II), this.scaleDelta = new Float64Array(3 * II), this.boneWeight = new Float64Array(II), this.touched = new Uint8Array(II), this.overrides = new Uint8Array(II), this.touchedBones = new Int32Array(II)
      }
      touch(II, RI, sI) {
        0 === this.touched[II] && (this.touched[II] = 1, this.touchedBones[this.touchedCount++] = II), this.boneWeight[II] += RI, sI && (this.overrides[II] = 1)
      }
      applyTo(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let QI = 0; QI < this.touchedCount; QI++) {
          const TI = this.touchedBones[QI],
            eI = this.boneWeight[TI];
          if (sI || 1 === this.overrides[TI]) {
            const sI = RI * Math.min(1, eI);
            for (let RI = 3 * TI; RI < 3 * TI + 3; RI++) II.rotation[RI] += (this.rotation[RI] / eI - II.rotation[RI]) * sI, II.position[RI] += (this.position[RI] / eI - II.position[RI]) * sI, II.scale[RI] += (1 + this.scaleDelta[RI] / eI - II.scale[RI]) * sI
          } else {
            const sI = WI && eI > 1 ? RI / eI : RI;
            for (let RI = 3 * TI; RI < 3 * TI + 3; RI++) II.rotation[RI] += this.rotation[RI] * sI, II.position[RI] += this.position[RI] * sI, II.scale[RI] *= 1 + this.scaleDelta[RI] * sI
          }
          II.touched[TI] = 1
        }
      }
      clear() {
        for (let II = 0; II < this.touchedCount; II++) {
          const RI = this.touchedBones[II];
          this.touched[RI] = 0, this.overrides[RI] = 0, this.boneWeight[RI] = 0;
          for (let II = 3 * RI; II < 3 * RI + 3; II++) this.rotation[II] = 0, this.position[II] = 0, this.scaleDelta[II] = 0
        }
        this.touchedCount = 0
      }
    }

    function MI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(II) ? sI : Math.min(RI, Math.max(-RI, II))
    }
  },
  40299: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      d: () => gI
    });
    var WI = sI(40288),
      QI = sI(421),
      TI = sI(2399),
      eI = sI(40304);

    function gI(II) {
      if ("FI" in II) return vI.createAnimationScript(II);
      return new lI(II).createAnimationScript()
    }

    function MI(II, RI, sI, QI) {
      const TI = II.FI <= 0 ? 1 : RI + sI * Math.max(0, QI) / II.FI;
      return II.iI === WI.h.LoopOnLastFrame ? TI % 1 : II.iI === WI.h.NoLoop && TI >= 1 ? null : Math.min(1, TI)
    }
    class OI {
      createAnimationScript(II) {
        const {
          FI: RI,
          loop: sI,
          mI: WI
        } = II;
        return {
          FI: Math.round(RI),
          iI: this.createLoopMode(null !== sI && void 0 !== sI && sI),
          mI: this.createNodeSkeletonAnimationScript(null !== WI && void 0 !== WI ? WI : null)
        }
      }
      createLoopMode(II) {
        switch (II) {
          case !1:
            return WI.h.NoLoop;
          case !0:
            return WI.h.LoopOnLastFrame;
          case "hold-on-last-frame":
            return WI.h.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${II}`)
      }
      createNodeSkeletonAnimationScript(II) {
        if (null === II) return null;
        const RI = {};
        for (const sI in II) {
          const WI = II[sI];
          RI[sI] = this.createNodeAnimationScript(WI)
        }
        return RI
      }
      createNodeAnimationScript(II) {
        const {
          timeline: RI
        } = II, sI = RI.filter((II => Number.isFinite(II.timeFraction)));
        return sI.sort(((II, RI) => II.timeFraction - RI.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(sI, "rotation", zI),
          position: this.createTimelineFromKeyframes(sI, "position", qI),
          scale: this.createTimelineFromKeyframes(sI, "scale", qI, wI)
        }
      }
      createTimelineFromKeyframes(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II => II;
        const QI = [];
        for (const OI of II) {
          const II = OI[RI];
          if (II) {
            const RI = this.createAnimationFrameWithoutPrecomputes(OI.timeFraction, II, WI);
            AI(RI) && QI.push(RI)
          }
        }
        const TI = [];
        for (let OI = 0; OI < QI.length; OI++) {
          var eI, gI, MI;
          const II = QI[OI],
            RI = null !== (eI = QI[OI - 1]) && void 0 !== eI ? eI : II,
            WI = null !== (gI = QI[OI + 1]) && void 0 !== gI ? gI : II,
            lI = null !== (MI = QI[OI + 2]) && void 0 !== MI ? MI : WI;
          TI.push({
            ...II,
            ...sI(RI.post, RI.timeFraction, II.post, II.timeFraction, WI.pre, WI.timeFraction, lI.pre, lI.timeFraction)
          })
        }
        return TI
      }
      createAnimationFrameWithoutPrecomputes(II, RI, sI) {
        let WI, QI, TI = null;
        var eI;
        if ("object" === typeof RI && "point" in RI) TI = null !== (eI = RI.BI) && void 0 !== eI ? eI : null, WI = RI.point, QI = RI.point;
        else if ("object" === typeof RI && "pre" in RI) {
          var gI;
          TI = null !== (gI = RI.BI) && void 0 !== gI ? gI : null, WI = RI.pre, QI = RI.post
        } else WI = RI, QI = RI;
        return {
          timeFraction: II,
          BI: this.createLerpMode(TI),
          pre: sI(WI),
          post: sI(QI)
        }
      }
      createLerpMode(II) {
        return null === II ? WI.g.Linear : OI.LERP_MODE_SCHEMA_MAPPING[II]
      }
    }
    OI.LERP_MODE_SCHEMA_MAPPING = {
      linear: WI.g.Linear,
      "catmull-rom-spline": WI.g.CatmullRomSpline
    };
    class lI {
      constructor(II) {
        this.animationSchema = II
      }
      createAnimationScript() {
        const {
          animation_length: II,
          loop: RI,
          bones: sI
        } = this.animationSchema;
        return {
          FI: Math.round(1e3 * II),
          iI: this.createLoopMode(null !== RI && void 0 !== RI && RI),
          mI: this.createNodeSkeletonAnimationScript(null !== sI && void 0 !== sI ? sI : null)
        }
      }
      createLoopMode(II) {
        switch (II) {
          case !1:
            return WI.h.NoLoop;
          case !0:
            return WI.h.LoopOnLastFrame;
          case "hold_on_last_frame":
            return WI.h.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${II}`)
      }
      createNodeSkeletonAnimationScript(II) {
        if (null === II) return null;
        const RI = {};
        for (const sI in II) {
          const WI = II[sI];
          RI[sI] = this.createNodeAnimationScript(WI)
        }
        return RI
      }
      createNodeAnimationScript(II) {
        const {
          rotation: RI,
          position: sI,
          scale: WI
        } = II;
        return {
          rotation: this.createAnimationTimeline(null !== RI && void 0 !== RI ? RI : null, kI, zI, !0),
          position: this.createAnimationTimeline(null !== sI && void 0 !== sI ? sI : null, xI, qI, !1),
          scale: this.createAnimationTimeline(null !== WI && void 0 !== WI ? WI : null, XI, qI, !1)
        }
      }
      createAnimationTimeline(II, RI, sI, WI) {
        if (null === II) return [];
        (Array.isArray(II) || "number" === typeof II) && (II = {
          "0.0": II
        });
        const QI = Object.entries(II).map((II => {
          let [sI, WI] = II;
          const QI = Number(sI) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(QI, WI, RI)
        })).filter(AI);
        QI.sort(((II, RI) => II.timeFraction - RI.timeFraction)), WI && function(II) {
          for (let RI = 1; RI < II.length; RI++) {
            const sI = II[RI - 1].post,
              WI = II[RI],
              QI = SI(WI.pre),
              TI = SI(WI.post),
              eI = pI(sI, WI.pre);
            pI(sI, QI) < eI && (II[RI] = {
              ...WI,
              pre: QI,
              post: TI
            })
          }
        }(QI);
        const TI = [];
        for (let OI = 0; OI < QI.length; OI++) {
          var eI, gI, MI;
          const II = QI[OI],
            RI = null !== (eI = QI[OI - 1]) && void 0 !== eI ? eI : II,
            WI = null !== (gI = QI[OI + 1]) && void 0 !== gI ? gI : II,
            lI = null !== (MI = QI[OI + 2]) && void 0 !== MI ? MI : WI;
          TI.push({
            ...II,
            ...sI(RI.post, RI.timeFraction, II.post, II.timeFraction, WI.pre, WI.timeFraction, lI.pre, lI.timeFraction)
          })
        }
        return TI
      }
      createAnimationFrameWithoutPrecomputes(II, RI, sI) {
        let WI, QI, TI = null;
        if ("object" === typeof RI && "post" in RI) {
          var eI;
          TI = null !== (eI = RI.lerp_mode) && void 0 !== eI ? eI : null, QI = sI(RI.post), WI = void 0 !== RI.pre ? sI(RI.pre) : QI
        } else {
          const II = sI(RI);
          QI = II, WI = II
        }
        return {
          timeFraction: II,
          BI: this.createLerpMode(TI),
          pre: WI,
          post: QI
        }
      }
      createLerpMode(II) {
        return null === II ? WI.g.Linear : lI.LERP_MODE_SCHEMA_MAPPING[II]
      }
    }

    function AI(II) {
      return Number.isFinite(II.timeFraction) && cI(II.pre) && cI(II.post)
    }

    function cI(II) {
      return Number.isFinite(II[0]) && Number.isFinite(II[1]) && Number.isFinite(II[2])
    }

    function zI(II, RI, sI, WI, QI, TI, eI, gI) {
      const MI = TI - RI,
        OI = TI - WI,
        lI = gI - WI,
        AI = [null, null, null];
      for (let cI = 0; cI < AI.length; cI++) AI[cI] = JI(II[cI], sI[cI], QI[cI], eI[cI], MI, lI);
      return {
        tI: OI,
        fI: AI
      }
    }

    function JI(II, RI, sI, WI, TI, eI) {
      return {
        UI: QI.b.computeShortestRotation(II, sI) / TI,
        GI: QI.b.computeShortestRotation(RI, WI) / eI,
        delta: QI.b.computeShortestRotation(RI, sI)
      }
    }

    function qI(II, RI, sI, WI, QI, TI, eI, gI) {
      const MI = TI - RI,
        OI = TI - WI,
        lI = gI - WI,
        AI = [null, null, null];
      for (let cI = 0; cI < AI.length; cI++) AI[cI] = {
        UI: (QI[cI] - II[cI]) / MI,
        GI: (eI[cI] - sI[cI]) / lI,
        delta: QI[cI] - sI[cI]
      };
      return {
        tI: OI,
        fI: AI
      }
    }

    function XI(II) {
      return wI("number" === typeof II ? [II, II, II] : II)
    }

    function wI(II) {
      return [EI(II[0]), EI(II[1]), EI(II[2])]
    }

    function EI(II) {
      return Number.isFinite(II) ? Math.min(eI.i, Math.max(-eI.i, II)) : II
    }

    function kI(II) {
      const [RI, sI, WI] = II, eI = -(0, TI.l)(RI), gI = -(0, TI.l)(sI), MI = (0, TI.l)(WI), OI = QI.b.quaternionFromEulerZYX(eI, gI, MI);
      return QI.b.eulerYXZFromQuaternion(OI)
    }
    lI.LERP_MODE_SCHEMA_MAPPING = {
      linear: WI.g.Linear,
      catmullrom: WI.g.CatmullRomSpline
    };
    const bI = 1 / 16;

    function xI(II) {
      return [-II[0] * bI, II[1] * bI, II[2] * bI]
    }

    function SI(II) {
      const [RI, sI, WI] = II;
      return [RI >= 0 ? Math.PI - RI : -Math.PI - RI, HI(sI + Math.PI), HI(WI + Math.PI)]
    }

    function HI(II) {
      return QI.b.mod(II + Math.PI, 2 * Math.PI) - Math.PI
    }

    function pI(II, RI) {
      return Math.abs(QI.b.computeShortestRotation(II[0], RI[0])) + Math.abs(QI.b.computeShortestRotation(II[1], RI[1])) + Math.abs(QI.b.computeShortestRotation(II[2], RI[2]))
    }
    const vI = new OI
  },
  40288: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      e: () => TI,
      g: () => WI,
      h: () => QI
    });
    let WI = function(II) {
        return II[II.Linear = 0] = "Linear", II[II.CatmullRomSpline = 1] = "CatmullRomSpline", II
      }({}),
      QI = function(II) {
        return II[II.NoLoop = 0] = "NoLoop", II[II.LoopOnLastFrame = 1] = "LoopOnLastFrame", II[II.HoldOnLastFrame = 2] = "HoldOnLastFrame", II
      }({}),
      TI = function(II) {
        return II[II.Movement = 0] = "Movement", II[II.Action = 1] = "Action", II[II.Emote = 2] = "Emote", II[II.Custom = 3] = "Custom", II
      }({}),
      eI = function(II) {
        return II[II.Start = 0] = "Start", II[II.Stop = 1] = "Stop", II
      }({})
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);