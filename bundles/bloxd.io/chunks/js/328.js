export const id = 328;
export const ids = [328];
export const modules = {
  41761: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      e: () => IO,
      h: () => SO
    });
    const TO = 1024,
      SO = 16,
      HO = 36e4;
    class IO {
      constructor(OO) {
        this.boneCount = OO, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * OO), this.position = new Float64Array(3 * OO), this.scale = new Float64Array(3 * OO).fill(1), this.touched = new Uint8Array(OO)
      }
      clampToLimits() {
        for (let OO = 0; OO < this.boneCount; OO++)
          if (0 !== this.touched[OO])
            for (let DO = 3 * OO; DO < 3 * OO + 3; DO++) {
              const OO = this.rotation[DO],
                MO = this.position[DO],
                IO = this.scale[DO];
              OO >= -36e4 && OO <= HO || (this.rotation[DO] = kO(OO, HO)), MO >= -1024 && MO <= TO || (this.position[DO] = kO(MO, TO)), IO >= -SO && IO <= SO || (this.scale[DO] = kO(IO, SO, 1))
            }
      }
      reset() {
        for (let OO = 0; OO < this.boneCount; OO++)
          if (0 !== this.touched[OO]) {
            this.touched[OO] = 0;
            for (let DO = 3 * OO; DO < 3 * OO + 3; DO++) this.rotation[DO] = 0, this.position[DO] = 0, this.scale[DO] = 1
          }
      }
    }
    class uO {
      constructor(OO) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * OO), this.position = new Float64Array(3 * OO), this.scaleDelta = new Float64Array(3 * OO), this.boneWeight = new Float64Array(OO), this.touched = new Uint8Array(OO), this.overrides = new Uint8Array(OO), this.touchedBones = new Int32Array(OO)
      }
      touch(OO, DO, MO) {
        0 === this.touched[OO] && (this.touched[OO] = 1, this.touchedBones[this.touchedCount++] = OO), this.boneWeight[OO] += DO, MO && (this.overrides[OO] = 1)
      }
      applyTo(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let SO = 0; SO < this.touchedCount; SO++) {
          const HO = this.touchedBones[SO],
            IO = this.boneWeight[HO];
          if (MO || 1 === this.overrides[HO]) {
            const MO = DO * Math.min(1, IO);
            for (let DO = 3 * HO; DO < 3 * HO + 3; DO++) OO.rotation[DO] += (this.rotation[DO] / IO - OO.rotation[DO]) * MO, OO.position[DO] += (this.position[DO] / IO - OO.position[DO]) * MO, OO.scale[DO] += (1 + this.scaleDelta[DO] / IO - OO.scale[DO]) * MO
          } else {
            const MO = TO && IO > 1 ? DO / IO : DO;
            for (let DO = 3 * HO; DO < 3 * HO + 3; DO++) OO.rotation[DO] += this.rotation[DO] * MO, OO.position[DO] += this.position[DO] * MO, OO.scale[DO] *= 1 + this.scaleDelta[DO] * MO
          }
          OO.touched[HO] = 1
        }
      }
      clear() {
        for (let OO = 0; OO < this.touchedCount; OO++) {
          const DO = this.touchedBones[OO];
          this.touched[DO] = 0, this.overrides[DO] = 0, this.boneWeight[DO] = 0;
          for (let OO = 3 * DO; OO < 3 * DO + 3; OO++) this.rotation[OO] = 0, this.position[OO] = 0, this.scaleDelta[OO] = 0
        }
        this.touchedCount = 0
      }
    }

    function kO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(OO) ? MO : Math.min(DO, Math.max(-DO, OO))
    }
  },
  41754: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => kO,
      g: () => uO
    });
    var TO = MO(41766),
      SO = MO(390),
      HO = MO(2555),
      IO = MO(41761);

    function uO(OO) {
      if ("uT" in OO) return AO.createAnimationScript(OO);
      return new QO(OO).createAnimationScript()
    }

    function kO(OO, DO, MO, SO) {
      const HO = OO.uT <= 0 ? 1 : DO + MO * Math.max(0, SO) / OO.uT;
      return OO.kT === TO.g.LoopOnLastFrame ? HO % 1 : OO.kT === TO.g.NoLoop && HO >= 1 ? null : Math.min(1, HO)
    }
    class aO {
      createAnimationScript(OO) {
        const {
          uT: DO,
          loop: MO,
          aT: TO
        } = OO;
        return {
          uT: Math.round(DO),
          kT: this.createLoopMode(null !== MO && void 0 !== MO && MO),
          aT: this.createNodeSkeletonAnimationScript(null !== TO && void 0 !== TO ? TO : null)
        }
      }
      createLoopMode(OO) {
        switch (OO) {
          case !1:
            return TO.g.NoLoop;
          case !0:
            return TO.g.LoopOnLastFrame;
          case "hold-on-last-frame":
            return TO.g.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${OO}`)
      }
      createNodeSkeletonAnimationScript(OO) {
        if (null === OO) return null;
        const DO = {};
        for (const MO in OO) {
          const TO = OO[MO];
          DO[MO] = this.createNodeAnimationScript(TO)
        }
        return DO
      }
      createNodeAnimationScript(OO) {
        const {
          timeline: DO
        } = OO, MO = DO.filter((OO => Number.isFinite(OO.timeFraction)));
        return MO.sort(((OO, DO) => OO.timeFraction - DO.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(MO, "rotation", zO),
          position: this.createTimelineFromKeyframes(MO, "position", PO),
          scale: this.createTimelineFromKeyframes(MO, "scale", PO, XO)
        }
      }
      createTimelineFromKeyframes(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO => OO;
        const SO = [];
        for (const aO of OO) {
          const OO = aO[DO];
          if (OO) {
            const DO = this.createAnimationFrameWithoutPrecomputes(aO.timeFraction, OO, TO);
            LO(DO) && SO.push(DO)
          }
        }
        const HO = [];
        for (let aO = 0; aO < SO.length; aO++) {
          var IO, uO, kO;
          const OO = SO[aO],
            DO = null !== (IO = SO[aO - 1]) && void 0 !== IO ? IO : OO,
            TO = null !== (uO = SO[aO + 1]) && void 0 !== uO ? uO : OO,
            QO = null !== (kO = SO[aO + 2]) && void 0 !== kO ? kO : TO;
          HO.push({
            ...OO,
            ...MO(DO.post, DO.timeFraction, OO.post, OO.timeFraction, TO.pre, TO.timeFraction, QO.pre, QO.timeFraction)
          })
        }
        return HO
      }
      createAnimationFrameWithoutPrecomputes(OO, DO, MO) {
        let TO, SO, HO = null;
        var IO;
        if ("object" === typeof DO && "point" in DO) HO = null !== (IO = DO.zT) && void 0 !== IO ? IO : null, TO = DO.point, SO = DO.point;
        else if ("object" === typeof DO && "pre" in DO) {
          var uO;
          HO = null !== (uO = DO.zT) && void 0 !== uO ? uO : null, TO = DO.pre, SO = DO.post
        } else TO = DO, SO = DO;
        return {
          timeFraction: OO,
          zT: this.createLerpMode(HO),
          pre: MO(TO),
          post: MO(SO)
        }
      }
      createLerpMode(OO) {
        return null === OO ? TO.f.Linear : aO.LERP_MODE_SCHEMA_MAPPING[OO]
      }
    }
    aO.LERP_MODE_SCHEMA_MAPPING = {
      linear: TO.f.Linear,
      "catmull-rom-spline": TO.f.CatmullRomSpline
    };
    class QO {
      constructor(OO) {
        this.animationSchema = OO
      }
      createAnimationScript() {
        const {
          animation_length: OO,
          loop: DO,
          bones: MO
        } = this.animationSchema;
        return {
          uT: Math.round(1e3 * OO),
          kT: this.createLoopMode(null !== DO && void 0 !== DO && DO),
          aT: this.createNodeSkeletonAnimationScript(null !== MO && void 0 !== MO ? MO : null)
        }
      }
      createLoopMode(OO) {
        switch (OO) {
          case !1:
            return TO.g.NoLoop;
          case !0:
            return TO.g.LoopOnLastFrame;
          case "hold_on_last_frame":
            return TO.g.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${OO}`)
      }
      createNodeSkeletonAnimationScript(OO) {
        if (null === OO) return null;
        const DO = {};
        for (const MO in OO) {
          const TO = OO[MO];
          DO[MO] = this.createNodeAnimationScript(TO)
        }
        return DO
      }
      createNodeAnimationScript(OO) {
        const {
          rotation: DO,
          position: MO,
          scale: TO
        } = OO;
        return {
          rotation: this.createAnimationTimeline(null !== DO && void 0 !== DO ? DO : null, wO, zO, !0),
          position: this.createAnimationTimeline(null !== MO && void 0 !== MO ? MO : null, ZO, PO, !1),
          scale: this.createAnimationTimeline(null !== TO && void 0 !== TO ? TO : null, xO, PO, !1)
        }
      }
      createAnimationTimeline(OO, DO, MO, TO) {
        if (null === OO) return [];
        (Array.isArray(OO) || "number" === typeof OO) && (OO = {
          "0.0": OO
        });
        const SO = Object.entries(OO).map((OO => {
          let [MO, TO] = OO;
          const SO = Number(MO) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(SO, TO, DO)
        })).filter(LO);
        SO.sort(((OO, DO) => OO.timeFraction - DO.timeFraction)), TO && function(OO) {
          for (let DO = 1; DO < OO.length; DO++) {
            const MO = OO[DO - 1].post,
              TO = OO[DO],
              SO = KO(TO.pre),
              HO = KO(TO.post),
              IO = sO(MO, TO.pre);
            sO(MO, SO) < IO && (OO[DO] = {
              ...TO,
              pre: SO,
              post: HO
            })
          }
        }(SO);
        const HO = [];
        for (let aO = 0; aO < SO.length; aO++) {
          var IO, uO, kO;
          const OO = SO[aO],
            DO = null !== (IO = SO[aO - 1]) && void 0 !== IO ? IO : OO,
            TO = null !== (uO = SO[aO + 1]) && void 0 !== uO ? uO : OO,
            QO = null !== (kO = SO[aO + 2]) && void 0 !== kO ? kO : TO;
          HO.push({
            ...OO,
            ...MO(DO.post, DO.timeFraction, OO.post, OO.timeFraction, TO.pre, TO.timeFraction, QO.pre, QO.timeFraction)
          })
        }
        return HO
      }
      createAnimationFrameWithoutPrecomputes(OO, DO, MO) {
        let TO, SO, HO = null;
        if ("object" === typeof DO && "post" in DO) {
          var IO;
          HO = null !== (IO = DO.lerp_mode) && void 0 !== IO ? IO : null, SO = MO(DO.post), TO = void 0 !== DO.pre ? MO(DO.pre) : SO
        } else {
          const OO = MO(DO);
          SO = OO, TO = OO
        }
        return {
          timeFraction: OO,
          zT: this.createLerpMode(HO),
          pre: TO,
          post: SO
        }
      }
      createLerpMode(OO) {
        return null === OO ? TO.f.Linear : QO.LERP_MODE_SCHEMA_MAPPING[OO]
      }
    }

    function LO(OO) {
      return Number.isFinite(OO.timeFraction) && gO(OO.pre) && gO(OO.post)
    }

    function gO(OO) {
      return Number.isFinite(OO[0]) && Number.isFinite(OO[1]) && Number.isFinite(OO[2])
    }

    function zO(OO, DO, MO, TO, SO, HO, IO, uO) {
      const kO = HO - DO,
        aO = HO - TO,
        QO = uO - TO,
        LO = [null, null, null];
      for (let gO = 0; gO < LO.length; gO++) LO[gO] = EO(OO[gO], MO[gO], SO[gO], IO[gO], kO, QO);
      return {
        ET: aO,
        PT: LO
      }
    }

    function EO(OO, DO, MO, TO, HO, IO) {
      return {
        XT: SO.e.computeShortestRotation(OO, MO) / HO,
        pT: SO.e.computeShortestRotation(DO, TO) / IO,
        delta: SO.e.computeShortestRotation(DO, MO)
      }
    }

    function PO(OO, DO, MO, TO, SO, HO, IO, uO) {
      const kO = HO - DO,
        aO = HO - TO,
        QO = uO - TO,
        LO = [null, null, null];
      for (let gO = 0; gO < LO.length; gO++) LO[gO] = {
        XT: (SO[gO] - OO[gO]) / kO,
        pT: (IO[gO] - MO[gO]) / QO,
        delta: SO[gO] - MO[gO]
      };
      return {
        ET: aO,
        PT: LO
      }
    }

    function xO(OO) {
      return XO("number" === typeof OO ? [OO, OO, OO] : OO)
    }

    function XO(OO) {
      return [pO(OO[0]), pO(OO[1]), pO(OO[2])]
    }

    function pO(OO) {
      return Number.isFinite(OO) ? Math.min(IO.h, Math.max(-IO.h, OO)) : OO
    }

    function wO(OO) {
      const [DO, MO, TO] = OO, IO = -(0, HO.j)(DO), uO = -(0, HO.j)(MO), kO = (0, HO.j)(TO), aO = SO.e.quaternionFromEulerZYX(IO, uO, kO);
      return SO.e.eulerYXZFromQuaternion(aO)
    }
    QO.LERP_MODE_SCHEMA_MAPPING = {
      linear: TO.f.Linear,
      catmullrom: TO.f.CatmullRomSpline
    };
    const CO = 1 / 16;

    function ZO(OO) {
      return [-OO[0] * CO, OO[1] * CO, OO[2] * CO]
    }

    function KO(OO) {
      const [DO, MO, TO] = OO;
      return [DO >= 0 ? Math.PI - DO : -Math.PI - DO, UO(MO + Math.PI), UO(TO + Math.PI)]
    }

    function UO(OO) {
      return SO.e.mod(OO + Math.PI, 2 * Math.PI) - Math.PI
    }

    function sO(OO, DO) {
      return Math.abs(SO.e.computeShortestRotation(OO[0], DO[0])) + Math.abs(SO.e.computeShortestRotation(OO[1], DO[1])) + Math.abs(SO.e.computeShortestRotation(OO[2], DO[2]))
    }
    const AO = new aO
  },
  41766: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      d: () => HO,
      f: () => TO,
      g: () => SO
    });
    let TO = function(OO) {
        return OO[OO.Linear = 0] = "Linear", OO[OO.CatmullRomSpline = 1] = "CatmullRomSpline", OO
      }({}),
      SO = function(OO) {
        return OO[OO.NoLoop = 0] = "NoLoop", OO[OO.LoopOnLastFrame = 1] = "LoopOnLastFrame", OO[OO.HoldOnLastFrame = 2] = "HoldOnLastFrame", OO
      }({}),
      HO = function(OO) {
        return OO[OO.Movement = 0] = "Movement", OO[OO.Action = 1] = "Action", OO[OO.Emote = 2] = "Emote", OO[OO.Custom = 3] = "Custom", OO
      }({}),
      IO = function(OO) {
        return OO[OO.Start = 0] = "Start", OO[OO.Stop = 1] = "Stop", OO
      }({})
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);