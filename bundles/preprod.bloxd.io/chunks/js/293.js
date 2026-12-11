export const id = 293;
export const ids = [293];
export const modules = {
  40409: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      f: () => Bx,
      j: () => rx
    });
    const Kx = 1024,
      rx = 16,
      vx = 36e4;
    class Bx {
      constructor(xx) {
        this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Array(xx)
      }
      clampToLimits() {
        for (let xx = 0; xx < this.boneCount; xx++)
          if (0 !== this.touched[xx])
            for (let Ex = 3 * xx; Ex < 3 * xx + 3; Ex++) {
              const xx = this.rotation[Ex],
                Hx = this.position[Ex],
                Bx = this.scale[Ex];
              xx >= -36e4 && xx <= vx || (this.rotation[Ex] = fx(xx, vx)), Hx >= -1024 && Hx <= Kx || (this.position[Ex] = fx(Hx, Kx)), Bx >= -rx && Bx <= rx || (this.scale[Ex] = fx(Bx, rx, 1))
            }
      }
      reset() {
        for (let xx = 0; xx < this.boneCount; xx++)
          if (0 !== this.touched[xx]) {
            this.touched[xx] = 0;
            for (let Ex = 3 * xx; Ex < 3 * xx + 3; Ex++) this.rotation[Ex] = 0, this.position[Ex] = 0, this.scale[Ex] = 1
          }
      }
    }
    class ox {
      constructor(xx) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scaleDelta = new Float64Array(3 * xx), this.boneWeight = new Float64Array(xx), this.touched = new Uint8Array(xx), this.overrides = new Uint8Array(xx), this.touchedBones = new Int32Array(xx)
      }
      touch(xx, Ex, Hx) {
        0 === this.touched[xx] && (this.touched[xx] = 1, this.touchedBones[this.touchedCount++] = xx), this.boneWeight[xx] += Ex, Hx && (this.overrides[xx] = 1)
      }
      applyTo(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let rx = 0; rx < this.touchedCount; rx++) {
          const vx = this.touchedBones[rx],
            Bx = this.boneWeight[vx];
          if (Hx || 1 === this.overrides[vx]) {
            const Hx = Ex * Math.min(1, Bx);
            for (let Ex = 3 * vx; Ex < 3 * vx + 3; Ex++) xx.rotation[Ex] += (this.rotation[Ex] / Bx - xx.rotation[Ex]) * Hx, xx.position[Ex] += (this.position[Ex] / Bx - xx.position[Ex]) * Hx, xx.scale[Ex] += (1 + this.scaleDelta[Ex] / Bx - xx.scale[Ex]) * Hx
          } else {
            const Hx = Kx && Bx > 1 ? Ex / Bx : Ex;
            for (let Ex = 3 * vx; Ex < 3 * vx + 3; Ex++) xx.rotation[Ex] += this.rotation[Ex] * Hx, xx.position[Ex] += this.position[Ex] * Hx, xx.scale[Ex] *= 1 + this.scaleDelta[Ex] * Hx
          }
          xx.touched[vx] = 1
        }
      }
      clear() {
        for (let xx = 0; xx < this.touchedCount; xx++) {
          const Ex = this.touchedBones[xx];
          this.touched[Ex] = 0, this.overrides[Ex] = 0, this.boneWeight[Ex] = 0;
          for (let xx = 3 * Ex; xx < 3 * Ex + 3; xx++) this.rotation[xx] = 0, this.position[xx] = 0, this.scaleDelta[xx] = 0
        }
        this.touchedCount = 0
      }
    }

    function fx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(xx) ? Hx : Math.min(Ex, Math.max(-Ex, xx))
    }
  },
  40402: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => fx,
      f: () => ox
    });
    var Kx = Hx(40411),
      rx = Hx(468),
      vx = Hx(2391),
      Bx = Hx(40409);

    function ox(xx) {
      if ("Vr" in xx) return bx.createAnimationScript(xx);
      return new Tx(xx).createAnimationScript()
    }

    function fx(xx, Ex, Hx, rx) {
      const vx = xx.Vr <= 0 ? 1 : Ex + Hx * Math.max(0, rx) / xx.Vr;
      return xx.Ir === Kx.j.LoopOnLastFrame ? vx % 1 : xx.Ir === Kx.j.NoLoop && vx >= 1 ? null : Math.min(1, vx)
    }
    class cx {
      createAnimationScript(xx) {
        const {
          Vr: Ex,
          loop: Hx,
          lr: Kx
        } = xx;
        return {
          Vr: Math.round(Ex),
          Ir: this.createLoopMode(null !== Hx && void 0 !== Hx && Hx),
          lr: this.createNodeSkeletonAnimationScript(null !== Kx && void 0 !== Kx ? Kx : null)
        }
      }
      createLoopMode(xx) {
        switch (xx) {
          case !1:
            return Kx.j.NoLoop;
          case !0:
            return Kx.j.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Kx.j.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${xx}`)
      }
      createNodeSkeletonAnimationScript(xx) {
        if (null === xx) return null;
        const Ex = {};
        for (const Hx in xx) {
          const Kx = xx[Hx];
          Ex[Hx] = this.createNodeAnimationScript(Kx)
        }
        return Ex
      }
      createNodeAnimationScript(xx) {
        const {
          timeline: Ex
        } = xx, Hx = Ex.filter((xx => Number.isFinite(xx.timeFraction)));
        return Hx.sort(((xx, Ex) => xx.timeFraction - Ex.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Hx, "rotation", Px),
          position: this.createTimelineFromKeyframes(Hx, "position", jx),
          scale: this.createTimelineFromKeyframes(Hx, "scale", jx, Sx)
        }
      }
      createTimelineFromKeyframes(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx => xx;
        const rx = [];
        for (const cx of xx) {
          const xx = cx[Ex];
          if (xx) {
            const Ex = this.createAnimationFrameWithoutPrecomputes(cx.timeFraction, xx, Kx);
            px(Ex) && rx.push(Ex)
          }
        }
        const vx = [];
        for (let cx = 0; cx < rx.length; cx++) {
          var Bx, ox, fx;
          const xx = rx[cx],
            Ex = null !== (Bx = rx[cx - 1]) && void 0 !== Bx ? Bx : xx,
            Kx = null !== (ox = rx[cx + 1]) && void 0 !== ox ? ox : xx,
            Tx = null !== (fx = rx[cx + 2]) && void 0 !== fx ? fx : Kx;
          vx.push({
            ...xx,
            ...Hx(Ex.post, Ex.timeFraction, xx.post, xx.timeFraction, Kx.pre, Kx.timeFraction, Tx.pre, Tx.timeFraction)
          })
        }
        return vx
      }
      createAnimationFrameWithoutPrecomputes(xx, Ex, Hx) {
        let Kx, rx, vx = null;
        var Bx;
        if ("object" === typeof Ex && "point" in Ex) vx = null !== (Bx = Ex.kr) && void 0 !== Bx ? Bx : null, Kx = Ex.point, rx = Ex.point;
        else if ("object" === typeof Ex && "pre" in Ex) {
          var ox;
          vx = null !== (ox = Ex.kr) && void 0 !== ox ? ox : null, Kx = Ex.pre, rx = Ex.post
        } else Kx = Ex, rx = Ex;
        return {
          timeFraction: xx,
          kr: this.createLerpMode(vx),
          pre: Hx(Kx),
          post: Hx(rx)
        }
      }
      createLerpMode(xx) {
        return null === xx ? Kx.i.Linear : cx.LERP_MODE_SCHEMA_MAPPING[xx]
      }
    }
    cx.LERP_MODE_SCHEMA_MAPPING = {
      linear: Kx.i.Linear,
      "catmull-rom-spline": Kx.i.CatmullRomSpline
    };
    class Tx {
      constructor(xx) {
        this.animationSchema = xx
      }
      createAnimationScript() {
        const {
          animation_length: xx,
          loop: Ex,
          bones: Hx
        } = this.animationSchema;
        return {
          Vr: Math.round(1e3 * xx),
          Ir: this.createLoopMode(null !== Ex && void 0 !== Ex && Ex),
          lr: this.createNodeSkeletonAnimationScript(null !== Hx && void 0 !== Hx ? Hx : null)
        }
      }
      createLoopMode(xx) {
        switch (xx) {
          case !1:
            return Kx.j.NoLoop;
          case !0:
            return Kx.j.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Kx.j.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${xx}`)
      }
      createNodeSkeletonAnimationScript(xx) {
        if (null === xx) return null;
        const Ex = {};
        for (const Hx in xx) {
          const Kx = xx[Hx];
          Ex[Hx] = this.createNodeAnimationScript(Kx)
        }
        return Ex
      }
      createNodeAnimationScript(xx) {
        const {
          rotation: Ex,
          position: Hx,
          scale: Kx
        } = xx;
        return {
          rotation: this.createAnimationTimeline(null !== Ex && void 0 !== Ex ? Ex : null, Gx, Px, !0),
          position: this.createAnimationTimeline(null !== Hx && void 0 !== Hx ? Hx : null, ax, jx, !1),
          scale: this.createAnimationTimeline(null !== Kx && void 0 !== Kx ? Kx : null, Yx, jx, !1)
        }
      }
      createAnimationTimeline(xx, Ex, Hx, Kx) {
        if (null === xx) return [];
        (Array.isArray(xx) || "number" === typeof xx) && (xx = {
          "0.0": xx
        });
        const rx = Object.entries(xx).map((xx => {
          let [Hx, Kx] = xx;
          const rx = Number(Hx) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(rx, Kx, Ex)
        })).filter(px);
        rx.sort(((xx, Ex) => xx.timeFraction - Ex.timeFraction)), Kx && function(xx) {
          for (let Ex = 1; Ex < xx.length; Ex++) {
            const Hx = xx[Ex - 1].post,
              Kx = xx[Ex],
              rx = Rx(Kx.pre),
              vx = Rx(Kx.post),
              Bx = Ax(Hx, Kx.pre);
            Ax(Hx, rx) < Bx && (xx[Ex] = {
              ...Kx,
              pre: rx,
              post: vx
            })
          }
        }(rx);
        const vx = [];
        for (let cx = 0; cx < rx.length; cx++) {
          var Bx, ox, fx;
          const xx = rx[cx],
            Ex = null !== (Bx = rx[cx - 1]) && void 0 !== Bx ? Bx : xx,
            Kx = null !== (ox = rx[cx + 1]) && void 0 !== ox ? ox : xx,
            Tx = null !== (fx = rx[cx + 2]) && void 0 !== fx ? fx : Kx;
          vx.push({
            ...xx,
            ...Hx(Ex.post, Ex.timeFraction, xx.post, xx.timeFraction, Kx.pre, Kx.timeFraction, Tx.pre, Tx.timeFraction)
          })
        }
        return vx
      }
      createAnimationFrameWithoutPrecomputes(xx, Ex, Hx) {
        let Kx, rx, vx = null;
        if ("object" === typeof Ex && "post" in Ex) {
          var Bx;
          vx = null !== (Bx = Ex.lerp_mode) && void 0 !== Bx ? Bx : null, rx = Hx(Ex.post), Kx = void 0 !== Ex.pre ? Hx(Ex.pre) : rx
        } else {
          const xx = Hx(Ex);
          rx = xx, Kx = xx
        }
        return {
          timeFraction: xx,
          kr: this.createLerpMode(vx),
          pre: Kx,
          post: rx
        }
      }
      createLerpMode(xx) {
        return null === xx ? Kx.i.Linear : Tx.LERP_MODE_SCHEMA_MAPPING[xx]
      }
    }

    function px(xx) {
      return Number.isFinite(xx.timeFraction) && hx(xx.pre) && hx(xx.post)
    }

    function hx(xx) {
      return Number.isFinite(xx[0]) && Number.isFinite(xx[1]) && Number.isFinite(xx[2])
    }

    function Px(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
      const fx = vx - Ex,
        cx = vx - Kx,
        Tx = ox - Kx,
        px = [null, null, null];
      for (let hx = 0; hx < px.length; hx++) px[hx] = Zx(xx[hx], Hx[hx], rx[hx], Bx[hx], fx, Tx);
      return {
        Mr: cx,
        Jr: px
      }
    }

    function Zx(xx, Ex, Hx, Kx, vx, Bx) {
      return {
        mr: rx.e.computeShortestRotation(xx, Hx) / vx,
        Lr: rx.e.computeShortestRotation(Ex, Kx) / Bx,
        delta: rx.e.computeShortestRotation(Ex, Hx)
      }
    }

    function jx(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
      const fx = vx - Ex,
        cx = vx - Kx,
        Tx = ox - Kx,
        px = [null, null, null];
      for (let hx = 0; hx < px.length; hx++) px[hx] = {
        mr: (rx[hx] - xx[hx]) / fx,
        Lr: (Bx[hx] - Hx[hx]) / Tx,
        delta: rx[hx] - Hx[hx]
      };
      return {
        Mr: cx,
        Jr: px
      }
    }

    function Yx(xx) {
      return Sx("number" === typeof xx ? [xx, xx, xx] : xx)
    }

    function Sx(xx) {
      return [dx(xx[0]), dx(xx[1]), dx(xx[2])]
    }

    function dx(xx) {
      return Number.isFinite(xx) ? Math.min(Bx.j, Math.max(-Bx.j, xx)) : xx
    }

    function Gx(xx) {
      const [Ex, Hx, Kx] = xx, Bx = -(0, vx.l)(Ex), ox = -(0, vx.l)(Hx), fx = (0, vx.l)(Kx), cx = rx.e.quaternionFromEulerZYX(Bx, ox, fx);
      return rx.e.eulerYXZFromQuaternion(cx)
    }
    Tx.LERP_MODE_SCHEMA_MAPPING = {
      linear: Kx.i.Linear,
      catmullrom: Kx.i.CatmullRomSpline
    };
    const ux = 1 / 16;

    function ax(xx) {
      return [-xx[0] * ux, xx[1] * ux, xx[2] * ux]
    }

    function Rx(xx) {
      const [Ex, Hx, Kx] = xx;
      return [Ex >= 0 ? Math.PI - Ex : -Math.PI - Ex, tx(Hx + Math.PI), tx(Kx + Math.PI)]
    }

    function tx(xx) {
      return rx.e.mod(xx + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Ax(xx, Ex) {
      return Math.abs(rx.e.computeShortestRotation(xx[0], Ex[0])) + Math.abs(rx.e.computeShortestRotation(xx[1], Ex[1])) + Math.abs(rx.e.computeShortestRotation(xx[2], Ex[2]))
    }
    const bx = new cx
  },
  40411: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      e: () => vx,
      i: () => Kx,
      j: () => rx
    });
    let Kx = function(xx) {
        return xx[xx.Linear = 0] = "Linear", xx[xx.CatmullRomSpline = 1] = "CatmullRomSpline", xx
      }({}),
      rx = function(xx) {
        return xx[xx.NoLoop = 0] = "NoLoop", xx[xx.LoopOnLastFrame = 1] = "LoopOnLastFrame", xx[xx.HoldOnLastFrame = 2] = "HoldOnLastFrame", xx
      }({}),
      vx = function(xx) {
        return xx[xx.Movement = 0] = "Movement", xx[xx.Action = 1] = "Action", xx[xx.Emote = 2] = "Emote", xx[xx.Custom = 3] = "Custom", xx
      }({}),
      Bx = function(xx) {
        return xx[xx.Start = 0] = "Start", xx[xx.Stop = 1] = "Stop", xx
      }({})
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);