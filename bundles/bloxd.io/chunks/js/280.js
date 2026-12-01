export const id = 280;
export const ids = [280];
export const modules = {
  39623: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      f: () => Ne,
      g: () => fe
    });
    const Be = 1024,
      fe = 16,
      Ee = 36e4;
    class Ne {
      constructor(ee) {
        this.boneCount = ee, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scale = new Float64Array(3 * ee).fill(1), this.touched = new Uint8Array(ee)
      }
      clampToLimits() {
        for (let ee = 0; ee < this.boneCount; ee++)
          if (0 !== this.touched[ee])
            for (let Me = 3 * ee; Me < 3 * ee + 3; Me++) {
              const ee = this.rotation[Me],
                Pe = this.position[Me],
                Ne = this.scale[Me];
              ee >= -36e4 && ee <= Ee || (this.rotation[Me] = Fe(ee, Ee)), Pe >= -1024 && Pe <= Be || (this.position[Me] = Fe(Pe, Be)), Ne >= -fe && Ne <= fe || (this.scale[Me] = Fe(Ne, fe, 1))
            }
      }
      reset() {
        for (let ee = 0; ee < this.boneCount; ee++)
          if (0 !== this.touched[ee]) {
            this.touched[ee] = 0;
            for (let Me = 3 * ee; Me < 3 * ee + 3; Me++) this.rotation[Me] = 0, this.position[Me] = 0, this.scale[Me] = 1
          }
      }
    }
    class Qe {
      constructor(ee) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scaleDelta = new Float64Array(3 * ee), this.boneWeight = new Float64Array(ee), this.touched = new Uint8Array(ee), this.overrides = new Uint8Array(ee), this.touchedBones = new Int32Array(ee)
      }
      touch(ee, Me, Pe) {
        0 === this.touched[ee] && (this.touched[ee] = 1, this.touchedBones[this.touchedCount++] = ee), this.boneWeight[ee] += Me, Pe && (this.overrides[ee] = 1)
      }
      applyTo(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let fe = 0; fe < this.touchedCount; fe++) {
          const Ee = this.touchedBones[fe],
            Ne = this.boneWeight[Ee];
          if (Pe || 1 === this.overrides[Ee]) {
            const Pe = Me * Math.min(1, Ne);
            for (let Me = 3 * Ee; Me < 3 * Ee + 3; Me++) ee.rotation[Me] += (this.rotation[Me] / Ne - ee.rotation[Me]) * Pe, ee.position[Me] += (this.position[Me] / Ne - ee.position[Me]) * Pe, ee.scale[Me] += (1 + this.scaleDelta[Me] / Ne - ee.scale[Me]) * Pe
          } else {
            const Pe = Be && Ne > 1 ? Me / Ne : Me;
            for (let Me = 3 * Ee; Me < 3 * Ee + 3; Me++) ee.rotation[Me] += this.rotation[Me] * Pe, ee.position[Me] += this.position[Me] * Pe, ee.scale[Me] *= 1 + this.scaleDelta[Me] * Pe
          }
          ee.touched[Ee] = 1
        }
      }
      clear() {
        for (let ee = 0; ee < this.touchedCount; ee++) {
          const Me = this.touchedBones[ee];
          this.touched[Me] = 0, this.overrides[Me] = 0, this.boneWeight[Me] = 0;
          for (let ee = 3 * Me; ee < 3 * Me + 3; ee++) this.rotation[ee] = 0, this.position[ee] = 0, this.scaleDelta[ee] = 0
        }
        this.touchedCount = 0
      }
    }

    function Fe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ee) ? Pe : Math.min(Me, Math.max(-Me, ee))
    }
  },
  39621: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe,
      h: () => Qe
    });
    var Be = Pe(39608),
      fe = Pe(349),
      Ee = Pe(2239),
      Ne = Pe(39623);

    function Qe(ee) {
      if ("cE" in ee) return ve.createAnimationScript(ee);
      return new Ue(ee).createAnimationScript()
    }

    function Fe(ee, Me, Pe, fe) {
      const Ee = ee.cE <= 0 ? 1 : Me + Pe * Math.max(0, fe) / ee.cE;
      return ee.jE === Be.l.LoopOnLastFrame ? Ee % 1 : ee.jE === Be.l.NoLoop && Ee >= 1 ? null : Math.min(1, Ee)
    }
    class ge {
      createAnimationScript(ee) {
        const {
          cE: Me,
          loop: Pe,
          sE: Be
        } = ee;
        return {
          cE: Math.round(Me),
          jE: this.createLoopMode(null !== Pe && void 0 !== Pe && Pe),
          sE: this.createNodeSkeletonAnimationScript(null !== Be && void 0 !== Be ? Be : null)
        }
      }
      createLoopMode(ee) {
        switch (ee) {
          case !1:
            return Be.l.NoLoop;
          case !0:
            return Be.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return Be.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ee}`)
      }
      createNodeSkeletonAnimationScript(ee) {
        if (null === ee) return null;
        const Me = {};
        for (const Pe in ee) {
          const Be = ee[Pe];
          Me[Pe] = this.createNodeAnimationScript(Be)
        }
        return Me
      }
      createNodeAnimationScript(ee) {
        const {
          timeline: Me
        } = ee, Pe = Me.filter((ee => Number.isFinite(ee.timeFraction)));
        return Pe.sort(((ee, Me) => ee.timeFraction - Me.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(Pe, "rotation", ie),
          position: this.createTimelineFromKeyframes(Pe, "position", me),
          scale: this.createTimelineFromKeyframes(Pe, "scale", me, Re)
        }
      }
      createTimelineFromKeyframes(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee;
        const fe = [];
        for (const ge of ee) {
          const ee = ge[Me];
          if (ee) {
            const Me = this.createAnimationFrameWithoutPrecomputes(ge.timeFraction, ee, Be);
            Ke(Me) && fe.push(Me)
          }
        }
        const Ee = [];
        for (let ge = 0; ge < fe.length; ge++) {
          var Ne, Qe, Fe;
          const ee = fe[ge],
            Me = null !== (Ne = fe[ge - 1]) && void 0 !== Ne ? Ne : ee,
            Be = null !== (Qe = fe[ge + 1]) && void 0 !== Qe ? Qe : ee,
            Ue = null !== (Fe = fe[ge + 2]) && void 0 !== Fe ? Fe : Be;
          Ee.push({
            ...ee,
            ...Pe(Me.post, Me.timeFraction, ee.post, ee.timeFraction, Be.pre, Be.timeFraction, Ue.pre, Ue.timeFraction)
          })
        }
        return Ee
      }
      createAnimationFrameWithoutPrecomputes(ee, Me, Pe) {
        let Be, fe, Ee = null;
        var Ne;
        if ("object" === typeof Me && "point" in Me) Ee = null !== (Ne = Me.eN) && void 0 !== Ne ? Ne : null, Be = Me.point, fe = Me.point;
        else if ("object" === typeof Me && "pre" in Me) {
          var Qe;
          Ee = null !== (Qe = Me.eN) && void 0 !== Qe ? Qe : null, Be = Me.pre, fe = Me.post
        } else Be = Me, fe = Me;
        return {
          timeFraction: ee,
          eN: this.createLerpMode(Ee),
          pre: Pe(Be),
          post: Pe(fe)
        }
      }
      createLerpMode(ee) {
        return null === ee ? Be.j.Linear : ge.LERP_MODE_SCHEMA_MAPPING[ee]
      }
    }
    ge.LERP_MODE_SCHEMA_MAPPING = {
      linear: Be.j.Linear,
      "catmull-rom-spline": Be.j.CatmullRomSpline
    };
    class Ue {
      constructor(ee) {
        this.animationSchema = ee
      }
      createAnimationScript() {
        const {
          animation_length: ee,
          loop: Me,
          bones: Pe
        } = this.animationSchema;
        return {
          cE: Math.round(1e3 * ee),
          jE: this.createLoopMode(null !== Me && void 0 !== Me && Me),
          sE: this.createNodeSkeletonAnimationScript(null !== Pe && void 0 !== Pe ? Pe : null)
        }
      }
      createLoopMode(ee) {
        switch (ee) {
          case !1:
            return Be.l.NoLoop;
          case !0:
            return Be.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return Be.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ee}`)
      }
      createNodeSkeletonAnimationScript(ee) {
        if (null === ee) return null;
        const Me = {};
        for (const Pe in ee) {
          const Be = ee[Pe];
          Me[Pe] = this.createNodeAnimationScript(Be)
        }
        return Me
      }
      createNodeAnimationScript(ee) {
        const {
          rotation: Me,
          position: Pe,
          scale: Be
        } = ee;
        return {
          rotation: this.createAnimationTimeline(null !== Me && void 0 !== Me ? Me : null, Ze, ie, !0),
          position: this.createAnimationTimeline(null !== Pe && void 0 !== Pe ? Pe : null, re, me, !1),
          scale: this.createAnimationTimeline(null !== Be && void 0 !== Be ? Be : null, Oe, me, !1)
        }
      }
      createAnimationTimeline(ee, Me, Pe, Be) {
        if (null === ee) return [];
        (Array.isArray(ee) || "number" === typeof ee) && (ee = {
          "0.0": ee
        });
        const fe = Object.entries(ee).map((ee => {
          let [Pe, Be] = ee;
          const fe = Number(Pe) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(fe, Be, Me)
        })).filter(Ke);
        fe.sort(((ee, Me) => ee.timeFraction - Me.timeFraction)), Be && function(ee) {
          for (let Me = 1; Me < ee.length; Me++) {
            const Pe = ee[Me - 1].post,
              Be = ee[Me],
              fe = Ie(Be.pre),
              Ee = Ie(Be.post),
              Ne = be(Pe, Be.pre);
            be(Pe, fe) < Ne && (ee[Me] = {
              ...Be,
              pre: fe,
              post: Ee
            })
          }
        }(fe);
        const Ee = [];
        for (let ge = 0; ge < fe.length; ge++) {
          var Ne, Qe, Fe;
          const ee = fe[ge],
            Me = null !== (Ne = fe[ge - 1]) && void 0 !== Ne ? Ne : ee,
            Be = null !== (Qe = fe[ge + 1]) && void 0 !== Qe ? Qe : ee,
            Ue = null !== (Fe = fe[ge + 2]) && void 0 !== Fe ? Fe : Be;
          Ee.push({
            ...ee,
            ...Pe(Me.post, Me.timeFraction, ee.post, ee.timeFraction, Be.pre, Be.timeFraction, Ue.pre, Ue.timeFraction)
          })
        }
        return Ee
      }
      createAnimationFrameWithoutPrecomputes(ee, Me, Pe) {
        let Be, fe, Ee = null;
        if ("object" === typeof Me && "post" in Me) {
          var Ne;
          Ee = null !== (Ne = Me.lerp_mode) && void 0 !== Ne ? Ne : null, fe = Pe(Me.post), Be = void 0 !== Me.pre ? Pe(Me.pre) : fe
        } else {
          const ee = Pe(Me);
          fe = ee, Be = ee
        }
        return {
          timeFraction: ee,
          eN: this.createLerpMode(Ee),
          pre: Be,
          post: fe
        }
      }
      createLerpMode(ee) {
        return null === ee ? Be.j.Linear : Ue.LERP_MODE_SCHEMA_MAPPING[ee]
      }
    }

    function Ke(ee) {
      return Number.isFinite(ee.timeFraction) && ke(ee.pre) && ke(ee.post)
    }

    function ke(ee) {
      return Number.isFinite(ee[0]) && Number.isFinite(ee[1]) && Number.isFinite(ee[2])
    }

    function ie(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
      const Fe = Ee - Me,
        ge = Ee - Be,
        Ue = Qe - Be,
        Ke = [null, null, null];
      for (let ke = 0; ke < Ke.length; ke++) Ke[ke] = de(ee[ke], Pe[ke], fe[ke], Ne[ke], Fe, Ue);
      return {
        MN: ge,
        PN: Ke
      }
    }

    function de(ee, Me, Pe, Be, Ee, Ne) {
      return {
        fN: fe.b.computeShortestRotation(ee, Pe) / Ee,
        EN: fe.b.computeShortestRotation(Me, Be) / Ne,
        delta: fe.b.computeShortestRotation(Me, Pe)
      }
    }

    function me(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
      const Fe = Ee - Me,
        ge = Ee - Be,
        Ue = Qe - Be,
        Ke = [null, null, null];
      for (let ke = 0; ke < Ke.length; ke++) Ke[ke] = {
        fN: (fe[ke] - ee[ke]) / Fe,
        EN: (Ne[ke] - Pe[ke]) / Ue,
        delta: fe[ke] - Pe[ke]
      };
      return {
        MN: ge,
        PN: Ke
      }
    }

    function Oe(ee) {
      return Re("number" === typeof ee ? [ee, ee, ee] : ee)
    }

    function Re(ee) {
      return [ue(ee[0]), ue(ee[1]), ue(ee[2])]
    }

    function ue(ee) {
      return Number.isFinite(ee) ? Math.min(Ne.g, Math.max(-Ne.g, ee)) : ee
    }

    function Ze(ee) {
      const [Me, Pe, Be] = ee, Ne = -(0, Ee.l)(Me), Qe = -(0, Ee.l)(Pe), Fe = (0, Ee.l)(Be), ge = fe.b.quaternionFromEulerZYX(Ne, Qe, Fe);
      return fe.b.eulerYXZFromQuaternion(ge)
    }
    Ue.LERP_MODE_SCHEMA_MAPPING = {
      linear: Be.j.Linear,
      catmullrom: Be.j.CatmullRomSpline
    };
    const Se = 1 / 16;

    function re(ee) {
      return [-ee[0] * Se, ee[1] * Se, ee[2] * Se]
    }

    function Ie(ee) {
      const [Me, Pe, Be] = ee;
      return [Me >= 0 ? Math.PI - Me : -Math.PI - Me, De(Pe + Math.PI), De(Be + Math.PI)]
    }

    function De(ee) {
      return fe.b.mod(ee + Math.PI, 2 * Math.PI) - Math.PI
    }

    function be(ee, Me) {
      return Math.abs(fe.b.computeShortestRotation(ee[0], Me[0])) + Math.abs(fe.b.computeShortestRotation(ee[1], Me[1])) + Math.abs(fe.b.computeShortestRotation(ee[2], Me[2]))
    }
    const ve = new ge
  },
  39608: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Ee,
      j: () => Be,
      l: () => fe
    });
    let Be = function(ee) {
        return ee[ee.Linear = 0] = "Linear", ee[ee.CatmullRomSpline = 1] = "CatmullRomSpline", ee
      }({}),
      fe = function(ee) {
        return ee[ee.NoLoop = 0] = "NoLoop", ee[ee.LoopOnLastFrame = 1] = "LoopOnLastFrame", ee[ee.HoldOnLastFrame = 2] = "HoldOnLastFrame", ee
      }({}),
      Ee = function(ee) {
        return ee[ee.Movement = 0] = "Movement", ee[ee.Action = 1] = "Action", ee[ee.Emote = 2] = "Emote", ee[ee.Custom = 3] = "Custom", ee
      }({}),
      Ne = function(ee) {
        return ee[ee.Start = 0] = "Start", ee[ee.Stop = 1] = "Stop", ee
      }({})
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);