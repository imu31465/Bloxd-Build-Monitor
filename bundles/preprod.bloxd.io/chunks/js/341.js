export const id = 341;
export const ids = [341];
export const modules = {
  44704: (II, RI, sI) => {
    sI.d(RI, {
      d: () => kI,
      h: () => LI,
      i: () => XI,
      k: () => wI,
      m: () => cI,
      o: () => qI,
      q: () => JI,
      r: () => zI
    });
    var WI = sI(40244),
      QI = sI(40354),
      TI = sI(40271),
      eI = sI(44709),
      gI = sI(43859),
      MI = sI(43641),
      OI = sI(43675),
      lI = sI(43645),
      AI = sI(40277);
    const cI = Object.freeze(new WI.d(0, 0, 0, 0)),
      zI = Object.freeze(WI.n.Zero()),
      JI = Object.freeze(WI.j.Zero()),
      qI = Object.freeze(MI.b.Zero()),
      XI = Object.freeze(QI.e.Black()),
      wI = Object.freeze(new QI.f(0, 0, 0, 0)),
      EI = {
        key: 0,
        repeatCount: 0,
        iI: 2
      };
    class kI {
      static _PrepareAnimation(II, RI, sI, TI, eI, gI, OI, lI) {
        let AI;
        if (!isNaN(parseFloat(eI)) && isFinite(eI) ? AI = kI.ANIMATIONTYPE_FLOAT : eI instanceof WI.d ? AI = kI.ANIMATIONTYPE_QUATERNION : eI instanceof WI.n ? AI = kI.ANIMATIONTYPE_VECTOR3 : eI instanceof WI.j ? AI = kI.ANIMATIONTYPE_VECTOR2 : eI instanceof QI.e ? AI = kI.ANIMATIONTYPE_COLOR3 : eI instanceof QI.f ? AI = kI.ANIMATIONTYPE_COLOR4 : eI instanceof MI.b && (AI = kI.ANIMATIONTYPE_SIZE), void 0 == AI) return null;
        const cI = new kI(II, RI, sI, AI, OI),
          zI = [{
            frame: 0,
            value: eI
          }, {
            frame: TI,
            value: gI
          }];
        return cI.setKeys(zI), void 0 !== lI && cI.setEasingFunction(lI), cI
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const II of this._runtimeAnimations)
          if (!II.isStopped()) return !0;
        return !1
      }
      constructor(II, RI, sI, WI, QI, TI) {
        this.name = II, this.targetProperty = RI, this.framePerSecond = sI, this.dataType = WI, this.iI = QI, this.enableBlending = TI, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = RI.split("."), this.dataType = WI, this.iI = void 0 === QI ? kI.ANIMATIONLOOPMODE_CYCLE : QI, this.uniqueId = kI._UniqueIdGenerator++
      }
      toString(II) {
        let RI = "Name: " + this.name + ", property: " + this.targetProperty;
        if (RI += ", datatype: " + ["Float", "VJ", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], RI += ", nKeys: " + (this._keys ? this._keys.length : "none"), RI += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), II) {
          RI += ", Ranges: {";
          let II = !0;
          for (const sI in this._ranges) II || (RI += ", "), II = !1, RI += sI;
          RI += "}"
        }
        return RI
      }
      addEvent(II) {
        this._events.push(II), this._events.sort(((II, RI) => II.frame - RI.frame))
      }
      removeEvents(II) {
        for (let RI = 0; RI < this._events.length; RI++) this._events[RI].frame === II && (this._events.splice(RI, 1), RI--)
      }
      getEvents() {
        return this._events
      }
      createRange(II, RI, sI) {
        this._ranges[II] || (this._ranges[II] = new eI.e(II, RI, sI))
      }
      deleteRange(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = this._ranges[II];
        if (sI) {
          if (RI) {
            const II = sI.from,
              RI = sI.to;
            for (let sI = this._keys.length - 1; sI >= 0; sI--) this._keys[sI].frame >= II && this._keys[sI].frame <= RI && this._keys.splice(sI, 1)
          }
          this._ranges[II] = null
        }
      }
      getRange(II) {
        return this._ranges[II]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let II = 0;
        for (let RI = 0, sI = this._keys.length; RI < sI; RI++) II < this._keys[RI].frame && (II = this._keys[RI].frame);
        return II
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(II) {
        this._easingFunction = II
      }
      floatInterpolateFunction(II, RI, sI) {
        return (0, TI.Lerp)(II, RI, sI)
      }
      floatInterpolateFunctionWithTangents(II, RI, sI, WI, QI) {
        return (0, TI.Hermite)(II, RI, sI, WI, QI)
      }
      quaternionInterpolateFunction(II, RI, sI) {
        return WI.d.Slerp(II, RI, sI)
      }
      quaternionInterpolateFunctionWithTangents(II, RI, sI, QI, TI) {
        return WI.d.Hermite(II, RI, sI, QI, TI).normalize()
      }
      vector3InterpolateFunction(II, RI, sI) {
        return WI.n.Lerp(II, RI, sI)
      }
      vector3InterpolateFunctionWithTangents(II, RI, sI, QI, TI) {
        return WI.n.Hermite(II, RI, sI, QI, TI)
      }
      vector2InterpolateFunction(II, RI, sI) {
        return WI.j.Lerp(II, RI, sI)
      }
      vector2InterpolateFunctionWithTangents(II, RI, sI, QI, TI) {
        return WI.j.Hermite(II, RI, sI, QI, TI)
      }
      sizeInterpolateFunction(II, RI, sI) {
        return MI.b.Lerp(II, RI, sI)
      }
      color3InterpolateFunction(II, RI, sI) {
        return QI.e.Lerp(II, RI, sI)
      }
      color3InterpolateFunctionWithTangents(II, RI, sI, WI, TI) {
        return QI.e.Hermite(II, RI, sI, WI, TI)
      }
      color4InterpolateFunction(II, RI, sI) {
        return QI.f.Lerp(II, RI, sI)
      }
      color4InterpolateFunctionWithTangents(II, RI, sI, WI, TI) {
        return QI.f.Hermite(II, RI, sI, WI, TI)
      }
      _getKeyValue(II) {
        return "function" === typeof II ? II() : II
      }
      evaluate(II) {
        return EI.key = 0, this._interpolate(II, EI)
      }
      _interpolate(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (RI.iI === kI.ANIMATIONLOOPMODE_CONSTANT && RI.repeatCount > 0) return RI.highLimitValue.clone ? RI.highLimitValue.clone() : RI.highLimitValue;
        const WI = this._keys;
        let QI;
        if (this._coreAnimation) QI = this._coreAnimation._key;
        else {
          const TI = WI.length;
          for (QI = RI.key; QI >= 0 && II < WI[QI].frame;) --QI;
          for (; QI + 1 <= TI - 1 && II >= WI[QI + 1].frame;) ++QI;
          if (RI.key = QI, QI < 0) return sI ? void 0 : this._getKeyValue(WI[0].value);
          if (QI + 1 > TI - 1) return sI ? void 0 : this._getKeyValue(WI[TI - 1].value);
          this._key = QI
        }
        const TI = WI[QI],
          eI = WI[QI + 1];
        if (sI && (II === TI.frame || II === eI.frame)) return;
        const gI = this._getKeyValue(TI.value),
          MI = this._getKeyValue(eI.value);
        if (1 === TI.interpolation) return eI.frame > II ? gI : MI;
        const OI = void 0 !== TI.outTangent && void 0 !== eI.inTangent,
          lI = eI.frame - TI.frame;
        let AI = (II - TI.frame) / lI;
        const EI = TI.easingFunction || this.getEasingFunction();
        switch (EI && (AI = EI.ease(AI)), this.dataType) {
          case kI.ANIMATIONTYPE_FLOAT: {
            const II = OI ? this.floatInterpolateFunctionWithTangents(gI, TI.outTangent * lI, MI, eI.inTangent * lI, AI) : this.floatInterpolateFunction(gI, MI, AI);
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (RI.offsetValue ?? 0) * RI.repeatCount + II
            }
            break
          }
          case kI.ANIMATIONTYPE_QUATERNION: {
            const II = OI ? this.quaternionInterpolateFunctionWithTangents(gI, TI.outTangent.scale(lI), MI, eI.inTangent.scale(lI), AI) : this.quaternionInterpolateFunction(gI, MI, AI);
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.addInPlace((RI.offsetValue || cI).scale(RI.repeatCount))
            }
            return II
          }
          case kI.ANIMATIONTYPE_VECTOR3: {
            const II = OI ? this.vector3InterpolateFunctionWithTangents(gI, TI.outTangent.scale(lI), MI, eI.inTangent.scale(lI), AI) : this.vector3InterpolateFunction(gI, MI, AI);
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((RI.offsetValue || zI).scale(RI.repeatCount))
            }
            break
          }
          case kI.ANIMATIONTYPE_VECTOR2: {
            const II = OI ? this.vector2InterpolateFunctionWithTangents(gI, TI.outTangent.scale(lI), MI, eI.inTangent.scale(lI), AI) : this.vector2InterpolateFunction(gI, MI, AI);
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((RI.offsetValue || JI).scale(RI.repeatCount))
            }
            break
          }
          case kI.ANIMATIONTYPE_SIZE:
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(gI, MI, AI);
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(gI, MI, AI).add((RI.offsetValue || qI).scale(RI.repeatCount))
            }
            break;
          case kI.ANIMATIONTYPE_COLOR3: {
            const II = OI ? this.color3InterpolateFunctionWithTangents(gI, TI.outTangent.scale(lI), MI, eI.inTangent.scale(lI), AI) : this.color3InterpolateFunction(gI, MI, AI);
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((RI.offsetValue || XI).scale(RI.repeatCount))
            }
            break
          }
          case kI.ANIMATIONTYPE_COLOR4: {
            const II = OI ? this.color4InterpolateFunctionWithTangents(gI, TI.outTangent.scale(lI), MI, eI.inTangent.scale(lI), AI) : this.color4InterpolateFunction(gI, MI, AI);
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return II;
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return II.add((RI.offsetValue || wI).scale(RI.repeatCount))
            }
            break
          }
          case kI.ANIMATIONTYPE_MATRIX:
            switch (RI.iI) {
              case kI.ANIMATIONLOOPMODE_CYCLE:
              case kI.ANIMATIONLOOPMODE_CONSTANT:
              case kI.ANIMATIONLOOPMODE_YOYO:
                return kI.AllowMatricesInterpolation ? this.matrixInterpolateFunction(gI, MI, AI, RI.workValue) : gI;
              case kI.ANIMATIONLOOPMODE_RELATIVE:
              case kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return gI
            }
        }
        return 0
      }
      matrixInterpolateFunction(II, RI, sI, QI) {
        return kI.AllowMatrixDecomposeForInterpolation ? QI ? (WI.c.DecomposeLerpToRef(II, RI, sI, QI), QI) : WI.c.DecomposeLerp(II, RI, sI) : QI ? (WI.c.LerpToRef(II, RI, sI, QI), QI) : WI.c.Lerp(II, RI, sI)
      }
      clone() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = new kI(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.iI);
        if (RI.enableBlending = this.enableBlending, RI.blendingSpeed = this.blendingSpeed, this._keys && RI.setKeys(this._keys, !1, II), this._ranges) {
          RI._ranges = {};
          for (const II in this._ranges) {
            const sI = this._ranges[II];
            sI && (RI._ranges[II] = sI.clone())
          }
        }
        return RI
      }
      setKeys(II) {
        let RI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = II;
        else if (this._keys = II.slice(0), RI)
          for (let sI = 0; sI < this._keys.length; sI++) {
            const II = this._keys[sI];
            this._keys[sI] = {
              frame: II.frame,
              value: II.value.clone ? II.value.clone() : II.value,
              inTangent: II.inTangent && II.inTangent.clone ? II.inTangent.clone() : II.inTangent,
              outTangent: II.outTangent && II.outTangent.clone ? II.outTangent.clone() : II.outTangent,
              interpolation: II.interpolation,
              lockedTangent: II.lockedTangent,
              easingFunction: II.easingFunction
            }
          }
      }
      createKeyForFrame(II) {
        EI.key = 0;
        const RI = this._interpolate(II, EI, !0);
        if (!RI) return this._keys[EI.key].frame === II ? EI.key : EI.key + 1;
        const sI = {
          frame: II,
          value: RI.clone ? RI.clone() : RI
        };
        return this._keys.splice(EI.key + 1, 0, sI), EI.key + 1
      }
      serialize() {
        const II = {};
        II.name = this.name, II.property = this.targetProperty, II.framePerSecond = this.framePerSecond, II.dataType = this.dataType, II.loopBehavior = this.iI, II.enableBlending = this.enableBlending, II.blendingSpeed = this.blendingSpeed;
        const RI = this.dataType;
        II.keys = [];
        const sI = this.getKeys();
        for (let WI = 0; WI < sI.length; WI++) {
          const QI = sI[WI],
            TI = {};
          switch (TI.frame = QI.frame, RI) {
            case kI.ANIMATIONTYPE_FLOAT:
              TI.values = [QI.value], void 0 !== QI.inTangent && TI.values.push(QI.inTangent), void 0 !== QI.outTangent && (void 0 === QI.inTangent && TI.values.push(void 0), TI.values.push(QI.outTangent)), void 0 !== QI.interpolation && (void 0 === QI.inTangent && TI.values.push(void 0), void 0 === QI.outTangent && TI.values.push(void 0), TI.values.push(QI.interpolation));
              break;
            case kI.ANIMATIONTYPE_QUATERNION:
            case kI.ANIMATIONTYPE_MATRIX:
            case kI.ANIMATIONTYPE_VECTOR3:
            case kI.ANIMATIONTYPE_COLOR3:
            case kI.ANIMATIONTYPE_COLOR4:
              TI.values = QI.value.AeI(), void 0 != QI.inTangent && TI.values.push(QI.inTangent.AeI()), void 0 != QI.outTangent && (void 0 === QI.inTangent && TI.values.push(void 0), TI.values.push(QI.outTangent.AeI())), void 0 !== QI.interpolation && (void 0 === QI.inTangent && TI.values.push(void 0), void 0 === QI.outTangent && TI.values.push(void 0), TI.values.push(QI.interpolation))
          }
          II.keys.push(TI)
        }
        II.AX = [];
        for (const WI in this._ranges) {
          const RI = this._ranges[WI];
          if (!RI) continue;
          const sI = {};
          sI.name = WI, sI.from = RI.from, sI.to = RI.to, II.AX.push(sI)
        }
        return II
      }
      static _UniversalLerp(II, RI, sI) {
        const WI = II.constructor;
        return WI.Lerp ? WI.Lerp(II, RI, sI) : WI.Slerp ? WI.Slerp(II, RI, sI) : II.toFixed ? II * (1 - sI) + sI * RI : RI
      }
    }

    function bI(II, RI, sI) {
      let QI;
      QI = "object" === typeof RI ? RI : {
        referenceFrame: RI ?? 0,
        range: sI,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let TI = II;
      QI.cloneOriginalAnimation && (TI = II.clone(), TI.name = QI.clonedAnimationName || TI.name);
      const eI = TI.getKeys();
      if (!eI.length) return TI;
      const gI = QI.referenceFrame && QI.referenceFrame >= 0 ? QI.referenceFrame : 0;
      let MI = 0;
      const OI = eI[0];
      let lI = eI.length - 1;
      const AI = eI[lI],
        cI = {
          referenceValue: OI.value,
          referencePosition: WI.i.VJ[0],
          referenceQuaternion: WI.i.Quaternion[0],
          referenceScaling: WI.i.VJ[1],
          keyPosition: WI.i.VJ[2],
          keyQuaternion: WI.i.Quaternion[1],
          keyScaling: WI.i.VJ[3]
        };
      let zI = OI.frame,
        JI = AI.frame;
      if (QI.range) {
        const II = TI.getRange(QI.range);
        II && (zI = II.from, JI = II.to)
      } else zI = QI.fromFrame ?? zI, JI = QI.toFrame ?? JI;
      zI !== OI.frame && (MI = TI.createKeyForFrame(zI)), JI !== AI.frame && (lI = TI.createKeyForFrame(JI));
      const qI = TI.getKeys();
      if (1 === qI.length) {
        const II = TI._getKeyValue(qI[0].value);
        cI.referenceValue = II.clone ? II.clone() : II
      } else if (gI <= OI.frame) {
        const II = TI._getKeyValue(OI.value);
        cI.referenceValue = II.clone ? II.clone() : II
      } else if (gI >= AI.frame) {
        const II = TI._getKeyValue(AI.value);
        cI.referenceValue = II.clone ? II.clone() : II
      } else {
        EI.key = 0;
        const II = TI._interpolate(gI, EI);
        cI.referenceValue = II.clone ? II.clone() : II
      }
      TI.dataType === kI.ANIMATIONTYPE_QUATERNION ? cI.referenceValue.normalize().conjugateInPlace() : TI.dataType === kI.ANIMATIONTYPE_MATRIX && (cI.referenceValue.decompose(cI.referenceScaling, cI.referenceQuaternion, cI.referencePosition), cI.referenceQuaternion.normalize().conjugateInPlace());
      let XI = Number.MAX_VALUE;
      const wI = QI.clipKeys ? [] : null;
      for (let EI = MI; EI <= lI; EI++) {
        let II = qI[EI];
        if ((wI || QI.cloneOriginalAnimation) && (II = {
            frame: II.frame,
            value: II.value.clone ? II.value.clone() : II.value,
            inTangent: II.inTangent,
            outTangent: II.outTangent,
            interpolation: II.interpolation,
            lockedTangent: II.lockedTangent,
            easingFunction: II.easingFunction
          }, wI && (XI === Number.MAX_VALUE && (XI = II.frame), II.frame -= XI, wI.push(II))), !EI || TI.dataType === kI.ANIMATIONTYPE_FLOAT || II.value !== OI.value) switch (TI.dataType) {
          case kI.ANIMATIONTYPE_MATRIX:
            II.value.decompose(cI.keyScaling, cI.keyQuaternion, cI.keyPosition), cI.keyPosition.MOI(cI.referencePosition), cI.keyScaling.divideInPlace(cI.referenceScaling), cI.referenceQuaternion.multiplyToRef(cI.keyQuaternion, cI.keyQuaternion), WI.c.ComposeToRef(cI.keyScaling, cI.keyQuaternion, cI.keyPosition, II.value);
            break;
          case kI.ANIMATIONTYPE_QUATERNION:
            cI.referenceValue.multiplyToRef(II.value, II.value);
            break;
          case kI.ANIMATIONTYPE_VECTOR2:
          case kI.ANIMATIONTYPE_VECTOR3:
          case kI.ANIMATIONTYPE_COLOR3:
          case kI.ANIMATIONTYPE_COLOR4:
            II.value.subtractToRef(cI.referenceValue, II.value);
            break;
          case kI.ANIMATIONTYPE_SIZE:
            II.value.width -= cI.referenceValue.width, II.value.height -= cI.referenceValue.height;
            break;
          default:
            II.value -= cI.referenceValue
        }
      }
      return wI && TI.setKeys(wI, !0), TI
    }

    function xI(II, RI, sI, WI) {
      const QI = new kI(II + "Animation", II, sI, RI, kI.ANIMATIONLOOPMODE_CONSTANT);
      return QI.setEasingFunction(WI), QI
    }

    function SI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
      const AI = kI._PrepareAnimation(II, sI, WI, QI, TI, eI, gI, MI);
      return AI ? (RI.rU && (lI = RI.rU()), lI ? lI.beginDirectAnimation(RI, [AI], 0, QI, AI.iI !== kI.ANIMATIONLOOPMODE_CONSTANT, 1, OI) : null) : null
    }

    function HI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI, lI) {
      const AI = kI._PrepareAnimation(II, WI, QI, TI, eI, gI, MI, OI);
      if (!AI) return null;
      return RI.rU().beginDirectHierarchyAnimation(RI, sI, [AI], 0, TI, 1 === AI.iI, 1, lI)
    }

    function pI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
      const lI = kI._PrepareAnimation(II, sI, WI, QI, TI, eI, gI, MI);
      return lI ? (RI.animations.push(lI), RI.rU().beginAnimation(RI, 0, QI, 1 === lI.iI, 1, OI)) : null
    }

    function vI(II, RI, sI, WI, QI, TI, eI) {
      let gI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        MI = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        OI = arguments.length > 9 ? arguments[9] : void 0;
      if (eI <= 0) return sI[II] = RI, gI && gI(), null;
      const lI = QI * (eI / 1e3);
      TI.setKeys(OI ?? [{
        frame: 0,
        value: sI[II].clone ? sI[II].clone() : sI[II]
      }, {
        frame: lI,
        value: RI
      }]), sI.animations || (sI.animations = []), sI.animations.push(TI);
      return WI.beginAnimation(sI, 0, lI, !1, 1, gI ?? void 0, void 0, MI)
    }

    function KI(II, RI) {
      lI.c.AppendSerializedAnimations(II, RI)
    }

    function rI(II) {
      const RI = new kI(II.name, II.property, II.framePerSecond, II.dataType, II.loopBehavior),
        sI = II.dataType,
        TI = [];
      let eI, gI;
      for (II.enableBlending && (RI.enableBlending = II.enableBlending), II.blendingSpeed && (RI.blendingSpeed = II.blendingSpeed), gI = 0; gI < II.keys.length; gI++) {
        const RI = II.keys[gI];
        let MI, OI, lI;
        switch (sI) {
          case kI.ANIMATIONTYPE_FLOAT:
            eI = RI.values[0], RI.values.length >= 2 && (MI = RI.values[1]), RI.values.length >= 3 && (OI = RI.values[2]), RI.values.length >= 4 && (lI = RI.values[3]);
            break;
          case kI.ANIMATIONTYPE_QUATERNION:
            if (eI = WI.d.FromArray(RI.values), RI.values.length >= 8) {
              const II = WI.d.FromArray(RI.values.slice(4, 8));
              II.equals(WI.d.Zero()) || (MI = II)
            }
            if (RI.values.length >= 12) {
              const II = WI.d.FromArray(RI.values.slice(8, 12));
              II.equals(WI.d.Zero()) || (OI = II)
            }
            RI.values.length >= 13 && (lI = RI.values[12]);
            break;
          case kI.ANIMATIONTYPE_MATRIX:
            eI = WI.c.FromArray(RI.values), RI.values.length >= 17 && (lI = RI.values[16]);
            break;
          case kI.ANIMATIONTYPE_COLOR3:
            eI = QI.e.FromArray(RI.values), RI.values[3] && (MI = QI.e.FromArray(RI.values[3])), RI.values[4] && (OI = QI.e.FromArray(RI.values[4])), RI.values[5] && (lI = RI.values[5]);
            break;
          case kI.ANIMATIONTYPE_COLOR4:
            eI = QI.f.FromArray(RI.values), RI.values[4] && (MI = QI.f.FromArray(RI.values[4])), RI.values[5] && (OI = QI.f.FromArray(RI.values[5])), RI.values[6] && (lI = RI.values[6]);
            break;
          case kI.ANIMATIONTYPE_VECTOR3:
          default:
            eI = WI.n.FromArray(RI.values), RI.values[3] && (MI = WI.n.FromArray(RI.values[3])), RI.values[4] && (OI = WI.n.FromArray(RI.values[4])), RI.values[5] && (lI = RI.values[5])
        }
        const AI = {};
        AI.frame = RI.frame, AI.value = eI, void 0 != MI && (AI.inTangent = MI), void 0 != OI && (AI.outTangent = OI), void 0 != lI && (AI.interpolation = lI), TI.push(AI)
      }
      if (RI.setKeys(TI), II.AX)
        for (gI = 0; gI < II.AX.length; gI++) eI = II.AX[gI], RI.createRange(eI.name, eI.from, eI.to);
      return RI
    }
    async function dI(II, RI) {
      return await new Promise(((sI, WI) => {
        const QI = new OI.c;
        QI.addEventListener("readystatechange", (() => {
          if (4 == QI.readyState)
            if (200 == QI.status) {
              let RI = JSON.parse(QI.responseText);
              if (RI.animations && (RI = RI.animations), RI.length) {
                const II = [];
                for (const sI of RI) II.push(rI(sI));
                sI(II)
              } else {
                const WI = rI(RI);
                II && (WI.name = II), sI(WI)
              }
            } else WI("Unable to load the animation")
        })), QI.open("GET", RI), QI.send()
      }))
    }
    async function jI(II) {
      const RI = this?.SnippetUrl ?? kI.SnippetUrl;
      return await new Promise(((sI, WI) => {
        const QI = new OI.c;
        QI.addEventListener("readystatechange", (() => {
          if (4 == QI.readyState)
            if (200 == QI.status) {
              const RI = JSON.parse(JSON.parse(QI.responseText).jsonPayload);
              if (RI.animations) {
                const WI = JSON.parse(RI.animations),
                  QI = [];
                for (const RI of WI.animations) {
                  const sI = rI(RI);
                  sI.snippetId = II, QI.push(sI)
                }
                sI(QI)
              } else {
                const WI = rI(JSON.parse(RI.animation));
                WI.snippetId = II, sI(WI)
              }
            } else WI("Unable to load the snippet " + II)
        })), QI.open("GET", RI + "/" + II.replace(/#/g, "/")), QI.send()
      }))
    }
    kI._UniqueIdGenerator = 0, kI.AllowMatricesInterpolation = !1, kI.AllowMatrixDecomposeForInterpolation = !0, kI.InheritOriginalValueFromActiveAnimations = !1, kI.SnippetUrl = "https://snippet.babylonjs.com", kI.ANIMATIONTYPE_FLOAT = 0, kI.ANIMATIONTYPE_VECTOR3 = 1, kI.ANIMATIONTYPE_QUATERNION = 2, kI.ANIMATIONTYPE_MATRIX = 3, kI.ANIMATIONTYPE_COLOR3 = 4, kI.ANIMATIONTYPE_COLOR4 = 7, kI.ANIMATIONTYPE_VECTOR2 = 5, kI.ANIMATIONTYPE_SIZE = 6, kI.ANIMATIONLOOPMODE_RELATIVE = 0, kI.ANIMATIONLOOPMODE_CYCLE = 1, kI.ANIMATIONLOOPMODE_CONSTANT = 2, kI.ANIMATIONLOOPMODE_YOYO = 4, kI.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const nI = jI;
    let ZI = !1;

    function LI() {
      ZI || (ZI = !0, kI.Parse = rI, kI.ParseFromFileAsync = dI, kI.ParseFromSnippetAsync = jI, kI.CreateFromSnippetAsync = nI, kI.CreateAnimation = xI, kI.CreateAndStartAnimation = SI, kI.CreateAndStartHierarchyAnimation = HI, kI.CreateMergeAndStartAnimation = pI, kI.MakeAnimationAdditive = bI, kI.TransitionTo = vI, kI.AppendSerializedAnimations = KI, (0, AI.e)("BABYLON.Animation", kI), gI.d._AnimationRangeFactory = (II, RI, sI) => new eI.e(II, RI, sI))
    }
  },
  44709: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    class WI {
      constructor(II, RI, sI) {
        this.name = II, this.from = RI, this.to = sI
      }
      clone() {
        return new WI(this.name, this.from, this.to)
      }
    }
  },
  44778: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.c,
      g: () => WI.i
    });
    var WI = sI(43774);
    (0, WI.d)()
  },
  44751: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.d
    });
    var WI = sI(44123);
    (0, WI.c)()
  },
  44729: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI.c
    });
    var WI = sI(44112);
    (0, WI.f)()
  },
  44786: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.d
    });
    var WI = sI(44045);
    (0, WI.f)()
  },
  44713: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.g
    });
    var WI = sI(44092);
    (0, WI.c)()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);