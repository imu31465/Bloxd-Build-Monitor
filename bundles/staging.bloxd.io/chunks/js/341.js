export const id = 341;
export const ids = [341];
export const modules = {
  44872: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => CU,
      e: () => ZU,
      i: () => eU,
      m: () => bU,
      o: () => WU,
      p: () => LU,
      q: () => xU,
      u: () => KU
    });
    var tU = FU(40401),
      aU = FU(40516),
      gU = FU(40429),
      pU = FU(44875),
      nU = FU(43979),
      NU = FU(43787),
      dU = FU(43813),
      AU = FU(43795),
      oU = FU(40440);
    const WU = Object.freeze(new tU.h(0, 0, 0, 0)),
      KU = Object.freeze(tU.p.Zero()),
      xU = Object.freeze(tU.n.Zero()),
      LU = Object.freeze(NU.c.Zero()),
      eU = Object.freeze(aU.c.Black()),
      bU = Object.freeze(new aU.e(0, 0, 0, 0)),
      qU = {
        key: 0,
        repeatCount: 0,
        rU: 2
      };
    class CU {
      static _PrepareAnimation(UU, uU, FU, gU, pU, nU, dU, AU) {
        let oU;
        if (!isNaN(parseFloat(pU)) && isFinite(pU) ? oU = CU.ANIMATIONTYPE_FLOAT : pU instanceof tU.h ? oU = CU.ANIMATIONTYPE_QUATERNION : pU instanceof tU.p ? oU = CU.ANIMATIONTYPE_VECTOR3 : pU instanceof tU.n ? oU = CU.ANIMATIONTYPE_VECTOR2 : pU instanceof aU.c ? oU = CU.ANIMATIONTYPE_COLOR3 : pU instanceof aU.e ? oU = CU.ANIMATIONTYPE_COLOR4 : pU instanceof NU.c && (oU = CU.ANIMATIONTYPE_SIZE), void 0 == oU) return null;
        const WU = new CU(UU, uU, FU, oU, dU),
          KU = [{
            frame: 0,
            value: pU
          }, {
            frame: gU,
            value: nU
          }];
        return WU.setKeys(KU), void 0 !== AU && WU.setEasingFunction(AU), WU
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const UU of this._runtimeAnimations)
          if (!UU.isStopped()) return !0;
        return !1
      }
      constructor(UU, uU, FU, tU, aU, gU) {
        this.name = UU, this.targetProperty = uU, this.framePerSecond = FU, this.dataType = tU, this.rU = aU, this.enableBlending = gU, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = uU.split("."), this.dataType = tU, this.rU = void 0 === aU ? CU.ANIMATIONLOOPMODE_CYCLE : aU, this.uniqueId = CU._UniqueIdGenerator++
      }
      toString(UU) {
        let uU = "Name: " + this.name + ", property: " + this.targetProperty;
        if (uU += ", datatype: " + ["Float", "tL", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], uU += ", nKeys: " + (this._keys ? this._keys.length : "none"), uU += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), UU) {
          uU += ", Ranges: {";
          let UU = !0;
          for (const FU in this._ranges) UU || (uU += ", "), UU = !1, uU += FU;
          uU += "}"
        }
        return uU
      }
      addEvent(UU) {
        this._events.push(UU), this._events.sort(((UU, uU) => UU.frame - uU.frame))
      }
      removeEvents(UU) {
        for (let uU = 0; uU < this._events.length; uU++) this._events[uU].frame === UU && (this._events.splice(uU, 1), uU--)
      }
      getEvents() {
        return this._events
      }
      createRange(UU, uU, FU) {
        this._ranges[UU] || (this._ranges[UU] = new pU.d(UU, uU, FU))
      }
      deleteRange(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const FU = this._ranges[UU];
        if (FU) {
          if (uU) {
            const UU = FU.from,
              uU = FU.to;
            for (let FU = this._keys.length - 1; FU >= 0; FU--) this._keys[FU].frame >= UU && this._keys[FU].frame <= uU && this._keys.splice(FU, 1)
          }
          this._ranges[UU] = null
        }
      }
      getRange(UU) {
        return this._ranges[UU]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let UU = 0;
        for (let uU = 0, FU = this._keys.length; uU < FU; uU++) UU < this._keys[uU].frame && (UU = this._keys[uU].frame);
        return UU
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(UU) {
        this._easingFunction = UU
      }
      floatInterpolateFunction(UU, uU, FU) {
        return (0, gU.Lerp)(UU, uU, FU)
      }
      floatInterpolateFunctionWithTangents(UU, uU, FU, tU, aU) {
        return (0, gU.Hermite)(UU, uU, FU, tU, aU)
      }
      quaternionInterpolateFunction(UU, uU, FU) {
        return tU.h.Slerp(UU, uU, FU)
      }
      quaternionInterpolateFunctionWithTangents(UU, uU, FU, aU, gU) {
        return tU.h.Hermite(UU, uU, FU, aU, gU).normalize()
      }
      vector3InterpolateFunction(UU, uU, FU) {
        return tU.p.Lerp(UU, uU, FU)
      }
      vector3InterpolateFunctionWithTangents(UU, uU, FU, aU, gU) {
        return tU.p.Hermite(UU, uU, FU, aU, gU)
      }
      vector2InterpolateFunction(UU, uU, FU) {
        return tU.n.Lerp(UU, uU, FU)
      }
      vector2InterpolateFunctionWithTangents(UU, uU, FU, aU, gU) {
        return tU.n.Hermite(UU, uU, FU, aU, gU)
      }
      sizeInterpolateFunction(UU, uU, FU) {
        return NU.c.Lerp(UU, uU, FU)
      }
      color3InterpolateFunction(UU, uU, FU) {
        return aU.c.Lerp(UU, uU, FU)
      }
      color3InterpolateFunctionWithTangents(UU, uU, FU, tU, gU) {
        return aU.c.Hermite(UU, uU, FU, tU, gU)
      }
      color4InterpolateFunction(UU, uU, FU) {
        return aU.e.Lerp(UU, uU, FU)
      }
      color4InterpolateFunctionWithTangents(UU, uU, FU, tU, gU) {
        return aU.e.Hermite(UU, uU, FU, tU, gU)
      }
      _getKeyValue(UU) {
        return "function" === typeof UU ? UU() : UU
      }
      evaluate(UU) {
        return qU.key = 0, this._interpolate(UU, qU)
      }
      _interpolate(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (uU.rU === CU.ANIMATIONLOOPMODE_CONSTANT && uU.repeatCount > 0) return uU.highLimitValue.clone ? uU.highLimitValue.clone() : uU.highLimitValue;
        const tU = this._keys;
        let aU;
        if (this._coreAnimation) aU = this._coreAnimation._key;
        else {
          const gU = tU.length;
          for (aU = uU.key; aU >= 0 && UU < tU[aU].frame;) --aU;
          for (; aU + 1 <= gU - 1 && UU >= tU[aU + 1].frame;) ++aU;
          if (uU.key = aU, aU < 0) return FU ? void 0 : this._getKeyValue(tU[0].value);
          if (aU + 1 > gU - 1) return FU ? void 0 : this._getKeyValue(tU[gU - 1].value);
          this._key = aU
        }
        const gU = tU[aU],
          pU = tU[aU + 1];
        if (FU && (UU === gU.frame || UU === pU.frame)) return;
        const nU = this._getKeyValue(gU.value),
          NU = this._getKeyValue(pU.value);
        if (1 === gU.interpolation) return pU.frame > UU ? nU : NU;
        const dU = void 0 !== gU.outTangent && void 0 !== pU.inTangent,
          AU = pU.frame - gU.frame;
        let oU = (UU - gU.frame) / AU;
        const qU = gU.easingFunction || this.getEasingFunction();
        switch (qU && (oU = qU.ease(oU)), this.dataType) {
          case CU.ANIMATIONTYPE_FLOAT: {
            const UU = dU ? this.floatInterpolateFunctionWithTangents(nU, gU.outTangent * AU, NU, pU.inTangent * AU, oU) : this.floatInterpolateFunction(nU, NU, oU);
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (uU.offsetValue ?? 0) * uU.repeatCount + UU
            }
            break
          }
          case CU.ANIMATIONTYPE_QUATERNION: {
            const UU = dU ? this.quaternionInterpolateFunctionWithTangents(nU, gU.outTangent.scale(AU), NU, pU.inTangent.scale(AU), oU) : this.quaternionInterpolateFunction(nU, NU, oU);
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.addInPlace((uU.offsetValue || WU).scale(uU.repeatCount))
            }
            return UU
          }
          case CU.ANIMATIONTYPE_VECTOR3: {
            const UU = dU ? this.vector3InterpolateFunctionWithTangents(nU, gU.outTangent.scale(AU), NU, pU.inTangent.scale(AU), oU) : this.vector3InterpolateFunction(nU, NU, oU);
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((uU.offsetValue || KU).scale(uU.repeatCount))
            }
            break
          }
          case CU.ANIMATIONTYPE_VECTOR2: {
            const UU = dU ? this.vector2InterpolateFunctionWithTangents(nU, gU.outTangent.scale(AU), NU, pU.inTangent.scale(AU), oU) : this.vector2InterpolateFunction(nU, NU, oU);
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((uU.offsetValue || xU).scale(uU.repeatCount))
            }
            break
          }
          case CU.ANIMATIONTYPE_SIZE:
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(nU, NU, oU);
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(nU, NU, oU).add((uU.offsetValue || LU).scale(uU.repeatCount))
            }
            break;
          case CU.ANIMATIONTYPE_COLOR3: {
            const UU = dU ? this.color3InterpolateFunctionWithTangents(nU, gU.outTangent.scale(AU), NU, pU.inTangent.scale(AU), oU) : this.color3InterpolateFunction(nU, NU, oU);
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((uU.offsetValue || eU).scale(uU.repeatCount))
            }
            break
          }
          case CU.ANIMATIONTYPE_COLOR4: {
            const UU = dU ? this.color4InterpolateFunctionWithTangents(nU, gU.outTangent.scale(AU), NU, pU.inTangent.scale(AU), oU) : this.color4InterpolateFunction(nU, NU, oU);
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return UU;
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return UU.add((uU.offsetValue || bU).scale(uU.repeatCount))
            }
            break
          }
          case CU.ANIMATIONTYPE_MATRIX:
            switch (uU.rU) {
              case CU.ANIMATIONLOOPMODE_CYCLE:
              case CU.ANIMATIONLOOPMODE_CONSTANT:
              case CU.ANIMATIONLOOPMODE_YOYO:
                return CU.AllowMatricesInterpolation ? this.matrixInterpolateFunction(nU, NU, oU, uU.workValue) : nU;
              case CU.ANIMATIONLOOPMODE_RELATIVE:
              case CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return nU
            }
        }
        return 0
      }
      matrixInterpolateFunction(UU, uU, FU, aU) {
        return CU.AllowMatrixDecomposeForInterpolation ? aU ? (tU.e.DecomposeLerpToRef(UU, uU, FU, aU), aU) : tU.e.DecomposeLerp(UU, uU, FU) : aU ? (tU.e.LerpToRef(UU, uU, FU, aU), aU) : tU.e.Lerp(UU, uU, FU)
      }
      clone() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = new CU(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.rU);
        if (uU.enableBlending = this.enableBlending, uU.blendingSpeed = this.blendingSpeed, this._keys && uU.setKeys(this._keys, !1, UU), this._ranges) {
          uU._ranges = {};
          for (const UU in this._ranges) {
            const FU = this._ranges[UU];
            FU && (uU._ranges[UU] = FU.clone())
          }
        }
        return uU
      }
      setKeys(UU) {
        let uU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = UU;
        else if (this._keys = UU.slice(0), uU)
          for (let FU = 0; FU < this._keys.length; FU++) {
            const UU = this._keys[FU];
            this._keys[FU] = {
              frame: UU.frame,
              value: UU.value.clone ? UU.value.clone() : UU.value,
              inTangent: UU.inTangent && UU.inTangent.clone ? UU.inTangent.clone() : UU.inTangent,
              outTangent: UU.outTangent && UU.outTangent.clone ? UU.outTangent.clone() : UU.outTangent,
              interpolation: UU.interpolation,
              lockedTangent: UU.lockedTangent,
              easingFunction: UU.easingFunction
            }
          }
      }
      createKeyForFrame(UU) {
        qU.key = 0;
        const uU = this._interpolate(UU, qU, !0);
        if (!uU) return this._keys[qU.key].frame === UU ? qU.key : qU.key + 1;
        const FU = {
          frame: UU,
          value: uU.clone ? uU.clone() : uU
        };
        return this._keys.splice(qU.key + 1, 0, FU), qU.key + 1
      }
      serialize() {
        const UU = {};
        UU.name = this.name, UU.property = this.targetProperty, UU.framePerSecond = this.framePerSecond, UU.dataType = this.dataType, UU.loopBehavior = this.rU, UU.enableBlending = this.enableBlending, UU.blendingSpeed = this.blendingSpeed;
        const uU = this.dataType;
        UU.keys = [];
        const FU = this.getKeys();
        for (let tU = 0; tU < FU.length; tU++) {
          const aU = FU[tU],
            gU = {};
          switch (gU.frame = aU.frame, uU) {
            case CU.ANIMATIONTYPE_FLOAT:
              gU.values = [aU.value], void 0 !== aU.inTangent && gU.values.push(aU.inTangent), void 0 !== aU.outTangent && (void 0 === aU.inTangent && gU.values.push(void 0), gU.values.push(aU.outTangent)), void 0 !== aU.interpolation && (void 0 === aU.inTangent && gU.values.push(void 0), void 0 === aU.outTangent && gU.values.push(void 0), gU.values.push(aU.interpolation));
              break;
            case CU.ANIMATIONTYPE_QUATERNION:
            case CU.ANIMATIONTYPE_MATRIX:
            case CU.ANIMATIONTYPE_VECTOR3:
            case CU.ANIMATIONTYPE_COLOR3:
            case CU.ANIMATIONTYPE_COLOR4:
              gU.values = aU.value.opU(), void 0 != aU.inTangent && gU.values.push(aU.inTangent.opU()), void 0 != aU.outTangent && (void 0 === aU.inTangent && gU.values.push(void 0), gU.values.push(aU.outTangent.opU())), void 0 !== aU.interpolation && (void 0 === aU.inTangent && gU.values.push(void 0), void 0 === aU.outTangent && gU.values.push(void 0), gU.values.push(aU.interpolation))
          }
          UU.keys.push(gU)
        }
        UU.Ie = [];
        for (const tU in this._ranges) {
          const uU = this._ranges[tU];
          if (!uU) continue;
          const FU = {};
          FU.name = tU, FU.from = uU.from, FU.to = uU.to, UU.Ie.push(FU)
        }
        return UU
      }
      static _UniversalLerp(UU, uU, FU) {
        const tU = UU.constructor;
        return tU.Lerp ? tU.Lerp(UU, uU, FU) : tU.Slerp ? tU.Slerp(UU, uU, FU) : UU.toFixed ? UU * (1 - FU) + FU * uU : uU
      }
    }

    function vU(UU, uU, FU) {
      let aU;
      aU = "object" === typeof uU ? uU : {
        referenceFrame: uU ?? 0,
        range: FU,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let gU = UU;
      aU.cloneOriginalAnimation && (gU = UU.clone(), gU.name = aU.clonedAnimationName || gU.name);
      const pU = gU.getKeys();
      if (!pU.length) return gU;
      const nU = aU.referenceFrame && aU.referenceFrame >= 0 ? aU.referenceFrame : 0;
      let NU = 0;
      const dU = pU[0];
      let AU = pU.length - 1;
      const oU = pU[AU],
        WU = {
          referenceValue: dU.value,
          referencePosition: tU.m.tL[0],
          referenceQuaternion: tU.m.Quaternion[0],
          referenceScaling: tU.m.tL[1],
          keyPosition: tU.m.tL[2],
          keyQuaternion: tU.m.Quaternion[1],
          keyScaling: tU.m.tL[3]
        };
      let KU = dU.frame,
        xU = oU.frame;
      if (aU.range) {
        const UU = gU.getRange(aU.range);
        UU && (KU = UU.from, xU = UU.to)
      } else KU = aU.fromFrame ?? KU, xU = aU.toFrame ?? xU;
      KU !== dU.frame && (NU = gU.createKeyForFrame(KU)), xU !== oU.frame && (AU = gU.createKeyForFrame(xU));
      const LU = gU.getKeys();
      if (1 === LU.length) {
        const UU = gU._getKeyValue(LU[0].value);
        WU.referenceValue = UU.clone ? UU.clone() : UU
      } else if (nU <= dU.frame) {
        const UU = gU._getKeyValue(dU.value);
        WU.referenceValue = UU.clone ? UU.clone() : UU
      } else if (nU >= oU.frame) {
        const UU = gU._getKeyValue(oU.value);
        WU.referenceValue = UU.clone ? UU.clone() : UU
      } else {
        qU.key = 0;
        const UU = gU._interpolate(nU, qU);
        WU.referenceValue = UU.clone ? UU.clone() : UU
      }
      gU.dataType === CU.ANIMATIONTYPE_QUATERNION ? WU.referenceValue.normalize().conjugateInPlace() : gU.dataType === CU.ANIMATIONTYPE_MATRIX && (WU.referenceValue.decompose(WU.referenceScaling, WU.referenceQuaternion, WU.referencePosition), WU.referenceQuaternion.normalize().conjugateInPlace());
      let eU = Number.MAX_VALUE;
      const bU = aU.clipKeys ? [] : null;
      for (let qU = NU; qU <= AU; qU++) {
        let UU = LU[qU];
        if ((bU || aU.cloneOriginalAnimation) && (UU = {
            frame: UU.frame,
            value: UU.value.clone ? UU.value.clone() : UU.value,
            inTangent: UU.inTangent,
            outTangent: UU.outTangent,
            interpolation: UU.interpolation,
            lockedTangent: UU.lockedTangent,
            easingFunction: UU.easingFunction
          }, bU && (eU === Number.MAX_VALUE && (eU = UU.frame), UU.frame -= eU, bU.push(UU))), !qU || gU.dataType === CU.ANIMATIONTYPE_FLOAT || UU.value !== dU.value) switch (gU.dataType) {
          case CU.ANIMATIONTYPE_MATRIX:
            UU.value.decompose(WU.keyScaling, WU.keyQuaternion, WU.keyPosition), WU.keyPosition.ddU(WU.referencePosition), WU.keyScaling.divideInPlace(WU.referenceScaling), WU.referenceQuaternion.multiplyToRef(WU.keyQuaternion, WU.keyQuaternion), tU.e.ComposeToRef(WU.keyScaling, WU.keyQuaternion, WU.keyPosition, UU.value);
            break;
          case CU.ANIMATIONTYPE_QUATERNION:
            WU.referenceValue.multiplyToRef(UU.value, UU.value);
            break;
          case CU.ANIMATIONTYPE_VECTOR2:
          case CU.ANIMATIONTYPE_VECTOR3:
          case CU.ANIMATIONTYPE_COLOR3:
          case CU.ANIMATIONTYPE_COLOR4:
            UU.value.subtractToRef(WU.referenceValue, UU.value);
            break;
          case CU.ANIMATIONTYPE_SIZE:
            UU.value.width -= WU.referenceValue.width, UU.value.height -= WU.referenceValue.height;
            break;
          default:
            UU.value -= WU.referenceValue
        }
      }
      return bU && gU.setKeys(bU, !0), gU
    }

    function iU(UU, uU, FU, tU) {
      const aU = new CU(UU + "Animation", UU, FU, uU, CU.ANIMATIONLOOPMODE_CONSTANT);
      return aU.setEasingFunction(tU), aU
    }

    function sU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
      const oU = CU._PrepareAnimation(UU, FU, tU, aU, gU, pU, nU, NU);
      return oU ? (uU.vY && (AU = uU.vY()), AU ? AU.beginDirectAnimation(uU, [oU], 0, aU, oU.rU !== CU.ANIMATIONLOOPMODE_CONSTANT, 1, dU) : null) : null
    }

    function GU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU, AU) {
      const oU = CU._PrepareAnimation(UU, tU, aU, gU, pU, nU, NU, dU);
      if (!oU) return null;
      return uU.vY().beginDirectHierarchyAnimation(uU, FU, [oU], 0, gU, 1 === oU.rU, 1, AU)
    }

    function PU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
      const AU = CU._PrepareAnimation(UU, FU, tU, aU, gU, pU, nU, NU);
      return AU ? (uU.animations.push(AU), uU.vY().beginAnimation(uU, 0, aU, 1 === AU.rU, 1, dU)) : null
    }

    function hU(UU, uU, FU, tU, aU, gU, pU) {
      let nU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        NU = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        dU = arguments.length > 9 ? arguments[9] : void 0;
      if (pU <= 0) return FU[UU] = uU, nU && nU(), null;
      const AU = aU * (pU / 1e3);
      gU.setKeys(dU ?? [{
        frame: 0,
        value: FU[UU].clone ? FU[UU].clone() : FU[UU]
      }, {
        frame: AU,
        value: uU
      }]), FU.animations || (FU.animations = []), FU.animations.push(gU);
      return tU.beginAnimation(FU, 0, AU, !1, 1, nU ?? void 0, void 0, NU)
    }

    function EU(UU, uU) {
      AU.b.AppendSerializedAnimations(UU, uU)
    }

    function yU(UU) {
      const uU = new CU(UU.name, UU.property, UU.framePerSecond, UU.dataType, UU.loopBehavior),
        FU = UU.dataType,
        gU = [];
      let pU, nU;
      for (UU.enableBlending && (uU.enableBlending = UU.enableBlending), UU.blendingSpeed && (uU.blendingSpeed = UU.blendingSpeed), nU = 0; nU < UU.keys.length; nU++) {
        const uU = UU.keys[nU];
        let NU, dU, AU;
        switch (FU) {
          case CU.ANIMATIONTYPE_FLOAT:
            pU = uU.values[0], uU.values.length >= 2 && (NU = uU.values[1]), uU.values.length >= 3 && (dU = uU.values[2]), uU.values.length >= 4 && (AU = uU.values[3]);
            break;
          case CU.ANIMATIONTYPE_QUATERNION:
            if (pU = tU.h.FromArray(uU.values), uU.values.length >= 8) {
              const UU = tU.h.FromArray(uU.values.slice(4, 8));
              UU.equals(tU.h.Zero()) || (NU = UU)
            }
            if (uU.values.length >= 12) {
              const UU = tU.h.FromArray(uU.values.slice(8, 12));
              UU.equals(tU.h.Zero()) || (dU = UU)
            }
            uU.values.length >= 13 && (AU = uU.values[12]);
            break;
          case CU.ANIMATIONTYPE_MATRIX:
            pU = tU.e.FromArray(uU.values), uU.values.length >= 17 && (AU = uU.values[16]);
            break;
          case CU.ANIMATIONTYPE_COLOR3:
            pU = aU.c.FromArray(uU.values), uU.values[3] && (NU = aU.c.FromArray(uU.values[3])), uU.values[4] && (dU = aU.c.FromArray(uU.values[4])), uU.values[5] && (AU = uU.values[5]);
            break;
          case CU.ANIMATIONTYPE_COLOR4:
            pU = aU.e.FromArray(uU.values), uU.values[4] && (NU = aU.e.FromArray(uU.values[4])), uU.values[5] && (dU = aU.e.FromArray(uU.values[5])), uU.values[6] && (AU = uU.values[6]);
            break;
          case CU.ANIMATIONTYPE_VECTOR3:
          default:
            pU = tU.p.FromArray(uU.values), uU.values[3] && (NU = tU.p.FromArray(uU.values[3])), uU.values[4] && (dU = tU.p.FromArray(uU.values[4])), uU.values[5] && (AU = uU.values[5])
        }
        const oU = {};
        oU.frame = uU.frame, oU.value = pU, void 0 != NU && (oU.inTangent = NU), void 0 != dU && (oU.outTangent = dU), void 0 != AU && (oU.interpolation = AU), gU.push(oU)
      }
      if (uU.setKeys(gU), UU.Ie)
        for (nU = 0; nU < UU.Ie.length; nU++) pU = UU.Ie[nU], uU.createRange(pU.name, pU.from, pU.to);
      return uU
    }
    async function cU(UU, uU) {
      return await new Promise(((FU, tU) => {
        const aU = new dU.b;
        aU.addEventListener("readystatechange", (() => {
          if (4 == aU.readyState)
            if (200 == aU.status) {
              let uU = JSON.parse(aU.responseText);
              if (uU.animations && (uU = uU.animations), uU.length) {
                const UU = [];
                for (const FU of uU) UU.push(yU(FU));
                FU(UU)
              } else {
                const tU = yU(uU);
                UU && (tU.name = UU), FU(tU)
              }
            } else tU("Unable to load the animation")
        })), aU.open("GET", uU), aU.send()
      }))
    }
    async function zU(UU) {
      const uU = this?.SnippetUrl ?? CU.SnippetUrl;
      return await new Promise(((FU, tU) => {
        const aU = new dU.b;
        aU.addEventListener("readystatechange", (() => {
          if (4 == aU.readyState)
            if (200 == aU.status) {
              const uU = JSON.parse(JSON.parse(aU.responseText).jsonPayload);
              if (uU.animations) {
                const tU = JSON.parse(uU.animations),
                  aU = [];
                for (const uU of tU.animations) {
                  const FU = yU(uU);
                  FU.snippetId = UU, aU.push(FU)
                }
                FU(aU)
              } else {
                const tU = yU(JSON.parse(uU.animation));
                tU.snippetId = UU, FU(tU)
              }
            } else tU("Unable to load the snippet " + UU)
        })), aU.open("GET", uU + "/" + UU.replace(/#/g, "/")), aU.send()
      }))
    }
    CU._UniqueIdGenerator = 0, CU.AllowMatricesInterpolation = !1, CU.AllowMatrixDecomposeForInterpolation = !0, CU.InheritOriginalValueFromActiveAnimations = !1, CU.SnippetUrl = "https://snippet.babylonjs.com", CU.ANIMATIONTYPE_FLOAT = 0, CU.ANIMATIONTYPE_VECTOR3 = 1, CU.ANIMATIONTYPE_QUATERNION = 2, CU.ANIMATIONTYPE_MATRIX = 3, CU.ANIMATIONTYPE_COLOR3 = 4, CU.ANIMATIONTYPE_COLOR4 = 7, CU.ANIMATIONTYPE_VECTOR2 = 5, CU.ANIMATIONTYPE_SIZE = 6, CU.ANIMATIONLOOPMODE_RELATIVE = 0, CU.ANIMATIONLOOPMODE_CYCLE = 1, CU.ANIMATIONLOOPMODE_CONSTANT = 2, CU.ANIMATIONLOOPMODE_YOYO = 4, CU.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const JU = zU;
    let SU = !1;

    function ZU() {
      SU || (SU = !0, CU.Parse = yU, CU.ParseFromFileAsync = cU, CU.ParseFromSnippetAsync = zU, CU.CreateFromSnippetAsync = JU, CU.CreateAnimation = iU, CU.CreateAndStartAnimation = sU, CU.CreateAndStartHierarchyAnimation = GU, CU.CreateMergeAndStartAnimation = PU, CU.MakeAnimationAdditive = vU, CU.TransitionTo = hU, CU.AppendSerializedAnimations = EU, (0, oU.f)("BABYLON.Animation", CU), nU.b._AnimationRangeFactory = (UU, uU, FU) => new pU.d(UU, uU, FU))
    }
  },
  44875: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU
    });
    class tU {
      constructor(UU, uU, FU) {
        this.name = UU, this.from = uU, this.to = FU
      }
      clone() {
        return new tU(this.name, this.from, this.to)
      }
    }
  },
  44914: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU.d,
      h: () => tU.n
    });
    var tU = FU(43903);
    (0, tU.g)()
  },
  44895: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU.h
    });
    var tU = FU(44262);
    (0, tU.e)()
  },
  44883: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU.e
    });
    var tU = FU(44247);
    (0, tU.g)()
  },
  44921: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU.e
    });
    var tU = FU(44183);
    (0, tU.h)()
  },
  44877: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU.e
    });
    var tU = FU(44219);
    (0, tU.c)()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);