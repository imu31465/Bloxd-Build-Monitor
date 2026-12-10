export const id = 292;
export const ids = [292];
export const modules = {
  40322: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      c: () => Es,
      d: () => ns
    });
    const us = 1024,
      ns = 16,
      cs = 36e4;
    class Es {
      constructor(ss) {
        this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Array(ss)
      }
      clampToLimits() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss])
            for (let ws = 3 * ss; ws < 3 * ss + 3; ws++) {
              const ss = this.rotation[ws],
                Gs = this.position[ws],
                Es = this.scale[ws];
              ss >= -36e4 && ss <= cs || (this.rotation[ws] = bs(ss, cs)), Gs >= -1024 && Gs <= us || (this.position[ws] = bs(Gs, us)), Es >= -ns && Es <= ns || (this.scale[ws] = bs(Es, ns, 1))
            }
      }
      reset() {
        for (let ss = 0; ss < this.boneCount; ss++)
          if (0 !== this.touched[ss]) {
            this.touched[ss] = 0;
            for (let ws = 3 * ss; ws < 3 * ss + 3; ws++) this.rotation[ws] = 0, this.position[ws] = 0, this.scale[ws] = 1
          }
      }
    }
    class Ks {
      constructor(ss) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scaleDelta = new Float64Array(3 * ss), this.boneWeight = new Float64Array(ss), this.touched = new Uint8Array(ss), this.overrides = new Uint8Array(ss), this.touchedBones = new Int32Array(ss)
      }
      touch(ss, ws, Gs) {
        0 === this.touched[ss] && (this.touched[ss] = 1, this.touchedBones[this.touchedCount++] = ss), this.boneWeight[ss] += ws, Gs && (this.overrides[ss] = 1)
      }
      applyTo(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let ns = 0; ns < this.touchedCount; ns++) {
          const cs = this.touchedBones[ns],
            Es = this.boneWeight[cs];
          if (Gs || 1 === this.overrides[cs]) {
            const Gs = ws * Math.min(1, Es);
            for (let ws = 3 * cs; ws < 3 * cs + 3; ws++) ss.rotation[ws] += (this.rotation[ws] / Es - ss.rotation[ws]) * Gs, ss.position[ws] += (this.position[ws] / Es - ss.position[ws]) * Gs, ss.scale[ws] += (1 + this.scaleDelta[ws] / Es - ss.scale[ws]) * Gs
          } else {
            const Gs = us && Es > 1 ? ws / Es : ws;
            for (let ws = 3 * cs; ws < 3 * cs + 3; ws++) ss.rotation[ws] += this.rotation[ws] * Gs, ss.position[ws] += this.position[ws] * Gs, ss.scale[ws] *= 1 + this.scaleDelta[ws] * Gs
          }
          ss.touched[cs] = 1
        }
      }
      clear() {
        for (let ss = 0; ss < this.touchedCount; ss++) {
          const ws = this.touchedBones[ss];
          this.touched[ws] = 0, this.overrides[ws] = 0, this.boneWeight[ws] = 0;
          for (let ss = 3 * ws; ss < 3 * ws + 3; ss++) this.rotation[ss] = 0, this.position[ss] = 0, this.scaleDelta[ss] = 0
        }
        this.touchedCount = 0
      }
    }

    function bs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ss) ? Gs : Math.min(ws, Math.max(-ws, ss))
    }
  },
  40317: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => Ks
    });
    var us = Gs(40331),
      ns = Gs(418),
      cs = Gs(2269),
      Es = Gs(40322);

    function Ks(ss) {
      if ("iG" in ss) return Fs.createAnimationScript(ss);
      return new Zs(ss).createAnimationScript()
    }

    function bs(ss, ws, Gs, ns) {
      const cs = ss.iG <= 0 ? 1 : ws + Gs * Math.max(0, ns) / ss.iG;
      return ss.su === us.l.LoopOnLastFrame ? cs % 1 : ss.su === us.l.NoLoop && cs >= 1 ? null : Math.min(1, cs)
    }
    class os {
      createAnimationScript(ss) {
        const {
          iG: ws,
          loop: Gs,
          wu: us
        } = ss;
        return {
          iG: Math.round(ws),
          su: this.createLoopMode(null !== Gs && void 0 !== Gs && Gs),
          wu: this.createNodeSkeletonAnimationScript(null !== us && void 0 !== us ? us : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return us.l.NoLoop;
          case !0:
            return us.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return us.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const ws = {};
        for (const Gs in ss) {
          const us = ss[Gs];
          ws[Gs] = this.createNodeAnimationScript(us)
        }
        return ws
      }
      createNodeAnimationScript(ss) {
        const {
          timeline: ws
        } = ss, Gs = ws.filter((ss => Number.isFinite(ss.timeFraction)));
        return Gs.sort(((ss, ws) => ss.timeFraction - ws.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Gs, "rotation", xs),
          position: this.createTimelineFromKeyframes(Gs, "position", ks),
          scale: this.createTimelineFromKeyframes(Gs, "scale", ks, Ms)
        }
      }
      createTimelineFromKeyframes(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss;
        const ns = [];
        for (const os of ss) {
          const ss = os[ws];
          if (ss) {
            const ws = this.createAnimationFrameWithoutPrecomputes(os.timeFraction, ss, us);
            Us(ws) && ns.push(ws)
          }
        }
        const cs = [];
        for (let os = 0; os < ns.length; os++) {
          var Es, Ks, bs;
          const ss = ns[os],
            ws = null !== (Es = ns[os - 1]) && void 0 !== Es ? Es : ss,
            us = null !== (Ks = ns[os + 1]) && void 0 !== Ks ? Ks : ss,
            Zs = null !== (bs = ns[os + 2]) && void 0 !== bs ? bs : us;
          cs.push({
            ...ss,
            ...Gs(ws.post, ws.timeFraction, ss.post, ss.timeFraction, us.pre, us.timeFraction, Zs.pre, Zs.timeFraction)
          })
        }
        return cs
      }
      createAnimationFrameWithoutPrecomputes(ss, ws, Gs) {
        let us, ns, cs = null;
        var Es;
        if ("object" === typeof ws && "point" in ws) cs = null !== (Es = ws.nu) && void 0 !== Es ? Es : null, us = ws.point, ns = ws.point;
        else if ("object" === typeof ws && "pre" in ws) {
          var Ks;
          cs = null !== (Ks = ws.nu) && void 0 !== Ks ? Ks : null, us = ws.pre, ns = ws.post
        } else us = ws, ns = ws;
        return {
          timeFraction: ss,
          nu: this.createLerpMode(cs),
          pre: Gs(us),
          post: Gs(ns)
        }
      }
      createLerpMode(ss) {
        return null === ss ? us.k.Linear : os.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }
    os.LERP_MODE_SCHEMA_MAPPING = {
      linear: us.k.Linear,
      "catmull-rom-spline": us.k.CatmullRomSpline
    };
    class Zs {
      constructor(ss) {
        this.animationSchema = ss
      }
      createAnimationScript() {
        const {
          animation_length: ss,
          loop: ws,
          bones: Gs
        } = this.animationSchema;
        return {
          iG: Math.round(1e3 * ss),
          su: this.createLoopMode(null !== ws && void 0 !== ws && ws),
          wu: this.createNodeSkeletonAnimationScript(null !== Gs && void 0 !== Gs ? Gs : null)
        }
      }
      createLoopMode(ss) {
        switch (ss) {
          case !1:
            return us.l.NoLoop;
          case !0:
            return us.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return us.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ss}`)
      }
      createNodeSkeletonAnimationScript(ss) {
        if (null === ss) return null;
        const ws = {};
        for (const Gs in ss) {
          const us = ss[Gs];
          ws[Gs] = this.createNodeAnimationScript(us)
        }
        return ws
      }
      createNodeAnimationScript(ss) {
        const {
          rotation: ws,
          position: Gs,
          scale: us
        } = ss;
        return {
          rotation: this.createAnimationTimeline(null !== ws && void 0 !== ws ? ws : null, Cs, xs, !0),
          position: this.createAnimationTimeline(null !== Gs && void 0 !== Gs ? Gs : null, gs, ks, !1),
          scale: this.createAnimationTimeline(null !== us && void 0 !== us ? us : null, Qs, ks, !1)
        }
      }
      createAnimationTimeline(ss, ws, Gs, us) {
        if (null === ss) return [];
        (Array.isArray(ss) || "number" === typeof ss) && (ss = {
          "0.0": ss
        });
        const ns = Object.entries(ss).map((ss => {
          let [Gs, us] = ss;
          const ns = Number(Gs) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(ns, us, ws)
        })).filter(Us);
        ns.sort(((ss, ws) => ss.timeFraction - ws.timeFraction)), us && function(ss) {
          for (let ws = 1; ws < ss.length; ws++) {
            const Gs = ss[ws - 1].post,
              us = ss[ws],
              ns = rs(us.pre),
              cs = rs(us.post),
              Es = ys(Gs, us.pre);
            ys(Gs, ns) < Es && (ss[ws] = {
              ...us,
              pre: ns,
              post: cs
            })
          }
        }(ns);
        const cs = [];
        for (let os = 0; os < ns.length; os++) {
          var Es, Ks, bs;
          const ss = ns[os],
            ws = null !== (Es = ns[os - 1]) && void 0 !== Es ? Es : ss,
            us = null !== (Ks = ns[os + 1]) && void 0 !== Ks ? Ks : ss,
            Zs = null !== (bs = ns[os + 2]) && void 0 !== bs ? bs : us;
          cs.push({
            ...ss,
            ...Gs(ws.post, ws.timeFraction, ss.post, ss.timeFraction, us.pre, us.timeFraction, Zs.pre, Zs.timeFraction)
          })
        }
        return cs
      }
      createAnimationFrameWithoutPrecomputes(ss, ws, Gs) {
        let us, ns, cs = null;
        if ("object" === typeof ws && "post" in ws) {
          var Es;
          cs = null !== (Es = ws.lerp_mode) && void 0 !== Es ? Es : null, ns = Gs(ws.post), us = void 0 !== ws.pre ? Gs(ws.pre) : ns
        } else {
          const ss = Gs(ws);
          ns = ss, us = ss
        }
        return {
          timeFraction: ss,
          nu: this.createLerpMode(cs),
          pre: us,
          post: ns
        }
      }
      createLerpMode(ss) {
        return null === ss ? us.k.Linear : Zs.LERP_MODE_SCHEMA_MAPPING[ss]
      }
    }

    function Us(ss) {
      return Number.isFinite(ss.timeFraction) && Ps(ss.pre) && Ps(ss.post)
    }

    function Ps(ss) {
      return Number.isFinite(ss[0]) && Number.isFinite(ss[1]) && Number.isFinite(ss[2])
    }

    function xs(ss, ws, Gs, us, ns, cs, Es, Ks) {
      const bs = cs - ws,
        os = cs - us,
        Zs = Ks - us,
        Us = [null, null, null];
      for (let Ps = 0; Ps < Us.length; Ps++) Us[Ps] = qs(ss[Ps], Gs[Ps], ns[Ps], Es[Ps], bs, Zs);
      return {
        cu: os,
        Eu: Us
      }
    }

    function qs(ss, ws, Gs, us, cs, Es) {
      return {
        Ku: ns.b.computeShortestRotation(ss, Gs) / cs,
        ju: ns.b.computeShortestRotation(ws, us) / Es,
        delta: ns.b.computeShortestRotation(ws, Gs)
      }
    }

    function ks(ss, ws, Gs, us, ns, cs, Es, Ks) {
      const bs = cs - ws,
        os = cs - us,
        Zs = Ks - us,
        Us = [null, null, null];
      for (let Ps = 0; Ps < Us.length; Ps++) Us[Ps] = {
        Ku: (ns[Ps] - ss[Ps]) / bs,
        ju: (Es[Ps] - Gs[Ps]) / Zs,
        delta: ns[Ps] - Gs[Ps]
      };
      return {
        cu: os,
        Eu: Us
      }
    }

    function Qs(ss) {
      return Ms("number" === typeof ss ? [ss, ss, ss] : ss)
    }

    function Ms(ss) {
      return [ls(ss[0]), ls(ss[1]), ls(ss[2])]
    }

    function ls(ss) {
      return Number.isFinite(ss) ? Math.min(Es.d, Math.max(-Es.d, ss)) : ss
    }

    function Cs(ss) {
      const [ws, Gs, us] = ss, Es = -(0, cs.l)(ws), Ks = -(0, cs.l)(Gs), bs = (0, cs.l)(us), os = ns.b.quaternionFromEulerZYX(Es, Ks, bs);
      return ns.b.eulerYXZFromQuaternion(os)
    }
    Zs.LERP_MODE_SCHEMA_MAPPING = {
      linear: us.k.Linear,
      catmullrom: us.k.CatmullRomSpline
    };
    const ms = 1 / 16;

    function gs(ss) {
      return [-ss[0] * ms, ss[1] * ms, ss[2] * ms]
    }

    function rs(ss) {
      const [ws, Gs, us] = ss;
      return [ws >= 0 ? Math.PI - ws : -Math.PI - ws, Ds(Gs + Math.PI), Ds(us + Math.PI)]
    }

    function Ds(ss) {
      return ns.b.mod(ss + Math.PI, 2 * Math.PI) - Math.PI
    }

    function ys(ss, ws) {
      return Math.abs(ns.b.computeShortestRotation(ss[0], ws[0])) + Math.abs(ns.b.computeShortestRotation(ss[1], ws[1])) + Math.abs(ns.b.computeShortestRotation(ss[2], ws[2]))
    }
    const Fs = new os
  },
  40331: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      g: () => cs,
      k: () => us,
      l: () => ns
    });
    let us = function(ss) {
        return ss[ss.Linear = 0] = "Linear", ss[ss.CatmullRomSpline = 1] = "CatmullRomSpline", ss
      }({}),
      ns = function(ss) {
        return ss[ss.NoLoop = 0] = "NoLoop", ss[ss.LoopOnLastFrame = 1] = "LoopOnLastFrame", ss[ss.HoldOnLastFrame = 2] = "HoldOnLastFrame", ss
      }({}),
      cs = function(ss) {
        return ss[ss.Movement = 0] = "Movement", ss[ss.Action = 1] = "Action", ss[ss.Emote = 2] = "Emote", ss[ss.Custom = 3] = "Custom", ss
      }({}),
      Es = function(ss) {
        return ss[ss.Start = 0] = "Start", ss[ss.Stop = 1] = "Stop", ss
      }({})
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);