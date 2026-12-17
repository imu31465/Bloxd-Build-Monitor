export const id = 328;
export const ids = [328];
export const modules = {
  42150: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      d: () => pU,
      f: () => FU
    });
    const nU = 1024,
      FU = 16,
      OU = 36e4;
    class pU {
      constructor(UU) {
        this.boneCount = UU, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scale = new Float64Array(3 * UU).fill(1), this.touched = new Uint8Array(UU)
      }
      clampToLimits() {
        for (let UU = 0; UU < this.boneCount; UU++)
          if (0 !== this.touched[UU])
            for (let jU = 3 * UU; jU < 3 * UU + 3; jU++) {
              const UU = this.rotation[jU],
                eU = this.position[jU],
                pU = this.scale[jU];
              UU >= -36e4 && UU <= OU || (this.rotation[jU] = TU(UU, OU)), eU >= -1024 && eU <= nU || (this.position[jU] = TU(eU, nU)), pU >= -FU && pU <= FU || (this.scale[jU] = TU(pU, FU, 1))
            }
      }
      reset() {
        for (let UU = 0; UU < this.boneCount; UU++)
          if (0 !== this.touched[UU]) {
            this.touched[UU] = 0;
            for (let jU = 3 * UU; jU < 3 * UU + 3; jU++) this.rotation[jU] = 0, this.position[jU] = 0, this.scale[jU] = 1
          }
      }
    }
    class KU {
      constructor(UU) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * UU), this.position = new Float64Array(3 * UU), this.scaleDelta = new Float64Array(3 * UU), this.boneWeight = new Float64Array(UU), this.touched = new Uint8Array(UU), this.overrides = new Uint8Array(UU), this.touchedBones = new Int32Array(UU)
      }
      touch(UU, jU, eU) {
        0 === this.touched[UU] && (this.touched[UU] = 1, this.touchedBones[this.touchedCount++] = UU), this.boneWeight[UU] += jU, eU && (this.overrides[UU] = 1)
      }
      applyTo(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let FU = 0; FU < this.touchedCount; FU++) {
          const OU = this.touchedBones[FU],
            pU = this.boneWeight[OU];
          if (eU || 1 === this.overrides[OU]) {
            const eU = jU * Math.min(1, pU);
            for (let jU = 3 * OU; jU < 3 * OU + 3; jU++) UU.rotation[jU] += (this.rotation[jU] / pU - UU.rotation[jU]) * eU, UU.position[jU] += (this.position[jU] / pU - UU.position[jU]) * eU, UU.scale[jU] += (1 + this.scaleDelta[jU] / pU - UU.scale[jU]) * eU
          } else {
            const eU = nU && pU > 1 ? jU / pU : jU;
            for (let jU = 3 * OU; jU < 3 * OU + 3; jU++) UU.rotation[jU] += this.rotation[jU] * eU, UU.position[jU] += this.position[jU] * eU, UU.scale[jU] *= 1 + this.scaleDelta[jU] * eU
          }
          UU.touched[OU] = 1
        }
      }
      clear() {
        for (let UU = 0; UU < this.touchedCount; UU++) {
          const jU = this.touchedBones[UU];
          this.touched[jU] = 0, this.overrides[jU] = 0, this.boneWeight[jU] = 0;
          for (let UU = 3 * jU; UU < 3 * jU + 3; UU++) this.rotation[UU] = 0, this.position[UU] = 0, this.scaleDelta[UU] = 0
        }
        this.touchedCount = 0
      }
    }

    function TU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(UU) ? eU : Math.min(jU, Math.max(-jU, UU))
    }
  },
  42146: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      f: () => KU
    });
    var nU = eU(42159),
      FU = eU(474),
      OU = eU(2641),
      pU = eU(42150);

    function KU(UU) {
      if ("un" in UU) return cU.createAnimationScript(UU);
      return new qU(UU).createAnimationScript()
    }

    function TU(UU, jU, eU, FU) {
      const OU = UU.un <= 0 ? 1 : jU + eU * Math.max(0, FU) / UU.un;
      return UU.Jn === nU.j.LoopOnLastFrame ? OU % 1 : UU.Jn === nU.j.NoLoop && OU >= 1 ? null : Math.min(1, OU)
    }
    class wU {
      createAnimationScript(UU) {
        const {
          un: jU,
          loop: eU,
          Wn: nU
        } = UU;
        return {
          un: Math.round(jU),
          Jn: this.createLoopMode(null !== eU && void 0 !== eU && eU),
          Wn: this.createNodeSkeletonAnimationScript(null !== nU && void 0 !== nU ? nU : null)
        }
      }
      createLoopMode(UU) {
        switch (UU) {
          case !1:
            return nU.j.NoLoop;
          case !0:
            return nU.j.LoopOnLastFrame;
          case "hold-on-last-frame":
            return nU.j.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${UU}`)
      }
      createNodeSkeletonAnimationScript(UU) {
        if (null === UU) return null;
        const jU = {};
        for (const eU in UU) {
          const nU = UU[eU];
          jU[eU] = this.createNodeAnimationScript(nU)
        }
        return jU
      }
      createNodeAnimationScript(UU) {
        const {
          timeline: jU
        } = UU, eU = jU.filter((UU => Number.isFinite(UU.timeFraction)));
        return eU.sort(((UU, jU) => UU.timeFraction - jU.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(eU, "rotation", lU),
          position: this.createTimelineFromKeyframes(eU, "position", WU),
          scale: this.createTimelineFromKeyframes(eU, "scale", WU, zU)
        }
      }
      createTimelineFromKeyframes(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU => UU;
        const FU = [];
        for (const wU of UU) {
          const UU = wU[jU];
          if (UU) {
            const jU = this.createAnimationFrameWithoutPrecomputes(wU.timeFraction, UU, nU);
            uU(jU) && FU.push(jU)
          }
        }
        const OU = [];
        for (let wU = 0; wU < FU.length; wU++) {
          var pU, KU, TU;
          const UU = FU[wU],
            jU = null !== (pU = FU[wU - 1]) && void 0 !== pU ? pU : UU,
            nU = null !== (KU = FU[wU + 1]) && void 0 !== KU ? KU : UU,
            qU = null !== (TU = FU[wU + 2]) && void 0 !== TU ? TU : nU;
          OU.push({
            ...UU,
            ...eU(jU.post, jU.timeFraction, UU.post, UU.timeFraction, nU.pre, nU.timeFraction, qU.pre, qU.timeFraction)
          })
        }
        return OU
      }
      createAnimationFrameWithoutPrecomputes(UU, jU, eU) {
        let nU, FU, OU = null;
        var pU;
        if ("object" === typeof jU && "point" in jU) OU = null !== (pU = jU.tn) && void 0 !== pU ? pU : null, nU = jU.point, FU = jU.point;
        else if ("object" === typeof jU && "pre" in jU) {
          var KU;
          OU = null !== (KU = jU.tn) && void 0 !== KU ? KU : null, nU = jU.pre, FU = jU.post
        } else nU = jU, FU = jU;
        return {
          timeFraction: UU,
          tn: this.createLerpMode(OU),
          pre: eU(nU),
          post: eU(FU)
        }
      }
      createLerpMode(UU) {
        return null === UU ? nU.h.Linear : wU.LERP_MODE_SCHEMA_MAPPING[UU]
      }
    }
    wU.LERP_MODE_SCHEMA_MAPPING = {
      linear: nU.h.Linear,
      "catmull-rom-spline": nU.h.CatmullRomSpline
    };
    class qU {
      constructor(UU) {
        this.animationSchema = UU
      }
      createAnimationScript() {
        const {
          animation_length: UU,
          loop: jU,
          bones: eU
        } = this.animationSchema;
        return {
          un: Math.round(1e3 * UU),
          Jn: this.createLoopMode(null !== jU && void 0 !== jU && jU),
          Wn: this.createNodeSkeletonAnimationScript(null !== eU && void 0 !== eU ? eU : null)
        }
      }
      createLoopMode(UU) {
        switch (UU) {
          case !1:
            return nU.j.NoLoop;
          case !0:
            return nU.j.LoopOnLastFrame;
          case "hold_on_last_frame":
            return nU.j.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${UU}`)
      }
      createNodeSkeletonAnimationScript(UU) {
        if (null === UU) return null;
        const jU = {};
        for (const eU in UU) {
          const nU = UU[eU];
          jU[eU] = this.createNodeAnimationScript(nU)
        }
        return jU
      }
      createNodeAnimationScript(UU) {
        const {
          rotation: jU,
          position: eU,
          scale: nU
        } = UU;
        return {
          rotation: this.createAnimationTimeline(null !== jU && void 0 !== jU ? jU : null, tU, lU, !0),
          position: this.createAnimationTimeline(null !== eU && void 0 !== eU ? eU : null, DU, WU, !1),
          scale: this.createAnimationTimeline(null !== nU && void 0 !== nU ? nU : null, aU, WU, !1)
        }
      }
      createAnimationTimeline(UU, jU, eU, nU) {
        if (null === UU) return [];
        (Array.isArray(UU) || "number" === typeof UU) && (UU = {
          "0.0": UU
        });
        const FU = Object.entries(UU).map((UU => {
          let [eU, nU] = UU;
          const FU = Number(eU) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(FU, nU, jU)
        })).filter(uU);
        FU.sort(((UU, jU) => UU.timeFraction - jU.timeFraction)), nU && function(UU) {
          for (let jU = 1; jU < UU.length; jU++) {
            const eU = UU[jU - 1].post,
              nU = UU[jU],
              FU = RU(nU.pre),
              OU = RU(nU.post),
              pU = SU(eU, nU.pre);
            SU(eU, FU) < pU && (UU[jU] = {
              ...nU,
              pre: FU,
              post: OU
            })
          }
        }(FU);
        const OU = [];
        for (let wU = 0; wU < FU.length; wU++) {
          var pU, KU, TU;
          const UU = FU[wU],
            jU = null !== (pU = FU[wU - 1]) && void 0 !== pU ? pU : UU,
            nU = null !== (KU = FU[wU + 1]) && void 0 !== KU ? KU : UU,
            qU = null !== (TU = FU[wU + 2]) && void 0 !== TU ? TU : nU;
          OU.push({
            ...UU,
            ...eU(jU.post, jU.timeFraction, UU.post, UU.timeFraction, nU.pre, nU.timeFraction, qU.pre, qU.timeFraction)
          })
        }
        return OU
      }
      createAnimationFrameWithoutPrecomputes(UU, jU, eU) {
        let nU, FU, OU = null;
        if ("object" === typeof jU && "post" in jU) {
          var pU;
          OU = null !== (pU = jU.lerp_mode) && void 0 !== pU ? pU : null, FU = eU(jU.post), nU = void 0 !== jU.pre ? eU(jU.pre) : FU
        } else {
          const UU = eU(jU);
          FU = UU, nU = UU
        }
        return {
          timeFraction: UU,
          tn: this.createLerpMode(OU),
          pre: nU,
          post: FU
        }
      }
      createLerpMode(UU) {
        return null === UU ? nU.h.Linear : qU.LERP_MODE_SCHEMA_MAPPING[UU]
      }
    }

    function uU(UU) {
      return Number.isFinite(UU.timeFraction) && AU(UU.pre) && AU(UU.post)
    }

    function AU(UU) {
      return Number.isFinite(UU[0]) && Number.isFinite(UU[1]) && Number.isFinite(UU[2])
    }

    function lU(UU, jU, eU, nU, FU, OU, pU, KU) {
      const TU = OU - jU,
        wU = OU - nU,
        qU = KU - nU,
        uU = [null, null, null];
      for (let AU = 0; AU < uU.length; AU++) uU[AU] = JU(UU[AU], eU[AU], FU[AU], pU[AU], TU, qU);
      return {
        Hn: wU,
        Dn: uU
      }
    }

    function JU(UU, jU, eU, nU, OU, pU) {
      return {
        Ln: FU.e.computeShortestRotation(UU, eU) / OU,
        Sn: FU.e.computeShortestRotation(jU, nU) / pU,
        delta: FU.e.computeShortestRotation(jU, eU)
      }
    }

    function WU(UU, jU, eU, nU, FU, OU, pU, KU) {
      const TU = OU - jU,
        wU = OU - nU,
        qU = KU - nU,
        uU = [null, null, null];
      for (let AU = 0; AU < uU.length; AU++) uU[AU] = {
        Ln: (FU[AU] - UU[AU]) / TU,
        Sn: (pU[AU] - eU[AU]) / qU,
        delta: FU[AU] - eU[AU]
      };
      return {
        Hn: wU,
        Dn: uU
      }
    }

    function aU(UU) {
      return zU("number" === typeof UU ? [UU, UU, UU] : UU)
    }

    function zU(UU) {
      return [fU(UU[0]), fU(UU[1]), fU(UU[2])]
    }

    function fU(UU) {
      return Number.isFinite(UU) ? Math.min(pU.f, Math.max(-pU.f, UU)) : UU
    }

    function tU(UU) {
      const [jU, eU, nU] = UU, pU = -(0, OU.g)(jU), KU = -(0, OU.g)(eU), TU = (0, OU.g)(nU), wU = FU.e.quaternionFromEulerZYX(pU, KU, TU);
      return FU.e.eulerYXZFromQuaternion(wU)
    }
    qU.LERP_MODE_SCHEMA_MAPPING = {
      linear: nU.h.Linear,
      catmullrom: nU.h.CatmullRomSpline
    };
    const HU = 1 / 16;

    function DU(UU) {
      return [-UU[0] * HU, UU[1] * HU, UU[2] * HU]
    }

    function RU(UU) {
      const [jU, eU, nU] = UU;
      return [jU >= 0 ? Math.PI - jU : -Math.PI - jU, LU(eU + Math.PI), LU(nU + Math.PI)]
    }

    function LU(UU) {
      return FU.e.mod(UU + Math.PI, 2 * Math.PI) - Math.PI
    }

    function SU(UU, jU) {
      return Math.abs(FU.e.computeShortestRotation(UU[0], jU[0])) + Math.abs(FU.e.computeShortestRotation(UU[1], jU[1])) + Math.abs(FU.e.computeShortestRotation(UU[2], jU[2]))
    }
    const cU = new wU
  },
  42159: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => OU,
      h: () => nU,
      j: () => FU
    });
    let nU = function(UU) {
        return UU[UU.Linear = 0] = "Linear", UU[UU.CatmullRomSpline = 1] = "CatmullRomSpline", UU
      }({}),
      FU = function(UU) {
        return UU[UU.NoLoop = 0] = "NoLoop", UU[UU.LoopOnLastFrame = 1] = "LoopOnLastFrame", UU[UU.HoldOnLastFrame = 2] = "HoldOnLastFrame", UU
      }({}),
      OU = function(UU) {
        return UU[UU.Movement = 0] = "Movement", UU[UU.Action = 1] = "Action", UU[UU.Emote = 2] = "Emote", UU[UU.Custom = 3] = "Custom", UU
      }({}),
      pU = function(UU) {
        return UU[UU.Start = 0] = "Start", UU[UU.Stop = 1] = "Stop", UU
      }({})
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);