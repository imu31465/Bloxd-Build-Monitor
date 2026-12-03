export const id = 294;
export const ids = [294];
export const modules = {
  40470: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => pU,
      k: () => aU
    });
    const tU = 1024,
      aU = 16,
      gU = 36e4;
    class pU {
      constructor(UU) {
        this.boneCount = UU, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scale = new Float64Array(3 * UU).fill(1), this.touched = new Uint8Array(UU)
      }
      clampToLimits() {
        for (let UU = 0; UU < this.boneCount; UU++)
          if (0 !== this.touched[UU])
            for (let uU = 3 * UU; uU < 3 * UU + 3; uU++) {
              const UU = this.rotation[uU],
                FU = this.position[uU],
                pU = this.scale[uU];
              UU >= -36e4 && UU <= gU || (this.rotation[uU] = NU(UU, gU)), FU >= -1024 && FU <= tU || (this.position[uU] = NU(FU, tU)), pU >= -aU && pU <= aU || (this.scale[uU] = NU(pU, aU, 1))
            }
      }
      reset() {
        for (let UU = 0; UU < this.boneCount; UU++)
          if (0 !== this.touched[UU]) {
            this.touched[UU] = 0;
            for (let uU = 3 * UU; uU < 3 * UU + 3; uU++) this.rotation[uU] = 0, this.position[uU] = 0, this.scale[uU] = 1
          }
      }
    }
    class nU {
      constructor(UU) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scaleDelta = new Float64Array(3 * UU), this.boneWeight = new Float64Array(UU), this.touched = new Uint8Array(UU), this.overrides = new Uint8Array(UU), this.touchedBones = new Int32Array(UU)
      }
      touch(UU, uU, FU) {
        0 === this.touched[UU] && (this.touched[UU] = 1, this.touchedBones[this.touchedCount++] = UU), this.boneWeight[UU] += uU, FU && (this.overrides[UU] = 1)
      }
      applyTo(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let aU = 0; aU < this.touchedCount; aU++) {
          const gU = this.touchedBones[aU],
            pU = this.boneWeight[gU];
          if (FU || 1 === this.overrides[gU]) {
            const FU = uU * Math.min(1, pU);
            for (let uU = 3 * gU; uU < 3 * gU + 3; uU++) UU.rotation[uU] += (this.rotation[uU] / pU - UU.rotation[uU]) * FU, UU.position[uU] += (this.position[uU] / pU - UU.position[uU]) * FU, UU.scale[uU] += (1 + this.scaleDelta[uU] / pU - UU.scale[uU]) * FU
          } else {
            const FU = tU && pU > 1 ? uU / pU : uU;
            for (let uU = 3 * gU; uU < 3 * gU + 3; uU++) UU.rotation[uU] += this.rotation[uU] * FU, UU.position[uU] += this.position[uU] * FU, UU.scale[uU] *= 1 + this.scaleDelta[uU] * FU
          }
          UU.touched[gU] = 1
        }
      }
      clear() {
        for (let UU = 0; UU < this.touchedCount; UU++) {
          const uU = this.touchedBones[UU];
          this.touched[uU] = 0, this.overrides[uU] = 0, this.boneWeight[uU] = 0;
          for (let UU = 3 * uU; UU < 3 * uU + 3; UU++) this.rotation[UU] = 0, this.position[UU] = 0, this.scaleDelta[UU] = 0
        }
        this.touchedCount = 0
      }
    }

    function NU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(UU) ? FU : Math.min(uU, Math.max(-uU, UU))
    }
  },
  40463: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      g: () => nU
    });
    var tU = FU(40453),
      aU = FU(384),
      gU = FU(2358),
      pU = FU(40470);

    function nU(UU) {
      if ("QU" in UU) return hU.createAnimationScript(UU);
      return new AU(UU).createAnimationScript()
    }

    function NU(UU, uU, FU, aU) {
      const gU = UU.QU <= 0 ? 1 : uU + FU * Math.max(0, aU) / UU.QU;
      return UU.rU === tU.h.LoopOnLastFrame ? gU % 1 : UU.rU === tU.h.NoLoop && gU >= 1 ? null : Math.min(1, gU)
    }
    class dU {
      createAnimationScript(UU) {
        const {
          QU: uU,
          loop: FU,
          IU: tU
        } = UU;
        return {
          QU: Math.round(uU),
          rU: this.createLoopMode(null !== FU && void 0 !== FU && FU),
          IU: this.createNodeSkeletonAnimationScript(null !== tU && void 0 !== tU ? tU : null)
        }
      }
      createLoopMode(UU) {
        switch (UU) {
          case !1:
            return tU.h.NoLoop;
          case !0:
            return tU.h.LoopOnLastFrame;
          case "hold-on-last-frame":
            return tU.h.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${UU}`)
      }
      createNodeSkeletonAnimationScript(UU) {
        if (null === UU) return null;
        const uU = {};
        for (const FU in UU) {
          const tU = UU[FU];
          uU[FU] = this.createNodeAnimationScript(tU)
        }
        return uU
      }
      createNodeAnimationScript(UU) {
        const {
          timeline: uU
        } = UU, FU = uU.filter((UU => Number.isFinite(UU.timeFraction)));
        return FU.sort(((UU, uU) => UU.timeFraction - uU.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(FU, "rotation", KU),
          position: this.createTimelineFromKeyframes(FU, "position", LU),
          scale: this.createTimelineFromKeyframes(FU, "scale", LU, bU)
        }
      }
      createTimelineFromKeyframes(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU;
        const aU = [];
        for (const dU of UU) {
          const UU = dU[uU];
          if (UU) {
            const uU = this.createAnimationFrameWithoutPrecomputes(dU.timeFraction, UU, tU);
            oU(uU) && aU.push(uU)
          }
        }
        const gU = [];
        for (let dU = 0; dU < aU.length; dU++) {
          var pU, nU, NU;
          const UU = aU[dU],
            uU = null !== (pU = aU[dU - 1]) && void 0 !== pU ? pU : UU,
            tU = null !== (nU = aU[dU + 1]) && void 0 !== nU ? nU : UU,
            AU = null !== (NU = aU[dU + 2]) && void 0 !== NU ? NU : tU;
          gU.push({
            ...UU,
            ...FU(uU.post, uU.timeFraction, UU.post, UU.timeFraction, tU.pre, tU.timeFraction, AU.pre, AU.timeFraction)
          })
        }
        return gU
      }
      createAnimationFrameWithoutPrecomputes(UU, uU, FU) {
        let tU, aU, gU = null;
        var pU;
        if ("object" === typeof uU && "point" in uU) gU = null !== (pU = uU.MU) && void 0 !== pU ? pU : null, tU = uU.point, aU = uU.point;
        else if ("object" === typeof uU && "pre" in uU) {
          var nU;
          gU = null !== (nU = uU.MU) && void 0 !== nU ? nU : null, tU = uU.pre, aU = uU.post
        } else tU = uU, aU = uU;
        return {
          timeFraction: UU,
          MU: this.createLerpMode(gU),
          pre: FU(tU),
          post: FU(aU)
        }
      }
      createLerpMode(UU) {
        return null === UU ? tU.e.Linear : dU.LERP_MODE_SCHEMA_MAPPING[UU]
      }
    }
    dU.LERP_MODE_SCHEMA_MAPPING = {
      linear: tU.e.Linear,
      "catmull-rom-spline": tU.e.CatmullRomSpline
    };
    class AU {
      constructor(UU) {
        this.animationSchema = UU
      }
      createAnimationScript() {
        const {
          animation_length: UU,
          loop: uU,
          bones: FU
        } = this.animationSchema;
        return {
          QU: Math.round(1e3 * UU),
          rU: this.createLoopMode(null !== uU && void 0 !== uU && uU),
          IU: this.createNodeSkeletonAnimationScript(null !== FU && void 0 !== FU ? FU : null)
        }
      }
      createLoopMode(UU) {
        switch (UU) {
          case !1:
            return tU.h.NoLoop;
          case !0:
            return tU.h.LoopOnLastFrame;
          case "hold_on_last_frame":
            return tU.h.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${UU}`)
      }
      createNodeSkeletonAnimationScript(UU) {
        if (null === UU) return null;
        const uU = {};
        for (const FU in UU) {
          const tU = UU[FU];
          uU[FU] = this.createNodeAnimationScript(tU)
        }
        return uU
      }
      createNodeAnimationScript(UU) {
        const {
          rotation: uU,
          position: FU,
          scale: tU
        } = UU;
        return {
          rotation: this.createAnimationTimeline(null !== uU && void 0 !== uU ? uU : null, CU, KU, !0),
          position: this.createAnimationTimeline(null !== FU && void 0 !== FU ? FU : null, iU, LU, !1),
          scale: this.createAnimationTimeline(null !== tU && void 0 !== tU ? tU : null, eU, LU, !1)
        }
      }
      createAnimationTimeline(UU, uU, FU, tU) {
        if (null === UU) return [];
        (Array.isArray(UU) || "number" === typeof UU) && (UU = {
          "0.0": UU
        });
        const aU = Object.entries(UU).map((UU => {
          let [FU, tU] = UU;
          const aU = Number(FU) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(aU, tU, uU)
        })).filter(oU);
        aU.sort(((UU, uU) => UU.timeFraction - uU.timeFraction)), tU && function(UU) {
          for (let uU = 1; uU < UU.length; uU++) {
            const FU = UU[uU - 1].post,
              tU = UU[uU],
              aU = sU(tU.pre),
              gU = sU(tU.post),
              pU = PU(FU, tU.pre);
            PU(FU, aU) < pU && (UU[uU] = {
              ...tU,
              pre: aU,
              post: gU
            })
          }
        }(aU);
        const gU = [];
        for (let dU = 0; dU < aU.length; dU++) {
          var pU, nU, NU;
          const UU = aU[dU],
            uU = null !== (pU = aU[dU - 1]) && void 0 !== pU ? pU : UU,
            tU = null !== (nU = aU[dU + 1]) && void 0 !== nU ? nU : UU,
            AU = null !== (NU = aU[dU + 2]) && void 0 !== NU ? NU : tU;
          gU.push({
            ...UU,
            ...FU(uU.post, uU.timeFraction, UU.post, UU.timeFraction, tU.pre, tU.timeFraction, AU.pre, AU.timeFraction)
          })
        }
        return gU
      }
      createAnimationFrameWithoutPrecomputes(UU, uU, FU) {
        let tU, aU, gU = null;
        if ("object" === typeof uU && "post" in uU) {
          var pU;
          gU = null !== (pU = uU.lerp_mode) && void 0 !== pU ? pU : null, aU = FU(uU.post), tU = void 0 !== uU.pre ? FU(uU.pre) : aU
        } else {
          const UU = FU(uU);
          aU = UU, tU = UU
        }
        return {
          timeFraction: UU,
          MU: this.createLerpMode(gU),
          pre: tU,
          post: aU
        }
      }
      createLerpMode(UU) {
        return null === UU ? tU.e.Linear : AU.LERP_MODE_SCHEMA_MAPPING[UU]
      }
    }

    function oU(UU) {
      return Number.isFinite(UU.timeFraction) && WU(UU.pre) && WU(UU.post)
    }

    function WU(UU) {
      return Number.isFinite(UU[0]) && Number.isFinite(UU[1]) && Number.isFinite(UU[2])
    }

    function KU(UU, uU, FU, tU, aU, gU, pU, nU) {
      const NU = gU - uU,
        dU = gU - tU,
        AU = nU - tU,
        oU = [null, null, null];
      for (let WU = 0; WU < oU.length; WU++) oU[WU] = xU(UU[WU], FU[WU], aU[WU], pU[WU], NU, AU);
      return {
        XU: dU,
        RU: oU
      }
    }

    function xU(UU, uU, FU, tU, gU, pU) {
      return {
        lU: aU.c.computeShortestRotation(UU, FU) / gU,
        OU: aU.c.computeShortestRotation(uU, tU) / pU,
        delta: aU.c.computeShortestRotation(uU, FU)
      }
    }

    function LU(UU, uU, FU, tU, aU, gU, pU, nU) {
      const NU = gU - uU,
        dU = gU - tU,
        AU = nU - tU,
        oU = [null, null, null];
      for (let WU = 0; WU < oU.length; WU++) oU[WU] = {
        lU: (aU[WU] - UU[WU]) / NU,
        OU: (pU[WU] - FU[WU]) / AU,
        delta: aU[WU] - FU[WU]
      };
      return {
        XU: dU,
        RU: oU
      }
    }

    function eU(UU) {
      return bU("number" === typeof UU ? [UU, UU, UU] : UU)
    }

    function bU(UU) {
      return [qU(UU[0]), qU(UU[1]), qU(UU[2])]
    }

    function qU(UU) {
      return Number.isFinite(UU) ? Math.min(pU.k, Math.max(-pU.k, UU)) : UU
    }

    function CU(UU) {
      const [uU, FU, tU] = UU, pU = -(0, gU.p)(uU), nU = -(0, gU.p)(FU), NU = (0, gU.p)(tU), dU = aU.c.quaternionFromEulerZYX(pU, nU, NU);
      return aU.c.eulerYXZFromQuaternion(dU)
    }
    AU.LERP_MODE_SCHEMA_MAPPING = {
      linear: tU.e.Linear,
      catmullrom: tU.e.CatmullRomSpline
    };
    const vU = 1 / 16;

    function iU(UU) {
      return [-UU[0] * vU, UU[1] * vU, UU[2] * vU]
    }

    function sU(UU) {
      const [uU, FU, tU] = UU;
      return [uU >= 0 ? Math.PI - uU : -Math.PI - uU, GU(FU + Math.PI), GU(tU + Math.PI)]
    }

    function GU(UU) {
      return aU.c.mod(UU + Math.PI, 2 * Math.PI) - Math.PI
    }

    function PU(UU, uU) {
      return Math.abs(aU.c.computeShortestRotation(UU[0], uU[0])) + Math.abs(aU.c.computeShortestRotation(UU[1], uU[1])) + Math.abs(aU.c.computeShortestRotation(UU[2], uU[2]))
    }
    const hU = new dU
  },
  40453: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      d: () => gU,
      e: () => tU,
      h: () => aU
    });
    let tU = function(UU) {
        return UU[UU.Linear = 0] = "Linear", UU[UU.CatmullRomSpline = 1] = "CatmullRomSpline", UU
      }({}),
      aU = function(UU) {
        return UU[UU.NoLoop = 0] = "NoLoop", UU[UU.LoopOnLastFrame = 1] = "LoopOnLastFrame", UU[UU.HoldOnLastFrame = 2] = "HoldOnLastFrame", UU
      }({}),
      gU = function(UU) {
        return UU[UU.Movement = 0] = "Movement", UU[UU.Action = 1] = "Action", UU[UU.Emote = 2] = "Emote", UU[UU.Custom = 3] = "Custom", UU
      }({}),
      pU = function(UU) {
        return UU[UU.Start = 0] = "Start", UU[UU.Stop = 1] = "Stop", UU
      }({})
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);