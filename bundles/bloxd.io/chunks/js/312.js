export const id = 312;
export const ids = [312];
export const modules = {
  43110: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => TX,
      f: () => FX,
      i: () => eX,
      m: () => bX,
      p: () => hX,
      r: () => NX,
      t: () => GX,
      x: () => PX
    });
    var fX = CX(38547),
      aX = CX(38664),
      nX = CX(38584),
      AX = CX(43117),
      oX = CX(42184),
      iX = CX(41986),
      LX = CX(42025),
      cX = CX(41994),
      dX = CX(38593);
    const hX = Object.freeze(new fX.f(0, 0, 0, 0)),
      PX = Object.freeze(fX.r.Zero()),
      GX = Object.freeze(fX.n.Zero()),
      NX = Object.freeze(iX.e.Zero()),
      eX = Object.freeze(aX.b.Black()),
      bX = Object.freeze(new aX.d(0, 0, 0, 0)),
      QX = {
        key: 0,
        repeatCount: 0,
        TC: 2
      };
    class TX {
      static _PrepareAnimation(XX, RX, CX, nX, AX, oX, LX, cX) {
        let dX;
        if (!isNaN(parseFloat(AX)) && isFinite(AX) ? dX = TX.ANIMATIONTYPE_FLOAT : AX instanceof fX.f ? dX = TX.ANIMATIONTYPE_QUATERNION : AX instanceof fX.r ? dX = TX.ANIMATIONTYPE_VECTOR3 : AX instanceof fX.n ? dX = TX.ANIMATIONTYPE_VECTOR2 : AX instanceof aX.b ? dX = TX.ANIMATIONTYPE_COLOR3 : AX instanceof aX.d ? dX = TX.ANIMATIONTYPE_COLOR4 : AX instanceof iX.e && (dX = TX.ANIMATIONTYPE_SIZE), void 0 == dX) return null;
        const hX = new TX(XX, RX, CX, dX, LX),
          PX = [{
            frame: 0,
            value: AX
          }, {
            frame: nX,
            value: oX
          }];
        return hX.setKeys(PX), void 0 !== cX && hX.setEasingFunction(cX), hX
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const XX of this._runtimeAnimations)
          if (!XX.isStopped()) return !0;
        return !1
      }
      constructor(XX, RX, CX, fX, aX, nX) {
        this.name = XX, this.targetProperty = RX, this.framePerSecond = CX, this.dataType = fX, this.TC = aX, this.enableBlending = nX, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = RX.split("."), this.dataType = fX, this.TC = void 0 === aX ? TX.ANIMATIONLOOPMODE_CYCLE : aX, this.uniqueId = TX._UniqueIdGenerator++
      }
      toString(XX) {
        let RX = "Name: " + this.name + ", property: " + this.targetProperty;
        if (RX += ", datatype: " + ["Float", "tG", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], RX += ", nKeys: " + (this._keys ? this._keys.length : "none"), RX += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), XX) {
          RX += ", Ranges: {";
          let XX = !0;
          for (const CX in this._ranges) XX || (RX += ", "), XX = !1, RX += CX;
          RX += "}"
        }
        return RX
      }
      addEvent(XX) {
        this._events.push(XX), this._events.sort(((XX, RX) => XX.frame - RX.frame))
      }
      removeEvents(XX) {
        for (let RX = 0; RX < this._events.length; RX++) this._events[RX].frame === XX && (this._events.splice(RX, 1), RX--)
      }
      getEvents() {
        return this._events
      }
      createRange(XX, RX, CX) {
        this._ranges[XX] || (this._ranges[XX] = new AX.d(XX, RX, CX))
      }
      deleteRange(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const CX = this._ranges[XX];
        if (CX) {
          if (RX) {
            const XX = CX.from,
              RX = CX.to;
            for (let CX = this._keys.length - 1; CX >= 0; CX--) this._keys[CX].frame >= XX && this._keys[CX].frame <= RX && this._keys.splice(CX, 1)
          }
          this._ranges[XX] = null
        }
      }
      getRange(XX) {
        return this._ranges[XX]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let XX = 0;
        for (let RX = 0, CX = this._keys.length; RX < CX; RX++) XX < this._keys[RX].frame && (XX = this._keys[RX].frame);
        return XX
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(XX) {
        this._easingFunction = XX
      }
      floatInterpolateFunction(XX, RX, CX) {
        return (0, nX.Lerp)(XX, RX, CX)
      }
      floatInterpolateFunctionWithTangents(XX, RX, CX, fX, aX) {
        return (0, nX.Hermite)(XX, RX, CX, fX, aX)
      }
      quaternionInterpolateFunction(XX, RX, CX) {
        return fX.f.Slerp(XX, RX, CX)
      }
      quaternionInterpolateFunctionWithTangents(XX, RX, CX, aX, nX) {
        return fX.f.Hermite(XX, RX, CX, aX, nX).normalize()
      }
      vector3InterpolateFunction(XX, RX, CX) {
        return fX.r.Lerp(XX, RX, CX)
      }
      vector3InterpolateFunctionWithTangents(XX, RX, CX, aX, nX) {
        return fX.r.Hermite(XX, RX, CX, aX, nX)
      }
      vector2InterpolateFunction(XX, RX, CX) {
        return fX.n.Lerp(XX, RX, CX)
      }
      vector2InterpolateFunctionWithTangents(XX, RX, CX, aX, nX) {
        return fX.n.Hermite(XX, RX, CX, aX, nX)
      }
      sizeInterpolateFunction(XX, RX, CX) {
        return iX.e.Lerp(XX, RX, CX)
      }
      color3InterpolateFunction(XX, RX, CX) {
        return aX.b.Lerp(XX, RX, CX)
      }
      color3InterpolateFunctionWithTangents(XX, RX, CX, fX, nX) {
        return aX.b.Hermite(XX, RX, CX, fX, nX)
      }
      color4InterpolateFunction(XX, RX, CX) {
        return aX.d.Lerp(XX, RX, CX)
      }
      color4InterpolateFunctionWithTangents(XX, RX, CX, fX, nX) {
        return aX.d.Hermite(XX, RX, CX, fX, nX)
      }
      _getKeyValue(XX) {
        return "function" === typeof XX ? XX() : XX
      }
      evaluate(XX) {
        return QX.key = 0, this._interpolate(XX, QX)
      }
      _interpolate(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (RX.TC === TX.ANIMATIONLOOPMODE_CONSTANT && RX.repeatCount > 0) return RX.highLimitValue.clone ? RX.highLimitValue.clone() : RX.highLimitValue;
        const fX = this._keys;
        let aX;
        if (this._coreAnimation) aX = this._coreAnimation._key;
        else {
          const nX = fX.length;
          for (aX = RX.key; aX >= 0 && XX < fX[aX].frame;) --aX;
          for (; aX + 1 <= nX - 1 && XX >= fX[aX + 1].frame;) ++aX;
          if (RX.key = aX, aX < 0) return CX ? void 0 : this._getKeyValue(fX[0].value);
          if (aX + 1 > nX - 1) return CX ? void 0 : this._getKeyValue(fX[nX - 1].value);
          this._key = aX
        }
        const nX = fX[aX],
          AX = fX[aX + 1];
        if (CX && (XX === nX.frame || XX === AX.frame)) return;
        const oX = this._getKeyValue(nX.value),
          iX = this._getKeyValue(AX.value);
        if (1 === nX.interpolation) return AX.frame > XX ? oX : iX;
        const LX = void 0 !== nX.outTangent && void 0 !== AX.inTangent,
          cX = AX.frame - nX.frame;
        let dX = (XX - nX.frame) / cX;
        const QX = nX.easingFunction || this.getEasingFunction();
        switch (QX && (dX = QX.ease(dX)), this.dataType) {
          case TX.ANIMATIONTYPE_FLOAT: {
            const XX = LX ? this.floatInterpolateFunctionWithTangents(oX, nX.outTangent * cX, iX, AX.inTangent * cX, dX) : this.floatInterpolateFunction(oX, iX, dX);
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return XX;
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (RX.offsetValue ?? 0) * RX.repeatCount + XX
            }
            break
          }
          case TX.ANIMATIONTYPE_QUATERNION: {
            const XX = LX ? this.quaternionInterpolateFunctionWithTangents(oX, nX.outTangent.scale(cX), iX, AX.inTangent.scale(cX), dX) : this.quaternionInterpolateFunction(oX, iX, dX);
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return XX;
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return XX.addInPlace((RX.offsetValue || hX).scale(RX.repeatCount))
            }
            return XX
          }
          case TX.ANIMATIONTYPE_VECTOR3: {
            const XX = LX ? this.vector3InterpolateFunctionWithTangents(oX, nX.outTangent.scale(cX), iX, AX.inTangent.scale(cX), dX) : this.vector3InterpolateFunction(oX, iX, dX);
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return XX;
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return XX.add((RX.offsetValue || PX).scale(RX.repeatCount))
            }
            break
          }
          case TX.ANIMATIONTYPE_VECTOR2: {
            const XX = LX ? this.vector2InterpolateFunctionWithTangents(oX, nX.outTangent.scale(cX), iX, AX.inTangent.scale(cX), dX) : this.vector2InterpolateFunction(oX, iX, dX);
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return XX;
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return XX.add((RX.offsetValue || GX).scale(RX.repeatCount))
            }
            break
          }
          case TX.ANIMATIONTYPE_SIZE:
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(oX, iX, dX);
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(oX, iX, dX).add((RX.offsetValue || NX).scale(RX.repeatCount))
            }
            break;
          case TX.ANIMATIONTYPE_COLOR3: {
            const XX = LX ? this.color3InterpolateFunctionWithTangents(oX, nX.outTangent.scale(cX), iX, AX.inTangent.scale(cX), dX) : this.color3InterpolateFunction(oX, iX, dX);
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return XX;
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return XX.add((RX.offsetValue || eX).scale(RX.repeatCount))
            }
            break
          }
          case TX.ANIMATIONTYPE_COLOR4: {
            const XX = LX ? this.color4InterpolateFunctionWithTangents(oX, nX.outTangent.scale(cX), iX, AX.inTangent.scale(cX), dX) : this.color4InterpolateFunction(oX, iX, dX);
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return XX;
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return XX.add((RX.offsetValue || bX).scale(RX.repeatCount))
            }
            break
          }
          case TX.ANIMATIONTYPE_MATRIX:
            switch (RX.TC) {
              case TX.ANIMATIONLOOPMODE_CYCLE:
              case TX.ANIMATIONLOOPMODE_CONSTANT:
              case TX.ANIMATIONLOOPMODE_YOYO:
                return TX.AllowMatricesInterpolation ? this.matrixInterpolateFunction(oX, iX, dX, RX.workValue) : oX;
              case TX.ANIMATIONLOOPMODE_RELATIVE:
              case TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return oX
            }
        }
        return 0
      }
      matrixInterpolateFunction(XX, RX, CX, aX) {
        return TX.AllowMatrixDecomposeForInterpolation ? aX ? (fX.b.DecomposeLerpToRef(XX, RX, CX, aX), aX) : fX.b.DecomposeLerp(XX, RX, CX) : aX ? (fX.b.LerpToRef(XX, RX, CX, aX), aX) : fX.b.Lerp(XX, RX, CX)
      }
      clone() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = new TX(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.TC);
        if (RX.enableBlending = this.enableBlending, RX.blendingSpeed = this.blendingSpeed, this._keys && RX.setKeys(this._keys, !1, XX), this._ranges) {
          RX._ranges = {};
          for (const XX in this._ranges) {
            const CX = this._ranges[XX];
            CX && (RX._ranges[XX] = CX.clone())
          }
        }
        return RX
      }
      setKeys(XX) {
        let RX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = XX;
        else if (this._keys = XX.slice(0), RX)
          for (let CX = 0; CX < this._keys.length; CX++) {
            const XX = this._keys[CX];
            this._keys[CX] = {
              frame: XX.frame,
              value: XX.value.clone ? XX.value.clone() : XX.value,
              inTangent: XX.inTangent && XX.inTangent.clone ? XX.inTangent.clone() : XX.inTangent,
              outTangent: XX.outTangent && XX.outTangent.clone ? XX.outTangent.clone() : XX.outTangent,
              interpolation: XX.interpolation,
              lockedTangent: XX.lockedTangent,
              easingFunction: XX.easingFunction
            }
          }
      }
      createKeyForFrame(XX) {
        QX.key = 0;
        const RX = this._interpolate(XX, QX, !0);
        if (!RX) return this._keys[QX.key].frame === XX ? QX.key : QX.key + 1;
        const CX = {
          frame: XX,
          value: RX.clone ? RX.clone() : RX
        };
        return this._keys.splice(QX.key + 1, 0, CX), QX.key + 1
      }
      serialize() {
        const XX = {};
        XX.name = this.name, XX.property = this.targetProperty, XX.framePerSecond = this.framePerSecond, XX.dataType = this.dataType, XX.loopBehavior = this.TC, XX.enableBlending = this.enableBlending, XX.blendingSpeed = this.blendingSpeed;
        const RX = this.dataType;
        XX.keys = [];
        const CX = this.getKeys();
        for (let fX = 0; fX < CX.length; fX++) {
          const aX = CX[fX],
            nX = {};
          switch (nX.frame = aX.frame, RX) {
            case TX.ANIMATIONTYPE_FLOAT:
              nX.values = [aX.value], void 0 !== aX.inTangent && nX.values.push(aX.inTangent), void 0 !== aX.outTangent && (void 0 === aX.inTangent && nX.values.push(void 0), nX.values.push(aX.outTangent)), void 0 !== aX.interpolation && (void 0 === aX.inTangent && nX.values.push(void 0), void 0 === aX.outTangent && nX.values.push(void 0), nX.values.push(aX.interpolation));
              break;
            case TX.ANIMATIONTYPE_QUATERNION:
            case TX.ANIMATIONTYPE_MATRIX:
            case TX.ANIMATIONTYPE_VECTOR3:
            case TX.ANIMATIONTYPE_COLOR3:
            case TX.ANIMATIONTYPE_COLOR4:
              nX.values = aX.value.CaX(), void 0 != aX.inTangent && nX.values.push(aX.inTangent.CaX()), void 0 != aX.outTangent && (void 0 === aX.inTangent && nX.values.push(void 0), nX.values.push(aX.outTangent.CaX())), void 0 !== aX.interpolation && (void 0 === aX.inTangent && nX.values.push(void 0), void 0 === aX.outTangent && nX.values.push(void 0), nX.values.push(aX.interpolation))
          }
          XX.keys.push(nX)
        }
        XX.Je = [];
        for (const fX in this._ranges) {
          const RX = this._ranges[fX];
          if (!RX) continue;
          const CX = {};
          CX.name = fX, CX.from = RX.from, CX.to = RX.to, XX.Je.push(CX)
        }
        return XX
      }
      static _UniversalLerp(XX, RX, CX) {
        const fX = XX.constructor;
        return fX.Lerp ? fX.Lerp(XX, RX, CX) : fX.Slerp ? fX.Slerp(XX, RX, CX) : XX.toFixed ? XX * (1 - CX) + CX * RX : RX
      }
    }

    function uX(XX, RX, CX) {
      let aX;
      aX = "object" === typeof RX ? RX : {
        referenceFrame: RX ?? 0,
        range: CX,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let nX = XX;
      aX.cloneOriginalAnimation && (nX = XX.clone(), nX.name = aX.clonedAnimationName || nX.name);
      const AX = nX.getKeys();
      if (!AX.length) return nX;
      const oX = aX.referenceFrame && aX.referenceFrame >= 0 ? aX.referenceFrame : 0;
      let iX = 0;
      const LX = AX[0];
      let cX = AX.length - 1;
      const dX = AX[cX],
        hX = {
          referenceValue: LX.value,
          referencePosition: fX.m.tG[0],
          referenceQuaternion: fX.m.Quaternion[0],
          referenceScaling: fX.m.tG[1],
          keyPosition: fX.m.tG[2],
          keyQuaternion: fX.m.Quaternion[1],
          keyScaling: fX.m.tG[3]
        };
      let PX = LX.frame,
        GX = dX.frame;
      if (aX.range) {
        const XX = nX.getRange(aX.range);
        XX && (PX = XX.from, GX = XX.to)
      } else PX = aX.fromFrame ?? PX, GX = aX.toFrame ?? GX;
      PX !== LX.frame && (iX = nX.createKeyForFrame(PX)), GX !== dX.frame && (cX = nX.createKeyForFrame(GX));
      const NX = nX.getKeys();
      if (1 === NX.length) {
        const XX = nX._getKeyValue(NX[0].value);
        hX.referenceValue = XX.clone ? XX.clone() : XX
      } else if (oX <= LX.frame) {
        const XX = nX._getKeyValue(LX.value);
        hX.referenceValue = XX.clone ? XX.clone() : XX
      } else if (oX >= dX.frame) {
        const XX = nX._getKeyValue(dX.value);
        hX.referenceValue = XX.clone ? XX.clone() : XX
      } else {
        QX.key = 0;
        const XX = nX._interpolate(oX, QX);
        hX.referenceValue = XX.clone ? XX.clone() : XX
      }
      nX.dataType === TX.ANIMATIONTYPE_QUATERNION ? hX.referenceValue.normalize().conjugateInPlace() : nX.dataType === TX.ANIMATIONTYPE_MATRIX && (hX.referenceValue.decompose(hX.referenceScaling, hX.referenceQuaternion, hX.referencePosition), hX.referenceQuaternion.normalize().conjugateInPlace());
      let eX = Number.MAX_VALUE;
      const bX = aX.clipKeys ? [] : null;
      for (let QX = iX; QX <= cX; QX++) {
        let XX = NX[QX];
        if ((bX || aX.cloneOriginalAnimation) && (XX = {
            frame: XX.frame,
            value: XX.value.clone ? XX.value.clone() : XX.value,
            inTangent: XX.inTangent,
            outTangent: XX.outTangent,
            interpolation: XX.interpolation,
            lockedTangent: XX.lockedTangent,
            easingFunction: XX.easingFunction
          }, bX && (eX === Number.MAX_VALUE && (eX = XX.frame), XX.frame -= eX, bX.push(XX))), !QX || nX.dataType === TX.ANIMATIONTYPE_FLOAT || XX.value !== LX.value) switch (nX.dataType) {
          case TX.ANIMATIONTYPE_MATRIX:
            XX.value.decompose(hX.keyScaling, hX.keyQuaternion, hX.keyPosition), hX.keyPosition.QaX(hX.referencePosition), hX.keyScaling.divideInPlace(hX.referenceScaling), hX.referenceQuaternion.multiplyToRef(hX.keyQuaternion, hX.keyQuaternion), fX.b.ComposeToRef(hX.keyScaling, hX.keyQuaternion, hX.keyPosition, XX.value);
            break;
          case TX.ANIMATIONTYPE_QUATERNION:
            hX.referenceValue.multiplyToRef(XX.value, XX.value);
            break;
          case TX.ANIMATIONTYPE_VECTOR2:
          case TX.ANIMATIONTYPE_VECTOR3:
          case TX.ANIMATIONTYPE_COLOR3:
          case TX.ANIMATIONTYPE_COLOR4:
            XX.value.subtractToRef(hX.referenceValue, XX.value);
            break;
          case TX.ANIMATIONTYPE_SIZE:
            XX.value.width -= hX.referenceValue.width, XX.value.height -= hX.referenceValue.height;
            break;
          default:
            XX.value -= hX.referenceValue
        }
      }
      return bX && nX.setKeys(bX, !0), nX
    }

    function jX(XX, RX, CX, fX) {
      const aX = new TX(XX + "Animation", XX, CX, RX, TX.ANIMATIONLOOPMODE_CONSTANT);
      return aX.setEasingFunction(fX), aX
    }

    function SX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
      const dX = TX._PrepareAnimation(XX, CX, fX, aX, nX, AX, oX, iX);
      return dX ? (RX.Bx && (cX = RX.Bx()), cX ? cX.beginDirectAnimation(RX, [dX], 0, aX, dX.TC !== TX.ANIMATIONLOOPMODE_CONSTANT, 1, LX) : null) : null
    }

    function zX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
      const dX = TX._PrepareAnimation(XX, fX, aX, nX, AX, oX, iX, LX);
      if (!dX) return null;
      return RX.Bx().beginDirectHierarchyAnimation(RX, CX, [dX], 0, nX, 1 === dX.TC, 1, cX)
    }

    function WX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
      const cX = TX._PrepareAnimation(XX, CX, fX, aX, nX, AX, oX, iX);
      return cX ? (RX.animations.push(cX), RX.Bx().beginAnimation(RX, 0, aX, 1 === cX.TC, 1, LX)) : null
    }

    function ZX(XX, RX, CX, fX, aX, nX, AX) {
      let oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        iX = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        LX = arguments.length > 9 ? arguments[9] : void 0;
      if (AX <= 0) return CX[XX] = RX, oX && oX(), null;
      const cX = aX * (AX / 1e3);
      nX.setKeys(LX ?? [{
        frame: 0,
        value: CX[XX].clone ? CX[XX].clone() : CX[XX]
      }, {
        frame: cX,
        value: RX
      }]), CX.animations || (CX.animations = []), CX.animations.push(nX);
      return fX.beginAnimation(CX, 0, cX, !1, 1, oX ?? void 0, void 0, iX)
    }

    function JX(XX, RX) {
      cX.d.AppendSerializedAnimations(XX, RX)
    }

    function pX(XX) {
      const RX = new TX(XX.name, XX.property, XX.framePerSecond, XX.dataType, XX.loopBehavior),
        CX = XX.dataType,
        nX = [];
      let AX, oX;
      for (XX.enableBlending && (RX.enableBlending = XX.enableBlending), XX.blendingSpeed && (RX.blendingSpeed = XX.blendingSpeed), oX = 0; oX < XX.keys.length; oX++) {
        const RX = XX.keys[oX];
        let iX, LX, cX;
        switch (CX) {
          case TX.ANIMATIONTYPE_FLOAT:
            AX = RX.values[0], RX.values.length >= 2 && (iX = RX.values[1]), RX.values.length >= 3 && (LX = RX.values[2]), RX.values.length >= 4 && (cX = RX.values[3]);
            break;
          case TX.ANIMATIONTYPE_QUATERNION:
            if (AX = fX.f.FromArray(RX.values), RX.values.length >= 8) {
              const XX = fX.f.FromArray(RX.values.slice(4, 8));
              XX.equals(fX.f.Zero()) || (iX = XX)
            }
            if (RX.values.length >= 12) {
              const XX = fX.f.FromArray(RX.values.slice(8, 12));
              XX.equals(fX.f.Zero()) || (LX = XX)
            }
            RX.values.length >= 13 && (cX = RX.values[12]);
            break;
          case TX.ANIMATIONTYPE_MATRIX:
            AX = fX.b.FromArray(RX.values), RX.values.length >= 17 && (cX = RX.values[16]);
            break;
          case TX.ANIMATIONTYPE_COLOR3:
            AX = aX.b.FromArray(RX.values), RX.values[3] && (iX = aX.b.FromArray(RX.values[3])), RX.values[4] && (LX = aX.b.FromArray(RX.values[4])), RX.values[5] && (cX = RX.values[5]);
            break;
          case TX.ANIMATIONTYPE_COLOR4:
            AX = aX.d.FromArray(RX.values), RX.values[4] && (iX = aX.d.FromArray(RX.values[4])), RX.values[5] && (LX = aX.d.FromArray(RX.values[5])), RX.values[6] && (cX = RX.values[6]);
            break;
          case TX.ANIMATIONTYPE_VECTOR3:
          default:
            AX = fX.r.FromArray(RX.values), RX.values[3] && (iX = fX.r.FromArray(RX.values[3])), RX.values[4] && (LX = fX.r.FromArray(RX.values[4])), RX.values[5] && (cX = RX.values[5])
        }
        const dX = {};
        dX.frame = RX.frame, dX.value = AX, void 0 != iX && (dX.inTangent = iX), void 0 != LX && (dX.outTangent = LX), void 0 != cX && (dX.interpolation = cX), nX.push(dX)
      }
      if (RX.setKeys(nX), XX.Je)
        for (oX = 0; oX < XX.Je.length; oX++) AX = XX.Je[oX], RX.createRange(AX.name, AX.from, AX.to);
      return RX
    }
    async function BX(XX, RX) {
      return await new Promise(((CX, fX) => {
        const aX = new LX.c;
        aX.addEventListener("readystatechange", (() => {
          if (4 == aX.readyState)
            if (200 == aX.status) {
              let RX = JSON.parse(aX.responseText);
              if (RX.animations && (RX = RX.animations), RX.length) {
                const XX = [];
                for (const CX of RX) XX.push(pX(CX));
                CX(XX)
              } else {
                const fX = pX(RX);
                XX && (fX.name = XX), CX(fX)
              }
            } else fX("Unable to load the animation")
        })), aX.open("GET", RX), aX.send()
      }))
    }
    async function VX(XX) {
      const RX = this?.SnippetUrl ?? TX.SnippetUrl;
      return await new Promise(((CX, fX) => {
        const aX = new LX.c;
        aX.addEventListener("readystatechange", (() => {
          if (4 == aX.readyState)
            if (200 == aX.status) {
              const RX = JSON.parse(JSON.parse(aX.responseText).jsonPayload);
              if (RX.animations) {
                const fX = JSON.parse(RX.animations),
                  aX = [];
                for (const RX of fX.animations) {
                  const CX = pX(RX);
                  CX.snippetId = XX, aX.push(CX)
                }
                CX(aX)
              } else {
                const fX = pX(JSON.parse(RX.animation));
                fX.snippetId = XX, CX(fX)
              }
            } else fX("Unable to load the snippet " + XX)
        })), aX.open("GET", RX + "/" + XX.replace(/#/g, "/")), aX.send()
      }))
    }
    TX._UniqueIdGenerator = 0, TX.AllowMatricesInterpolation = !1, TX.AllowMatrixDecomposeForInterpolation = !0, TX.InheritOriginalValueFromActiveAnimations = !1, TX.SnippetUrl = "https://snippet.babylonjs.com", TX.ANIMATIONTYPE_FLOAT = 0, TX.ANIMATIONTYPE_VECTOR3 = 1, TX.ANIMATIONTYPE_QUATERNION = 2, TX.ANIMATIONTYPE_MATRIX = 3, TX.ANIMATIONTYPE_COLOR3 = 4, TX.ANIMATIONTYPE_COLOR4 = 7, TX.ANIMATIONTYPE_VECTOR2 = 5, TX.ANIMATIONTYPE_SIZE = 6, TX.ANIMATIONLOOPMODE_RELATIVE = 0, TX.ANIMATIONLOOPMODE_CYCLE = 1, TX.ANIMATIONLOOPMODE_CONSTANT = 2, TX.ANIMATIONLOOPMODE_YOYO = 4, TX.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const MX = VX;
    let UX = !1;

    function FX() {
      UX || (UX = !0, TX.Parse = pX, TX.ParseFromFileAsync = BX, TX.ParseFromSnippetAsync = VX, TX.CreateFromSnippetAsync = MX, TX.CreateAnimation = jX, TX.CreateAndStartAnimation = SX, TX.CreateAndStartHierarchyAnimation = zX, TX.CreateMergeAndStartAnimation = WX, TX.MakeAnimationAdditive = uX, TX.TransitionTo = ZX, TX.AppendSerializedAnimations = JX, (0, dX.f)("BABYLON.Animation", TX), oX.e._AnimationRangeFactory = (XX, RX, CX) => new AX.d(XX, RX, CX))
    }
  },
  43117: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX) {
        this.name = XX, this.from = RX, this.to = CX
      }
      clone() {
        return new fX(this.name, this.from, this.to)
      }
    }
  },
  43178: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX.c,
      d: () => fX.i
    });
    var fX = CX(42111);
    (0, fX.e)()
  },
  43158: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX.e
    });
    var fX = CX(42447);
    (0, fX.c)()
  },
  43131: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.b
    });
    var fX = CX(42441);
    (0, fX.d)()
  },
  43186: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX.e
    });
    var fX = CX(42381);
    (0, fX.g)()
  },
  43121: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => fX.g
    });
    var fX = CX(42419);
    (0, fX.d)()
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);