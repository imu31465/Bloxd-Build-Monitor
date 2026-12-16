export const id = 325;
export const ids = [325];
export const modules = {
  42155: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      h: () => EI,
      j: () => rI
    });
    const pI = 1024,
      rI = 16,
      mI = 36e4;
    class EI {
      constructor(II) {
        this.boneCount = II, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * II), this.position = new Float64Array(3 * II), this.scale = new Float64Array(3 * II).fill(1), this.touched = new Uint8Array(II)
      }
      clampToLimits() {
        for (let II = 0; II < this.boneCount; II++)
          if (0 !== this.touched[II])
            for (let JI = 3 * II; JI < 3 * II + 3; JI++) {
              const II = this.rotation[JI],
                iI = this.position[JI],
                EI = this.scale[JI];
              II >= -36e4 && II <= mI || (this.rotation[JI] = wI(II, mI)), iI >= -1024 && iI <= pI || (this.position[JI] = wI(iI, pI)), EI >= -rI && EI <= rI || (this.scale[JI] = wI(EI, rI, 1))
            }
      }
      reset() {
        for (let II = 0; II < this.boneCount; II++)
          if (0 !== this.touched[II]) {
            this.touched[II] = 0;
            for (let JI = 3 * II; JI < 3 * II + 3; JI++) this.rotation[JI] = 0, this.position[JI] = 0, this.scale[JI] = 1
          }
      }
    }
    class gI {
      constructor(II) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * II), this.position = new Float64Array(3 * II), this.scaleDelta = new Float64Array(3 * II), this.boneWeight = new Float64Array(II), this.touched = new Uint8Array(II), this.overrides = new Uint8Array(II), this.touchedBones = new Int32Array(II)
      }
      touch(II, JI, iI) {
        0 === this.touched[II] && (this.touched[II] = 1, this.touchedBones[this.touchedCount++] = II), this.boneWeight[II] += JI, iI && (this.overrides[II] = 1)
      }
      applyTo(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let rI = 0; rI < this.touchedCount; rI++) {
          const mI = this.touchedBones[rI],
            EI = this.boneWeight[mI];
          if (iI || 1 === this.overrides[mI]) {
            const iI = JI * Math.min(1, EI);
            for (let JI = 3 * mI; JI < 3 * mI + 3; JI++) II.rotation[JI] += (this.rotation[JI] / EI - II.rotation[JI]) * iI, II.position[JI] += (this.position[JI] / EI - II.position[JI]) * iI, II.scale[JI] += (1 + this.scaleDelta[JI] / EI - II.scale[JI]) * iI
          } else {
            const iI = pI && EI > 1 ? JI / EI : JI;
            for (let JI = 3 * mI; JI < 3 * mI + 3; JI++) II.rotation[JI] += this.rotation[JI] * iI, II.position[JI] += this.position[JI] * iI, II.scale[JI] *= 1 + this.scaleDelta[JI] * iI
          }
          II.touched[mI] = 1
        }
      }
      clear() {
        for (let II = 0; II < this.touchedCount; II++) {
          const JI = this.touchedBones[II];
          this.touched[JI] = 0, this.overrides[JI] = 0, this.boneWeight[JI] = 0;
          for (let II = 3 * JI; II < 3 * JI + 3; II++) this.rotation[II] = 0, this.position[II] = 0, this.scaleDelta[II] = 0
        }
        this.touchedCount = 0
      }
    }

    function wI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(II) ? iI : Math.min(JI, Math.max(-JI, II))
    }
  },
  42152: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      h: () => gI
    });
    var pI = iI(42159),
      rI = iI(468),
      mI = iI(2632),
      EI = iI(42155);

    function gI(II) {
      if ("Hi" in II) return nI.createAnimationScript(II);
      return new uI(II).createAnimationScript()
    }

    function wI(II, JI, iI, rI) {
      const mI = II.Hi <= 0 ? 1 : JI + iI * Math.max(0, rI) / II.Hi;
      return II.qi === pI.j.LoopOnLastFrame ? mI % 1 : II.qi === pI.j.NoLoop && mI >= 1 ? null : Math.min(1, mI)
    }
    class MI {
      createAnimationScript(II) {
        const {
          Hi: JI,
          loop: iI,
          Zi: pI
        } = II;
        return {
          Hi: Math.round(JI),
          qi: this.createLoopMode(null !== iI && void 0 !== iI && iI),
          Zi: this.createNodeSkeletonAnimationScript(null !== pI && void 0 !== pI ? pI : null)
        }
      }
      createLoopMode(II) {
        switch (II) {
          case !1:
            return pI.j.NoLoop;
          case !0:
            return pI.j.LoopOnLastFrame;
          case "hold-on-last-frame":
            return pI.j.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${II}`)
      }
      createNodeSkeletonAnimationScript(II) {
        if (null === II) return null;
        const JI = {};
        for (const iI in II) {
          const pI = II[iI];
          JI[iI] = this.createNodeAnimationScript(pI)
        }
        return JI
      }
      createNodeAnimationScript(II) {
        const {
          timeline: JI
        } = II, iI = JI.filter((II => Number.isFinite(II.timeFraction)));
        return iI.sort(((II, JI) => II.timeFraction - JI.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(iI, "rotation", eI),
          position: this.createTimelineFromKeyframes(iI, "position", DI),
          scale: this.createTimelineFromKeyframes(iI, "scale", DI, XI)
        }
      }
      createTimelineFromKeyframes(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II => II;
        const rI = [];
        for (const MI of II) {
          const II = MI[JI];
          if (II) {
            const JI = this.createAnimationFrameWithoutPrecomputes(MI.timeFraction, II, pI);
            xI(JI) && rI.push(JI)
          }
        }
        const mI = [];
        for (let MI = 0; MI < rI.length; MI++) {
          var EI, gI, wI;
          const II = rI[MI],
            JI = null !== (EI = rI[MI - 1]) && void 0 !== EI ? EI : II,
            pI = null !== (gI = rI[MI + 1]) && void 0 !== gI ? gI : II,
            uI = null !== (wI = rI[MI + 2]) && void 0 !== wI ? wI : pI;
          mI.push({
            ...II,
            ...iI(JI.post, JI.timeFraction, II.post, II.timeFraction, pI.pre, pI.timeFraction, uI.pre, uI.timeFraction)
          })
        }
        return mI
      }
      createAnimationFrameWithoutPrecomputes(II, JI, iI) {
        let pI, rI, mI = null;
        var EI;
        if ("object" === typeof JI && "point" in JI) mI = null !== (EI = JI.ci) && void 0 !== EI ? EI : null, pI = JI.point, rI = JI.point;
        else if ("object" === typeof JI && "pre" in JI) {
          var gI;
          mI = null !== (gI = JI.ci) && void 0 !== gI ? gI : null, pI = JI.pre, rI = JI.post
        } else pI = JI, rI = JI;
        return {
          timeFraction: II,
          ci: this.createLerpMode(mI),
          pre: iI(pI),
          post: iI(rI)
        }
      }
      createLerpMode(II) {
        return null === II ? pI.i.Linear : MI.LERP_MODE_SCHEMA_MAPPING[II]
      }
    }
    MI.LERP_MODE_SCHEMA_MAPPING = {
      linear: pI.i.Linear,
      "catmull-rom-spline": pI.i.CatmullRomSpline
    };
    class uI {
      constructor(II) {
        this.animationSchema = II
      }
      createAnimationScript() {
        const {
          animation_length: II,
          loop: JI,
          bones: iI
        } = this.animationSchema;
        return {
          Hi: Math.round(1e3 * II),
          qi: this.createLoopMode(null !== JI && void 0 !== JI && JI),
          Zi: this.createNodeSkeletonAnimationScript(null !== iI && void 0 !== iI ? iI : null)
        }
      }
      createLoopMode(II) {
        switch (II) {
          case !1:
            return pI.j.NoLoop;
          case !0:
            return pI.j.LoopOnLastFrame;
          case "hold_on_last_frame":
            return pI.j.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${II}`)
      }
      createNodeSkeletonAnimationScript(II) {
        if (null === II) return null;
        const JI = {};
        for (const iI in II) {
          const pI = II[iI];
          JI[iI] = this.createNodeAnimationScript(pI)
        }
        return JI
      }
      createNodeAnimationScript(II) {
        const {
          rotation: JI,
          position: iI,
          scale: pI
        } = II;
        return {
          rotation: this.createAnimationTimeline(null !== JI && void 0 !== JI ? JI : null, qI, eI, !0),
          position: this.createAnimationTimeline(null !== iI && void 0 !== iI ? iI : null, ZI, DI, !1),
          scale: this.createAnimationTimeline(null !== pI && void 0 !== pI ? pI : null, LI, DI, !1)
        }
      }
      createAnimationTimeline(II, JI, iI, pI) {
        if (null === II) return [];
        (Array.isArray(II) || "number" === typeof II) && (II = {
          "0.0": II
        });
        const rI = Object.entries(II).map((II => {
          let [iI, pI] = II;
          const rI = Number(iI) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(rI, pI, JI)
        })).filter(xI);
        rI.sort(((II, JI) => II.timeFraction - JI.timeFraction)), pI && function(II) {
          for (let JI = 1; JI < II.length; JI++) {
            const iI = II[JI - 1].post,
              pI = II[JI],
              rI = KI(pI.pre),
              mI = KI(pI.post),
              EI = cI(iI, pI.pre);
            cI(iI, rI) < EI && (II[JI] = {
              ...pI,
              pre: rI,
              post: mI
            })
          }
        }(rI);
        const mI = [];
        for (let MI = 0; MI < rI.length; MI++) {
          var EI, gI, wI;
          const II = rI[MI],
            JI = null !== (EI = rI[MI - 1]) && void 0 !== EI ? EI : II,
            pI = null !== (gI = rI[MI + 1]) && void 0 !== gI ? gI : II,
            uI = null !== (wI = rI[MI + 2]) && void 0 !== wI ? wI : pI;
          mI.push({
            ...II,
            ...iI(JI.post, JI.timeFraction, II.post, II.timeFraction, pI.pre, pI.timeFraction, uI.pre, uI.timeFraction)
          })
        }
        return mI
      }
      createAnimationFrameWithoutPrecomputes(II, JI, iI) {
        let pI, rI, mI = null;
        if ("object" === typeof JI && "post" in JI) {
          var EI;
          mI = null !== (EI = JI.lerp_mode) && void 0 !== EI ? EI : null, rI = iI(JI.post), pI = void 0 !== JI.pre ? iI(JI.pre) : rI
        } else {
          const II = iI(JI);
          rI = II, pI = II
        }
        return {
          timeFraction: II,
          ci: this.createLerpMode(mI),
          pre: pI,
          post: rI
        }
      }
      createLerpMode(II) {
        return null === II ? pI.i.Linear : uI.LERP_MODE_SCHEMA_MAPPING[II]
      }
    }

    function xI(II) {
      return Number.isFinite(II.timeFraction) && kI(II.pre) && kI(II.post)
    }

    function kI(II) {
      return Number.isFinite(II[0]) && Number.isFinite(II[1]) && Number.isFinite(II[2])
    }

    function eI(II, JI, iI, pI, rI, mI, EI, gI) {
      const wI = mI - JI,
        MI = mI - pI,
        uI = gI - pI,
        xI = [null, null, null];
      for (let kI = 0; kI < xI.length; kI++) xI[kI] = PI(II[kI], iI[kI], rI[kI], EI[kI], wI, uI);
      return {
        ni: MI,
        Ci: xI
      }
    }

    function PI(II, JI, iI, pI, mI, EI) {
      return {
        Ni: rI.d.computeShortestRotation(II, iI) / mI,
        Ai: rI.d.computeShortestRotation(JI, pI) / EI,
        delta: rI.d.computeShortestRotation(JI, iI)
      }
    }

    function DI(II, JI, iI, pI, rI, mI, EI, gI) {
      const wI = mI - JI,
        MI = mI - pI,
        uI = gI - pI,
        xI = [null, null, null];
      for (let kI = 0; kI < xI.length; kI++) xI[kI] = {
        Ni: (rI[kI] - II[kI]) / wI,
        Ai: (EI[kI] - iI[kI]) / uI,
        delta: rI[kI] - iI[kI]
      };
      return {
        ni: MI,
        Ci: xI
      }
    }

    function LI(II) {
      return XI("number" === typeof II ? [II, II, II] : II)
    }

    function XI(II) {
      return [HI(II[0]), HI(II[1]), HI(II[2])]
    }

    function HI(II) {
      return Number.isFinite(II) ? Math.min(EI.j, Math.max(-EI.j, II)) : II
    }

    function qI(II) {
      const [JI, iI, pI] = II, EI = -(0, mI.l)(JI), gI = -(0, mI.l)(iI), wI = (0, mI.l)(pI), MI = rI.d.quaternionFromEulerZYX(EI, gI, wI);
      return rI.d.eulerYXZFromQuaternion(MI)
    }
    uI.LERP_MODE_SCHEMA_MAPPING = {
      linear: pI.i.Linear,
      catmullrom: pI.i.CatmullRomSpline
    };
    const hI = 1 / 16;

    function ZI(II) {
      return [-II[0] * hI, II[1] * hI, II[2] * hI]
    }

    function KI(II) {
      const [JI, iI, pI] = II;
      return [JI >= 0 ? Math.PI - JI : -Math.PI - JI, yI(iI + Math.PI), yI(pI + Math.PI)]
    }

    function yI(II) {
      return rI.d.mod(II + Math.PI, 2 * Math.PI) - Math.PI
    }

    function cI(II, JI) {
      return Math.abs(rI.d.computeShortestRotation(II[0], JI[0])) + Math.abs(rI.d.computeShortestRotation(II[1], JI[1])) + Math.abs(rI.d.computeShortestRotation(II[2], JI[2]))
    }
    const nI = new MI
  },
  42159: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      h: () => mI,
      i: () => pI,
      j: () => rI
    });
    let pI = function(II) {
        return II[II.Linear = 0] = "Linear", II[II.CatmullRomSpline = 1] = "CatmullRomSpline", II
      }({}),
      rI = function(II) {
        return II[II.NoLoop = 0] = "NoLoop", II[II.LoopOnLastFrame = 1] = "LoopOnLastFrame", II[II.HoldOnLastFrame = 2] = "HoldOnLastFrame", II
      }({}),
      mI = function(II) {
        return II[II.Movement = 0] = "Movement", II[II.Action = 1] = "Action", II[II.Emote = 2] = "Emote", II[II.Custom = 3] = "Custom", II
      }({}),
      EI = function(II) {
        return II[II.Start = 0] = "Start", II[II.Stop = 1] = "Stop", II
      }({})
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);