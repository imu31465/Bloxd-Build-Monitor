export const id = 300;
export const ids = [300];
export const modules = {
  40742: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      g: () => bx,
      h: () => Px
    });
    const Zx = 1024,
      Px = 16,
      Ux = 36e4;
    class bx {
      constructor(xx) {
        this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Array(xx)
      }
      clampToLimits() {
        for (let xx = 0; xx < this.boneCount; xx++)
          if (0 !== this.touched[xx])
            for (let px = 3 * xx; px < 3 * xx + 3; px++) {
              const xx = this.rotation[px],
                gx = this.position[px],
                bx = this.scale[px];
              xx >= -36e4 && xx <= Ux || (this.rotation[px] = fx(xx, Ux)), gx >= -1024 && gx <= Zx || (this.position[px] = fx(gx, Zx)), bx >= -Px && bx <= Px || (this.scale[px] = fx(bx, Px, 1))
            }
      }
      reset() {
        for (let xx = 0; xx < this.boneCount; xx++)
          if (0 !== this.touched[xx]) {
            this.touched[xx] = 0;
            for (let px = 3 * xx; px < 3 * xx + 3; px++) this.rotation[px] = 0, this.position[px] = 0, this.scale[px] = 1
          }
      }
    }
    class Fx {
      constructor(xx) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scaleDelta = new Float64Array(3 * xx), this.boneWeight = new Float64Array(xx), this.touched = new Uint8Array(xx), this.overrides = new Uint8Array(xx), this.touchedBones = new Int32Array(xx)
      }
      touch(xx, px, gx) {
        0 === this.touched[xx] && (this.touched[xx] = 1, this.touchedBones[this.touchedCount++] = xx), this.boneWeight[xx] += px, gx && (this.overrides[xx] = 1)
      }
      applyTo(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Px = 0; Px < this.touchedCount; Px++) {
          const Ux = this.touchedBones[Px],
            bx = this.boneWeight[Ux];
          if (gx || 1 === this.overrides[Ux]) {
            const gx = px * Math.min(1, bx);
            for (let px = 3 * Ux; px < 3 * Ux + 3; px++) xx.rotation[px] += (this.rotation[px] / bx - xx.rotation[px]) * gx, xx.position[px] += (this.position[px] / bx - xx.position[px]) * gx, xx.scale[px] += (1 + this.scaleDelta[px] / bx - xx.scale[px]) * gx
          } else {
            const gx = Zx && bx > 1 ? px / bx : px;
            for (let px = 3 * Ux; px < 3 * Ux + 3; px++) xx.rotation[px] += this.rotation[px] * gx, xx.position[px] += this.position[px] * gx, xx.scale[px] *= 1 + this.scaleDelta[px] * gx
          }
          xx.touched[Ux] = 1
        }
      }
      clear() {
        for (let xx = 0; xx < this.touchedCount; xx++) {
          const px = this.touchedBones[xx];
          this.touched[px] = 0, this.overrides[px] = 0, this.boneWeight[px] = 0;
          for (let xx = 3 * px; xx < 3 * px + 3; xx++) this.rotation[xx] = 0, this.position[xx] = 0, this.scaleDelta[xx] = 0
        }
        this.touchedCount = 0
      }
    }

    function fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(xx) ? gx : Math.min(px, Math.max(-px, xx))
    }
  },
  40735: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      g: () => Fx
    });
    var Zx = gx(40724),
      Px = gx(488),
      Ux = gx(2355),
      bx = gx(40742);

    function Fx(xx) {
      if ("NP" in xx) return Lx.createAnimationScript(xx);
      return new kx(xx).createAnimationScript()
    }

    function fx(xx, px, gx, Px) {
      const Ux = xx.NP <= 0 ? 1 : px + gx * Math.max(0, Px) / xx.NP;
      return xx.lP === Zx.n.LoopOnLastFrame ? Ux % 1 : xx.lP === Zx.n.NoLoop && Ux >= 1 ? null : Math.min(1, Ux)
    }
    class zx {
      createAnimationScript(xx) {
        const {
          NP: px,
          loop: gx,
          IP: Zx
        } = xx;
        return {
          NP: Math.round(px),
          lP: this.createLoopMode(null !== gx && void 0 !== gx && gx),
          IP: this.createNodeSkeletonAnimationScript(null !== Zx && void 0 !== Zx ? Zx : null)
        }
      }
      createLoopMode(xx) {
        switch (xx) {
          case !1:
            return Zx.n.NoLoop;
          case !0:
            return Zx.n.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Zx.n.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${xx}`)
      }
      createNodeSkeletonAnimationScript(xx) {
        if (null === xx) return null;
        const px = {};
        for (const gx in xx) {
          const Zx = xx[gx];
          px[gx] = this.createNodeAnimationScript(Zx)
        }
        return px
      }
      createNodeAnimationScript(xx) {
        const {
          timeline: px
        } = xx, gx = px.filter((xx => Number.isFinite(xx.timeFraction)));
        return gx.sort(((xx, px) => xx.timeFraction - px.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(gx, "rotation", wx),
          position: this.createTimelineFromKeyframes(gx, "position", lx),
          scale: this.createTimelineFromKeyframes(gx, "scale", lx, cx)
        }
      }
      createTimelineFromKeyframes(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx => xx;
        const Px = [];
        for (const zx of xx) {
          const xx = zx[px];
          if (xx) {
            const px = this.createAnimationFrameWithoutPrecomputes(zx.timeFraction, xx, Zx);
            sx(px) && Px.push(px)
          }
        }
        const Ux = [];
        for (let zx = 0; zx < Px.length; zx++) {
          var bx, Fx, fx;
          const xx = Px[zx],
            px = null !== (bx = Px[zx - 1]) && void 0 !== bx ? bx : xx,
            Zx = null !== (Fx = Px[zx + 1]) && void 0 !== Fx ? Fx : xx,
            kx = null !== (fx = Px[zx + 2]) && void 0 !== fx ? fx : Zx;
          Ux.push({
            ...xx,
            ...gx(px.post, px.timeFraction, xx.post, xx.timeFraction, Zx.pre, Zx.timeFraction, kx.pre, kx.timeFraction)
          })
        }
        return Ux
      }
      createAnimationFrameWithoutPrecomputes(xx, px, gx) {
        let Zx, Px, Ux = null;
        var bx;
        if ("object" === typeof px && "point" in px) Ux = null !== (bx = px.dP) && void 0 !== bx ? bx : null, Zx = px.point, Px = px.point;
        else if ("object" === typeof px && "pre" in px) {
          var Fx;
          Ux = null !== (Fx = px.dP) && void 0 !== Fx ? Fx : null, Zx = px.pre, Px = px.post
        } else Zx = px, Px = px;
        return {
          timeFraction: xx,
          dP: this.createLerpMode(Ux),
          pre: gx(Zx),
          post: gx(Px)
        }
      }
      createLerpMode(xx) {
        return null === xx ? Zx.j.Linear : zx.LERP_MODE_SCHEMA_MAPPING[xx]
      }
    }
    zx.LERP_MODE_SCHEMA_MAPPING = {
      linear: Zx.j.Linear,
      "catmull-rom-spline": Zx.j.CatmullRomSpline
    };
    class kx {
      constructor(xx) {
        this.animationSchema = xx
      }
      createAnimationScript() {
        const {
          animation_length: xx,
          loop: px,
          bones: gx
        } = this.animationSchema;
        return {
          NP: Math.round(1e3 * xx),
          lP: this.createLoopMode(null !== px && void 0 !== px && px),
          IP: this.createNodeSkeletonAnimationScript(null !== gx && void 0 !== gx ? gx : null)
        }
      }
      createLoopMode(xx) {
        switch (xx) {
          case !1:
            return Zx.n.NoLoop;
          case !0:
            return Zx.n.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Zx.n.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${xx}`)
      }
      createNodeSkeletonAnimationScript(xx) {
        if (null === xx) return null;
        const px = {};
        for (const gx in xx) {
          const Zx = xx[gx];
          px[gx] = this.createNodeAnimationScript(Zx)
        }
        return px
      }
      createNodeAnimationScript(xx) {
        const {
          rotation: px,
          position: gx,
          scale: Zx
        } = xx;
        return {
          rotation: this.createAnimationTimeline(null !== px && void 0 !== px ? px : null, dx, wx, !0),
          position: this.createAnimationTimeline(null !== gx && void 0 !== gx ? gx : null, qx, lx, !1),
          scale: this.createAnimationTimeline(null !== Zx && void 0 !== Zx ? Zx : null, Ix, lx, !1)
        }
      }
      createAnimationTimeline(xx, px, gx, Zx) {
        if (null === xx) return [];
        (Array.isArray(xx) || "number" === typeof xx) && (xx = {
          "0.0": xx
        });
        const Px = Object.entries(xx).map((xx => {
          let [gx, Zx] = xx;
          const Px = Number(gx) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Px, Zx, px)
        })).filter(sx);
        Px.sort(((xx, px) => xx.timeFraction - px.timeFraction)), Zx && function(xx) {
          for (let px = 1; px < xx.length; px++) {
            const gx = xx[px - 1].post,
              Zx = xx[px],
              Px = hx(Zx.pre),
              Ux = hx(Zx.post),
              bx = ox(gx, Zx.pre);
            ox(gx, Px) < bx && (xx[px] = {
              ...Zx,
              pre: Px,
              post: Ux
            })
          }
        }(Px);
        const Ux = [];
        for (let zx = 0; zx < Px.length; zx++) {
          var bx, Fx, fx;
          const xx = Px[zx],
            px = null !== (bx = Px[zx - 1]) && void 0 !== bx ? bx : xx,
            Zx = null !== (Fx = Px[zx + 1]) && void 0 !== Fx ? Fx : xx,
            kx = null !== (fx = Px[zx + 2]) && void 0 !== fx ? fx : Zx;
          Ux.push({
            ...xx,
            ...gx(px.post, px.timeFraction, xx.post, xx.timeFraction, Zx.pre, Zx.timeFraction, kx.pre, kx.timeFraction)
          })
        }
        return Ux
      }
      createAnimationFrameWithoutPrecomputes(xx, px, gx) {
        let Zx, Px, Ux = null;
        if ("object" === typeof px && "post" in px) {
          var bx;
          Ux = null !== (bx = px.lerp_mode) && void 0 !== bx ? bx : null, Px = gx(px.post), Zx = void 0 !== px.pre ? gx(px.pre) : Px
        } else {
          const xx = gx(px);
          Px = xx, Zx = xx
        }
        return {
          timeFraction: xx,
          dP: this.createLerpMode(Ux),
          pre: Zx,
          post: Px
        }
      }
      createLerpMode(xx) {
        return null === xx ? Zx.j.Linear : kx.LERP_MODE_SCHEMA_MAPPING[xx]
      }
    }

    function sx(xx) {
      return Number.isFinite(xx.timeFraction) && ax(xx.pre) && ax(xx.post)
    }

    function ax(xx) {
      return Number.isFinite(xx[0]) && Number.isFinite(xx[1]) && Number.isFinite(xx[2])
    }

    function wx(xx, px, gx, Zx, Px, Ux, bx, Fx) {
      const fx = Ux - px,
        zx = Ux - Zx,
        kx = Fx - Zx,
        sx = [null, null, null];
      for (let ax = 0; ax < sx.length; ax++) sx[ax] = Nx(xx[ax], gx[ax], Px[ax], bx[ax], fx, kx);
      return {
        YP: zx,
        qP: sx
      }
    }

    function Nx(xx, px, gx, Zx, Ux, bx) {
      return {
        nP: Px.d.computeShortestRotation(xx, gx) / Ux,
        oP: Px.d.computeShortestRotation(px, Zx) / bx,
        delta: Px.d.computeShortestRotation(px, gx)
      }
    }

    function lx(xx, px, gx, Zx, Px, Ux, bx, Fx) {
      const fx = Ux - px,
        zx = Ux - Zx,
        kx = Fx - Zx,
        sx = [null, null, null];
      for (let ax = 0; ax < sx.length; ax++) sx[ax] = {
        nP: (Px[ax] - xx[ax]) / fx,
        oP: (bx[ax] - gx[ax]) / kx,
        delta: Px[ax] - gx[ax]
      };
      return {
        YP: zx,
        qP: sx
      }
    }

    function Ix(xx) {
      return cx("number" === typeof xx ? [xx, xx, xx] : xx)
    }

    function cx(xx) {
      return [vx(xx[0]), vx(xx[1]), vx(xx[2])]
    }

    function vx(xx) {
      return Number.isFinite(xx) ? Math.min(bx.h, Math.max(-bx.h, xx)) : xx
    }

    function dx(xx) {
      const [px, gx, Zx] = xx, bx = -(0, Ux.k)(px), Fx = -(0, Ux.k)(gx), fx = (0, Ux.k)(Zx), zx = Px.d.quaternionFromEulerZYX(bx, Fx, fx);
      return Px.d.eulerYXZFromQuaternion(zx)
    }
    kx.LERP_MODE_SCHEMA_MAPPING = {
      linear: Zx.j.Linear,
      catmullrom: Zx.j.CatmullRomSpline
    };
    const Yx = 1 / 16;

    function qx(xx) {
      return [-xx[0] * Yx, xx[1] * Yx, xx[2] * Yx]
    }

    function hx(xx) {
      const [px, gx, Zx] = xx;
      return [px >= 0 ? Math.PI - px : -Math.PI - px, nx(gx + Math.PI), nx(Zx + Math.PI)]
    }

    function nx(xx) {
      return Px.d.mod(xx + Math.PI, 2 * Math.PI) - Math.PI
    }

    function ox(xx, px) {
      return Math.abs(Px.d.computeShortestRotation(xx[0], px[0])) + Math.abs(Px.d.computeShortestRotation(xx[1], px[1])) + Math.abs(Px.d.computeShortestRotation(xx[2], px[2]))
    }
    const Lx = new zx
  },
  40724: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      g: () => Ux,
      j: () => Zx,
      n: () => Px
    });
    let Zx = function(xx) {
        return xx[xx.Linear = 0] = "Linear", xx[xx.CatmullRomSpline = 1] = "CatmullRomSpline", xx
      }({}),
      Px = function(xx) {
        return xx[xx.NoLoop = 0] = "NoLoop", xx[xx.LoopOnLastFrame = 1] = "LoopOnLastFrame", xx[xx.HoldOnLastFrame = 2] = "HoldOnLastFrame", xx
      }({}),
      Ux = function(xx) {
        return xx[xx.Movement = 0] = "Movement", xx[xx.Action = 1] = "Action", xx[xx.Emote = 2] = "Emote", xx[xx.Custom = 3] = "Custom", xx
      }({}),
      bx = function(xx) {
        return xx[xx.Start = 0] = "Start", xx[xx.Stop = 1] = "Stop", xx
      }({})
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);