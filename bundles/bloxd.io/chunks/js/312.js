export const id = 312;
export const ids = [312];
export const modules = {
  43060: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => jJ,
      c: () => GJ,
      f: () => gJ,
      i: () => pJ,
      l: () => SJ,
      o: () => tJ,
      q: () => CJ,
      s: () => RJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38702),
      nJ = cJ(38615),
      WJ = cJ(43064),
      PJ = cJ(42162),
      xJ = cJ(41963),
      FJ = cJ(41992),
      iJ = cJ(41968),
      hJ = cJ(38627);
    const SJ = Object.freeze(new eJ.f(0, 0, 0, 0)),
      RJ = Object.freeze(eJ.o.Zero()),
      CJ = Object.freeze(eJ.n.Zero()),
      tJ = Object.freeze(xJ.e.Zero()),
      gJ = Object.freeze(sJ.b.Black()),
      pJ = Object.freeze(new sJ.f(0, 0, 0, 0)),
      qJ = {
        key: 0,
        repeatCount: 0,
        gc: 2
      };
    class jJ {
      static _PrepareAnimation(JJ, ZJ, cJ, nJ, WJ, PJ, FJ, iJ) {
        let hJ;
        if (!isNaN(parseFloat(WJ)) && isFinite(WJ) ? hJ = jJ.ANIMATIONTYPE_FLOAT : WJ instanceof eJ.f ? hJ = jJ.ANIMATIONTYPE_QUATERNION : WJ instanceof eJ.o ? hJ = jJ.ANIMATIONTYPE_VECTOR3 : WJ instanceof eJ.n ? hJ = jJ.ANIMATIONTYPE_VECTOR2 : WJ instanceof sJ.b ? hJ = jJ.ANIMATIONTYPE_COLOR3 : WJ instanceof sJ.f ? hJ = jJ.ANIMATIONTYPE_COLOR4 : WJ instanceof xJ.e && (hJ = jJ.ANIMATIONTYPE_SIZE), void 0 == hJ) return null;
        const SJ = new jJ(JJ, ZJ, cJ, hJ, FJ),
          RJ = [{
            frame: 0,
            value: WJ
          }, {
            frame: nJ,
            value: PJ
          }];
        return SJ.setKeys(RJ), void 0 !== iJ && SJ.setEasingFunction(iJ), SJ
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const JJ of this._runtimeAnimations)
          if (!JJ.isStopped()) return !0;
        return !1
      }
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.name = JJ, this.targetProperty = ZJ, this.framePerSecond = cJ, this.dataType = eJ, this.gc = sJ, this.enableBlending = nJ, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = ZJ.split("."), this.dataType = eJ, this.gc = void 0 === sJ ? jJ.ANIMATIONLOOPMODE_CYCLE : sJ, this.uniqueId = jJ._UniqueIdGenerator++
      }
      toString(JJ) {
        let ZJ = "Name: " + this.name + ", property: " + this.targetProperty;
        if (ZJ += ", datatype: " + ["Float", "Jt", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], ZJ += ", nKeys: " + (this._keys ? this._keys.length : "none"), ZJ += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), JJ) {
          ZJ += ", Ranges: {";
          let JJ = !0;
          for (const cJ in this._ranges) JJ || (ZJ += ", "), JJ = !1, ZJ += cJ;
          ZJ += "}"
        }
        return ZJ
      }
      addEvent(JJ) {
        this._events.push(JJ), this._events.sort(((JJ, ZJ) => JJ.frame - ZJ.frame))
      }
      removeEvents(JJ) {
        for (let ZJ = 0; ZJ < this._events.length; ZJ++) this._events[ZJ].frame === JJ && (this._events.splice(ZJ, 1), ZJ--)
      }
      getEvents() {
        return this._events
      }
      createRange(JJ, ZJ, cJ) {
        this._ranges[JJ] || (this._ranges[JJ] = new WJ.e(JJ, ZJ, cJ))
      }
      deleteRange(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const cJ = this._ranges[JJ];
        if (cJ) {
          if (ZJ) {
            const JJ = cJ.from,
              ZJ = cJ.to;
            for (let cJ = this._keys.length - 1; cJ >= 0; cJ--) this._keys[cJ].frame >= JJ && this._keys[cJ].frame <= ZJ && this._keys.splice(cJ, 1)
          }
          this._ranges[JJ] = null
        }
      }
      getRange(JJ) {
        return this._ranges[JJ]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let JJ = 0;
        for (let ZJ = 0, cJ = this._keys.length; ZJ < cJ; ZJ++) JJ < this._keys[ZJ].frame && (JJ = this._keys[ZJ].frame);
        return JJ
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(JJ) {
        this._easingFunction = JJ
      }
      floatInterpolateFunction(JJ, ZJ, cJ) {
        return (0, nJ.Lerp)(JJ, ZJ, cJ)
      }
      floatInterpolateFunctionWithTangents(JJ, ZJ, cJ, eJ, sJ) {
        return (0, nJ.Hermite)(JJ, ZJ, cJ, eJ, sJ)
      }
      quaternionInterpolateFunction(JJ, ZJ, cJ) {
        return eJ.f.Slerp(JJ, ZJ, cJ)
      }
      quaternionInterpolateFunctionWithTangents(JJ, ZJ, cJ, sJ, nJ) {
        return eJ.f.Hermite(JJ, ZJ, cJ, sJ, nJ).normalize()
      }
      vector3InterpolateFunction(JJ, ZJ, cJ) {
        return eJ.o.Lerp(JJ, ZJ, cJ)
      }
      vector3InterpolateFunctionWithTangents(JJ, ZJ, cJ, sJ, nJ) {
        return eJ.o.Hermite(JJ, ZJ, cJ, sJ, nJ)
      }
      vector2InterpolateFunction(JJ, ZJ, cJ) {
        return eJ.n.Lerp(JJ, ZJ, cJ)
      }
      vector2InterpolateFunctionWithTangents(JJ, ZJ, cJ, sJ, nJ) {
        return eJ.n.Hermite(JJ, ZJ, cJ, sJ, nJ)
      }
      sizeInterpolateFunction(JJ, ZJ, cJ) {
        return xJ.e.Lerp(JJ, ZJ, cJ)
      }
      color3InterpolateFunction(JJ, ZJ, cJ) {
        return sJ.b.Lerp(JJ, ZJ, cJ)
      }
      color3InterpolateFunctionWithTangents(JJ, ZJ, cJ, eJ, nJ) {
        return sJ.b.Hermite(JJ, ZJ, cJ, eJ, nJ)
      }
      color4InterpolateFunction(JJ, ZJ, cJ) {
        return sJ.f.Lerp(JJ, ZJ, cJ)
      }
      color4InterpolateFunctionWithTangents(JJ, ZJ, cJ, eJ, nJ) {
        return sJ.f.Hermite(JJ, ZJ, cJ, eJ, nJ)
      }
      _getKeyValue(JJ) {
        return "function" === typeof JJ ? JJ() : JJ
      }
      evaluate(JJ) {
        return qJ.key = 0, this._interpolate(JJ, qJ)
      }
      _interpolate(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (ZJ.gc === jJ.ANIMATIONLOOPMODE_CONSTANT && ZJ.repeatCount > 0) return ZJ.highLimitValue.clone ? ZJ.highLimitValue.clone() : ZJ.highLimitValue;
        const eJ = this._keys;
        let sJ;
        if (this._coreAnimation) sJ = this._coreAnimation._key;
        else {
          const nJ = eJ.length;
          for (sJ = ZJ.key; sJ >= 0 && JJ < eJ[sJ].frame;) --sJ;
          for (; sJ + 1 <= nJ - 1 && JJ >= eJ[sJ + 1].frame;) ++sJ;
          if (ZJ.key = sJ, sJ < 0) return cJ ? void 0 : this._getKeyValue(eJ[0].value);
          if (sJ + 1 > nJ - 1) return cJ ? void 0 : this._getKeyValue(eJ[nJ - 1].value);
          this._key = sJ
        }
        const nJ = eJ[sJ],
          WJ = eJ[sJ + 1];
        if (cJ && (JJ === nJ.frame || JJ === WJ.frame)) return;
        const PJ = this._getKeyValue(nJ.value),
          xJ = this._getKeyValue(WJ.value);
        if (1 === nJ.interpolation) return WJ.frame > JJ ? PJ : xJ;
        const FJ = void 0 !== nJ.outTangent && void 0 !== WJ.inTangent,
          iJ = WJ.frame - nJ.frame;
        let hJ = (JJ - nJ.frame) / iJ;
        const qJ = nJ.easingFunction || this.getEasingFunction();
        switch (qJ && (hJ = qJ.ease(hJ)), this.dataType) {
          case jJ.ANIMATIONTYPE_FLOAT: {
            const JJ = FJ ? this.floatInterpolateFunctionWithTangents(PJ, nJ.outTangent * iJ, xJ, WJ.inTangent * iJ, hJ) : this.floatInterpolateFunction(PJ, xJ, hJ);
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return JJ;
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (ZJ.offsetValue ?? 0) * ZJ.repeatCount + JJ
            }
            break
          }
          case jJ.ANIMATIONTYPE_QUATERNION: {
            const JJ = FJ ? this.quaternionInterpolateFunctionWithTangents(PJ, nJ.outTangent.scale(iJ), xJ, WJ.inTangent.scale(iJ), hJ) : this.quaternionInterpolateFunction(PJ, xJ, hJ);
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return JJ;
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return JJ.addInPlace((ZJ.offsetValue || SJ).scale(ZJ.repeatCount))
            }
            return JJ
          }
          case jJ.ANIMATIONTYPE_VECTOR3: {
            const JJ = FJ ? this.vector3InterpolateFunctionWithTangents(PJ, nJ.outTangent.scale(iJ), xJ, WJ.inTangent.scale(iJ), hJ) : this.vector3InterpolateFunction(PJ, xJ, hJ);
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return JJ;
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return JJ.add((ZJ.offsetValue || RJ).scale(ZJ.repeatCount))
            }
            break
          }
          case jJ.ANIMATIONTYPE_VECTOR2: {
            const JJ = FJ ? this.vector2InterpolateFunctionWithTangents(PJ, nJ.outTangent.scale(iJ), xJ, WJ.inTangent.scale(iJ), hJ) : this.vector2InterpolateFunction(PJ, xJ, hJ);
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return JJ;
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return JJ.add((ZJ.offsetValue || CJ).scale(ZJ.repeatCount))
            }
            break
          }
          case jJ.ANIMATIONTYPE_SIZE:
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(PJ, xJ, hJ);
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(PJ, xJ, hJ).add((ZJ.offsetValue || tJ).scale(ZJ.repeatCount))
            }
            break;
          case jJ.ANIMATIONTYPE_COLOR3: {
            const JJ = FJ ? this.color3InterpolateFunctionWithTangents(PJ, nJ.outTangent.scale(iJ), xJ, WJ.inTangent.scale(iJ), hJ) : this.color3InterpolateFunction(PJ, xJ, hJ);
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return JJ;
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return JJ.add((ZJ.offsetValue || gJ).scale(ZJ.repeatCount))
            }
            break
          }
          case jJ.ANIMATIONTYPE_COLOR4: {
            const JJ = FJ ? this.color4InterpolateFunctionWithTangents(PJ, nJ.outTangent.scale(iJ), xJ, WJ.inTangent.scale(iJ), hJ) : this.color4InterpolateFunction(PJ, xJ, hJ);
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return JJ;
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return JJ.add((ZJ.offsetValue || pJ).scale(ZJ.repeatCount))
            }
            break
          }
          case jJ.ANIMATIONTYPE_MATRIX:
            switch (ZJ.gc) {
              case jJ.ANIMATIONLOOPMODE_CYCLE:
              case jJ.ANIMATIONLOOPMODE_CONSTANT:
              case jJ.ANIMATIONLOOPMODE_YOYO:
                return jJ.AllowMatricesInterpolation ? this.matrixInterpolateFunction(PJ, xJ, hJ, ZJ.workValue) : PJ;
              case jJ.ANIMATIONLOOPMODE_RELATIVE:
              case jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return PJ
            }
        }
        return 0
      }
      matrixInterpolateFunction(JJ, ZJ, cJ, sJ) {
        return jJ.AllowMatrixDecomposeForInterpolation ? sJ ? (eJ.e.DecomposeLerpToRef(JJ, ZJ, cJ, sJ), sJ) : eJ.e.DecomposeLerp(JJ, ZJ, cJ) : sJ ? (eJ.e.LerpToRef(JJ, ZJ, cJ, sJ), sJ) : eJ.e.Lerp(JJ, ZJ, cJ)
      }
      clone() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = new jJ(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.gc);
        if (ZJ.enableBlending = this.enableBlending, ZJ.blendingSpeed = this.blendingSpeed, this._keys && ZJ.setKeys(this._keys, !1, JJ), this._ranges) {
          ZJ._ranges = {};
          for (const JJ in this._ranges) {
            const cJ = this._ranges[JJ];
            cJ && (ZJ._ranges[JJ] = cJ.clone())
          }
        }
        return ZJ
      }
      setKeys(JJ) {
        let ZJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = JJ;
        else if (this._keys = JJ.slice(0), ZJ)
          for (let cJ = 0; cJ < this._keys.length; cJ++) {
            const JJ = this._keys[cJ];
            this._keys[cJ] = {
              frame: JJ.frame,
              value: JJ.value.clone ? JJ.value.clone() : JJ.value,
              inTangent: JJ.inTangent && JJ.inTangent.clone ? JJ.inTangent.clone() : JJ.inTangent,
              outTangent: JJ.outTangent && JJ.outTangent.clone ? JJ.outTangent.clone() : JJ.outTangent,
              interpolation: JJ.interpolation,
              lockedTangent: JJ.lockedTangent,
              easingFunction: JJ.easingFunction
            }
          }
      }
      createKeyForFrame(JJ) {
        qJ.key = 0;
        const ZJ = this._interpolate(JJ, qJ, !0);
        if (!ZJ) return this._keys[qJ.key].frame === JJ ? qJ.key : qJ.key + 1;
        const cJ = {
          frame: JJ,
          value: ZJ.clone ? ZJ.clone() : ZJ
        };
        return this._keys.splice(qJ.key + 1, 0, cJ), qJ.key + 1
      }
      serialize() {
        const JJ = {};
        JJ.name = this.name, JJ.property = this.targetProperty, JJ.framePerSecond = this.framePerSecond, JJ.dataType = this.dataType, JJ.loopBehavior = this.gc, JJ.enableBlending = this.enableBlending, JJ.blendingSpeed = this.blendingSpeed;
        const ZJ = this.dataType;
        JJ.keys = [];
        const cJ = this.getKeys();
        for (let eJ = 0; eJ < cJ.length; eJ++) {
          const sJ = cJ[eJ],
            nJ = {};
          switch (nJ.frame = sJ.frame, ZJ) {
            case jJ.ANIMATIONTYPE_FLOAT:
              nJ.values = [sJ.value], void 0 !== sJ.inTangent && nJ.values.push(sJ.inTangent), void 0 !== sJ.outTangent && (void 0 === sJ.inTangent && nJ.values.push(void 0), nJ.values.push(sJ.outTangent)), void 0 !== sJ.interpolation && (void 0 === sJ.inTangent && nJ.values.push(void 0), void 0 === sJ.outTangent && nJ.values.push(void 0), nJ.values.push(sJ.interpolation));
              break;
            case jJ.ANIMATIONTYPE_QUATERNION:
            case jJ.ANIMATIONTYPE_MATRIX:
            case jJ.ANIMATIONTYPE_VECTOR3:
            case jJ.ANIMATIONTYPE_COLOR3:
            case jJ.ANIMATIONTYPE_COLOR4:
              nJ.values = sJ.value.gsJ(), void 0 != sJ.inTangent && nJ.values.push(sJ.inTangent.gsJ()), void 0 != sJ.outTangent && (void 0 === sJ.inTangent && nJ.values.push(void 0), nJ.values.push(sJ.outTangent.gsJ())), void 0 !== sJ.interpolation && (void 0 === sJ.inTangent && nJ.values.push(void 0), void 0 === sJ.outTangent && nJ.values.push(void 0), nJ.values.push(sJ.interpolation))
          }
          JJ.keys.push(nJ)
        }
        JJ.Mg = [];
        for (const eJ in this._ranges) {
          const ZJ = this._ranges[eJ];
          if (!ZJ) continue;
          const cJ = {};
          cJ.name = eJ, cJ.from = ZJ.from, cJ.to = ZJ.to, JJ.Mg.push(cJ)
        }
        return JJ
      }
      static _UniversalLerp(JJ, ZJ, cJ) {
        const eJ = JJ.constructor;
        return eJ.Lerp ? eJ.Lerp(JJ, ZJ, cJ) : eJ.Slerp ? eJ.Slerp(JJ, ZJ, cJ) : JJ.toFixed ? JJ * (1 - cJ) + cJ * ZJ : ZJ
      }
    }

    function IJ(JJ, ZJ, cJ) {
      let sJ;
      sJ = "object" === typeof ZJ ? ZJ : {
        referenceFrame: ZJ ?? 0,
        range: cJ,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let nJ = JJ;
      sJ.cloneOriginalAnimation && (nJ = JJ.clone(), nJ.name = sJ.clonedAnimationName || nJ.name);
      const WJ = nJ.getKeys();
      if (!WJ.length) return nJ;
      const PJ = sJ.referenceFrame && sJ.referenceFrame >= 0 ? sJ.referenceFrame : 0;
      let xJ = 0;
      const FJ = WJ[0];
      let iJ = WJ.length - 1;
      const hJ = WJ[iJ],
        SJ = {
          referenceValue: FJ.value,
          referencePosition: eJ.k.Jt[0],
          referenceQuaternion: eJ.k.Quaternion[0],
          referenceScaling: eJ.k.Jt[1],
          keyPosition: eJ.k.Jt[2],
          keyQuaternion: eJ.k.Quaternion[1],
          keyScaling: eJ.k.Jt[3]
        };
      let RJ = FJ.frame,
        CJ = hJ.frame;
      if (sJ.range) {
        const JJ = nJ.getRange(sJ.range);
        JJ && (RJ = JJ.from, CJ = JJ.to)
      } else RJ = sJ.fromFrame ?? RJ, CJ = sJ.toFrame ?? CJ;
      RJ !== FJ.frame && (xJ = nJ.createKeyForFrame(RJ)), CJ !== hJ.frame && (iJ = nJ.createKeyForFrame(CJ));
      const tJ = nJ.getKeys();
      if (1 === tJ.length) {
        const JJ = nJ._getKeyValue(tJ[0].value);
        SJ.referenceValue = JJ.clone ? JJ.clone() : JJ
      } else if (PJ <= FJ.frame) {
        const JJ = nJ._getKeyValue(FJ.value);
        SJ.referenceValue = JJ.clone ? JJ.clone() : JJ
      } else if (PJ >= hJ.frame) {
        const JJ = nJ._getKeyValue(hJ.value);
        SJ.referenceValue = JJ.clone ? JJ.clone() : JJ
      } else {
        qJ.key = 0;
        const JJ = nJ._interpolate(PJ, qJ);
        SJ.referenceValue = JJ.clone ? JJ.clone() : JJ
      }
      nJ.dataType === jJ.ANIMATIONTYPE_QUATERNION ? SJ.referenceValue.normalize().conjugateInPlace() : nJ.dataType === jJ.ANIMATIONTYPE_MATRIX && (SJ.referenceValue.decompose(SJ.referenceScaling, SJ.referenceQuaternion, SJ.referencePosition), SJ.referenceQuaternion.normalize().conjugateInPlace());
      let gJ = Number.MAX_VALUE;
      const pJ = sJ.clipKeys ? [] : null;
      for (let qJ = xJ; qJ <= iJ; qJ++) {
        let JJ = tJ[qJ];
        if ((pJ || sJ.cloneOriginalAnimation) && (JJ = {
            frame: JJ.frame,
            value: JJ.value.clone ? JJ.value.clone() : JJ.value,
            inTangent: JJ.inTangent,
            outTangent: JJ.outTangent,
            interpolation: JJ.interpolation,
            lockedTangent: JJ.lockedTangent,
            easingFunction: JJ.easingFunction
          }, pJ && (gJ === Number.MAX_VALUE && (gJ = JJ.frame), JJ.frame -= gJ, pJ.push(JJ))), !qJ || nJ.dataType === jJ.ANIMATIONTYPE_FLOAT || JJ.value !== FJ.value) switch (nJ.dataType) {
          case jJ.ANIMATIONTYPE_MATRIX:
            JJ.value.decompose(SJ.keyScaling, SJ.keyQuaternion, SJ.keyPosition), SJ.keyPosition.VsJ(SJ.referencePosition), SJ.keyScaling.divideInPlace(SJ.referenceScaling), SJ.referenceQuaternion.multiplyToRef(SJ.keyQuaternion, SJ.keyQuaternion), eJ.e.ComposeToRef(SJ.keyScaling, SJ.keyQuaternion, SJ.keyPosition, JJ.value);
            break;
          case jJ.ANIMATIONTYPE_QUATERNION:
            SJ.referenceValue.multiplyToRef(JJ.value, JJ.value);
            break;
          case jJ.ANIMATIONTYPE_VECTOR2:
          case jJ.ANIMATIONTYPE_VECTOR3:
          case jJ.ANIMATIONTYPE_COLOR3:
          case jJ.ANIMATIONTYPE_COLOR4:
            JJ.value.subtractToRef(SJ.referenceValue, JJ.value);
            break;
          case jJ.ANIMATIONTYPE_SIZE:
            JJ.value.width -= SJ.referenceValue.width, JJ.value.height -= SJ.referenceValue.height;
            break;
          default:
            JJ.value -= SJ.referenceValue
        }
      }
      return pJ && nJ.setKeys(pJ, !0), nJ
    }

    function wJ(JJ, ZJ, cJ, eJ) {
      const sJ = new jJ(JJ + "Animation", JJ, cJ, ZJ, jJ.ANIMATIONLOOPMODE_CONSTANT);
      return sJ.setEasingFunction(eJ), sJ
    }

    function LJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
      const hJ = jJ._PrepareAnimation(JJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ);
      return hJ ? (ZJ.rM && (iJ = ZJ.rM()), iJ ? iJ.beginDirectAnimation(ZJ, [hJ], 0, sJ, hJ.gc !== jJ.ANIMATIONLOOPMODE_CONSTANT, 1, FJ) : null) : null
    }

    function AJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ) {
      const hJ = jJ._PrepareAnimation(JJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ);
      if (!hJ) return null;
      return ZJ.rM().beginDirectHierarchyAnimation(ZJ, cJ, [hJ], 0, nJ, 1 === hJ.gc, 1, iJ)
    }

    function bJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
      const iJ = jJ._PrepareAnimation(JJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ);
      return iJ ? (ZJ.animations.push(iJ), ZJ.rM().beginAnimation(ZJ, 0, sJ, 1 === iJ.gc, 1, FJ)) : null
    }

    function EJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      let PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        xJ = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        FJ = arguments.length > 9 ? arguments[9] : void 0;
      if (WJ <= 0) return cJ[JJ] = ZJ, PJ && PJ(), null;
      const iJ = sJ * (WJ / 1e3);
      nJ.setKeys(FJ ?? [{
        frame: 0,
        value: cJ[JJ].clone ? cJ[JJ].clone() : cJ[JJ]
      }, {
        frame: iJ,
        value: ZJ
      }]), cJ.animations || (cJ.animations = []), cJ.animations.push(nJ);
      return eJ.beginAnimation(cJ, 0, iJ, !1, 1, PJ ?? void 0, void 0, xJ)
    }

    function HJ(JJ, ZJ) {
      iJ.e.AppendSerializedAnimations(JJ, ZJ)
    }

    function aJ(JJ) {
      const ZJ = new jJ(JJ.name, JJ.property, JJ.framePerSecond, JJ.dataType, JJ.loopBehavior),
        cJ = JJ.dataType,
        nJ = [];
      let WJ, PJ;
      for (JJ.enableBlending && (ZJ.enableBlending = JJ.enableBlending), JJ.blendingSpeed && (ZJ.blendingSpeed = JJ.blendingSpeed), PJ = 0; PJ < JJ.keys.length; PJ++) {
        const ZJ = JJ.keys[PJ];
        let xJ, FJ, iJ;
        switch (cJ) {
          case jJ.ANIMATIONTYPE_FLOAT:
            WJ = ZJ.values[0], ZJ.values.length >= 2 && (xJ = ZJ.values[1]), ZJ.values.length >= 3 && (FJ = ZJ.values[2]), ZJ.values.length >= 4 && (iJ = ZJ.values[3]);
            break;
          case jJ.ANIMATIONTYPE_QUATERNION:
            if (WJ = eJ.f.FromArray(ZJ.values), ZJ.values.length >= 8) {
              const JJ = eJ.f.FromArray(ZJ.values.slice(4, 8));
              JJ.equals(eJ.f.Zero()) || (xJ = JJ)
            }
            if (ZJ.values.length >= 12) {
              const JJ = eJ.f.FromArray(ZJ.values.slice(8, 12));
              JJ.equals(eJ.f.Zero()) || (FJ = JJ)
            }
            ZJ.values.length >= 13 && (iJ = ZJ.values[12]);
            break;
          case jJ.ANIMATIONTYPE_MATRIX:
            WJ = eJ.e.FromArray(ZJ.values), ZJ.values.length >= 17 && (iJ = ZJ.values[16]);
            break;
          case jJ.ANIMATIONTYPE_COLOR3:
            WJ = sJ.b.FromArray(ZJ.values), ZJ.values[3] && (xJ = sJ.b.FromArray(ZJ.values[3])), ZJ.values[4] && (FJ = sJ.b.FromArray(ZJ.values[4])), ZJ.values[5] && (iJ = ZJ.values[5]);
            break;
          case jJ.ANIMATIONTYPE_COLOR4:
            WJ = sJ.f.FromArray(ZJ.values), ZJ.values[4] && (xJ = sJ.f.FromArray(ZJ.values[4])), ZJ.values[5] && (FJ = sJ.f.FromArray(ZJ.values[5])), ZJ.values[6] && (iJ = ZJ.values[6]);
            break;
          case jJ.ANIMATIONTYPE_VECTOR3:
          default:
            WJ = eJ.o.FromArray(ZJ.values), ZJ.values[3] && (xJ = eJ.o.FromArray(ZJ.values[3])), ZJ.values[4] && (FJ = eJ.o.FromArray(ZJ.values[4])), ZJ.values[5] && (iJ = ZJ.values[5])
        }
        const hJ = {};
        hJ.frame = ZJ.frame, hJ.value = WJ, void 0 != xJ && (hJ.inTangent = xJ), void 0 != FJ && (hJ.outTangent = FJ), void 0 != iJ && (hJ.interpolation = iJ), nJ.push(hJ)
      }
      if (ZJ.setKeys(nJ), JJ.Mg)
        for (PJ = 0; PJ < JJ.Mg.length; PJ++) WJ = JJ.Mg[PJ], ZJ.createRange(WJ.name, WJ.from, WJ.to);
      return ZJ
    }
    async function vJ(JJ, ZJ) {
      return await new Promise(((cJ, eJ) => {
        const sJ = new FJ.b;
        sJ.addEventListener("readystatechange", (() => {
          if (4 == sJ.readyState)
            if (200 == sJ.status) {
              let ZJ = JSON.parse(sJ.responseText);
              if (ZJ.animations && (ZJ = ZJ.animations), ZJ.length) {
                const JJ = [];
                for (const cJ of ZJ) JJ.push(aJ(cJ));
                cJ(JJ)
              } else {
                const eJ = aJ(ZJ);
                JJ && (eJ.name = JJ), cJ(eJ)
              }
            } else eJ("Unable to load the animation")
        })), sJ.open("GET", ZJ), sJ.send()
      }))
    }
    async function zJ(JJ) {
      const ZJ = this?.SnippetUrl ?? jJ.SnippetUrl;
      return await new Promise(((cJ, eJ) => {
        const sJ = new FJ.b;
        sJ.addEventListener("readystatechange", (() => {
          if (4 == sJ.readyState)
            if (200 == sJ.status) {
              const ZJ = JSON.parse(JSON.parse(sJ.responseText).jsonPayload);
              if (ZJ.animations) {
                const eJ = JSON.parse(ZJ.animations),
                  sJ = [];
                for (const ZJ of eJ.animations) {
                  const cJ = aJ(ZJ);
                  cJ.snippetId = JJ, sJ.push(cJ)
                }
                cJ(sJ)
              } else {
                const eJ = aJ(JSON.parse(ZJ.animation));
                eJ.snippetId = JJ, cJ(eJ)
              }
            } else eJ("Unable to load the snippet " + JJ)
        })), sJ.open("GET", ZJ + "/" + JJ.replace(/#/g, "/")), sJ.send()
      }))
    }
    jJ._UniqueIdGenerator = 0, jJ.AllowMatricesInterpolation = !1, jJ.AllowMatrixDecomposeForInterpolation = !0, jJ.InheritOriginalValueFromActiveAnimations = !1, jJ.SnippetUrl = "https://snippet.babylonjs.com", jJ.ANIMATIONTYPE_FLOAT = 0, jJ.ANIMATIONTYPE_VECTOR3 = 1, jJ.ANIMATIONTYPE_QUATERNION = 2, jJ.ANIMATIONTYPE_MATRIX = 3, jJ.ANIMATIONTYPE_COLOR3 = 4, jJ.ANIMATIONTYPE_COLOR4 = 7, jJ.ANIMATIONTYPE_VECTOR2 = 5, jJ.ANIMATIONTYPE_SIZE = 6, jJ.ANIMATIONLOOPMODE_RELATIVE = 0, jJ.ANIMATIONLOOPMODE_CYCLE = 1, jJ.ANIMATIONLOOPMODE_CONSTANT = 2, jJ.ANIMATIONLOOPMODE_YOYO = 4, jJ.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const QJ = zJ;
    let VJ = !1;

    function GJ() {
      VJ || (VJ = !0, jJ.Parse = aJ, jJ.ParseFromFileAsync = vJ, jJ.ParseFromSnippetAsync = zJ, jJ.CreateFromSnippetAsync = QJ, jJ.CreateAnimation = wJ, jJ.CreateAndStartAnimation = LJ, jJ.CreateAndStartHierarchyAnimation = AJ, jJ.CreateMergeAndStartAnimation = bJ, jJ.MakeAnimationAdditive = IJ, jJ.TransitionTo = EJ, jJ.AppendSerializedAnimations = HJ, (0, hJ.f)("BABYLON.Animation", jJ), PJ.c._AnimationRangeFactory = (JJ, ZJ, cJ) => new WJ.e(JJ, ZJ, cJ))
    }
  },
  43064: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ) {
        this.name = JJ, this.from = ZJ, this.to = cJ
      }
      clone() {
        return new eJ(this.name, this.from, this.to)
      }
    }
  },
  43141: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ.d,
      c: () => eJ.j
    });
    var eJ = cJ(42085);
    (0, eJ.e)()
  },
  43109: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.f
    });
    var eJ = cJ(42449);
    (0, eJ.e)()
  },
  43084: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.e
    });
    var eJ = cJ(42435);
    (0, eJ.f)()
  },
  43146: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ.b
    });
    var eJ = cJ(42366);
    (0, eJ.e)()
  },
  43073: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ.f
    });
    var eJ = cJ(42412);
    (0, eJ.c)()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);