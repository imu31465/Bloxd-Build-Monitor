export const id = 267;
export const ids = [267];
export const modules = {
  38661: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => WJ,
      j: () => sJ
    });
    const eJ = 1024,
      sJ = 16,
      nJ = 36e4;
    class WJ {
      constructor(JJ) {
        this.boneCount = JJ, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * JJ), this.position = new Float64Array(3 * JJ), this.scale = new Float64Array(3 * JJ).fill(1), this.touched = new Uint8Array(JJ)
      }
      clampToLimits() {
        for (let JJ = 0; JJ < this.boneCount; JJ++)
          if (0 !== this.touched[JJ])
            for (let ZJ = 3 * JJ; ZJ < 3 * JJ + 3; ZJ++) {
              const JJ = this.rotation[ZJ],
                cJ = this.position[ZJ],
                WJ = this.scale[ZJ];
              JJ >= -36e4 && JJ <= nJ || (this.rotation[ZJ] = xJ(JJ, nJ)), cJ >= -1024 && cJ <= eJ || (this.position[ZJ] = xJ(cJ, eJ)), WJ >= -sJ && WJ <= sJ || (this.scale[ZJ] = xJ(WJ, sJ, 1))
            }
      }
      reset() {
        for (let JJ = 0; JJ < this.boneCount; JJ++)
          if (0 !== this.touched[JJ]) {
            this.touched[JJ] = 0;
            for (let ZJ = 3 * JJ; ZJ < 3 * JJ + 3; ZJ++) this.rotation[ZJ] = 0, this.position[ZJ] = 0, this.scale[ZJ] = 1
          }
      }
    }
    class PJ {
      constructor(JJ) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * JJ), this.position = new Float64Array(3 * JJ), this.scaleDelta = new Float64Array(3 * JJ), this.boneWeight = new Float64Array(JJ), this.touched = new Uint8Array(JJ), this.overrides = new Uint8Array(JJ), this.touchedBones = new Int32Array(JJ)
      }
      touch(JJ, ZJ, cJ) {
        0 === this.touched[JJ] && (this.touched[JJ] = 1, this.touchedBones[this.touchedCount++] = JJ), this.boneWeight[JJ] += ZJ, cJ && (this.overrides[JJ] = 1)
      }
      applyTo(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let sJ = 0; sJ < this.touchedCount; sJ++) {
          const nJ = this.touchedBones[sJ],
            WJ = this.boneWeight[nJ];
          if (cJ || 1 === this.overrides[nJ]) {
            const cJ = ZJ * Math.min(1, WJ);
            for (let ZJ = 3 * nJ; ZJ < 3 * nJ + 3; ZJ++) JJ.rotation[ZJ] += (this.rotation[ZJ] / WJ - JJ.rotation[ZJ]) * cJ, JJ.position[ZJ] += (this.position[ZJ] / WJ - JJ.position[ZJ]) * cJ, JJ.scale[ZJ] += (1 + this.scaleDelta[ZJ] / WJ - JJ.scale[ZJ]) * cJ
          } else {
            const cJ = eJ && WJ > 1 ? ZJ / WJ : ZJ;
            for (let ZJ = 3 * nJ; ZJ < 3 * nJ + 3; ZJ++) JJ.rotation[ZJ] += this.rotation[ZJ] * cJ, JJ.position[ZJ] += this.position[ZJ] * cJ, JJ.scale[ZJ] *= 1 + this.scaleDelta[ZJ] * cJ
          }
          JJ.touched[nJ] = 1
        }
      }
      clear() {
        for (let JJ = 0; JJ < this.touchedCount; JJ++) {
          const ZJ = this.touchedBones[JJ];
          this.touched[ZJ] = 0, this.overrides[ZJ] = 0, this.boneWeight[ZJ] = 0;
          for (let JJ = 3 * ZJ; JJ < 3 * ZJ + 3; JJ++) this.rotation[JJ] = 0, this.position[JJ] = 0, this.scaleDelta[JJ] = 0
        }
        this.touchedCount = 0
      }
    }

    function xJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(JJ) ? cJ : Math.min(ZJ, Math.max(-ZJ, JJ))
    }
  },
  38655: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      i: () => PJ
    });
    var eJ = cJ(38643),
      sJ = cJ(378),
      nJ = cJ(2040),
      WJ = cJ(38661);

    function PJ(JJ) {
      if ("tc" in JJ) return EJ.createAnimationScript(JJ);
      return new iJ(JJ).createAnimationScript()
    }

    function xJ(JJ, ZJ, cJ, sJ) {
      const nJ = JJ.tc <= 0 ? 1 : ZJ + cJ * Math.max(0, sJ) / JJ.tc;
      return JJ.gc === eJ.i.LoopOnLastFrame ? nJ % 1 : JJ.gc === eJ.i.NoLoop && nJ >= 1 ? null : Math.min(1, nJ)
    }
    class FJ {
      createAnimationScript(JJ) {
        const {
          tc: ZJ,
          loop: cJ,
          qc: eJ
        } = JJ;
        return {
          tc: Math.round(ZJ),
          gc: this.createLoopMode(null !== cJ && void 0 !== cJ && cJ),
          qc: this.createNodeSkeletonAnimationScript(null !== eJ && void 0 !== eJ ? eJ : null)
        }
      }
      createLoopMode(JJ) {
        switch (JJ) {
          case !1:
            return eJ.i.NoLoop;
          case !0:
            return eJ.i.LoopOnLastFrame;
          case "hold-on-last-frame":
            return eJ.i.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${JJ}`)
      }
      createNodeSkeletonAnimationScript(JJ) {
        if (null === JJ) return null;
        const ZJ = {};
        for (const cJ in JJ) {
          const eJ = JJ[cJ];
          ZJ[cJ] = this.createNodeAnimationScript(eJ)
        }
        return ZJ
      }
      createNodeAnimationScript(JJ) {
        const {
          timeline: ZJ
        } = JJ, cJ = ZJ.filter((JJ => Number.isFinite(JJ.timeFraction)));
        return cJ.sort(((JJ, ZJ) => JJ.timeFraction - ZJ.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(cJ, "rotation", RJ),
          position: this.createTimelineFromKeyframes(cJ, "position", tJ),
          scale: this.createTimelineFromKeyframes(cJ, "scale", tJ, pJ)
        }
      }
      createTimelineFromKeyframes(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ => JJ;
        const sJ = [];
        for (const FJ of JJ) {
          const JJ = FJ[ZJ];
          if (JJ) {
            const ZJ = this.createAnimationFrameWithoutPrecomputes(FJ.timeFraction, JJ, eJ);
            hJ(ZJ) && sJ.push(ZJ)
          }
        }
        const nJ = [];
        for (let FJ = 0; FJ < sJ.length; FJ++) {
          var WJ, PJ, xJ;
          const JJ = sJ[FJ],
            ZJ = null !== (WJ = sJ[FJ - 1]) && void 0 !== WJ ? WJ : JJ,
            eJ = null !== (PJ = sJ[FJ + 1]) && void 0 !== PJ ? PJ : JJ,
            iJ = null !== (xJ = sJ[FJ + 2]) && void 0 !== xJ ? xJ : eJ;
          nJ.push({
            ...JJ,
            ...cJ(ZJ.post, ZJ.timeFraction, JJ.post, JJ.timeFraction, eJ.pre, eJ.timeFraction, iJ.pre, iJ.timeFraction)
          })
        }
        return nJ
      }
      createAnimationFrameWithoutPrecomputes(JJ, ZJ, cJ) {
        let eJ, sJ, nJ = null;
        var WJ;
        if ("object" === typeof ZJ && "point" in ZJ) nJ = null !== (WJ = ZJ.wc) && void 0 !== WJ ? WJ : null, eJ = ZJ.point, sJ = ZJ.point;
        else if ("object" === typeof ZJ && "pre" in ZJ) {
          var PJ;
          nJ = null !== (PJ = ZJ.wc) && void 0 !== PJ ? PJ : null, eJ = ZJ.pre, sJ = ZJ.post
        } else eJ = ZJ, sJ = ZJ;
        return {
          timeFraction: JJ,
          wc: this.createLerpMode(nJ),
          pre: cJ(eJ),
          post: cJ(sJ)
        }
      }
      createLerpMode(JJ) {
        return null === JJ ? eJ.f.Linear : FJ.LERP_MODE_SCHEMA_MAPPING[JJ]
      }
    }
    FJ.LERP_MODE_SCHEMA_MAPPING = {
      linear: eJ.f.Linear,
      "catmull-rom-spline": eJ.f.CatmullRomSpline
    };
    class iJ {
      constructor(JJ) {
        this.animationSchema = JJ
      }
      createAnimationScript() {
        const {
          animation_length: JJ,
          loop: ZJ,
          bones: cJ
        } = this.animationSchema;
        return {
          tc: Math.round(1e3 * JJ),
          gc: this.createLoopMode(null !== ZJ && void 0 !== ZJ && ZJ),
          qc: this.createNodeSkeletonAnimationScript(null !== cJ && void 0 !== cJ ? cJ : null)
        }
      }
      createLoopMode(JJ) {
        switch (JJ) {
          case !1:
            return eJ.i.NoLoop;
          case !0:
            return eJ.i.LoopOnLastFrame;
          case "hold_on_last_frame":
            return eJ.i.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${JJ}`)
      }
      createNodeSkeletonAnimationScript(JJ) {
        if (null === JJ) return null;
        const ZJ = {};
        for (const cJ in JJ) {
          const eJ = JJ[cJ];
          ZJ[cJ] = this.createNodeAnimationScript(eJ)
        }
        return ZJ
      }
      createNodeAnimationScript(JJ) {
        const {
          rotation: ZJ,
          position: cJ,
          scale: eJ
        } = JJ;
        return {
          rotation: this.createAnimationTimeline(null !== ZJ && void 0 !== ZJ ? ZJ : null, jJ, RJ, !0),
          position: this.createAnimationTimeline(null !== cJ && void 0 !== cJ ? cJ : null, wJ, tJ, !1),
          scale: this.createAnimationTimeline(null !== eJ && void 0 !== eJ ? eJ : null, gJ, tJ, !1)
        }
      }
      createAnimationTimeline(JJ, ZJ, cJ, eJ) {
        if (null === JJ) return [];
        (Array.isArray(JJ) || "number" === typeof JJ) && (JJ = {
          "0.0": JJ
        });
        const sJ = Object.entries(JJ).map((JJ => {
          let [cJ, eJ] = JJ;
          const sJ = Number(cJ) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(sJ, eJ, ZJ)
        })).filter(hJ);
        sJ.sort(((JJ, ZJ) => JJ.timeFraction - ZJ.timeFraction)), eJ && function(JJ) {
          for (let ZJ = 1; ZJ < JJ.length; ZJ++) {
            const cJ = JJ[ZJ - 1].post,
              eJ = JJ[ZJ],
              sJ = LJ(eJ.pre),
              nJ = LJ(eJ.post),
              WJ = bJ(cJ, eJ.pre);
            bJ(cJ, sJ) < WJ && (JJ[ZJ] = {
              ...eJ,
              pre: sJ,
              post: nJ
            })
          }
        }(sJ);
        const nJ = [];
        for (let FJ = 0; FJ < sJ.length; FJ++) {
          var WJ, PJ, xJ;
          const JJ = sJ[FJ],
            ZJ = null !== (WJ = sJ[FJ - 1]) && void 0 !== WJ ? WJ : JJ,
            eJ = null !== (PJ = sJ[FJ + 1]) && void 0 !== PJ ? PJ : JJ,
            iJ = null !== (xJ = sJ[FJ + 2]) && void 0 !== xJ ? xJ : eJ;
          nJ.push({
            ...JJ,
            ...cJ(ZJ.post, ZJ.timeFraction, JJ.post, JJ.timeFraction, eJ.pre, eJ.timeFraction, iJ.pre, iJ.timeFraction)
          })
        }
        return nJ
      }
      createAnimationFrameWithoutPrecomputes(JJ, ZJ, cJ) {
        let eJ, sJ, nJ = null;
        if ("object" === typeof ZJ && "post" in ZJ) {
          var WJ;
          nJ = null !== (WJ = ZJ.lerp_mode) && void 0 !== WJ ? WJ : null, sJ = cJ(ZJ.post), eJ = void 0 !== ZJ.pre ? cJ(ZJ.pre) : sJ
        } else {
          const JJ = cJ(ZJ);
          sJ = JJ, eJ = JJ
        }
        return {
          timeFraction: JJ,
          wc: this.createLerpMode(nJ),
          pre: eJ,
          post: sJ
        }
      }
      createLerpMode(JJ) {
        return null === JJ ? eJ.f.Linear : iJ.LERP_MODE_SCHEMA_MAPPING[JJ]
      }
    }

    function hJ(JJ) {
      return Number.isFinite(JJ.timeFraction) && SJ(JJ.pre) && SJ(JJ.post)
    }

    function SJ(JJ) {
      return Number.isFinite(JJ[0]) && Number.isFinite(JJ[1]) && Number.isFinite(JJ[2])
    }

    function RJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
      const xJ = nJ - ZJ,
        FJ = nJ - eJ,
        iJ = PJ - eJ,
        hJ = [null, null, null];
      for (let SJ = 0; SJ < hJ.length; SJ++) hJ[SJ] = CJ(JJ[SJ], cJ[SJ], sJ[SJ], WJ[SJ], xJ, iJ);
      return {
        Lc: FJ,
        Ac: hJ
      }
    }

    function CJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      return {
        Ec: sJ.e.computeShortestRotation(JJ, cJ) / nJ,
        Hc: sJ.e.computeShortestRotation(ZJ, eJ) / WJ,
        delta: sJ.e.computeShortestRotation(ZJ, cJ)
      }
    }

    function tJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
      const xJ = nJ - ZJ,
        FJ = nJ - eJ,
        iJ = PJ - eJ,
        hJ = [null, null, null];
      for (let SJ = 0; SJ < hJ.length; SJ++) hJ[SJ] = {
        Ec: (sJ[SJ] - JJ[SJ]) / xJ,
        Hc: (WJ[SJ] - cJ[SJ]) / iJ,
        delta: sJ[SJ] - cJ[SJ]
      };
      return {
        Lc: FJ,
        Ac: hJ
      }
    }

    function gJ(JJ) {
      return pJ("number" === typeof JJ ? [JJ, JJ, JJ] : JJ)
    }

    function pJ(JJ) {
      return [qJ(JJ[0]), qJ(JJ[1]), qJ(JJ[2])]
    }

    function qJ(JJ) {
      return Number.isFinite(JJ) ? Math.min(WJ.j, Math.max(-WJ.j, JJ)) : JJ
    }

    function jJ(JJ) {
      const [ZJ, cJ, eJ] = JJ, WJ = -(0, nJ.i)(ZJ), PJ = -(0, nJ.i)(cJ), xJ = (0, nJ.i)(eJ), FJ = sJ.e.quaternionFromEulerZYX(WJ, PJ, xJ);
      return sJ.e.eulerYXZFromQuaternion(FJ)
    }
    iJ.LERP_MODE_SCHEMA_MAPPING = {
      linear: eJ.f.Linear,
      catmullrom: eJ.f.CatmullRomSpline
    };
    const IJ = 1 / 16;

    function wJ(JJ) {
      return [-JJ[0] * IJ, JJ[1] * IJ, JJ[2] * IJ]
    }

    function LJ(JJ) {
      const [ZJ, cJ, eJ] = JJ;
      return [ZJ >= 0 ? Math.PI - ZJ : -Math.PI - ZJ, AJ(cJ + Math.PI), AJ(eJ + Math.PI)]
    }

    function AJ(JJ) {
      return sJ.e.mod(JJ + Math.PI, 2 * Math.PI) - Math.PI
    }

    function bJ(JJ, ZJ) {
      return Math.abs(sJ.e.computeShortestRotation(JJ[0], ZJ[0])) + Math.abs(sJ.e.computeShortestRotation(JJ[1], ZJ[1])) + Math.abs(sJ.e.computeShortestRotation(JJ[2], ZJ[2]))
    }
    const EJ = new FJ
  },
  38643: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      c: () => nJ,
      f: () => eJ,
      i: () => sJ
    });
    let eJ = function(JJ) {
        return JJ[JJ.Linear = 0] = "Linear", JJ[JJ.CatmullRomSpline = 1] = "CatmullRomSpline", JJ
      }({}),
      sJ = function(JJ) {
        return JJ[JJ.NoLoop = 0] = "NoLoop", JJ[JJ.LoopOnLastFrame = 1] = "LoopOnLastFrame", JJ[JJ.HoldOnLastFrame = 2] = "HoldOnLastFrame", JJ
      }({}),
      nJ = function(JJ) {
        return JJ[JJ.Movement = 0] = "Movement", JJ[JJ.Action = 1] = "Action", JJ[JJ.Emote = 2] = "Emote", JJ[JJ.Custom = 3] = "Custom", JJ
      }({}),
      WJ = function(JJ) {
        return JJ[JJ.Start = 0] = "Start", JJ[JJ.Stop = 1] = "Stop", JJ
      }({})
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);