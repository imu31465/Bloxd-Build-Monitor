export const id = 281;
export const ids = [281];
export const modules = {
  40032: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => IV,
      h: () => pV
    });
    const tV = 1024,
      pV = 16,
      fV = 36e4;
    class IV {
      constructor(VV) {
        this.boneCount = VV, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * VV), this.position = new Float64Array(3 * VV), this.scale = new Float64Array(3 * VV).fill(1), this.touched = new Uint8Array(VV)
      }
      clampToLimits() {
        for (let VV = 0; VV < this.boneCount; VV++)
          if (0 !== this.touched[VV])
            for (let XV = 3 * VV; XV < 3 * VV + 3; XV++) {
              const VV = this.rotation[XV],
                PV = this.position[XV],
                IV = this.scale[XV];
              VV >= -36e4 && VV <= fV || (this.rotation[XV] = gV(VV, fV)), PV >= -1024 && PV <= tV || (this.position[XV] = gV(PV, tV)), IV >= -pV && IV <= pV || (this.scale[XV] = gV(IV, pV, 1))
            }
      }
      reset() {
        for (let VV = 0; VV < this.boneCount; VV++)
          if (0 !== this.touched[VV]) {
            this.touched[VV] = 0;
            for (let XV = 3 * VV; XV < 3 * VV + 3; XV++) this.rotation[XV] = 0, this.position[XV] = 0, this.scale[XV] = 1
          }
      }
    }
    class SV {
      constructor(VV) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * VV), this.position = new Float64Array(3 * VV), this.scaleDelta = new Float64Array(3 * VV), this.boneWeight = new Float64Array(VV), this.touched = new Uint8Array(VV), this.overrides = new Uint8Array(VV), this.touchedBones = new Int32Array(VV)
      }
      touch(VV, XV, PV) {
        0 === this.touched[VV] && (this.touched[VV] = 1, this.touchedBones[this.touchedCount++] = VV), this.boneWeight[VV] += XV, PV && (this.overrides[VV] = 1)
      }
      applyTo(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let pV = 0; pV < this.touchedCount; pV++) {
          const fV = this.touchedBones[pV],
            IV = this.boneWeight[fV];
          if (PV || 1 === this.overrides[fV]) {
            const PV = XV * Math.min(1, IV);
            for (let XV = 3 * fV; XV < 3 * fV + 3; XV++) VV.rotation[XV] += (this.rotation[XV] / IV - VV.rotation[XV]) * PV, VV.position[XV] += (this.position[XV] / IV - VV.position[XV]) * PV, VV.scale[XV] += (1 + this.scaleDelta[XV] / IV - VV.scale[XV]) * PV
          } else {
            const PV = tV && IV > 1 ? XV / IV : XV;
            for (let XV = 3 * fV; XV < 3 * fV + 3; XV++) VV.rotation[XV] += this.rotation[XV] * PV, VV.position[XV] += this.position[XV] * PV, VV.scale[XV] *= 1 + this.scaleDelta[XV] * PV
          }
          VV.touched[fV] = 1
        }
      }
      clear() {
        for (let VV = 0; VV < this.touchedCount; VV++) {
          const XV = this.touchedBones[VV];
          this.touched[XV] = 0, this.overrides[XV] = 0, this.boneWeight[XV] = 0;
          for (let VV = 3 * XV; VV < 3 * XV + 3; VV++) this.rotation[VV] = 0, this.position[VV] = 0, this.scaleDelta[VV] = 0
        }
        this.touchedCount = 0
      }
    }

    function gV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(VV) ? PV : Math.min(XV, Math.max(-XV, VV))
    }
  },
  40026: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      h: () => SV
    });
    var tV = PV(40021),
      pV = PV(411),
      fV = PV(2263),
      IV = PV(40032);

    function SV(VV) {
      if ("Mf" in VV) return OV.createAnimationScript(VV);
      return new ZV(VV).createAnimationScript()
    }

    function gV(VV, XV, PV, pV) {
      const fV = VV.Mf <= 0 ? 1 : XV + PV * Math.max(0, pV) / VV.Mf;
      return VV.Af === tV.l.LoopOnLastFrame ? fV % 1 : VV.Af === tV.l.NoLoop && fV >= 1 ? null : Math.min(1, fV)
    }
    class jV {
      createAnimationScript(VV) {
        const {
          Mf: XV,
          loop: PV,
          yf: tV
        } = VV;
        return {
          Mf: Math.round(XV),
          Af: this.createLoopMode(null !== PV && void 0 !== PV && PV),
          yf: this.createNodeSkeletonAnimationScript(null !== tV && void 0 !== tV ? tV : null)
        }
      }
      createLoopMode(VV) {
        switch (VV) {
          case !1:
            return tV.l.NoLoop;
          case !0:
            return tV.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return tV.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${VV}`)
      }
      createNodeSkeletonAnimationScript(VV) {
        if (null === VV) return null;
        const XV = {};
        for (const PV in VV) {
          const tV = VV[PV];
          XV[PV] = this.createNodeAnimationScript(tV)
        }
        return XV
      }
      createNodeAnimationScript(VV) {
        const {
          timeline: XV
        } = VV, PV = XV.filter((VV => Number.isFinite(VV.timeFraction)));
        return PV.sort(((VV, XV) => VV.timeFraction - XV.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(PV, "rotation", kV),
          position: this.createTimelineFromKeyframes(PV, "position", TV),
          scale: this.createTimelineFromKeyframes(PV, "scale", TV, nV)
        }
      }
      createTimelineFromKeyframes(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV => VV;
        const pV = [];
        for (const jV of VV) {
          const VV = jV[XV];
          if (VV) {
            const XV = this.createAnimationFrameWithoutPrecomputes(jV.timeFraction, VV, tV);
            cV(XV) && pV.push(XV)
          }
        }
        const fV = [];
        for (let jV = 0; jV < pV.length; jV++) {
          var IV, SV, gV;
          const VV = pV[jV],
            XV = null !== (IV = pV[jV - 1]) && void 0 !== IV ? IV : VV,
            tV = null !== (SV = pV[jV + 1]) && void 0 !== SV ? SV : VV,
            ZV = null !== (gV = pV[jV + 2]) && void 0 !== gV ? gV : tV;
          fV.push({
            ...VV,
            ...PV(XV.post, XV.timeFraction, VV.post, VV.timeFraction, tV.pre, tV.timeFraction, ZV.pre, ZV.timeFraction)
          })
        }
        return fV
      }
      createAnimationFrameWithoutPrecomputes(VV, XV, PV) {
        let tV, pV, fV = null;
        var IV;
        if ("object" === typeof XV && "point" in XV) fV = null !== (IV = XV.VI) && void 0 !== IV ? IV : null, tV = XV.point, pV = XV.point;
        else if ("object" === typeof XV && "pre" in XV) {
          var SV;
          fV = null !== (SV = XV.VI) && void 0 !== SV ? SV : null, tV = XV.pre, pV = XV.post
        } else tV = XV, pV = XV;
        return {
          timeFraction: VV,
          VI: this.createLerpMode(fV),
          pre: PV(tV),
          post: PV(pV)
        }
      }
      createLerpMode(VV) {
        return null === VV ? tV.h.Linear : jV.LERP_MODE_SCHEMA_MAPPING[VV]
      }
    }
    jV.LERP_MODE_SCHEMA_MAPPING = {
      linear: tV.h.Linear,
      "catmull-rom-spline": tV.h.CatmullRomSpline
    };
    class ZV {
      constructor(VV) {
        this.animationSchema = VV
      }
      createAnimationScript() {
        const {
          animation_length: VV,
          loop: XV,
          bones: PV
        } = this.animationSchema;
        return {
          Mf: Math.round(1e3 * VV),
          Af: this.createLoopMode(null !== XV && void 0 !== XV && XV),
          yf: this.createNodeSkeletonAnimationScript(null !== PV && void 0 !== PV ? PV : null)
        }
      }
      createLoopMode(VV) {
        switch (VV) {
          case !1:
            return tV.l.NoLoop;
          case !0:
            return tV.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return tV.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${VV}`)
      }
      createNodeSkeletonAnimationScript(VV) {
        if (null === VV) return null;
        const XV = {};
        for (const PV in VV) {
          const tV = VV[PV];
          XV[PV] = this.createNodeAnimationScript(tV)
        }
        return XV
      }
      createNodeAnimationScript(VV) {
        const {
          rotation: XV,
          position: PV,
          scale: tV
        } = VV;
        return {
          rotation: this.createAnimationTimeline(null !== XV && void 0 !== XV ? XV : null, sV, kV, !0),
          position: this.createAnimationTimeline(null !== PV && void 0 !== PV ? PV : null, UV, TV, !1),
          scale: this.createAnimationTimeline(null !== tV && void 0 !== tV ? tV : null, wV, TV, !1)
        }
      }
      createAnimationTimeline(VV, XV, PV, tV) {
        if (null === VV) return [];
        (Array.isArray(VV) || "number" === typeof VV) && (VV = {
          "0.0": VV
        });
        const pV = Object.entries(VV).map((VV => {
          let [PV, tV] = VV;
          const pV = Number(PV) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(pV, tV, XV)
        })).filter(cV);
        pV.sort(((VV, XV) => VV.timeFraction - XV.timeFraction)), tV && function(VV) {
          for (let XV = 1; XV < VV.length; XV++) {
            const PV = VV[XV - 1].post,
              tV = VV[XV],
              pV = CV(tV.pre),
              fV = CV(tV.post),
              IV = EV(PV, tV.pre);
            EV(PV, pV) < IV && (VV[XV] = {
              ...tV,
              pre: pV,
              post: fV
            })
          }
        }(pV);
        const fV = [];
        for (let jV = 0; jV < pV.length; jV++) {
          var IV, SV, gV;
          const VV = pV[jV],
            XV = null !== (IV = pV[jV - 1]) && void 0 !== IV ? IV : VV,
            tV = null !== (SV = pV[jV + 1]) && void 0 !== SV ? SV : VV,
            ZV = null !== (gV = pV[jV + 2]) && void 0 !== gV ? gV : tV;
          fV.push({
            ...VV,
            ...PV(XV.post, XV.timeFraction, VV.post, VV.timeFraction, tV.pre, tV.timeFraction, ZV.pre, ZV.timeFraction)
          })
        }
        return fV
      }
      createAnimationFrameWithoutPrecomputes(VV, XV, PV) {
        let tV, pV, fV = null;
        if ("object" === typeof XV && "post" in XV) {
          var IV;
          fV = null !== (IV = XV.lerp_mode) && void 0 !== IV ? IV : null, pV = PV(XV.post), tV = void 0 !== XV.pre ? PV(XV.pre) : pV
        } else {
          const VV = PV(XV);
          pV = VV, tV = VV
        }
        return {
          timeFraction: VV,
          VI: this.createLerpMode(fV),
          pre: tV,
          post: pV
        }
      }
      createLerpMode(VV) {
        return null === VV ? tV.h.Linear : ZV.LERP_MODE_SCHEMA_MAPPING[VV]
      }
    }

    function cV(VV) {
      return Number.isFinite(VV.timeFraction) && bV(VV.pre) && bV(VV.post)
    }

    function bV(VV) {
      return Number.isFinite(VV[0]) && Number.isFinite(VV[1]) && Number.isFinite(VV[2])
    }

    function kV(VV, XV, PV, tV, pV, fV, IV, SV) {
      const gV = fV - XV,
        jV = fV - tV,
        ZV = SV - tV,
        cV = [null, null, null];
      for (let bV = 0; bV < cV.length; bV++) cV[bV] = LV(VV[bV], PV[bV], pV[bV], IV[bV], gV, ZV);
      return {
        XI: jV,
        tI: cV
      }
    }

    function LV(VV, XV, PV, tV, fV, IV) {
      return {
        fI: pV.e.computeShortestRotation(VV, PV) / fV,
        II: pV.e.computeShortestRotation(XV, tV) / IV,
        delta: pV.e.computeShortestRotation(XV, PV)
      }
    }

    function TV(VV, XV, PV, tV, pV, fV, IV, SV) {
      const gV = fV - XV,
        jV = fV - tV,
        ZV = SV - tV,
        cV = [null, null, null];
      for (let bV = 0; bV < cV.length; bV++) cV[bV] = {
        fI: (pV[bV] - VV[bV]) / gV,
        II: (IV[bV] - PV[bV]) / ZV,
        delta: pV[bV] - PV[bV]
      };
      return {
        XI: jV,
        tI: cV
      }
    }

    function wV(VV) {
      return nV("number" === typeof VV ? [VV, VV, VV] : VV)
    }

    function nV(VV) {
      return [eV(VV[0]), eV(VV[1]), eV(VV[2])]
    }

    function eV(VV) {
      return Number.isFinite(VV) ? Math.min(IV.h, Math.max(-IV.h, VV)) : VV
    }

    function sV(VV) {
      const [XV, PV, tV] = VV, IV = -(0, fV.k)(XV), SV = -(0, fV.k)(PV), gV = (0, fV.k)(tV), jV = pV.e.quaternionFromEulerZYX(IV, SV, gV);
      return pV.e.eulerYXZFromQuaternion(jV)
    }
    ZV.LERP_MODE_SCHEMA_MAPPING = {
      linear: tV.h.Linear,
      catmullrom: tV.h.CatmullRomSpline
    };
    const YV = 1 / 16;

    function UV(VV) {
      return [-VV[0] * YV, VV[1] * YV, VV[2] * YV]
    }

    function CV(VV) {
      const [XV, PV, tV] = VV;
      return [XV >= 0 ? Math.PI - XV : -Math.PI - XV, lV(PV + Math.PI), lV(tV + Math.PI)]
    }

    function lV(VV) {
      return pV.e.mod(VV + Math.PI, 2 * Math.PI) - Math.PI
    }

    function EV(VV, XV) {
      return Math.abs(pV.e.computeShortestRotation(VV[0], XV[0])) + Math.abs(pV.e.computeShortestRotation(VV[1], XV[1])) + Math.abs(pV.e.computeShortestRotation(VV[2], XV[2]))
    }
    const OV = new jV
  },
  40021: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      g: () => fV,
      h: () => tV,
      l: () => pV
    });
    let tV = function(VV) {
        return VV[VV.Linear = 0] = "Linear", VV[VV.CatmullRomSpline = 1] = "CatmullRomSpline", VV
      }({}),
      pV = function(VV) {
        return VV[VV.NoLoop = 0] = "NoLoop", VV[VV.LoopOnLastFrame = 1] = "LoopOnLastFrame", VV[VV.HoldOnLastFrame = 2] = "HoldOnLastFrame", VV
      }({}),
      fV = function(VV) {
        return VV[VV.Movement = 0] = "Movement", VV[VV.Action = 1] = "Action", VV[VV.Emote = 2] = "Emote", VV[VV.Custom = 3] = "Custom", VV
      }({}),
      IV = function(VV) {
        return VV[VV.Start = 0] = "Start", VV[VV.Stop = 1] = "Stop", VV
      }({})
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);