export const id = 325;
export const ids = [325];
export const modules = {
  41703: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      i: () => jw,
      k: () => Dw
    });
    const Fw = 1024,
      Dw = 16,
      uw = 36e4;
    class jw {
      constructor(ww) {
        this.boneCount = ww, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ww), this.position = new Float64Array(3 * ww), this.scale = new Float64Array(3 * ww).fill(1), this.touched = new Uint8Array(ww)
      }
      clampToLimits() {
        for (let ww = 0; ww < this.boneCount; ww++)
          if (0 !== this.touched[ww])
            for (let Pw = 3 * ww; Pw < 3 * ww + 3; Pw++) {
              const ww = this.rotation[Pw],
                Uw = this.position[Pw],
                jw = this.scale[Pw];
              ww >= -36e4 && ww <= uw || (this.rotation[Pw] = ow(ww, uw)), Uw >= -1024 && Uw <= Fw || (this.position[Pw] = ow(Uw, Fw)), jw >= -Dw && jw <= Dw || (this.scale[Pw] = ow(jw, Dw, 1))
            }
      }
      reset() {
        for (let ww = 0; ww < this.boneCount; ww++)
          if (0 !== this.touched[ww]) {
            this.touched[ww] = 0;
            for (let Pw = 3 * ww; Pw < 3 * ww + 3; Pw++) this.rotation[Pw] = 0, this.position[Pw] = 0, this.scale[Pw] = 1
          }
      }
    }
    class pw {
      constructor(ww) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ww), this.position = new Float64Array(3 * ww), this.scaleDelta = new Float64Array(3 * ww), this.boneWeight = new Float64Array(ww), this.touched = new Uint8Array(ww), this.overrides = new Uint8Array(ww), this.touchedBones = new Int32Array(ww)
      }
      touch(ww, Pw, Uw) {
        0 === this.touched[ww] && (this.touched[ww] = 1, this.touchedBones[this.touchedCount++] = ww), this.boneWeight[ww] += Pw, Uw && (this.overrides[ww] = 1)
      }
      applyTo(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Dw = 0; Dw < this.touchedCount; Dw++) {
          const uw = this.touchedBones[Dw],
            jw = this.boneWeight[uw];
          if (Uw || 1 === this.overrides[uw]) {
            const Uw = Pw * Math.min(1, jw);
            for (let Pw = 3 * uw; Pw < 3 * uw + 3; Pw++) ww.rotation[Pw] += (this.rotation[Pw] / jw - ww.rotation[Pw]) * Uw, ww.position[Pw] += (this.position[Pw] / jw - ww.position[Pw]) * Uw, ww.scale[Pw] += (1 + this.scaleDelta[Pw] / jw - ww.scale[Pw]) * Uw
          } else {
            const Uw = Fw && jw > 1 ? Pw / jw : Pw;
            for (let Pw = 3 * uw; Pw < 3 * uw + 3; Pw++) ww.rotation[Pw] += this.rotation[Pw] * Uw, ww.position[Pw] += this.position[Pw] * Uw, ww.scale[Pw] *= 1 + this.scaleDelta[Pw] * Uw
          }
          ww.touched[uw] = 1
        }
      }
      clear() {
        for (let ww = 0; ww < this.touchedCount; ww++) {
          const Pw = this.touchedBones[ww];
          this.touched[Pw] = 0, this.overrides[Pw] = 0, this.boneWeight[Pw] = 0;
          for (let ww = 3 * Pw; ww < 3 * Pw + 3; ww++) this.rotation[ww] = 0, this.position[ww] = 0, this.scaleDelta[ww] = 0
        }
        this.touchedCount = 0
      }
    }

    function ow(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ww) ? Uw : Math.min(Pw, Math.max(-Pw, ww))
    }
  },
  41699: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      g: () => pw
    });
    var Fw = Uw(41705),
      Dw = Uw(472),
      uw = Uw(2577),
      jw = Uw(41703);

    function pw(ww) {
      if ("sU" in ww) return Hw.createAnimationScript(ww);
      return new Kw(ww).createAnimationScript()
    }

    function ow(ww, Pw, Uw, Dw) {
      const uw = ww.sU <= 0 ? 1 : Pw + Uw * Math.max(0, Dw) / ww.sU;
      return ww.aU === Fw.m.LoopOnLastFrame ? uw % 1 : ww.aU === Fw.m.NoLoop && uw >= 1 ? null : Math.min(1, uw)
    }
    class Lw {
      createAnimationScript(ww) {
        const {
          sU: Pw,
          loop: Uw,
          AU: Fw
        } = ww;
        return {
          sU: Math.round(Pw),
          aU: this.createLoopMode(null !== Uw && void 0 !== Uw && Uw),
          AU: this.createNodeSkeletonAnimationScript(null !== Fw && void 0 !== Fw ? Fw : null)
        }
      }
      createLoopMode(ww) {
        switch (ww) {
          case !1:
            return Fw.m.NoLoop;
          case !0:
            return Fw.m.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Fw.m.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ww}`)
      }
      createNodeSkeletonAnimationScript(ww) {
        if (null === ww) return null;
        const Pw = {};
        for (const Uw in ww) {
          const Fw = ww[Uw];
          Pw[Uw] = this.createNodeAnimationScript(Fw)
        }
        return Pw
      }
      createNodeAnimationScript(ww) {
        const {
          timeline: Pw
        } = ww, Uw = Pw.filter((ww => Number.isFinite(ww.timeFraction)));
        return Uw.sort(((ww, Pw) => ww.timeFraction - Pw.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Uw, "rotation", Qw),
          position: this.createTimelineFromKeyframes(Uw, "position", Ew),
          scale: this.createTimelineFromKeyframes(Uw, "scale", Ew, gw)
        }
      }
      createTimelineFromKeyframes(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww => ww;
        const Dw = [];
        for (const Lw of ww) {
          const ww = Lw[Pw];
          if (ww) {
            const Pw = this.createAnimationFrameWithoutPrecomputes(Lw.timeFraction, ww, Fw);
            tw(Pw) && Dw.push(Pw)
          }
        }
        const uw = [];
        for (let Lw = 0; Lw < Dw.length; Lw++) {
          var jw, pw, ow;
          const ww = Dw[Lw],
            Pw = null !== (jw = Dw[Lw - 1]) && void 0 !== jw ? jw : ww,
            Fw = null !== (pw = Dw[Lw + 1]) && void 0 !== pw ? pw : ww,
            Kw = null !== (ow = Dw[Lw + 2]) && void 0 !== ow ? ow : Fw;
          uw.push({
            ...ww,
            ...Uw(Pw.post, Pw.timeFraction, ww.post, ww.timeFraction, Fw.pre, Fw.timeFraction, Kw.pre, Kw.timeFraction)
          })
        }
        return uw
      }
      createAnimationFrameWithoutPrecomputes(ww, Pw, Uw) {
        let Fw, Dw, uw = null;
        var jw;
        if ("object" === typeof Pw && "point" in Pw) uw = null !== (jw = Pw.HU) && void 0 !== jw ? jw : null, Fw = Pw.point, Dw = Pw.point;
        else if ("object" === typeof Pw && "pre" in Pw) {
          var pw;
          uw = null !== (pw = Pw.HU) && void 0 !== pw ? pw : null, Fw = Pw.pre, Dw = Pw.post
        } else Fw = Pw, Dw = Pw;
        return {
          timeFraction: ww,
          HU: this.createLerpMode(uw),
          pre: Uw(Fw),
          post: Uw(Dw)
        }
      }
      createLerpMode(ww) {
        return null === ww ? Fw.l.Linear : Lw.LERP_MODE_SCHEMA_MAPPING[ww]
      }
    }
    Lw.LERP_MODE_SCHEMA_MAPPING = {
      linear: Fw.l.Linear,
      "catmull-rom-spline": Fw.l.CatmullRomSpline
    };
    class Kw {
      constructor(ww) {
        this.animationSchema = ww
      }
      createAnimationScript() {
        const {
          animation_length: ww,
          loop: Pw,
          bones: Uw
        } = this.animationSchema;
        return {
          sU: Math.round(1e3 * ww),
          aU: this.createLoopMode(null !== Pw && void 0 !== Pw && Pw),
          AU: this.createNodeSkeletonAnimationScript(null !== Uw && void 0 !== Uw ? Uw : null)
        }
      }
      createLoopMode(ww) {
        switch (ww) {
          case !1:
            return Fw.m.NoLoop;
          case !0:
            return Fw.m.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Fw.m.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ww}`)
      }
      createNodeSkeletonAnimationScript(ww) {
        if (null === ww) return null;
        const Pw = {};
        for (const Uw in ww) {
          const Fw = ww[Uw];
          Pw[Uw] = this.createNodeAnimationScript(Fw)
        }
        return Pw
      }
      createNodeAnimationScript(ww) {
        const {
          rotation: Pw,
          position: Uw,
          scale: Fw
        } = ww;
        return {
          rotation: this.createAnimationTimeline(null !== Pw && void 0 !== Pw ? Pw : null, nw, Qw, !0),
          position: this.createAnimationTimeline(null !== Uw && void 0 !== Uw ? Uw : null, aw, Ew, !1),
          scale: this.createAnimationTimeline(null !== Fw && void 0 !== Fw ? Fw : null, Zw, Ew, !1)
        }
      }
      createAnimationTimeline(ww, Pw, Uw, Fw) {
        if (null === ww) return [];
        (Array.isArray(ww) || "number" === typeof ww) && (ww = {
          "0.0": ww
        });
        const Dw = Object.entries(ww).map((ww => {
          let [Uw, Fw] = ww;
          const Dw = Number(Uw) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Dw, Fw, Pw)
        })).filter(tw);
        Dw.sort(((ww, Pw) => ww.timeFraction - Pw.timeFraction)), Fw && function(ww) {
          for (let Pw = 1; Pw < ww.length; Pw++) {
            const Uw = ww[Pw - 1].post,
              Fw = ww[Pw],
              Dw = Aw(Fw.pre),
              uw = Aw(Fw.post),
              jw = dw(Uw, Fw.pre);
            dw(Uw, Dw) < jw && (ww[Pw] = {
              ...Fw,
              pre: Dw,
              post: uw
            })
          }
        }(Dw);
        const uw = [];
        for (let Lw = 0; Lw < Dw.length; Lw++) {
          var jw, pw, ow;
          const ww = Dw[Lw],
            Pw = null !== (jw = Dw[Lw - 1]) && void 0 !== jw ? jw : ww,
            Fw = null !== (pw = Dw[Lw + 1]) && void 0 !== pw ? pw : ww,
            Kw = null !== (ow = Dw[Lw + 2]) && void 0 !== ow ? ow : Fw;
          uw.push({
            ...ww,
            ...Uw(Pw.post, Pw.timeFraction, ww.post, ww.timeFraction, Fw.pre, Fw.timeFraction, Kw.pre, Kw.timeFraction)
          })
        }
        return uw
      }
      createAnimationFrameWithoutPrecomputes(ww, Pw, Uw) {
        let Fw, Dw, uw = null;
        if ("object" === typeof Pw && "post" in Pw) {
          var jw;
          uw = null !== (jw = Pw.lerp_mode) && void 0 !== jw ? jw : null, Dw = Uw(Pw.post), Fw = void 0 !== Pw.pre ? Uw(Pw.pre) : Dw
        } else {
          const ww = Uw(Pw);
          Dw = ww, Fw = ww
        }
        return {
          timeFraction: ww,
          HU: this.createLerpMode(uw),
          pre: Fw,
          post: Dw
        }
      }
      createLerpMode(ww) {
        return null === ww ? Fw.l.Linear : Kw.LERP_MODE_SCHEMA_MAPPING[ww]
      }
    }

    function tw(ww) {
      return Number.isFinite(ww.timeFraction) && ew(ww.pre) && ew(ww.post)
    }

    function ew(ww) {
      return Number.isFinite(ww[0]) && Number.isFinite(ww[1]) && Number.isFinite(ww[2])
    }

    function Qw(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
      const ow = uw - Pw,
        Lw = uw - Fw,
        Kw = pw - Fw,
        tw = [null, null, null];
      for (let ew = 0; ew < tw.length; ew++) tw[ew] = hw(ww[ew], Uw[ew], Dw[ew], jw[ew], ow, Kw);
      return {
        qU: Lw,
        MU: tw
      }
    }

    function hw(ww, Pw, Uw, Fw, uw, jw) {
      return {
        fU: Dw.c.computeShortestRotation(ww, Uw) / uw,
        BU: Dw.c.computeShortestRotation(Pw, Fw) / jw,
        delta: Dw.c.computeShortestRotation(Pw, Uw)
      }
    }

    function Ew(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
      const ow = uw - Pw,
        Lw = uw - Fw,
        Kw = pw - Fw,
        tw = [null, null, null];
      for (let ew = 0; ew < tw.length; ew++) tw[ew] = {
        fU: (Dw[ew] - ww[ew]) / ow,
        BU: (jw[ew] - Uw[ew]) / Kw,
        delta: Dw[ew] - Uw[ew]
      };
      return {
        qU: Lw,
        MU: tw
      }
    }

    function Zw(ww) {
      return gw("number" === typeof ww ? [ww, ww, ww] : ww)
    }

    function gw(ww) {
      return [Ww(ww[0]), Ww(ww[1]), Ww(ww[2])]
    }

    function Ww(ww) {
      return Number.isFinite(ww) ? Math.min(jw.k, Math.max(-jw.k, ww)) : ww
    }

    function nw(ww) {
      const [Pw, Uw, Fw] = ww, jw = -(0, uw.j)(Pw), pw = -(0, uw.j)(Uw), ow = (0, uw.j)(Fw), Lw = Dw.c.quaternionFromEulerZYX(jw, pw, ow);
      return Dw.c.eulerYXZFromQuaternion(Lw)
    }
    Kw.LERP_MODE_SCHEMA_MAPPING = {
      linear: Fw.l.Linear,
      catmullrom: Fw.l.CatmullRomSpline
    };
    const sw = 1 / 16;

    function aw(ww) {
      return [-ww[0] * sw, ww[1] * sw, ww[2] * sw]
    }

    function Aw(ww) {
      const [Pw, Uw, Fw] = ww;
      return [Pw >= 0 ? Math.PI - Pw : -Math.PI - Pw, lw(Uw + Math.PI), lw(Fw + Math.PI)]
    }

    function lw(ww) {
      return Dw.c.mod(ww + Math.PI, 2 * Math.PI) - Math.PI
    }

    function dw(ww, Pw) {
      return Math.abs(Dw.c.computeShortestRotation(ww[0], Pw[0])) + Math.abs(Dw.c.computeShortestRotation(ww[1], Pw[1])) + Math.abs(Dw.c.computeShortestRotation(ww[2], Pw[2]))
    }
    const Hw = new Lw
  },
  41705: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      i: () => uw,
      l: () => Fw,
      m: () => Dw
    });
    let Fw = function(ww) {
        return ww[ww.Linear = 0] = "Linear", ww[ww.CatmullRomSpline = 1] = "CatmullRomSpline", ww
      }({}),
      Dw = function(ww) {
        return ww[ww.NoLoop = 0] = "NoLoop", ww[ww.LoopOnLastFrame = 1] = "LoopOnLastFrame", ww[ww.HoldOnLastFrame = 2] = "HoldOnLastFrame", ww
      }({}),
      uw = function(ww) {
        return ww[ww.Movement = 0] = "Movement", ww[ww.Action = 1] = "Action", ww[ww.Emote = 2] = "Emote", ww[ww.Custom = 3] = "Custom", ww
      }({}),
      jw = function(ww) {
        return ww[ww.Start = 0] = "Start", ww[ww.Stop = 1] = "Stop", ww
      }({})
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);