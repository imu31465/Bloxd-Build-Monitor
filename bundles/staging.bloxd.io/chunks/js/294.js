export const id = 294;
export const ids = [294];
export const modules = {
  40342: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Xs,
      f: () => Ys,
      h: () => Bs
    });
    const fs = 1024,
      Bs = 16,
      Gs = 36e4;
    class Ys {
      constructor(ss) {
        this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Array(ss)
      }
      clampToLimits() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss])
            for (let ds = 3 * ss; ds < 3 * ss + 3; ds++) {
              const ss = this.rotation[ds],
                xs = this.position[ds],
                Ys = this.scale[ds];
              ss >= -36e4 && ss <= Gs || (this.rotation[ds] = rs(ss, Gs)), xs >= -1024 && xs <= fs || (this.position[ds] = rs(xs, fs)), Ys >= -Bs && Ys <= Bs || (this.scale[ds] = rs(Ys, Bs, 1))
            }
      }
      reset() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss]) {
            this.touched[ss] = 0;
            for (let ds = 3 * ss; ds < 3 * ss + 3; ds++) this.rotation[ds] = 0, this.position[ds] = 0, this.scale[ds] = 1
          }
      }
    }
    class Xs {
      constructor(ss) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scaleDelta = new Float64Array(3 * ss), this.boneWeight = new Float64Array(ss), this.touched = new Uint8Array(ss), this.overrides = new Uint8Array(ss), this.touchedBones = new Int32Array(ss)
      }
      touch(ss, ds, xs) {
        0 === this.touched[ss] && (this.touched[ss] = 1, this.touchedBones[this.touchedCount++] = ss), this.boneWeight[ss] += ds, xs && (this.overrides[ss] = 1)
      }
      applyTo(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Bs = 0; Bs < this.touchedCount; Bs++) {
          const Gs = this.touchedBones[Bs],
            Ys = this.boneWeight[Gs];
          if (xs || 1 === this.overrides[Gs]) {
            const xs = ds * Math.min(1, Ys);
            for (let ds = 3 * Gs; ds < 3 * Gs + 3; ds++) ss.rotation[ds] += (this.rotation[ds] / Ys - ss.rotation[ds]) * xs, ss.position[ds] += (this.position[ds] / Ys - ss.position[ds]) * xs, ss.scale[ds] += (1 + this.scaleDelta[ds] / Ys - ss.scale[ds]) * xs
          } else {
            const xs = fs && Ys > 1 ? ds / Ys : ds;
            for (let ds = 3 * Gs; ds < 3 * Gs + 3; ds++) ss.rotation[ds] += this.rotation[ds] * xs, ss.position[ds] += this.position[ds] * xs, ss.scale[ds] *= 1 + this.scaleDelta[ds] * xs
          }
          ss.touched[Gs] = 1
        }
      }
      clear() {
        for (let ss = 0; ss < this.touchedCount; ss++) {
          const ds = this.touchedBones[ss];
          this.touched[ds] = 0, this.overrides[ds] = 0, this.boneWeight[ds] = 0;
          for (let ss = 3 * ds; ss < 3 * ds + 3; ss++) this.rotation[ss] = 0, this.position[ss] = 0, this.scaleDelta[ss] = 0
        }
        this.touchedCount = 0
      }
    }

    function rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ss) ? xs : Math.min(ds, Math.max(-ds, ss))
    }
  },
  40337: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Xs
    });
    var fs = xs(40330),
      Bs = xs(456),
      Gs = xs(2304),
      Ys = xs(40342);

    function Xs(ss) {
      if ("uJ" in ss) return bs.createAnimationScript(ss);
      return new qs(ss).createAnimationScript()
    }

    function rs(ss, ds, xs, Bs) {
      const Gs = ss.uJ <= 0 ? 1 : ds + xs * Math.max(0, Bs) / ss.uJ;
      return ss.gJ === fs.m.LoopOnLastFrame ? Gs % 1 : ss.gJ === fs.m.NoLoop && Gs >= 1 ? null : Math.min(1, Gs)
    }
    class Es {
      createAnimationScript(ss) {
        const {
          uJ: ds,
          loop: xs,
          eJ: fs
        } = ss;
        return {
          uJ: Math.round(ds),
          gJ: this.createLoopMode(null !== xs && void 0 !== xs && xs),
          eJ: this.createNodeSkeletonAnimationScript(null !== fs && void 0 !== fs ? fs : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return fs.m.NoLoop;
          case !0:
            return fs.m.LoopOnLastFrame;
          case "hold-on-last-frame":
            return fs.m.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const ds = {};
        for (const xs in ss) {
          const fs = ss[xs];
          ds[xs] = this.createNodeAnimationScript(fs)
        }
        return ds
      }
      createNodeAnimationScript(ss) {
        const {
          timeline: ds
        } = ss, xs = ds.filter((ss => Number.isFinite(ss.timeFraction)));
        return xs.sort(((ss, ds) => ss.timeFraction - ds.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(xs, "rotation", ws),
          position: this.createTimelineFromKeyframes(xs, "position", Vs),
          scale: this.createTimelineFromKeyframes(xs, "scale", Vs, is)
        }
      }
      createTimelineFromKeyframes(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss;
        const Bs = [];
        for (const Es of ss) {
          const ss = Es[ds];
          if (ss) {
            const ds = this.createAnimationFrameWithoutPrecomputes(Es.timeFraction, ss, fs);
            Ns(ds) && Bs.push(ds)
          }
        }
        const Gs = [];
        for (let Es = 0; Es < Bs.length; Es++) {
          var Ys, Xs, rs;
          const ss = Bs[Es],
            ds = null !== (Ys = Bs[Es - 1]) && void 0 !== Ys ? Ys : ss,
            fs = null !== (Xs = Bs[Es + 1]) && void 0 !== Xs ? Xs : ss,
            qs = null !== (rs = Bs[Es + 2]) && void 0 !== rs ? rs : fs;
          Gs.push({
            ...ss,
            ...xs(ds.post, ds.timeFraction, ss.post, ss.timeFraction, fs.pre, fs.timeFraction, qs.pre, qs.timeFraction)
          })
        }
        return Gs
      }
      createAnimationFrameWithoutPrecomputes(ss, ds, xs) {
        let fs, Bs, Gs = null;
        var Ys;
        if ("object" === typeof ds && "point" in ds) Gs = null !== (Ys = ds.bJ) && void 0 !== Ys ? Ys : null, fs = ds.point, Bs = ds.point;
        else if ("object" === typeof ds && "pre" in ds) {
          var Xs;
          Gs = null !== (Xs = ds.bJ) && void 0 !== Xs ? Xs : null, fs = ds.pre, Bs = ds.post
        } else fs = ds, Bs = ds;
        return {
          timeFraction: ss,
          bJ: this.createLerpMode(Gs),
          pre: xs(fs),
          post: xs(Bs)
        }
      }
      createLerpMode(ss) {
        return null === ss ? fs.j.Linear : Es.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }
    Es.LERP_MODE_SCHEMA_MAPPING = {
      linear: fs.j.Linear,
      "catmull-rom-spline": fs.j.CatmullRomSpline
    };
    class qs {
      constructor(ss) {
        this.animationSchema = ss
      }
      createAnimationScript() {
        const {
          animation_length: ss,
          loop: ds,
          bones: xs
        } = this.animationSchema;
        return {
          uJ: Math.round(1e3 * ss),
          gJ: this.createLoopMode(null !== ds && void 0 !== ds && ds),
          eJ: this.createNodeSkeletonAnimationScript(null !== xs && void 0 !== xs ? xs : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return fs.m.NoLoop;
          case !0:
            return fs.m.LoopOnLastFrame;
          case "hold_on_last_frame":
            return fs.m.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const ds = {};
        for (const xs in ss) {
          const fs = ss[xs];
          ds[xs] = this.createNodeAnimationScript(fs)
        }
        return ds
      }
      createNodeAnimationScript(ss) {
        const {
          rotation: ds,
          position: xs,
          scale: fs
        } = ss;
        return {
          rotation: this.createAnimationTimeline(null !== ds && void 0 !== ds ? ds : null, ps, ws, !0),
          position: this.createAnimationTimeline(null !== xs && void 0 !== xs ? xs : null, gs, Vs, !1),
          scale: this.createAnimationTimeline(null !== fs && void 0 !== fs ? fs : null, Fs, Vs, !1)
        }
      }
      createAnimationTimeline(ss, ds, xs, fs) {
        if (null === ss) return [];
        (Array.isArray(ss) || "number" === typeof ss) && (ss = {
          "0.0": ss
        });
        const Bs = Object.entries(ss).map((ss => {
          let [xs, fs] = ss;
          const Bs = Number(xs) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Bs, fs, ds)
        })).filter(Ns);
        Bs.sort(((ss, ds) => ss.timeFraction - ds.timeFraction)), fs && function(ss) {
          for (let ds = 1; ds < ss.length; ds++) {
            const xs = ss[ds - 1].post,
              fs = ss[ds],
              Bs = es(fs.pre),
              Gs = es(fs.post),
              Ys = Ss(xs, fs.pre);
            Ss(xs, Bs) < Ys && (ss[ds] = {
              ...fs,
              pre: Bs,
              post: Gs
            })
          }
        }(Bs);
        const Gs = [];
        for (let Es = 0; Es < Bs.length; Es++) {
          var Ys, Xs, rs;
          const ss = Bs[Es],
            ds = null !== (Ys = Bs[Es - 1]) && void 0 !== Ys ? Ys : ss,
            fs = null !== (Xs = Bs[Es + 1]) && void 0 !== Xs ? Xs : ss,
            qs = null !== (rs = Bs[Es + 2]) && void 0 !== rs ? rs : fs;
          Gs.push({
            ...ss,
            ...xs(ds.post, ds.timeFraction, ss.post, ss.timeFraction, fs.pre, fs.timeFraction, qs.pre, qs.timeFraction)
          })
        }
        return Gs
      }
      createAnimationFrameWithoutPrecomputes(ss, ds, xs) {
        let fs, Bs, Gs = null;
        if ("object" === typeof ds && "post" in ds) {
          var Ys;
          Gs = null !== (Ys = ds.lerp_mode) && void 0 !== Ys ? Ys : null, Bs = xs(ds.post), fs = void 0 !== ds.pre ? xs(ds.pre) : Bs
        } else {
          const ss = xs(ds);
          Bs = ss, fs = ss
        }
        return {
          timeFraction: ss,
          bJ: this.createLerpMode(Gs),
          pre: fs,
          post: Bs
        }
      }
      createLerpMode(ss) {
        return null === ss ? fs.j.Linear : qs.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }

    function Ns(ss) {
      return Number.isFinite(ss.timeFraction) && Ks(ss.pre) && Ks(ss.post)
    }

    function Ks(ss) {
      return Number.isFinite(ss[0]) && Number.isFinite(ss[1]) && Number.isFinite(ss[2])
    }

    function ws(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
      const rs = Gs - ds,
        Es = Gs - fs,
        qs = Xs - fs,
        Ns = [null, null, null];
      for (let Ks = 0; Ks < Ns.length; Ks++) Ns[Ks] = Ls(ss[Ks], xs[Ks], Bs[Ks], Ys[Ks], rs, qs);
      return {
        WJ: Es,
        cJ: Ns
      }
    }

    function Ls(ss, ds, xs, fs, Gs, Ys) {
      return {
        vJ: Bs.e.computeShortestRotation(ss, xs) / Gs,
        UJ: Bs.e.computeShortestRotation(ds, fs) / Ys,
        delta: Bs.e.computeShortestRotation(ds, xs)
      }
    }

    function Vs(ss, ds, xs, fs, Bs, Gs, Ys, Xs) {
      const rs = Gs - ds,
        Es = Gs - fs,
        qs = Xs - fs,
        Ns = [null, null, null];
      for (let Ks = 0; Ks < Ns.length; Ks++) Ns[Ks] = {
        vJ: (Bs[Ks] - ss[Ks]) / rs,
        UJ: (Ys[Ks] - xs[Ks]) / qs,
        delta: Bs[Ks] - xs[Ks]
      };
      return {
        WJ: Es,
        cJ: Ns
      }
    }

    function Fs(ss) {
      return is("number" === typeof ss ? [ss, ss, ss] : ss)
    }

    function is(ss) {
      return [Os(ss[0]), Os(ss[1]), Os(ss[2])]
    }

    function Os(ss) {
      return Number.isFinite(ss) ? Math.min(Ys.h, Math.max(-Ys.h, ss)) : ss
    }

    function ps(ss) {
      const [ds, xs, fs] = ss, Ys = -(0, Gs.o)(ds), Xs = -(0, Gs.o)(xs), rs = (0, Gs.o)(fs), Es = Bs.e.quaternionFromEulerZYX(Ys, Xs, rs);
      return Bs.e.eulerYXZFromQuaternion(Es)
    }
    qs.LERP_MODE_SCHEMA_MAPPING = {
      linear: fs.j.Linear,
      catmullrom: fs.j.CatmullRomSpline
    };
    const us = 1 / 16;

    function gs(ss) {
      return [-ss[0] * us, ss[1] * us, ss[2] * us]
    }

    function es(ss) {
      const [ds, xs, fs] = ss;
      return [ds >= 0 ? Math.PI - ds : -Math.PI - ds, Rs(xs + Math.PI), Rs(fs + Math.PI)]
    }

    function Rs(ss) {
      return Bs.e.mod(ss + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Ss(ss, ds) {
      return Math.abs(Bs.e.computeShortestRotation(ss[0], ds[0])) + Math.abs(Bs.e.computeShortestRotation(ss[1], ds[1])) + Math.abs(Bs.e.computeShortestRotation(ss[2], ds[2]))
    }
    const bs = new Es
  },
  40330: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      f: () => Gs,
      j: () => fs,
      m: () => Bs
    });
    let fs = function(ss) {
        return ss[ss.Linear = 0] = "Linear", ss[ss.CatmullRomSpline = 1] = "CatmullRomSpline", ss
      }({}),
      Bs = function(ss) {
        return ss[ss.NoLoop = 0] = "NoLoop", ss[ss.LoopOnLastFrame = 1] = "LoopOnLastFrame", ss[ss.HoldOnLastFrame = 2] = "HoldOnLastFrame", ss
      }({}),
      Gs = function(ss) {
        return ss[ss.Movement = 0] = "Movement", ss[ss.Action = 1] = "Action", ss[ss.Emote = 2] = "Emote", ss[ss.Custom = 3] = "Custom", ss
      }({}),
      Ys = function(ss) {
        return ss[ss.Start = 0] = "Start", ss[ss.Stop = 1] = "Stop", ss
      }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);