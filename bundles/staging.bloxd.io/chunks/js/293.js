export const id = 293;
export const ids = [293];
export const modules = {
  40135: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      g: () => uF,
      i: () => sF
    });
    const KF = 1024,
      sF = 16,
      AF = 36e4;
    class uF {
      constructor(FF) {
        this.boneCount = FF, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scale = new Float64Array(3 * FF).fill(1), this.touched = new Uint8Array(FF)
      }
      clampToLimits() {
        for (let FF = 0; FF < this.boneCount; FF++)
          if (0 !== this.touched[FF])
            for (let cF = 3 * FF; cF < 3 * FF + 3; cF++) {
              const FF = this.rotation[cF],
                IF = this.position[cF],
                uF = this.scale[cF];
              FF >= -36e4 && FF <= AF || (this.rotation[cF] = bF(FF, AF)), IF >= -1024 && IF <= KF || (this.position[cF] = bF(IF, KF)), uF >= -sF && uF <= sF || (this.scale[cF] = bF(uF, sF, 1))
            }
      }
      reset() {
        for (let FF = 0; FF < this.boneCount; FF++)
          if (0 !== this.touched[FF]) {
            this.touched[FF] = 0;
            for (let cF = 3 * FF; cF < 3 * FF + 3; cF++) this.rotation[cF] = 0, this.position[cF] = 0, this.scale[cF] = 1
          }
      }
    }
    class iF {
      constructor(FF) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scaleDelta = new Float64Array(3 * FF), this.boneWeight = new Float64Array(FF), this.touched = new Uint8Array(FF), this.overrides = new Uint8Array(FF), this.touchedBones = new Int32Array(FF)
      }
      touch(FF, cF, IF) {
        0 === this.touched[FF] && (this.touched[FF] = 1, this.touchedBones[this.touchedCount++] = FF), this.boneWeight[FF] += cF, IF && (this.overrides[FF] = 1)
      }
      applyTo(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let sF = 0; sF < this.touchedCount; sF++) {
          const AF = this.touchedBones[sF],
            uF = this.boneWeight[AF];
          if (IF || 1 === this.overrides[AF]) {
            const IF = cF * Math.min(1, uF);
            for (let cF = 3 * AF; cF < 3 * AF + 3; cF++) FF.rotation[cF] += (this.rotation[cF] / uF - FF.rotation[cF]) * IF, FF.position[cF] += (this.position[cF] / uF - FF.position[cF]) * IF, FF.scale[cF] += (1 + this.scaleDelta[cF] / uF - FF.scale[cF]) * IF
          } else {
            const IF = KF && uF > 1 ? cF / uF : cF;
            for (let cF = 3 * AF; cF < 3 * AF + 3; cF++) FF.rotation[cF] += this.rotation[cF] * IF, FF.position[cF] += this.position[cF] * IF, FF.scale[cF] *= 1 + this.scaleDelta[cF] * IF
          }
          FF.touched[AF] = 1
        }
      }
      clear() {
        for (let FF = 0; FF < this.touchedCount; FF++) {
          const cF = this.touchedBones[FF];
          this.touched[cF] = 0, this.overrides[cF] = 0, this.boneWeight[cF] = 0;
          for (let FF = 3 * cF; FF < 3 * cF + 3; FF++) this.rotation[FF] = 0, this.position[FF] = 0, this.scaleDelta[FF] = 0
        }
        this.touchedCount = 0
      }
    }

    function bF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(FF) ? IF : Math.min(cF, Math.max(-cF, FF))
    }
  },
  40133: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      d: () => iF
    });
    var KF = IF(40123),
      sF = IF(450),
      AF = IF(2240),
      uF = IF(40135);

    function iF(FF) {
      if ("iF" in FF) return eF.createAnimationScript(FF);
      return new rF(FF).createAnimationScript()
    }

    function bF(FF, cF, IF, sF) {
      const AF = FF.iF <= 0 ? 1 : cF + IF * Math.max(0, sF) / FF.iF;
      return FF.bF === KF.l.LoopOnLastFrame ? AF % 1 : FF.bF === KF.l.NoLoop && AF >= 1 ? null : Math.min(1, AF)
    }
    class oF {
      createAnimationScript(FF) {
        const {
          iF: cF,
          loop: IF,
          oF: KF
        } = FF;
        return {
          iF: Math.round(cF),
          bF: this.createLoopMode(null !== IF && void 0 !== IF && IF),
          oF: this.createNodeSkeletonAnimationScript(null !== KF && void 0 !== KF ? KF : null)
        }
      }
      createLoopMode(FF) {
        switch (FF) {
          case !1:
            return KF.l.NoLoop;
          case !0:
            return KF.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return KF.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${FF}`)
      }
      createNodeSkeletonAnimationScript(FF) {
        if (null === FF) return null;
        const cF = {};
        for (const IF in FF) {
          const KF = FF[IF];
          cF[IF] = this.createNodeAnimationScript(KF)
        }
        return cF
      }
      createNodeAnimationScript(FF) {
        const {
          timeline: cF
        } = FF, IF = cF.filter((FF => Number.isFinite(FF.timeFraction)));
        return IF.sort(((FF, cF) => FF.timeFraction - cF.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(IF, "rotation", QF),
          position: this.createTimelineFromKeyframes(IF, "position", zF),
          scale: this.createTimelineFromKeyframes(IF, "scale", zF, JF)
        }
      }
      createTimelineFromKeyframes(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF => FF;
        const sF = [];
        for (const oF of FF) {
          const FF = oF[cF];
          if (FF) {
            const cF = this.createAnimationFrameWithoutPrecomputes(oF.timeFraction, FF, KF);
            GF(cF) && sF.push(cF)
          }
        }
        const AF = [];
        for (let oF = 0; oF < sF.length; oF++) {
          var uF, iF, bF;
          const FF = sF[oF],
            cF = null !== (uF = sF[oF - 1]) && void 0 !== uF ? uF : FF,
            KF = null !== (iF = sF[oF + 1]) && void 0 !== iF ? iF : FF,
            rF = null !== (bF = sF[oF + 2]) && void 0 !== bF ? bF : KF;
          AF.push({
            ...FF,
            ...IF(cF.post, cF.timeFraction, FF.post, FF.timeFraction, KF.pre, KF.timeFraction, rF.pre, rF.timeFraction)
          })
        }
        return AF
      }
      createAnimationFrameWithoutPrecomputes(FF, cF, IF) {
        let KF, sF, AF = null;
        var uF;
        if ("object" === typeof cF && "point" in cF) AF = null !== (uF = cF.kF) && void 0 !== uF ? uF : null, KF = cF.point, sF = cF.point;
        else if ("object" === typeof cF && "pre" in cF) {
          var iF;
          AF = null !== (iF = cF.kF) && void 0 !== iF ? iF : null, KF = cF.pre, sF = cF.post
        } else KF = cF, sF = cF;
        return {
          timeFraction: FF,
          kF: this.createLerpMode(AF),
          pre: IF(KF),
          post: IF(sF)
        }
      }
      createLerpMode(FF) {
        return null === FF ? KF.h.Linear : oF.LERP_MODE_SCHEMA_MAPPING[FF]
      }
    }
    oF.LERP_MODE_SCHEMA_MAPPING = {
      linear: KF.h.Linear,
      "catmull-rom-spline": KF.h.CatmullRomSpline
    };
    class rF {
      constructor(FF) {
        this.animationSchema = FF
      }
      createAnimationScript() {
        const {
          animation_length: FF,
          loop: cF,
          bones: IF
        } = this.animationSchema;
        return {
          iF: Math.round(1e3 * FF),
          bF: this.createLoopMode(null !== cF && void 0 !== cF && cF),
          oF: this.createNodeSkeletonAnimationScript(null !== IF && void 0 !== IF ? IF : null)
        }
      }
      createLoopMode(FF) {
        switch (FF) {
          case !1:
            return KF.l.NoLoop;
          case !0:
            return KF.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return KF.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${FF}`)
      }
      createNodeSkeletonAnimationScript(FF) {
        if (null === FF) return null;
        const cF = {};
        for (const IF in FF) {
          const KF = FF[IF];
          cF[IF] = this.createNodeAnimationScript(KF)
        }
        return cF
      }
      createNodeAnimationScript(FF) {
        const {
          rotation: cF,
          position: IF,
          scale: KF
        } = FF;
        return {
          rotation: this.createAnimationTimeline(null !== cF && void 0 !== cF ? cF : null, VF, QF, !0),
          position: this.createAnimationTimeline(null !== IF && void 0 !== IF ? IF : null, RF, zF, !1),
          scale: this.createAnimationTimeline(null !== KF && void 0 !== KF ? KF : null, BF, zF, !1)
        }
      }
      createAnimationTimeline(FF, cF, IF, KF) {
        if (null === FF) return [];
        (Array.isArray(FF) || "number" === typeof FF) && (FF = {
          "0.0": FF
        });
        const sF = Object.entries(FF).map((FF => {
          let [IF, KF] = FF;
          const sF = Number(IF) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(sF, KF, cF)
        })).filter(GF);
        sF.sort(((FF, cF) => FF.timeFraction - cF.timeFraction)), KF && function(FF) {
          for (let cF = 1; cF < FF.length; cF++) {
            const IF = FF[cF - 1].post,
              KF = FF[cF],
              sF = pF(KF.pre),
              AF = pF(KF.post),
              uF = MF(IF, KF.pre);
            MF(IF, sF) < uF && (FF[cF] = {
              ...KF,
              pre: sF,
              post: AF
            })
          }
        }(sF);
        const AF = [];
        for (let oF = 0; oF < sF.length; oF++) {
          var uF, iF, bF;
          const FF = sF[oF],
            cF = null !== (uF = sF[oF - 1]) && void 0 !== uF ? uF : FF,
            KF = null !== (iF = sF[oF + 1]) && void 0 !== iF ? iF : FF,
            rF = null !== (bF = sF[oF + 2]) && void 0 !== bF ? bF : KF;
          AF.push({
            ...FF,
            ...IF(cF.post, cF.timeFraction, FF.post, FF.timeFraction, KF.pre, KF.timeFraction, rF.pre, rF.timeFraction)
          })
        }
        return AF
      }
      createAnimationFrameWithoutPrecomputes(FF, cF, IF) {
        let KF, sF, AF = null;
        if ("object" === typeof cF && "post" in cF) {
          var uF;
          AF = null !== (uF = cF.lerp_mode) && void 0 !== uF ? uF : null, sF = IF(cF.post), KF = void 0 !== cF.pre ? IF(cF.pre) : sF
        } else {
          const FF = IF(cF);
          sF = FF, KF = FF
        }
        return {
          timeFraction: FF,
          kF: this.createLerpMode(AF),
          pre: KF,
          post: sF
        }
      }
      createLerpMode(FF) {
        return null === FF ? KF.h.Linear : rF.LERP_MODE_SCHEMA_MAPPING[FF]
      }
    }

    function GF(FF) {
      return Number.isFinite(FF.timeFraction) && kF(FF.pre) && kF(FF.post)
    }

    function kF(FF) {
      return Number.isFinite(FF[0]) && Number.isFinite(FF[1]) && Number.isFinite(FF[2])
    }

    function QF(FF, cF, IF, KF, sF, AF, uF, iF) {
      const bF = AF - cF,
        oF = AF - KF,
        rF = iF - KF,
        GF = [null, null, null];
      for (let kF = 0; kF < GF.length; kF++) GF[kF] = YF(FF[kF], IF[kF], sF[kF], uF[kF], bF, rF);
      return {
        QF: oF,
        YF: GF
      }
    }

    function YF(FF, cF, IF, KF, AF, uF) {
      return {
        BF: sF.d.computeShortestRotation(FF, IF) / AF,
        JF: sF.d.computeShortestRotation(cF, KF) / uF,
        delta: sF.d.computeShortestRotation(cF, IF)
      }
    }

    function zF(FF, cF, IF, KF, sF, AF, uF, iF) {
      const bF = AF - cF,
        oF = AF - KF,
        rF = iF - KF,
        GF = [null, null, null];
      for (let kF = 0; kF < GF.length; kF++) GF[kF] = {
        BF: (sF[kF] - FF[kF]) / bF,
        JF: (uF[kF] - IF[kF]) / rF,
        delta: sF[kF] - IF[kF]
      };
      return {
        QF: oF,
        YF: GF
      }
    }

    function BF(FF) {
      return JF("number" === typeof FF ? [FF, FF, FF] : FF)
    }

    function JF(FF) {
      return [SF(FF[0]), SF(FF[1]), SF(FF[2])]
    }

    function SF(FF) {
      return Number.isFinite(FF) ? Math.min(uF.i, Math.max(-uF.i, FF)) : FF
    }

    function VF(FF) {
      const [cF, IF, KF] = FF, uF = -(0, AF.j)(cF), iF = -(0, AF.j)(IF), bF = (0, AF.j)(KF), oF = sF.d.quaternionFromEulerZYX(uF, iF, bF);
      return sF.d.eulerYXZFromQuaternion(oF)
    }
    rF.LERP_MODE_SCHEMA_MAPPING = {
      linear: KF.h.Linear,
      catmullrom: KF.h.CatmullRomSpline
    };
    const tF = 1 / 16;

    function RF(FF) {
      return [-FF[0] * tF, FF[1] * tF, FF[2] * tF]
    }

    function pF(FF) {
      const [cF, IF, KF] = FF;
      return [cF >= 0 ? Math.PI - cF : -Math.PI - cF, fF(IF + Math.PI), fF(KF + Math.PI)]
    }

    function fF(FF) {
      return sF.d.mod(FF + Math.PI, 2 * Math.PI) - Math.PI
    }

    function MF(FF, cF) {
      return Math.abs(sF.d.computeShortestRotation(FF[0], cF[0])) + Math.abs(sF.d.computeShortestRotation(FF[1], cF[1])) + Math.abs(sF.d.computeShortestRotation(FF[2], cF[2]))
    }
    const eF = new oF
  },
  40123: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      e: () => AF,
      h: () => KF,
      l: () => sF
    });
    let KF = function(FF) {
        return FF[FF.Linear = 0] = "Linear", FF[FF.CatmullRomSpline = 1] = "CatmullRomSpline", FF
      }({}),
      sF = function(FF) {
        return FF[FF.NoLoop = 0] = "NoLoop", FF[FF.LoopOnLastFrame = 1] = "LoopOnLastFrame", FF[FF.HoldOnLastFrame = 2] = "HoldOnLastFrame", FF
      }({}),
      AF = function(FF) {
        return FF[FF.Movement = 0] = "Movement", FF[FF.Action = 1] = "Action", FF[FF.Emote = 2] = "Emote", FF[FF.Custom = 3] = "Custom", FF
      }({}),
      uF = function(FF) {
        return FF[FF.Start = 0] = "Start", FF[FF.Stop = 1] = "Stop", FF
      }({})
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);