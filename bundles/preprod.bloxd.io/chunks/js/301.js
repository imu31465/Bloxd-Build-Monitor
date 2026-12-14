export const id = 301;
export const ids = [301];
export const modules = {
  40169: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      f: () => xT,
      i: () => yT
    });
    const dT = 1024,
      yT = 16,
      rT = 36e4;
    class xT {
      constructor(TT) {
        this.boneCount = TT, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * TT), this.position = new Float64Array(3 * TT), this.scale = new Float64Array(3 * TT).fill(1), this.touched = new Uint8Array(TT)
      }
      clampToLimits() {
        for (let TT = 0; TT < this.boneCount; TT++)
          if (0 !== this.touched[TT])
            for (let wT = 3 * TT; wT < 3 * TT + 3; wT++) {
              const TT = this.rotation[wT],
                NT = this.position[wT],
                xT = this.scale[wT];
              TT >= -36e4 && TT <= rT || (this.rotation[wT] = GT(TT, rT)), NT >= -1024 && NT <= dT || (this.position[wT] = GT(NT, dT)), xT >= -yT && xT <= yT || (this.scale[wT] = GT(xT, yT, 1))
            }
      }
      reset() {
        for (let TT = 0; TT < this.boneCount; TT++)
          if (0 !== this.touched[TT]) {
            this.touched[TT] = 0;
            for (let wT = 3 * TT; wT < 3 * TT + 3; wT++) this.rotation[wT] = 0, this.position[wT] = 0, this.scale[wT] = 1
          }
      }
    }
    class YT {
      constructor(TT) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * TT), this.position = new Float64Array(3 * TT), this.scaleDelta = new Float64Array(3 * TT), this.boneWeight = new Float64Array(TT), this.touched = new Uint8Array(TT), this.overrides = new Uint8Array(TT), this.touchedBones = new Int32Array(TT)
      }
      touch(TT, wT, NT) {
        0 === this.touched[TT] && (this.touched[TT] = 1, this.touchedBones[this.touchedCount++] = TT), this.boneWeight[TT] += wT, NT && (this.overrides[TT] = 1)
      }
      applyTo(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let yT = 0; yT < this.touchedCount; yT++) {
          const rT = this.touchedBones[yT],
            xT = this.boneWeight[rT];
          if (NT || 1 === this.overrides[rT]) {
            const NT = wT * Math.min(1, xT);
            for (let wT = 3 * rT; wT < 3 * rT + 3; wT++) TT.rotation[wT] += (this.rotation[wT] / xT - TT.rotation[wT]) * NT, TT.position[wT] += (this.position[wT] / xT - TT.position[wT]) * NT, TT.scale[wT] += (1 + this.scaleDelta[wT] / xT - TT.scale[wT]) * NT
          } else {
            const NT = dT && xT > 1 ? wT / xT : wT;
            for (let wT = 3 * rT; wT < 3 * rT + 3; wT++) TT.rotation[wT] += this.rotation[wT] * NT, TT.position[wT] += this.position[wT] * NT, TT.scale[wT] *= 1 + this.scaleDelta[wT] * NT
          }
          TT.touched[rT] = 1
        }
      }
      clear() {
        for (let TT = 0; TT < this.touchedCount; TT++) {
          const wT = this.touchedBones[TT];
          this.touched[wT] = 0, this.overrides[wT] = 0, this.boneWeight[wT] = 0;
          for (let TT = 3 * wT; TT < 3 * wT + 3; TT++) this.rotation[TT] = 0, this.position[TT] = 0, this.scaleDelta[TT] = 0
        }
        this.touchedCount = 0
      }
    }

    function GT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(TT) ? NT : Math.min(wT, Math.max(-wT, TT))
    }
  },
  40161: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT,
      e: () => YT
    });
    var dT = NT(40173),
      yT = NT(433),
      rT = NT(2443),
      xT = NT(40169);

    function YT(TT) {
      if ("iy" in TT) return UT.createAnimationScript(TT);
      return new VT(TT).createAnimationScript()
    }

    function GT(TT, wT, NT, yT) {
      const rT = TT.iy <= 0 ? 1 : wT + NT * Math.max(0, yT) / TT.iy;
      return TT.Ky === dT.o.LoopOnLastFrame ? rT % 1 : TT.Ky === dT.o.NoLoop && rT >= 1 ? null : Math.min(1, rT)
    }
    class oT {
      createAnimationScript(TT) {
        const {
          iy: wT,
          loop: NT,
          jy: dT
        } = TT;
        return {
          iy: Math.round(wT),
          Ky: this.createLoopMode(null !== NT && void 0 !== NT && NT),
          jy: this.createNodeSkeletonAnimationScript(null !== dT && void 0 !== dT ? dT : null)
        }
      }
      createLoopMode(TT) {
        switch (TT) {
          case !1:
            return dT.o.NoLoop;
          case !0:
            return dT.o.LoopOnLastFrame;
          case "hold-on-last-frame":
            return dT.o.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${TT}`)
      }
      createNodeSkeletonAnimationScript(TT) {
        if (null === TT) return null;
        const wT = {};
        for (const NT in TT) {
          const dT = TT[NT];
          wT[NT] = this.createNodeAnimationScript(dT)
        }
        return wT
      }
      createNodeAnimationScript(TT) {
        const {
          timeline: wT
        } = TT, NT = wT.filter((TT => Number.isFinite(TT.timeFraction)));
        return NT.sort(((TT, wT) => TT.timeFraction - wT.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(NT, "rotation", WT),
          position: this.createTimelineFromKeyframes(NT, "position", FT),
          scale: this.createTimelineFromKeyframes(NT, "scale", FT, ST)
        }
      }
      createTimelineFromKeyframes(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT => TT;
        const yT = [];
        for (const oT of TT) {
          const TT = oT[wT];
          if (TT) {
            const wT = this.createAnimationFrameWithoutPrecomputes(oT.timeFraction, TT, dT);
            hT(wT) && yT.push(wT)
          }
        }
        const rT = [];
        for (let oT = 0; oT < yT.length; oT++) {
          var xT, YT, GT;
          const TT = yT[oT],
            wT = null !== (xT = yT[oT - 1]) && void 0 !== xT ? xT : TT,
            dT = null !== (YT = yT[oT + 1]) && void 0 !== YT ? YT : TT,
            VT = null !== (GT = yT[oT + 2]) && void 0 !== GT ? GT : dT;
          rT.push({
            ...TT,
            ...NT(wT.post, wT.timeFraction, TT.post, TT.timeFraction, dT.pre, dT.timeFraction, VT.pre, VT.timeFraction)
          })
        }
        return rT
      }
      createAnimationFrameWithoutPrecomputes(TT, wT, NT) {
        let dT, yT, rT = null;
        var xT;
        if ("object" === typeof wT && "point" in wT) rT = null !== (xT = wT.zy) && void 0 !== xT ? xT : null, dT = wT.point, yT = wT.point;
        else if ("object" === typeof wT && "pre" in wT) {
          var YT;
          rT = null !== (YT = wT.zy) && void 0 !== YT ? YT : null, dT = wT.pre, yT = wT.post
        } else dT = wT, yT = wT;
        return {
          timeFraction: TT,
          zy: this.createLerpMode(rT),
          pre: NT(dT),
          post: NT(yT)
        }
      }
      createLerpMode(TT) {
        return null === TT ? dT.k.Linear : oT.LERP_MODE_SCHEMA_MAPPING[TT]
      }
    }
    oT.LERP_MODE_SCHEMA_MAPPING = {
      linear: dT.k.Linear,
      "catmull-rom-spline": dT.k.CatmullRomSpline
    };
    class VT {
      constructor(TT) {
        this.animationSchema = TT
      }
      createAnimationScript() {
        const {
          animation_length: TT,
          loop: wT,
          bones: NT
        } = this.animationSchema;
        return {
          iy: Math.round(1e3 * TT),
          Ky: this.createLoopMode(null !== wT && void 0 !== wT && wT),
          jy: this.createNodeSkeletonAnimationScript(null !== NT && void 0 !== NT ? NT : null)
        }
      }
      createLoopMode(TT) {
        switch (TT) {
          case !1:
            return dT.o.NoLoop;
          case !0:
            return dT.o.LoopOnLastFrame;
          case "hold_on_last_frame":
            return dT.o.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${TT}`)
      }
      createNodeSkeletonAnimationScript(TT) {
        if (null === TT) return null;
        const wT = {};
        for (const NT in TT) {
          const dT = TT[NT];
          wT[NT] = this.createNodeAnimationScript(dT)
        }
        return wT
      }
      createNodeAnimationScript(TT) {
        const {
          rotation: wT,
          position: NT,
          scale: dT
        } = TT;
        return {
          rotation: this.createAnimationTimeline(null !== wT && void 0 !== wT ? wT : null, DT, WT, !0),
          position: this.createAnimationTimeline(null !== NT && void 0 !== NT ? NT : null, uT, FT, !1),
          scale: this.createAnimationTimeline(null !== dT && void 0 !== dT ? dT : null, RT, FT, !1)
        }
      }
      createAnimationTimeline(TT, wT, NT, dT) {
        if (null === TT) return [];
        (Array.isArray(TT) || "number" === typeof TT) && (TT = {
          "0.0": TT
        });
        const yT = Object.entries(TT).map((TT => {
          let [NT, dT] = TT;
          const yT = Number(NT) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(yT, dT, wT)
        })).filter(hT);
        yT.sort(((TT, wT) => TT.timeFraction - wT.timeFraction)), dT && function(TT) {
          for (let wT = 1; wT < TT.length; wT++) {
            const NT = TT[wT - 1].post,
              dT = TT[wT],
              yT = fT(dT.pre),
              rT = fT(dT.post),
              xT = XT(NT, dT.pre);
            XT(NT, yT) < xT && (TT[wT] = {
              ...dT,
              pre: yT,
              post: rT
            })
          }
        }(yT);
        const rT = [];
        for (let oT = 0; oT < yT.length; oT++) {
          var xT, YT, GT;
          const TT = yT[oT],
            wT = null !== (xT = yT[oT - 1]) && void 0 !== xT ? xT : TT,
            dT = null !== (YT = yT[oT + 1]) && void 0 !== YT ? YT : TT,
            VT = null !== (GT = yT[oT + 2]) && void 0 !== GT ? GT : dT;
          rT.push({
            ...TT,
            ...NT(wT.post, wT.timeFraction, TT.post, TT.timeFraction, dT.pre, dT.timeFraction, VT.pre, VT.timeFraction)
          })
        }
        return rT
      }
      createAnimationFrameWithoutPrecomputes(TT, wT, NT) {
        let dT, yT, rT = null;
        if ("object" === typeof wT && "post" in wT) {
          var xT;
          rT = null !== (xT = wT.lerp_mode) && void 0 !== xT ? xT : null, yT = NT(wT.post), dT = void 0 !== wT.pre ? NT(wT.pre) : yT
        } else {
          const TT = NT(wT);
          yT = TT, dT = TT
        }
        return {
          timeFraction: TT,
          zy: this.createLerpMode(rT),
          pre: dT,
          post: yT
        }
      }
      createLerpMode(TT) {
        return null === TT ? dT.k.Linear : VT.LERP_MODE_SCHEMA_MAPPING[TT]
      }
    }

    function hT(TT) {
      return Number.isFinite(TT.timeFraction) && mT(TT.pre) && mT(TT.post)
    }

    function mT(TT) {
      return Number.isFinite(TT[0]) && Number.isFinite(TT[1]) && Number.isFinite(TT[2])
    }

    function WT(TT, wT, NT, dT, yT, rT, xT, YT) {
      const GT = rT - wT,
        oT = rT - dT,
        VT = YT - dT,
        hT = [null, null, null];
      for (let mT = 0; mT < hT.length; mT++) hT[mT] = BT(TT[mT], NT[mT], yT[mT], xT[mT], GT, VT);
      return {
        py: oT,
        ny: hT
      }
    }

    function BT(TT, wT, NT, dT, rT, xT) {
      return {
        Jy: yT.d.computeShortestRotation(TT, NT) / rT,
        Oy: yT.d.computeShortestRotation(wT, dT) / xT,
        delta: yT.d.computeShortestRotation(wT, NT)
      }
    }

    function FT(TT, wT, NT, dT, yT, rT, xT, YT) {
      const GT = rT - wT,
        oT = rT - dT,
        VT = YT - dT,
        hT = [null, null, null];
      for (let mT = 0; mT < hT.length; mT++) hT[mT] = {
        Jy: (yT[mT] - TT[mT]) / GT,
        Oy: (xT[mT] - NT[mT]) / VT,
        delta: yT[mT] - NT[mT]
      };
      return {
        py: oT,
        ny: hT
      }
    }

    function RT(TT) {
      return ST("number" === typeof TT ? [TT, TT, TT] : TT)
    }

    function ST(TT) {
      return [AT(TT[0]), AT(TT[1]), AT(TT[2])]
    }

    function AT(TT) {
      return Number.isFinite(TT) ? Math.min(xT.i, Math.max(-xT.i, TT)) : TT
    }

    function DT(TT) {
      const [wT, NT, dT] = TT, xT = -(0, rT.n)(wT), YT = -(0, rT.n)(NT), GT = (0, rT.n)(dT), oT = yT.d.quaternionFromEulerZYX(xT, YT, GT);
      return yT.d.eulerYXZFromQuaternion(oT)
    }
    VT.LERP_MODE_SCHEMA_MAPPING = {
      linear: dT.k.Linear,
      catmullrom: dT.k.CatmullRomSpline
    };
    const MT = 1 / 16;

    function uT(TT) {
      return [-TT[0] * MT, TT[1] * MT, TT[2] * MT]
    }

    function fT(TT) {
      const [wT, NT, dT] = TT;
      return [wT >= 0 ? Math.PI - wT : -Math.PI - wT, kT(NT + Math.PI), kT(dT + Math.PI)]
    }

    function kT(TT) {
      return yT.d.mod(TT + Math.PI, 2 * Math.PI) - Math.PI
    }

    function XT(TT, wT) {
      return Math.abs(yT.d.computeShortestRotation(TT[0], wT[0])) + Math.abs(yT.d.computeShortestRotation(TT[1], wT[1])) + Math.abs(yT.d.computeShortestRotation(TT[2], wT[2]))
    }
    const UT = new oT
  },
  40173: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      i: () => rT,
      k: () => dT,
      o: () => yT
    });
    let dT = function(TT) {
        return TT[TT.Linear = 0] = "Linear", TT[TT.CatmullRomSpline = 1] = "CatmullRomSpline", TT
      }({}),
      yT = function(TT) {
        return TT[TT.NoLoop = 0] = "NoLoop", TT[TT.LoopOnLastFrame = 1] = "LoopOnLastFrame", TT[TT.HoldOnLastFrame = 2] = "HoldOnLastFrame", TT
      }({}),
      rT = function(TT) {
        return TT[TT.Movement = 0] = "Movement", TT[TT.Action = 1] = "Action", TT[TT.Emote = 2] = "Emote", TT[TT.Custom = 3] = "Custom", TT
      }({}),
      xT = function(TT) {
        return TT[TT.Start = 0] = "Start", TT[TT.Stop = 1] = "Stop", TT
      }({})
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);