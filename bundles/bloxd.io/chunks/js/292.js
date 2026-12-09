export const id = 292;
export const ids = [292];
export const modules = {
  40451: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      i: () => bt,
      l: () => Rt
    });
    const Lt = 1024,
      Rt = 16,
      At = 36e4;
    class bt {
      constructor(tt) {
        this.boneCount = tt, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Array(3 * tt), this.scale = new Float64Array(3 * tt).fill(1), this.touched = new Uint8Array(tt)
      }
      clampToLimits() {
        for (let tt = 0; tt < this.boneCount; tt++)
          if (0 !== this.touched[tt])
            for (let pt = 3 * tt; pt < 3 * tt + 3; pt++) {
              const tt = this.rotation[pt],
                ht = this.position[pt],
                bt = this.scale[pt];
              tt >= -36e4 && tt <= At || (this.rotation[pt] = Gt(tt, At)), ht >= -1024 && ht <= Lt || (this.position[pt] = Gt(ht, Lt)), bt >= -Rt && bt <= Rt || (this.scale[pt] = Gt(bt, Rt, 1))
            }
      }
      reset() {
        for (let tt = 0; tt < this.boneCount; tt++)
          if (0 !== this.touched[tt]) {
            this.touched[tt] = 0;
            for (let pt = 3 * tt; pt < 3 * tt + 3; pt++) this.rotation[pt] = 0, this.position[pt] = 0, this.scale[pt] = 1
          }
      }
    }
    class Ut {
      constructor(tt) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Array(3 * tt), this.scaleDelta = new Float64Array(3 * tt), this.boneWeight = new Float64Array(tt), this.touched = new Uint8Array(tt), this.overrides = new Uint8Array(tt), this.touchedBones = new Int32Array(tt)
      }
      touch(tt, pt, ht) {
        0 === this.touched[tt] && (this.touched[tt] = 1, this.touchedBones[this.touchedCount++] = tt), this.boneWeight[tt] += pt, ht && (this.overrides[tt] = 1)
      }
      applyTo(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Rt = 0; Rt < this.touchedCount; Rt++) {
          const At = this.touchedBones[Rt],
            bt = this.boneWeight[At];
          if (ht || 1 === this.overrides[At]) {
            const ht = pt * Math.min(1, bt);
            for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += (this.rotation[pt] / bt - tt.rotation[pt]) * ht, tt.position[pt] += (this.position[pt] / bt - tt.position[pt]) * ht, tt.scale[pt] += (1 + this.scaleDelta[pt] / bt - tt.scale[pt]) * ht
          } else {
            const ht = Lt && bt > 1 ? pt / bt : pt;
            for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += this.rotation[pt] * ht, tt.position[pt] += this.position[pt] * ht, tt.scale[pt] *= 1 + this.scaleDelta[pt] * ht
          }
          tt.touched[At] = 1
        }
      }
      clear() {
        for (let tt = 0; tt < this.touchedCount; tt++) {
          const pt = this.touchedBones[tt];
          this.touched[pt] = 0, this.overrides[pt] = 0, this.boneWeight[pt] = 0;
          for (let tt = 3 * pt; tt < 3 * pt + 3; tt++) this.rotation[tt] = 0, this.position[tt] = 0, this.scaleDelta[tt] = 0
        }
        this.touchedCount = 0
      }
    }

    function Gt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(tt) ? ht : Math.min(pt, Math.max(-pt, tt))
    }
  },
  40442: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      e: () => Ut
    });
    var Lt = ht(40455),
      Rt = ht(432),
      At = ht(2345),
      bt = ht(40451);

    function Ut(tt) {
      if ("Sh" in tt) return Mt.createAnimationScript(tt);
      return new kt(tt).createAnimationScript()
    }

    function Gt(tt, pt, ht, Rt) {
      const At = tt.Sh <= 0 ? 1 : pt + ht * Math.max(0, Rt) / tt.Sh;
      return tt.Jh === Lt.j.LoopOnLastFrame ? At % 1 : tt.Jh === Lt.j.NoLoop && At >= 1 ? null : Math.min(1, At)
    }
    class et {
      createAnimationScript(tt) {
        const {
          Sh: pt,
          loop: ht,
          tL: Lt
        } = tt;
        return {
          Sh: Math.round(pt),
          Jh: this.createLoopMode(null !== ht && void 0 !== ht && ht),
          tL: this.createNodeSkeletonAnimationScript(null !== Lt && void 0 !== Lt ? Lt : null)
        }
      }
      createLoopMode(tt) {
        switch (tt) {
          case !1:
            return Lt.j.NoLoop;
          case !0:
            return Lt.j.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Lt.j.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${tt}`)
      }
      createNodeSkeletonAnimationScript(tt) {
        if (null === tt) return null;
        const pt = {};
        for (const ht in tt) {
          const Lt = tt[ht];
          pt[ht] = this.createNodeAnimationScript(Lt)
        }
        return pt
      }
      createNodeAnimationScript(tt) {
        const {
          timeline: pt
        } = tt, ht = pt.filter((tt => Number.isFinite(tt.timeFraction)));
        return ht.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(ht, "rotation", Ot),
          position: this.createTimelineFromKeyframes(ht, "position", ft),
          scale: this.createTimelineFromKeyframes(ht, "scale", ft, it)
        }
      }
      createTimelineFromKeyframes(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt;
        const Rt = [];
        for (const et of tt) {
          const tt = et[pt];
          if (tt) {
            const pt = this.createAnimationFrameWithoutPrecomputes(et.timeFraction, tt, Lt);
            mt(pt) && Rt.push(pt)
          }
        }
        const At = [];
        for (let et = 0; et < Rt.length; et++) {
          var bt, Ut, Gt;
          const tt = Rt[et],
            pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
            Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
            kt = null !== (Gt = Rt[et + 2]) && void 0 !== Gt ? Gt : Lt;
          At.push({
            ...tt,
            ...ht(pt.post, pt.timeFraction, tt.post, tt.timeFraction, Lt.pre, Lt.timeFraction, kt.pre, kt.timeFraction)
          })
        }
        return At
      }
      createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
        let Lt, Rt, At = null;
        var bt;
        if ("object" === typeof pt && "point" in pt) At = null !== (bt = pt.LL) && void 0 !== bt ? bt : null, Lt = pt.point, Rt = pt.point;
        else if ("object" === typeof pt && "pre" in pt) {
          var Ut;
          At = null !== (Ut = pt.LL) && void 0 !== Ut ? Ut : null, Lt = pt.pre, Rt = pt.post
        } else Lt = pt, Rt = pt;
        return {
          timeFraction: tt,
          LL: this.createLerpMode(At),
          pre: ht(Lt),
          post: ht(Rt)
        }
      }
      createLerpMode(tt) {
        return null === tt ? Lt.g.Linear : et.LERP_MODE_SCHEMA_MAPPING[tt]
      }
    }
    et.LERP_MODE_SCHEMA_MAPPING = {
      linear: Lt.g.Linear,
      "catmull-rom-spline": Lt.g.CatmullRomSpline
    };
    class kt {
      constructor(tt) {
        this.animationSchema = tt
      }
      createAnimationScript() {
        const {
          animation_length: tt,
          loop: pt,
          bones: ht
        } = this.animationSchema;
        return {
          Sh: Math.round(1e3 * tt),
          Jh: this.createLoopMode(null !== pt && void 0 !== pt && pt),
          tL: this.createNodeSkeletonAnimationScript(null !== ht && void 0 !== ht ? ht : null)
        }
      }
      createLoopMode(tt) {
        switch (tt) {
          case !1:
            return Lt.j.NoLoop;
          case !0:
            return Lt.j.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Lt.j.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${tt}`)
      }
      createNodeSkeletonAnimationScript(tt) {
        if (null === tt) return null;
        const pt = {};
        for (const ht in tt) {
          const Lt = tt[ht];
          pt[ht] = this.createNodeAnimationScript(Lt)
        }
        return pt
      }
      createNodeAnimationScript(tt) {
        const {
          rotation: pt,
          position: ht,
          scale: Lt
        } = tt;
        return {
          rotation: this.createAnimationTimeline(null !== pt && void 0 !== pt ? pt : null, ot, Ot, !0),
          position: this.createAnimationTimeline(null !== ht && void 0 !== ht ? ht : null, Qt, ft, !1),
          scale: this.createAnimationTimeline(null !== Lt && void 0 !== Lt ? Lt : null, Kt, ft, !1)
        }
      }
      createAnimationTimeline(tt, pt, ht, Lt) {
        if (null === tt) return [];
        (Array.isArray(tt) || "number" === typeof tt) && (tt = {
          "0.0": tt
        });
        const Rt = Object.entries(tt).map((tt => {
          let [ht, Lt] = tt;
          const Rt = Number(ht) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Rt, Lt, pt)
        })).filter(mt);
        Rt.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), Lt && function(tt) {
          for (let pt = 1; pt < tt.length; pt++) {
            const ht = tt[pt - 1].post,
              Lt = tt[pt],
              Rt = Yt(Lt.pre),
              At = Yt(Lt.post),
              bt = Dt(ht, Lt.pre);
            Dt(ht, Rt) < bt && (tt[pt] = {
              ...Lt,
              pre: Rt,
              post: At
            })
          }
        }(Rt);
        const At = [];
        for (let et = 0; et < Rt.length; et++) {
          var bt, Ut, Gt;
          const tt = Rt[et],
            pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
            Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
            kt = null !== (Gt = Rt[et + 2]) && void 0 !== Gt ? Gt : Lt;
          At.push({
            ...tt,
            ...ht(pt.post, pt.timeFraction, tt.post, tt.timeFraction, Lt.pre, Lt.timeFraction, kt.pre, kt.timeFraction)
          })
        }
        return At
      }
      createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
        let Lt, Rt, At = null;
        if ("object" === typeof pt && "post" in pt) {
          var bt;
          At = null !== (bt = pt.lerp_mode) && void 0 !== bt ? bt : null, Rt = ht(pt.post), Lt = void 0 !== pt.pre ? ht(pt.pre) : Rt
        } else {
          const tt = ht(pt);
          Rt = tt, Lt = tt
        }
        return {
          timeFraction: tt,
          LL: this.createLerpMode(At),
          pre: Lt,
          post: Rt
        }
      }
      createLerpMode(tt) {
        return null === tt ? Lt.g.Linear : kt.LERP_MODE_SCHEMA_MAPPING[tt]
      }
    }

    function mt(tt) {
      return Number.isFinite(tt.timeFraction) && Tt(tt.pre) && Tt(tt.post)
    }

    function Tt(tt) {
      return Number.isFinite(tt[0]) && Number.isFinite(tt[1]) && Number.isFinite(tt[2])
    }

    function Ot(tt, pt, ht, Lt, Rt, At, bt, Ut) {
      const Gt = At - pt,
        et = At - Lt,
        kt = Ut - Lt,
        mt = [null, null, null];
      for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = rt(tt[Tt], ht[Tt], Rt[Tt], bt[Tt], Gt, kt);
      return {
        RL: et,
        AL: mt
      }
    }

    function rt(tt, pt, ht, Lt, At, bt) {
      return {
        UL: Rt.d.computeShortestRotation(tt, ht) / At,
        GL: Rt.d.computeShortestRotation(pt, Lt) / bt,
        delta: Rt.d.computeShortestRotation(pt, ht)
      }
    }

    function ft(tt, pt, ht, Lt, Rt, At, bt, Ut) {
      const Gt = At - pt,
        et = At - Lt,
        kt = Ut - Lt,
        mt = [null, null, null];
      for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = {
        UL: (Rt[Tt] - tt[Tt]) / Gt,
        GL: (bt[Tt] - ht[Tt]) / kt,
        delta: Rt[Tt] - ht[Tt]
      };
      return {
        RL: et,
        AL: mt
      }
    }

    function Kt(tt) {
      return it("number" === typeof tt ? [tt, tt, tt] : tt)
    }

    function it(tt) {
      return [qt(tt[0]), qt(tt[1]), qt(tt[2])]
    }

    function qt(tt) {
      return Number.isFinite(tt) ? Math.min(bt.l, Math.max(-bt.l, tt)) : tt
    }

    function ot(tt) {
      const [pt, ht, Lt] = tt, bt = -(0, At.f)(pt), Ut = -(0, At.f)(ht), Gt = (0, At.f)(Lt), et = Rt.d.quaternionFromEulerZYX(bt, Ut, Gt);
      return Rt.d.eulerYXZFromQuaternion(et)
    }
    kt.LERP_MODE_SCHEMA_MAPPING = {
      linear: Lt.g.Linear,
      catmullrom: Lt.g.CatmullRomSpline
    };
    const It = 1 / 16;

    function Qt(tt) {
      return [-tt[0] * It, tt[1] * It, tt[2] * It]
    }

    function Yt(tt) {
      const [pt, ht, Lt] = tt;
      return [pt >= 0 ? Math.PI - pt : -Math.PI - pt, Bt(ht + Math.PI), Bt(Lt + Math.PI)]
    }

    function Bt(tt) {
      return Rt.d.mod(tt + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Dt(tt, pt) {
      return Math.abs(Rt.d.computeShortestRotation(tt[0], pt[0])) + Math.abs(Rt.d.computeShortestRotation(tt[1], pt[1])) + Math.abs(Rt.d.computeShortestRotation(tt[2], pt[2]))
    }
    const Mt = new et
  },
  40455: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => At,
      g: () => Lt,
      j: () => Rt
    });
    let Lt = function(tt) {
        return tt[tt.Linear = 0] = "Linear", tt[tt.CatmullRomSpline = 1] = "CatmullRomSpline", tt
      }({}),
      Rt = function(tt) {
        return tt[tt.NoLoop = 0] = "NoLoop", tt[tt.LoopOnLastFrame = 1] = "LoopOnLastFrame", tt[tt.HoldOnLastFrame = 2] = "HoldOnLastFrame", tt
      }({}),
      At = function(tt) {
        return tt[tt.Movement = 0] = "Movement", tt[tt.Action = 1] = "Action", tt[tt.Emote = 2] = "Emote", tt[tt.Custom = 3] = "Custom", tt
      }({}),
      bt = function(tt) {
        return tt[tt.Start = 0] = "Start", tt[tt.Stop = 1] = "Stop", tt
      }({})
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);