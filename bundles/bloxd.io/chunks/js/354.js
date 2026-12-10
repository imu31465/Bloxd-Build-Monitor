export const id = 354;
export const ids = [354];
export const modules = {
  45819: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => XN,
      g: () => CN,
      k: () => TN,
      n: () => hN,
      o: () => dN,
      s: () => jN,
      v: () => BN,
      w: () => LN
    });
    var tN = eN(41256),
      ON = eN(41365),
      VN = eN(41289),
      uN = eN(45821),
      KN = eN(44993),
      HN = eN(44791),
      FN = eN(44816),
      fN = eN(44795),
      rN = eN(41304);
    const dN = Object.freeze(new tN.f(0, 0, 0, 0)),
      LN = Object.freeze(tN.q.Zero()),
      BN = Object.freeze(tN.p.Zero()),
      jN = Object.freeze(HN.c.Zero()),
      TN = Object.freeze(ON.d.Black()),
      hN = Object.freeze(new ON.f(0, 0, 0, 0)),
      RN = {
        key: 0,
        repeatCount: 0,
        nt: 2
      };
    class XN {
      static _PrepareAnimation(NN, nN, eN, VN, uN, KN, FN, fN) {
        let rN;
        if (!isNaN(parseFloat(uN)) && isFinite(uN) ? rN = XN.ANIMATIONTYPE_FLOAT : uN instanceof tN.f ? rN = XN.ANIMATIONTYPE_QUATERNION : uN instanceof tN.q ? rN = XN.ANIMATIONTYPE_VECTOR3 : uN instanceof tN.p ? rN = XN.ANIMATIONTYPE_VECTOR2 : uN instanceof ON.d ? rN = XN.ANIMATIONTYPE_COLOR3 : uN instanceof ON.f ? rN = XN.ANIMATIONTYPE_COLOR4 : uN instanceof HN.c && (rN = XN.ANIMATIONTYPE_SIZE), void 0 == rN) return null;
        const dN = new XN(NN, nN, eN, rN, FN),
          LN = [{
            frame: 0,
            value: uN
          }, {
            frame: VN,
            value: KN
          }];
        return dN.setKeys(LN), void 0 !== fN && dN.setEasingFunction(fN), dN
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const NN of this._runtimeAnimations)
          if (!NN.isStopped()) return !0;
        return !1
      }
      constructor(NN, nN, eN, tN, ON, VN) {
        this.name = NN, this.targetProperty = nN, this.framePerSecond = eN, this.dataType = tN, this.nt = ON, this.enableBlending = VN, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = nN.split("."), this.dataType = tN, this.nt = void 0 === ON ? XN.ANIMATIONLOOPMODE_CYCLE : ON, this.uniqueId = XN._UniqueIdGenerator++
      }
      toString(NN) {
        let nN = "Name: " + this.name + ", property: " + this.targetProperty;
        if (nN += ", datatype: " + ["Float", "AB", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], nN += ", nKeys: " + (this._keys ? this._keys.length : "none"), nN += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), NN) {
          nN += ", Ranges: {";
          let NN = !0;
          for (const eN in this._ranges) NN || (nN += ", "), NN = !1, nN += eN;
          nN += "}"
        }
        return nN
      }
      addEvent(NN) {
        this._events.push(NN), this._events.sort(((NN, nN) => NN.frame - nN.frame))
      }
      removeEvents(NN) {
        for (let nN = 0; nN < this._events.length; nN++) this._events[nN].frame === NN && (this._events.splice(nN, 1), nN--)
      }
      getEvents() {
        return this._events
      }
      createRange(NN, nN, eN) {
        this._ranges[NN] || (this._ranges[NN] = new uN.c(NN, nN, eN))
      }
      deleteRange(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eN = this._ranges[NN];
        if (eN) {
          if (nN) {
            const NN = eN.from,
              nN = eN.to;
            for (let eN = this._keys.length - 1; eN >= 0; eN--) this._keys[eN].frame >= NN && this._keys[eN].frame <= nN && this._keys.splice(eN, 1)
          }
          this._ranges[NN] = null
        }
      }
      getRange(NN) {
        return this._ranges[NN]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let NN = 0;
        for (let nN = 0, eN = this._keys.length; nN < eN; nN++) NN < this._keys[nN].frame && (NN = this._keys[nN].frame);
        return NN
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(NN) {
        this._easingFunction = NN
      }
      floatInterpolateFunction(NN, nN, eN) {
        return (0, VN.Lerp)(NN, nN, eN)
      }
      floatInterpolateFunctionWithTangents(NN, nN, eN, tN, ON) {
        return (0, VN.Hermite)(NN, nN, eN, tN, ON)
      }
      quaternionInterpolateFunction(NN, nN, eN) {
        return tN.f.Slerp(NN, nN, eN)
      }
      quaternionInterpolateFunctionWithTangents(NN, nN, eN, ON, VN) {
        return tN.f.Hermite(NN, nN, eN, ON, VN).normalize()
      }
      vector3InterpolateFunction(NN, nN, eN) {
        return tN.q.Lerp(NN, nN, eN)
      }
      vector3InterpolateFunctionWithTangents(NN, nN, eN, ON, VN) {
        return tN.q.Hermite(NN, nN, eN, ON, VN)
      }
      vector2InterpolateFunction(NN, nN, eN) {
        return tN.p.Lerp(NN, nN, eN)
      }
      vector2InterpolateFunctionWithTangents(NN, nN, eN, ON, VN) {
        return tN.p.Hermite(NN, nN, eN, ON, VN)
      }
      sizeInterpolateFunction(NN, nN, eN) {
        return HN.c.Lerp(NN, nN, eN)
      }
      color3InterpolateFunction(NN, nN, eN) {
        return ON.d.Lerp(NN, nN, eN)
      }
      color3InterpolateFunctionWithTangents(NN, nN, eN, tN, VN) {
        return ON.d.Hermite(NN, nN, eN, tN, VN)
      }
      color4InterpolateFunction(NN, nN, eN) {
        return ON.f.Lerp(NN, nN, eN)
      }
      color4InterpolateFunctionWithTangents(NN, nN, eN, tN, VN) {
        return ON.f.Hermite(NN, nN, eN, tN, VN)
      }
      _getKeyValue(NN) {
        return "function" === typeof NN ? NN() : NN
      }
      evaluate(NN) {
        return RN.key = 0, this._interpolate(NN, RN)
      }
      _interpolate(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (nN.nt === XN.ANIMATIONLOOPMODE_CONSTANT && nN.repeatCount > 0) return nN.highLimitValue.clone ? nN.highLimitValue.clone() : nN.highLimitValue;
        const tN = this._keys;
        let ON;
        if (this._coreAnimation) ON = this._coreAnimation._key;
        else {
          const VN = tN.length;
          for (ON = nN.key; ON >= 0 && NN < tN[ON].frame;) --ON;
          for (; ON + 1 <= VN - 1 && NN >= tN[ON + 1].frame;) ++ON;
          if (nN.key = ON, ON < 0) return eN ? void 0 : this._getKeyValue(tN[0].value);
          if (ON + 1 > VN - 1) return eN ? void 0 : this._getKeyValue(tN[VN - 1].value);
          this._key = ON
        }
        const VN = tN[ON],
          uN = tN[ON + 1];
        if (eN && (NN === VN.frame || NN === uN.frame)) return;
        const KN = this._getKeyValue(VN.value),
          HN = this._getKeyValue(uN.value);
        if (1 === VN.interpolation) return uN.frame > NN ? KN : HN;
        const FN = void 0 !== VN.outTangent && void 0 !== uN.inTangent,
          fN = uN.frame - VN.frame;
        let rN = (NN - VN.frame) / fN;
        const RN = VN.easingFunction || this.getEasingFunction();
        switch (RN && (rN = RN.ease(rN)), this.dataType) {
          case XN.ANIMATIONTYPE_FLOAT: {
            const NN = FN ? this.floatInterpolateFunctionWithTangents(KN, VN.outTangent * fN, HN, uN.inTangent * fN, rN) : this.floatInterpolateFunction(KN, HN, rN);
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return NN;
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (nN.offsetValue ?? 0) * nN.repeatCount + NN
            }
            break
          }
          case XN.ANIMATIONTYPE_QUATERNION: {
            const NN = FN ? this.quaternionInterpolateFunctionWithTangents(KN, VN.outTangent.scale(fN), HN, uN.inTangent.scale(fN), rN) : this.quaternionInterpolateFunction(KN, HN, rN);
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return NN;
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return NN.addInPlace((nN.offsetValue || dN).scale(nN.repeatCount))
            }
            return NN
          }
          case XN.ANIMATIONTYPE_VECTOR3: {
            const NN = FN ? this.vector3InterpolateFunctionWithTangents(KN, VN.outTangent.scale(fN), HN, uN.inTangent.scale(fN), rN) : this.vector3InterpolateFunction(KN, HN, rN);
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return NN;
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return NN.add((nN.offsetValue || LN).scale(nN.repeatCount))
            }
            break
          }
          case XN.ANIMATIONTYPE_VECTOR2: {
            const NN = FN ? this.vector2InterpolateFunctionWithTangents(KN, VN.outTangent.scale(fN), HN, uN.inTangent.scale(fN), rN) : this.vector2InterpolateFunction(KN, HN, rN);
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return NN;
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return NN.add((nN.offsetValue || BN).scale(nN.repeatCount))
            }
            break
          }
          case XN.ANIMATIONTYPE_SIZE:
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(KN, HN, rN);
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(KN, HN, rN).add((nN.offsetValue || jN).scale(nN.repeatCount))
            }
            break;
          case XN.ANIMATIONTYPE_COLOR3: {
            const NN = FN ? this.color3InterpolateFunctionWithTangents(KN, VN.outTangent.scale(fN), HN, uN.inTangent.scale(fN), rN) : this.color3InterpolateFunction(KN, HN, rN);
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return NN;
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return NN.add((nN.offsetValue || TN).scale(nN.repeatCount))
            }
            break
          }
          case XN.ANIMATIONTYPE_COLOR4: {
            const NN = FN ? this.color4InterpolateFunctionWithTangents(KN, VN.outTangent.scale(fN), HN, uN.inTangent.scale(fN), rN) : this.color4InterpolateFunction(KN, HN, rN);
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return NN;
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return NN.add((nN.offsetValue || hN).scale(nN.repeatCount))
            }
            break
          }
          case XN.ANIMATIONTYPE_MATRIX:
            switch (nN.nt) {
              case XN.ANIMATIONLOOPMODE_CYCLE:
              case XN.ANIMATIONLOOPMODE_CONSTANT:
              case XN.ANIMATIONLOOPMODE_YOYO:
                return XN.AllowMatricesInterpolation ? this.matrixInterpolateFunction(KN, HN, rN, nN.workValue) : KN;
              case XN.ANIMATIONLOOPMODE_RELATIVE:
              case XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return KN
            }
        }
        return 0
      }
      matrixInterpolateFunction(NN, nN, eN, ON) {
        return XN.AllowMatrixDecomposeForInterpolation ? ON ? (tN.d.DecomposeLerpToRef(NN, nN, eN, ON), ON) : tN.d.DecomposeLerp(NN, nN, eN) : ON ? (tN.d.LerpToRef(NN, nN, eN, ON), ON) : tN.d.Lerp(NN, nN, eN)
      }
      clone() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = new XN(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.nt);
        if (nN.enableBlending = this.enableBlending, nN.blendingSpeed = this.blendingSpeed, this._keys && nN.setKeys(this._keys, !1, NN), this._ranges) {
          nN._ranges = {};
          for (const NN in this._ranges) {
            const eN = this._ranges[NN];
            eN && (nN._ranges[NN] = eN.clone())
          }
        }
        return nN
      }
      setKeys(NN) {
        let nN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = NN;
        else if (this._keys = NN.slice(0), nN)
          for (let eN = 0; eN < this._keys.length; eN++) {
            const NN = this._keys[eN];
            this._keys[eN] = {
              frame: NN.frame,
              value: NN.value.clone ? NN.value.clone() : NN.value,
              inTangent: NN.inTangent && NN.inTangent.clone ? NN.inTangent.clone() : NN.inTangent,
              outTangent: NN.outTangent && NN.outTangent.clone ? NN.outTangent.clone() : NN.outTangent,
              interpolation: NN.interpolation,
              lockedTangent: NN.lockedTangent,
              easingFunction: NN.easingFunction
            }
          }
      }
      createKeyForFrame(NN) {
        RN.key = 0;
        const nN = this._interpolate(NN, RN, !0);
        if (!nN) return this._keys[RN.key].frame === NN ? RN.key : RN.key + 1;
        const eN = {
          frame: NN,
          value: nN.clone ? nN.clone() : nN
        };
        return this._keys.splice(RN.key + 1, 0, eN), RN.key + 1
      }
      serialize() {
        const NN = {};
        NN.name = this.name, NN.property = this.targetProperty, NN.framePerSecond = this.framePerSecond, NN.dataType = this.dataType, NN.loopBehavior = this.nt, NN.enableBlending = this.enableBlending, NN.blendingSpeed = this.blendingSpeed;
        const nN = this.dataType;
        NN.keys = [];
        const eN = this.getKeys();
        for (let tN = 0; tN < eN.length; tN++) {
          const ON = eN[tN],
            VN = {};
          switch (VN.frame = ON.frame, nN) {
            case XN.ANIMATIONTYPE_FLOAT:
              VN.values = [ON.value], void 0 !== ON.inTangent && VN.values.push(ON.inTangent), void 0 !== ON.outTangent && (void 0 === ON.inTangent && VN.values.push(void 0), VN.values.push(ON.outTangent)), void 0 !== ON.interpolation && (void 0 === ON.inTangent && VN.values.push(void 0), void 0 === ON.outTangent && VN.values.push(void 0), VN.values.push(ON.interpolation));
              break;
            case XN.ANIMATIONTYPE_QUATERNION:
            case XN.ANIMATIONTYPE_MATRIX:
            case XN.ANIMATIONTYPE_VECTOR3:
            case XN.ANIMATIONTYPE_COLOR3:
            case XN.ANIMATIONTYPE_COLOR4:
              VN.values = ON.value.muN(), void 0 != ON.inTangent && VN.values.push(ON.inTangent.muN()), void 0 != ON.outTangent && (void 0 === ON.inTangent && VN.values.push(void 0), VN.values.push(ON.outTangent.muN())), void 0 !== ON.interpolation && (void 0 === ON.inTangent && VN.values.push(void 0), void 0 === ON.outTangent && VN.values.push(void 0), VN.values.push(ON.interpolation))
          }
          NN.keys.push(VN)
        }
        NN.bT = [];
        for (const tN in this._ranges) {
          const nN = this._ranges[tN];
          if (!nN) continue;
          const eN = {};
          eN.name = tN, eN.from = nN.from, eN.to = nN.to, NN.bT.push(eN)
        }
        return NN
      }
      static _UniversalLerp(NN, nN, eN) {
        const tN = NN.constructor;
        return tN.Lerp ? tN.Lerp(NN, nN, eN) : tN.Slerp ? tN.Slerp(NN, nN, eN) : NN.toFixed ? NN * (1 - eN) + eN * nN : nN
      }
    }

    function YN(NN, nN, eN) {
      let ON;
      ON = "object" === typeof nN ? nN : {
        referenceFrame: nN ?? 0,
        range: eN,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let VN = NN;
      ON.cloneOriginalAnimation && (VN = NN.clone(), VN.name = ON.clonedAnimationName || VN.name);
      const uN = VN.getKeys();
      if (!uN.length) return VN;
      const KN = ON.referenceFrame && ON.referenceFrame >= 0 ? ON.referenceFrame : 0;
      let HN = 0;
      const FN = uN[0];
      let fN = uN.length - 1;
      const rN = uN[fN],
        dN = {
          referenceValue: FN.value,
          referencePosition: tN.m.AB[0],
          referenceQuaternion: tN.m.Quaternion[0],
          referenceScaling: tN.m.AB[1],
          keyPosition: tN.m.AB[2],
          keyQuaternion: tN.m.Quaternion[1],
          keyScaling: tN.m.AB[3]
        };
      let LN = FN.frame,
        BN = rN.frame;
      if (ON.range) {
        const NN = VN.getRange(ON.range);
        NN && (LN = NN.from, BN = NN.to)
      } else LN = ON.fromFrame ?? LN, BN = ON.toFrame ?? BN;
      LN !== FN.frame && (HN = VN.createKeyForFrame(LN)), BN !== rN.frame && (fN = VN.createKeyForFrame(BN));
      const jN = VN.getKeys();
      if (1 === jN.length) {
        const NN = VN._getKeyValue(jN[0].value);
        dN.referenceValue = NN.clone ? NN.clone() : NN
      } else if (KN <= FN.frame) {
        const NN = VN._getKeyValue(FN.value);
        dN.referenceValue = NN.clone ? NN.clone() : NN
      } else if (KN >= rN.frame) {
        const NN = VN._getKeyValue(rN.value);
        dN.referenceValue = NN.clone ? NN.clone() : NN
      } else {
        RN.key = 0;
        const NN = VN._interpolate(KN, RN);
        dN.referenceValue = NN.clone ? NN.clone() : NN
      }
      VN.dataType === XN.ANIMATIONTYPE_QUATERNION ? dN.referenceValue.normalize().conjugateInPlace() : VN.dataType === XN.ANIMATIONTYPE_MATRIX && (dN.referenceValue.decompose(dN.referenceScaling, dN.referenceQuaternion, dN.referencePosition), dN.referenceQuaternion.normalize().conjugateInPlace());
      let TN = Number.MAX_VALUE;
      const hN = ON.clipKeys ? [] : null;
      for (let RN = HN; RN <= fN; RN++) {
        let NN = jN[RN];
        if ((hN || ON.cloneOriginalAnimation) && (NN = {
            frame: NN.frame,
            value: NN.value.clone ? NN.value.clone() : NN.value,
            inTangent: NN.inTangent,
            outTangent: NN.outTangent,
            interpolation: NN.interpolation,
            lockedTangent: NN.lockedTangent,
            easingFunction: NN.easingFunction
          }, hN && (TN === Number.MAX_VALUE && (TN = NN.frame), NN.frame -= TN, hN.push(NN))), !RN || VN.dataType === XN.ANIMATIONTYPE_FLOAT || NN.value !== FN.value) switch (VN.dataType) {
          case XN.ANIMATIONTYPE_MATRIX:
            NN.value.decompose(dN.keyScaling, dN.keyQuaternion, dN.keyPosition), dN.keyPosition.IFN(dN.referencePosition), dN.keyScaling.divideInPlace(dN.referenceScaling), dN.referenceQuaternion.multiplyToRef(dN.keyQuaternion, dN.keyQuaternion), tN.d.ComposeToRef(dN.keyScaling, dN.keyQuaternion, dN.keyPosition, NN.value);
            break;
          case XN.ANIMATIONTYPE_QUATERNION:
            dN.referenceValue.multiplyToRef(NN.value, NN.value);
            break;
          case XN.ANIMATIONTYPE_VECTOR2:
          case XN.ANIMATIONTYPE_VECTOR3:
          case XN.ANIMATIONTYPE_COLOR3:
          case XN.ANIMATIONTYPE_COLOR4:
            NN.value.subtractToRef(dN.referenceValue, NN.value);
            break;
          case XN.ANIMATIONTYPE_SIZE:
            NN.value.width -= dN.referenceValue.width, NN.value.height -= dN.referenceValue.height;
            break;
          default:
            NN.value -= dN.referenceValue
        }
      }
      return hN && VN.setKeys(hN, !0), VN
    }

    function gN(NN, nN, eN, tN) {
      const ON = new XN(NN + "Animation", NN, eN, nN, XN.ANIMATIONLOOPMODE_CONSTANT);
      return ON.setEasingFunction(tN), ON
    }

    function JN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
      const rN = XN._PrepareAnimation(NN, eN, tN, ON, VN, uN, KN, HN);
      return rN ? (nN.UW && (fN = nN.UW()), fN ? fN.beginDirectAnimation(nN, [rN], 0, ON, rN.nt !== XN.ANIMATIONLOOPMODE_CONSTANT, 1, FN) : null) : null
    }

    function iN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN, fN) {
      const rN = XN._PrepareAnimation(NN, tN, ON, VN, uN, KN, HN, FN);
      if (!rN) return null;
      return nN.UW().beginDirectHierarchyAnimation(nN, eN, [rN], 0, VN, 1 === rN.nt, 1, fN)
    }

    function wN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
      const fN = XN._PrepareAnimation(NN, eN, tN, ON, VN, uN, KN, HN);
      return fN ? (nN.animations.push(fN), nN.UW().beginAnimation(nN, 0, ON, 1 === fN.nt, 1, FN)) : null
    }

    function ZN(NN, nN, eN, tN, ON, VN, uN) {
      let KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        HN = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        FN = arguments.length > 9 ? arguments[9] : void 0;
      if (uN <= 0) return eN[NN] = nN, KN && KN(), null;
      const fN = ON * (uN / 1e3);
      VN.setKeys(FN ?? [{
        frame: 0,
        value: eN[NN].clone ? eN[NN].clone() : eN[NN]
      }, {
        frame: fN,
        value: nN
      }]), eN.animations || (eN.animations = []), eN.animations.push(VN);
      return tN.beginAnimation(eN, 0, fN, !1, 1, KN ?? void 0, void 0, HN)
    }

    function bN(NN, nN) {
      fN.b.AppendSerializedAnimations(NN, nN)
    }

    function GN(NN) {
      const nN = new XN(NN.name, NN.property, NN.framePerSecond, NN.dataType, NN.loopBehavior),
        eN = NN.dataType,
        VN = [];
      let uN, KN;
      for (NN.enableBlending && (nN.enableBlending = NN.enableBlending), NN.blendingSpeed && (nN.blendingSpeed = NN.blendingSpeed), KN = 0; KN < NN.keys.length; KN++) {
        const nN = NN.keys[KN];
        let HN, FN, fN;
        switch (eN) {
          case XN.ANIMATIONTYPE_FLOAT:
            uN = nN.values[0], nN.values.length >= 2 && (HN = nN.values[1]), nN.values.length >= 3 && (FN = nN.values[2]), nN.values.length >= 4 && (fN = nN.values[3]);
            break;
          case XN.ANIMATIONTYPE_QUATERNION:
            if (uN = tN.f.FromArray(nN.values), nN.values.length >= 8) {
              const NN = tN.f.FromArray(nN.values.slice(4, 8));
              NN.equals(tN.f.Zero()) || (HN = NN)
            }
            if (nN.values.length >= 12) {
              const NN = tN.f.FromArray(nN.values.slice(8, 12));
              NN.equals(tN.f.Zero()) || (FN = NN)
            }
            nN.values.length >= 13 && (fN = nN.values[12]);
            break;
          case XN.ANIMATIONTYPE_MATRIX:
            uN = tN.d.FromArray(nN.values), nN.values.length >= 17 && (fN = nN.values[16]);
            break;
          case XN.ANIMATIONTYPE_COLOR3:
            uN = ON.d.FromArray(nN.values), nN.values[3] && (HN = ON.d.FromArray(nN.values[3])), nN.values[4] && (FN = ON.d.FromArray(nN.values[4])), nN.values[5] && (fN = nN.values[5]);
            break;
          case XN.ANIMATIONTYPE_COLOR4:
            uN = ON.f.FromArray(nN.values), nN.values[4] && (HN = ON.f.FromArray(nN.values[4])), nN.values[5] && (FN = ON.f.FromArray(nN.values[5])), nN.values[6] && (fN = nN.values[6]);
            break;
          case XN.ANIMATIONTYPE_VECTOR3:
          default:
            uN = tN.q.FromArray(nN.values), nN.values[3] && (HN = tN.q.FromArray(nN.values[3])), nN.values[4] && (FN = tN.q.FromArray(nN.values[4])), nN.values[5] && (fN = nN.values[5])
        }
        const rN = {};
        rN.frame = nN.frame, rN.value = uN, void 0 != HN && (rN.inTangent = HN), void 0 != FN && (rN.outTangent = FN), void 0 != fN && (rN.interpolation = fN), VN.push(rN)
      }
      if (nN.setKeys(VN), NN.bT)
        for (KN = 0; KN < NN.bT.length; KN++) uN = NN.bT[KN], nN.createRange(uN.name, uN.from, uN.to);
      return nN
    }
    async function sN(NN, nN) {
      return await new Promise(((eN, tN) => {
        const ON = new FN.b;
        ON.addEventListener("readystatechange", (() => {
          if (4 == ON.readyState)
            if (200 == ON.status) {
              let nN = JSON.parse(ON.responseText);
              if (nN.animations && (nN = nN.animations), nN.length) {
                const NN = [];
                for (const eN of nN) NN.push(GN(eN));
                eN(NN)
              } else {
                const tN = GN(nN);
                NN && (tN.name = NN), eN(tN)
              }
            } else tN("Unable to load the animation")
        })), ON.open("GET", nN), ON.send()
      }))
    }
    async function cN(NN) {
      const nN = this?.SnippetUrl ?? XN.SnippetUrl;
      return await new Promise(((eN, tN) => {
        const ON = new FN.b;
        ON.addEventListener("readystatechange", (() => {
          if (4 == ON.readyState)
            if (200 == ON.status) {
              const nN = JSON.parse(JSON.parse(ON.responseText).jsonPayload);
              if (nN.animations) {
                const tN = JSON.parse(nN.animations),
                  ON = [];
                for (const nN of tN.animations) {
                  const eN = GN(nN);
                  eN.snippetId = NN, ON.push(eN)
                }
                eN(ON)
              } else {
                const tN = GN(JSON.parse(nN.animation));
                tN.snippetId = NN, eN(tN)
              }
            } else tN("Unable to load the snippet " + NN)
        })), ON.open("GET", nN + "/" + NN.replace(/#/g, "/")), ON.send()
      }))
    }
    XN._UniqueIdGenerator = 0, XN.AllowMatricesInterpolation = !1, XN.AllowMatrixDecomposeForInterpolation = !0, XN.InheritOriginalValueFromActiveAnimations = !1, XN.SnippetUrl = "https://snippet.babylonjs.com", XN.ANIMATIONTYPE_FLOAT = 0, XN.ANIMATIONTYPE_VECTOR3 = 1, XN.ANIMATIONTYPE_QUATERNION = 2, XN.ANIMATIONTYPE_MATRIX = 3, XN.ANIMATIONTYPE_COLOR3 = 4, XN.ANIMATIONTYPE_COLOR4 = 7, XN.ANIMATIONTYPE_VECTOR2 = 5, XN.ANIMATIONTYPE_SIZE = 6, XN.ANIMATIONLOOPMODE_RELATIVE = 0, XN.ANIMATIONLOOPMODE_CYCLE = 1, XN.ANIMATIONLOOPMODE_CONSTANT = 2, XN.ANIMATIONLOOPMODE_YOYO = 4, XN.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const oN = cN;
    let yN = !1;

    function CN() {
      yN || (yN = !0, XN.Parse = GN, XN.ParseFromFileAsync = sN, XN.ParseFromSnippetAsync = cN, XN.CreateFromSnippetAsync = oN, XN.CreateAnimation = gN, XN.CreateAndStartAnimation = JN, XN.CreateAndStartHierarchyAnimation = iN, XN.CreateMergeAndStartAnimation = wN, XN.MakeAnimationAdditive = YN, XN.TransitionTo = ZN, XN.AppendSerializedAnimations = bN, (0, rN.e)("BABYLON.Animation", XN), KN.e._AnimationRangeFactory = (NN, nN, eN) => new uN.c(NN, nN, eN))
    }
  },
  45821: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN, eN) {
        this.name = NN, this.from = nN, this.to = eN
      }
      clone() {
        return new tN(this.name, this.from, this.to)
      }
    }
  },
  45878: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN.c,
      d: () => tN.i
    });
    var tN = eN(44917);
    (0, tN.e)()
  },
  45852: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN.d
    });
    var tN = eN(45237);
    (0, tN.b)()
  },
  45836: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN.c
    });
    var tN = eN(45220);
    (0, tN.e)()
  },
  45884: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN.c
    });
    var tN = eN(45169);
    (0, tN.f)()
  },
  45829: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN.f
    });
    var tN = eN(45208);
    (0, tN.b)()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);