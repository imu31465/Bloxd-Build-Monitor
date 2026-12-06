export const id = 293;
export const ids = [293];
export const modules = {
  40233: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      f: () => Ps,
      j: () => os
    });
    const ks = 1024,
      os = 16,
      Es = 36e4;
    class Ps {
      constructor(ss) {
        this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Array(ss)
      }
      clampToLimits() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss])
            for (let Cs = 3 * ss; Cs < 3 * ss + 3; Cs++) {
              const ss = this.rotation[Cs],
                ts = this.position[Cs],
                Ps = this.scale[Cs];
              ss >= -36e4 && ss <= Es || (this.rotation[Cs] = zs(ss, Es)), ts >= -1024 && ts <= ks || (this.position[Cs] = zs(ts, ks)), Ps >= -os && Ps <= os || (this.scale[Cs] = zs(Ps, os, 1))
            }
      }
      reset() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss]) {
            this.touched[ss] = 0;
            for (let Cs = 3 * ss; Cs < 3 * ss + 3; Cs++) this.rotation[Cs] = 0, this.position[Cs] = 0, this.scale[Cs] = 1
          }
      }
    }
    class Os {
      constructor(ss) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scaleDelta = new Float64Array(3 * ss), this.boneWeight = new Float64Array(ss), this.touched = new Uint8Array(ss), this.overrides = new Uint8Array(ss), this.touchedBones = new Int32Array(ss)
      }
      touch(ss, Cs, ts) {
        0 === this.touched[ss] && (this.touched[ss] = 1, this.touchedBones[this.touchedCount++] = ss), this.boneWeight[ss] += Cs, ts && (this.overrides[ss] = 1)
      }
      applyTo(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let os = 0; os < this.touchedCount; os++) {
          const Es = this.touchedBones[os],
            Ps = this.boneWeight[Es];
          if (ts || 1 === this.overrides[Es]) {
            const ts = Cs * Math.min(1, Ps);
            for (let Cs = 3 * Es; Cs < 3 * Es + 3; Cs++) ss.rotation[Cs] += (this.rotation[Cs] / Ps - ss.rotation[Cs]) * ts, ss.position[Cs] += (this.position[Cs] / Ps - ss.position[Cs]) * ts, ss.scale[Cs] += (1 + this.scaleDelta[Cs] / Ps - ss.scale[Cs]) * ts
          } else {
            const ts = ks && Ps > 1 ? Cs / Ps : Cs;
            for (let Cs = 3 * Es; Cs < 3 * Es + 3; Cs++) ss.rotation[Cs] += this.rotation[Cs] * ts, ss.position[Cs] += this.position[Cs] * ts, ss.scale[Cs] *= 1 + this.scaleDelta[Cs] * ts
          }
          ss.touched[Es] = 1
        }
      }
      clear() {
        for (let ss = 0; ss < this.touchedCount; ss++) {
          const Cs = this.touchedBones[ss];
          this.touched[Cs] = 0, this.overrides[Cs] = 0, this.boneWeight[Cs] = 0;
          for (let ss = 3 * Cs; ss < 3 * Cs + 3; ss++) this.rotation[ss] = 0, this.position[ss] = 0, this.scaleDelta[ss] = 0
        }
        this.touchedCount = 0
      }
    }

    function zs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ss) ? ts : Math.min(Cs, Math.max(-Cs, ss))
    }
  },
  40230: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => zs,
      h: () => Os
    });
    var ks = ts(40224),
      os = ts(404),
      Es = ts(2291),
      Ps = ts(40233);

    function Os(ss) {
      if ("zs" in ss) return ls.createAnimationScript(ss);
      return new ps(ss).createAnimationScript()
    }

    function zs(ss, Cs, ts, os) {
      const Es = ss.zs <= 0 ? 1 : Cs + ts * Math.max(0, os) / ss.zs;
      return ss.hs === ks.i.LoopOnLastFrame ? Es % 1 : ss.hs === ks.i.NoLoop && Es >= 1 ? null : Math.min(1, Es)
    }
    class hs {
      createAnimationScript(ss) {
        const {
          zs: Cs,
          loop: ts,
          ps: ks
        } = ss;
        return {
          zs: Math.round(Cs),
          hs: this.createLoopMode(null !== ts && void 0 !== ts && ts),
          ps: this.createNodeSkeletonAnimationScript(null !== ks && void 0 !== ks ? ks : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return ks.i.NoLoop;
          case !0:
            return ks.i.LoopOnLastFrame;
          case "hold-on-last-frame":
            return ks.i.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const Cs = {};
        for (const ts in ss) {
          const ks = ss[ts];
          Cs[ts] = this.createNodeAnimationScript(ks)
        }
        return Cs
      }
      createNodeAnimationScript(ss) {
        const {
          timeline: Cs
        } = ss, ts = Cs.filter((ss => Number.isFinite(ss.timeFraction)));
        return ts.sort(((ss, Cs) => ss.timeFraction - Cs.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(ts, "rotation", qs),
          position: this.createTimelineFromKeyframes(ts, "position", Hs),
          scale: this.createTimelineFromKeyframes(ts, "scale", Hs, Ms)
        }
      }
      createTimelineFromKeyframes(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss;
        const os = [];
        for (const hs of ss) {
          const ss = hs[Cs];
          if (ss) {
            const Cs = this.createAnimationFrameWithoutPrecomputes(hs.timeFraction, ss, ks);
            xs(Cs) && os.push(Cs)
          }
        }
        const Es = [];
        for (let hs = 0; hs < os.length; hs++) {
          var Ps, Os, zs;
          const ss = os[hs],
            Cs = null !== (Ps = os[hs - 1]) && void 0 !== Ps ? Ps : ss,
            ks = null !== (Os = os[hs + 1]) && void 0 !== Os ? Os : ss,
            ps = null !== (zs = os[hs + 2]) && void 0 !== zs ? zs : ks;
          Es.push({
            ...ss,
            ...ts(Cs.post, Cs.timeFraction, ss.post, ss.timeFraction, ks.pre, ks.timeFraction, ps.pre, ps.timeFraction)
          })
        }
        return Es
      }
      createAnimationFrameWithoutPrecomputes(ss, Cs, ts) {
        let ks, os, Es = null;
        var Ps;
        if ("object" === typeof Cs && "point" in Cs) Es = null !== (Ps = Cs.qs) && void 0 !== Ps ? Ps : null, ks = Cs.point, os = Cs.point;
        else if ("object" === typeof Cs && "pre" in Cs) {
          var Os;
          Es = null !== (Os = Cs.qs) && void 0 !== Os ? Os : null, ks = Cs.pre, os = Cs.post
        } else ks = Cs, os = Cs;
        return {
          timeFraction: ss,
          qs: this.createLerpMode(Es),
          pre: ts(ks),
          post: ts(os)
        }
      }
      createLerpMode(ss) {
        return null === ss ? ks.f.Linear : hs.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }
    hs.LERP_MODE_SCHEMA_MAPPING = {
      linear: ks.f.Linear,
      "catmull-rom-spline": ks.f.CatmullRomSpline
    };
    class ps {
      constructor(ss) {
        this.animationSchema = ss
      }
      createAnimationScript() {
        const {
          animation_length: ss,
          loop: Cs,
          bones: ts
        } = this.animationSchema;
        return {
          zs: Math.round(1e3 * ss),
          hs: this.createLoopMode(null !== Cs && void 0 !== Cs && Cs),
          ps: this.createNodeSkeletonAnimationScript(null !== ts && void 0 !== ts ? ts : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return ks.i.NoLoop;
          case !0:
            return ks.i.LoopOnLastFrame;
          case "hold_on_last_frame":
            return ks.i.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const Cs = {};
        for (const ts in ss) {
          const ks = ss[ts];
          Cs[ts] = this.createNodeAnimationScript(ks)
        }
        return Cs
      }
      createNodeAnimationScript(ss) {
        const {
          rotation: Cs,
          position: ts,
          scale: ks
        } = ss;
        return {
          rotation: this.createAnimationTimeline(null !== Cs && void 0 !== Cs ? Cs : null, Xs, qs, !0),
          position: this.createAnimationTimeline(null !== ts && void 0 !== ts ? ts : null, Ss, Hs, !1),
          scale: this.createAnimationTimeline(null !== ks && void 0 !== ks ? ks : null, Ts, Hs, !1)
        }
      }
      createAnimationTimeline(ss, Cs, ts, ks) {
        if (null === ss) return [];
        (Array.isArray(ss) || "number" === typeof ss) && (ss = {
          "0.0": ss
        });
        const os = Object.entries(ss).map((ss => {
          let [ts, ks] = ss;
          const os = Number(ts) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(os, ks, Cs)
        })).filter(xs);
        os.sort(((ss, Cs) => ss.timeFraction - Cs.timeFraction)), ks && function(ss) {
          for (let Cs = 1; Cs < ss.length; Cs++) {
            const ts = ss[Cs - 1].post,
              ks = ss[Cs],
              os = us(ks.pre),
              Es = us(ks.post),
              Ps = vs(ts, ks.pre);
            vs(ts, os) < Ps && (ss[Cs] = {
              ...ks,
              pre: os,
              post: Es
            })
          }
        }(os);
        const Es = [];
        for (let hs = 0; hs < os.length; hs++) {
          var Ps, Os, zs;
          const ss = os[hs],
            Cs = null !== (Ps = os[hs - 1]) && void 0 !== Ps ? Ps : ss,
            ks = null !== (Os = os[hs + 1]) && void 0 !== Os ? Os : ss,
            ps = null !== (zs = os[hs + 2]) && void 0 !== zs ? zs : ks;
          Es.push({
            ...ss,
            ...ts(Cs.post, Cs.timeFraction, ss.post, ss.timeFraction, ks.pre, ks.timeFraction, ps.pre, ps.timeFraction)
          })
        }
        return Es
      }
      createAnimationFrameWithoutPrecomputes(ss, Cs, ts) {
        let ks, os, Es = null;
        if ("object" === typeof Cs && "post" in Cs) {
          var Ps;
          Es = null !== (Ps = Cs.lerp_mode) && void 0 !== Ps ? Ps : null, os = ts(Cs.post), ks = void 0 !== Cs.pre ? ts(Cs.pre) : os
        } else {
          const ss = ts(Cs);
          os = ss, ks = ss
        }
        return {
          timeFraction: ss,
          qs: this.createLerpMode(Es),
          pre: ks,
          post: os
        }
      }
      createLerpMode(ss) {
        return null === ss ? ks.f.Linear : ps.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }

    function xs(ss) {
      return Number.isFinite(ss.timeFraction) && Ds(ss.pre) && Ds(ss.post)
    }

    function Ds(ss) {
      return Number.isFinite(ss[0]) && Number.isFinite(ss[1]) && Number.isFinite(ss[2])
    }

    function qs(ss, Cs, ts, ks, os, Es, Ps, Os) {
      const zs = Es - Cs,
        hs = Es - ks,
        ps = Os - ks,
        xs = [null, null, null];
      for (let Ds = 0; Ds < xs.length; Ds++) xs[Ds] = fs(ss[Ds], ts[Ds], os[Ds], Ps[Ds], zs, ps);
      return {
        Hs: hs,
        Ts: xs
      }
    }

    function fs(ss, Cs, ts, ks, Es, Ps) {
      return {
        ws: os.d.computeShortestRotation(ss, ts) / Es,
        Xs: os.d.computeShortestRotation(Cs, ks) / Ps,
        delta: os.d.computeShortestRotation(Cs, ts)
      }
    }

    function Hs(ss, Cs, ts, ks, os, Es, Ps, Os) {
      const zs = Es - Cs,
        hs = Es - ks,
        ps = Os - ks,
        xs = [null, null, null];
      for (let Ds = 0; Ds < xs.length; Ds++) xs[Ds] = {
        ws: (os[Ds] - ss[Ds]) / zs,
        Xs: (Ps[Ds] - ts[Ds]) / ps,
        delta: os[Ds] - ts[Ds]
      };
      return {
        Hs: hs,
        Ts: xs
      }
    }

    function Ts(ss) {
      return Ms("number" === typeof ss ? [ss, ss, ss] : ss)
    }

    function Ms(ss) {
      return [ws(ss[0]), ws(ss[1]), ws(ss[2])]
    }

    function ws(ss) {
      return Number.isFinite(ss) ? Math.min(Ps.j, Math.max(-Ps.j, ss)) : ss
    }

    function Xs(ss) {
      const [Cs, ts, ks] = ss, Ps = -(0, Es.k)(Cs), Os = -(0, Es.k)(ts), zs = (0, Es.k)(ks), hs = os.d.quaternionFromEulerZYX(Ps, Os, zs);
      return os.d.eulerYXZFromQuaternion(hs)
    }
    ps.LERP_MODE_SCHEMA_MAPPING = {
      linear: ks.f.Linear,
      catmullrom: ks.f.CatmullRomSpline
    };
    const As = 1 / 16;

    function Ss(ss) {
      return [-ss[0] * As, ss[1] * As, ss[2] * As]
    }

    function us(ss) {
      const [Cs, ts, ks] = ss;
      return [Cs >= 0 ? Math.PI - Cs : -Math.PI - Cs, ns(ts + Math.PI), ns(ks + Math.PI)]
    }

    function ns(ss) {
      return os.d.mod(ss + Math.PI, 2 * Math.PI) - Math.PI
    }

    function vs(ss, Cs) {
      return Math.abs(os.d.computeShortestRotation(ss[0], Cs[0])) + Math.abs(os.d.computeShortestRotation(ss[1], Cs[1])) + Math.abs(os.d.computeShortestRotation(ss[2], Cs[2]))
    }
    const ls = new hs
  },
  40224: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      c: () => Es,
      f: () => ks,
      i: () => os
    });
    let ks = function(ss) {
        return ss[ss.Linear = 0] = "Linear", ss[ss.CatmullRomSpline = 1] = "CatmullRomSpline", ss
      }({}),
      os = function(ss) {
        return ss[ss.NoLoop = 0] = "NoLoop", ss[ss.LoopOnLastFrame = 1] = "LoopOnLastFrame", ss[ss.HoldOnLastFrame = 2] = "HoldOnLastFrame", ss
      }({}),
      Es = function(ss) {
        return ss[ss.Movement = 0] = "Movement", ss[ss.Action = 1] = "Action", ss[ss.Emote = 2] = "Emote", ss[ss.Custom = 3] = "Custom", ss
      }({}),
      Ps = function(ss) {
        return ss[ss.Start = 0] = "Start", ss[ss.Stop = 1] = "Stop", ss
      }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);