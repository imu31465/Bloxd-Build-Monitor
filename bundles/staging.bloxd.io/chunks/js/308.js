export const id = 308;
export const ids = [308];
export const modules = {
  41393: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      e: () => qY,
      f: () => HY
    });
    const lY = 1024,
      HY = 16,
      vY = 36e4;
    class qY {
      constructor(YY) {
        this.boneCount = YY, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * YY), this.position = new Float64Array(3 * YY), this.scale = new Float64Array(3 * YY).fill(1), this.touched = new Uint8Array(YY)
      }
      clampToLimits() {
        for (let YY = 0; YY < this.boneCount; YY++)
          if (0 !== this.touched[YY])
            for (let QY = 3 * YY; QY < 3 * YY + 3; QY++) {
              const YY = this.rotation[QY],
                bY = this.position[QY],
                qY = this.scale[QY];
              YY >= -36e4 && YY <= vY || (this.rotation[QY] = VY(YY, vY)), bY >= -1024 && bY <= lY || (this.position[QY] = VY(bY, lY)), qY >= -HY && qY <= HY || (this.scale[QY] = VY(qY, HY, 1))
            }
      }
      reset() {
        for (let YY = 0; YY < this.boneCount; YY++)
          if (0 !== this.touched[YY]) {
            this.touched[YY] = 0;
            for (let QY = 3 * YY; QY < 3 * YY + 3; QY++) this.rotation[QY] = 0, this.position[QY] = 0, this.scale[QY] = 1
          }
      }
    }
    class BY {
      constructor(YY) {
        this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * YY), this.position = new Float64Array(3 * YY), this.scaleDelta = new Float64Array(3 * YY), this.boneWeight = new Float64Array(YY), this.touched = new Uint8Array(YY), this.overrides = new Uint8Array(YY), this.touchedBones = new Int32Array(YY)
      }
      touch(YY, QY, bY) {
        0 === this.touched[YY] && (this.touched[YY] = 1, this.touchedBones[this.touchedCount++] = YY), this.boneWeight[YY] += QY, bY && (this.overrides[YY] = 1)
      }
      applyTo(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        for (let HY = 0; HY < this.touchedCount; HY++) {
          const vY = this.touchedBones[HY],
            qY = this.boneWeight[vY];
          if (bY || 1 === this.overrides[vY]) {
            const bY = QY * Math.min(1, qY);
            for (let QY = 3 * vY; QY < 3 * vY + 3; QY++) YY.rotation[QY] += (this.rotation[QY] / qY - YY.rotation[QY]) * bY, YY.position[QY] += (this.position[QY] / qY - YY.position[QY]) * bY, YY.scale[QY] += (1 + this.scaleDelta[QY] / qY - YY.scale[QY]) * bY
          } else {
            const bY = lY && qY > 1 ? QY / qY : QY;
            for (let QY = 3 * vY; QY < 3 * vY + 3; QY++) YY.rotation[QY] += this.rotation[QY] * bY, YY.position[QY] += this.position[QY] * bY, YY.scale[QY] *= 1 + this.scaleDelta[QY] * bY
          }
          YY.touched[vY] = 1
        }
      }
      clear() {
        for (let YY = 0; YY < this.touchedCount; YY++) {
          const QY = this.touchedBones[YY];
          this.touched[QY] = 0, this.overrides[QY] = 0, this.boneWeight[QY] = 0;
          for (let YY = 3 * QY; YY < 3 * QY + 3; YY++) this.rotation[YY] = 0, this.position[YY] = 0, this.scaleDelta[YY] = 0
        }
        this.touchedCount = 0
      }
    }

    function VY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      return Number.isNaN(YY) ? bY : Math.min(QY, Math.max(-QY, YY))
    }
  },
  41388: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => VY,
      h: () => BY
    });
    var lY = bY(41402),
      HY = bY(446),
      vY = bY(2494),
      qY = bY(41393);

    function BY(YY) {
      if ("Wv" in YY) return rY.createAnimationScript(YY);
      return new pY(YY).createAnimationScript()
    }

    function VY(YY, QY, bY, HY) {
      const vY = YY.Wv <= 0 ? 1 : QY + bY * Math.max(0, HY) / YY.Wv;
      return YY.tv === lY.l.LoopOnLastFrame ? vY % 1 : YY.tv === lY.l.NoLoop && vY >= 1 ? null : Math.min(1, vY)
    }
    class yY {
      createAnimationScript(YY) {
        const {
          Wv: QY,
          loop: bY,
          Ev: lY
        } = YY;
        return {
          Wv: Math.round(QY),
          tv: this.createLoopMode(null !== bY && void 0 !== bY && bY),
          Ev: this.createNodeSkeletonAnimationScript(null !== lY && void 0 !== lY ? lY : null)
        }
      }
      createLoopMode(YY) {
        switch (YY) {
          case !1:
            return lY.l.NoLoop;
          case !0:
            return lY.l.LoopOnLastFrame;
          case "hold-on-last-frame":
            return lY.l.HoldOnLastFrame
        }
        throw new Error(`Invalid loop mode schema: ${YY}`)
      }
      createNodeSkeletonAnimationScript(YY) {
        if (null === YY) return null;
        const QY = {};
        for (const bY in YY) {
          const lY = YY[bY];
          QY[bY] = this.createNodeAnimationScript(lY)
        }
        return QY
      }
      createNodeAnimationScript(YY) {
        const {
          timeline: QY
        } = YY, bY = QY.filter((YY => Number.isFinite(YY.timeFraction)));
        return bY.sort(((YY, QY) => YY.timeFraction - QY.timeFraction)), {
          rotation: this.createTimelineFromKeyframes(bY, "rotation", CY),
          position: this.createTimelineFromKeyframes(bY, "position", FY),
          scale: this.createTimelineFromKeyframes(bY, "scale", FY, KY)
        }
      }
      createTimelineFromKeyframes(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY => YY;
        const HY = [];
        for (const yY of YY) {
          const YY = yY[QY];
          if (YY) {
            const QY = this.createAnimationFrameWithoutPrecomputes(yY.timeFraction, YY, lY);
            ZY(QY) && HY.push(QY)
          }
        }
        const vY = [];
        for (let yY = 0; yY < HY.length; yY++) {
          var qY, BY, VY;
          const YY = HY[yY],
            QY = null !== (qY = HY[yY - 1]) && void 0 !== qY ? qY : YY,
            lY = null !== (BY = HY[yY + 1]) && void 0 !== BY ? BY : YY,
            pY = null !== (VY = HY[yY + 2]) && void 0 !== VY ? VY : lY;
          vY.push({
            ...YY,
            ...bY(QY.post, QY.timeFraction, YY.post, YY.timeFraction, lY.pre, lY.timeFraction, pY.pre, pY.timeFraction)
          })
        }
        return vY
      }
      createAnimationFrameWithoutPrecomputes(YY, QY, bY) {
        let lY, HY, vY = null;
        var qY;
        if ("object" === typeof QY && "point" in QY) vY = null !== (qY = QY.Iv) && void 0 !== qY ? qY : null, lY = QY.point, HY = QY.point;
        else if ("object" === typeof QY && "pre" in QY) {
          var BY;
          vY = null !== (BY = QY.Iv) && void 0 !== BY ? BY : null, lY = QY.pre, HY = QY.post
        } else lY = QY, HY = QY;
        return {
          timeFraction: YY,
          Iv: this.createLerpMode(vY),
          pre: bY(lY),
          post: bY(HY)
        }
      }
      createLerpMode(YY) {
        return null === YY ? lY.k.Linear : yY.LERP_MODE_SCHEMA_MAPPING[YY]
      }
    }
    yY.LERP_MODE_SCHEMA_MAPPING = {
      linear: lY.k.Linear,
      "catmull-rom-spline": lY.k.CatmullRomSpline
    };
    class pY {
      constructor(YY) {
        this.animationSchema = YY
      }
      createAnimationScript() {
        const {
          animation_length: YY,
          loop: QY,
          bones: bY
        } = this.animationSchema;
        return {
          Wv: Math.round(1e3 * YY),
          tv: this.createLoopMode(null !== QY && void 0 !== QY && QY),
          Ev: this.createNodeSkeletonAnimationScript(null !== bY && void 0 !== bY ? bY : null)
        }
      }
      createLoopMode(YY) {
        switch (YY) {
          case !1:
            return lY.l.NoLoop;
          case !0:
            return lY.l.LoopOnLastFrame;
          case "hold_on_last_frame":
            return lY.l.HoldOnLastFrame
        }
        throw new Error(`Invalid Blockbench loop mode schema: ${YY}`)
      }
      createNodeSkeletonAnimationScript(YY) {
        if (null === YY) return null;
        const QY = {};
        for (const bY in YY) {
          const lY = YY[bY];
          QY[bY] = this.createNodeAnimationScript(lY)
        }
        return QY
      }
      createNodeAnimationScript(YY) {
        const {
          rotation: QY,
          position: bY,
          scale: lY
        } = YY;
        return {
          rotation: this.createAnimationTimeline(null !== QY && void 0 !== QY ? QY : null, DY, CY, !0),
          position: this.createAnimationTimeline(null !== bY && void 0 !== bY ? bY : null, AY, FY, !1),
          scale: this.createAnimationTimeline(null !== lY && void 0 !== lY ? lY : null, xY, FY, !1)
        }
      }
      createAnimationTimeline(YY, QY, bY, lY) {
        if (null === YY) return [];
        (Array.isArray(YY) || "number" === typeof YY) && (YY = {
          "0.0": YY
        });
        const HY = Object.entries(YY).map((YY => {
          let [bY, lY] = YY;
          const HY = Number(bY) / this.animationSchema.animation_length;
          return this.createAnimationFrameWithoutPrecomputes(HY, lY, QY)
        })).filter(ZY);
        HY.sort(((YY, QY) => YY.timeFraction - QY.timeFraction)), lY && function(YY) {
          for (let QY = 1; QY < YY.length; QY++) {
            const bY = YY[QY - 1].post,
              lY = YY[QY],
              HY = LY(lY.pre),
              vY = LY(lY.post),
              qY = PY(bY, lY.pre);
            PY(bY, HY) < qY && (YY[QY] = {
              ...lY,
              pre: HY,
              post: vY
            })
          }
        }(HY);
        const vY = [];
        for (let yY = 0; yY < HY.length; yY++) {
          var qY, BY, VY;
          const YY = HY[yY],
            QY = null !== (qY = HY[yY - 1]) && void 0 !== qY ? qY : YY,
            lY = null !== (BY = HY[yY + 1]) && void 0 !== BY ? BY : YY,
            pY = null !== (VY = HY[yY + 2]) && void 0 !== VY ? VY : lY;
          vY.push({
            ...YY,
            ...bY(QY.post, QY.timeFraction, YY.post, YY.timeFraction, lY.pre, lY.timeFraction, pY.pre, pY.timeFraction)
          })
        }
        return vY
      }
      createAnimationFrameWithoutPrecomputes(YY, QY, bY) {
        let lY, HY, vY = null;
        if ("object" === typeof QY && "post" in QY) {
          var qY;
          vY = null !== (qY = QY.lerp_mode) && void 0 !== qY ? qY : null, HY = bY(QY.post), lY = void 0 !== QY.pre ? bY(QY.pre) : HY
        } else {
          const YY = bY(QY);
          HY = YY, lY = YY
        }
        return {
          timeFraction: YY,
          Iv: this.createLerpMode(vY),
          pre: lY,
          post: HY
        }
      }
      createLerpMode(YY) {
        return null === YY ? lY.k.Linear : pY.LERP_MODE_SCHEMA_MAPPING[YY]
      }
    }

    function ZY(YY) {
      return Number.isFinite(YY.timeFraction) && fY(YY.pre) && fY(YY.post)
    }

    function fY(YY) {
      return Number.isFinite(YY[0]) && Number.isFinite(YY[1]) && Number.isFinite(YY[2])
    }

    function CY(YY, QY, bY, lY, HY, vY, qY, BY) {
      const VY = vY - QY,
        yY = vY - lY,
        pY = BY - lY,
        ZY = [null, null, null];
      for (let fY = 0; fY < ZY.length; fY++) ZY[fY] = oY(YY[fY], bY[fY], HY[fY], qY[fY], VY, pY);
      return {
        sv: yY,
        nv: ZY
      }
    }

    function oY(YY, QY, bY, lY, vY, qY) {
      return {
        av: HY.d.computeShortestRotation(YY, bY) / vY,
        Xv: HY.d.computeShortestRotation(QY, lY) / qY,
        delta: HY.d.computeShortestRotation(QY, bY)
      }
    }

    function FY(YY, QY, bY, lY, HY, vY, qY, BY) {
      const VY = vY - QY,
        yY = vY - lY,
        pY = BY - lY,
        ZY = [null, null, null];
      for (let fY = 0; fY < ZY.length; fY++) ZY[fY] = {
        av: (HY[fY] - YY[fY]) / VY,
        Xv: (qY[fY] - bY[fY]) / pY,
        delta: HY[fY] - bY[fY]
      };
      return {
        sv: yY,
        nv: ZY
      }
    }

    function xY(YY) {
      return KY("number" === typeof YY ? [YY, YY, YY] : YY)
    }

    function KY(YY) {
      return [eY(YY[0]), eY(YY[1]), eY(YY[2])]
    }

    function eY(YY) {
      return Number.isFinite(YY) ? Math.min(qY.f, Math.max(-qY.f, YY)) : YY
    }

    function DY(YY) {
      const [QY, bY, lY] = YY, qY = -(0, vY.j)(QY), BY = -(0, vY.j)(bY), VY = (0, vY.j)(lY), yY = HY.d.quaternionFromEulerZYX(qY, BY, VY);
      return HY.d.eulerYXZFromQuaternion(yY)
    }
    pY.LERP_MODE_SCHEMA_MAPPING = {
      linear: lY.k.Linear,
      catmullrom: lY.k.CatmullRomSpline
    };
    const GY = 1 / 16;

    function AY(YY) {
      return [-YY[0] * GY, YY[1] * GY, YY[2] * GY]
    }

    function LY(YY) {
      const [QY, bY, lY] = YY;
      return [QY >= 0 ? Math.PI - QY : -Math.PI - QY, mY(bY + Math.PI), mY(lY + Math.PI)]
    }

    function mY(YY) {
      return HY.d.mod(YY + Math.PI, 2 * Math.PI) - Math.PI
    }

    function PY(YY, QY) {
      return Math.abs(HY.d.computeShortestRotation(YY[0], QY[0])) + Math.abs(HY.d.computeShortestRotation(YY[1], QY[1])) + Math.abs(HY.d.computeShortestRotation(YY[2], QY[2]))
    }
    const rY = new yY
  },
  41402: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      g: () => vY,
      k: () => lY,
      l: () => HY
    });
    let lY = function(YY) {
        return YY[YY.Linear = 0] = "Linear", YY[YY.CatmullRomSpline = 1] = "CatmullRomSpline", YY
      }({}),
      HY = function(YY) {
        return YY[YY.NoLoop = 0] = "NoLoop", YY[YY.LoopOnLastFrame = 1] = "LoopOnLastFrame", YY[YY.HoldOnLastFrame = 2] = "HoldOnLastFrame", YY
      }({}),
      vY = function(YY) {
        return YY[YY.Movement = 0] = "Movement", YY[YY.Action = 1] = "Action", YY[YY.Emote = 2] = "Emote", YY[YY.Custom = 3] = "Custom", YY
      }({}),
      qY = function(YY) {
        return YY[YY.Start = 0] = "Start", YY[YY.Stop = 1] = "Stop", YY
      }({})
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);