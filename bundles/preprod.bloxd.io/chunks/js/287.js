export const id = 287;
export const ids = [287];
export const modules = {
  40203: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      i: () => Zr,
      m: () => xr
    });
    const mr = 1024,
      xr = 16,
      Vr = 36e4;
    class Zr {
      constructor(rr) {
        this.boneCount = rr, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scale = new Float64Array(3 * rr).fill(1), this.touched = new Uint8Array(rr)
      }
      clampToLimits() {
        for (let rr = 0; rr < this.boneCount; rr++)
          if (0 !== this.touched[rr])
            for (let Wr = 3 * rr; Wr < 3 * rr + 3; Wr++) {
              const rr = this.rotation[Wr],
                or = this.position[Wr],
                Zr = this.scale[Wr];
              rr >= -36e4 && rr <= Vr || (this.rotation[Wr] = Rr(rr, Vr)), or >= -1024 && or <= mr || (this.position[Wr] = Rr(or, mr)), Zr >= -xr && Zr <= xr || (this.scale[Wr] = Rr(Zr, xr, 1))
            }
      }
      reset() {
        for (let rr = 0; rr < this.boneCount; rr++)
          if (0 !== this.touched[rr]) {
            this.touched[rr] = 0;
            for (let Wr = 3 * rr; Wr < 3 * rr + 3; Wr++) this.rotation[Wr] = 0, this.position[Wr] = 0, this.scale[Wr] = 1
          }
      }
    }
    class dr {
      constructor(rr) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scaleDelta = new Float64Array(3 * rr), this.boneWeight = new Float64Array(rr), this.touched = new Uint8Array(rr), this.overrides = new Uint8Array(rr), this.touchedBones = new Int32Array(rr)
      }
      touch(rr, Wr, or) {
        0 === this.touched[rr] && (this.touched[rr] = 1, this.touchedBones[this.touchedCount++] = rr), this.boneWeight[rr] += Wr, or && (this.overrides[rr] = 1)
      }
      applyTo(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let xr = 0; xr < this.touchedCount; xr++) {
          const Vr = this.touchedBones[xr],
            Zr = this.boneWeight[Vr];
          if (or || 1 === this.overrides[Vr]) {
            const or = Wr * Math.min(1, Zr);
            for (let Wr = 3 * Vr; Wr < 3 * Vr + 3; Wr++) rr.rotation[Wr] += (this.rotation[Wr] / Zr - rr.rotation[Wr]) * or, rr.position[Wr] += (this.position[Wr] / Zr - rr.position[Wr]) * or, rr.scale[Wr] += (1 + this.scaleDelta[Wr] / Zr - rr.scale[Wr]) * or
          } else {
            const or = mr && Zr > 1 ? Wr / Zr : Wr;
            for (let Wr = 3 * Vr; Wr < 3 * Vr + 3; Wr++) rr.rotation[Wr] += this.rotation[Wr] * or, rr.position[Wr] += this.position[Wr] * or, rr.scale[Wr] *= 1 + this.scaleDelta[Wr] * or
          }
          rr.touched[Vr] = 1
        }
      }
      clear() {
        for (let rr = 0; rr < this.touchedCount; rr++) {
          const Wr = this.touchedBones[rr];
          this.touched[Wr] = 0, this.overrides[Wr] = 0, this.boneWeight[Wr] = 0;
          for (let rr = 3 * Wr; rr < 3 * Wr + 3; rr++) this.rotation[rr] = 0, this.position[rr] = 0, this.scaleDelta[rr] = 0
        }
        this.touchedCount = 0
      }
    }

    function Rr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(rr) ? or : Math.min(Wr, Math.max(-Wr, rr))
    }
  },
  40200: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      e: () => dr
    });
    var mr = or(40212),
      xr = or(423),
      Vr = or(2280),
      Zr = or(40203);

    function dr(rr) {
      if ("RZ" in rr) return ar.createAnimationScript(rr);
      return new Xr(rr).createAnimationScript()
    }

    function Rr(rr, Wr, or, xr) {
      const Vr = rr.RZ <= 0 ? 1 : Wr + or * Math.max(0, xr) / rr.RZ;
      return rr.gZ === mr.l.LoopOnLastFrame ? Vr % 1 : rr.gZ === mr.l.NoLoop && Vr >= 1 ? null : Math.min(1, Vr)
    }
    class gr {
      createAnimationScript(rr) {
        const {
          RZ: Wr,
          loop: or,
          XZ: mr
        } = rr;
        return {
          RZ: Math.round(Wr),
          gZ: this.createLoopMode(null !== or && void 0 !== or && or),
          XZ: this.createNodeSkeletonAnimationScript(null !== mr && void 0 !== mr ? mr : null)
        }
      }
      createLoopMode(rr) {
        switch (rr) {
          case !1:
            return mr.l.NoLoop;
          case !0:
            return mr.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return mr.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${rr}`)
      }
      createNodeSkeletonAnimationScript(rr) {
        if (null === rr) return null;
        const Wr = {};
        for (const or in rr) {
          const mr = rr[or];
          Wr[or] = this.createNodeAnimationScript(mr)
        }
        return Wr
      }
      createNodeAnimationScript(rr) {
        const {
          timeline: Wr
        } = rr, or = Wr.filter((rr => Number.isFinite(rr.timeFraction)));
        return or.sort(((rr, Wr) => rr.timeFraction - Wr.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(or, "rotation", Er),
          position: this.createTimelineFromKeyframes(or, "position", Nr),
          scale: this.createTimelineFromKeyframes(or, "scale", Nr, zr)
        }
      }
      createTimelineFromKeyframes(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr => rr;
        const xr = [];
        for (const gr of rr) {
          const rr = gr[Wr];
          if (rr) {
            const Wr = this.createAnimationFrameWithoutPrecomputes(gr.timeFraction, rr, mr);
            nr(Wr) && xr.push(Wr)
          }
        }
        const Vr = [];
        for (let gr = 0; gr < xr.length; gr++) {
          var Zr, dr, Rr;
          const rr = xr[gr],
            Wr = null !== (Zr = xr[gr - 1]) && void 0 !== Zr ? Zr : rr,
            mr = null !== (dr = xr[gr + 1]) && void 0 !== dr ? dr : rr,
            Xr = null !== (Rr = xr[gr + 2]) && void 0 !== Rr ? Rr : mr;
          Vr.push({
            ...rr,
            ...or(Wr.post, Wr.timeFraction, rr.post, rr.timeFraction, mr.pre, mr.timeFraction, Xr.pre, Xr.timeFraction)
          })
        }
        return Vr
      }
      createAnimationFrameWithoutPrecomputes(rr, Wr, or) {
        let mr, xr, Vr = null;
        var Zr;
        if ("object" === typeof Wr && "point" in Wr) Vr = null !== (Zr = Wr.EZ) && void 0 !== Zr ? Zr : null, mr = Wr.point, xr = Wr.point;
        else if ("object" === typeof Wr && "pre" in Wr) {
          var dr;
          Vr = null !== (dr = Wr.EZ) && void 0 !== dr ? dr : null, mr = Wr.pre, xr = Wr.post
        } else mr = Wr, xr = Wr;
        return {
          timeFraction: rr,
          EZ: this.createLerpMode(Vr),
          pre: or(mr),
          post: or(xr)
        }
      }
      createLerpMode(rr) {
        return null === rr ? mr.i.Linear : gr.LERP_MODE_SCHEMA_MAPPING[rr]
      }
    }
    gr.LERP_MODE_SCHEMA_MAPPING = {
      linear: mr.i.Linear,
      "catmull-rom-spline": mr.i.CatmullRomSpline
    };
    class Xr {
      constructor(rr) {
        this.animationSchema = rr
      }
      createAnimationScript() {
        const {
          animation_length: rr,
          loop: Wr,
          bones: or
        } = this.animationSchema;
        return {
          RZ: Math.round(1e3 * rr),
          gZ: this.createLoopMode(null !== Wr && void 0 !== Wr && Wr),
          XZ: this.createNodeSkeletonAnimationScript(null !== or && void 0 !== or ? or : null)
        }
      }
      createLoopMode(rr) {
        switch (rr) {
          case !1:
            return mr.l.NoLoop;
          case !0:
            return mr.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return mr.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${rr}`)
      }
      createNodeSkeletonAnimationScript(rr) {
        if (null === rr) return null;
        const Wr = {};
        for (const or in rr) {
          const mr = rr[or];
          Wr[or] = this.createNodeAnimationScript(mr)
        }
        return Wr
      }
      createNodeAnimationScript(rr) {
        const {
          rotation: Wr,
          position: or,
          scale: mr
        } = rr;
        return {
          rotation: this.createAnimationTimeline(null !== Wr && void 0 !== Wr ? Wr : null, pr, Er, !0),
          position: this.createAnimationTimeline(null !== or && void 0 !== or ? or : null, Lr, Nr, !1),
          scale: this.createAnimationTimeline(null !== mr && void 0 !== mr ? mr : null, Ur, Nr, !1)
        }
      }
      createAnimationTimeline(rr, Wr, or, mr) {
        if (null === rr) return [];
        (Array.isArray(rr) || "number" === typeof rr) && (rr = {
          "0.0": rr
        });
        const xr = Object.entries(rr).map((rr => {
          let [or, mr] = rr;
          const xr = Number(or) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(xr, mr, Wr)
        })).filter(nr);
        xr.sort(((rr, Wr) => rr.timeFraction - Wr.timeFraction)), mr && function(rr) {
          for (let Wr = 1; Wr < rr.length; Wr++) {
            const or = rr[Wr - 1].post,
              mr = rr[Wr],
              xr = lr(mr.pre),
              Vr = lr(mr.post),
              Zr = Fr(or, mr.pre);
            Fr(or, xr) < Zr && (rr[Wr] = {
              ...mr,
              pre: xr,
              post: Vr
            })
          }
        }(xr);
        const Vr = [];
        for (let gr = 0; gr < xr.length; gr++) {
          var Zr, dr, Rr;
          const rr = xr[gr],
            Wr = null !== (Zr = xr[gr - 1]) && void 0 !== Zr ? Zr : rr,
            mr = null !== (dr = xr[gr + 1]) && void 0 !== dr ? dr : rr,
            Xr = null !== (Rr = xr[gr + 2]) && void 0 !== Rr ? Rr : mr;
          Vr.push({
            ...rr,
            ...or(Wr.post, Wr.timeFraction, rr.post, rr.timeFraction, mr.pre, mr.timeFraction, Xr.pre, Xr.timeFraction)
          })
        }
        return Vr
      }
      createAnimationFrameWithoutPrecomputes(rr, Wr, or) {
        let mr, xr, Vr = null;
        if ("object" === typeof Wr && "post" in Wr) {
          var Zr;
          Vr = null !== (Zr = Wr.lerp_mode) && void 0 !== Zr ? Zr : null, xr = or(Wr.post), mr = void 0 !== Wr.pre ? or(Wr.pre) : xr
        } else {
          const rr = or(Wr);
          xr = rr, mr = rr
        }
        return {
          timeFraction: rr,
          EZ: this.createLerpMode(Vr),
          pre: mr,
          post: xr
        }
      }
      createLerpMode(rr) {
        return null === rr ? mr.i.Linear : Xr.LERP_MODE_SCHEMA_MAPPING[rr]
      }
    }

    function nr(rr) {
      return Number.isFinite(rr.timeFraction) && Sr(rr.pre) && Sr(rr.post)
    }

    function Sr(rr) {
      return Number.isFinite(rr[0]) && Number.isFinite(rr[1]) && Number.isFinite(rr[2])
    }

    function Er(rr, Wr, or, mr, xr, Vr, Zr, dr) {
      const Rr = Vr - Wr,
        gr = Vr - mr,
        Xr = dr - mr,
        nr = [null, null, null];
      for (let Sr = 0; Sr < nr.length; Sr++) nr[Sr] = Br(rr[Sr], or[Sr], xr[Sr], Zr[Sr], Rr, Xr);
      return {
        BZ: gr,
        NZ: nr
      }
    }

    function Br(rr, Wr, or, mr, Vr, Zr) {
      return {
        zZ: xr.c.computeShortestRotation(rr, or) / Vr,
        DZ: xr.c.computeShortestRotation(Wr, mr) / Zr,
        delta: xr.c.computeShortestRotation(Wr, or)
      }
    }

    function Nr(rr, Wr, or, mr, xr, Vr, Zr, dr) {
      const Rr = Vr - Wr,
        gr = Vr - mr,
        Xr = dr - mr,
        nr = [null, null, null];
      for (let Sr = 0; Sr < nr.length; Sr++) nr[Sr] = {
        zZ: (xr[Sr] - rr[Sr]) / Rr,
        DZ: (Zr[Sr] - or[Sr]) / Xr,
        delta: xr[Sr] - or[Sr]
      };
      return {
        BZ: gr,
        NZ: nr
      }
    }

    function Ur(rr) {
      return zr("number" === typeof rr ? [rr, rr, rr] : rr)
    }

    function zr(rr) {
      return [Dr(rr[0]), Dr(rr[1]), Dr(rr[2])]
    }

    function Dr(rr) {
      return Number.isFinite(rr) ? Math.min(Zr.m, Math.max(-Zr.m, rr)) : rr
    }

    function pr(rr) {
      const [Wr, or, mr] = rr, Zr = -(0, Vr.n)(Wr), dr = -(0, Vr.n)(or), Rr = (0, Vr.n)(mr), gr = xr.c.quaternionFromEulerZYX(Zr, dr, Rr);
      return xr.c.eulerYXZFromQuaternion(gr)
    }
    Xr.LERP_MODE_SCHEMA_MAPPING = {
      linear: mr.i.Linear,
      catmullrom: mr.i.CatmullRomSpline
    };
    const Kr = 1 / 16;

    function Lr(rr) {
      return [-rr[0] * Kr, rr[1] * Kr, rr[2] * Kr]
    }

    function lr(rr) {
      const [Wr, or, mr] = rr;
      return [Wr >= 0 ? Math.PI - Wr : -Math.PI - Wr, Qr(or + Math.PI), Qr(mr + Math.PI)]
    }

    function Qr(rr) {
      return xr.c.mod(rr + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Fr(rr, Wr) {
      return Math.abs(xr.c.computeShortestRotation(rr[0], Wr[0])) + Math.abs(xr.c.computeShortestRotation(rr[1], Wr[1])) + Math.abs(xr.c.computeShortestRotation(rr[2], Wr[2]))
    }
    const ar = new gr
  },
  40212: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      g: () => Vr,
      i: () => mr,
      l: () => xr
    });
    let mr = function(rr) {
        return rr[rr.Linear = 0] = "Linear", rr[rr.CatmullRomSpline = 1] = "CatmullRomSpline", rr
      }({}),
      xr = function(rr) {
        return rr[rr.NoLoop = 0] = "NoLoop", rr[rr.LoopOnLastFrame = 1] = "LoopOnLastFrame", rr[rr.HoldOnLastFrame = 2] = "HoldOnLastFrame", rr
      }({}),
      Vr = function(rr) {
        return rr[rr.Movement = 0] = "Movement", rr[rr.Action = 1] = "Action", rr[rr.Emote = 2] = "Emote", rr[rr.Custom = 3] = "Custom", rr
      }({}),
      Zr = function(rr) {
        return rr[rr.Start = 0] = "Start", rr[rr.Stop = 1] = "Stop", rr
      }({})
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);