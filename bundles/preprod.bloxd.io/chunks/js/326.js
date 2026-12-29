export const id = 326;
export const ids = [326];
export const modules = {
  42865: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk
    });
    const Xk = new WeakMap;

    function Sk(kk, ek) {
      return Xk.set(kk, ek), kk
    }

    function Tk(kk) {
      var ek;
      return null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : null
    }
  },
  42867: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    let Xk = function(kk) {
        return kk[kk.Linear = 0] = "Linear", kk[kk.CatmullRomSpline = 1] = "CatmullRomSpline", kk
      }({}),
      Sk = function(kk) {
        return kk[kk.NoLoop = 0] = "NoLoop", kk[kk.LoopOnLastFrame = 1] = "LoopOnLastFrame", kk[kk.HoldOnLastFrame = 2] = "HoldOnLastFrame", kk
      }({});
    var Tk = Ck(156),
      wk = Ck(2713);

    function ik(kk) {
      if ("MX" in kk) return pk.createAnimationScript(kk);
      return new Vk(kk).createAnimationScript()
    }
    class Gk {
      createAnimationScript(kk) {
        const {
          MX: ek,
          loop: Ck,
          LX: Xk
        } = kk;
        return {
          MX: Math.round(ek),
          jX: this.createLoopMode(null !== Ck && void 0 !== Ck && Ck),
          LX: this.createNodeSkeletonAnimationScript(null !== Xk && void 0 !== Xk ? Xk : null)
        }
      }
      createLoopMode(kk) {
        switch (kk) {
          case !1:
            return Sk.NoLoop;
          case !0:
            return Sk.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Sk.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${kk}`)
      }
      createNodeSkeletonAnimationScript(kk) {
        if (null === kk) return null;
        const ek = {};
        for (const Ck in kk) {
          const Xk = kk[Ck];
          ek[Ck] = this.createNodeAnimationScript(Xk)
        }
        return ek
      }
      createNodeAnimationScript(kk) {
        const {
          timeline: ek
        } = kk, Ck = ek.filter((kk => Number.isFinite(kk.timeFraction)));
        return Ck.sort(((kk, ek) => kk.timeFraction - ek.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Ck, "rotation", uk),
          position: this.createTimelineFromKeyframes(Ck, "position", Qk),
          scale: this.createTimelineFromKeyframes(Ck, "scale", Qk, Pk)
        }
      }
      createTimelineFromKeyframes(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kk => kk;
        const Sk = [];
        for (const Vk of kk) {
          const kk = Vk[ek];
          if (kk) {
            const ek = this.createAnimationFrameWithoutPrecomputes(Vk.timeFraction, kk, Xk);
            Yk(ek) && Sk.push(ek)
          }
        }
        const Tk = [];
        for (let Vk = 0; Vk < Sk.length; Vk++) {
          var wk, ik, Gk;
          const kk = Sk[Vk],
            ek = null !== (wk = Sk[Vk - 1]) && void 0 !== wk ? wk : kk,
            Xk = null !== (ik = Sk[Vk + 1]) && void 0 !== ik ? ik : kk,
            Yk = null !== (Gk = Sk[Vk + 2]) && void 0 !== Gk ? Gk : Xk;
          Tk.push({
            ...kk,
            ...Ck(ek.post, ek.timeFraction, kk.post, kk.timeFraction, Xk.pre, Xk.timeFraction, Yk.pre, Yk.timeFraction)
          })
        }
        return Tk
      }
      createAnimationFrameWithoutPrecomputes(kk, ek, Ck) {
        let Xk, Sk, Tk = null;
        var wk;
        if ("object" === typeof ek && "point" in ek) Tk = null !== (wk = ek.DX) && void 0 !== wk ? wk : null, Xk = ek.point, Sk = ek.point;
        else if ("object" === typeof ek && "pre" in ek) {
          var ik;
          Tk = null !== (ik = ek.DX) && void 0 !== ik ? ik : null, Xk = ek.pre, Sk = ek.post
        } else Xk = ek, Sk = ek;
        return {
          timeFraction: kk,
          DX: this.createLerpMode(Tk),
          pre: Ck(Xk),
          post: Ck(Sk)
        }
      }
      createLerpMode(kk) {
        return null === kk ? Xk.Linear : Gk.LERP_MODE_SCHEMA_MAPPING[kk]
      }
    }
    Gk.LERP_MODE_SCHEMA_MAPPING = {
      linear: Xk.Linear,
      "catmull-rom-spline": Xk.CatmullRomSpline
    };
    class Vk {
      constructor(kk) {
        this.animationSchema = kk
      }
      createAnimationScript() {
        const {
          animation_length: kk,
          loop: ek,
          bones: Ck
        } = this.animationSchema;
        return {
          MX: Math.round(1e3 * kk),
          jX: this.createLoopMode(null !== ek && void 0 !== ek && ek),
          LX: this.createNodeSkeletonAnimationScript(null !== Ck && void 0 !== Ck ? Ck : null)
        }
      }
      createLoopMode(kk) {
        switch (kk) {
          case !1:
            return Sk.NoLoop;
          case !0:
            return Sk.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Sk.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${kk}`)
      }
      createNodeSkeletonAnimationScript(kk) {
        if (null === kk) return null;
        const ek = {};
        for (const Ck in kk) {
          const Xk = kk[Ck];
          ek[Ck] = this.createNodeAnimationScript(Xk)
        }
        return ek
      }
      createNodeAnimationScript(kk) {
        const {
          rotation: ek,
          position: Ck,
          scale: Xk
        } = kk;
        return {
          rotation: this.createAnimationTimeline(null !== ek && void 0 !== ek ? ek : null, ck, uk, !0),
          position: this.createAnimationTimeline(null !== Ck && void 0 !== Ck ? Ck : null, yk, Qk, !1),
          scale: this.createAnimationTimeline(null !== Xk && void 0 !== Xk ? Xk : null, Jk, Qk, !1)
        }
      }
      createAnimationTimeline(kk, ek, Ck, Xk) {
        if (null === kk) return [];
        (Array.isArray(kk) || "number" === typeof kk) && (kk = {
          "0.0": kk
        });
        const Sk = Object.entries(kk).map((kk => {
          let [Ck, Xk] = kk;
          const Sk = Number(Ck) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Sk, Xk, ek)
        })).filter(Yk);
        Sk.sort(((kk, ek) => kk.timeFraction - ek.timeFraction)), Xk && function(kk) {
          for (let ek = 1; ek < kk.length; ek++) {
            const Ck = kk[ek - 1].post,
              Xk = kk[ek],
              Sk = Uk(Xk.pre),
              Tk = Uk(Xk.post),
              wk = lk(Ck, Xk.pre);
            lk(Ck, Sk) < wk && (kk[ek] = {
              ...Xk,
              pre: Sk,
              post: Tk
            })
          }
        }(Sk);
        const Tk = [];
        for (let Vk = 0; Vk < Sk.length; Vk++) {
          var wk, ik, Gk;
          const kk = Sk[Vk],
            ek = null !== (wk = Sk[Vk - 1]) && void 0 !== wk ? wk : kk,
            Xk = null !== (ik = Sk[Vk + 1]) && void 0 !== ik ? ik : kk,
            Yk = null !== (Gk = Sk[Vk + 2]) && void 0 !== Gk ? Gk : Xk;
          Tk.push({
            ...kk,
            ...Ck(ek.post, ek.timeFraction, kk.post, kk.timeFraction, Xk.pre, Xk.timeFraction, Yk.pre, Yk.timeFraction)
          })
        }
        return Tk
      }
      createAnimationFrameWithoutPrecomputes(kk, ek, Ck) {
        let Xk, Sk, Tk = null;
        if ("object" === typeof ek && "post" in ek) {
          var wk;
          Tk = null !== (wk = ek.lerp_mode) && void 0 !== wk ? wk : null, Sk = Ck(ek.post), Xk = void 0 !== ek.pre ? Ck(ek.pre) : Sk
        } else {
          const kk = Ck(ek);
          Sk = kk, Xk = kk
        }
        return {
          timeFraction: kk,
          DX: this.createLerpMode(Tk),
          pre: Xk,
          post: Sk
        }
      }
      createLerpMode(kk) {
        return null === kk ? Xk.Linear : Vk.LERP_MODE_SCHEMA_MAPPING[kk]
      }
    }

    function Yk(kk) {
      return Number.isFinite(kk.timeFraction) && dk(kk.pre) && dk(kk.post)
    }

    function dk(kk) {
      return Number.isFinite(kk[0]) && Number.isFinite(kk[1]) && Number.isFinite(kk[2])
    }

    function uk(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
      const Gk = Tk - ek,
        Vk = Tk - Xk,
        Yk = ik - Xk,
        dk = [null, null, null];
      for (let uk = 0; uk < dk.length; uk++) dk[uk] = Kk(kk[uk], Ck[uk], Sk[uk], wk[uk], Gk, Yk);
      return {
        EX: Vk,
        sX: dk
      }
    }

    function Kk(kk, ek, Ck, Xk, Sk, wk) {
      return {
        tX: Tk.e.computeShortestRotation(kk, Ck) / Sk,
        WX: Tk.e.computeShortestRotation(ek, Xk) / wk,
        delta: Tk.e.computeShortestRotation(ek, Ck)
      }
    }

    function Qk(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
      const Gk = Tk - ek,
        Vk = Tk - Xk,
        Yk = ik - Xk,
        dk = [null, null, null];
      for (let uk = 0; uk < dk.length; uk++) dk[uk] = {
        tX: (Sk[uk] - kk[uk]) / Gk,
        WX: (wk[uk] - Ck[uk]) / Yk,
        delta: Sk[uk] - Ck[uk]
      };
      return {
        EX: Vk,
        sX: dk
      }
    }

    function Jk(kk) {
      return Pk("number" === typeof kk ? [kk, kk, kk] : kk)
    }

    function Pk(kk) {
      return [xk(kk[0]), xk(kk[1]), xk(kk[2])]
    }

    function xk(kk) {
      return Number.isFinite(kk) ? Math.min(16, Math.max(-16, kk)) : kk
    }

    function ck(kk) {
      const [ek, Ck, Xk] = kk, Sk = -(0, wk.h)(ek), ik = -(0, wk.h)(Ck), Gk = (0, wk.h)(Xk), Vk = Tk.e.quaternionFromEulerZYX(Sk, ik, Gk);
      return Tk.e.eulerYXZFromQuaternion(Vk)
    }
    Vk.LERP_MODE_SCHEMA_MAPPING = {
      linear: Xk.Linear,
      catmullrom: Xk.CatmullRomSpline
    };
    const Ak = 1 / 16;

    function yk(kk) {
      return [-kk[0] * Ak, kk[1] * Ak, kk[2] * Ak]
    }

    function Uk(kk) {
      const [ek, Ck, Xk] = kk;
      return [ek >= 0 ? Math.PI - ek : -Math.PI - ek, Rk(Ck + Math.PI), Rk(Xk + Math.PI)]
    }

    function Rk(kk) {
      return Tk.e.mod(kk + Math.PI, 2 * Math.PI) - Math.PI
    }

    function lk(kk, ek) {
      return Math.abs(Tk.e.computeShortestRotation(kk[0], ek[0])) + Math.abs(Tk.e.computeShortestRotation(kk[1], ek[1])) + Math.abs(Tk.e.computeShortestRotation(kk[2], ek[2]))
    }
    const pk = new Gk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);