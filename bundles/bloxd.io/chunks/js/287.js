export const id = 287;
export const ids = [287];
export const modules = {
  40230: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef,
      h: () => nf,
      l: () => ef
    });
    const bf = 1024,
      ef = 16,
      Lf = 36e4;
    class nf {
      constructor(ff) {
        this.boneCount = ff, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ff), this.position = new Float64Array(3 * ff), this.scale = new Float64Array(3 * ff).fill(1), this.touched = new Uint8Array(ff)
      }
      clampToLimits() {
        for (let ff = 0; ff < this.boneCount; ff++)
          if (0 !== this.touched[ff])
            for (let tf = 3 * ff; tf < 3 * ff + 3; tf++) {
              const ff = this.rotation[tf],
                If = this.position[tf],
                nf = this.scale[tf];
              ff >= -36e4 && ff <= Lf || (this.rotation[tf] = af(ff, Lf)), If >= -1024 && If <= bf || (this.position[tf] = af(If, bf)), nf >= -ef && nf <= ef || (this.scale[tf] = af(nf, ef, 1))
            }
      }
      reset() {
        for (let ff = 0; ff < this.boneCount; ff++)
          if (0 !== this.touched[ff]) {
            this.touched[ff] = 0;
            for (let tf = 3 * ff; tf < 3 * ff + 3; tf++) this.rotation[tf] = 0, this.position[tf] = 0, this.scale[tf] = 1
          }
      }
    }
    class Ef {
      constructor(ff) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ff), this.position = new Float64Array(3 * ff), this.scaleDelta = new Float64Array(3 * ff), this.boneWeight = new Float64Array(ff), this.touched = new Uint8Array(ff), this.overrides = new Uint8Array(ff), this.touchedBones = new Int32Array(ff)
      }
      touch(ff, tf, If) {
        0 === this.touched[ff] && (this.touched[ff] = 1, this.touchedBones[this.touchedCount++] = ff), this.boneWeight[ff] += tf, If && (this.overrides[ff] = 1)
      }
      applyTo(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let ef = 0; ef < this.touchedCount; ef++) {
          const Lf = this.touchedBones[ef],
            nf = this.boneWeight[Lf];
          if (If || 1 === this.overrides[Lf]) {
            const If = tf * Math.min(1, nf);
            for (let tf = 3 * Lf; tf < 3 * Lf + 3; tf++) ff.rotation[tf] += (this.rotation[tf] / nf - ff.rotation[tf]) * If, ff.position[tf] += (this.position[tf] / nf - ff.position[tf]) * If, ff.scale[tf] += (1 + this.scaleDelta[tf] / nf - ff.scale[tf]) * If
          } else {
            const If = bf && nf > 1 ? tf / nf : tf;
            for (let tf = 3 * Lf; tf < 3 * Lf + 3; tf++) ff.rotation[tf] += this.rotation[tf] * If, ff.position[tf] += this.position[tf] * If, ff.scale[tf] *= 1 + this.scaleDelta[tf] * If
          }
          ff.touched[Lf] = 1
        }
      }
      clear() {
        for (let ff = 0; ff < this.touchedCount; ff++) {
          const tf = this.touchedBones[ff];
          this.touched[tf] = 0, this.overrides[tf] = 0, this.boneWeight[tf] = 0;
          for (let ff = 3 * tf; ff < 3 * tf + 3; ff++) this.rotation[ff] = 0, this.position[ff] = 0, this.scaleDelta[ff] = 0
        }
        this.touchedCount = 0
      }
    }

    function af(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ff) ? If : Math.min(tf, Math.max(-tf, ff))
    }
  },
  40228: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      e: () => Ef
    });
    var bf = If(40236),
      ef = If(452),
      Lf = If(2364),
      nf = If(40230);

    function Ef(ff) {
      if ("HL" in ff) return lf.createAnimationScript(ff);
      return new sf(ff).createAnimationScript()
    }

    function af(ff, tf, If, ef) {
      const Lf = ff.HL <= 0 ? 1 : tf + If * Math.max(0, ef) / ff.HL;
      return ff.fn === bf.k.LoopOnLastFrame ? Lf % 1 : ff.fn === bf.k.NoLoop && Lf >= 1 ? null : Math.min(1, Lf)
    }
    class df {
      createAnimationScript(ff) {
        const {
          HL: tf,
          loop: If,
          tn: bf
        } = ff;
        return {
          HL: Math.round(tf),
          fn: this.createLoopMode(null !== If && void 0 !== If && If),
          tn: this.createNodeSkeletonAnimationScript(null !== bf && void 0 !== bf ? bf : null)
        }
      }
      createLoopMode(ff) {
        switch (ff) {
          case !1:
            return bf.k.NoLoop;
          case !0:
            return bf.k.LoopOnLastFrame;
          case "hold-on-last-frame":
            return bf.k.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ff}`)
      }
      createNodeSkeletonAnimationScript(ff) {
        if (null === ff) return null;
        const tf = {};
        for (const If in ff) {
          const bf = ff[If];
          tf[If] = this.createNodeAnimationScript(bf)
        }
        return tf
      }
      createNodeAnimationScript(ff) {
        const {
          timeline: tf
        } = ff, If = tf.filter((ff => Number.isFinite(ff.timeFraction)));
        return If.sort(((ff, tf) => ff.timeFraction - tf.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(If, "rotation", uf),
          position: this.createTimelineFromKeyframes(If, "position", of),
          scale: this.createTimelineFromKeyframes(If, "scale", of, wf)
        }
      }
      createTimelineFromKeyframes(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff => ff;
        const ef = [];
        for (const df of ff) {
          const ff = df[tf];
          if (ff) {
            const tf = this.createAnimationFrameWithoutPrecomputes(df.timeFraction, ff, bf);
            Df(tf) && ef.push(tf)
          }
        }
        const Lf = [];
        for (let df = 0; df < ef.length; df++) {
          var nf, Ef, af;
          const ff = ef[df],
            tf = null !== (nf = ef[df - 1]) && void 0 !== nf ? nf : ff,
            bf = null !== (Ef = ef[df + 1]) && void 0 !== Ef ? Ef : ff,
            sf = null !== (af = ef[df + 2]) && void 0 !== af ? af : bf;
          Lf.push({
            ...ff,
            ...If(tf.post, tf.timeFraction, ff.post, ff.timeFraction, bf.pre, bf.timeFraction, sf.pre, sf.timeFraction)
          })
        }
        return Lf
      }
      createAnimationFrameWithoutPrecomputes(ff, tf, If) {
        let bf, ef, Lf = null;
        var nf;
        if ("object" === typeof tf && "point" in tf) Lf = null !== (nf = tf.nn) && void 0 !== nf ? nf : null, bf = tf.point, ef = tf.point;
        else if ("object" === typeof tf && "pre" in tf) {
          var Ef;
          Lf = null !== (Ef = tf.nn) && void 0 !== Ef ? Ef : null, bf = tf.pre, ef = tf.post
        } else bf = tf, ef = tf;
        return {
          timeFraction: ff,
          nn: this.createLerpMode(Lf),
          pre: If(bf),
          post: If(ef)
        }
      }
      createLerpMode(ff) {
        return null === ff ? bf.h.Linear : df.LERP_MODE_SCHEMA_MAPPING[ff]
      }
    }
    df.LERP_MODE_SCHEMA_MAPPING = {
      linear: bf.h.Linear,
      "catmull-rom-spline": bf.h.CatmullRomSpline
    };
    class sf {
      constructor(ff) {
        this.animationSchema = ff
      }
      createAnimationScript() {
        const {
          animation_length: ff,
          loop: tf,
          bones: If
        } = this.animationSchema;
        return {
          HL: Math.round(1e3 * ff),
          fn: this.createLoopMode(null !== tf && void 0 !== tf && tf),
          tn: this.createNodeSkeletonAnimationScript(null !== If && void 0 !== If ? If : null)
        }
      }
      createLoopMode(ff) {
        switch (ff) {
          case !1:
            return bf.k.NoLoop;
          case !0:
            return bf.k.LoopOnLastFrame;
          case "hold_on_last_frame":
            return bf.k.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ff}`)
      }
      createNodeSkeletonAnimationScript(ff) {
        if (null === ff) return null;
        const tf = {};
        for (const If in ff) {
          const bf = ff[If];
          tf[If] = this.createNodeAnimationScript(bf)
        }
        return tf
      }
      createNodeAnimationScript(ff) {
        const {
          rotation: tf,
          position: If,
          scale: bf
        } = ff;
        return {
          rotation: this.createAnimationTimeline(null !== tf && void 0 !== tf ? tf : null, Jf, uf, !0),
          position: this.createAnimationTimeline(null !== If && void 0 !== If ? If : null, Tf, of, !1),
          scale: this.createAnimationTimeline(null !== bf && void 0 !== bf ? bf : null, Cf, of, !1)
        }
      }
      createAnimationTimeline(ff, tf, If, bf) {
        if (null === ff) return [];
        (Array.isArray(ff) || "number" === typeof ff) && (ff = {
          "0.0": ff
        });
        const ef = Object.entries(ff).map((ff => {
          let [If, bf] = ff;
          const ef = Number(If) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(ef, bf, tf)
        })).filter(Df);
        ef.sort(((ff, tf) => ff.timeFraction - tf.timeFraction)), bf && function(ff) {
          for (let tf = 1; tf < ff.length; tf++) {
            const If = ff[tf - 1].post,
              bf = ff[tf],
              ef = Of(bf.pre),
              Lf = Of(bf.post),
              nf = Kf(If, bf.pre);
            Kf(If, ef) < nf && (ff[tf] = {
              ...bf,
              pre: ef,
              post: Lf
            })
          }
        }(ef);
        const Lf = [];
        for (let df = 0; df < ef.length; df++) {
          var nf, Ef, af;
          const ff = ef[df],
            tf = null !== (nf = ef[df - 1]) && void 0 !== nf ? nf : ff,
            bf = null !== (Ef = ef[df + 1]) && void 0 !== Ef ? Ef : ff,
            sf = null !== (af = ef[df + 2]) && void 0 !== af ? af : bf;
          Lf.push({
            ...ff,
            ...If(tf.post, tf.timeFraction, ff.post, ff.timeFraction, bf.pre, bf.timeFraction, sf.pre, sf.timeFraction)
          })
        }
        return Lf
      }
      createAnimationFrameWithoutPrecomputes(ff, tf, If) {
        let bf, ef, Lf = null;
        if ("object" === typeof tf && "post" in tf) {
          var nf;
          Lf = null !== (nf = tf.lerp_mode) && void 0 !== nf ? nf : null, ef = If(tf.post), bf = void 0 !== tf.pre ? If(tf.pre) : ef
        } else {
          const ff = If(tf);
          ef = ff, bf = ff
        }
        return {
          timeFraction: ff,
          nn: this.createLerpMode(Lf),
          pre: bf,
          post: ef
        }
      }
      createLerpMode(ff) {
        return null === ff ? bf.h.Linear : sf.LERP_MODE_SCHEMA_MAPPING[ff]
      }
    }

    function Df(ff) {
      return Number.isFinite(ff.timeFraction) && zf(ff.pre) && zf(ff.post)
    }

    function zf(ff) {
      return Number.isFinite(ff[0]) && Number.isFinite(ff[1]) && Number.isFinite(ff[2])
    }

    function uf(ff, tf, If, bf, ef, Lf, nf, Ef) {
      const af = Lf - tf,
        df = Lf - bf,
        sf = Ef - bf,
        Df = [null, null, null];
      for (let zf = 0; zf < Df.length; zf++) Df[zf] = Xf(ff[zf], If[zf], ef[zf], nf[zf], af, sf);
      return {
        En: df,
        dn: Df
      }
    }

    function Xf(ff, tf, If, bf, Lf, nf) {
      return {
        sn: ef.d.computeShortestRotation(ff, If) / Lf,
        Dn: ef.d.computeShortestRotation(tf, bf) / nf,
        delta: ef.d.computeShortestRotation(tf, If)
      }
    }

    function of(ff, tf, If, bf, ef, Lf, nf, Ef) {
      const af = Lf - tf,
        df = Lf - bf,
        sf = Ef - bf,
        Df = [null, null, null];
      for (let zf = 0; zf < Df.length; zf++) Df[zf] = {
        sn: (ef[zf] - ff[zf]) / af,
        Dn: (nf[zf] - If[zf]) / sf,
        delta: ef[zf] - If[zf]
      };
      return {
        En: df,
        dn: Df
      }
    }

    function Cf(ff) {
      return wf("number" === typeof ff ? [ff, ff, ff] : ff)
    }

    function wf(ff) {
      return [Uf(ff[0]), Uf(ff[1]), Uf(ff[2])]
    }

    function Uf(ff) {
      return Number.isFinite(ff) ? Math.min(nf.l, Math.max(-nf.l, ff)) : ff
    }

    function Jf(ff) {
      const [tf, If, bf] = ff, nf = -(0, Lf.i)(tf), Ef = -(0, Lf.i)(If), af = (0, Lf.i)(bf), df = ef.d.quaternionFromEulerZYX(nf, Ef, af);
      return ef.d.eulerYXZFromQuaternion(df)
    }
    sf.LERP_MODE_SCHEMA_MAPPING = {
      linear: bf.h.Linear,
      catmullrom: bf.h.CatmullRomSpline
    };
    const rf = 1 / 16;

    function Tf(ff) {
      return [-ff[0] * rf, ff[1] * rf, ff[2] * rf]
    }

    function Of(ff) {
      const [tf, If, bf] = ff;
      return [tf >= 0 ? Math.PI - tf : -Math.PI - tf, kf(If + Math.PI), kf(bf + Math.PI)]
    }

    function kf(ff) {
      return ef.d.mod(ff + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Kf(ff, tf) {
      return Math.abs(ef.d.computeShortestRotation(ff[0], tf[0])) + Math.abs(ef.d.computeShortestRotation(ff[1], tf[1])) + Math.abs(ef.d.computeShortestRotation(ff[2], tf[2]))
    }
    const lf = new df
  },
  40236: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      g: () => Lf,
      h: () => bf,
      k: () => ef
    });
    let bf = function(ff) {
        return ff[ff.Linear = 0] = "Linear", ff[ff.CatmullRomSpline = 1] = "CatmullRomSpline", ff
      }({}),
      ef = function(ff) {
        return ff[ff.NoLoop = 0] = "NoLoop", ff[ff.LoopOnLastFrame = 1] = "LoopOnLastFrame", ff[ff.HoldOnLastFrame = 2] = "HoldOnLastFrame", ff
      }({}),
      Lf = function(ff) {
        return ff[ff.Movement = 0] = "Movement", ff[ff.Action = 1] = "Action", ff[ff.Emote = 2] = "Emote", ff[ff.Custom = 3] = "Custom", ff
      }({}),
      nf = function(ff) {
        return ff[ff.Start = 0] = "Start", ff[ff.Stop = 1] = "Stop", ff
      }({})
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);