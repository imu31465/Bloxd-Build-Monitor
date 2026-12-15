export const id = 319;
export const ids = [319];
export const modules = {
  41790: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => xD,
      h: () => sD
    });
    const kD = 1024,
      sD = 16,
      UD = 36e4;
    class xD {
      constructor(DD) {
        this.boneCount = DD, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * DD), this.position = new Float64Array(3 * DD), this.scale = new Float64Array(3 * DD).fill(1), this.touched = new Uint8Array(DD)
      }
      clampToLimits() {
        for (let DD = 0; DD < this.boneCount; DD++)
          if (0 !== this.touched[DD])
            for (let JD = 3 * DD; JD < 3 * DD + 3; JD++) {
              const DD = this.rotation[JD],
                FD = this.position[JD],
                xD = this.scale[JD];
              DD >= -36e4 && DD <= UD || (this.rotation[JD] = uD(DD, UD)), FD >= -1024 && FD <= kD || (this.position[JD] = uD(FD, kD)), xD >= -sD && xD <= sD || (this.scale[JD] = uD(xD, sD, 1))
            }
      }
      reset() {
        for (let DD = 0; DD < this.boneCount; DD++)
          if (0 !== this.touched[DD]) {
            this.touched[DD] = 0;
            for (let JD = 3 * DD; JD < 3 * DD + 3; JD++) this.rotation[JD] = 0, this.position[JD] = 0, this.scale[JD] = 1
          }
      }
    }
    class dD {
      constructor(DD) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * DD), this.position = new Float64Array(3 * DD), this.scaleDelta = new Float64Array(3 * DD), this.boneWeight = new Float64Array(DD), this.touched = new Uint8Array(DD), this.overrides = new Uint8Array(DD), this.touchedBones = new Int32Array(DD)
      }
      touch(DD, JD, FD) {
        0 === this.touched[DD] && (this.touched[DD] = 1, this.touchedBones[this.touchedCount++] = DD), this.boneWeight[DD] += JD, FD && (this.overrides[DD] = 1)
      }
      applyTo(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let sD = 0; sD < this.touchedCount; sD++) {
          const UD = this.touchedBones[sD],
            xD = this.boneWeight[UD];
          if (FD || 1 === this.overrides[UD]) {
            const FD = JD * Math.min(1, xD);
            for (let JD = 3 * UD; JD < 3 * UD + 3; JD++) DD.rotation[JD] += (this.rotation[JD] / xD - DD.rotation[JD]) * FD, DD.position[JD] += (this.position[JD] / xD - DD.position[JD]) * FD, DD.scale[JD] += (1 + this.scaleDelta[JD] / xD - DD.scale[JD]) * FD
          } else {
            const FD = kD && xD > 1 ? JD / xD : JD;
            for (let JD = 3 * UD; JD < 3 * UD + 3; JD++) DD.rotation[JD] += this.rotation[JD] * FD, DD.position[JD] += this.position[JD] * FD, DD.scale[JD] *= 1 + this.scaleDelta[JD] * FD
          }
          DD.touched[UD] = 1
        }
      }
      clear() {
        for (let DD = 0; DD < this.touchedCount; DD++) {
          const JD = this.touchedBones[DD];
          this.touched[JD] = 0, this.overrides[JD] = 0, this.boneWeight[JD] = 0;
          for (let DD = 3 * JD; DD < 3 * JD + 3; DD++) this.rotation[DD] = 0, this.position[DD] = 0, this.scaleDelta[DD] = 0
        }
        this.touchedCount = 0
      }
    }

    function uD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(DD) ? FD : Math.min(JD, Math.max(-JD, DD))
    }
  },
  41788: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => dD
    });
    var kD = FD(41799),
      sD = FD(424),
      UD = FD(2673),
      xD = FD(41790);

    function dD(DD) {
      if ("MJ" in DD) return cD.createAnimationScript(DD);
      return new zD(DD).createAnimationScript()
    }

    function uD(DD, JD, FD, sD) {
      const UD = DD.MJ <= 0 ? 1 : JD + FD * Math.max(0, sD) / DD.MJ;
      return DD.NJ === kD.l.LoopOnLastFrame ? UD % 1 : DD.NJ === kD.l.NoLoop && UD >= 1 ? null : Math.min(1, UD)
    }
    class pD {
      createAnimationScript(DD) {
        const {
          MJ: JD,
          loop: FD,
          aJ: kD
        } = DD;
        return {
          MJ: Math.round(JD),
          NJ: this.createLoopMode(null !== FD && void 0 !== FD && FD),
          aJ: this.createNodeSkeletonAnimationScript(null !== kD && void 0 !== kD ? kD : null)
        }
      }
      createLoopMode(DD) {
        switch (DD) {
          case !1:
            return kD.l.NoLoop;
          case !0:
            return kD.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return kD.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${DD}`)
      }
      createNodeSkeletonAnimationScript(DD) {
        if (null === DD) return null;
        const JD = {};
        for (const FD in DD) {
          const kD = DD[FD];
          JD[FD] = this.createNodeAnimationScript(kD)
        }
        return JD
      }
      createNodeAnimationScript(DD) {
        const {
          timeline: JD
        } = DD, FD = JD.filter((DD => Number.isFinite(DD.timeFraction)));
        return FD.sort(((DD, JD) => DD.timeFraction - JD.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(FD, "rotation", eD),
          position: this.createTimelineFromKeyframes(FD, "position", hD),
          scale: this.createTimelineFromKeyframes(FD, "scale", hD, GD)
        }
      }
      createTimelineFromKeyframes(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DD => DD;
        const sD = [];
        for (const pD of DD) {
          const DD = pD[JD];
          if (DD) {
            const JD = this.createAnimationFrameWithoutPrecomputes(pD.timeFraction, DD, kD);
            jD(JD) && sD.push(JD)
          }
        }
        const UD = [];
        for (let pD = 0; pD < sD.length; pD++) {
          var xD, dD, uD;
          const DD = sD[pD],
            JD = null !== (xD = sD[pD - 1]) && void 0 !== xD ? xD : DD,
            kD = null !== (dD = sD[pD + 1]) && void 0 !== dD ? dD : DD,
            zD = null !== (uD = sD[pD + 2]) && void 0 !== uD ? uD : kD;
          UD.push({
            ...DD,
            ...FD(JD.post, JD.timeFraction, DD.post, DD.timeFraction, kD.pre, kD.timeFraction, zD.pre, zD.timeFraction)
          })
        }
        return UD
      }
      createAnimationFrameWithoutPrecomputes(DD, JD, FD) {
        let kD, sD, UD = null;
        var xD;
        if ("object" === typeof JD && "point" in JD) UD = null !== (xD = JD.oJ) && void 0 !== xD ? xD : null, kD = JD.point, sD = JD.point;
        else if ("object" === typeof JD && "pre" in JD) {
          var dD;
          UD = null !== (dD = JD.oJ) && void 0 !== dD ? dD : null, kD = JD.pre, sD = JD.post
        } else kD = JD, sD = JD;
        return {
          timeFraction: DD,
          oJ: this.createLerpMode(UD),
          pre: FD(kD),
          post: FD(sD)
        }
      }
      createLerpMode(DD) {
        return null === DD ? kD.i.Linear : pD.LERP_MODE_SCHEMA_MAPPING[DD]
      }
    }
    pD.LERP_MODE_SCHEMA_MAPPING = {
      linear: kD.i.Linear,
      "catmull-rom-spline": kD.i.CatmullRomSpline
    };
    class zD {
      constructor(DD) {
        this.animationSchema = DD
      }
      createAnimationScript() {
        const {
          animation_length: DD,
          loop: JD,
          bones: FD
        } = this.animationSchema;
        return {
          MJ: Math.round(1e3 * DD),
          NJ: this.createLoopMode(null !== JD && void 0 !== JD && JD),
          aJ: this.createNodeSkeletonAnimationScript(null !== FD && void 0 !== FD ? FD : null)
        }
      }
      createLoopMode(DD) {
        switch (DD) {
          case !1:
            return kD.l.NoLoop;
          case !0:
            return kD.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return kD.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${DD}`)
      }
      createNodeSkeletonAnimationScript(DD) {
        if (null === DD) return null;
        const JD = {};
        for (const FD in DD) {
          const kD = DD[FD];
          JD[FD] = this.createNodeAnimationScript(kD)
        }
        return JD
      }
      createNodeAnimationScript(DD) {
        const {
          rotation: JD,
          position: FD,
          scale: kD
        } = DD;
        return {
          rotation: this.createAnimationTimeline(null !== JD && void 0 !== JD ? JD : null, LD, eD, !0),
          position: this.createAnimationTimeline(null !== FD && void 0 !== FD ? FD : null, fD, hD, !1),
          scale: this.createAnimationTimeline(null !== kD && void 0 !== kD ? kD : null, rD, hD, !1)
        }
      }
      createAnimationTimeline(DD, JD, FD, kD) {
        if (null === DD) return [];
        (Array.isArray(DD) || "number" === typeof DD) && (DD = {
          "0.0": DD
        });
        const sD = Object.entries(DD).map((DD => {
          let [FD, kD] = DD;
          const sD = Number(FD) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(sD, kD, JD)
        })).filter(jD);
        sD.sort(((DD, JD) => DD.timeFraction - JD.timeFraction)), kD && function(DD) {
          for (let JD = 1; JD < DD.length; JD++) {
            const FD = DD[JD - 1].post,
              kD = DD[JD],
              sD = nD(kD.pre),
              UD = nD(kD.post),
              xD = ID(FD, kD.pre);
            ID(FD, sD) < xD && (DD[JD] = {
              ...kD,
              pre: sD,
              post: UD
            })
          }
        }(sD);
        const UD = [];
        for (let pD = 0; pD < sD.length; pD++) {
          var xD, dD, uD;
          const DD = sD[pD],
            JD = null !== (xD = sD[pD - 1]) && void 0 !== xD ? xD : DD,
            kD = null !== (dD = sD[pD + 1]) && void 0 !== dD ? dD : DD,
            zD = null !== (uD = sD[pD + 2]) && void 0 !== uD ? uD : kD;
          UD.push({
            ...DD,
            ...FD(JD.post, JD.timeFraction, DD.post, DD.timeFraction, kD.pre, kD.timeFraction, zD.pre, zD.timeFraction)
          })
        }
        return UD
      }
      createAnimationFrameWithoutPrecomputes(DD, JD, FD) {
        let kD, sD, UD = null;
        if ("object" === typeof JD && "post" in JD) {
          var xD;
          UD = null !== (xD = JD.lerp_mode) && void 0 !== xD ? xD : null, sD = FD(JD.post), kD = void 0 !== JD.pre ? FD(JD.pre) : sD
        } else {
          const DD = FD(JD);
          sD = DD, kD = DD
        }
        return {
          timeFraction: DD,
          oJ: this.createLerpMode(UD),
          pre: kD,
          post: sD
        }
      }
      createLerpMode(DD) {
        return null === DD ? kD.i.Linear : zD.LERP_MODE_SCHEMA_MAPPING[DD]
      }
    }

    function jD(DD) {
      return Number.isFinite(DD.timeFraction) && tD(DD.pre) && tD(DD.post)
    }

    function tD(DD) {
      return Number.isFinite(DD[0]) && Number.isFinite(DD[1]) && Number.isFinite(DD[2])
    }

    function eD(DD, JD, FD, kD, sD, UD, xD, dD) {
      const uD = UD - JD,
        pD = UD - kD,
        zD = dD - kD,
        jD = [null, null, null];
      for (let tD = 0; tD < jD.length; tD++) jD[tD] = yD(DD[tD], FD[tD], sD[tD], xD[tD], uD, zD);
      return {
        gJ: pD,
        vJ: jD
      }
    }

    function yD(DD, JD, FD, kD, UD, xD) {
      return {
        lJ: sD.d.computeShortestRotation(DD, FD) / UD,
        OJ: sD.d.computeShortestRotation(JD, kD) / xD,
        delta: sD.d.computeShortestRotation(JD, FD)
      }
    }

    function hD(DD, JD, FD, kD, sD, UD, xD, dD) {
      const uD = UD - JD,
        pD = UD - kD,
        zD = dD - kD,
        jD = [null, null, null];
      for (let tD = 0; tD < jD.length; tD++) jD[tD] = {
        lJ: (sD[tD] - DD[tD]) / uD,
        OJ: (xD[tD] - FD[tD]) / zD,
        delta: sD[tD] - FD[tD]
      };
      return {
        gJ: pD,
        vJ: jD
      }
    }

    function rD(DD) {
      return GD("number" === typeof DD ? [DD, DD, DD] : DD)
    }

    function GD(DD) {
      return [BD(DD[0]), BD(DD[1]), BD(DD[2])]
    }

    function BD(DD) {
      return Number.isFinite(DD) ? Math.min(xD.h, Math.max(-xD.h, DD)) : DD
    }

    function LD(DD) {
      const [JD, FD, kD] = DD, xD = -(0, UD.n)(JD), dD = -(0, UD.n)(FD), uD = (0, UD.n)(kD), pD = sD.d.quaternionFromEulerZYX(xD, dD, uD);
      return sD.d.eulerYXZFromQuaternion(pD)
    }
    zD.LERP_MODE_SCHEMA_MAPPING = {
      linear: kD.i.Linear,
      catmullrom: kD.i.CatmullRomSpline
    };
    const SD = 1 / 16;

    function fD(DD) {
      return [-DD[0] * SD, DD[1] * SD, DD[2] * SD]
    }

    function nD(DD) {
      const [JD, FD, kD] = DD;
      return [JD >= 0 ? Math.PI - JD : -Math.PI - JD, qD(FD + Math.PI), qD(kD + Math.PI)]
    }

    function qD(DD) {
      return sD.d.mod(DD + Math.PI, 2 * Math.PI) - Math.PI
    }

    function ID(DD, JD) {
      return Math.abs(sD.d.computeShortestRotation(DD[0], JD[0])) + Math.abs(sD.d.computeShortestRotation(DD[1], JD[1])) + Math.abs(sD.d.computeShortestRotation(DD[2], JD[2]))
    }
    const cD = new pD
  },
  41799: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      f: () => UD,
      i: () => kD,
      l: () => sD
    });
    let kD = function(DD) {
        return DD[DD.Linear = 0] = "Linear", DD[DD.CatmullRomSpline = 1] = "CatmullRomSpline", DD
      }({}),
      sD = function(DD) {
        return DD[DD.NoLoop = 0] = "NoLoop", DD[DD.LoopOnLastFrame = 1] = "LoopOnLastFrame", DD[DD.HoldOnLastFrame = 2] = "HoldOnLastFrame", DD
      }({}),
      UD = function(DD) {
        return DD[DD.Movement = 0] = "Movement", DD[DD.Action = 1] = "Action", DD[DD.Emote = 2] = "Emote", DD[DD.Custom = 3] = "Custom", DD
      }({}),
      xD = function(DD) {
        return DD[DD.Start = 0] = "Start", DD[DD.Stop = 1] = "Stop", DD
      }({})
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);