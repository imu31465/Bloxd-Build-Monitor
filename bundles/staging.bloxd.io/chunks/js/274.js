export const id = 274;
export const ids = [274];
export const modules = {
  39123: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      h: () => Ks,
      i: () => ws
    });
    const Ts = 1024,
      ws = 16,
      Ds = 36e4;
    class Ks {
      constructor(ss) {
        this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Array(ss)
      }
      clampToLimits() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss])
            for (let Qs = 3 * ss; Qs < 3 * ss + 3; Qs++) {
              const ss = this.rotation[Qs],
                fs = this.position[Qs],
                Ks = this.scale[Qs];
              ss >= -36e4 && ss <= Ds || (this.rotation[Qs] = Fs(ss, Ds)), fs >= -1024 && fs <= Ts || (this.position[Qs] = Fs(fs, Ts)), Ks >= -ws && Ks <= ws || (this.scale[Qs] = Fs(Ks, ws, 1))
            }
      }
      reset() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss]) {
            this.touched[ss] = 0;
            for (let Qs = 3 * ss; Qs < 3 * ss + 3; Qs++) this.rotation[Qs] = 0, this.position[Qs] = 0, this.scale[Qs] = 1
          }
      }
    }
    class ls {
      constructor(ss) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scaleDelta = new Float64Array(3 * ss), this.boneWeight = new Float64Array(ss), this.touched = new Uint8Array(ss), this.overrides = new Uint8Array(ss), this.touchedBones = new Int32Array(ss)
      }
      touch(ss, Qs, fs) {
        0 === this.touched[ss] && (this.touched[ss] = 1, this.touchedBones[this.touchedCount++] = ss), this.boneWeight[ss] += Qs, fs && (this.overrides[ss] = 1)
      }
      applyTo(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let ws = 0; ws < this.touchedCount; ws++) {
          const Ds = this.touchedBones[ws],
            Ks = this.boneWeight[Ds];
          if (fs || 1 === this.overrides[Ds]) {
            const fs = Qs * Math.min(1, Ks);
            for (let Qs = 3 * Ds; Qs < 3 * Ds + 3; Qs++) ss.rotation[Qs] += (this.rotation[Qs] / Ks - ss.rotation[Qs]) * fs, ss.position[Qs] += (this.position[Qs] / Ks - ss.position[Qs]) * fs, ss.scale[Qs] += (1 + this.scaleDelta[Qs] / Ks - ss.scale[Qs]) * fs
          } else {
            const fs = Ts && Ks > 1 ? Qs / Ks : Qs;
            for (let Qs = 3 * Ds; Qs < 3 * Ds + 3; Qs++) ss.rotation[Qs] += this.rotation[Qs] * fs, ss.position[Qs] += this.position[Qs] * fs, ss.scale[Qs] *= 1 + this.scaleDelta[Qs] * fs
          }
          ss.touched[Ds] = 1
        }
      }
      clear() {
        for (let ss = 0; ss < this.touchedCount; ss++) {
          const Qs = this.touchedBones[ss];
          this.touched[Qs] = 0, this.overrides[Qs] = 0, this.boneWeight[Qs] = 0;
          for (let ss = 3 * Qs; ss < 3 * Qs + 3; ss++) this.rotation[ss] = 0, this.position[ss] = 0, this.scaleDelta[ss] = 0
        }
        this.touchedCount = 0
      }
    }

    function Fs(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ss) ? fs : Math.min(Qs, Math.max(-Qs, ss))
    }
  },
  39115: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Fs,
      f: () => ls
    });
    var Ts = fs(39106),
      ws = fs(351),
      Ds = fs(2110),
      Ks = fs(39123);

    function ls(ss) {
      if ("jD" in ss) return hs.createAnimationScript(ss);
      return new Us(ss).createAnimationScript()
    }

    function Fs(ss, Qs, fs, ws) {
      const Ds = ss.jD <= 0 ? 1 : Qs + fs * Math.max(0, ws) / ss.jD;
      return ss.CD === Ts.i.LoopOnLastFrame ? Ds % 1 : ss.CD === Ts.i.NoLoop && Ds >= 1 ? null : Math.min(1, Ds)
    }
    class vs {
      createAnimationScript(ss) {
        const {
          jD: Qs,
          loop: fs,
          kD: Ts
        } = ss;
        return {
          jD: Math.round(Qs),
          CD: this.createLoopMode(null !== fs && void 0 !== fs && fs),
          kD: this.createNodeSkeletonAnimationScript(null !== Ts && void 0 !== Ts ? Ts : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return Ts.i.NoLoop;
          case !0:
            return Ts.i.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Ts.i.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const Qs = {};
        for (const fs in ss) {
          const Ts = ss[fs];
          Qs[fs] = this.createNodeAnimationScript(Ts)
        }
        return Qs
      }
      createNodeAnimationScript(ss) {
        const {
          timeline: Qs
        } = ss, fs = Qs.filter((ss => Number.isFinite(ss.timeFraction)));
        return fs.sort(((ss, Qs) => ss.timeFraction - Qs.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(fs, "rotation", Bs),
          position: this.createTimelineFromKeyframes(fs, "position", As),
          scale: this.createTimelineFromKeyframes(fs, "scale", As, ys)
        }
      }
      createTimelineFromKeyframes(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss;
        const ws = [];
        for (const vs of ss) {
          const ss = vs[Qs];
          if (ss) {
            const Qs = this.createAnimationFrameWithoutPrecomputes(vs.timeFraction, ss, Ts);
            Hs(Qs) && ws.push(Qs)
          }
        }
        const Ds = [];
        for (let vs = 0; vs < ws.length; vs++) {
          var Ks, ls, Fs;
          const ss = ws[vs],
            Qs = null !== (Ks = ws[vs - 1]) && void 0 !== Ks ? Ks : ss,
            Ts = null !== (ls = ws[vs + 1]) && void 0 !== ls ? ls : ss,
            Us = null !== (Fs = ws[vs + 2]) && void 0 !== Fs ? Fs : Ts;
          Ds.push({
            ...ss,
            ...fs(Qs.post, Qs.timeFraction, ss.post, ss.timeFraction, Ts.pre, Ts.timeFraction, Us.pre, Us.timeFraction)
          })
        }
        return Ds
      }
      createAnimationFrameWithoutPrecomputes(ss, Qs, fs) {
        let Ts, ws, Ds = null;
        var Ks;
        if ("object" === typeof Qs && "point" in Qs) Ds = null !== (Ks = Qs.LD) && void 0 !== Ks ? Ks : null, Ts = Qs.point, ws = Qs.point;
        else if ("object" === typeof Qs && "pre" in Qs) {
          var ls;
          Ds = null !== (ls = Qs.LD) && void 0 !== ls ? ls : null, Ts = Qs.pre, ws = Qs.post
        } else Ts = Qs, ws = Qs;
        return {
          timeFraction: ss,
          LD: this.createLerpMode(Ds),
          pre: fs(Ts),
          post: fs(ws)
        }
      }
      createLerpMode(ss) {
        return null === ss ? Ts.e.Linear : vs.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }
    vs.LERP_MODE_SCHEMA_MAPPING = {
      linear: Ts.e.Linear,
      "catmull-rom-spline": Ts.e.CatmullRomSpline
    };
    class Us {
      constructor(ss) {
        this.animationSchema = ss
      }
      createAnimationScript() {
        const {
          animation_length: ss,
          loop: Qs,
          bones: fs
        } = this.animationSchema;
        return {
          jD: Math.round(1e3 * ss),
          CD: this.createLoopMode(null !== Qs && void 0 !== Qs && Qs),
          kD: this.createNodeSkeletonAnimationScript(null !== fs && void 0 !== fs ? fs : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return Ts.i.NoLoop;
          case !0:
            return Ts.i.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Ts.i.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const Qs = {};
        for (const fs in ss) {
          const Ts = ss[fs];
          Qs[fs] = this.createNodeAnimationScript(Ts)
        }
        return Qs
      }
      createNodeAnimationScript(ss) {
        const {
          rotation: Qs,
          position: fs,
          scale: Ts
        } = ss;
        return {
          rotation: this.createAnimationTimeline(null !== Qs && void 0 !== Qs ? Qs : null, ns, Bs, !0),
          position: this.createAnimationTimeline(null !== fs && void 0 !== fs ? fs : null, cs, As, !1),
          scale: this.createAnimationTimeline(null !== Ts && void 0 !== Ts ? Ts : null, Ms, As, !1)
        }
      }
      createAnimationTimeline(ss, Qs, fs, Ts) {
        if (null === ss) return [];
        (Array.isArray(ss) || "number" === typeof ss) && (ss = {
          "0.0": ss
        });
        const ws = Object.entries(ss).map((ss => {
          let [fs, Ts] = ss;
          const ws = Number(fs) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(ws, Ts, Qs)
        })).filter(Hs);
        ws.sort(((ss, Qs) => ss.timeFraction - Qs.timeFraction)), Ts && function(ss) {
          for (let Qs = 1; Qs < ss.length; Qs++) {
            const fs = ss[Qs - 1].post,
              Ts = ss[Qs],
              ws = Gs(Ts.pre),
              Ds = Gs(Ts.post),
              Ks = ks(fs, Ts.pre);
            ks(fs, ws) < Ks && (ss[Qs] = {
              ...Ts,
              pre: ws,
              post: Ds
            })
          }
        }(ws);
        const Ds = [];
        for (let vs = 0; vs < ws.length; vs++) {
          var Ks, ls, Fs;
          const ss = ws[vs],
            Qs = null !== (Ks = ws[vs - 1]) && void 0 !== Ks ? Ks : ss,
            Ts = null !== (ls = ws[vs + 1]) && void 0 !== ls ? ls : ss,
            Us = null !== (Fs = ws[vs + 2]) && void 0 !== Fs ? Fs : Ts;
          Ds.push({
            ...ss,
            ...fs(Qs.post, Qs.timeFraction, ss.post, ss.timeFraction, Ts.pre, Ts.timeFraction, Us.pre, Us.timeFraction)
          })
        }
        return Ds
      }
      createAnimationFrameWithoutPrecomputes(ss, Qs, fs) {
        let Ts, ws, Ds = null;
        if ("object" === typeof Qs && "post" in Qs) {
          var Ks;
          Ds = null !== (Ks = Qs.lerp_mode) && void 0 !== Ks ? Ks : null, ws = fs(Qs.post), Ts = void 0 !== Qs.pre ? fs(Qs.pre) : ws
        } else {
          const ss = fs(Qs);
          ws = ss, Ts = ss
        }
        return {
          timeFraction: ss,
          LD: this.createLerpMode(Ds),
          pre: Ts,
          post: ws
        }
      }
      createLerpMode(ss) {
        return null === ss ? Ts.e.Linear : Us.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }

    function Hs(ss) {
      return Number.isFinite(ss.timeFraction) && as(ss.pre) && as(ss.post)
    }

    function as(ss) {
      return Number.isFinite(ss[0]) && Number.isFinite(ss[1]) && Number.isFinite(ss[2])
    }

    function Bs(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
      const Fs = Ds - Qs,
        vs = Ds - Ts,
        Us = ls - Ts,
        Hs = [null, null, null];
      for (let as = 0; as < Hs.length; as++) Hs[as] = Os(ss[as], fs[as], ws[as], Ks[as], Fs, Us);
      return {
        dD: vs,
        tD: Hs
      }
    }

    function Os(ss, Qs, fs, Ts, Ds, Ks) {
      return {
        rD: ws.b.computeShortestRotation(ss, fs) / Ds,
        uD: ws.b.computeShortestRotation(Qs, Ts) / Ks,
        delta: ws.b.computeShortestRotation(Qs, fs)
      }
    }

    function As(ss, Qs, fs, Ts, ws, Ds, Ks, ls) {
      const Fs = Ds - Qs,
        vs = Ds - Ts,
        Us = ls - Ts,
        Hs = [null, null, null];
      for (let as = 0; as < Hs.length; as++) Hs[as] = {
        rD: (ws[as] - ss[as]) / Fs,
        uD: (Ks[as] - fs[as]) / Us,
        delta: ws[as] - fs[as]
      };
      return {
        dD: vs,
        tD: Hs
      }
    }

    function Ms(ss) {
      return ys("number" === typeof ss ? [ss, ss, ss] : ss)
    }

    function ys(ss) {
      return [es(ss[0]), es(ss[1]), es(ss[2])]
    }

    function es(ss) {
      return Number.isFinite(ss) ? Math.min(Ks.i, Math.max(-Ks.i, ss)) : ss
    }

    function ns(ss) {
      const [Qs, fs, Ts] = ss, Ks = -(0, Ds.f)(Qs), ls = -(0, Ds.f)(fs), Fs = (0, Ds.f)(Ts), vs = ws.b.quaternionFromEulerZYX(Ks, ls, Fs);
      return ws.b.eulerYXZFromQuaternion(vs)
    }
    Us.LERP_MODE_SCHEMA_MAPPING = {
      linear: Ts.e.Linear,
      catmullrom: Ts.e.CatmullRomSpline
    };
    const Ns = 1 / 16;

    function cs(ss) {
      return [-ss[0] * Ns, ss[1] * Ns, ss[2] * Ns]
    }

    function Gs(ss) {
      const [Qs, fs, Ts] = ss;
      return [Qs >= 0 ? Math.PI - Qs : -Math.PI - Qs, Cs(fs + Math.PI), Cs(Ts + Math.PI)]
    }

    function Cs(ss) {
      return ws.b.mod(ss + Math.PI, 2 * Math.PI) - Math.PI
    }

    function ks(ss, Qs) {
      return Math.abs(ws.b.computeShortestRotation(ss[0], Qs[0])) + Math.abs(ws.b.computeShortestRotation(ss[1], Qs[1])) + Math.abs(ws.b.computeShortestRotation(ss[2], Qs[2]))
    }
    const hs = new vs
  },
  39106: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      d: () => Ds,
      e: () => Ts,
      i: () => ws
    });
    let Ts = function(ss) {
        return ss[ss.Linear = 0] = "Linear", ss[ss.CatmullRomSpline = 1] = "CatmullRomSpline", ss
      }({}),
      ws = function(ss) {
        return ss[ss.NoLoop = 0] = "NoLoop", ss[ss.LoopOnLastFrame = 1] = "LoopOnLastFrame", ss[ss.HoldOnLastFrame = 2] = "HoldOnLastFrame", ss
      }({}),
      Ds = function(ss) {
        return ss[ss.Movement = 0] = "Movement", ss[ss.Action = 1] = "Action", ss[ss.Emote = 2] = "Emote", ss[ss.Custom = 3] = "Custom", ss
      }({}),
      Ks = function(ss) {
        return ss[ss.Start = 0] = "Start", ss[ss.Stop = 1] = "Stop", ss
      }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);