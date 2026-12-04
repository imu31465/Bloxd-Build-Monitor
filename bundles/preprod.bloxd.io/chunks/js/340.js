export const id = 340;
export const ids = [340];
export const modules = {
  44468: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => VF,
      e: () => PF,
      f: () => BF,
      j: () => JF,
      l: () => kF,
      m: () => zF,
      p: () => YF,
      r: () => QF
    });
    var KF = IF(40071),
      sF = IF(40184),
      AF = IF(40104),
      uF = IF(44473),
      iF = IF(43675),
      bF = IF(43478),
      oF = IF(43511),
      rF = IF(43481),
      GF = IF(40111);
    const kF = Object.freeze(new KF.h(0, 0, 0, 0)),
      QF = Object.freeze(KF.o.Zero()),
      YF = Object.freeze(KF.n.Zero()),
      zF = Object.freeze(bF.b.Zero()),
      BF = Object.freeze(sF.d.Black()),
      JF = Object.freeze(new sF.e(0, 0, 0, 0)),
      SF = {
        key: 0,
        repeatCount: 0,
        bF: 2
      };
    class VF {
      static _PrepareAnimation(FF, cF, IF, AF, uF, iF, oF, rF) {
        let GF;
        if (!isNaN(parseFloat(uF)) && isFinite(uF) ? GF = VF.ANIMATIONTYPE_FLOAT : uF instanceof KF.h ? GF = VF.ANIMATIONTYPE_QUATERNION : uF instanceof KF.o ? GF = VF.ANIMATIONTYPE_VECTOR3 : uF instanceof KF.n ? GF = VF.ANIMATIONTYPE_VECTOR2 : uF instanceof sF.d ? GF = VF.ANIMATIONTYPE_COLOR3 : uF instanceof sF.e ? GF = VF.ANIMATIONTYPE_COLOR4 : uF instanceof bF.b && (GF = VF.ANIMATIONTYPE_SIZE), void 0 == GF) return null;
        const kF = new VF(FF, cF, IF, GF, oF),
          QF = [{
            frame: 0,
            value: uF
          }, {
            frame: AF,
            value: iF
          }];
        return kF.setKeys(QF), void 0 !== rF && kF.setEasingFunction(rF), kF
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const FF of this._runtimeAnimations)
          if (!FF.isStopped()) return !0;
        return !1
      }
      constructor(FF, cF, IF, KF, sF, AF) {
        this.name = FF, this.targetProperty = cF, this.framePerSecond = IF, this.dataType = KF, this.bF = sF, this.enableBlending = AF, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = cF.split("."), this.dataType = KF, this.bF = void 0 === sF ? VF.ANIMATIONLOOPMODE_CYCLE : sF, this.uniqueId = VF._UniqueIdGenerator++
      }
      toString(FF) {
        let cF = "Name: " + this.name + ", property: " + this.targetProperty;
        if (cF += ", datatype: " + ["Float", "vY", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], cF += ", nKeys: " + (this._keys ? this._keys.length : "none"), cF += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), FF) {
          cF += ", Ranges: {";
          let FF = !0;
          for (const IF in this._ranges) FF || (cF += ", "), FF = !1, cF += IF;
          cF += "}"
        }
        return cF
      }
      addEvent(FF) {
        this._events.push(FF), this._events.sort(((FF, cF) => FF.frame - cF.frame))
      }
      removeEvents(FF) {
        for (let cF = 0; cF < this._events.length; cF++) this._events[cF].frame === FF && (this._events.splice(cF, 1), cF--)
      }
      getEvents() {
        return this._events
      }
      createRange(FF, cF, IF) {
        this._ranges[FF] || (this._ranges[FF] = new uF.e(FF, cF, IF))
      }
      deleteRange(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const IF = this._ranges[FF];
        if (IF) {
          if (cF) {
            const FF = IF.from,
              cF = IF.to;
            for (let IF = this._keys.length - 1; IF >= 0; IF--) this._keys[IF].frame >= FF && this._keys[IF].frame <= cF && this._keys.splice(IF, 1)
          }
          this._ranges[FF] = null
        }
      }
      getRange(FF) {
        return this._ranges[FF]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let FF = 0;
        for (let cF = 0, IF = this._keys.length; cF < IF; cF++) FF < this._keys[cF].frame && (FF = this._keys[cF].frame);
        return FF
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(FF) {
        this._easingFunction = FF
      }
      floatInterpolateFunction(FF, cF, IF) {
        return (0, AF.Lerp)(FF, cF, IF)
      }
      floatInterpolateFunctionWithTangents(FF, cF, IF, KF, sF) {
        return (0, AF.Hermite)(FF, cF, IF, KF, sF)
      }
      quaternionInterpolateFunction(FF, cF, IF) {
        return KF.h.Slerp(FF, cF, IF)
      }
      quaternionInterpolateFunctionWithTangents(FF, cF, IF, sF, AF) {
        return KF.h.Hermite(FF, cF, IF, sF, AF).normalize()
      }
      vector3InterpolateFunction(FF, cF, IF) {
        return KF.o.Lerp(FF, cF, IF)
      }
      vector3InterpolateFunctionWithTangents(FF, cF, IF, sF, AF) {
        return KF.o.Hermite(FF, cF, IF, sF, AF)
      }
      vector2InterpolateFunction(FF, cF, IF) {
        return KF.n.Lerp(FF, cF, IF)
      }
      vector2InterpolateFunctionWithTangents(FF, cF, IF, sF, AF) {
        return KF.n.Hermite(FF, cF, IF, sF, AF)
      }
      sizeInterpolateFunction(FF, cF, IF) {
        return bF.b.Lerp(FF, cF, IF)
      }
      color3InterpolateFunction(FF, cF, IF) {
        return sF.d.Lerp(FF, cF, IF)
      }
      color3InterpolateFunctionWithTangents(FF, cF, IF, KF, AF) {
        return sF.d.Hermite(FF, cF, IF, KF, AF)
      }
      color4InterpolateFunction(FF, cF, IF) {
        return sF.e.Lerp(FF, cF, IF)
      }
      color4InterpolateFunctionWithTangents(FF, cF, IF, KF, AF) {
        return sF.e.Hermite(FF, cF, IF, KF, AF)
      }
      _getKeyValue(FF) {
        return "function" === typeof FF ? FF() : FF
      }
      evaluate(FF) {
        return SF.key = 0, this._interpolate(FF, SF)
      }
      _interpolate(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (cF.bF === VF.ANIMATIONLOOPMODE_CONSTANT && cF.repeatCount > 0) return cF.highLimitValue.clone ? cF.highLimitValue.clone() : cF.highLimitValue;
        const KF = this._keys;
        let sF;
        if (this._coreAnimation) sF = this._coreAnimation._key;
        else {
          const AF = KF.length;
          for (sF = cF.key; sF >= 0 && FF < KF[sF].frame;) --sF;
          for (; sF + 1 <= AF - 1 && FF >= KF[sF + 1].frame;) ++sF;
          if (cF.key = sF, sF < 0) return IF ? void 0 : this._getKeyValue(KF[0].value);
          if (sF + 1 > AF - 1) return IF ? void 0 : this._getKeyValue(KF[AF - 1].value);
          this._key = sF
        }
        const AF = KF[sF],
          uF = KF[sF + 1];
        if (IF && (FF === AF.frame || FF === uF.frame)) return;
        const iF = this._getKeyValue(AF.value),
          bF = this._getKeyValue(uF.value);
        if (1 === AF.interpolation) return uF.frame > FF ? iF : bF;
        const oF = void 0 !== AF.outTangent && void 0 !== uF.inTangent,
          rF = uF.frame - AF.frame;
        let GF = (FF - AF.frame) / rF;
        const SF = AF.easingFunction || this.getEasingFunction();
        switch (SF && (GF = SF.ease(GF)), this.dataType) {
          case VF.ANIMATIONTYPE_FLOAT: {
            const FF = oF ? this.floatInterpolateFunctionWithTangents(iF, AF.outTangent * rF, bF, uF.inTangent * rF, GF) : this.floatInterpolateFunction(iF, bF, GF);
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (cF.offsetValue ?? 0) * cF.repeatCount + FF
            }
            break
          }
          case VF.ANIMATIONTYPE_QUATERNION: {
            const FF = oF ? this.quaternionInterpolateFunctionWithTangents(iF, AF.outTangent.scale(rF), bF, uF.inTangent.scale(rF), GF) : this.quaternionInterpolateFunction(iF, bF, GF);
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.addInPlace((cF.offsetValue || kF).scale(cF.repeatCount))
            }
            return FF
          }
          case VF.ANIMATIONTYPE_VECTOR3: {
            const FF = oF ? this.vector3InterpolateFunctionWithTangents(iF, AF.outTangent.scale(rF), bF, uF.inTangent.scale(rF), GF) : this.vector3InterpolateFunction(iF, bF, GF);
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((cF.offsetValue || QF).scale(cF.repeatCount))
            }
            break
          }
          case VF.ANIMATIONTYPE_VECTOR2: {
            const FF = oF ? this.vector2InterpolateFunctionWithTangents(iF, AF.outTangent.scale(rF), bF, uF.inTangent.scale(rF), GF) : this.vector2InterpolateFunction(iF, bF, GF);
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((cF.offsetValue || YF).scale(cF.repeatCount))
            }
            break
          }
          case VF.ANIMATIONTYPE_SIZE:
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(iF, bF, GF);
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(iF, bF, GF).add((cF.offsetValue || zF).scale(cF.repeatCount))
            }
            break;
          case VF.ANIMATIONTYPE_COLOR3: {
            const FF = oF ? this.color3InterpolateFunctionWithTangents(iF, AF.outTangent.scale(rF), bF, uF.inTangent.scale(rF), GF) : this.color3InterpolateFunction(iF, bF, GF);
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((cF.offsetValue || BF).scale(cF.repeatCount))
            }
            break
          }
          case VF.ANIMATIONTYPE_COLOR4: {
            const FF = oF ? this.color4InterpolateFunctionWithTangents(iF, AF.outTangent.scale(rF), bF, uF.inTangent.scale(rF), GF) : this.color4InterpolateFunction(iF, bF, GF);
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((cF.offsetValue || JF).scale(cF.repeatCount))
            }
            break
          }
          case VF.ANIMATIONTYPE_MATRIX:
            switch (cF.bF) {
              case VF.ANIMATIONLOOPMODE_CYCLE:
              case VF.ANIMATIONLOOPMODE_CONSTANT:
              case VF.ANIMATIONLOOPMODE_YOYO:
                return VF.AllowMatricesInterpolation ? this.matrixInterpolateFunction(iF, bF, GF, cF.workValue) : iF;
              case VF.ANIMATIONLOOPMODE_RELATIVE:
              case VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return iF
            }
        }
        return 0
      }
      matrixInterpolateFunction(FF, cF, IF, sF) {
        return VF.AllowMatrixDecomposeForInterpolation ? sF ? (KF.e.DecomposeLerpToRef(FF, cF, IF, sF), sF) : KF.e.DecomposeLerp(FF, cF, IF) : sF ? (KF.e.LerpToRef(FF, cF, IF, sF), sF) : KF.e.Lerp(FF, cF, IF)
      }
      clone() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = new VF(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.bF);
        if (cF.enableBlending = this.enableBlending, cF.blendingSpeed = this.blendingSpeed, this._keys && cF.setKeys(this._keys, !1, FF), this._ranges) {
          cF._ranges = {};
          for (const FF in this._ranges) {
            const IF = this._ranges[FF];
            IF && (cF._ranges[FF] = IF.clone())
          }
        }
        return cF
      }
      setKeys(FF) {
        let cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = FF;
        else if (this._keys = FF.slice(0), cF)
          for (let IF = 0; IF < this._keys.length; IF++) {
            const FF = this._keys[IF];
            this._keys[IF] = {
              frame: FF.frame,
              value: FF.value.clone ? FF.value.clone() : FF.value,
              inTangent: FF.inTangent && FF.inTangent.clone ? FF.inTangent.clone() : FF.inTangent,
              outTangent: FF.outTangent && FF.outTangent.clone ? FF.outTangent.clone() : FF.outTangent,
              interpolation: FF.interpolation,
              lockedTangent: FF.lockedTangent,
              easingFunction: FF.easingFunction
            }
          }
      }
      createKeyForFrame(FF) {
        SF.key = 0;
        const cF = this._interpolate(FF, SF, !0);
        if (!cF) return this._keys[SF.key].frame === FF ? SF.key : SF.key + 1;
        const IF = {
          frame: FF,
          value: cF.clone ? cF.clone() : cF
        };
        return this._keys.splice(SF.key + 1, 0, IF), SF.key + 1
      }
      serialize() {
        const FF = {};
        FF.name = this.name, FF.property = this.targetProperty, FF.framePerSecond = this.framePerSecond, FF.dataType = this.dataType, FF.loopBehavior = this.bF, FF.enableBlending = this.enableBlending, FF.blendingSpeed = this.blendingSpeed;
        const cF = this.dataType;
        FF.keys = [];
        const IF = this.getKeys();
        for (let KF = 0; KF < IF.length; KF++) {
          const sF = IF[KF],
            AF = {};
          switch (AF.frame = sF.frame, cF) {
            case VF.ANIMATIONTYPE_FLOAT:
              AF.values = [sF.value], void 0 !== sF.inTangent && AF.values.push(sF.inTangent), void 0 !== sF.outTangent && (void 0 === sF.inTangent && AF.values.push(void 0), AF.values.push(sF.outTangent)), void 0 !== sF.interpolation && (void 0 === sF.inTangent && AF.values.push(void 0), void 0 === sF.outTangent && AF.values.push(void 0), AF.values.push(sF.interpolation));
              break;
            case VF.ANIMATIONTYPE_QUATERNION:
            case VF.ANIMATIONTYPE_MATRIX:
            case VF.ANIMATIONTYPE_VECTOR3:
            case VF.ANIMATIONTYPE_COLOR3:
            case VF.ANIMATIONTYPE_COLOR4:
              AF.values = sF.value.fuF(), void 0 != sF.inTangent && AF.values.push(sF.inTangent.fuF()), void 0 != sF.outTangent && (void 0 === sF.inTangent && AF.values.push(void 0), AF.values.push(sF.outTangent.fuF())), void 0 !== sF.interpolation && (void 0 === sF.inTangent && AF.values.push(void 0), void 0 === sF.outTangent && AF.values.push(void 0), AF.values.push(sF.interpolation))
          }
          FF.keys.push(AF)
        }
        FF.xB = [];
        for (const KF in this._ranges) {
          const cF = this._ranges[KF];
          if (!cF) continue;
          const IF = {};
          IF.name = KF, IF.from = cF.from, IF.to = cF.to, FF.xB.push(IF)
        }
        return FF
      }
      static _UniversalLerp(FF, cF, IF) {
        const KF = FF.constructor;
        return KF.Lerp ? KF.Lerp(FF, cF, IF) : KF.Slerp ? KF.Slerp(FF, cF, IF) : FF.toFixed ? FF * (1 - IF) + IF * cF : cF
      }
    }

    function tF(FF, cF, IF) {
      let sF;
      sF = "object" === typeof cF ? cF : {
        referenceFrame: cF ?? 0,
        range: IF,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let AF = FF;
      sF.cloneOriginalAnimation && (AF = FF.clone(), AF.name = sF.clonedAnimationName || AF.name);
      const uF = AF.getKeys();
      if (!uF.length) return AF;
      const iF = sF.referenceFrame && sF.referenceFrame >= 0 ? sF.referenceFrame : 0;
      let bF = 0;
      const oF = uF[0];
      let rF = uF.length - 1;
      const GF = uF[rF],
        kF = {
          referenceValue: oF.value,
          referencePosition: KF.l.vY[0],
          referenceQuaternion: KF.l.Quaternion[0],
          referenceScaling: KF.l.vY[1],
          keyPosition: KF.l.vY[2],
          keyQuaternion: KF.l.Quaternion[1],
          keyScaling: KF.l.vY[3]
        };
      let QF = oF.frame,
        YF = GF.frame;
      if (sF.range) {
        const FF = AF.getRange(sF.range);
        FF && (QF = FF.from, YF = FF.to)
      } else QF = sF.fromFrame ?? QF, YF = sF.toFrame ?? YF;
      QF !== oF.frame && (bF = AF.createKeyForFrame(QF)), YF !== GF.frame && (rF = AF.createKeyForFrame(YF));
      const zF = AF.getKeys();
      if (1 === zF.length) {
        const FF = AF._getKeyValue(zF[0].value);
        kF.referenceValue = FF.clone ? FF.clone() : FF
      } else if (iF <= oF.frame) {
        const FF = AF._getKeyValue(oF.value);
        kF.referenceValue = FF.clone ? FF.clone() : FF
      } else if (iF >= GF.frame) {
        const FF = AF._getKeyValue(GF.value);
        kF.referenceValue = FF.clone ? FF.clone() : FF
      } else {
        SF.key = 0;
        const FF = AF._interpolate(iF, SF);
        kF.referenceValue = FF.clone ? FF.clone() : FF
      }
      AF.dataType === VF.ANIMATIONTYPE_QUATERNION ? kF.referenceValue.normalize().conjugateInPlace() : AF.dataType === VF.ANIMATIONTYPE_MATRIX && (kF.referenceValue.decompose(kF.referenceScaling, kF.referenceQuaternion, kF.referencePosition), kF.referenceQuaternion.normalize().conjugateInPlace());
      let BF = Number.MAX_VALUE;
      const JF = sF.clipKeys ? [] : null;
      for (let SF = bF; SF <= rF; SF++) {
        let FF = zF[SF];
        if ((JF || sF.cloneOriginalAnimation) && (FF = {
            frame: FF.frame,
            value: FF.value.clone ? FF.value.clone() : FF.value,
            inTangent: FF.inTangent,
            outTangent: FF.outTangent,
            interpolation: FF.interpolation,
            lockedTangent: FF.lockedTangent,
            easingFunction: FF.easingFunction
          }, JF && (BF === Number.MAX_VALUE && (BF = FF.frame), FF.frame -= BF, JF.push(FF))), !SF || AF.dataType === VF.ANIMATIONTYPE_FLOAT || FF.value !== oF.value) switch (AF.dataType) {
          case VF.ANIMATIONTYPE_MATRIX:
            FF.value.decompose(kF.keyScaling, kF.keyQuaternion, kF.keyPosition), kF.keyPosition.VoF(kF.referencePosition), kF.keyScaling.divideInPlace(kF.referenceScaling), kF.referenceQuaternion.multiplyToRef(kF.keyQuaternion, kF.keyQuaternion), KF.e.ComposeToRef(kF.keyScaling, kF.keyQuaternion, kF.keyPosition, FF.value);
            break;
          case VF.ANIMATIONTYPE_QUATERNION:
            kF.referenceValue.multiplyToRef(FF.value, FF.value);
            break;
          case VF.ANIMATIONTYPE_VECTOR2:
          case VF.ANIMATIONTYPE_VECTOR3:
          case VF.ANIMATIONTYPE_COLOR3:
          case VF.ANIMATIONTYPE_COLOR4:
            FF.value.subtractToRef(kF.referenceValue, FF.value);
            break;
          case VF.ANIMATIONTYPE_SIZE:
            FF.value.width -= kF.referenceValue.width, FF.value.height -= kF.referenceValue.height;
            break;
          default:
            FF.value -= kF.referenceValue
        }
      }
      return JF && AF.setKeys(JF, !0), AF
    }

    function RF(FF, cF, IF, KF) {
      const sF = new VF(FF + "Animation", FF, IF, cF, VF.ANIMATIONLOOPMODE_CONSTANT);
      return sF.setEasingFunction(KF), sF
    }

    function pF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
      const GF = VF._PrepareAnimation(FF, IF, KF, sF, AF, uF, iF, bF);
      return GF ? (cF.vN && (rF = cF.vN()), rF ? rF.beginDirectAnimation(cF, [GF], 0, sF, GF.bF !== VF.ANIMATIONLOOPMODE_CONSTANT, 1, oF) : null) : null
    }

    function fF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
      const GF = VF._PrepareAnimation(FF, KF, sF, AF, uF, iF, bF, oF);
      if (!GF) return null;
      return cF.vN().beginDirectHierarchyAnimation(cF, IF, [GF], 0, AF, 1 === GF.bF, 1, rF)
    }

    function MF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
      const rF = VF._PrepareAnimation(FF, IF, KF, sF, AF, uF, iF, bF);
      return rF ? (cF.animations.push(rF), cF.vN().beginAnimation(cF, 0, sF, 1 === rF.bF, 1, oF)) : null
    }

    function eF(FF, cF, IF, KF, sF, AF, uF) {
      let iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        bF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        oF = arguments.length > 9 ? arguments[9] : void 0;
      if (uF <= 0) return IF[FF] = cF, iF && iF(), null;
      const rF = sF * (uF / 1e3);
      AF.setKeys(oF ?? [{
        frame: 0,
        value: IF[FF].clone ? IF[FF].clone() : IF[FF]
      }, {
        frame: rF,
        value: cF
      }]), IF.animations || (IF.animations = []), IF.animations.push(AF);
      return KF.beginAnimation(IF, 0, rF, !1, 1, iF ?? void 0, void 0, bF)
    }

    function DF(FF, cF) {
      rF.b.AppendSerializedAnimations(FF, cF)
    }

    function LF(FF) {
      const cF = new VF(FF.name, FF.property, FF.framePerSecond, FF.dataType, FF.loopBehavior),
        IF = FF.dataType,
        AF = [];
      let uF, iF;
      for (FF.enableBlending && (cF.enableBlending = FF.enableBlending), FF.blendingSpeed && (cF.blendingSpeed = FF.blendingSpeed), iF = 0; iF < FF.keys.length; iF++) {
        const cF = FF.keys[iF];
        let bF, oF, rF;
        switch (IF) {
          case VF.ANIMATIONTYPE_FLOAT:
            uF = cF.values[0], cF.values.length >= 2 && (bF = cF.values[1]), cF.values.length >= 3 && (oF = cF.values[2]), cF.values.length >= 4 && (rF = cF.values[3]);
            break;
          case VF.ANIMATIONTYPE_QUATERNION:
            if (uF = KF.h.FromArray(cF.values), cF.values.length >= 8) {
              const FF = KF.h.FromArray(cF.values.slice(4, 8));
              FF.equals(KF.h.Zero()) || (bF = FF)
            }
            if (cF.values.length >= 12) {
              const FF = KF.h.FromArray(cF.values.slice(8, 12));
              FF.equals(KF.h.Zero()) || (oF = FF)
            }
            cF.values.length >= 13 && (rF = cF.values[12]);
            break;
          case VF.ANIMATIONTYPE_MATRIX:
            uF = KF.e.FromArray(cF.values), cF.values.length >= 17 && (rF = cF.values[16]);
            break;
          case VF.ANIMATIONTYPE_COLOR3:
            uF = sF.d.FromArray(cF.values), cF.values[3] && (bF = sF.d.FromArray(cF.values[3])), cF.values[4] && (oF = sF.d.FromArray(cF.values[4])), cF.values[5] && (rF = cF.values[5]);
            break;
          case VF.ANIMATIONTYPE_COLOR4:
            uF = sF.e.FromArray(cF.values), cF.values[4] && (bF = sF.e.FromArray(cF.values[4])), cF.values[5] && (oF = sF.e.FromArray(cF.values[5])), cF.values[6] && (rF = cF.values[6]);
            break;
          case VF.ANIMATIONTYPE_VECTOR3:
          default:
            uF = KF.o.FromArray(cF.values), cF.values[3] && (bF = KF.o.FromArray(cF.values[3])), cF.values[4] && (oF = KF.o.FromArray(cF.values[4])), cF.values[5] && (rF = cF.values[5])
        }
        const GF = {};
        GF.frame = cF.frame, GF.value = uF, void 0 != bF && (GF.inTangent = bF), void 0 != oF && (GF.outTangent = oF), void 0 != rF && (GF.interpolation = rF), AF.push(GF)
      }
      if (cF.setKeys(AF), FF.xB)
        for (iF = 0; iF < FF.xB.length; iF++) uF = FF.xB[iF], cF.createRange(uF.name, uF.from, uF.to);
      return cF
    }
    async function CF(FF, cF) {
      return await new Promise(((IF, KF) => {
        const sF = new oF.d;
        sF.addEventListener("readystatechange", (() => {
          if (4 == sF.readyState)
            if (200 == sF.status) {
              let cF = JSON.parse(sF.responseText);
              if (cF.animations && (cF = cF.animations), cF.length) {
                const FF = [];
                for (const IF of cF) FF.push(LF(IF));
                IF(FF)
              } else {
                const KF = LF(cF);
                FF && (KF.name = FF), IF(KF)
              }
            } else KF("Unable to load the animation")
        })), sF.open("GET", cF), sF.send()
      }))
    }
    async function xF(FF) {
      const cF = this?.SnippetUrl ?? VF.SnippetUrl;
      return await new Promise(((IF, KF) => {
        const sF = new oF.d;
        sF.addEventListener("readystatechange", (() => {
          if (4 == sF.readyState)
            if (200 == sF.status) {
              const cF = JSON.parse(JSON.parse(sF.responseText).jsonPayload);
              if (cF.animations) {
                const KF = JSON.parse(cF.animations),
                  sF = [];
                for (const cF of KF.animations) {
                  const IF = LF(cF);
                  IF.snippetId = FF, sF.push(IF)
                }
                IF(sF)
              } else {
                const KF = LF(JSON.parse(cF.animation));
                KF.snippetId = FF, IF(KF)
              }
            } else KF("Unable to load the snippet " + FF)
        })), sF.open("GET", cF + "/" + FF.replace(/#/g, "/")), sF.send()
      }))
    }
    VF._UniqueIdGenerator = 0, VF.AllowMatricesInterpolation = !1, VF.AllowMatrixDecomposeForInterpolation = !0, VF.InheritOriginalValueFromActiveAnimations = !1, VF.SnippetUrl = "https://snippet.babylonjs.com", VF.ANIMATIONTYPE_FLOAT = 0, VF.ANIMATIONTYPE_VECTOR3 = 1, VF.ANIMATIONTYPE_QUATERNION = 2, VF.ANIMATIONTYPE_MATRIX = 3, VF.ANIMATIONTYPE_COLOR3 = 4, VF.ANIMATIONTYPE_COLOR4 = 7, VF.ANIMATIONTYPE_VECTOR2 = 5, VF.ANIMATIONTYPE_SIZE = 6, VF.ANIMATIONLOOPMODE_RELATIVE = 0, VF.ANIMATIONLOOPMODE_CYCLE = 1, VF.ANIMATIONLOOPMODE_CONSTANT = 2, VF.ANIMATIONLOOPMODE_YOYO = 4, VF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const aF = xF;
    let qF = !1;

    function PF() {
      qF || (qF = !0, VF.Parse = LF, VF.ParseFromFileAsync = CF, VF.ParseFromSnippetAsync = xF, VF.CreateFromSnippetAsync = aF, VF.CreateAnimation = RF, VF.CreateAndStartAnimation = pF, VF.CreateAndStartHierarchyAnimation = fF, VF.CreateMergeAndStartAnimation = MF, VF.MakeAnimationAdditive = tF, VF.TransitionTo = eF, VF.AppendSerializedAnimations = DF, (0, GF.i)("BABYLON.Animation", VF), iF.c._AnimationRangeFactory = (FF, cF, IF) => new uF.e(FF, cF, IF))
    }
  },
  44473: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      constructor(FF, cF, IF) {
        this.name = FF, this.from = cF, this.to = IF
      }
      clone() {
        return new KF(this.name, this.from, this.to)
      }
    }
  },
  44528: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF.e,
      f: () => KF.o
    });
    var KF = IF(43592);
    (0, KF.i)()
  },
  44508: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF.e
    });
    var KF = IF(43929);
    (0, KF.c)()
  },
  44488: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF.b
    });
    var KF = IF(43922);
    (0, KF.e)()
  },
  44536: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF.b
    });
    var KF = IF(43865);
    (0, KF.f)()
  },
  44479: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF.f
    });
    var KF = IF(43906);
    (0, KF.b)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);