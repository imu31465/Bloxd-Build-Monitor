export const id = 280;
export const ids = [280];
export const modules = {
  39467: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      f: () => WF,
      j: () => oF
    });
    const HF = 1024,
      oF = 16,
      vF = 36e4;
    class WF {
      constructor(FF) {
        this.boneCount = FF, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scale = new Float64Array(3 * FF).fill(1), this.touched = new Uint8Array(FF)
      }
      clampToLimits() {
        for (let FF = 0; FF < this.boneCount; FF++)
          if (0 !== this.touched[FF])
            for (let jF = 3 * FF; jF < 3 * FF + 3; jF++) {
              const FF = this.rotation[jF],
                pF = this.position[jF],
                WF = this.scale[jF];
              FF >= -36e4 && FF <= vF || (this.rotation[jF] = KF(FF, vF)), pF >= -1024 && pF <= HF || (this.position[jF] = KF(pF, HF)), WF >= -oF && WF <= oF || (this.scale[jF] = KF(WF, oF, 1))
            }
      }
      reset() {
        for (let FF = 0; FF < this.boneCount; FF++)
          if (0 !== this.touched[FF]) {
            this.touched[FF] = 0;
            for (let jF = 3 * FF; jF < 3 * FF + 3; jF++) this.rotation[jF] = 0, this.position[jF] = 0, this.scale[jF] = 1
          }
      }
    }
    class tF {
      constructor(FF) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * FF), this.position = new Float64Array(3 * FF), this.scaleDelta = new Float64Array(3 * FF), this.boneWeight = new Float64Array(FF), this.touched = new Uint8Array(FF), this.overrides = new Uint8Array(FF), this.touchedBones = new Int32Array(FF)
      }
      touch(FF, jF, pF) {
        0 === this.touched[FF] && (this.touched[FF] = 1, this.touchedBones[this.touchedCount++] = FF), this.boneWeight[FF] += jF, pF && (this.overrides[FF] = 1)
      }
      applyTo(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let oF = 0; oF < this.touchedCount; oF++) {
          const vF = this.touchedBones[oF],
            WF = this.boneWeight[vF];
          if (pF || 1 === this.overrides[vF]) {
            const pF = jF * Math.min(1, WF);
            for (let jF = 3 * vF; jF < 3 * vF + 3; jF++) FF.rotation[jF] += (this.rotation[jF] / WF - FF.rotation[jF]) * pF, FF.position[jF] += (this.position[jF] / WF - FF.position[jF]) * pF, FF.scale[jF] += (1 + this.scaleDelta[jF] / WF - FF.scale[jF]) * pF
          } else {
            const pF = HF && WF > 1 ? jF / WF : jF;
            for (let jF = 3 * vF; jF < 3 * vF + 3; jF++) FF.rotation[jF] += this.rotation[jF] * pF, FF.position[jF] += this.position[jF] * pF, FF.scale[jF] *= 1 + this.scaleDelta[jF] * pF
          }
          FF.touched[vF] = 1
        }
      }
      clear() {
        for (let FF = 0; FF < this.touchedCount; FF++) {
          const jF = this.touchedBones[FF];
          this.touched[jF] = 0, this.overrides[jF] = 0, this.boneWeight[jF] = 0;
          for (let FF = 3 * jF; FF < 3 * jF + 3; FF++) this.rotation[FF] = 0, this.position[FF] = 0, this.scaleDelta[FF] = 0
        }
        this.touchedCount = 0
      }
    }

    function KF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(FF) ? pF : Math.min(jF, Math.max(-jF, FF))
    }
  },
  39464: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      e: () => tF
    });
    var HF = pF(39459),
      oF = pF(362),
      vF = pF(2197),
      WF = pF(39467);

    function tF(FF) {
      if ("rv" in FF) return XF.createAnimationScript(FF);
      return new CF(FF).createAnimationScript()
    }

    function KF(FF, jF, pF, oF) {
      const vF = FF.rv <= 0 ? 1 : jF + pF * Math.max(0, oF) / FF.rv;
      return FF.kv === HF.l.LoopOnLastFrame ? vF % 1 : FF.kv === HF.l.NoLoop && vF >= 1 ? null : Math.min(1, vF)
    }
    class zF {
      createAnimationScript(FF) {
        const {
          rv: jF,
          loop: pF,
          Pv: HF
        } = FF;
        return {
          rv: Math.round(jF),
          kv: this.createLoopMode(null !== pF && void 0 !== pF && pF),
          Pv: this.createNodeSkeletonAnimationScript(null !== HF && void 0 !== HF ? HF : null)
        }
      }
      createLoopMode(FF) {
        switch (FF) {
          case !1:
            return HF.l.NoLoop;
          case !0:
            return HF.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return HF.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${FF}`)
      }
      createNodeSkeletonAnimationScript(FF) {
        if (null === FF) return null;
        const jF = {};
        for (const pF in FF) {
          const HF = FF[pF];
          jF[pF] = this.createNodeAnimationScript(HF)
        }
        return jF
      }
      createNodeAnimationScript(FF) {
        const {
          timeline: jF
        } = FF, pF = jF.filter((FF => Number.isFinite(FF.timeFraction)));
        return pF.sort(((FF, jF) => FF.timeFraction - jF.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(pF, "rotation", iF),
          position: this.createTimelineFromKeyframes(pF, "position", sF),
          scale: this.createTimelineFromKeyframes(pF, "scale", sF, yF)
        }
      }
      createTimelineFromKeyframes(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF => FF;
        const oF = [];
        for (const zF of FF) {
          const FF = zF[jF];
          if (FF) {
            const jF = this.createAnimationFrameWithoutPrecomputes(zF.timeFraction, FF, HF);
            qF(jF) && oF.push(jF)
          }
        }
        const vF = [];
        for (let zF = 0; zF < oF.length; zF++) {
          var WF, tF, KF;
          const FF = oF[zF],
            jF = null !== (WF = oF[zF - 1]) && void 0 !== WF ? WF : FF,
            HF = null !== (tF = oF[zF + 1]) && void 0 !== tF ? tF : FF,
            CF = null !== (KF = oF[zF + 2]) && void 0 !== KF ? KF : HF;
          vF.push({
            ...FF,
            ...pF(jF.post, jF.timeFraction, FF.post, FF.timeFraction, HF.pre, HF.timeFraction, CF.pre, CF.timeFraction)
          })
        }
        return vF
      }
      createAnimationFrameWithoutPrecomputes(FF, jF, pF) {
        let HF, oF, vF = null;
        var WF;
        if ("object" === typeof jF && "point" in jF) vF = null !== (WF = jF.jW) && void 0 !== WF ? WF : null, HF = jF.point, oF = jF.point;
        else if ("object" === typeof jF && "pre" in jF) {
          var tF;
          vF = null !== (tF = jF.jW) && void 0 !== tF ? tF : null, HF = jF.pre, oF = jF.post
        } else HF = jF, oF = jF;
        return {
          timeFraction: FF,
          jW: this.createLerpMode(vF),
          pre: pF(HF),
          post: pF(oF)
        }
      }
      createLerpMode(FF) {
        return null === FF ? HF.j.Linear : zF.LERP_MODE_SCHEMA_MAPPING[FF]
      }
    }
    zF.LERP_MODE_SCHEMA_MAPPING = {
      linear: HF.j.Linear,
      "catmull-rom-spline": HF.j.CatmullRomSpline
    };
    class CF {
      constructor(FF) {
        this.animationSchema = FF
      }
      createAnimationScript() {
        const {
          animation_length: FF,
          loop: jF,
          bones: pF
        } = this.animationSchema;
        return {
          rv: Math.round(1e3 * FF),
          kv: this.createLoopMode(null !== jF && void 0 !== jF && jF),
          Pv: this.createNodeSkeletonAnimationScript(null !== pF && void 0 !== pF ? pF : null)
        }
      }
      createLoopMode(FF) {
        switch (FF) {
          case !1:
            return HF.l.NoLoop;
          case !0:
            return HF.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return HF.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${FF}`)
      }
      createNodeSkeletonAnimationScript(FF) {
        if (null === FF) return null;
        const jF = {};
        for (const pF in FF) {
          const HF = FF[pF];
          jF[pF] = this.createNodeAnimationScript(HF)
        }
        return jF
      }
      createNodeAnimationScript(FF) {
        const {
          rotation: jF,
          position: pF,
          scale: HF
        } = FF;
        return {
          rotation: this.createAnimationTimeline(null !== jF && void 0 !== jF ? jF : null, RF, iF, !0),
          position: this.createAnimationTimeline(null !== pF && void 0 !== pF ? pF : null, hF, sF, !1),
          scale: this.createAnimationTimeline(null !== HF && void 0 !== HF ? HF : null, ZF, sF, !1)
        }
      }
      createAnimationTimeline(FF, jF, pF, HF) {
        if (null === FF) return [];
        (Array.isArray(FF) || "number" === typeof FF) && (FF = {
          "0.0": FF
        });
        const oF = Object.entries(FF).map((FF => {
          let [pF, HF] = FF;
          const oF = Number(pF) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(oF, HF, jF)
        })).filter(qF);
        oF.sort(((FF, jF) => FF.timeFraction - jF.timeFraction)), HF && function(FF) {
          for (let jF = 1; jF < FF.length; jF++) {
            const pF = FF[jF - 1].post,
              HF = FF[jF],
              oF = bF(HF.pre),
              vF = bF(HF.post),
              WF = YF(pF, HF.pre);
            YF(pF, oF) < WF && (FF[jF] = {
              ...HF,
              pre: oF,
              post: vF
            })
          }
        }(oF);
        const vF = [];
        for (let zF = 0; zF < oF.length; zF++) {
          var WF, tF, KF;
          const FF = oF[zF],
            jF = null !== (WF = oF[zF - 1]) && void 0 !== WF ? WF : FF,
            HF = null !== (tF = oF[zF + 1]) && void 0 !== tF ? tF : FF,
            CF = null !== (KF = oF[zF + 2]) && void 0 !== KF ? KF : HF;
          vF.push({
            ...FF,
            ...pF(jF.post, jF.timeFraction, FF.post, FF.timeFraction, HF.pre, HF.timeFraction, CF.pre, CF.timeFraction)
          })
        }
        return vF
      }
      createAnimationFrameWithoutPrecomputes(FF, jF, pF) {
        let HF, oF, vF = null;
        if ("object" === typeof jF && "post" in jF) {
          var WF;
          vF = null !== (WF = jF.lerp_mode) && void 0 !== WF ? WF : null, oF = pF(jF.post), HF = void 0 !== jF.pre ? pF(jF.pre) : oF
        } else {
          const FF = pF(jF);
          oF = FF, HF = FF
        }
        return {
          timeFraction: FF,
          jW: this.createLerpMode(vF),
          pre: HF,
          post: oF
        }
      }
      createLerpMode(FF) {
        return null === FF ? HF.j.Linear : CF.LERP_MODE_SCHEMA_MAPPING[FF]
      }
    }

    function qF(FF) {
      return Number.isFinite(FF.timeFraction) && gF(FF.pre) && gF(FF.post)
    }

    function gF(FF) {
      return Number.isFinite(FF[0]) && Number.isFinite(FF[1]) && Number.isFinite(FF[2])
    }

    function iF(FF, jF, pF, HF, oF, vF, WF, tF) {
      const KF = vF - jF,
        zF = vF - HF,
        CF = tF - HF,
        qF = [null, null, null];
      for (let gF = 0; gF < qF.length; gF++) qF[gF] = lF(FF[gF], pF[gF], oF[gF], WF[gF], KF, CF);
      return {
        pW: zF,
        HW: qF
      }
    }

    function lF(FF, jF, pF, HF, vF, WF) {
      return {
        vW: oF.c.computeShortestRotation(FF, pF) / vF,
        WW: oF.c.computeShortestRotation(jF, HF) / WF,
        delta: oF.c.computeShortestRotation(jF, pF)
      }
    }

    function sF(FF, jF, pF, HF, oF, vF, WF, tF) {
      const KF = vF - jF,
        zF = vF - HF,
        CF = tF - HF,
        qF = [null, null, null];
      for (let gF = 0; gF < qF.length; gF++) qF[gF] = {
        vW: (oF[gF] - FF[gF]) / KF,
        WW: (WF[gF] - pF[gF]) / CF,
        delta: oF[gF] - pF[gF]
      };
      return {
        pW: zF,
        HW: qF
      }
    }

    function ZF(FF) {
      return yF("number" === typeof FF ? [FF, FF, FF] : FF)
    }

    function yF(FF) {
      return [JF(FF[0]), JF(FF[1]), JF(FF[2])]
    }

    function JF(FF) {
      return Number.isFinite(FF) ? Math.min(WF.j, Math.max(-WF.j, FF)) : FF
    }

    function RF(FF) {
      const [jF, pF, HF] = FF, WF = -(0, vF.l)(jF), tF = -(0, vF.l)(pF), KF = (0, vF.l)(HF), zF = oF.c.quaternionFromEulerZYX(WF, tF, KF);
      return oF.c.eulerYXZFromQuaternion(zF)
    }
    CF.LERP_MODE_SCHEMA_MAPPING = {
      linear: HF.j.Linear,
      catmullrom: HF.j.CatmullRomSpline
    };
    const DF = 1 / 16;

    function hF(FF) {
      return [-FF[0] * DF, FF[1] * DF, FF[2] * DF]
    }

    function bF(FF) {
      const [jF, pF, HF] = FF;
      return [jF >= 0 ? Math.PI - jF : -Math.PI - jF, OF(pF + Math.PI), OF(HF + Math.PI)]
    }

    function OF(FF) {
      return oF.c.mod(FF + Math.PI, 2 * Math.PI) - Math.PI
    }

    function YF(FF, jF) {
      return Math.abs(oF.c.computeShortestRotation(FF[0], jF[0])) + Math.abs(oF.c.computeShortestRotation(FF[1], jF[1])) + Math.abs(oF.c.computeShortestRotation(FF[2], jF[2]))
    }
    const XF = new zF
  },
  39459: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      f: () => vF,
      j: () => HF,
      l: () => oF
    });
    let HF = function(FF) {
        return FF[FF.Linear = 0] = "Linear", FF[FF.CatmullRomSpline = 1] = "CatmullRomSpline", FF
      }({}),
      oF = function(FF) {
        return FF[FF.NoLoop = 0] = "NoLoop", FF[FF.LoopOnLastFrame = 1] = "LoopOnLastFrame", FF[FF.HoldOnLastFrame = 2] = "HoldOnLastFrame", FF
      }({}),
      vF = function(FF) {
        return FF[FF.Movement = 0] = "Movement", FF[FF.Action = 1] = "Action", FF[FF.Emote = 2] = "Emote", FF[FF.Custom = 3] = "Custom", FF
      }({}),
      WF = function(FF) {
        return FF[FF.Start = 0] = "Start", FF[FF.Stop = 1] = "Stop", FF
      }({})
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);