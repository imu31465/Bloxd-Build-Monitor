export const id = 308;
export const ids = [308];
export const modules = {
  41091: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      g: () => nO,
      h: () => LO
    });
    const kO = 1024,
      LO = 16,
      zO = 36e4;
    class nO {
      constructor(OO) {
        this.boneCount = OO, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * OO), this.position = new Float64Array(3 * OO), this.scale = new Float64Array(3 * OO).fill(1), this.touched = new Uint8Array(OO)
      }
      clampToLimits() {
        for (let OO = 0; OO < this.boneCount; OO++)
          if (0 !== this.touched[OO])
            for (let yO = 3 * OO; yO < 3 * OO + 3; yO++) {
              const OO = this.rotation[yO],
                EO = this.position[yO],
                nO = this.scale[yO];
              OO >= -36e4 && OO <= zO || (this.rotation[yO] = BO(OO, zO)), EO >= -1024 && EO <= kO || (this.position[yO] = BO(EO, kO)), nO >= -LO && nO <= LO || (this.scale[yO] = BO(nO, LO, 1))
            }
      }
      reset() {
        for (let OO = 0; OO < this.boneCount; OO++)
          if (0 !== this.touched[OO]) {
            this.touched[OO] = 0;
            for (let yO = 3 * OO; yO < 3 * OO + 3; yO++) this.rotation[yO] = 0, this.position[yO] = 0, this.scale[yO] = 1
          }
      }
    }
    class dO {
      constructor(OO) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * OO), this.position = new Float64Array(3 * OO), this.scaleDelta = new Float64Array(3 * OO), this.boneWeight = new Float64Array(OO), this.touched = new Uint8Array(OO), this.overrides = new Uint8Array(OO), this.touchedBones = new Int32Array(OO)
      }
      touch(OO, yO, EO) {
        0 === this.touched[OO] && (this.touched[OO] = 1, this.touchedBones[this.touchedCount++] = OO), this.boneWeight[OO] += yO, EO && (this.overrides[OO] = 1)
      }
      applyTo(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let LO = 0; LO < this.touchedCount; LO++) {
          const zO = this.touchedBones[LO],
            nO = this.boneWeight[zO];
          if (EO || 1 === this.overrides[zO]) {
            const EO = yO * Math.min(1, nO);
            for (let yO = 3 * zO; yO < 3 * zO + 3; yO++) OO.rotation[yO] += (this.rotation[yO] / nO - OO.rotation[yO]) * EO, OO.position[yO] += (this.position[yO] / nO - OO.position[yO]) * EO, OO.scale[yO] += (1 + this.scaleDelta[yO] / nO - OO.scale[yO]) * EO
          } else {
            const EO = kO && nO > 1 ? yO / nO : yO;
            for (let yO = 3 * zO; yO < 3 * zO + 3; yO++) OO.rotation[yO] += this.rotation[yO] * EO, OO.position[yO] += this.position[yO] * EO, OO.scale[yO] *= 1 + this.scaleDelta[yO] * EO
          }
          OO.touched[zO] = 1
        }
      }
      clear() {
        for (let OO = 0; OO < this.touchedCount; OO++) {
          const yO = this.touchedBones[OO];
          this.touched[yO] = 0, this.overrides[yO] = 0, this.boneWeight[yO] = 0;
          for (let OO = 3 * yO; OO < 3 * yO + 3; OO++) this.rotation[OO] = 0, this.position[OO] = 0, this.scaleDelta[OO] = 0
        }
        this.touchedCount = 0
      }
    }

    function BO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(OO) ? EO : Math.min(yO, Math.max(-yO, OO))
    }
  },
  41084: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      c: () => dO
    });
    var kO = EO(41094),
      LO = EO(404),
      zO = EO(2382),
      nO = EO(41091);

    function dO(OO) {
      if ("Xz" in OO) return ZO.createAnimationScript(OO);
      return new QO(OO).createAnimationScript()
    }

    function BO(OO, yO, EO, LO) {
      const zO = OO.Xz <= 0 ? 1 : yO + EO * Math.max(0, LO) / OO.Xz;
      return OO.az === kO.m.LoopOnLastFrame ? zO % 1 : OO.az === kO.m.NoLoop && zO >= 1 ? null : Math.min(1, zO)
    }
    class HO {
      createAnimationScript(OO) {
        const {
          Xz: yO,
          loop: EO,
          Cz: kO
        } = OO;
        return {
          Xz: Math.round(yO),
          az: this.createLoopMode(null !== EO && void 0 !== EO && EO),
          Cz: this.createNodeSkeletonAnimationScript(null !== kO && void 0 !== kO ? kO : null)
        }
      }
      createLoopMode(OO) {
        switch (OO) {
          case !1:
            return kO.m.NoLoop;
          case !0:
            return kO.m.LoopOnLastFrame;
          case "hold-on-last-frame":
            return kO.m.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${OO}`)
      }
      createNodeSkeletonAnimationScript(OO) {
        if (null === OO) return null;
        const yO = {};
        for (const EO in OO) {
          const kO = OO[EO];
          yO[EO] = this.createNodeAnimationScript(kO)
        }
        return yO
      }
      createNodeAnimationScript(OO) {
        const {
          timeline: yO
        } = OO, EO = yO.filter((OO => Number.isFinite(OO.timeFraction)));
        return EO.sort(((OO, yO) => OO.timeFraction - yO.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(EO, "rotation", tO),
          position: this.createTimelineFromKeyframes(EO, "position", wO),
          scale: this.createTimelineFromKeyframes(EO, "scale", wO, DO)
        }
      }
      createTimelineFromKeyframes(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO => OO;
        const LO = [];
        for (const HO of OO) {
          const OO = HO[yO];
          if (OO) {
            const yO = this.createAnimationFrameWithoutPrecomputes(HO.timeFraction, OO, kO);
            hO(yO) && LO.push(yO)
          }
        }
        const zO = [];
        for (let HO = 0; HO < LO.length; HO++) {
          var nO, dO, BO;
          const OO = LO[HO],
            yO = null !== (nO = LO[HO - 1]) && void 0 !== nO ? nO : OO,
            kO = null !== (dO = LO[HO + 1]) && void 0 !== dO ? dO : OO,
            QO = null !== (BO = LO[HO + 2]) && void 0 !== BO ? BO : kO;
          zO.push({
            ...OO,
            ...EO(yO.post, yO.timeFraction, OO.post, OO.timeFraction, kO.pre, kO.timeFraction, QO.pre, QO.timeFraction)
          })
        }
        return zO
      }
      createAnimationFrameWithoutPrecomputes(OO, yO, EO) {
        let kO, LO, zO = null;
        var nO;
        if ("object" === typeof yO && "point" in yO) zO = null !== (nO = yO.Wz) && void 0 !== nO ? nO : null, kO = yO.point, LO = yO.point;
        else if ("object" === typeof yO && "pre" in yO) {
          var dO;
          zO = null !== (dO = yO.Wz) && void 0 !== dO ? dO : null, kO = yO.pre, LO = yO.post
        } else kO = yO, LO = yO;
        return {
          timeFraction: OO,
          Wz: this.createLerpMode(zO),
          pre: EO(kO),
          post: EO(LO)
        }
      }
      createLerpMode(OO) {
        return null === OO ? kO.k.Linear : HO.LERP_MODE_SCHEMA_MAPPING[OO]
      }
    }
    HO.LERP_MODE_SCHEMA_MAPPING = {
      linear: kO.k.Linear,
      "catmull-rom-spline": kO.k.CatmullRomSpline
    };
    class QO {
      constructor(OO) {
        this.animationSchema = OO
      }
      createAnimationScript() {
        const {
          animation_length: OO,
          loop: yO,
          bones: EO
        } = this.animationSchema;
        return {
          Xz: Math.round(1e3 * OO),
          az: this.createLoopMode(null !== yO && void 0 !== yO && yO),
          Cz: this.createNodeSkeletonAnimationScript(null !== EO && void 0 !== EO ? EO : null)
        }
      }
      createLoopMode(OO) {
        switch (OO) {
          case !1:
            return kO.m.NoLoop;
          case !0:
            return kO.m.LoopOnLastFrame;
          case "hold_on_last_frame":
            return kO.m.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${OO}`)
      }
      createNodeSkeletonAnimationScript(OO) {
        if (null === OO) return null;
        const yO = {};
        for (const EO in OO) {
          const kO = OO[EO];
          yO[EO] = this.createNodeAnimationScript(kO)
        }
        return yO
      }
      createNodeAnimationScript(OO) {
        const {
          rotation: yO,
          position: EO,
          scale: kO
        } = OO;
        return {
          rotation: this.createAnimationTimeline(null !== yO && void 0 !== yO ? yO : null, RO, tO, !0),
          position: this.createAnimationTimeline(null !== EO && void 0 !== EO ? EO : null, cO, wO, !1),
          scale: this.createAnimationTimeline(null !== kO && void 0 !== kO ? kO : null, bO, wO, !1)
        }
      }
      createAnimationTimeline(OO, yO, EO, kO) {
        if (null === OO) return [];
        (Array.isArray(OO) || "number" === typeof OO) && (OO = {
          "0.0": OO
        });
        const LO = Object.entries(OO).map((OO => {
          let [EO, kO] = OO;
          const LO = Number(EO) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(LO, kO, yO)
        })).filter(hO);
        LO.sort(((OO, yO) => OO.timeFraction - yO.timeFraction)), kO && function(OO) {
          for (let yO = 1; yO < OO.length; yO++) {
            const EO = OO[yO - 1].post,
              kO = OO[yO],
              LO = FO(kO.pre),
              zO = FO(kO.post),
              nO = GO(EO, kO.pre);
            GO(EO, LO) < nO && (OO[yO] = {
              ...kO,
              pre: LO,
              post: zO
            })
          }
        }(LO);
        const zO = [];
        for (let HO = 0; HO < LO.length; HO++) {
          var nO, dO, BO;
          const OO = LO[HO],
            yO = null !== (nO = LO[HO - 1]) && void 0 !== nO ? nO : OO,
            kO = null !== (dO = LO[HO + 1]) && void 0 !== dO ? dO : OO,
            QO = null !== (BO = LO[HO + 2]) && void 0 !== BO ? BO : kO;
          zO.push({
            ...OO,
            ...EO(yO.post, yO.timeFraction, OO.post, OO.timeFraction, kO.pre, kO.timeFraction, QO.pre, QO.timeFraction)
          })
        }
        return zO
      }
      createAnimationFrameWithoutPrecomputes(OO, yO, EO) {
        let kO, LO, zO = null;
        if ("object" === typeof yO && "post" in yO) {
          var nO;
          zO = null !== (nO = yO.lerp_mode) && void 0 !== nO ? nO : null, LO = EO(yO.post), kO = void 0 !== yO.pre ? EO(yO.pre) : LO
        } else {
          const OO = EO(yO);
          LO = OO, kO = OO
        }
        return {
          timeFraction: OO,
          Wz: this.createLerpMode(zO),
          pre: kO,
          post: LO
        }
      }
      createLerpMode(OO) {
        return null === OO ? kO.k.Linear : QO.LERP_MODE_SCHEMA_MAPPING[OO]
      }
    }

    function hO(OO) {
      return Number.isFinite(OO.timeFraction) && VO(OO.pre) && VO(OO.post)
    }

    function VO(OO) {
      return Number.isFinite(OO[0]) && Number.isFinite(OO[1]) && Number.isFinite(OO[2])
    }

    function tO(OO, yO, EO, kO, LO, zO, nO, dO) {
      const BO = zO - yO,
        HO = zO - kO,
        QO = dO - kO,
        hO = [null, null, null];
      for (let VO = 0; VO < hO.length; VO++) hO[VO] = gO(OO[VO], EO[VO], LO[VO], nO[VO], BO, QO);
      return {
        Az: HO,
        ez: hO
      }
    }

    function gO(OO, yO, EO, kO, zO, nO) {
      return {
        Mz: LO.c.computeShortestRotation(OO, EO) / zO,
        yn: LO.c.computeShortestRotation(yO, kO) / nO,
        delta: LO.c.computeShortestRotation(yO, EO)
      }
    }

    function wO(OO, yO, EO, kO, LO, zO, nO, dO) {
      const BO = zO - yO,
        HO = zO - kO,
        QO = dO - kO,
        hO = [null, null, null];
      for (let VO = 0; VO < hO.length; VO++) hO[VO] = {
        Mz: (LO[VO] - OO[VO]) / BO,
        yn: (nO[VO] - EO[VO]) / QO,
        delta: LO[VO] - EO[VO]
      };
      return {
        Az: HO,
        ez: hO
      }
    }

    function bO(OO) {
      return DO("number" === typeof OO ? [OO, OO, OO] : OO)
    }

    function DO(OO) {
      return [UO(OO[0]), UO(OO[1]), UO(OO[2])]
    }

    function UO(OO) {
      return Number.isFinite(OO) ? Math.min(nO.h, Math.max(-nO.h, OO)) : OO
    }

    function RO(OO) {
      const [yO, EO, kO] = OO, nO = -(0, zO.h)(yO), dO = -(0, zO.h)(EO), BO = (0, zO.h)(kO), HO = LO.c.quaternionFromEulerZYX(nO, dO, BO);
      return LO.c.eulerYXZFromQuaternion(HO)
    }
    QO.LERP_MODE_SCHEMA_MAPPING = {
      linear: kO.k.Linear,
      catmullrom: kO.k.CatmullRomSpline
    };
    const KO = 1 / 16;

    function cO(OO) {
      return [-OO[0] * KO, OO[1] * KO, OO[2] * KO]
    }

    function FO(OO) {
      const [yO, EO, kO] = OO;
      return [yO >= 0 ? Math.PI - yO : -Math.PI - yO, fO(EO + Math.PI), fO(kO + Math.PI)]
    }

    function fO(OO) {
      return LO.c.mod(OO + Math.PI, 2 * Math.PI) - Math.PI
    }

    function GO(OO, yO) {
      return Math.abs(LO.c.computeShortestRotation(OO[0], yO[0])) + Math.abs(LO.c.computeShortestRotation(OO[1], yO[1])) + Math.abs(LO.c.computeShortestRotation(OO[2], yO[2]))
    }
    const ZO = new HO
  },
  41094: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO,
      k: () => kO,
      m: () => LO
    });
    let kO = function(OO) {
        return OO[OO.Linear = 0] = "Linear", OO[OO.CatmullRomSpline = 1] = "CatmullRomSpline", OO
      }({}),
      LO = function(OO) {
        return OO[OO.NoLoop = 0] = "NoLoop", OO[OO.LoopOnLastFrame = 1] = "LoopOnLastFrame", OO[OO.HoldOnLastFrame = 2] = "HoldOnLastFrame", OO
      }({}),
      zO = function(OO) {
        return OO[OO.Movement = 0] = "Movement", OO[OO.Action = 1] = "Action", OO[OO.Emote = 2] = "Emote", OO[OO.Custom = 3] = "Custom", OO
      }({}),
      nO = function(OO) {
        return OO[OO.Start = 0] = "Start", OO[OO.Stop = 1] = "Stop", OO
      }({})
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);