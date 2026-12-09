export const id = 301;
export const ids = [301];
export const modules = {
  40985: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => Re,
      g: () => Me
    });
    const le = 1024,
      Me = 16,
      ae = 36e4;
    class Re {
      constructor(ee) {
        this.boneCount = ee, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scale = new Float64Array(3 * ee).fill(1), this.touched = new Uint8Array(ee)
      }
      clampToLimits() {
        for (let ee = 0; ee < this.boneCount; ee++)
          if (0 !== this.touched[ee])
            for (let Qe = 3 * ee; Qe < 3 * ee + 3; Qe++) {
              const ee = this.rotation[Qe],
                je = this.position[Qe],
                Re = this.scale[Qe];
              ee >= -36e4 && ee <= ae || (this.rotation[Qe] = Ye(ee, ae)), je >= -1024 && je <= le || (this.position[Qe] = Ye(je, le)), Re >= -Me && Re <= Me || (this.scale[Qe] = Ye(Re, Me, 1))
            }
      }
      reset() {
        for (let ee = 0; ee < this.boneCount; ee++)
          if (0 !== this.touched[ee]) {
            this.touched[ee] = 0;
            for (let Qe = 3 * ee; Qe < 3 * ee + 3; Qe++) this.rotation[Qe] = 0, this.position[Qe] = 0, this.scale[Qe] = 1
          }
      }
    }
    class ne {
      constructor(ee) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * ee), this.position = new Float64Array(3 * ee), this.scaleDelta = new Float64Array(3 * ee), this.boneWeight = new Float64Array(ee), this.touched = new Uint8Array(ee), this.overrides = new Uint8Array(ee), this.touchedBones = new Int32Array(ee)
      }
      touch(ee, Qe, je) {
        0 === this.touched[ee] && (this.touched[ee] = 1, this.touchedBones[this.touchedCount++] = ee), this.boneWeight[ee] += Qe, je && (this.overrides[ee] = 1)
      }
      applyTo(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let Me = 0; Me < this.touchedCount; Me++) {
          const ae = this.touchedBones[Me],
            Re = this.boneWeight[ae];
          if (je || 1 === this.overrides[ae]) {
            const je = Qe * Math.min(1, Re);
            for (let Qe = 3 * ae; Qe < 3 * ae + 3; Qe++) ee.rotation[Qe] += (this.rotation[Qe] / Re - ee.rotation[Qe]) * je, ee.position[Qe] += (this.position[Qe] / Re - ee.position[Qe]) * je, ee.scale[Qe] += (1 + this.scaleDelta[Qe] / Re - ee.scale[Qe]) * je
          } else {
            const je = le && Re > 1 ? Qe / Re : Qe;
            for (let Qe = 3 * ae; Qe < 3 * ae + 3; Qe++) ee.rotation[Qe] += this.rotation[Qe] * je, ee.position[Qe] += this.position[Qe] * je, ee.scale[Qe] *= 1 + this.scaleDelta[Qe] * je
          }
          ee.touched[ae] = 1
        }
      }
      clear() {
        for (let ee = 0; ee < this.touchedCount; ee++) {
          const Qe = this.touchedBones[ee];
          this.touched[Qe] = 0, this.overrides[Qe] = 0, this.boneWeight[Qe] = 0;
          for (let ee = 3 * Qe; ee < 3 * Qe + 3; ee++) this.rotation[ee] = 0, this.position[ee] = 0, this.scaleDelta[ee] = 0
        }
        this.touchedCount = 0
      }
    }

    function Ye(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(ee) ? je : Math.min(Qe, Math.max(-Qe, ee))
    }
  },
  40982: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      d: () => ne
    });
    var le = je(40971),
      Me = je(450),
      ae = je(2311),
      Re = je(40985);

    function ne(ee) {
      if ("Fe" in ee) return Fe.createAnimationScript(ee);
      return new oe(ee).createAnimationScript()
    }

    function Ye(ee, Qe, je, Me) {
      const ae = ee.Fe <= 0 ? 1 : Qe + je * Math.max(0, Me) / ee.Fe;
      return ee.ge === le.j.LoopOnLastFrame ? ae % 1 : ee.ge === le.j.NoLoop && ae >= 1 ? null : Math.min(1, ae)
    }
    class re {
      createAnimationScript(ee) {
        const {
          Fe: Qe,
          loop: je,
          te: le
        } = ee;
        return {
          Fe: Math.round(Qe),
          ge: this.createLoopMode(null !== je && void 0 !== je && je),
          te: this.createNodeSkeletonAnimationScript(null !== le && void 0 !== le ? le : null)
        }
      }
      createLoopMode(ee) {
        switch (ee) {
          case !1:
            return le.j.NoLoop;
          case !0:
            return le.j.LoopOnLastFrame;
          case "hold-on-last-frame":
            return le.j.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${ee}`)
      }
      createNodeSkeletonAnimationScript(ee) {
        if (null === ee) return null;
        const Qe = {};
        for (const je in ee) {
          const le = ee[je];
          Qe[je] = this.createNodeAnimationScript(le)
        }
        return Qe
      }
      createNodeAnimationScript(ee) {
        const {
          timeline: Qe
        } = ee, je = Qe.filter((ee => Number.isFinite(ee.timeFraction)));
        return je.sort(((ee, Qe) => ee.timeFraction - Qe.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(je, "rotation", Ae),
          position: this.createTimelineFromKeyframes(je, "position", fe),
          scale: this.createTimelineFromKeyframes(je, "scale", fe, Pe)
        }
      }
      createTimelineFromKeyframes(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee => ee;
        const Me = [];
        for (const re of ee) {
          const ee = re[Qe];
          if (ee) {
            const Qe = this.createAnimationFrameWithoutPrecomputes(re.timeFraction, ee, le);
            Ke(Qe) && Me.push(Qe)
          }
        }
        const ae = [];
        for (let re = 0; re < Me.length; re++) {
          var Re, ne, Ye;
          const ee = Me[re],
            Qe = null !== (Re = Me[re - 1]) && void 0 !== Re ? Re : ee,
            le = null !== (ne = Me[re + 1]) && void 0 !== ne ? ne : ee,
            oe = null !== (Ye = Me[re + 2]) && void 0 !== Ye ? Ye : le;
          ae.push({
            ...ee,
            ...je(Qe.post, Qe.timeFraction, ee.post, ee.timeFraction, le.pre, le.timeFraction, oe.pre, oe.timeFraction)
          })
        }
        return ae
      }
      createAnimationFrameWithoutPrecomputes(ee, Qe, je) {
        let le, Me, ae = null;
        var Re;
        if ("object" === typeof Qe && "point" in Qe) ae = null !== (Re = Qe.Le) && void 0 !== Re ? Re : null, le = Qe.point, Me = Qe.point;
        else if ("object" === typeof Qe && "pre" in Qe) {
          var ne;
          ae = null !== (ne = Qe.Le) && void 0 !== ne ? ne : null, le = Qe.pre, Me = Qe.post
        } else le = Qe, Me = Qe;
        return {
          timeFraction: ee,
          Le: this.createLerpMode(ae),
          pre: je(le),
          post: je(Me)
        }
      }
      createLerpMode(ee) {
        return null === ee ? le.h.Linear : re.LERP_MODE_SCHEMA_MAPPING[ee]
      }
    }
    re.LERP_MODE_SCHEMA_MAPPING = {
      linear: le.h.Linear,
      "catmull-rom-spline": le.h.CatmullRomSpline
    };
    class oe {
      constructor(ee) {
        this.animationSchema = ee
      }
      createAnimationScript() {
        const {
          animation_length: ee,
          loop: Qe,
          bones: je
        } = this.animationSchema;
        return {
          Fe: Math.round(1e3 * ee),
          ge: this.createLoopMode(null !== Qe && void 0 !== Qe && Qe),
          te: this.createNodeSkeletonAnimationScript(null !== je && void 0 !== je ? je : null)
        }
      }
      createLoopMode(ee) {
        switch (ee) {
          case !1:
            return le.j.NoLoop;
          case !0:
            return le.j.LoopOnLastFrame;
          case "hold_on_last_frame":
            return le.j.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${ee}`)
      }
      createNodeSkeletonAnimationScript(ee) {
        if (null === ee) return null;
        const Qe = {};
        for (const je in ee) {
          const le = ee[je];
          Qe[je] = this.createNodeAnimationScript(le)
        }
        return Qe
      }
      createNodeAnimationScript(ee) {
        const {
          rotation: Qe,
          position: je,
          scale: le
        } = ee;
        return {
          rotation: this.createAnimationTimeline(null !== Qe && void 0 !== Qe ? Qe : null, pe, Ae, !0),
          position: this.createAnimationTimeline(null !== je && void 0 !== je ? je : null, ve, fe, !1),
          scale: this.createAnimationTimeline(null !== le && void 0 !== le ? le : null, Ne, fe, !1)
        }
      }
      createAnimationTimeline(ee, Qe, je, le) {
        if (null === ee) return [];
        (Array.isArray(ee) || "number" === typeof ee) && (ee = {
          "0.0": ee
        });
        const Me = Object.entries(ee).map((ee => {
          let [je, le] = ee;
          const Me = Number(je) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(Me, le, Qe)
        })).filter(Ke);
        Me.sort(((ee, Qe) => ee.timeFraction - Qe.timeFraction)), le && function(ee) {
          for (let Qe = 1; Qe < ee.length; Qe++) {
            const je = ee[Qe - 1].post,
              le = ee[Qe],
              Me = Se(le.pre),
              ae = Se(le.post),
              Re = Ge(je, le.pre);
            Ge(je, Me) < Re && (ee[Qe] = {
              ...le,
              pre: Me,
              post: ae
            })
          }
        }(Me);
        const ae = [];
        for (let re = 0; re < Me.length; re++) {
          var Re, ne, Ye;
          const ee = Me[re],
            Qe = null !== (Re = Me[re - 1]) && void 0 !== Re ? Re : ee,
            le = null !== (ne = Me[re + 1]) && void 0 !== ne ? ne : ee,
            oe = null !== (Ye = Me[re + 2]) && void 0 !== Ye ? Ye : le;
          ae.push({
            ...ee,
            ...je(Qe.post, Qe.timeFraction, ee.post, ee.timeFraction, le.pre, le.timeFraction, oe.pre, oe.timeFraction)
          })
        }
        return ae
      }
      createAnimationFrameWithoutPrecomputes(ee, Qe, je) {
        let le, Me, ae = null;
        if ("object" === typeof Qe && "post" in Qe) {
          var Re;
          ae = null !== (Re = Qe.lerp_mode) && void 0 !== Re ? Re : null, Me = je(Qe.post), le = void 0 !== Qe.pre ? je(Qe.pre) : Me
        } else {
          const ee = je(Qe);
          Me = ee, le = ee
        }
        return {
          timeFraction: ee,
          Le: this.createLerpMode(ae),
          pre: le,
          post: Me
        }
      }
      createLerpMode(ee) {
        return null === ee ? le.h.Linear : oe.LERP_MODE_SCHEMA_MAPPING[ee]
      }
    }

    function Ke(ee) {
      return Number.isFinite(ee.timeFraction) && ie(ee.pre) && ie(ee.post)
    }

    function ie(ee) {
      return Number.isFinite(ee[0]) && Number.isFinite(ee[1]) && Number.isFinite(ee[2])
    }

    function Ae(ee, Qe, je, le, Me, ae, Re, ne) {
      const Ye = ae - Qe,
        re = ae - le,
        oe = ne - le,
        Ke = [null, null, null];
      for (let ie = 0; ie < Ke.length; ie++) Ke[ie] = we(ee[ie], je[ie], Me[ie], Re[ie], Ye, oe);
      return {
        Te: re,
        Ue: Ke
      }
    }

    function we(ee, Qe, je, le, ae, Re) {
      return {
        Je: Me.c.computeShortestRotation(ee, je) / ae,
        Ce: Me.c.computeShortestRotation(Qe, le) / Re,
        delta: Me.c.computeShortestRotation(Qe, je)
      }
    }

    function fe(ee, Qe, je, le, Me, ae, Re, ne) {
      const Ye = ae - Qe,
        re = ae - le,
        oe = ne - le,
        Ke = [null, null, null];
      for (let ie = 0; ie < Ke.length; ie++) Ke[ie] = {
        Je: (Me[ie] - ee[ie]) / Ye,
        Ce: (Re[ie] - je[ie]) / oe,
        delta: Me[ie] - je[ie]
      };
      return {
        Te: re,
        Ue: Ke
      }
    }

    function Ne(ee) {
      return Pe("number" === typeof ee ? [ee, ee, ee] : ee)
    }

    function Pe(ee) {
      return [me(ee[0]), me(ee[1]), me(ee[2])]
    }

    function me(ee) {
      return Number.isFinite(ee) ? Math.min(Re.g, Math.max(-Re.g, ee)) : ee
    }

    function pe(ee) {
      const [Qe, je, le] = ee, Re = -(0, ae.l)(Qe), ne = -(0, ae.l)(je), Ye = (0, ae.l)(le), re = Me.c.quaternionFromEulerZYX(Re, ne, Ye);
      return Me.c.eulerYXZFromQuaternion(re)
    }
    oe.LERP_MODE_SCHEMA_MAPPING = {
      linear: le.h.Linear,
      catmullrom: le.h.CatmullRomSpline
    };
    const ce = 1 / 16;

    function ve(ee) {
      return [-ee[0] * ce, ee[1] * ce, ee[2] * ce]
    }

    function Se(ee) {
      const [Qe, je, le] = ee;
      return [Qe >= 0 ? Math.PI - Qe : -Math.PI - Qe, he(je + Math.PI), he(le + Math.PI)]
    }

    function he(ee) {
      return Me.c.mod(ee + Math.PI, 2 * Math.PI) - Math.PI
    }

    function Ge(ee, Qe) {
      return Math.abs(Me.c.computeShortestRotation(ee[0], Qe[0])) + Math.abs(Me.c.computeShortestRotation(ee[1], Qe[1])) + Math.abs(Me.c.computeShortestRotation(ee[2], Qe[2]))
    }
    const Fe = new re
  },
  40971: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => ae,
      h: () => le,
      j: () => Me
    });
    let le = function(ee) {
        return ee[ee.Linear = 0] = "Linear", ee[ee.CatmullRomSpline = 1] = "CatmullRomSpline", ee
      }({}),
      Me = function(ee) {
        return ee[ee.NoLoop = 0] = "NoLoop", ee[ee.LoopOnLastFrame = 1] = "LoopOnLastFrame", ee[ee.HoldOnLastFrame = 2] = "HoldOnLastFrame", ee
      }({}),
      ae = function(ee) {
        return ee[ee.Movement = 0] = "Movement", ee[ee.Action = 1] = "Action", ee[ee.Emote = 2] = "Emote", ee[ee.Custom = 3] = "Custom", ee
      }({}),
      Re = function(ee) {
        return ee[ee.Start = 0] = "Start", ee[ee.Stop = 1] = "Stop", ee
      }({})
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);