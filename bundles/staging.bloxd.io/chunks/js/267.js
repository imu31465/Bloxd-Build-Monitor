export const id = 267;
export const ids = [267];
export const modules = {
  38625: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => AX,
      k: () => aX
    });
    const fX = 1024,
      aX = 16,
      nX = 36e4;
    class AX {
      constructor(XX) {
        this.boneCount = XX, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * XX), this.position = new Float64Array(3 * XX), this.scale = new Float64Array(3 * XX).fill(1), this.touched = new Uint8Array(XX)
      }
      clampToLimits() {
        for (let XX = 0; XX < this.boneCount; XX++)
          if (0 !== this.touched[XX])
            for (let RX = 3 * XX; RX < 3 * XX + 3; RX++) {
              const XX = this.rotation[RX],
                CX = this.position[RX],
                AX = this.scale[RX];
              XX >= -36e4 && XX <= nX || (this.rotation[RX] = iX(XX, nX)), CX >= -1024 && CX <= fX || (this.position[RX] = iX(CX, fX)), AX >= -aX && AX <= aX || (this.scale[RX] = iX(AX, aX, 1))
            }
      }
      reset() {
        for (let XX = 0; XX < this.boneCount; XX++)
          if (0 !== this.touched[XX]) {
            this.touched[XX] = 0;
            for (let RX = 3 * XX; RX < 3 * XX + 3; RX++) this.rotation[RX] = 0, this.position[RX] = 0, this.scale[RX] = 1
          }
      }
    }
    class oX {
      constructor(XX) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * XX), this.position = new Float64Array(3 * XX), this.scaleDelta = new Float64Array(3 * XX), this.boneWeight = new Float64Array(XX), this.touched = new Uint8Array(XX), this.overrides = new Uint8Array(XX), this.touchedBones = new Int32Array(XX)
      }
      touch(XX, RX, CX) {
        0 === this.touched[XX] && (this.touched[XX] = 1, this.touchedBones[this.touchedCount++] = XX), this.boneWeight[XX] += RX, CX && (this.overrides[XX] = 1)
      }
      applyTo(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let aX = 0; aX < this.touchedCount; aX++) {
          const nX = this.touchedBones[aX],
            AX = this.boneWeight[nX];
          if (CX || 1 === this.overrides[nX]) {
            const CX = RX * Math.min(1, AX);
            for (let RX = 3 * nX; RX < 3 * nX + 3; RX++) XX.rotation[RX] += (this.rotation[RX] / AX - XX.rotation[RX]) * CX, XX.position[RX] += (this.position[RX] / AX - XX.position[RX]) * CX, XX.scale[RX] += (1 + this.scaleDelta[RX] / AX - XX.scale[RX]) * CX
          } else {
            const CX = fX && AX > 1 ? RX / AX : RX;
            for (let RX = 3 * nX; RX < 3 * nX + 3; RX++) XX.rotation[RX] += this.rotation[RX] * CX, XX.position[RX] += this.position[RX] * CX, XX.scale[RX] *= 1 + this.scaleDelta[RX] * CX
          }
          XX.touched[nX] = 1
        }
      }
      clear() {
        for (let XX = 0; XX < this.touchedCount; XX++) {
          const RX = this.touchedBones[XX];
          this.touched[RX] = 0, this.overrides[RX] = 0, this.boneWeight[RX] = 0;
          for (let XX = 3 * RX; XX < 3 * RX + 3; XX++) this.rotation[XX] = 0, this.position[XX] = 0, this.scaleDelta[XX] = 0
        }
        this.touchedCount = 0
      }
    }

    function iX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(XX) ? CX : Math.min(RX, Math.max(-RX, XX))
    }
  },
  38622: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      f: () => oX
    });
    var fX = CX(38608),
      aX = CX(395),
      nX = CX(2110),
      AX = CX(38625);

    function oX(XX) {
      if ("QC" in XX) return ZX.createAnimationScript(XX);
      return new cX(XX).createAnimationScript()
    }

    function iX(XX, RX, CX, aX) {
      const nX = XX.QC <= 0 ? 1 : RX + CX * Math.max(0, aX) / XX.QC;
      return XX.TC === fX.m.LoopOnLastFrame ? nX % 1 : XX.TC === fX.m.NoLoop && nX >= 1 ? null : Math.min(1, nX)
    }
    class LX {
      createAnimationScript(XX) {
        const {
          QC: RX,
          loop: CX,
          uC: fX
        } = XX;
        return {
          QC: Math.round(RX),
          TC: this.createLoopMode(null !== CX && void 0 !== CX && CX),
          uC: this.createNodeSkeletonAnimationScript(null !== fX && void 0 !== fX ? fX : null)
        }
      }
      createLoopMode(XX) {
        switch (XX) {
          case !1:
            return fX.m.NoLoop;
          case !0:
            return fX.m.LoopOnLastFrame;
          case "hold-on-last-frame":
            return fX.m.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${XX}`)
      }
      createNodeSkeletonAnimationScript(XX) {
        if (null === XX) return null;
        const RX = {};
        for (const CX in XX) {
          const fX = XX[CX];
          RX[CX] = this.createNodeAnimationScript(fX)
        }
        return RX
      }
      createNodeAnimationScript(XX) {
        const {
          timeline: RX
        } = XX, CX = RX.filter((XX => Number.isFinite(XX.timeFraction)));
        return CX.sort(((XX, RX) => XX.timeFraction - RX.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(CX, "rotation", PX),
          position: this.createTimelineFromKeyframes(CX, "position", NX),
          scale: this.createTimelineFromKeyframes(CX, "scale", NX, bX)
        }
      }
      createTimelineFromKeyframes(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX => XX;
        const aX = [];
        for (const LX of XX) {
          const XX = LX[RX];
          if (XX) {
            const RX = this.createAnimationFrameWithoutPrecomputes(LX.timeFraction, XX, fX);
            dX(RX) && aX.push(RX)
          }
        }
        const nX = [];
        for (let LX = 0; LX < aX.length; LX++) {
          var AX, oX, iX;
          const XX = aX[LX],
            RX = null !== (AX = aX[LX - 1]) && void 0 !== AX ? AX : XX,
            fX = null !== (oX = aX[LX + 1]) && void 0 !== oX ? oX : XX,
            cX = null !== (iX = aX[LX + 2]) && void 0 !== iX ? iX : fX;
          nX.push({
            ...XX,
            ...CX(RX.post, RX.timeFraction, XX.post, XX.timeFraction, fX.pre, fX.timeFraction, cX.pre, cX.timeFraction)
          })
        }
        return nX
      }
      createAnimationFrameWithoutPrecomputes(XX, RX, CX) {
        let fX, aX, nX = null;
        var AX;
        if ("object" === typeof RX && "point" in RX) nX = null !== (AX = RX.zC) && void 0 !== AX ? AX : null, fX = RX.point, aX = RX.point;
        else if ("object" === typeof RX && "pre" in RX) {
          var oX;
          nX = null !== (oX = RX.zC) && void 0 !== oX ? oX : null, fX = RX.pre, aX = RX.post
        } else fX = RX, aX = RX;
        return {
          timeFraction: XX,
          zC: this.createLerpMode(nX),
          pre: CX(fX),
          post: CX(aX)
        }
      }
      createLerpMode(XX) {
        return null === XX ? fX.k.Linear : LX.LERP_MODE_SCHEMA_MAPPING[XX]
      }
    }
    LX.LERP_MODE_SCHEMA_MAPPING = {
      linear: fX.k.Linear,
      "catmull-rom-spline": fX.k.CatmullRomSpline
    };
    class cX {
      constructor(XX) {
        this.animationSchema = XX
      }
      createAnimationScript() {
        const {
          animation_length: XX,
          loop: RX,
          bones: CX
        } = this.animationSchema;
        return {
          QC: Math.round(1e3 * XX),
          TC: this.createLoopMode(null !== RX && void 0 !== RX && RX),
          uC: this.createNodeSkeletonAnimationScript(null !== CX && void 0 !== CX ? CX : null)
        }
      }
      createLoopMode(XX) {
        switch (XX) {
          case !1:
            return fX.m.NoLoop;
          case !0:
            return fX.m.LoopOnLastFrame;
          case "hold_on_last_frame":
            return fX.m.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${XX}`)
      }
      createNodeSkeletonAnimationScript(XX) {
        if (null === XX) return null;
        const RX = {};
        for (const CX in XX) {
          const fX = XX[CX];
          RX[CX] = this.createNodeAnimationScript(fX)
        }
        return RX
      }
      createNodeAnimationScript(XX) {
        const {
          rotation: RX,
          position: CX,
          scale: fX
        } = XX;
        return {
          rotation: this.createAnimationTimeline(null !== RX && void 0 !== RX ? RX : null, TX, PX, !0),
          position: this.createAnimationTimeline(null !== CX && void 0 !== CX ? CX : null, jX, NX, !1),
          scale: this.createAnimationTimeline(null !== fX && void 0 !== fX ? fX : null, eX, NX, !1)
        }
      }
      createAnimationTimeline(XX, RX, CX, fX) {
        if (null === XX) return [];
        (Array.isArray(XX) || "number" === typeof XX) && (XX = {
          "0.0": XX
        });
        const aX = Object.entries(XX).map((XX => {
          let [CX, fX] = XX;
          const aX = Number(CX) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(aX, fX, RX)
        })).filter(dX);
        aX.sort(((XX, RX) => XX.timeFraction - RX.timeFraction)), fX && function(XX) {
          for (let RX = 1; RX < XX.length; RX++) {
            const CX = XX[RX - 1].post,
              fX = XX[RX],
              aX = SX(fX.pre),
              nX = SX(fX.post),
              AX = WX(CX, fX.pre);
            WX(CX, aX) < AX && (XX[RX] = {
              ...fX,
              pre: aX,
              post: nX
            })
          }
        }(aX);
        const nX = [];
        for (let LX = 0; LX < aX.length; LX++) {
          var AX, oX, iX;
          const XX = aX[LX],
            RX = null !== (AX = aX[LX - 1]) && void 0 !== AX ? AX : XX,
            fX = null !== (oX = aX[LX + 1]) && void 0 !== oX ? oX : XX,
            cX = null !== (iX = aX[LX + 2]) && void 0 !== iX ? iX : fX;
          nX.push({
            ...XX,
            ...CX(RX.post, RX.timeFraction, XX.post, XX.timeFraction, fX.pre, fX.timeFraction, cX.pre, cX.timeFraction)
          })
        }
        return nX
      }
      createAnimationFrameWithoutPrecomputes(XX, RX, CX) {
        let fX, aX, nX = null;
        if ("object" === typeof RX && "post" in RX) {
          var AX;
          nX = null !== (AX = RX.lerp_mode) && void 0 !== AX ? AX : null, aX = CX(RX.post), fX = void 0 !== RX.pre ? CX(RX.pre) : aX
        } else {
          const XX = CX(RX);
          aX = XX, fX = XX
        }
        return {
          timeFraction: XX,
          zC: this.createLerpMode(nX),
          pre: fX,
          post: aX
        }
      }
      createLerpMode(XX) {
        return null === XX ? fX.k.Linear : cX.LERP_MODE_SCHEMA_MAPPING[XX]
      }
    }

    function dX(XX) {
      return Number.isFinite(XX.timeFraction) && hX(XX.pre) && hX(XX.post)
    }

    function hX(XX) {
      return Number.isFinite(XX[0]) && Number.isFinite(XX[1]) && Number.isFinite(XX[2])
    }

    function PX(XX, RX, CX, fX, aX, nX, AX, oX) {
      const iX = nX - RX,
        LX = nX - fX,
        cX = oX - fX,
        dX = [null, null, null];
      for (let hX = 0; hX < dX.length; hX++) dX[hX] = GX(XX[hX], CX[hX], aX[hX], AX[hX], iX, cX);
      return {
        WC: LX,
        ZC: dX
      }
    }

    function GX(XX, RX, CX, fX, nX, AX) {
      return {
        pC: aX.e.computeShortestRotation(XX, CX) / nX,
        BC: aX.e.computeShortestRotation(RX, fX) / AX,
        delta: aX.e.computeShortestRotation(RX, CX)
      }
    }

    function NX(XX, RX, CX, fX, aX, nX, AX, oX) {
      const iX = nX - RX,
        LX = nX - fX,
        cX = oX - fX,
        dX = [null, null, null];
      for (let hX = 0; hX < dX.length; hX++) dX[hX] = {
        pC: (aX[hX] - XX[hX]) / iX,
        BC: (AX[hX] - CX[hX]) / cX,
        delta: aX[hX] - CX[hX]
      };
      return {
        WC: LX,
        ZC: dX
      }
    }

    function eX(XX) {
      return bX("number" === typeof XX ? [XX, XX, XX] : XX)
    }

    function bX(XX) {
      return [QX(XX[0]), QX(XX[1]), QX(XX[2])]
    }

    function QX(XX) {
      return Number.isFinite(XX) ? Math.min(AX.k, Math.max(-AX.k, XX)) : XX
    }

    function TX(XX) {
      const [RX, CX, fX] = XX, AX = -(0, nX.l)(RX), oX = -(0, nX.l)(CX), iX = (0, nX.l)(fX), LX = aX.e.quaternionFromEulerZYX(AX, oX, iX);
      return aX.e.eulerYXZFromQuaternion(LX)
    }
    cX.LERP_MODE_SCHEMA_MAPPING = {
      linear: fX.k.Linear,
      catmullrom: fX.k.CatmullRomSpline
    };
    const uX = 1 / 16;

    function jX(XX) {
      return [-XX[0] * uX, XX[1] * uX, XX[2] * uX]
    }

    function SX(XX) {
      const [RX, CX, fX] = XX;
      return [RX >= 0 ? Math.PI - RX : -Math.PI - RX, zX(CX + Math.PI), zX(fX + Math.PI)]
    }

    function zX(XX) {
      return aX.e.mod(XX + Math.PI, 2 * Math.PI) - Math.PI
    }

    function WX(XX, RX) {
      return Math.abs(aX.e.computeShortestRotation(XX[0], RX[0])) + Math.abs(aX.e.computeShortestRotation(XX[1], RX[1])) + Math.abs(aX.e.computeShortestRotation(XX[2], RX[2]))
    }
    const ZX = new LX
  },
  38608: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      h: () => nX,
      k: () => fX,
      m: () => aX
    });
    let fX = function(XX) {
        return XX[XX.Linear = 0] = "Linear", XX[XX.CatmullRomSpline = 1] = "CatmullRomSpline", XX
      }({}),
      aX = function(XX) {
        return XX[XX.NoLoop = 0] = "NoLoop", XX[XX.LoopOnLastFrame = 1] = "LoopOnLastFrame", XX[XX.HoldOnLastFrame = 2] = "HoldOnLastFrame", XX
      }({}),
      nX = function(XX) {
        return XX[XX.Movement = 0] = "Movement", XX[XX.Action = 1] = "Action", XX[XX.Emote = 2] = "Emote", XX[XX.Custom = 3] = "Custom", XX
      }({}),
      AX = function(XX) {
        return XX[XX.Start = 0] = "Start", XX[XX.Stop = 1] = "Stop", XX
      }({})
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);