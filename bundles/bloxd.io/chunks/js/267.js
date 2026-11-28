export const id = 267;
export const ids = [267];
export const modules = {
  38621: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      g: () => Wt,
      k: () => qt
    });
    const dt = 1024,
      qt = 16,
      Kt = 36e4;
    class Wt {
      constructor(tt) {
        this.boneCount = tt, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Array(3 * tt), this.scale = new Float64Array(3 * tt).fill(1), this.touched = new Uint8Array(tt)
      }
      clampToLimits() {
        for (let tt = 0; tt < this.boneCount; tt++)
          if (0 !== this.touched[tt])
            for (let jt = 3 * tt; jt < 3 * tt + 3; jt++) {
              const tt = this.rotation[jt],
                bt = this.position[jt],
                Wt = this.scale[jt];
              tt >= -36e4 && tt <= Kt || (this.rotation[jt] = Qt(tt, Kt)), bt >= -1024 && bt <= dt || (this.position[jt] = Qt(bt, dt)), Wt >= -qt && Wt <= qt || (this.scale[jt] = Qt(Wt, qt, 1))
            }
      }
      reset() {
        for (let tt = 0; tt < this.boneCount; tt++)
          if (0 !== this.touched[tt]) {
            this.touched[tt] = 0;
            for (let jt = 3 * tt; jt < 3 * tt + 3; jt++) this.rotation[jt] = 0, this.position[jt] = 0, this.scale[jt] = 1
          }
      }
    }
    class Dt {
      constructor(tt) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Array(3 * tt), this.scaleDelta = new Float64Array(3 * tt), this.boneWeight = new Float64Array(tt), this.touched = new Uint8Array(tt), this.overrides = new Uint8Array(tt), this.touchedBones = new Int32Array(tt)
      }
      touch(tt, jt, bt) {
        0 === this.touched[tt] && (this.touched[tt] = 1, this.touchedBones[this.touchedCount++] = tt), this.boneWeight[tt] += jt, bt && (this.overrides[tt] = 1)
      }
      applyTo(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let qt = 0; qt < this.touchedCount; qt++) {
          const Kt = this.touchedBones[qt],
            Wt = this.boneWeight[Kt];
          if (bt || 1 === this.overrides[Kt]) {
            const bt = jt * Math.min(1, Wt);
            for (let jt = 3 * Kt; jt < 3 * Kt + 3; jt++) tt.rotation[jt] += (this.rotation[jt] / Wt - tt.rotation[jt]) * bt, tt.position[jt] += (this.position[jt] / Wt - tt.position[jt]) * bt, tt.scale[jt] += (1 + this.scaleDelta[jt] / Wt - tt.scale[jt]) * bt
          } else {
            const bt = dt && Wt > 1 ? jt / Wt : jt;
            for (let jt = 3 * Kt; jt < 3 * Kt + 3; jt++) tt.rotation[jt] += this.rotation[jt] * bt, tt.position[jt] += this.position[jt] * bt, tt.scale[jt] *= 1 + this.scaleDelta[jt] * bt
          }
          tt.touched[Kt] = 1
        }
      }
      clear() {
        for (let tt = 0; tt < this.touchedCount; tt++) {
          const jt = this.touchedBones[tt];
          this.touched[jt] = 0, this.overrides[jt] = 0, this.boneWeight[jt] = 0;
          for (let tt = 3 * jt; tt < 3 * jt + 3; tt++) this.rotation[tt] = 0, this.position[tt] = 0, this.scaleDelta[tt] = 0
        }
        this.touchedCount = 0
      }
    }

    function Qt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(tt) ? bt : Math.min(jt, Math.max(-jt, tt))
    }
  },
  38614: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt,
      e: () => Dt
    });
    var dt = bt(38603),
      qt = bt(348),
      Kt = bt(2031),
      Wt = bt(38621);

    function Dt(tt) {
      if ("Rb" in tt) return vt.createAnimationScript(tt);
      return new Jt(tt).createAnimationScript()
    }

    function Qt(tt, jt, bt, qt) {
      const Kt = tt.Rb <= 0 ? 1 : jt + bt * Math.max(0, qt) / tt.Rb;
      return tt.zb === dt.h.LoopOnLastFrame ? Kt % 1 : tt.zb === dt.h.NoLoop && Kt >= 1 ? null : Math.min(1, Kt)
    }
    class Ct {
      createAnimationScript(tt) {
        const {
          Rb: jt,
          loop: bt,
          lb: dt
        } = tt;
        return {
          Rb: Math.round(jt),
          zb: this.createLoopMode(null !== bt && void 0 !== bt && bt),
          lb: this.createNodeSkeletonAnimationScript(null !== dt && void 0 !== dt ? dt : null)
        }
      }
      createLoopMode(tt) {
        switch (tt) {
          case !1:
            return dt.h.NoLoop;
          case !0:
            return dt.h.LoopOnLastFrame;
          case "hold-on-last-frame":
            return dt.h.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${tt}`)
      }
      createNodeSkeletonAnimationScript(tt) {
        if (null === tt) return null;
        const jt = {};
        for (const bt in tt) {
          const dt = tt[bt];
          jt[bt] = this.createNodeAnimationScript(dt)
        }
        return jt
      }
      createNodeAnimationScript(tt) {
        const {
          timeline: jt
        } = tt, bt = jt.filter((tt => Number.isFinite(tt.timeFraction)));
        return bt.sort(((tt, jt) => tt.timeFraction - jt.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(bt, "rotation", It),
          position: this.createTimelineFromKeyframes(bt, "position", nt),
          scale: this.createTimelineFromKeyframes(bt, "scale", nt, rt)
        }
      }
      createTimelineFromKeyframes(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt;
        const qt = [];
        for (const Ct of tt) {
          const tt = Ct[jt];
          if (tt) {
            const jt = this.createAnimationFrameWithoutPrecomputes(Ct.timeFraction, tt, dt);
            Vt(jt) && qt.push(jt)
          }
        }
        const Kt = [];
        for (let Ct = 0; Ct < qt.length; Ct++) {
          var Wt, Dt, Qt;
          const tt = qt[Ct],
            jt = null !== (Wt = qt[Ct - 1]) && void 0 !== Wt ? Wt : tt,
            dt = null !== (Dt = qt[Ct + 1]) && void 0 !== Dt ? Dt : tt,
            Jt = null !== (Qt = qt[Ct + 2]) && void 0 !== Qt ? Qt : dt;
          Kt.push({
            ...tt,
            ...bt(jt.post, jt.timeFraction, tt.post, tt.timeFraction, dt.pre, dt.timeFraction, Jt.pre, Jt.timeFraction)
          })
        }
        return Kt
      }
      createAnimationFrameWithoutPrecomputes(tt, jt, bt) {
        let dt, qt, Kt = null;
        var Wt;
        if ("object" === typeof jt && "point" in jt) Kt = null !== (Wt = jt.Nb) && void 0 !== Wt ? Wt : null, dt = jt.point, qt = jt.point;
        else if ("object" === typeof jt && "pre" in jt) {
          var Dt;
          Kt = null !== (Dt = jt.Nb) && void 0 !== Dt ? Dt : null, dt = jt.pre, qt = jt.post
        } else dt = jt, qt = jt;
        return {
          timeFraction: tt,
          Nb: this.createLerpMode(Kt),
          pre: bt(dt),
          post: bt(qt)
        }
      }
      createLerpMode(tt) {
        return null === tt ? dt.f.Linear : Ct.LERP_MODE_SCHEMA_MAPPING[tt]
      }
    }
    Ct.LERP_MODE_SCHEMA_MAPPING = {
      linear: dt.f.Linear,
      "catmull-rom-spline": dt.f.CatmullRomSpline
    };
    class Jt {
      constructor(tt) {
        this.animationSchema = tt
      }
      createAnimationScript() {
        const {
          animation_length: tt,
          loop: jt,
          bones: bt
        } = this.animationSchema;
        return {
          Rb: Math.round(1e3 * tt),
          zb: this.createLoopMode(null !== jt && void 0 !== jt && jt),
          lb: this.createNodeSkeletonAnimationScript(null !== bt && void 0 !== bt ? bt : null)
        }
      }
      createLoopMode(tt) {
        switch (tt) {
          case !1:
            return dt.h.NoLoop;
          case !0:
            return dt.h.LoopOnLastFrame;
          case "hold_on_last_frame":
            return dt.h.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${tt}`)
      }
      createNodeSkeletonAnimationScript(tt) {
        if (null === tt) return null;
        const jt = {};
        for (const bt in tt) {
          const dt = tt[bt];
          jt[bt] = this.createNodeAnimationScript(dt)
        }
        return jt
      }
      createNodeAnimationScript(tt) {
        const {
          rotation: jt,
          position: bt,
          scale: dt
        } = tt;
        return {
          rotation: this.createAnimationTimeline(null !== jt && void 0 !== jt ? jt : null, Rt, It, !0),
          position: this.createAnimationTimeline(null !== bt && void 0 !== bt ? bt : null, lt, nt, !1),
          scale: this.createAnimationTimeline(null !== dt && void 0 !== dt ? dt : null, ot, nt, !1)
        }
      }
      createAnimationTimeline(tt, jt, bt, dt) {
        if (null === tt) return [];
        (Array.isArray(tt) || "number" === typeof tt) && (tt = {
          "0.0": tt
        });
        const qt = Object.entries(tt).map((tt => {
          let [bt, dt] = tt;
          const qt = Number(bt) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(qt, dt, jt)
        })).filter(Vt);
        qt.sort(((tt, jt) => tt.timeFraction - jt.timeFraction)), dt && function(tt) {
          for (let jt = 1; jt < tt.length; jt++) {
            const bt = tt[jt - 1].post,
              dt = tt[jt],
              qt = Bt(dt.pre),
              Kt = Bt(dt.post),
              Wt = Nt(bt, dt.pre);
            Nt(bt, qt) < Wt && (tt[jt] = {
              ...dt,
              pre: qt,
              post: Kt
            })
          }
        }(qt);
        const Kt = [];
        for (let Ct = 0; Ct < qt.length; Ct++) {
          var Wt, Dt, Qt;
          const tt = qt[Ct],
            jt = null !== (Wt = qt[Ct - 1]) && void 0 !== Wt ? Wt : tt,
            dt = null !== (Dt = qt[Ct + 1]) && void 0 !== Dt ? Dt : tt,
            Jt = null !== (Qt = qt[Ct + 2]) && void 0 !== Qt ? Qt : dt;
          Kt.push({
            ...tt,
            ...bt(jt.post, jt.timeFraction, tt.post, tt.timeFraction, dt.pre, dt.timeFraction, Jt.pre, Jt.timeFraction)
          })
        }
        return Kt
      }
      createAnimationFrameWithoutPrecomputes(tt, jt, bt) {
        let dt, qt, Kt = null;
        if ("object" === typeof jt && "post" in jt) {
          var Wt;
          Kt = null !== (Wt = jt.lerp_mode) && void 0 !== Wt ? Wt : null, qt = bt(jt.post), dt = void 0 !== jt.pre ? bt(jt.pre) : qt
        } else {
          const tt = bt(jt);
          qt = tt, dt = tt
        }
        return {
          timeFraction: tt,
          Nb: this.createLerpMode(Kt),
          pre: dt,
          post: qt
        }
      }
      createLerpMode(tt) {
        return null === tt ? dt.f.Linear : Jt.LERP_MODE_SCHEMA_MAPPING[tt]
      }
    }

    function Vt(tt) {
      return Number.isFinite(tt.timeFraction) && pt(tt.pre) && pt(tt.post)
    }

    function pt(tt) {
      return Number.isFinite(tt[0]) && Number.isFinite(tt[1]) && Number.isFinite(tt[2])
    }

    function It(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
      const Qt = Kt - jt,
        Ct = Kt - dt,
        Jt = Dt - dt,
        Vt = [null, null, null];
      for (let pt = 0; pt < Vt.length; pt++) Vt[pt] = Tt(tt[pt], bt[pt], qt[pt], Wt[pt], Qt, Jt);
      return {
        Ob: Ct,
        Sb: Vt
      }
    }

    function Tt(tt, jt, bt, dt, Kt, Wt) {
      return {
        Hb: qt.e.computeShortestRotation(tt, bt) / Kt,
        cb: qt.e.computeShortestRotation(jt, dt) / Wt,
        delta: qt.e.computeShortestRotation(jt, bt)
      }
    }

    function nt(tt, jt, bt, dt, qt, Kt, Wt, Dt) {
      const Qt = Kt - jt,
        Ct = Kt - dt,
        Jt = Dt - dt,
        Vt = [null, null, null];
      for (let pt = 0; pt < Vt.length; pt++) Vt[pt] = {
        Hb: (qt[pt] - tt[pt]) / Qt,
        cb: (Wt[pt] - bt[pt]) / Jt,
        delta: qt[pt] - bt[pt]
      };
      return {
        Ob: Ct,
        Sb: Vt
      }
    }

    function ot(tt) {
      return rt("number" === typeof tt ? [tt, tt, tt] : tt)
    }

    function rt(tt) {
      return [it(tt[0]), it(tt[1]), it(tt[2])]
    }

    function it(tt) {
      return Number.isFinite(tt) ? Math.min(Wt.k, Math.max(-Wt.k, tt)) : tt
    }

    function Rt(tt) {
      const [jt, bt, dt] = tt, Wt = -(0, Kt.k)(jt), Dt = -(0, Kt.k)(bt), Qt = (0, Kt.k)(dt), Ct = qt.e.quaternionFromEulerZYX(Wt, Dt, Qt);
      return qt.e.eulerYXZFromQuaternion(Ct)
    }
    Jt.LERP_MODE_SCHEMA_MAPPING = {
      linear: dt.f.Linear,
      catmullrom: dt.f.CatmullRomSpline
    };
    const zt = 1 / 16;

    function lt(tt) {
      return [-tt[0] * zt, tt[1] * zt, tt[2] * zt]
    }

    function Bt(tt) {
      const [jt, bt, dt] = tt;
      return [jt >= 0 ? Math.PI - jt : -Math.PI - jt, Yt(bt + Math.PI), Yt(dt + Math.PI)]
    }

    function Yt(tt) {
      return qt.e.mod(tt + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Nt(tt, jt) {
      return Math.abs(qt.e.computeShortestRotation(tt[0], jt[0])) + Math.abs(qt.e.computeShortestRotation(tt[1], jt[1])) + Math.abs(qt.e.computeShortestRotation(tt[2], jt[2]))
    }
    const vt = new Ct
  },
  38603: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => Kt,
      f: () => dt,
      h: () => qt
    });
    let dt = function(tt) {
        return tt[tt.Linear = 0] = "Linear", tt[tt.CatmullRomSpline = 1] = "CatmullRomSpline", tt
      }({}),
      qt = function(tt) {
        return tt[tt.NoLoop = 0] = "NoLoop", tt[tt.LoopOnLastFrame = 1] = "LoopOnLastFrame", tt[tt.HoldOnLastFrame = 2] = "HoldOnLastFrame", tt
      }({}),
      Kt = function(tt) {
        return tt[tt.Movement = 0] = "Movement", tt[tt.Action = 1] = "Action", tt[tt.Emote = 2] = "Emote", tt[tt.Custom = 3] = "Custom", tt
      }({}),
      Wt = function(tt) {
        return tt[tt.Start = 0] = "Start", tt[tt.Stop = 1] = "Stop", tt
      }({})
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);