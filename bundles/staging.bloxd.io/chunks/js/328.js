export const id = 328;
export const ids = [328];
export const modules = {
  41723: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      f: () => Ye,
      i: () => qe
    });
    const Me = 1024,
      qe = 16,
      ye = 36e4;
    class Ye {
      constructor(ee) {
        this.boneCount = ee, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scale = new Float64Array(3 * ee).fill(1), this.touched = new Uint8Array(ee)
      }
      clampToLimits() {
        for (let ee = 0; ee < this.boneCount; ee++)
          if (0 !== this.touched[ee])
            for (let Pe = 3 * ee; Pe < 3 * ee + 3; Pe++) {
              const ee = this.rotation[Pe],
                Ne = this.position[Pe],
                Ye = this.scale[Pe];
              ee >= -36e4 && ee <= ye || (this.rotation[Pe] = le(ee, ye)), Ne >= -1024 && Ne <= Me || (this.position[Pe] = le(Ne, Me)), Ye >= -qe && Ye <= qe || (this.scale[Pe] = le(Ye, qe, 1))
            }
      }
      reset() {
        for (let ee = 0; ee < this.boneCount; ee++)
          if (0 !== this.touched[ee]) {
            this.touched[ee] = 0;
            for (let Pe = 3 * ee; Pe < 3 * ee + 3; Pe++) this.rotation[Pe] = 0, this.position[Pe] = 0, this.scale[Pe] = 1
          }
      }
    }
    class te {
      constructor(ee) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scaleDelta = new Float64Array(3 * ee), this.boneWeight = new Float64Array(ee), this.touched = new Uint8Array(ee), this.overrides = new Uint8Array(ee), this.touchedBones = new Int32Array(ee)
      }
      touch(ee, Pe, Ne) {
        0 === this.touched[ee] && (this.touched[ee] = 1, this.touchedBones[this.touchedCount++] = ee), this.boneWeight[ee] += Pe, Ne && (this.overrides[ee] = 1)
      }
      applyTo(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let qe = 0; qe < this.touchedCount; qe++) {
          const ye = this.touchedBones[qe],
            Ye = this.boneWeight[ye];
          if (Ne || 1 === this.overrides[ye]) {
            const Ne = Pe * Math.min(1, Ye);
            for (let Pe = 3 * ye; Pe < 3 * ye + 3; Pe++) ee.rotation[Pe] += (this.rotation[Pe] / Ye - ee.rotation[Pe]) * Ne, ee.position[Pe] += (this.position[Pe] / Ye - ee.position[Pe]) * Ne, ee.scale[Pe] += (1 + this.scaleDelta[Pe] / Ye - ee.scale[Pe]) * Ne
          } else {
            const Ne = Me && Ye > 1 ? Pe / Ye : Pe;
            for (let Pe = 3 * ye; Pe < 3 * ye + 3; Pe++) ee.rotation[Pe] += this.rotation[Pe] * Ne, ee.position[Pe] += this.position[Pe] * Ne, ee.scale[Pe] *= 1 + this.scaleDelta[Pe] * Ne
          }
          ee.touched[ye] = 1
        }
      }
      clear() {
        for (let ee = 0; ee < this.touchedCount; ee++) {
          const Pe = this.touchedBones[ee];
          this.touched[Pe] = 0, this.overrides[Pe] = 0, this.boneWeight[Pe] = 0;
          for (let ee = 3 * Pe; ee < 3 * Pe + 3; ee++) this.rotation[ee] = 0, this.position[ee] = 0, this.scaleDelta[ee] = 0
        }
        this.touchedCount = 0
      }
    }

    function le(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ee) ? Ne : Math.min(Pe, Math.max(-Pe, ee))
    }
  },
  41715: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le,
      d: () => te
    });
    var Me = Ne(41730),
      qe = Ne(459),
      ye = Ne(2608),
      Ye = Ne(41723);

    function te(ee) {
      if ("gy" in ee) return Ke.createAnimationScript(ee);
      return new Qe(ee).createAnimationScript()
    }

    function le(ee, Pe, Ne, qe) {
      const ye = ee.gy <= 0 ? 1 : Pe + Ne * Math.max(0, qe) / ee.gy;
      return ee.Gy === Me.k.LoopOnLastFrame ? ye % 1 : ee.Gy === Me.k.NoLoop && ye >= 1 ? null : Math.min(1, ye)
    }
    class se {
      createAnimationScript(ee) {
        const {
          gy: Pe,
          loop: Ne,
          By: Me
        } = ee;
        return {
          gy: Math.round(Pe),
          Gy: this.createLoopMode(null !== Ne && void 0 !== Ne && Ne),
          By: this.createNodeSkeletonAnimationScript(null !== Me && void 0 !== Me ? Me : null)
        }
      }
      createLoopMode(ee) {
        switch (ee) {
          case !1:
            return Me.k.NoLoop;
          case !0:
            return Me.k.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Me.k.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ee}`)
      }
      createNodeSkeletonAnimationScript(ee) {
        if (null === ee) return null;
        const Pe = {};
        for (const Ne in ee) {
          const Me = ee[Ne];
          Pe[Ne] = this.createNodeAnimationScript(Me)
        }
        return Pe
      }
      createNodeAnimationScript(ee) {
        const {
          timeline: Pe
        } = ee, Ne = Pe.filter((ee => Number.isFinite(ee.timeFraction)));
        return Ne.sort(((ee, Pe) => ee.timeFraction - Pe.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Ne, "rotation", Le),
          position: this.createTimelineFromKeyframes(Ne, "position", he),
          scale: this.createTimelineFromKeyframes(Ne, "scale", he, He)
        }
      }
      createTimelineFromKeyframes(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee;
        const qe = [];
        for (const se of ee) {
          const ee = se[Pe];
          if (ee) {
            const Pe = this.createAnimationFrameWithoutPrecomputes(se.timeFraction, ee, Me);
            xe(Pe) && qe.push(Pe)
          }
        }
        const ye = [];
        for (let se = 0; se < qe.length; se++) {
          var Ye, te, le;
          const ee = qe[se],
            Pe = null !== (Ye = qe[se - 1]) && void 0 !== Ye ? Ye : ee,
            Me = null !== (te = qe[se + 1]) && void 0 !== te ? te : ee,
            Qe = null !== (le = qe[se + 2]) && void 0 !== le ? le : Me;
          ye.push({
            ...ee,
            ...Ne(Pe.post, Pe.timeFraction, ee.post, ee.timeFraction, Me.pre, Me.timeFraction, Qe.pre, Qe.timeFraction)
          })
        }
        return ye
      }
      createAnimationFrameWithoutPrecomputes(ee, Pe, Ne) {
        let Me, qe, ye = null;
        var Ye;
        if ("object" === typeof Pe && "point" in Pe) ye = null !== (Ye = Pe.iy) && void 0 !== Ye ? Ye : null, Me = Pe.point, qe = Pe.point;
        else if ("object" === typeof Pe && "pre" in Pe) {
          var te;
          ye = null !== (te = Pe.iy) && void 0 !== te ? te : null, Me = Pe.pre, qe = Pe.post
        } else Me = Pe, qe = Pe;
        return {
          timeFraction: ee,
          iy: this.createLerpMode(ye),
          pre: Ne(Me),
          post: Ne(qe)
        }
      }
      createLerpMode(ee) {
        return null === ee ? Me.h.Linear : se.LERP_MODE_SCHEMA_MAPPING[ee]
      }
    }
    se.LERP_MODE_SCHEMA_MAPPING = {
      linear: Me.h.Linear,
      "catmull-rom-spline": Me.h.CatmullRomSpline
    };
    class Qe {
      constructor(ee) {
        this.animationSchema = ee
      }
      createAnimationScript() {
        const {
          animation_length: ee,
          loop: Pe,
          bones: Ne
        } = this.animationSchema;
        return {
          gy: Math.round(1e3 * ee),
          Gy: this.createLoopMode(null !== Pe && void 0 !== Pe && Pe),
          By: this.createNodeSkeletonAnimationScript(null !== Ne && void 0 !== Ne ? Ne : null)
        }
      }
      createLoopMode(ee) {
        switch (ee) {
          case !1:
            return Me.k.NoLoop;
          case !0:
            return Me.k.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Me.k.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ee}`)
      }
      createNodeSkeletonAnimationScript(ee) {
        if (null === ee) return null;
        const Pe = {};
        for (const Ne in ee) {
          const Me = ee[Ne];
          Pe[Ne] = this.createNodeAnimationScript(Me)
        }
        return Pe
      }
      createNodeAnimationScript(ee) {
        const {
          rotation: Pe,
          position: Ne,
          scale: Me
        } = ee;
        return {
          rotation: this.createAnimationTimeline(null !== Pe && void 0 !== Pe ? Pe : null, de, Le, !0),
          position: this.createAnimationTimeline(null !== Ne && void 0 !== Ne ? Ne : null, Fe, he, !1),
          scale: this.createAnimationTimeline(null !== Me && void 0 !== Me ? Me : null, ue, he, !1)
        }
      }
      createAnimationTimeline(ee, Pe, Ne, Me) {
        if (null === ee) return [];
        (Array.isArray(ee) || "number" === typeof ee) && (ee = {
          "0.0": ee
        });
        const qe = Object.entries(ee).map((ee => {
          let [Ne, Me] = ee;
          const qe = Number(Ne) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(qe, Me, Pe)
        })).filter(xe);
        qe.sort(((ee, Pe) => ee.timeFraction - Pe.timeFraction)), Me && function(ee) {
          for (let Pe = 1; Pe < ee.length; Pe++) {
            const Ne = ee[Pe - 1].post,
              Me = ee[Pe],
              qe = Se(Me.pre),
              ye = Se(Me.post),
              Ye = je(Ne, Me.pre);
            je(Ne, qe) < Ye && (ee[Pe] = {
              ...Me,
              pre: qe,
              post: ye
            })
          }
        }(qe);
        const ye = [];
        for (let se = 0; se < qe.length; se++) {
          var Ye, te, le;
          const ee = qe[se],
            Pe = null !== (Ye = qe[se - 1]) && void 0 !== Ye ? Ye : ee,
            Me = null !== (te = qe[se + 1]) && void 0 !== te ? te : ee,
            Qe = null !== (le = qe[se + 2]) && void 0 !== le ? le : Me;
          ye.push({
            ...ee,
            ...Ne(Pe.post, Pe.timeFraction, ee.post, ee.timeFraction, Me.pre, Me.timeFraction, Qe.pre, Qe.timeFraction)
          })
        }
        return ye
      }
      createAnimationFrameWithoutPrecomputes(ee, Pe, Ne) {
        let Me, qe, ye = null;
        if ("object" === typeof Pe && "post" in Pe) {
          var Ye;
          ye = null !== (Ye = Pe.lerp_mode) && void 0 !== Ye ? Ye : null, qe = Ne(Pe.post), Me = void 0 !== Pe.pre ? Ne(Pe.pre) : qe
        } else {
          const ee = Ne(Pe);
          qe = ee, Me = ee
        }
        return {
          timeFraction: ee,
          iy: this.createLerpMode(ye),
          pre: Me,
          post: qe
        }
      }
      createLerpMode(ee) {
        return null === ee ? Me.h.Linear : Qe.LERP_MODE_SCHEMA_MAPPING[ee]
      }
    }

    function xe(ee) {
      return Number.isFinite(ee.timeFraction) && Re(ee.pre) && Re(ee.post)
    }

    function Re(ee) {
      return Number.isFinite(ee[0]) && Number.isFinite(ee[1]) && Number.isFinite(ee[2])
    }

    function Le(ee, Pe, Ne, Me, qe, ye, Ye, te) {
      const le = ye - Pe,
        se = ye - Me,
        Qe = te - Me,
        xe = [null, null, null];
      for (let Re = 0; Re < xe.length; Re++) xe[Re] = me(ee[Re], Ne[Re], qe[Re], Ye[Re], le, Qe);
      return {
        Oy: se,
        eY: xe
      }
    }

    function me(ee, Pe, Ne, Me, ye, Ye) {
      return {
        NY: qe.c.computeShortestRotation(ee, Ne) / ye,
        MY: qe.c.computeShortestRotation(Pe, Me) / Ye,
        delta: qe.c.computeShortestRotation(Pe, Ne)
      }
    }

    function he(ee, Pe, Ne, Me, qe, ye, Ye, te) {
      const le = ye - Pe,
        se = ye - Me,
        Qe = te - Me,
        xe = [null, null, null];
      for (let Re = 0; Re < xe.length; Re++) xe[Re] = {
        NY: (qe[Re] - ee[Re]) / le,
        MY: (Ye[Re] - Ne[Re]) / Qe,
        delta: qe[Re] - Ne[Re]
      };
      return {
        Oy: se,
        eY: xe
      }
    }

    function ue(ee) {
      return He("number" === typeof ee ? [ee, ee, ee] : ee)
    }

    function He(ee) {
      return [Xe(ee[0]), Xe(ee[1]), Xe(ee[2])]
    }

    function Xe(ee) {
      return Number.isFinite(ee) ? Math.min(Ye.i, Math.max(-Ye.i, ee)) : ee
    }

    function de(ee) {
      const [Pe, Ne, Me] = ee, Ye = -(0, ye.m)(Pe), te = -(0, ye.m)(Ne), le = (0, ye.m)(Me), se = qe.c.quaternionFromEulerZYX(Ye, te, le);
      return qe.c.eulerYXZFromQuaternion(se)
    }
    Qe.LERP_MODE_SCHEMA_MAPPING = {
      linear: Me.h.Linear,
      catmullrom: Me.h.CatmullRomSpline
    };
    const Ve = 1 / 16;

    function Fe(ee) {
      return [-ee[0] * Ve, ee[1] * Ve, ee[2] * Ve]
    }

    function Se(ee) {
      const [Pe, Ne, Me] = ee;
      return [Pe >= 0 ? Math.PI - Pe : -Math.PI - Pe, Ze(Ne + Math.PI), Ze(Me + Math.PI)]
    }

    function Ze(ee) {
      return qe.c.mod(ee + Math.PI, 2 * Math.PI) - Math.PI
    }

    function je(ee, Pe) {
      return Math.abs(qe.c.computeShortestRotation(ee[0], Pe[0])) + Math.abs(qe.c.computeShortestRotation(ee[1], Pe[1])) + Math.abs(qe.c.computeShortestRotation(ee[2], Pe[2]))
    }
    const Ke = new se
  },
  41730: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      e: () => ye,
      h: () => Me,
      k: () => qe
    });
    let Me = function(ee) {
        return ee[ee.Linear = 0] = "Linear", ee[ee.CatmullRomSpline = 1] = "CatmullRomSpline", ee
      }({}),
      qe = function(ee) {
        return ee[ee.NoLoop = 0] = "NoLoop", ee[ee.LoopOnLastFrame = 1] = "LoopOnLastFrame", ee[ee.HoldOnLastFrame = 2] = "HoldOnLastFrame", ee
      }({}),
      ye = function(ee) {
        return ee[ee.Movement = 0] = "Movement", ee[ee.Action = 1] = "Action", ee[ee.Emote = 2] = "Emote", ee[ee.Custom = 3] = "Custom", ee
      }({}),
      Ye = function(ee) {
        return ee[ee.Start = 0] = "Start", ee[ee.Stop = 1] = "Stop", ee
      }({})
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);