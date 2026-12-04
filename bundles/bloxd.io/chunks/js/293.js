export const id = 293;
export const ids = [293];
export const modules = {
  40147: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      f: () => bs,
      h: () => as
    });
    const Ps = 1024,
      as = 16,
      Ys = 36e4;
    class bs {
      constructor(ss) {
        this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Array(ss)
      }
      clampToLimits() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss])
            for (let Ms = 3 * ss; Ms < 3 * ss + 3; Ms++) {
              const ss = this.rotation[Ms],
                qs = this.position[Ms],
                bs = this.scale[Ms];
              ss >= -36e4 && ss <= Ys || (this.rotation[Ms] = vs(ss, Ys)), qs >= -1024 && qs <= Ps || (this.position[Ms] = vs(qs, Ps)), bs >= -as && bs <= as || (this.scale[Ms] = vs(bs, as, 1))
            }
      }
      reset() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss]) {
            this.touched[ss] = 0;
            for (let Ms = 3 * ss; Ms < 3 * ss + 3; Ms++) this.rotation[Ms] = 0, this.position[Ms] = 0, this.scale[Ms] = 1
          }
      }
    }
    class gs {
      constructor(ss) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scaleDelta = new Float64Array(3 * ss), this.boneWeight = new Float64Array(ss), this.touched = new Uint8Array(ss), this.overrides = new Uint8Array(ss), this.touchedBones = new Int32Array(ss)
      }
      touch(ss, Ms, qs) {
        0 === this.touched[ss] && (this.touched[ss] = 1, this.touchedBones[this.touchedCount++] = ss), this.boneWeight[ss] += Ms, qs && (this.overrides[ss] = 1)
      }
      applyTo(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let as = 0; as < this.touchedCount; as++) {
          const Ys = this.touchedBones[as],
            bs = this.boneWeight[Ys];
          if (qs || 1 === this.overrides[Ys]) {
            const qs = Ms * Math.min(1, bs);
            for (let Ms = 3 * Ys; Ms < 3 * Ys + 3; Ms++) ss.rotation[Ms] += (this.rotation[Ms] / bs - ss.rotation[Ms]) * qs, ss.position[Ms] += (this.position[Ms] / bs - ss.position[Ms]) * qs, ss.scale[Ms] += (1 + this.scaleDelta[Ms] / bs - ss.scale[Ms]) * qs
          } else {
            const qs = Ps && bs > 1 ? Ms / bs : Ms;
            for (let Ms = 3 * Ys; Ms < 3 * Ys + 3; Ms++) ss.rotation[Ms] += this.rotation[Ms] * qs, ss.position[Ms] += this.position[Ms] * qs, ss.scale[Ms] *= 1 + this.scaleDelta[Ms] * qs
          }
          ss.touched[Ys] = 1
        }
      }
      clear() {
        for (let ss = 0; ss < this.touchedCount; ss++) {
          const Ms = this.touchedBones[ss];
          this.touched[Ms] = 0, this.overrides[Ms] = 0, this.boneWeight[Ms] = 0;
          for (let ss = 3 * Ms; ss < 3 * Ms + 3; ss++) this.rotation[ss] = 0, this.position[ss] = 0, this.scaleDelta[ss] = 0
        }
        this.touchedCount = 0
      }
    }

    function vs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ss) ? qs : Math.min(Ms, Math.max(-Ms, ss))
    }
  },
  40142: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs,
      c: () => gs
    });
    var Ps = qs(40131),
      as = qs(450),
      Ys = qs(2326),
      bs = qs(40147);

    function gs(ss) {
      if ("vs" in ss) return cs.createAnimationScript(ss);
      return new zs(ss).createAnimationScript()
    }

    function vs(ss, Ms, qs, as) {
      const Ys = ss.vs <= 0 ? 1 : Ms + qs * Math.max(0, as) / ss.vs;
      return ss.Fs === Ps.h.LoopOnLastFrame ? Ys % 1 : ss.Fs === Ps.h.NoLoop && Ys >= 1 ? null : Math.min(1, Ys)
    }
    class Fs {
      createAnimationScript(ss) {
        const {
          vs: Ms,
          loop: qs,
          zs: Ps
        } = ss;
        return {
          vs: Math.round(Ms),
          Fs: this.createLoopMode(null !== qs && void 0 !== qs && qs),
          zs: this.createNodeSkeletonAnimationScript(null !== Ps && void 0 !== Ps ? Ps : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return Ps.h.NoLoop;
          case !0:
            return Ps.h.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Ps.h.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const Ms = {};
        for (const qs in ss) {
          const Ps = ss[qs];
          Ms[qs] = this.createNodeAnimationScript(Ps)
        }
        return Ms
      }
      createNodeAnimationScript(ss) {
        const {
          timeline: Ms
        } = ss, qs = Ms.filter((ss => Number.isFinite(ss.timeFraction)));
        return qs.sort(((ss, Ms) => ss.timeFraction - Ms.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(qs, "rotation", os),
          position: this.createTimelineFromKeyframes(qs, "position", Os),
          scale: this.createTimelineFromKeyframes(qs, "scale", Os, Ds)
        }
      }
      createTimelineFromKeyframes(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss;
        const as = [];
        for (const Fs of ss) {
          const ss = Fs[Ms];
          if (ss) {
            const Ms = this.createAnimationFrameWithoutPrecomputes(Fs.timeFraction, ss, Ps);
            Xs(Ms) && as.push(Ms)
          }
        }
        const Ys = [];
        for (let Fs = 0; Fs < as.length; Fs++) {
          var bs, gs, vs;
          const ss = as[Fs],
            Ms = null !== (bs = as[Fs - 1]) && void 0 !== bs ? bs : ss,
            Ps = null !== (gs = as[Fs + 1]) && void 0 !== gs ? gs : ss,
            zs = null !== (vs = as[Fs + 2]) && void 0 !== vs ? vs : Ps;
          Ys.push({
            ...ss,
            ...qs(Ms.post, Ms.timeFraction, ss.post, ss.timeFraction, Ps.pre, Ps.timeFraction, zs.pre, zs.timeFraction)
          })
        }
        return Ys
      }
      createAnimationFrameWithoutPrecomputes(ss, Ms, qs) {
        let Ps, as, Ys = null;
        var bs;
        if ("object" === typeof Ms && "point" in Ms) Ys = null !== (bs = Ms.os) && void 0 !== bs ? bs : null, Ps = Ms.point, as = Ms.point;
        else if ("object" === typeof Ms && "pre" in Ms) {
          var gs;
          Ys = null !== (gs = Ms.os) && void 0 !== gs ? gs : null, Ps = Ms.pre, as = Ms.post
        } else Ps = Ms, as = Ms;
        return {
          timeFraction: ss,
          os: this.createLerpMode(Ys),
          pre: qs(Ps),
          post: qs(as)
        }
      }
      createLerpMode(ss) {
        return null === ss ? Ps.e.Linear : Fs.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }
    Fs.LERP_MODE_SCHEMA_MAPPING = {
      linear: Ps.e.Linear,
      "catmull-rom-spline": Ps.e.CatmullRomSpline
    };
    class zs {
      constructor(ss) {
        this.animationSchema = ss
      }
      createAnimationScript() {
        const {
          animation_length: ss,
          loop: Ms,
          bones: qs
        } = this.animationSchema;
        return {
          vs: Math.round(1e3 * ss),
          Fs: this.createLoopMode(null !== Ms && void 0 !== Ms && Ms),
          zs: this.createNodeSkeletonAnimationScript(null !== qs && void 0 !== qs ? qs : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return Ps.h.NoLoop;
          case !0:
            return Ps.h.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Ps.h.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const Ms = {};
        for (const qs in ss) {
          const Ps = ss[qs];
          Ms[qs] = this.createNodeAnimationScript(Ps)
        }
        return Ms
      }
      createNodeAnimationScript(ss) {
        const {
          rotation: Ms,
          position: qs,
          scale: Ps
        } = ss;
        return {
          rotation: this.createAnimationTimeline(null !== Ms && void 0 !== Ms ? Ms : null, Gs, os, !0),
          position: this.createAnimationTimeline(null !== qs && void 0 !== qs ? qs : null, Us, Os, !1),
          scale: this.createAnimationTimeline(null !== Ps && void 0 !== Ps ? Ps : null, is, Os, !1)
        }
      }
      createAnimationTimeline(ss, Ms, qs, Ps) {
        if (null === ss) return [];
        (Array.isArray(ss) || "number" === typeof ss) && (ss = {
          "0.0": ss
        });
        const as = Object.entries(ss).map((ss => {
          let [qs, Ps] = ss;
          const as = Number(qs) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(as, Ps, Ms)
        })).filter(Xs);
        as.sort(((ss, Ms) => ss.timeFraction - Ms.timeFraction)), Ps && function(ss) {
          for (let Ms = 1; Ms < ss.length; Ms++) {
            const qs = ss[Ms - 1].post,
              Ps = ss[Ms],
              as = Qs(Ps.pre),
              Ys = Qs(Ps.post),
              bs = Es(qs, Ps.pre);
            Es(qs, as) < bs && (ss[Ms] = {
              ...Ps,
              pre: as,
              post: Ys
            })
          }
        }(as);
        const Ys = [];
        for (let Fs = 0; Fs < as.length; Fs++) {
          var bs, gs, vs;
          const ss = as[Fs],
            Ms = null !== (bs = as[Fs - 1]) && void 0 !== bs ? bs : ss,
            Ps = null !== (gs = as[Fs + 1]) && void 0 !== gs ? gs : ss,
            zs = null !== (vs = as[Fs + 2]) && void 0 !== vs ? vs : Ps;
          Ys.push({
            ...ss,
            ...qs(Ms.post, Ms.timeFraction, ss.post, ss.timeFraction, Ps.pre, Ps.timeFraction, zs.pre, zs.timeFraction)
          })
        }
        return Ys
      }
      createAnimationFrameWithoutPrecomputes(ss, Ms, qs) {
        let Ps, as, Ys = null;
        if ("object" === typeof Ms && "post" in Ms) {
          var bs;
          Ys = null !== (bs = Ms.lerp_mode) && void 0 !== bs ? bs : null, as = qs(Ms.post), Ps = void 0 !== Ms.pre ? qs(Ms.pre) : as
        } else {
          const ss = qs(Ms);
          as = ss, Ps = ss
        }
        return {
          timeFraction: ss,
          os: this.createLerpMode(Ys),
          pre: Ps,
          post: as
        }
      }
      createLerpMode(ss) {
        return null === ss ? Ps.e.Linear : zs.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }

    function Xs(ss) {
      return Number.isFinite(ss.timeFraction) && ds(ss.pre) && ds(ss.post)
    }

    function ds(ss) {
      return Number.isFinite(ss[0]) && Number.isFinite(ss[1]) && Number.isFinite(ss[2])
    }

    function os(ss, Ms, qs, Ps, as, Ys, bs, gs) {
      const vs = Ys - Ms,
        Fs = Ys - Ps,
        zs = gs - Ps,
        Xs = [null, null, null];
      for (let ds = 0; ds < Xs.length; ds++) Xs[ds] = Bs(ss[ds], qs[ds], as[ds], bs[ds], vs, zs);
      return {
        Bs: Fs,
        Os: Xs
      }
    }

    function Bs(ss, Ms, qs, Ps, Ys, bs) {
      return {
        Gs: as.e.computeShortestRotation(ss, qs) / Ys,
        Zs: as.e.computeShortestRotation(Ms, Ps) / bs,
        delta: as.e.computeShortestRotation(Ms, qs)
      }
    }

    function Os(ss, Ms, qs, Ps, as, Ys, bs, gs) {
      const vs = Ys - Ms,
        Fs = Ys - Ps,
        zs = gs - Ps,
        Xs = [null, null, null];
      for (let ds = 0; ds < Xs.length; ds++) Xs[ds] = {
        Gs: (as[ds] - ss[ds]) / vs,
        Zs: (bs[ds] - qs[ds]) / zs,
        delta: as[ds] - qs[ds]
      };
      return {
        Bs: Fs,
        Os: Xs
      }
    }

    function is(ss) {
      return Ds("number" === typeof ss ? [ss, ss, ss] : ss)
    }

    function Ds(ss) {
      return [ts(ss[0]), ts(ss[1]), ts(ss[2])]
    }

    function ts(ss) {
      return Number.isFinite(ss) ? Math.min(bs.h, Math.max(-bs.h, ss)) : ss
    }

    function Gs(ss) {
      const [Ms, qs, Ps] = ss, bs = -(0, Ys.j)(Ms), gs = -(0, Ys.j)(qs), vs = (0, Ys.j)(Ps), Fs = as.e.quaternionFromEulerZYX(bs, gs, vs);
      return as.e.eulerYXZFromQuaternion(Fs)
    }
    zs.LERP_MODE_SCHEMA_MAPPING = {
      linear: Ps.e.Linear,
      catmullrom: Ps.e.CatmullRomSpline
    };
    const Zs = 1 / 16;

    function Us(ss) {
      return [-ss[0] * Zs, ss[1] * Zs, ss[2] * Zs]
    }

    function Qs(ss) {
      const [Ms, qs, Ps] = ss;
      return [Ms >= 0 ? Math.PI - Ms : -Math.PI - Ms, Ws(qs + Math.PI), Ws(Ps + Math.PI)]
    }

    function Ws(ss) {
      return as.e.mod(ss + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Es(ss, Ms) {
      return Math.abs(as.e.computeShortestRotation(ss[0], Ms[0])) + Math.abs(as.e.computeShortestRotation(ss[1], Ms[1])) + Math.abs(as.e.computeShortestRotation(ss[2], Ms[2]))
    }
    const cs = new Fs
  },
  40131: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      d: () => Ys,
      e: () => Ps,
      h: () => as
    });
    let Ps = function(ss) {
        return ss[ss.Linear = 0] = "Linear", ss[ss.CatmullRomSpline = 1] = "CatmullRomSpline", ss
      }({}),
      as = function(ss) {
        return ss[ss.NoLoop = 0] = "NoLoop", ss[ss.LoopOnLastFrame = 1] = "LoopOnLastFrame", ss[ss.HoldOnLastFrame = 2] = "HoldOnLastFrame", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.Movement = 0] = "Movement", ss[ss.Action = 1] = "Action", ss[ss.Emote = 2] = "Emote", ss[ss.Custom = 3] = "Custom", ss
      }({}),
      bs = function(ss) {
        return ss[ss.Start = 0] = "Start", ss[ss.Stop = 1] = "Stop", ss
      }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);