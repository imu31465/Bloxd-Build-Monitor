export const id = 300;
export const ids = [300];
export const modules = {
  40697: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => Sb,
      g: () => Vb
    });
    const Yb = 1024,
      Vb = 16,
      Hb = 36e4;
    class Sb {
      constructor(bb) {
        this.boneCount = bb, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Array(3 * bb), this.scale = new Float64Array(3 * bb).fill(1), this.touched = new Uint8Array(bb)
      }
      clampToLimits() {
        for (let bb = 0; bb < this.boneCount; bb++)
          if (0 !== this.touched[bb])
            for (let Lb = 3 * bb; Lb < 3 * bb + 3; Lb++) {
              const bb = this.rotation[Lb],
                Qb = this.position[Lb],
                Sb = this.scale[Lb];
              bb >= -36e4 && bb <= Hb || (this.rotation[Lb] = fb(bb, Hb)), Qb >= -1024 && Qb <= Yb || (this.position[Lb] = fb(Qb, Yb)), Sb >= -Vb && Sb <= Vb || (this.scale[Lb] = fb(Sb, Vb, 1))
            }
      }
      reset() {
        for (let bb = 0; bb < this.boneCount; bb++)
          if (0 !== this.touched[bb]) {
            this.touched[bb] = 0;
            for (let Lb = 3 * bb; Lb < 3 * bb + 3; Lb++) this.rotation[Lb] = 0, this.position[Lb] = 0, this.scale[Lb] = 1
          }
      }
    }
    class rb {
      constructor(bb) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * bb), this.position = new Float64Array(3 * bb), this.scaleDelta = new Float64Array(3 * bb), this.boneWeight = new Float64Array(bb), this.touched = new Uint8Array(bb), this.overrides = new Uint8Array(bb), this.touchedBones = new Int32Array(bb)
      }
      touch(bb, Lb, Qb) {
        0 === this.touched[bb] && (this.touched[bb] = 1, this.touchedBones[this.touchedCount++] = bb), this.boneWeight[bb] += Lb, Qb && (this.overrides[bb] = 1)
      }
      applyTo(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Vb = 0; Vb < this.touchedCount; Vb++) {
          const Hb = this.touchedBones[Vb],
            Sb = this.boneWeight[Hb];
          if (Qb || 1 === this.overrides[Hb]) {
            const Qb = Lb * Math.min(1, Sb);
            for (let Lb = 3 * Hb; Lb < 3 * Hb + 3; Lb++) bb.rotation[Lb] += (this.rotation[Lb] / Sb - bb.rotation[Lb]) * Qb, bb.position[Lb] += (this.position[Lb] / Sb - bb.position[Lb]) * Qb, bb.scale[Lb] += (1 + this.scaleDelta[Lb] / Sb - bb.scale[Lb]) * Qb
          } else {
            const Qb = Yb && Sb > 1 ? Lb / Sb : Lb;
            for (let Lb = 3 * Hb; Lb < 3 * Hb + 3; Lb++) bb.rotation[Lb] += this.rotation[Lb] * Qb, bb.position[Lb] += this.position[Lb] * Qb, bb.scale[Lb] *= 1 + this.scaleDelta[Lb] * Qb
          }
          bb.touched[Hb] = 1
        }
      }
      clear() {
        for (let bb = 0; bb < this.touchedCount; bb++) {
          const Lb = this.touchedBones[bb];
          this.touched[Lb] = 0, this.overrides[Lb] = 0, this.boneWeight[Lb] = 0;
          for (let bb = 3 * Lb; bb < 3 * Lb + 3; bb++) this.rotation[bb] = 0, this.position[bb] = 0, this.scaleDelta[bb] = 0
        }
        this.touchedCount = 0
      }
    }

    function fb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(bb) ? Qb : Math.min(Lb, Math.max(-Lb, bb))
    }
  },
  40692: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      g: () => rb
    });
    var Yb = Qb(40680),
      Vb = Qb(445),
      Hb = Qb(2364),
      Sb = Qb(40697);

    function rb(bb) {
      if ("HV" in bb) return gb.createAnimationScript(bb);
      return new Ab(bb).createAnimationScript()
    }

    function fb(bb, Lb, Qb, Vb) {
      const Hb = bb.HV <= 0 ? 1 : Lb + Qb * Math.max(0, Vb) / bb.HV;
      return bb.SV === Yb.n.LoopOnLastFrame ? Hb % 1 : bb.SV === Yb.n.NoLoop && Hb >= 1 ? null : Math.min(1, Hb)
    }
    class mb {
      createAnimationScript(bb) {
        const {
          HV: Lb,
          loop: Qb,
          rV: Yb
        } = bb;
        return {
          HV: Math.round(Lb),
          SV: this.createLoopMode(null !== Qb && void 0 !== Qb && Qb),
          rV: this.createNodeSkeletonAnimationScript(null !== Yb && void 0 !== Yb ? Yb : null)
        }
      }
      createLoopMode(bb) {
        switch (bb) {
          case !1:
            return Yb.n.NoLoop;
          case !0:
            return Yb.n.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Yb.n.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${bb}`)
      }
      createNodeSkeletonAnimationScript(bb) {
        if (null === bb) return null;
        const Lb = {};
        for (const Qb in bb) {
          const Yb = bb[Qb];
          Lb[Qb] = this.createNodeAnimationScript(Yb)
        }
        return Lb
      }
      createNodeAnimationScript(bb) {
        const {
          timeline: Lb
        } = bb, Qb = Lb.filter((bb => Number.isFinite(bb.timeFraction)));
        return Qb.sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Qb, "rotation", Xb),
          position: this.createTimelineFromKeyframes(Qb, "position", Tb),
          scale: this.createTimelineFromKeyframes(Qb, "scale", Tb, ib)
        }
      }
      createTimelineFromKeyframes(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb => bb;
        const Vb = [];
        for (const mb of bb) {
          const bb = mb[Lb];
          if (bb) {
            const Lb = this.createAnimationFrameWithoutPrecomputes(mb.timeFraction, bb, Yb);
            Fb(Lb) && Vb.push(Lb)
          }
        }
        const Hb = [];
        for (let mb = 0; mb < Vb.length; mb++) {
          var Sb, rb, fb;
          const bb = Vb[mb],
            Lb = null !== (Sb = Vb[mb - 1]) && void 0 !== Sb ? Sb : bb,
            Yb = null !== (rb = Vb[mb + 1]) && void 0 !== rb ? rb : bb,
            Ab = null !== (fb = Vb[mb + 2]) && void 0 !== fb ? fb : Yb;
          Hb.push({
            ...bb,
            ...Qb(Lb.post, Lb.timeFraction, bb.post, bb.timeFraction, Yb.pre, Yb.timeFraction, Ab.pre, Ab.timeFraction)
          })
        }
        return Hb
      }
      createAnimationFrameWithoutPrecomputes(bb, Lb, Qb) {
        let Yb, Vb, Hb = null;
        var Sb;
        if ("object" === typeof Lb && "point" in Lb) Hb = null !== (Sb = Lb.AV) && void 0 !== Sb ? Sb : null, Yb = Lb.point, Vb = Lb.point;
        else if ("object" === typeof Lb && "pre" in Lb) {
          var rb;
          Hb = null !== (rb = Lb.AV) && void 0 !== rb ? rb : null, Yb = Lb.pre, Vb = Lb.post
        } else Yb = Lb, Vb = Lb;
        return {
          timeFraction: bb,
          AV: this.createLerpMode(Hb),
          pre: Qb(Yb),
          post: Qb(Vb)
        }
      }
      createLerpMode(bb) {
        return null === bb ? Yb.k.Linear : mb.LERP_MODE_SCHEMA_MAPPING[bb]
      }
    }
    mb.LERP_MODE_SCHEMA_MAPPING = {
      linear: Yb.k.Linear,
      "catmull-rom-spline": Yb.k.CatmullRomSpline
    };
    class Ab {
      constructor(bb) {
        this.animationSchema = bb
      }
      createAnimationScript() {
        const {
          animation_length: bb,
          loop: Lb,
          bones: Qb
        } = this.animationSchema;
        return {
          HV: Math.round(1e3 * bb),
          SV: this.createLoopMode(null !== Lb && void 0 !== Lb && Lb),
          rV: this.createNodeSkeletonAnimationScript(null !== Qb && void 0 !== Qb ? Qb : null)
        }
      }
      createLoopMode(bb) {
        switch (bb) {
          case !1:
            return Yb.n.NoLoop;
          case !0:
            return Yb.n.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Yb.n.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${bb}`)
      }
      createNodeSkeletonAnimationScript(bb) {
        if (null === bb) return null;
        const Lb = {};
        for (const Qb in bb) {
          const Yb = bb[Qb];
          Lb[Qb] = this.createNodeAnimationScript(Yb)
        }
        return Lb
      }
      createNodeAnimationScript(bb) {
        const {
          rotation: Lb,
          position: Qb,
          scale: Yb
        } = bb;
        return {
          rotation: this.createAnimationTimeline(null !== Lb && void 0 !== Lb ? Lb : null, lb, Xb, !0),
          position: this.createAnimationTimeline(null !== Qb && void 0 !== Qb ? Qb : null, sb, Tb, !1),
          scale: this.createAnimationTimeline(null !== Yb && void 0 !== Yb ? Yb : null, kb, Tb, !1)
        }
      }
      createAnimationTimeline(bb, Lb, Qb, Yb) {
        if (null === bb) return [];
        (Array.isArray(bb) || "number" === typeof bb) && (bb = {
          "0.0": bb
        });
        const Vb = Object.entries(bb).map((bb => {
          let [Qb, Yb] = bb;
          const Vb = Number(Qb) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Vb, Yb, Lb)
        })).filter(Fb);
        Vb.sort(((bb, Lb) => bb.timeFraction - Lb.timeFraction)), Yb && function(bb) {
          for (let Lb = 1; Lb < bb.length; Lb++) {
            const Qb = bb[Lb - 1].post,
              Yb = bb[Lb],
              Vb = xb(Yb.pre),
              Hb = xb(Yb.post),
              Sb = Pb(Qb, Yb.pre);
            Pb(Qb, Vb) < Sb && (bb[Lb] = {
              ...Yb,
              pre: Vb,
              post: Hb
            })
          }
        }(Vb);
        const Hb = [];
        for (let mb = 0; mb < Vb.length; mb++) {
          var Sb, rb, fb;
          const bb = Vb[mb],
            Lb = null !== (Sb = Vb[mb - 1]) && void 0 !== Sb ? Sb : bb,
            Yb = null !== (rb = Vb[mb + 1]) && void 0 !== rb ? rb : bb,
            Ab = null !== (fb = Vb[mb + 2]) && void 0 !== fb ? fb : Yb;
          Hb.push({
            ...bb,
            ...Qb(Lb.post, Lb.timeFraction, bb.post, bb.timeFraction, Yb.pre, Yb.timeFraction, Ab.pre, Ab.timeFraction)
          })
        }
        return Hb
      }
      createAnimationFrameWithoutPrecomputes(bb, Lb, Qb) {
        let Yb, Vb, Hb = null;
        if ("object" === typeof Lb && "post" in Lb) {
          var Sb;
          Hb = null !== (Sb = Lb.lerp_mode) && void 0 !== Sb ? Sb : null, Vb = Qb(Lb.post), Yb = void 0 !== Lb.pre ? Qb(Lb.pre) : Vb
        } else {
          const bb = Qb(Lb);
          Vb = bb, Yb = bb
        }
        return {
          timeFraction: bb,
          AV: this.createLerpMode(Hb),
          pre: Yb,
          post: Vb
        }
      }
      createLerpMode(bb) {
        return null === bb ? Yb.k.Linear : Ab.LERP_MODE_SCHEMA_MAPPING[bb]
      }
    }

    function Fb(bb) {
      return Number.isFinite(bb.timeFraction) && wb(bb.pre) && wb(bb.post)
    }

    function wb(bb) {
      return Number.isFinite(bb[0]) && Number.isFinite(bb[1]) && Number.isFinite(bb[2])
    }

    function Xb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
      const fb = Hb - Lb,
        mb = Hb - Yb,
        Ab = rb - Yb,
        Fb = [null, null, null];
      for (let wb = 0; wb < Fb.length; wb++) Fb[wb] = Gb(bb[wb], Qb[wb], Vb[wb], Sb[wb], fb, Ab);
      return {
        FV: mb,
        wV: Fb
      }
    }

    function Gb(bb, Lb, Qb, Yb, Hb, Sb) {
      return {
        GV: Vb.b.computeShortestRotation(bb, Qb) / Hb,
        TV: Vb.b.computeShortestRotation(Lb, Yb) / Sb,
        delta: Vb.b.computeShortestRotation(Lb, Qb)
      }
    }

    function Tb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
      const fb = Hb - Lb,
        mb = Hb - Yb,
        Ab = rb - Yb,
        Fb = [null, null, null];
      for (let wb = 0; wb < Fb.length; wb++) Fb[wb] = {
        GV: (Vb[wb] - bb[wb]) / fb,
        TV: (Sb[wb] - Qb[wb]) / Ab,
        delta: Vb[wb] - Qb[wb]
      };
      return {
        FV: mb,
        wV: Fb
      }
    }

    function kb(bb) {
      return ib("number" === typeof bb ? [bb, bb, bb] : bb)
    }

    function ib(bb) {
      return [ab(bb[0]), ab(bb[1]), ab(bb[2])]
    }

    function ab(bb) {
      return Number.isFinite(bb) ? Math.min(Sb.g, Math.max(-Sb.g, bb)) : bb
    }

    function lb(bb) {
      const [Lb, Qb, Yb] = bb, Sb = -(0, Hb.i)(Lb), rb = -(0, Hb.i)(Qb), fb = (0, Hb.i)(Yb), mb = Vb.b.quaternionFromEulerZYX(Sb, rb, fb);
      return Vb.b.eulerYXZFromQuaternion(mb)
    }
    Ab.LERP_MODE_SCHEMA_MAPPING = {
      linear: Yb.k.Linear,
      catmullrom: Yb.k.CatmullRomSpline
    };
    const Nb = 1 / 16;

    function sb(bb) {
      return [-bb[0] * Nb, bb[1] * Nb, bb[2] * Nb]
    }

    function xb(bb) {
      const [Lb, Qb, Yb] = bb;
      return [Lb >= 0 ? Math.PI - Lb : -Math.PI - Lb, zb(Qb + Math.PI), zb(Yb + Math.PI)]
    }

    function zb(bb) {
      return Vb.b.mod(bb + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Pb(bb, Lb) {
      return Math.abs(Vb.b.computeShortestRotation(bb[0], Lb[0])) + Math.abs(Vb.b.computeShortestRotation(bb[1], Lb[1])) + Math.abs(Vb.b.computeShortestRotation(bb[2], Lb[2]))
    }
    const gb = new mb
  },
  40680: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Hb,
      k: () => Yb,
      n: () => Vb
    });
    let Yb = function(bb) {
        return bb[bb.Linear = 0] = "Linear", bb[bb.CatmullRomSpline = 1] = "CatmullRomSpline", bb
      }({}),
      Vb = function(bb) {
        return bb[bb.NoLoop = 0] = "NoLoop", bb[bb.LoopOnLastFrame = 1] = "LoopOnLastFrame", bb[bb.HoldOnLastFrame = 2] = "HoldOnLastFrame", bb
      }({}),
      Hb = function(bb) {
        return bb[bb.Movement = 0] = "Movement", bb[bb.Action = 1] = "Action", bb[bb.Emote = 2] = "Emote", bb[bb.Custom = 3] = "Custom", bb
      }({}),
      Sb = function(bb) {
        return bb[bb.Start = 0] = "Start", bb[bb.Stop = 1] = "Stop", bb
      }({})
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);