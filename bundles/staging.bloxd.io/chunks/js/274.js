export const id = 274;
export const ids = [274];
export const modules = {
  39505: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      g: () => cx,
      i: () => Kx
    });
    const rx = 1024,
      Kx = 16,
      hx = 36e4;
    class cx {
      constructor(xx) {
        this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Array(xx)
      }
      clampToLimits() {
        for (let xx = 0; xx < this.boneCount; xx++)
          if (0 !== this.touched[xx])
            for (let Hx = 3 * xx; Hx < 3 * xx + 3; Hx++) {
              const xx = this.rotation[Hx],
                Ox = this.position[Hx],
                cx = this.scale[Hx];
              xx >= -36e4 && xx <= hx || (this.rotation[Hx] = tx(xx, hx)), Ox >= -1024 && Ox <= rx || (this.position[Hx] = tx(Ox, rx)), cx >= -Kx && cx <= Kx || (this.scale[Hx] = tx(cx, Kx, 1))
            }
      }
      reset() {
        for (let xx = 0; xx < this.boneCount; xx++)
          if (0 !== this.touched[xx]) {
            this.touched[xx] = 0;
            for (let Hx = 3 * xx; Hx < 3 * xx + 3; Hx++) this.rotation[Hx] = 0, this.position[Hx] = 0, this.scale[Hx] = 1
          }
      }
    }
    class Jx {
      constructor(xx) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scaleDelta = new Float64Array(3 * xx), this.boneWeight = new Float64Array(xx), this.touched = new Uint8Array(xx), this.overrides = new Uint8Array(xx), this.touchedBones = new Int32Array(xx)
      }
      touch(xx, Hx, Ox) {
        0 === this.touched[xx] && (this.touched[xx] = 1, this.touchedBones[this.touchedCount++] = xx), this.boneWeight[xx] += Hx, Ox && (this.overrides[xx] = 1)
      }
      applyTo(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Kx = 0; Kx < this.touchedCount; Kx++) {
          const hx = this.touchedBones[Kx],
            cx = this.boneWeight[hx];
          if (Ox || 1 === this.overrides[hx]) {
            const Ox = Hx * Math.min(1, cx);
            for (let Hx = 3 * hx; Hx < 3 * hx + 3; Hx++) xx.rotation[Hx] += (this.rotation[Hx] / cx - xx.rotation[Hx]) * Ox, xx.position[Hx] += (this.position[Hx] / cx - xx.position[Hx]) * Ox, xx.scale[Hx] += (1 + this.scaleDelta[Hx] / cx - xx.scale[Hx]) * Ox
          } else {
            const Ox = rx && cx > 1 ? Hx / cx : Hx;
            for (let Hx = 3 * hx; Hx < 3 * hx + 3; Hx++) xx.rotation[Hx] += this.rotation[Hx] * Ox, xx.position[Hx] += this.position[Hx] * Ox, xx.scale[Hx] *= 1 + this.scaleDelta[Hx] * Ox
          }
          xx.touched[hx] = 1
        }
      }
      clear() {
        for (let xx = 0; xx < this.touchedCount; xx++) {
          const Hx = this.touchedBones[xx];
          this.touched[Hx] = 0, this.overrides[Hx] = 0, this.boneWeight[Hx] = 0;
          for (let xx = 3 * Hx; xx < 3 * Hx + 3; xx++) this.rotation[xx] = 0, this.position[xx] = 0, this.scaleDelta[xx] = 0
        }
        this.touchedCount = 0
      }
    }

    function tx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(xx) ? Ox : Math.min(Hx, Math.max(-Hx, xx))
    }
  },
  39501: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx,
      e: () => Jx
    });
    var rx = Ox(39487),
      Kx = Ox(409),
      hx = Ox(2282),
      cx = Ox(39505);

    function Jx(xx) {
      if ("Th" in xx) return Fx.createAnimationScript(xx);
      return new Dx(xx).createAnimationScript()
    }

    function tx(xx, Hx, Ox, Kx) {
      const hx = xx.Th <= 0 ? 1 : Hx + Ox * Math.max(0, Kx) / xx.Th;
      return xx.ah === rx.h.LoopOnLastFrame ? hx % 1 : xx.ah === rx.h.NoLoop && hx >= 1 ? null : Math.min(1, hx)
    }
    class Sx {
      createAnimationScript(xx) {
        const {
          Th: Hx,
          loop: Ox,
          Ph: rx
        } = xx;
        return {
          Th: Math.round(Hx),
          ah: this.createLoopMode(null !== Ox && void 0 !== Ox && Ox),
          Ph: this.createNodeSkeletonAnimationScript(null !== rx && void 0 !== rx ? rx : null)
        }
      }
      createLoopMode(xx) {
        switch (xx) {
          case !1:
            return rx.h.NoLoop;
          case !0:
            return rx.h.LoopOnLastFrame;
          case "hold-on-last-frame":
            return rx.h.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${xx}`)
      }
      createNodeSkeletonAnimationScript(xx) {
        if (null === xx) return null;
        const Hx = {};
        for (const Ox in xx) {
          const rx = xx[Ox];
          Hx[Ox] = this.createNodeAnimationScript(rx)
        }
        return Hx
      }
      createNodeAnimationScript(xx) {
        const {
          timeline: Hx
        } = xx, Ox = Hx.filter((xx => Number.isFinite(xx.timeFraction)));
        return Ox.sort(((xx, Hx) => xx.timeFraction - Hx.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Ox, "rotation", Xx),
          position: this.createTimelineFromKeyframes(Ox, "position", jx),
          scale: this.createTimelineFromKeyframes(Ox, "scale", jx, Ax)
        }
      }
      createTimelineFromKeyframes(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx => xx;
        const Kx = [];
        for (const Sx of xx) {
          const xx = Sx[Hx];
          if (xx) {
            const Hx = this.createAnimationFrameWithoutPrecomputes(Sx.timeFraction, xx, rx);
            ox(Hx) && Kx.push(Hx)
          }
        }
        const hx = [];
        for (let Sx = 0; Sx < Kx.length; Sx++) {
          var cx, Jx, tx;
          const xx = Kx[Sx],
            Hx = null !== (cx = Kx[Sx - 1]) && void 0 !== cx ? cx : xx,
            rx = null !== (Jx = Kx[Sx + 1]) && void 0 !== Jx ? Jx : xx,
            Dx = null !== (tx = Kx[Sx + 2]) && void 0 !== tx ? tx : rx;
          hx.push({
            ...xx,
            ...Ox(Hx.post, Hx.timeFraction, xx.post, xx.timeFraction, rx.pre, rx.timeFraction, Dx.pre, Dx.timeFraction)
          })
        }
        return hx
      }
      createAnimationFrameWithoutPrecomputes(xx, Hx, Ox) {
        let rx, Kx, hx = null;
        var cx;
        if ("object" === typeof Hx && "point" in Hx) hx = null !== (cx = Hx.Yh) && void 0 !== cx ? cx : null, rx = Hx.point, Kx = Hx.point;
        else if ("object" === typeof Hx && "pre" in Hx) {
          var Jx;
          hx = null !== (Jx = Hx.Yh) && void 0 !== Jx ? Jx : null, rx = Hx.pre, Kx = Hx.post
        } else rx = Hx, Kx = Hx;
        return {
          timeFraction: xx,
          Yh: this.createLerpMode(hx),
          pre: Ox(rx),
          post: Ox(Kx)
        }
      }
      createLerpMode(xx) {
        return null === xx ? rx.f.Linear : Sx.LERP_MODE_SCHEMA_MAPPING[xx]
      }
    }
    Sx.LERP_MODE_SCHEMA_MAPPING = {
      linear: rx.f.Linear,
      "catmull-rom-spline": rx.f.CatmullRomSpline
    };
    class Dx {
      constructor(xx) {
        this.animationSchema = xx
      }
      createAnimationScript() {
        const {
          animation_length: xx,
          loop: Hx,
          bones: Ox
        } = this.animationSchema;
        return {
          Th: Math.round(1e3 * xx),
          ah: this.createLoopMode(null !== Hx && void 0 !== Hx && Hx),
          Ph: this.createNodeSkeletonAnimationScript(null !== Ox && void 0 !== Ox ? Ox : null)
        }
      }
      createLoopMode(xx) {
        switch (xx) {
          case !1:
            return rx.h.NoLoop;
          case !0:
            return rx.h.LoopOnLastFrame;
          case "hold_on_last_frame":
            return rx.h.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${xx}`)
      }
      createNodeSkeletonAnimationScript(xx) {
        if (null === xx) return null;
        const Hx = {};
        for (const Ox in xx) {
          const rx = xx[Ox];
          Hx[Ox] = this.createNodeAnimationScript(rx)
        }
        return Hx
      }
      createNodeAnimationScript(xx) {
        const {
          rotation: Hx,
          position: Ox,
          scale: rx
        } = xx;
        return {
          rotation: this.createAnimationTimeline(null !== Hx && void 0 !== Hx ? Hx : null, Tx, Xx, !0),
          position: this.createAnimationTimeline(null !== Ox && void 0 !== Ox ? Ox : null, Px, jx, !1),
          scale: this.createAnimationTimeline(null !== rx && void 0 !== rx ? rx : null, Nx, jx, !1)
        }
      }
      createAnimationTimeline(xx, Hx, Ox, rx) {
        if (null === xx) return [];
        (Array.isArray(xx) || "number" === typeof xx) && (xx = {
          "0.0": xx
        });
        const Kx = Object.entries(xx).map((xx => {
          let [Ox, rx] = xx;
          const Kx = Number(Ox) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Kx, rx, Hx)
        })).filter(ox);
        Kx.sort(((xx, Hx) => xx.timeFraction - Hx.timeFraction)), rx && function(xx) {
          for (let Hx = 1; Hx < xx.length; Hx++) {
            const Ox = xx[Hx - 1].post,
              rx = xx[Hx],
              Kx = zx(rx.pre),
              hx = zx(rx.post),
              cx = Yx(Ox, rx.pre);
            Yx(Ox, Kx) < cx && (xx[Hx] = {
              ...rx,
              pre: Kx,
              post: hx
            })
          }
        }(Kx);
        const hx = [];
        for (let Sx = 0; Sx < Kx.length; Sx++) {
          var cx, Jx, tx;
          const xx = Kx[Sx],
            Hx = null !== (cx = Kx[Sx - 1]) && void 0 !== cx ? cx : xx,
            rx = null !== (Jx = Kx[Sx + 1]) && void 0 !== Jx ? Jx : xx,
            Dx = null !== (tx = Kx[Sx + 2]) && void 0 !== tx ? tx : rx;
          hx.push({
            ...xx,
            ...Ox(Hx.post, Hx.timeFraction, xx.post, xx.timeFraction, rx.pre, rx.timeFraction, Dx.pre, Dx.timeFraction)
          })
        }
        return hx
      }
      createAnimationFrameWithoutPrecomputes(xx, Hx, Ox) {
        let rx, Kx, hx = null;
        if ("object" === typeof Hx && "post" in Hx) {
          var cx;
          hx = null !== (cx = Hx.lerp_mode) && void 0 !== cx ? cx : null, Kx = Ox(Hx.post), rx = void 0 !== Hx.pre ? Ox(Hx.pre) : Kx
        } else {
          const xx = Ox(Hx);
          Kx = xx, rx = xx
        }
        return {
          timeFraction: xx,
          Yh: this.createLerpMode(hx),
          pre: rx,
          post: Kx
        }
      }
      createLerpMode(xx) {
        return null === xx ? rx.f.Linear : Dx.LERP_MODE_SCHEMA_MAPPING[xx]
      }
    }

    function ox(xx) {
      return Number.isFinite(xx.timeFraction) && ix(xx.pre) && ix(xx.post)
    }

    function ix(xx) {
      return Number.isFinite(xx[0]) && Number.isFinite(xx[1]) && Number.isFinite(xx[2])
    }

    function Xx(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
      const tx = hx - Hx,
        Sx = hx - rx,
        Dx = Jx - rx,
        ox = [null, null, null];
      for (let ix = 0; ix < ox.length; ix++) ox[ix] = Ix(xx[ix], Ox[ix], Kx[ix], cx[ix], tx, Dx);
      return {
        Fh: Sx,
        uh: ox
      }
    }

    function Ix(xx, Hx, Ox, rx, hx, cx) {
      return {
        Gh: Kx.b.computeShortestRotation(xx, Ox) / hx,
        bh: Kx.b.computeShortestRotation(Hx, rx) / cx,
        delta: Kx.b.computeShortestRotation(Hx, Ox)
      }
    }

    function jx(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
      const tx = hx - Hx,
        Sx = hx - rx,
        Dx = Jx - rx,
        ox = [null, null, null];
      for (let ix = 0; ix < ox.length; ix++) ox[ix] = {
        Gh: (Kx[ix] - xx[ix]) / tx,
        bh: (cx[ix] - Ox[ix]) / Dx,
        delta: Kx[ix] - Ox[ix]
      };
      return {
        Fh: Sx,
        uh: ox
      }
    }

    function Nx(xx) {
      return Ax("number" === typeof xx ? [xx, xx, xx] : xx)
    }

    function Ax(xx) {
      return [fx(xx[0]), fx(xx[1]), fx(xx[2])]
    }

    function fx(xx) {
      return Number.isFinite(xx) ? Math.min(cx.i, Math.max(-cx.i, xx)) : xx
    }

    function Tx(xx) {
      const [Hx, Ox, rx] = xx, cx = -(0, hx.n)(Hx), Jx = -(0, hx.n)(Ox), tx = (0, hx.n)(rx), Sx = Kx.b.quaternionFromEulerZYX(cx, Jx, tx);
      return Kx.b.eulerYXZFromQuaternion(Sx)
    }
    Dx.LERP_MODE_SCHEMA_MAPPING = {
      linear: rx.f.Linear,
      catmullrom: rx.f.CatmullRomSpline
    };
    const ax = 1 / 16;

    function Px(xx) {
      return [-xx[0] * ax, xx[1] * ax, xx[2] * ax]
    }

    function zx(xx) {
      const [Hx, Ox, rx] = xx;
      return [Hx >= 0 ? Math.PI - Hx : -Math.PI - Hx, Wx(Ox + Math.PI), Wx(rx + Math.PI)]
    }

    function Wx(xx) {
      return Kx.b.mod(xx + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Yx(xx, Hx) {
      return Math.abs(Kx.b.computeShortestRotation(xx[0], Hx[0])) + Math.abs(Kx.b.computeShortestRotation(xx[1], Hx[1])) + Math.abs(Kx.b.computeShortestRotation(xx[2], Hx[2]))
    }
    const Fx = new Sx
  },
  39487: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      d: () => hx,
      f: () => rx,
      h: () => Kx
    });
    let rx = function(xx) {
        return xx[xx.Linear = 0] = "Linear", xx[xx.CatmullRomSpline = 1] = "CatmullRomSpline", xx
      }({}),
      Kx = function(xx) {
        return xx[xx.NoLoop = 0] = "NoLoop", xx[xx.LoopOnLastFrame = 1] = "LoopOnLastFrame", xx[xx.HoldOnLastFrame = 2] = "HoldOnLastFrame", xx
      }({}),
      hx = function(xx) {
        return xx[xx.Movement = 0] = "Movement", xx[xx.Action = 1] = "Action", xx[xx.Emote = 2] = "Emote", xx[xx.Custom = 3] = "Custom", xx
      }({}),
      cx = function(xx) {
        return xx[xx.Start = 0] = "Start", xx[xx.Stop = 1] = "Stop", xx
      }({})
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);