export const id = 325;
export const ids = [325];
export const modules = {
  44199: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => sV,
      h: () => iV,
      i: () => wV,
      l: () => nV,
      m: () => bV,
      n: () => TV,
      p: () => LV,
      s: () => kV
    });
    var tV = PV(39969),
      pV = PV(40089),
      fV = PV(40003),
      IV = PV(44205),
      SV = PV(43549),
      gV = PV(43355),
      jV = PV(43386),
      ZV = PV(43358),
      cV = PV(40011);
    const bV = Object.freeze(new tV.f(0, 0, 0, 0)),
      kV = Object.freeze(tV.o.Zero()),
      LV = Object.freeze(tV.n.Zero()),
      TV = Object.freeze(gV.c.Zero()),
      wV = Object.freeze(pV.d.Black()),
      nV = Object.freeze(new pV.e(0, 0, 0, 0)),
      eV = {
        key: 0,
        repeatCount: 0,
        Af: 2
      };
    class sV {
      static _PrepareAnimation(VV, XV, PV, fV, IV, SV, jV, ZV) {
        let cV;
        if (!isNaN(parseFloat(IV)) && isFinite(IV) ? cV = sV.ANIMATIONTYPE_FLOAT : IV instanceof tV.f ? cV = sV.ANIMATIONTYPE_QUATERNION : IV instanceof tV.o ? cV = sV.ANIMATIONTYPE_VECTOR3 : IV instanceof tV.n ? cV = sV.ANIMATIONTYPE_VECTOR2 : IV instanceof pV.d ? cV = sV.ANIMATIONTYPE_COLOR3 : IV instanceof pV.e ? cV = sV.ANIMATIONTYPE_COLOR4 : IV instanceof gV.c && (cV = sV.ANIMATIONTYPE_SIZE), void 0 == cV) return null;
        const bV = new sV(VV, XV, PV, cV, jV),
          kV = [{
            frame: 0,
            value: IV
          }, {
            frame: fV,
            value: SV
          }];
        return bV.setKeys(kV), void 0 !== ZV && bV.setEasingFunction(ZV), bV
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const VV of this._runtimeAnimations)
          if (!VV.isStopped()) return !0;
        return !1
      }
      constructor(VV, XV, PV, tV, pV, fV) {
        this.name = VV, this.targetProperty = XV, this.framePerSecond = PV, this.dataType = tV, this.Af = pV, this.enableBlending = fV, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = XV.split("."), this.dataType = tV, this.Af = void 0 === pV ? sV.ANIMATIONLOOPMODE_CYCLE : pV, this.uniqueId = sV._UniqueIdGenerator++
      }
      toString(VV) {
        let XV = "Name: " + this.name + ", property: " + this.targetProperty;
        if (XV += ", datatype: " + ["Float", "hL", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], XV += ", nKeys: " + (this._keys ? this._keys.length : "none"), XV += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), VV) {
          XV += ", Ranges: {";
          let VV = !0;
          for (const PV in this._ranges) VV || (XV += ", "), VV = !1, XV += PV;
          XV += "}"
        }
        return XV
      }
      addEvent(VV) {
        this._events.push(VV), this._events.sort(((VV, XV) => VV.frame - XV.frame))
      }
      removeEvents(VV) {
        for (let XV = 0; XV < this._events.length; XV++) this._events[XV].frame === VV && (this._events.splice(XV, 1), XV--)
      }
      getEvents() {
        return this._events
      }
      createRange(VV, XV, PV) {
        this._ranges[VV] || (this._ranges[VV] = new IV.e(VV, XV, PV))
      }
      deleteRange(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = this._ranges[VV];
        if (PV) {
          if (XV) {
            const VV = PV.from,
              XV = PV.to;
            for (let PV = this._keys.length - 1; PV >= 0; PV--) this._keys[PV].frame >= VV && this._keys[PV].frame <= XV && this._keys.splice(PV, 1)
          }
          this._ranges[VV] = null
        }
      }
      getRange(VV) {
        return this._ranges[VV]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let VV = 0;
        for (let XV = 0, PV = this._keys.length; XV < PV; XV++) VV < this._keys[XV].frame && (VV = this._keys[XV].frame);
        return VV
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(VV) {
        this._easingFunction = VV
      }
      floatInterpolateFunction(VV, XV, PV) {
        return (0, fV.Lerp)(VV, XV, PV)
      }
      floatInterpolateFunctionWithTangents(VV, XV, PV, tV, pV) {
        return (0, fV.Hermite)(VV, XV, PV, tV, pV)
      }
      quaternionInterpolateFunction(VV, XV, PV) {
        return tV.f.Slerp(VV, XV, PV)
      }
      quaternionInterpolateFunctionWithTangents(VV, XV, PV, pV, fV) {
        return tV.f.Hermite(VV, XV, PV, pV, fV).normalize()
      }
      vector3InterpolateFunction(VV, XV, PV) {
        return tV.o.Lerp(VV, XV, PV)
      }
      vector3InterpolateFunctionWithTangents(VV, XV, PV, pV, fV) {
        return tV.o.Hermite(VV, XV, PV, pV, fV)
      }
      vector2InterpolateFunction(VV, XV, PV) {
        return tV.n.Lerp(VV, XV, PV)
      }
      vector2InterpolateFunctionWithTangents(VV, XV, PV, pV, fV) {
        return tV.n.Hermite(VV, XV, PV, pV, fV)
      }
      sizeInterpolateFunction(VV, XV, PV) {
        return gV.c.Lerp(VV, XV, PV)
      }
      color3InterpolateFunction(VV, XV, PV) {
        return pV.d.Lerp(VV, XV, PV)
      }
      color3InterpolateFunctionWithTangents(VV, XV, PV, tV, fV) {
        return pV.d.Hermite(VV, XV, PV, tV, fV)
      }
      color4InterpolateFunction(VV, XV, PV) {
        return pV.e.Lerp(VV, XV, PV)
      }
      color4InterpolateFunctionWithTangents(VV, XV, PV, tV, fV) {
        return pV.e.Hermite(VV, XV, PV, tV, fV)
      }
      _getKeyValue(VV) {
        return "function" === typeof VV ? VV() : VV
      }
      evaluate(VV) {
        return eV.key = 0, this._interpolate(VV, eV)
      }
      _interpolate(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (XV.Af === sV.ANIMATIONLOOPMODE_CONSTANT && XV.repeatCount > 0) return XV.highLimitValue.clone ? XV.highLimitValue.clone() : XV.highLimitValue;
        const tV = this._keys;
        let pV;
        if (this._coreAnimation) pV = this._coreAnimation._key;
        else {
          const fV = tV.length;
          for (pV = XV.key; pV >= 0 && VV < tV[pV].frame;) --pV;
          for (; pV + 1 <= fV - 1 && VV >= tV[pV + 1].frame;) ++pV;
          if (XV.key = pV, pV < 0) return PV ? void 0 : this._getKeyValue(tV[0].value);
          if (pV + 1 > fV - 1) return PV ? void 0 : this._getKeyValue(tV[fV - 1].value);
          this._key = pV
        }
        const fV = tV[pV],
          IV = tV[pV + 1];
        if (PV && (VV === fV.frame || VV === IV.frame)) return;
        const SV = this._getKeyValue(fV.value),
          gV = this._getKeyValue(IV.value);
        if (1 === fV.interpolation) return IV.frame > VV ? SV : gV;
        const jV = void 0 !== fV.outTangent && void 0 !== IV.inTangent,
          ZV = IV.frame - fV.frame;
        let cV = (VV - fV.frame) / ZV;
        const eV = fV.easingFunction || this.getEasingFunction();
        switch (eV && (cV = eV.ease(cV)), this.dataType) {
          case sV.ANIMATIONTYPE_FLOAT: {
            const VV = jV ? this.floatInterpolateFunctionWithTangents(SV, fV.outTangent * ZV, gV, IV.inTangent * ZV, cV) : this.floatInterpolateFunction(SV, gV, cV);
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return VV;
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (XV.offsetValue ?? 0) * XV.repeatCount + VV
            }
            break
          }
          case sV.ANIMATIONTYPE_QUATERNION: {
            const VV = jV ? this.quaternionInterpolateFunctionWithTangents(SV, fV.outTangent.scale(ZV), gV, IV.inTangent.scale(ZV), cV) : this.quaternionInterpolateFunction(SV, gV, cV);
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return VV;
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return VV.addInPlace((XV.offsetValue || bV).scale(XV.repeatCount))
            }
            return VV
          }
          case sV.ANIMATIONTYPE_VECTOR3: {
            const VV = jV ? this.vector3InterpolateFunctionWithTangents(SV, fV.outTangent.scale(ZV), gV, IV.inTangent.scale(ZV), cV) : this.vector3InterpolateFunction(SV, gV, cV);
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return VV;
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return VV.add((XV.offsetValue || kV).scale(XV.repeatCount))
            }
            break
          }
          case sV.ANIMATIONTYPE_VECTOR2: {
            const VV = jV ? this.vector2InterpolateFunctionWithTangents(SV, fV.outTangent.scale(ZV), gV, IV.inTangent.scale(ZV), cV) : this.vector2InterpolateFunction(SV, gV, cV);
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return VV;
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return VV.add((XV.offsetValue || LV).scale(XV.repeatCount))
            }
            break
          }
          case sV.ANIMATIONTYPE_SIZE:
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(SV, gV, cV);
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(SV, gV, cV).add((XV.offsetValue || TV).scale(XV.repeatCount))
            }
            break;
          case sV.ANIMATIONTYPE_COLOR3: {
            const VV = jV ? this.color3InterpolateFunctionWithTangents(SV, fV.outTangent.scale(ZV), gV, IV.inTangent.scale(ZV), cV) : this.color3InterpolateFunction(SV, gV, cV);
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return VV;
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return VV.add((XV.offsetValue || wV).scale(XV.repeatCount))
            }
            break
          }
          case sV.ANIMATIONTYPE_COLOR4: {
            const VV = jV ? this.color4InterpolateFunctionWithTangents(SV, fV.outTangent.scale(ZV), gV, IV.inTangent.scale(ZV), cV) : this.color4InterpolateFunction(SV, gV, cV);
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return VV;
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return VV.add((XV.offsetValue || nV).scale(XV.repeatCount))
            }
            break
          }
          case sV.ANIMATIONTYPE_MATRIX:
            switch (XV.Af) {
              case sV.ANIMATIONLOOPMODE_CYCLE:
              case sV.ANIMATIONLOOPMODE_CONSTANT:
              case sV.ANIMATIONLOOPMODE_YOYO:
                return sV.AllowMatricesInterpolation ? this.matrixInterpolateFunction(SV, gV, cV, XV.workValue) : SV;
              case sV.ANIMATIONLOOPMODE_RELATIVE:
              case sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return SV
            }
        }
        return 0
      }
      matrixInterpolateFunction(VV, XV, PV, pV) {
        return sV.AllowMatrixDecomposeForInterpolation ? pV ? (tV.b.DecomposeLerpToRef(VV, XV, PV, pV), pV) : tV.b.DecomposeLerp(VV, XV, PV) : pV ? (tV.b.LerpToRef(VV, XV, PV, pV), pV) : tV.b.Lerp(VV, XV, PV)
      }
      clone() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = new sV(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Af);
        if (XV.enableBlending = this.enableBlending, XV.blendingSpeed = this.blendingSpeed, this._keys && XV.setKeys(this._keys, !1, VV), this._ranges) {
          XV._ranges = {};
          for (const VV in this._ranges) {
            const PV = this._ranges[VV];
            PV && (XV._ranges[VV] = PV.clone())
          }
        }
        return XV
      }
      setKeys(VV) {
        let XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = VV;
        else if (this._keys = VV.slice(0), XV)
          for (let PV = 0; PV < this._keys.length; PV++) {
            const VV = this._keys[PV];
            this._keys[PV] = {
              frame: VV.frame,
              value: VV.value.clone ? VV.value.clone() : VV.value,
              inTangent: VV.inTangent && VV.inTangent.clone ? VV.inTangent.clone() : VV.inTangent,
              outTangent: VV.outTangent && VV.outTangent.clone ? VV.outTangent.clone() : VV.outTangent,
              interpolation: VV.interpolation,
              lockedTangent: VV.lockedTangent,
              easingFunction: VV.easingFunction
            }
          }
      }
      createKeyForFrame(VV) {
        eV.key = 0;
        const XV = this._interpolate(VV, eV, !0);
        if (!XV) return this._keys[eV.key].frame === VV ? eV.key : eV.key + 1;
        const PV = {
          frame: VV,
          value: XV.clone ? XV.clone() : XV
        };
        return this._keys.splice(eV.key + 1, 0, PV), eV.key + 1
      }
      serialize() {
        const VV = {};
        VV.name = this.name, VV.property = this.targetProperty, VV.framePerSecond = this.framePerSecond, VV.dataType = this.dataType, VV.loopBehavior = this.Af, VV.enableBlending = this.enableBlending, VV.blendingSpeed = this.blendingSpeed;
        const XV = this.dataType;
        VV.keys = [];
        const PV = this.getKeys();
        for (let tV = 0; tV < PV.length; tV++) {
          const pV = PV[tV],
            fV = {};
          switch (fV.frame = pV.frame, XV) {
            case sV.ANIMATIONTYPE_FLOAT:
              fV.values = [pV.value], void 0 !== pV.inTangent && fV.values.push(pV.inTangent), void 0 !== pV.outTangent && (void 0 === pV.inTangent && fV.values.push(void 0), fV.values.push(pV.outTangent)), void 0 !== pV.interpolation && (void 0 === pV.inTangent && fV.values.push(void 0), void 0 === pV.outTangent && fV.values.push(void 0), fV.values.push(pV.interpolation));
              break;
            case sV.ANIMATIONTYPE_QUATERNION:
            case sV.ANIMATIONTYPE_MATRIX:
            case sV.ANIMATIONTYPE_VECTOR3:
            case sV.ANIMATIONTYPE_COLOR3:
            case sV.ANIMATIONTYPE_COLOR4:
              fV.values = pV.value.lfV(), void 0 != pV.inTangent && fV.values.push(pV.inTangent.lfV()), void 0 != pV.outTangent && (void 0 === pV.inTangent && fV.values.push(void 0), fV.values.push(pV.outTangent.lfV())), void 0 !== pV.interpolation && (void 0 === pV.inTangent && fV.values.push(void 0), void 0 === pV.outTangent && fV.values.push(void 0), fV.values.push(pV.interpolation))
          }
          VV.keys.push(fV)
        }
        VV.Lw = [];
        for (const tV in this._ranges) {
          const XV = this._ranges[tV];
          if (!XV) continue;
          const PV = {};
          PV.name = tV, PV.from = XV.from, PV.to = XV.to, VV.Lw.push(PV)
        }
        return VV
      }
      static _UniversalLerp(VV, XV, PV) {
        const tV = VV.constructor;
        return tV.Lerp ? tV.Lerp(VV, XV, PV) : tV.Slerp ? tV.Slerp(VV, XV, PV) : VV.toFixed ? VV * (1 - PV) + PV * XV : XV
      }
    }

    function YV(VV, XV, PV) {
      let pV;
      pV = "object" === typeof XV ? XV : {
        referenceFrame: XV ?? 0,
        range: PV,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let fV = VV;
      pV.cloneOriginalAnimation && (fV = VV.clone(), fV.name = pV.clonedAnimationName || fV.name);
      const IV = fV.getKeys();
      if (!IV.length) return fV;
      const SV = pV.referenceFrame && pV.referenceFrame >= 0 ? pV.referenceFrame : 0;
      let gV = 0;
      const jV = IV[0];
      let ZV = IV.length - 1;
      const cV = IV[ZV],
        bV = {
          referenceValue: jV.value,
          referencePosition: tV.l.hL[0],
          referenceQuaternion: tV.l.Quaternion[0],
          referenceScaling: tV.l.hL[1],
          keyPosition: tV.l.hL[2],
          keyQuaternion: tV.l.Quaternion[1],
          keyScaling: tV.l.hL[3]
        };
      let kV = jV.frame,
        LV = cV.frame;
      if (pV.range) {
        const VV = fV.getRange(pV.range);
        VV && (kV = VV.from, LV = VV.to)
      } else kV = pV.fromFrame ?? kV, LV = pV.toFrame ?? LV;
      kV !== jV.frame && (gV = fV.createKeyForFrame(kV)), LV !== cV.frame && (ZV = fV.createKeyForFrame(LV));
      const TV = fV.getKeys();
      if (1 === TV.length) {
        const VV = fV._getKeyValue(TV[0].value);
        bV.referenceValue = VV.clone ? VV.clone() : VV
      } else if (SV <= jV.frame) {
        const VV = fV._getKeyValue(jV.value);
        bV.referenceValue = VV.clone ? VV.clone() : VV
      } else if (SV >= cV.frame) {
        const VV = fV._getKeyValue(cV.value);
        bV.referenceValue = VV.clone ? VV.clone() : VV
      } else {
        eV.key = 0;
        const VV = fV._interpolate(SV, eV);
        bV.referenceValue = VV.clone ? VV.clone() : VV
      }
      fV.dataType === sV.ANIMATIONTYPE_QUATERNION ? bV.referenceValue.normalize().conjugateInPlace() : fV.dataType === sV.ANIMATIONTYPE_MATRIX && (bV.referenceValue.decompose(bV.referenceScaling, bV.referenceQuaternion, bV.referencePosition), bV.referenceQuaternion.normalize().conjugateInPlace());
      let wV = Number.MAX_VALUE;
      const nV = pV.clipKeys ? [] : null;
      for (let eV = gV; eV <= ZV; eV++) {
        let VV = TV[eV];
        if ((nV || pV.cloneOriginalAnimation) && (VV = {
            frame: VV.frame,
            value: VV.value.clone ? VV.value.clone() : VV.value,
            inTangent: VV.inTangent,
            outTangent: VV.outTangent,
            interpolation: VV.interpolation,
            lockedTangent: VV.lockedTangent,
            easingFunction: VV.easingFunction
          }, nV && (wV === Number.MAX_VALUE && (wV = VV.frame), VV.frame -= wV, nV.push(VV))), !eV || fV.dataType === sV.ANIMATIONTYPE_FLOAT || VV.value !== jV.value) switch (fV.dataType) {
          case sV.ANIMATIONTYPE_MATRIX:
            VV.value.decompose(bV.keyScaling, bV.keyQuaternion, bV.keyPosition), bV.keyPosition.UgV(bV.referencePosition), bV.keyScaling.divideInPlace(bV.referenceScaling), bV.referenceQuaternion.multiplyToRef(bV.keyQuaternion, bV.keyQuaternion), tV.b.ComposeToRef(bV.keyScaling, bV.keyQuaternion, bV.keyPosition, VV.value);
            break;
          case sV.ANIMATIONTYPE_QUATERNION:
            bV.referenceValue.multiplyToRef(VV.value, VV.value);
            break;
          case sV.ANIMATIONTYPE_VECTOR2:
          case sV.ANIMATIONTYPE_VECTOR3:
          case sV.ANIMATIONTYPE_COLOR3:
          case sV.ANIMATIONTYPE_COLOR4:
            VV.value.subtractToRef(bV.referenceValue, VV.value);
            break;
          case sV.ANIMATIONTYPE_SIZE:
            VV.value.width -= bV.referenceValue.width, VV.value.height -= bV.referenceValue.height;
            break;
          default:
            VV.value -= bV.referenceValue
        }
      }
      return nV && fV.setKeys(nV, !0), fV
    }

    function UV(VV, XV, PV, tV) {
      const pV = new sV(VV + "Animation", VV, PV, XV, sV.ANIMATIONLOOPMODE_CONSTANT);
      return pV.setEasingFunction(tV), pV
    }

    function CV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
      const cV = sV._PrepareAnimation(VV, PV, tV, pV, fV, IV, SV, gV);
      return cV ? (XV.xJ && (ZV = XV.xJ()), ZV ? ZV.beginDirectAnimation(XV, [cV], 0, pV, cV.Af !== sV.ANIMATIONLOOPMODE_CONSTANT, 1, jV) : null) : null
    }

    function lV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
      const cV = sV._PrepareAnimation(VV, tV, pV, fV, IV, SV, gV, jV);
      if (!cV) return null;
      return XV.xJ().beginDirectHierarchyAnimation(XV, PV, [cV], 0, fV, 1 === cV.Af, 1, ZV)
    }

    function EV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
      const ZV = sV._PrepareAnimation(VV, PV, tV, pV, fV, IV, SV, gV);
      return ZV ? (XV.animations.push(ZV), XV.xJ().beginAnimation(XV, 0, pV, 1 === ZV.Af, 1, jV)) : null
    }

    function OV(VV, XV, PV, tV, pV, fV, IV) {
      let SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        gV = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        jV = arguments.length > 9 ? arguments[9] : void 0;
      if (IV <= 0) return PV[VV] = XV, SV && SV(), null;
      const ZV = pV * (IV / 1e3);
      fV.setKeys(jV ?? [{
        frame: 0,
        value: PV[VV].clone ? PV[VV].clone() : PV[VV]
      }, {
        frame: ZV,
        value: XV
      }]), PV.animations || (PV.animations = []), PV.animations.push(fV);
      return tV.beginAnimation(PV, 0, ZV, !1, 1, SV ?? void 0, void 0, gV)
    }

    function FV(VV, XV) {
      ZV.b.AppendSerializedAnimations(VV, XV)
    }

    function KV(VV) {
      const XV = new sV(VV.name, VV.property, VV.framePerSecond, VV.dataType, VV.loopBehavior),
        PV = VV.dataType,
        fV = [];
      let IV, SV;
      for (VV.enableBlending && (XV.enableBlending = VV.enableBlending), VV.blendingSpeed && (XV.blendingSpeed = VV.blendingSpeed), SV = 0; SV < VV.keys.length; SV++) {
        const XV = VV.keys[SV];
        let gV, jV, ZV;
        switch (PV) {
          case sV.ANIMATIONTYPE_FLOAT:
            IV = XV.values[0], XV.values.length >= 2 && (gV = XV.values[1]), XV.values.length >= 3 && (jV = XV.values[2]), XV.values.length >= 4 && (ZV = XV.values[3]);
            break;
          case sV.ANIMATIONTYPE_QUATERNION:
            if (IV = tV.f.FromArray(XV.values), XV.values.length >= 8) {
              const VV = tV.f.FromArray(XV.values.slice(4, 8));
              VV.equals(tV.f.Zero()) || (gV = VV)
            }
            if (XV.values.length >= 12) {
              const VV = tV.f.FromArray(XV.values.slice(8, 12));
              VV.equals(tV.f.Zero()) || (jV = VV)
            }
            XV.values.length >= 13 && (ZV = XV.values[12]);
            break;
          case sV.ANIMATIONTYPE_MATRIX:
            IV = tV.b.FromArray(XV.values), XV.values.length >= 17 && (ZV = XV.values[16]);
            break;
          case sV.ANIMATIONTYPE_COLOR3:
            IV = pV.d.FromArray(XV.values), XV.values[3] && (gV = pV.d.FromArray(XV.values[3])), XV.values[4] && (jV = pV.d.FromArray(XV.values[4])), XV.values[5] && (ZV = XV.values[5]);
            break;
          case sV.ANIMATIONTYPE_COLOR4:
            IV = pV.e.FromArray(XV.values), XV.values[4] && (gV = pV.e.FromArray(XV.values[4])), XV.values[5] && (jV = pV.e.FromArray(XV.values[5])), XV.values[6] && (ZV = XV.values[6]);
            break;
          case sV.ANIMATIONTYPE_VECTOR3:
          default:
            IV = tV.o.FromArray(XV.values), XV.values[3] && (gV = tV.o.FromArray(XV.values[3])), XV.values[4] && (jV = tV.o.FromArray(XV.values[4])), XV.values[5] && (ZV = XV.values[5])
        }
        const cV = {};
        cV.frame = XV.frame, cV.value = IV, void 0 != gV && (cV.inTangent = gV), void 0 != jV && (cV.outTangent = jV), void 0 != ZV && (cV.interpolation = ZV), fV.push(cV)
      }
      if (XV.setKeys(fV), VV.Lw)
        for (SV = 0; SV < VV.Lw.length; SV++) IV = VV.Lw[SV], XV.createRange(IV.name, IV.from, IV.to);
      return XV
    }
    async function rV(VV, XV) {
      return await new Promise(((PV, tV) => {
        const pV = new jV.e;
        pV.addEventListener("readystatechange", (() => {
          if (4 == pV.readyState)
            if (200 == pV.status) {
              let XV = JSON.parse(pV.responseText);
              if (XV.animations && (XV = XV.animations), XV.length) {
                const VV = [];
                for (const PV of XV) VV.push(KV(PV));
                PV(VV)
              } else {
                const tV = KV(XV);
                VV && (tV.name = VV), PV(tV)
              }
            } else tV("Unable to load the animation")
        })), pV.open("GET", XV), pV.send()
      }))
    }
    async function WV(VV) {
      const XV = this?.SnippetUrl ?? sV.SnippetUrl;
      return await new Promise(((PV, tV) => {
        const pV = new jV.e;
        pV.addEventListener("readystatechange", (() => {
          if (4 == pV.readyState)
            if (200 == pV.status) {
              const XV = JSON.parse(JSON.parse(pV.responseText).jsonPayload);
              if (XV.animations) {
                const tV = JSON.parse(XV.animations),
                  pV = [];
                for (const XV of tV.animations) {
                  const PV = KV(XV);
                  PV.snippetId = VV, pV.push(PV)
                }
                PV(pV)
              } else {
                const tV = KV(JSON.parse(XV.animation));
                tV.snippetId = VV, PV(tV)
              }
            } else tV("Unable to load the snippet " + VV)
        })), pV.open("GET", XV + "/" + VV.replace(/#/g, "/")), pV.send()
      }))
    }
    sV._UniqueIdGenerator = 0, sV.AllowMatricesInterpolation = !1, sV.AllowMatrixDecomposeForInterpolation = !0, sV.InheritOriginalValueFromActiveAnimations = !1, sV.SnippetUrl = "https://snippet.babylonjs.com", sV.ANIMATIONTYPE_FLOAT = 0, sV.ANIMATIONTYPE_VECTOR3 = 1, sV.ANIMATIONTYPE_QUATERNION = 2, sV.ANIMATIONTYPE_MATRIX = 3, sV.ANIMATIONTYPE_COLOR3 = 4, sV.ANIMATIONTYPE_COLOR4 = 7, sV.ANIMATIONTYPE_VECTOR2 = 5, sV.ANIMATIONTYPE_SIZE = 6, sV.ANIMATIONLOOPMODE_RELATIVE = 0, sV.ANIMATIONLOOPMODE_CYCLE = 1, sV.ANIMATIONLOOPMODE_CONSTANT = 2, sV.ANIMATIONLOOPMODE_YOYO = 4, sV.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const dV = WV;
    let aV = !1;

    function iV() {
      aV || (aV = !0, sV.Parse = KV, sV.ParseFromFileAsync = rV, sV.ParseFromSnippetAsync = WV, sV.CreateFromSnippetAsync = dV, sV.CreateAnimation = UV, sV.CreateAndStartAnimation = CV, sV.CreateAndStartHierarchyAnimation = lV, sV.CreateMergeAndStartAnimation = EV, sV.MakeAnimationAdditive = YV, sV.TransitionTo = OV, sV.AppendSerializedAnimations = FV, (0, cV.g)("BABYLON.Animation", sV), SV.e._AnimationRangeFactory = (VV, XV, PV) => new IV.e(VV, XV, PV))
    }
  },
  44205: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    class tV {
      constructor(VV, XV, PV) {
        this.name = VV, this.from = XV, this.to = PV
      }
      clone() {
        return new tV(this.name, this.from, this.to)
      }
    }
  },
  44255: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV.b,
      e: () => tV.k
    });
    var tV = PV(43483);
    (0, tV.f)()
  },
  44241: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV.g
    });
    var tV = PV(43789);
    (0, tV.c)()
  },
  44225: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.c
    });
    var tV = PV(43778);
    (0, tV.f)()
  },
  44257: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV.e
    });
    var tV = PV(43717);
    (0, tV.g)()
  },
  44214: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.d
    });
    var tV = PV(43759);
    (0, tV.b)()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);