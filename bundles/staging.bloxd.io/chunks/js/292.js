export const id = 292;
export const ids = [292];
export const modules = {
  40480: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      h: () => uN,
      k: () => ON
    });
    const tN = 1024,
      ON = 16,
      VN = 36e4;
    class uN {
      constructor(NN) {
        this.boneCount = NN, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * NN), this.position = new Float64Array(3 * NN), this.scale = new Float64Array(3 * NN).fill(1), this.touched = new Uint8Array(NN)
      }
      clampToLimits() {
        for (let NN = 0; NN < this.boneCount; NN++)
          if (0 !== this.touched[NN])
            for (let nN = 3 * NN; nN < 3 * NN + 3; nN++) {
              const NN = this.rotation[nN],
                eN = this.position[nN],
                uN = this.scale[nN];
              NN >= -36e4 && NN <= VN || (this.rotation[nN] = HN(NN, VN)), eN >= -1024 && eN <= tN || (this.position[nN] = HN(eN, tN)), uN >= -ON && uN <= ON || (this.scale[nN] = HN(uN, ON, 1))
            }
      }
      reset() {
        for (let NN = 0; NN < this.boneCount; NN++)
          if (0 !== this.touched[NN]) {
            this.touched[NN] = 0;
            for (let nN = 3 * NN; nN < 3 * NN + 3; nN++) this.rotation[nN] = 0, this.position[nN] = 0, this.scale[nN] = 1
          }
      }
    }
    class KN {
      constructor(NN) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * NN), this.position = new Float64Array(3 * NN), this.scaleDelta = new Float64Array(3 * NN), this.boneWeight = new Float64Array(NN), this.touched = new Uint8Array(NN), this.overrides = new Uint8Array(NN), this.touchedBones = new Int32Array(NN)
      }
      touch(NN, nN, eN) {
        0 === this.touched[NN] && (this.touched[NN] = 1, this.touchedBones[this.touchedCount++] = NN), this.boneWeight[NN] += nN, eN && (this.overrides[NN] = 1)
      }
      applyTo(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let ON = 0; ON < this.touchedCount; ON++) {
          const VN = this.touchedBones[ON],
            uN = this.boneWeight[VN];
          if (eN || 1 === this.overrides[VN]) {
            const eN = nN * Math.min(1, uN);
            for (let nN = 3 * VN; nN < 3 * VN + 3; nN++) NN.rotation[nN] += (this.rotation[nN] / uN - NN.rotation[nN]) * eN, NN.position[nN] += (this.position[nN] / uN - NN.position[nN]) * eN, NN.scale[nN] += (1 + this.scaleDelta[nN] / uN - NN.scale[nN]) * eN
          } else {
            const eN = tN && uN > 1 ? nN / uN : nN;
            for (let nN = 3 * VN; nN < 3 * VN + 3; nN++) NN.rotation[nN] += this.rotation[nN] * eN, NN.position[nN] += this.position[nN] * eN, NN.scale[nN] *= 1 + this.scaleDelta[nN] * eN
          }
          NN.touched[VN] = 1
        }
      }
      clear() {
        for (let NN = 0; NN < this.touchedCount; NN++) {
          const nN = this.touchedBones[NN];
          this.touched[nN] = 0, this.overrides[nN] = 0, this.boneWeight[nN] = 0;
          for (let NN = 3 * nN; NN < 3 * nN + 3; NN++) this.rotation[NN] = 0, this.position[NN] = 0, this.scaleDelta[NN] = 0
        }
        this.touchedCount = 0
      }
    }

    function HN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(NN) ? eN : Math.min(nN, Math.max(-nN, NN))
    }
  },
  40475: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      d: () => KN
    });
    var tN = eN(40486),
      ON = eN(448),
      VN = eN(2378),
      uN = eN(40480);

    function KN(NN) {
      if ("Nt" in NN) return ZN.createAnimationScript(NN);
      return new fN(NN).createAnimationScript()
    }

    function HN(NN, nN, eN, ON) {
      const VN = NN.Nt <= 0 ? 1 : nN + eN * Math.max(0, ON) / NN.Nt;
      return NN.nt === tN.n.LoopOnLastFrame ? VN % 1 : NN.nt === tN.n.NoLoop && VN >= 1 ? null : Math.min(1, VN)
    }
    class FN {
      createAnimationScript(NN) {
        const {
          Nt: nN,
          loop: eN,
          et: tN
        } = NN;
        return {
          Nt: Math.round(nN),
          nt: this.createLoopMode(null !== eN && void 0 !== eN && eN),
          et: this.createNodeSkeletonAnimationScript(null !== tN && void 0 !== tN ? tN : null)
        }
      }
      createLoopMode(NN) {
        switch (NN) {
          case !1:
            return tN.n.NoLoop;
          case !0:
            return tN.n.LoopOnLastFrame;
          case "hold-on-last-frame":
            return tN.n.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${NN}`)
      }
      createNodeSkeletonAnimationScript(NN) {
        if (null === NN) return null;
        const nN = {};
        for (const eN in NN) {
          const tN = NN[eN];
          nN[eN] = this.createNodeAnimationScript(tN)
        }
        return nN
      }
      createNodeAnimationScript(NN) {
        const {
          timeline: nN
        } = NN, eN = nN.filter((NN => Number.isFinite(NN.timeFraction)));
        return eN.sort(((NN, nN) => NN.timeFraction - nN.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(eN, "rotation", LN),
          position: this.createTimelineFromKeyframes(eN, "position", jN),
          scale: this.createTimelineFromKeyframes(eN, "scale", jN, hN)
        }
      }
      createTimelineFromKeyframes(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN => NN;
        const ON = [];
        for (const FN of NN) {
          const NN = FN[nN];
          if (NN) {
            const nN = this.createAnimationFrameWithoutPrecomputes(FN.timeFraction, NN, tN);
            rN(nN) && ON.push(nN)
          }
        }
        const VN = [];
        for (let FN = 0; FN < ON.length; FN++) {
          var uN, KN, HN;
          const NN = ON[FN],
            nN = null !== (uN = ON[FN - 1]) && void 0 !== uN ? uN : NN,
            tN = null !== (KN = ON[FN + 1]) && void 0 !== KN ? KN : NN,
            fN = null !== (HN = ON[FN + 2]) && void 0 !== HN ? HN : tN;
          VN.push({
            ...NN,
            ...eN(nN.post, nN.timeFraction, NN.post, NN.timeFraction, tN.pre, tN.timeFraction, fN.pre, fN.timeFraction)
          })
        }
        return VN
      }
      createAnimationFrameWithoutPrecomputes(NN, nN, eN) {
        let tN, ON, VN = null;
        var uN;
        if ("object" === typeof nN && "point" in nN) VN = null !== (uN = nN.Vt) && void 0 !== uN ? uN : null, tN = nN.point, ON = nN.point;
        else if ("object" === typeof nN && "pre" in nN) {
          var KN;
          VN = null !== (KN = nN.Vt) && void 0 !== KN ? KN : null, tN = nN.pre, ON = nN.post
        } else tN = nN, ON = nN;
        return {
          timeFraction: NN,
          Vt: this.createLerpMode(VN),
          pre: eN(tN),
          post: eN(ON)
        }
      }
      createLerpMode(NN) {
        return null === NN ? tN.l.Linear : FN.LERP_MODE_SCHEMA_MAPPING[NN]
      }
    }
    FN.LERP_MODE_SCHEMA_MAPPING = {
      linear: tN.l.Linear,
      "catmull-rom-spline": tN.l.CatmullRomSpline
    };
    class fN {
      constructor(NN) {
        this.animationSchema = NN
      }
      createAnimationScript() {
        const {
          animation_length: NN,
          loop: nN,
          bones: eN
        } = this.animationSchema;
        return {
          Nt: Math.round(1e3 * NN),
          nt: this.createLoopMode(null !== nN && void 0 !== nN && nN),
          et: this.createNodeSkeletonAnimationScript(null !== eN && void 0 !== eN ? eN : null)
        }
      }
      createLoopMode(NN) {
        switch (NN) {
          case !1:
            return tN.n.NoLoop;
          case !0:
            return tN.n.LoopOnLastFrame;
          case "hold_on_last_frame":
            return tN.n.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${NN}`)
      }
      createNodeSkeletonAnimationScript(NN) {
        if (null === NN) return null;
        const nN = {};
        for (const eN in NN) {
          const tN = NN[eN];
          nN[eN] = this.createNodeAnimationScript(tN)
        }
        return nN
      }
      createNodeAnimationScript(NN) {
        const {
          rotation: nN,
          position: eN,
          scale: tN
        } = NN;
        return {
          rotation: this.createAnimationTimeline(null !== nN && void 0 !== nN ? nN : null, XN, LN, !0),
          position: this.createAnimationTimeline(null !== eN && void 0 !== eN ? eN : null, gN, jN, !1),
          scale: this.createAnimationTimeline(null !== tN && void 0 !== tN ? tN : null, TN, jN, !1)
        }
      }
      createAnimationTimeline(NN, nN, eN, tN) {
        if (null === NN) return [];
        (Array.isArray(NN) || "number" === typeof NN) && (NN = {
          "0.0": NN
        });
        const ON = Object.entries(NN).map((NN => {
          let [eN, tN] = NN;
          const ON = Number(eN) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(ON, tN, nN)
        })).filter(rN);
        ON.sort(((NN, nN) => NN.timeFraction - nN.timeFraction)), tN && function(NN) {
          for (let nN = 1; nN < NN.length; nN++) {
            const eN = NN[nN - 1].post,
              tN = NN[nN],
              ON = JN(tN.pre),
              VN = JN(tN.post),
              uN = wN(eN, tN.pre);
            wN(eN, ON) < uN && (NN[nN] = {
              ...tN,
              pre: ON,
              post: VN
            })
          }
        }(ON);
        const VN = [];
        for (let FN = 0; FN < ON.length; FN++) {
          var uN, KN, HN;
          const NN = ON[FN],
            nN = null !== (uN = ON[FN - 1]) && void 0 !== uN ? uN : NN,
            tN = null !== (KN = ON[FN + 1]) && void 0 !== KN ? KN : NN,
            fN = null !== (HN = ON[FN + 2]) && void 0 !== HN ? HN : tN;
          VN.push({
            ...NN,
            ...eN(nN.post, nN.timeFraction, NN.post, NN.timeFraction, tN.pre, tN.timeFraction, fN.pre, fN.timeFraction)
          })
        }
        return VN
      }
      createAnimationFrameWithoutPrecomputes(NN, nN, eN) {
        let tN, ON, VN = null;
        if ("object" === typeof nN && "post" in nN) {
          var uN;
          VN = null !== (uN = nN.lerp_mode) && void 0 !== uN ? uN : null, ON = eN(nN.post), tN = void 0 !== nN.pre ? eN(nN.pre) : ON
        } else {
          const NN = eN(nN);
          ON = NN, tN = NN
        }
        return {
          timeFraction: NN,
          Vt: this.createLerpMode(VN),
          pre: tN,
          post: ON
        }
      }
      createLerpMode(NN) {
        return null === NN ? tN.l.Linear : fN.LERP_MODE_SCHEMA_MAPPING[NN]
      }
    }

    function rN(NN) {
      return Number.isFinite(NN.timeFraction) && dN(NN.pre) && dN(NN.post)
    }

    function dN(NN) {
      return Number.isFinite(NN[0]) && Number.isFinite(NN[1]) && Number.isFinite(NN[2])
    }

    function LN(NN, nN, eN, tN, ON, VN, uN, KN) {
      const HN = VN - nN,
        FN = VN - tN,
        fN = KN - tN,
        rN = [null, null, null];
      for (let dN = 0; dN < rN.length; dN++) rN[dN] = BN(NN[dN], eN[dN], ON[dN], uN[dN], HN, fN);
      return {
        ut: FN,
        Kt: rN
      }
    }

    function BN(NN, nN, eN, tN, VN, uN) {
      return {
        Ft: ON.d.computeShortestRotation(NN, eN) / VN,
        ft: ON.d.computeShortestRotation(nN, tN) / uN,
        delta: ON.d.computeShortestRotation(nN, eN)
      }
    }

    function jN(NN, nN, eN, tN, ON, VN, uN, KN) {
      const HN = VN - nN,
        FN = VN - tN,
        fN = KN - tN,
        rN = [null, null, null];
      for (let dN = 0; dN < rN.length; dN++) rN[dN] = {
        Ft: (ON[dN] - NN[dN]) / HN,
        ft: (uN[dN] - eN[dN]) / fN,
        delta: ON[dN] - eN[dN]
      };
      return {
        ut: FN,
        Kt: rN
      }
    }

    function TN(NN) {
      return hN("number" === typeof NN ? [NN, NN, NN] : NN)
    }

    function hN(NN) {
      return [RN(NN[0]), RN(NN[1]), RN(NN[2])]
    }

    function RN(NN) {
      return Number.isFinite(NN) ? Math.min(uN.k, Math.max(-uN.k, NN)) : NN
    }

    function XN(NN) {
      const [nN, eN, tN] = NN, uN = -(0, VN.i)(nN), KN = -(0, VN.i)(eN), HN = (0, VN.i)(tN), FN = ON.d.quaternionFromEulerZYX(uN, KN, HN);
      return ON.d.eulerYXZFromQuaternion(FN)
    }
    fN.LERP_MODE_SCHEMA_MAPPING = {
      linear: tN.l.Linear,
      catmullrom: tN.l.CatmullRomSpline
    };
    const YN = 1 / 16;

    function gN(NN) {
      return [-NN[0] * YN, NN[1] * YN, NN[2] * YN]
    }

    function JN(NN) {
      const [nN, eN, tN] = NN;
      return [nN >= 0 ? Math.PI - nN : -Math.PI - nN, iN(eN + Math.PI), iN(tN + Math.PI)]
    }

    function iN(NN) {
      return ON.d.mod(NN + Math.PI, 2 * Math.PI) - Math.PI
    }

    function wN(NN, nN) {
      return Math.abs(ON.d.computeShortestRotation(NN[0], nN[0])) + Math.abs(ON.d.computeShortestRotation(NN[1], nN[1])) + Math.abs(ON.d.computeShortestRotation(NN[2], nN[2]))
    }
    const ZN = new FN
  },
  40486: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      i: () => VN,
      l: () => tN,
      n: () => ON
    });
    let tN = function(NN) {
        return NN[NN.Linear = 0] = "Linear", NN[NN.CatmullRomSpline = 1] = "CatmullRomSpline", NN
      }({}),
      ON = function(NN) {
        return NN[NN.NoLoop = 0] = "NoLoop", NN[NN.LoopOnLastFrame = 1] = "LoopOnLastFrame", NN[NN.HoldOnLastFrame = 2] = "HoldOnLastFrame", NN
      }({}),
      VN = function(NN) {
        return NN[NN.Movement = 0] = "Movement", NN[NN.Action = 1] = "Action", NN[NN.Emote = 2] = "Emote", NN[NN.Custom = 3] = "Custom", NN
      }({}),
      uN = function(NN) {
        return NN[NN.Start = 0] = "Start", NN[NN.Stop = 1] = "Stop", NN
      }({})
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);