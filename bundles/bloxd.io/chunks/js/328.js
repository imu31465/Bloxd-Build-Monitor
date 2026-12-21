export const id = 328;
export const ids = [328];
export const modules = {
  41935: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => wk,
      i: () => Yk
    });
    const rk = 1024,
      Yk = 16,
      Qk = 36e4;
    class wk {
      constructor(kk) {
        this.boneCount = kk, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * kk), this.position = new Float64Array(3 * kk), this.scale = new Float64Array(3 * kk).fill(1), this.touched = new Uint8Array(kk)
      }
      clampToLimits() {
        for (let kk = 0; kk < this.boneCount; kk++)
          if (0 !== this.touched[kk])
            for (let Rk = 3 * kk; Rk < 3 * kk + 3; Rk++) {
              const kk = this.rotation[Rk],
                jk = this.position[Rk],
                wk = this.scale[Rk];
              kk >= -36e4 && kk <= Qk || (this.rotation[Rk] = ck(kk, Qk)), jk >= -1024 && jk <= rk || (this.position[Rk] = ck(jk, rk)), wk >= -Yk && wk <= Yk || (this.scale[Rk] = ck(wk, Yk, 1))
            }
      }
      reset() {
        for (let kk = 0; kk < this.boneCount; kk++)
          if (0 !== this.touched[kk]) {
            this.touched[kk] = 0;
            for (let Rk = 3 * kk; Rk < 3 * kk + 3; Rk++) this.rotation[Rk] = 0, this.position[Rk] = 0, this.scale[Rk] = 1
          }
      }
    }
    class Tk {
      constructor(kk) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * kk), this.position = new Float64Array(3 * kk), this.scaleDelta = new Float64Array(3 * kk), this.boneWeight = new Float64Array(kk), this.touched = new Uint8Array(kk), this.overrides = new Uint8Array(kk), this.touchedBones = new Int32Array(kk)
      }
      touch(kk, Rk, jk) {
        0 === this.touched[kk] && (this.touched[kk] = 1, this.touchedBones[this.touchedCount++] = kk), this.boneWeight[kk] += Rk, jk && (this.overrides[kk] = 1)
      }
      applyTo(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Yk = 0; Yk < this.touchedCount; Yk++) {
          const Qk = this.touchedBones[Yk],
            wk = this.boneWeight[Qk];
          if (jk || 1 === this.overrides[Qk]) {
            const jk = Rk * Math.min(1, wk);
            for (let Rk = 3 * Qk; Rk < 3 * Qk + 3; Rk++) kk.rotation[Rk] += (this.rotation[Rk] / wk - kk.rotation[Rk]) * jk, kk.position[Rk] += (this.position[Rk] / wk - kk.position[Rk]) * jk, kk.scale[Rk] += (1 + this.scaleDelta[Rk] / wk - kk.scale[Rk]) * jk
          } else {
            const jk = rk && wk > 1 ? Rk / wk : Rk;
            for (let Rk = 3 * Qk; Rk < 3 * Qk + 3; Rk++) kk.rotation[Rk] += this.rotation[Rk] * jk, kk.position[Rk] += this.position[Rk] * jk, kk.scale[Rk] *= 1 + this.scaleDelta[Rk] * jk
          }
          kk.touched[Qk] = 1
        }
      }
      clear() {
        for (let kk = 0; kk < this.touchedCount; kk++) {
          const Rk = this.touchedBones[kk];
          this.touched[Rk] = 0, this.overrides[Rk] = 0, this.boneWeight[Rk] = 0;
          for (let kk = 3 * Rk; kk < 3 * Rk + 3; kk++) this.rotation[kk] = 0, this.position[kk] = 0, this.scaleDelta[kk] = 0
        }
        this.touchedCount = 0
      }
    }

    function ck(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(kk) ? jk : Math.min(Rk, Math.max(-Rk, kk))
    }
  },
  41929: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      f: () => Tk
    });
    var rk = jk(41938),
      Yk = jk(472),
      Qk = jk(2567),
      wk = jk(41935);

    function Tk(kk) {
      if ("NQ" in kk) return Kk.createAnimationScript(kk);
      return new Uk(kk).createAnimationScript()
    }

    function ck(kk, Rk, jk, Yk) {
      const Qk = kk.NQ <= 0 ? 1 : Rk + jk * Math.max(0, Yk) / kk.NQ;
      return kk.vQ === rk.l.LoopOnLastFrame ? Qk % 1 : kk.vQ === rk.l.NoLoop && Qk >= 1 ? null : Math.min(1, Qk)
    }
    class yk {
      createAnimationScript(kk) {
        const {
          NQ: Rk,
          loop: jk,
          fQ: rk
        } = kk;
        return {
          NQ: Math.round(Rk),
          vQ: this.createLoopMode(null !== jk && void 0 !== jk && jk),
          fQ: this.createNodeSkeletonAnimationScript(null !== rk && void 0 !== rk ? rk : null)
        }
      }
      createLoopMode(kk) {
        switch (kk) {
          case !1:
            return rk.l.NoLoop;
          case !0:
            return rk.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return rk.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${kk}`)
      }
      createNodeSkeletonAnimationScript(kk) {
        if (null === kk) return null;
        const Rk = {};
        for (const jk in kk) {
          const rk = kk[jk];
          Rk[jk] = this.createNodeAnimationScript(rk)
        }
        return Rk
      }
      createNodeAnimationScript(kk) {
        const {
          timeline: Rk
        } = kk, jk = Rk.filter((kk => Number.isFinite(kk.timeFraction)));
        return jk.sort(((kk, Rk) => kk.timeFraction - Rk.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(jk, "rotation", Ek),
          position: this.createTimelineFromKeyframes(jk, "position", Lk),
          scale: this.createTimelineFromKeyframes(jk, "scale", Lk, bk)
        }
      }
      createTimelineFromKeyframes(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk => kk;
        const Yk = [];
        for (const yk of kk) {
          const kk = yk[Rk];
          if (kk) {
            const Rk = this.createAnimationFrameWithoutPrecomputes(yk.timeFraction, kk, rk);
            Ak(Rk) && Yk.push(Rk)
          }
        }
        const Qk = [];
        for (let yk = 0; yk < Yk.length; yk++) {
          var wk, Tk, ck;
          const kk = Yk[yk],
            Rk = null !== (wk = Yk[yk - 1]) && void 0 !== wk ? wk : kk,
            rk = null !== (Tk = Yk[yk + 1]) && void 0 !== Tk ? Tk : kk,
            Uk = null !== (ck = Yk[yk + 2]) && void 0 !== ck ? ck : rk;
          Qk.push({
            ...kk,
            ...jk(Rk.post, Rk.timeFraction, kk.post, kk.timeFraction, rk.pre, rk.timeFraction, Uk.pre, Uk.timeFraction)
          })
        }
        return Qk
      }
      createAnimationFrameWithoutPrecomputes(kk, Rk, jk) {
        let rk, Yk, Qk = null;
        var wk;
        if ("object" === typeof Rk && "point" in Rk) Qk = null !== (wk = Rk.sQ) && void 0 !== wk ? wk : null, rk = Rk.point, Yk = Rk.point;
        else if ("object" === typeof Rk && "pre" in Rk) {
          var Tk;
          Qk = null !== (Tk = Rk.sQ) && void 0 !== Tk ? Tk : null, rk = Rk.pre, Yk = Rk.post
        } else rk = Rk, Yk = Rk;
        return {
          timeFraction: kk,
          sQ: this.createLerpMode(Qk),
          pre: jk(rk),
          post: jk(Yk)
        }
      }
      createLerpMode(kk) {
        return null === kk ? rk.h.Linear : yk.LERP_MODE_SCHEMA_MAPPING[kk]
      }
    }
    yk.LERP_MODE_SCHEMA_MAPPING = {
      linear: rk.h.Linear,
      "catmull-rom-spline": rk.h.CatmullRomSpline
    };
    class Uk {
      constructor(kk) {
        this.animationSchema = kk
      }
      createAnimationScript() {
        const {
          animation_length: kk,
          loop: Rk,
          bones: jk
        } = this.animationSchema;
        return {
          NQ: Math.round(1e3 * kk),
          vQ: this.createLoopMode(null !== Rk && void 0 !== Rk && Rk),
          fQ: this.createNodeSkeletonAnimationScript(null !== jk && void 0 !== jk ? jk : null)
        }
      }
      createLoopMode(kk) {
        switch (kk) {
          case !1:
            return rk.l.NoLoop;
          case !0:
            return rk.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return rk.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${kk}`)
      }
      createNodeSkeletonAnimationScript(kk) {
        if (null === kk) return null;
        const Rk = {};
        for (const jk in kk) {
          const rk = kk[jk];
          Rk[jk] = this.createNodeAnimationScript(rk)
        }
        return Rk
      }
      createNodeAnimationScript(kk) {
        const {
          rotation: Rk,
          position: jk,
          scale: rk
        } = kk;
        return {
          rotation: this.createAnimationTimeline(null !== Rk && void 0 !== Rk ? Rk : null, Ik, Ek, !0),
          position: this.createAnimationTimeline(null !== jk && void 0 !== jk ? jk : null, lk, Lk, !1),
          scale: this.createAnimationTimeline(null !== rk && void 0 !== rk ? rk : null, Dk, Lk, !1)
        }
      }
      createAnimationTimeline(kk, Rk, jk, rk) {
        if (null === kk) return [];
        (Array.isArray(kk) || "number" === typeof kk) && (kk = {
          "0.0": kk
        });
        const Yk = Object.entries(kk).map((kk => {
          let [jk, rk] = kk;
          const Yk = Number(jk) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Yk, rk, Rk)
        })).filter(Ak);
        Yk.sort(((kk, Rk) => kk.timeFraction - Rk.timeFraction)), rk && function(kk) {
          for (let Rk = 1; Rk < kk.length; Rk++) {
            const jk = kk[Rk - 1].post,
              rk = kk[Rk],
              Yk = Sk(rk.pre),
              Qk = Sk(rk.post),
              wk = nk(jk, rk.pre);
            nk(jk, Yk) < wk && (kk[Rk] = {
              ...rk,
              pre: Yk,
              post: Qk
            })
          }
        }(Yk);
        const Qk = [];
        for (let yk = 0; yk < Yk.length; yk++) {
          var wk, Tk, ck;
          const kk = Yk[yk],
            Rk = null !== (wk = Yk[yk - 1]) && void 0 !== wk ? wk : kk,
            rk = null !== (Tk = Yk[yk + 1]) && void 0 !== Tk ? Tk : kk,
            Uk = null !== (ck = Yk[yk + 2]) && void 0 !== ck ? ck : rk;
          Qk.push({
            ...kk,
            ...jk(Rk.post, Rk.timeFraction, kk.post, kk.timeFraction, rk.pre, rk.timeFraction, Uk.pre, Uk.timeFraction)
          })
        }
        return Qk
      }
      createAnimationFrameWithoutPrecomputes(kk, Rk, jk) {
        let rk, Yk, Qk = null;
        if ("object" === typeof Rk && "post" in Rk) {
          var wk;
          Qk = null !== (wk = Rk.lerp_mode) && void 0 !== wk ? wk : null, Yk = jk(Rk.post), rk = void 0 !== Rk.pre ? jk(Rk.pre) : Yk
        } else {
          const kk = jk(Rk);
          Yk = kk, rk = kk
        }
        return {
          timeFraction: kk,
          sQ: this.createLerpMode(Qk),
          pre: rk,
          post: Yk
        }
      }
      createLerpMode(kk) {
        return null === kk ? rk.h.Linear : Uk.LERP_MODE_SCHEMA_MAPPING[kk]
      }
    }

    function Ak(kk) {
      return Number.isFinite(kk.timeFraction) && Ck(kk.pre) && Ck(kk.post)
    }

    function Ck(kk) {
      return Number.isFinite(kk[0]) && Number.isFinite(kk[1]) && Number.isFinite(kk[2])
    }

    function Ek(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
      const ck = Qk - Rk,
        yk = Qk - rk,
        Uk = Tk - rk,
        Ak = [null, null, null];
      for (let Ck = 0; Ck < Ak.length; Ck++) Ak[Ck] = Gk(kk[Ck], jk[Ck], Yk[Ck], wk[Ck], ck, Uk);
      return {
        uQ: yk,
        mQ: Ak
      }
    }

    function Gk(kk, Rk, jk, rk, Qk, wk) {
      return {
        gQ: Yk.e.computeShortestRotation(kk, jk) / Qk,
        eQ: Yk.e.computeShortestRotation(Rk, rk) / wk,
        delta: Yk.e.computeShortestRotation(Rk, jk)
      }
    }

    function Lk(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
      const ck = Qk - Rk,
        yk = Qk - rk,
        Uk = Tk - rk,
        Ak = [null, null, null];
      for (let Ck = 0; Ck < Ak.length; Ck++) Ak[Ck] = {
        gQ: (Yk[Ck] - kk[Ck]) / ck,
        eQ: (wk[Ck] - jk[Ck]) / Uk,
        delta: Yk[Ck] - jk[Ck]
      };
      return {
        uQ: yk,
        mQ: Ak
      }
    }

    function Dk(kk) {
      return bk("number" === typeof kk ? [kk, kk, kk] : kk)
    }

    function bk(kk) {
      return [Bk(kk[0]), Bk(kk[1]), Bk(kk[2])]
    }

    function Bk(kk) {
      return Number.isFinite(kk) ? Math.min(wk.i, Math.max(-wk.i, kk)) : kk
    }

    function Ik(kk) {
      const [Rk, jk, rk] = kk, wk = -(0, Qk.j)(Rk), Tk = -(0, Qk.j)(jk), ck = (0, Qk.j)(rk), yk = Yk.e.quaternionFromEulerZYX(wk, Tk, ck);
      return Yk.e.eulerYXZFromQuaternion(yk)
    }
    Uk.LERP_MODE_SCHEMA_MAPPING = {
      linear: rk.h.Linear,
      catmullrom: rk.h.CatmullRomSpline
    };
    const dk = 1 / 16;

    function lk(kk) {
      return [-kk[0] * dk, kk[1] * dk, kk[2] * dk]
    }

    function Sk(kk) {
      const [Rk, jk, rk] = kk;
      return [Rk >= 0 ? Math.PI - Rk : -Math.PI - Rk, qk(jk + Math.PI), qk(rk + Math.PI)]
    }

    function qk(kk) {
      return Yk.e.mod(kk + Math.PI, 2 * Math.PI) - Math.PI
    }

    function nk(kk, Rk) {
      return Math.abs(Yk.e.computeShortestRotation(kk[0], Rk[0])) + Math.abs(Yk.e.computeShortestRotation(kk[1], Rk[1])) + Math.abs(Yk.e.computeShortestRotation(kk[2], Rk[2]))
    }
    const Kk = new yk
  },
  41938: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      e: () => Qk,
      h: () => rk,
      l: () => Yk
    });
    let rk = function(kk) {
        return kk[kk.Linear = 0] = "Linear", kk[kk.CatmullRomSpline = 1] = "CatmullRomSpline", kk
      }({}),
      Yk = function(kk) {
        return kk[kk.NoLoop = 0] = "NoLoop", kk[kk.LoopOnLastFrame = 1] = "LoopOnLastFrame", kk[kk.HoldOnLastFrame = 2] = "HoldOnLastFrame", kk
      }({}),
      Qk = function(kk) {
        return kk[kk.Movement = 0] = "Movement", kk[kk.Action = 1] = "Action", kk[kk.Emote = 2] = "Emote", kk[kk.Custom = 3] = "Custom", kk
      }({}),
      wk = function(kk) {
        return kk[kk.Start = 0] = "Start", kk[kk.Stop = 1] = "Stop", kk
      }({})
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);