export const id = 308;
export const ids = [308];
export const modules = {
  41200: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      h: () => Op,
      j: () => Tp
    });
    const Zp = 1024,
      Tp = 16,
      zp = 36e4;
    class Op {
      constructor(pp) {
        this.boneCount = pp, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Array(3 * pp), this.scale = new Float64Array(3 * pp).fill(1), this.touched = new Uint8Array(pp)
      }
      clampToLimits() {
        for (let pp = 0; pp < this.boneCount; pp++)
          if (0 !== this.touched[pp])
            for (let op = 3 * pp; op < 3 * pp + 3; op++) {
              const pp = this.rotation[op],
                gp = this.position[op],
                Op = this.scale[op];
              pp >= -36e4 && pp <= zp || (this.rotation[op] = ap(pp, zp)), gp >= -1024 && gp <= Zp || (this.position[op] = ap(gp, Zp)), Op >= -Tp && Op <= Tp || (this.scale[op] = ap(Op, Tp, 1))
            }
      }
      reset() {
        for (let pp = 0; pp < this.boneCount; pp++)
          if (0 !== this.touched[pp]) {
            this.touched[pp] = 0;
            for (let op = 3 * pp; op < 3 * pp + 3; op++) this.rotation[op] = 0, this.position[op] = 0, this.scale[op] = 1
          }
      }
    }
    class Dp {
      constructor(pp) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * pp), this.position = new Float64Array(3 * pp), this.scaleDelta = new Float64Array(3 * pp), this.boneWeight = new Float64Array(pp), this.touched = new Uint8Array(pp), this.overrides = new Uint8Array(pp), this.touchedBones = new Int32Array(pp)
      }
      touch(pp, op, gp) {
        0 === this.touched[pp] && (this.touched[pp] = 1, this.touchedBones[this.touchedCount++] = pp), this.boneWeight[pp] += op, gp && (this.overrides[pp] = 1)
      }
      applyTo(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Tp = 0; Tp < this.touchedCount; Tp++) {
          const zp = this.touchedBones[Tp],
            Op = this.boneWeight[zp];
          if (gp || 1 === this.overrides[zp]) {
            const gp = op * Math.min(1, Op);
            for (let op = 3 * zp; op < 3 * zp + 3; op++) pp.rotation[op] += (this.rotation[op] / Op - pp.rotation[op]) * gp, pp.position[op] += (this.position[op] / Op - pp.position[op]) * gp, pp.scale[op] += (1 + this.scaleDelta[op] / Op - pp.scale[op]) * gp
          } else {
            const gp = Zp && Op > 1 ? op / Op : op;
            for (let op = 3 * zp; op < 3 * zp + 3; op++) pp.rotation[op] += this.rotation[op] * gp, pp.position[op] += this.position[op] * gp, pp.scale[op] *= 1 + this.scaleDelta[op] * gp
          }
          pp.touched[zp] = 1
        }
      }
      clear() {
        for (let pp = 0; pp < this.touchedCount; pp++) {
          const op = this.touchedBones[pp];
          this.touched[op] = 0, this.overrides[op] = 0, this.boneWeight[op] = 0;
          for (let pp = 3 * op; pp < 3 * op + 3; pp++) this.rotation[pp] = 0, this.position[pp] = 0, this.scaleDelta[pp] = 0
        }
        this.touchedCount = 0
      }
    }

    function ap(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(pp) ? gp : Math.min(op, Math.max(-op, pp))
    }
  },
  41198: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      h: () => Dp
    });
    var Zp = gp(41204),
      Tp = gp(441),
      zp = gp(2550),
      Op = gp(41200);

    function Dp(pp) {
      if ("ez" in pp) return Ap.createAnimationScript(pp);
      return new Ip(pp).createAnimationScript()
    }

    function ap(pp, op, gp, Tp) {
      const zp = pp.ez <= 0 ? 1 : op + gp * Math.max(0, Tp) / pp.ez;
      return pp.fz === Zp.g.LoopOnLastFrame ? zp % 1 : pp.fz === Zp.g.NoLoop && zp >= 1 ? null : Math.min(1, zp)
    }
    class Bp {
      createAnimationScript(pp) {
        const {
          ez: op,
          loop: gp,
          Kz: Zp
        } = pp;
        return {
          ez: Math.round(op),
          fz: this.createLoopMode(null !== gp && void 0 !== gp && gp),
          Kz: this.createNodeSkeletonAnimationScript(null !== Zp && void 0 !== Zp ? Zp : null)
        }
      }
      createLoopMode(pp) {
        switch (pp) {
          case !1:
            return Zp.g.NoLoop;
          case !0:
            return Zp.g.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Zp.g.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${pp}`)
      }
      createNodeSkeletonAnimationScript(pp) {
        if (null === pp) return null;
        const op = {};
        for (const gp in pp) {
          const Zp = pp[gp];
          op[gp] = this.createNodeAnimationScript(Zp)
        }
        return op
      }
      createNodeAnimationScript(pp) {
        const {
          timeline: op
        } = pp, gp = op.filter((pp => Number.isFinite(pp.timeFraction)));
        return gp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(gp, "rotation", jp),
          position: this.createTimelineFromKeyframes(gp, "position", Cp),
          scale: this.createTimelineFromKeyframes(gp, "scale", Cp, Up)
        }
      }
      createTimelineFromKeyframes(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pp => pp;
        const Tp = [];
        for (const Bp of pp) {
          const pp = Bp[op];
          if (pp) {
            const op = this.createAnimationFrameWithoutPrecomputes(Bp.timeFraction, pp, Zp);
            lp(op) && Tp.push(op)
          }
        }
        const zp = [];
        for (let Bp = 0; Bp < Tp.length; Bp++) {
          var Op, Dp, ap;
          const pp = Tp[Bp],
            op = null !== (Op = Tp[Bp - 1]) && void 0 !== Op ? Op : pp,
            Zp = null !== (Dp = Tp[Bp + 1]) && void 0 !== Dp ? Dp : pp,
            Ip = null !== (ap = Tp[Bp + 2]) && void 0 !== ap ? ap : Zp;
          zp.push({
            ...pp,
            ...gp(op.post, op.timeFraction, pp.post, pp.timeFraction, Zp.pre, Zp.timeFraction, Ip.pre, Ip.timeFraction)
          })
        }
        return zp
      }
      createAnimationFrameWithoutPrecomputes(pp, op, gp) {
        let Zp, Tp, zp = null;
        var Op;
        if ("object" === typeof op && "point" in op) zp = null !== (Op = op.oO) && void 0 !== Op ? Op : null, Zp = op.point, Tp = op.point;
        else if ("object" === typeof op && "pre" in op) {
          var Dp;
          zp = null !== (Dp = op.oO) && void 0 !== Dp ? Dp : null, Zp = op.pre, Tp = op.post
        } else Zp = op, Tp = op;
        return {
          timeFraction: pp,
          oO: this.createLerpMode(zp),
          pre: gp(Zp),
          post: gp(Tp)
        }
      }
      createLerpMode(pp) {
        return null === pp ? Zp.e.Linear : Bp.LERP_MODE_SCHEMA_MAPPING[pp]
      }
    }
    Bp.LERP_MODE_SCHEMA_MAPPING = {
      linear: Zp.e.Linear,
      "catmull-rom-spline": Zp.e.CatmullRomSpline
    };
    class Ip {
      constructor(pp) {
        this.animationSchema = pp
      }
      createAnimationScript() {
        const {
          animation_length: pp,
          loop: op,
          bones: gp
        } = this.animationSchema;
        return {
          ez: Math.round(1e3 * pp),
          fz: this.createLoopMode(null !== op && void 0 !== op && op),
          Kz: this.createNodeSkeletonAnimationScript(null !== gp && void 0 !== gp ? gp : null)
        }
      }
      createLoopMode(pp) {
        switch (pp) {
          case !1:
            return Zp.g.NoLoop;
          case !0:
            return Zp.g.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Zp.g.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${pp}`)
      }
      createNodeSkeletonAnimationScript(pp) {
        if (null === pp) return null;
        const op = {};
        for (const gp in pp) {
          const Zp = pp[gp];
          op[gp] = this.createNodeAnimationScript(Zp)
        }
        return op
      }
      createNodeAnimationScript(pp) {
        const {
          rotation: op,
          position: gp,
          scale: Zp
        } = pp;
        return {
          rotation: this.createAnimationTimeline(null !== op && void 0 !== op ? op : null, dp, jp, !0),
          position: this.createAnimationTimeline(null !== gp && void 0 !== gp ? gp : null, vp, Cp, !1),
          scale: this.createAnimationTimeline(null !== Zp && void 0 !== Zp ? Zp : null, ip, Cp, !1)
        }
      }
      createAnimationTimeline(pp, op, gp, Zp) {
        if (null === pp) return [];
        (Array.isArray(pp) || "number" === typeof pp) && (pp = {
          "0.0": pp
        });
        const Tp = Object.entries(pp).map((pp => {
          let [gp, Zp] = pp;
          const Tp = Number(gp) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Tp, Zp, op)
        })).filter(lp);
        Tp.sort(((pp, op) => pp.timeFraction - op.timeFraction)), Zp && function(pp) {
          for (let op = 1; op < pp.length; op++) {
            const gp = pp[op - 1].post,
              Zp = pp[op],
              Tp = Sp(Zp.pre),
              zp = Sp(Zp.post),
              Op = Fp(gp, Zp.pre);
            Fp(gp, Tp) < Op && (pp[op] = {
              ...Zp,
              pre: Tp,
              post: zp
            })
          }
        }(Tp);
        const zp = [];
        for (let Bp = 0; Bp < Tp.length; Bp++) {
          var Op, Dp, ap;
          const pp = Tp[Bp],
            op = null !== (Op = Tp[Bp - 1]) && void 0 !== Op ? Op : pp,
            Zp = null !== (Dp = Tp[Bp + 1]) && void 0 !== Dp ? Dp : pp,
            Ip = null !== (ap = Tp[Bp + 2]) && void 0 !== ap ? ap : Zp;
          zp.push({
            ...pp,
            ...gp(op.post, op.timeFraction, pp.post, pp.timeFraction, Zp.pre, Zp.timeFraction, Ip.pre, Ip.timeFraction)
          })
        }
        return zp
      }
      createAnimationFrameWithoutPrecomputes(pp, op, gp) {
        let Zp, Tp, zp = null;
        if ("object" === typeof op && "post" in op) {
          var Op;
          zp = null !== (Op = op.lerp_mode) && void 0 !== Op ? Op : null, Tp = gp(op.post), Zp = void 0 !== op.pre ? gp(op.pre) : Tp
        } else {
          const pp = gp(op);
          Tp = pp, Zp = pp
        }
        return {
          timeFraction: pp,
          oO: this.createLerpMode(zp),
          pre: Zp,
          post: Tp
        }
      }
      createLerpMode(pp) {
        return null === pp ? Zp.e.Linear : Ip.LERP_MODE_SCHEMA_MAPPING[pp]
      }
    }

    function lp(pp) {
      return Number.isFinite(pp.timeFraction) && bp(pp.pre) && bp(pp.post)
    }

    function bp(pp) {
      return Number.isFinite(pp[0]) && Number.isFinite(pp[1]) && Number.isFinite(pp[2])
    }

    function jp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
      const ap = zp - op,
        Bp = zp - Zp,
        Ip = Dp - Zp,
        lp = [null, null, null];
      for (let bp = 0; bp < lp.length; bp++) lp[bp] = qp(pp[bp], gp[bp], Tp[bp], Op[bp], ap, Ip);
      return {
        gO: Bp,
        ZO: lp
      }
    }

    function qp(pp, op, gp, Zp, zp, Op) {
      return {
        OO: Tp.d.computeShortestRotation(pp, gp) / zp,
        DO: Tp.d.computeShortestRotation(op, Zp) / Op,
        delta: Tp.d.computeShortestRotation(op, gp)
      }
    }

    function Cp(pp, op, gp, Zp, Tp, zp, Op, Dp) {
      const ap = zp - op,
        Bp = zp - Zp,
        Ip = Dp - Zp,
        lp = [null, null, null];
      for (let bp = 0; bp < lp.length; bp++) lp[bp] = {
        OO: (Tp[bp] - pp[bp]) / ap,
        DO: (Op[bp] - gp[bp]) / Ip,
        delta: Tp[bp] - gp[bp]
      };
      return {
        gO: Bp,
        ZO: lp
      }
    }

    function ip(pp) {
      return Up("number" === typeof pp ? [pp, pp, pp] : pp)
    }

    function Up(pp) {
      return [rp(pp[0]), rp(pp[1]), rp(pp[2])]
    }

    function rp(pp) {
      return Number.isFinite(pp) ? Math.min(Op.j, Math.max(-Op.j, pp)) : pp
    }

    function dp(pp) {
      const [op, gp, Zp] = pp, Op = -(0, zp.e)(op), Dp = -(0, zp.e)(gp), ap = (0, zp.e)(Zp), Bp = Tp.d.quaternionFromEulerZYX(Op, Dp, ap);
      return Tp.d.eulerYXZFromQuaternion(Bp)
    }
    Ip.LERP_MODE_SCHEMA_MAPPING = {
      linear: Zp.e.Linear,
      catmullrom: Zp.e.CatmullRomSpline
    };
    const Vp = 1 / 16;

    function vp(pp) {
      return [-pp[0] * Vp, pp[1] * Vp, pp[2] * Vp]
    }

    function Sp(pp) {
      const [op, gp, Zp] = pp;
      return [op >= 0 ? Math.PI - op : -Math.PI - op, Rp(gp + Math.PI), Rp(Zp + Math.PI)]
    }

    function Rp(pp) {
      return Tp.d.mod(pp + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Fp(pp, op) {
      return Math.abs(Tp.d.computeShortestRotation(pp[0], op[0])) + Math.abs(Tp.d.computeShortestRotation(pp[1], op[1])) + Math.abs(Tp.d.computeShortestRotation(pp[2], op[2]))
    }
    const Ap = new Bp
  },
  41204: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp,
      e: () => Zp,
      g: () => Tp
    });
    let Zp = function(pp) {
        return pp[pp.Linear = 0] = "Linear", pp[pp.CatmullRomSpline = 1] = "CatmullRomSpline", pp
      }({}),
      Tp = function(pp) {
        return pp[pp.NoLoop = 0] = "NoLoop", pp[pp.LoopOnLastFrame = 1] = "LoopOnLastFrame", pp[pp.HoldOnLastFrame = 2] = "HoldOnLastFrame", pp
      }({}),
      zp = function(pp) {
        return pp[pp.Movement = 0] = "Movement", pp[pp.Action = 1] = "Action", pp[pp.Emote = 2] = "Emote", pp[pp.Custom = 3] = "Custom", pp
      }({}),
      Op = function(pp) {
        return pp[pp.Start = 0] = "Start", pp[pp.Stop = 1] = "Stop", pp
      }({})
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);