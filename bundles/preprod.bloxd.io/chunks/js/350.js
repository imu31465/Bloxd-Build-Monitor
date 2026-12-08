export const id = 350;
export const ids = [350];
export const modules = {
  45608: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => HP,
      g: () => XP,
      h: () => pP,
      k: () => xP,
      l: () => jP,
      o: () => zP,
      r: () => yP,
      v: () => vP
    });
    var AP = RP(40968),
      fP = RP(41088),
      sP = RP(41003),
      SP = RP(45614),
      GP = RP(44769),
      lP = RP(44570),
      wP = RP(44597),
      IP = RP(44574),
      gP = RP(41014);
    const jP = Object.freeze(new AP.g(0, 0, 0, 0)),
      vP = Object.freeze(AP.s.Zero()),
      yP = Object.freeze(AP.o.Zero()),
      zP = Object.freeze(lP.c.Zero()),
      pP = Object.freeze(fP.c.Black()),
      xP = Object.freeze(new fP.g(0, 0, 0, 0)),
      LP = {
        key: 0,
        repeatCount: 0,
        nP: 2
      };
    class HP {
      static _PrepareAnimation(PP, JP, RP, sP, SP, GP, wP, IP) {
        let gP;
        if (!isNaN(parseFloat(SP)) && isFinite(SP) ? gP = HP.ANIMATIONTYPE_FLOAT : SP instanceof AP.g ? gP = HP.ANIMATIONTYPE_QUATERNION : SP instanceof AP.s ? gP = HP.ANIMATIONTYPE_VECTOR3 : SP instanceof AP.o ? gP = HP.ANIMATIONTYPE_VECTOR2 : SP instanceof fP.c ? gP = HP.ANIMATIONTYPE_COLOR3 : SP instanceof fP.g ? gP = HP.ANIMATIONTYPE_COLOR4 : SP instanceof lP.c && (gP = HP.ANIMATIONTYPE_SIZE), void 0 == gP) return null;
        const jP = new HP(PP, JP, RP, gP, wP),
          vP = [{
            frame: 0,
            value: SP
          }, {
            frame: sP,
            value: GP
          }];
        return jP.setKeys(vP), void 0 !== IP && jP.setEasingFunction(IP), jP
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const PP of this._runtimeAnimations)
          if (!PP.isStopped()) return !0;
        return !1
      }
      constructor(PP, JP, RP, AP, fP, sP) {
        this.name = PP, this.targetProperty = JP, this.framePerSecond = RP, this.dataType = AP, this.nP = fP, this.enableBlending = sP, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = JP.split("."), this.dataType = AP, this.nP = void 0 === fP ? HP.ANIMATIONLOOPMODE_CYCLE : fP, this.uniqueId = HP._UniqueIdGenerator++
      }
      toString(PP) {
        let JP = "Name: " + this.name + ", property: " + this.targetProperty;
        if (JP += ", datatype: " + ["Float", "Cy", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], JP += ", nKeys: " + (this._keys ? this._keys.length : "none"), JP += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), PP) {
          JP += ", Ranges: {";
          let PP = !0;
          for (const RP in this._ranges) PP || (JP += ", "), PP = !1, JP += RP;
          JP += "}"
        }
        return JP
      }
      addEvent(PP) {
        this._events.push(PP), this._events.sort(((PP, JP) => PP.frame - JP.frame))
      }
      removeEvents(PP) {
        for (let JP = 0; JP < this._events.length; JP++) this._events[JP].frame === PP && (this._events.splice(JP, 1), JP--)
      }
      getEvents() {
        return this._events
      }
      createRange(PP, JP, RP) {
        this._ranges[PP] || (this._ranges[PP] = new SP.e(PP, JP, RP))
      }
      deleteRange(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const RP = this._ranges[PP];
        if (RP) {
          if (JP) {
            const PP = RP.from,
              JP = RP.to;
            for (let RP = this._keys.length - 1; RP >= 0; RP--) this._keys[RP].frame >= PP && this._keys[RP].frame <= JP && this._keys.splice(RP, 1)
          }
          this._ranges[PP] = null
        }
      }
      getRange(PP) {
        return this._ranges[PP]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let PP = 0;
        for (let JP = 0, RP = this._keys.length; JP < RP; JP++) PP < this._keys[JP].frame && (PP = this._keys[JP].frame);
        return PP
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(PP) {
        this._easingFunction = PP
      }
      floatInterpolateFunction(PP, JP, RP) {
        return (0, sP.Lerp)(PP, JP, RP)
      }
      floatInterpolateFunctionWithTangents(PP, JP, RP, AP, fP) {
        return (0, sP.Hermite)(PP, JP, RP, AP, fP)
      }
      quaternionInterpolateFunction(PP, JP, RP) {
        return AP.g.Slerp(PP, JP, RP)
      }
      quaternionInterpolateFunctionWithTangents(PP, JP, RP, fP, sP) {
        return AP.g.Hermite(PP, JP, RP, fP, sP).normalize()
      }
      vector3InterpolateFunction(PP, JP, RP) {
        return AP.s.Lerp(PP, JP, RP)
      }
      vector3InterpolateFunctionWithTangents(PP, JP, RP, fP, sP) {
        return AP.s.Hermite(PP, JP, RP, fP, sP)
      }
      vector2InterpolateFunction(PP, JP, RP) {
        return AP.o.Lerp(PP, JP, RP)
      }
      vector2InterpolateFunctionWithTangents(PP, JP, RP, fP, sP) {
        return AP.o.Hermite(PP, JP, RP, fP, sP)
      }
      sizeInterpolateFunction(PP, JP, RP) {
        return lP.c.Lerp(PP, JP, RP)
      }
      color3InterpolateFunction(PP, JP, RP) {
        return fP.c.Lerp(PP, JP, RP)
      }
      color3InterpolateFunctionWithTangents(PP, JP, RP, AP, sP) {
        return fP.c.Hermite(PP, JP, RP, AP, sP)
      }
      color4InterpolateFunction(PP, JP, RP) {
        return fP.g.Lerp(PP, JP, RP)
      }
      color4InterpolateFunctionWithTangents(PP, JP, RP, AP, sP) {
        return fP.g.Hermite(PP, JP, RP, AP, sP)
      }
      _getKeyValue(PP) {
        return "function" === typeof PP ? PP() : PP
      }
      evaluate(PP) {
        return LP.key = 0, this._interpolate(PP, LP)
      }
      _interpolate(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (JP.nP === HP.ANIMATIONLOOPMODE_CONSTANT && JP.repeatCount > 0) return JP.highLimitValue.clone ? JP.highLimitValue.clone() : JP.highLimitValue;
        const AP = this._keys;
        let fP;
        if (this._coreAnimation) fP = this._coreAnimation._key;
        else {
          const sP = AP.length;
          for (fP = JP.key; fP >= 0 && PP < AP[fP].frame;) --fP;
          for (; fP + 1 <= sP - 1 && PP >= AP[fP + 1].frame;) ++fP;
          if (JP.key = fP, fP < 0) return RP ? void 0 : this._getKeyValue(AP[0].value);
          if (fP + 1 > sP - 1) return RP ? void 0 : this._getKeyValue(AP[sP - 1].value);
          this._key = fP
        }
        const sP = AP[fP],
          SP = AP[fP + 1];
        if (RP && (PP === sP.frame || PP === SP.frame)) return;
        const GP = this._getKeyValue(sP.value),
          lP = this._getKeyValue(SP.value);
        if (1 === sP.interpolation) return SP.frame > PP ? GP : lP;
        const wP = void 0 !== sP.outTangent && void 0 !== SP.inTangent,
          IP = SP.frame - sP.frame;
        let gP = (PP - sP.frame) / IP;
        const LP = sP.easingFunction || this.getEasingFunction();
        switch (LP && (gP = LP.ease(gP)), this.dataType) {
          case HP.ANIMATIONTYPE_FLOAT: {
            const PP = wP ? this.floatInterpolateFunctionWithTangents(GP, sP.outTangent * IP, lP, SP.inTangent * IP, gP) : this.floatInterpolateFunction(GP, lP, gP);
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return PP;
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (JP.offsetValue ?? 0) * JP.repeatCount + PP
            }
            break
          }
          case HP.ANIMATIONTYPE_QUATERNION: {
            const PP = wP ? this.quaternionInterpolateFunctionWithTangents(GP, sP.outTangent.scale(IP), lP, SP.inTangent.scale(IP), gP) : this.quaternionInterpolateFunction(GP, lP, gP);
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return PP;
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return PP.addInPlace((JP.offsetValue || jP).scale(JP.repeatCount))
            }
            return PP
          }
          case HP.ANIMATIONTYPE_VECTOR3: {
            const PP = wP ? this.vector3InterpolateFunctionWithTangents(GP, sP.outTangent.scale(IP), lP, SP.inTangent.scale(IP), gP) : this.vector3InterpolateFunction(GP, lP, gP);
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return PP;
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return PP.add((JP.offsetValue || vP).scale(JP.repeatCount))
            }
            break
          }
          case HP.ANIMATIONTYPE_VECTOR2: {
            const PP = wP ? this.vector2InterpolateFunctionWithTangents(GP, sP.outTangent.scale(IP), lP, SP.inTangent.scale(IP), gP) : this.vector2InterpolateFunction(GP, lP, gP);
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return PP;
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return PP.add((JP.offsetValue || yP).scale(JP.repeatCount))
            }
            break
          }
          case HP.ANIMATIONTYPE_SIZE:
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(GP, lP, gP);
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(GP, lP, gP).add((JP.offsetValue || zP).scale(JP.repeatCount))
            }
            break;
          case HP.ANIMATIONTYPE_COLOR3: {
            const PP = wP ? this.color3InterpolateFunctionWithTangents(GP, sP.outTangent.scale(IP), lP, SP.inTangent.scale(IP), gP) : this.color3InterpolateFunction(GP, lP, gP);
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return PP;
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return PP.add((JP.offsetValue || pP).scale(JP.repeatCount))
            }
            break
          }
          case HP.ANIMATIONTYPE_COLOR4: {
            const PP = wP ? this.color4InterpolateFunctionWithTangents(GP, sP.outTangent.scale(IP), lP, SP.inTangent.scale(IP), gP) : this.color4InterpolateFunction(GP, lP, gP);
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return PP;
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return PP.add((JP.offsetValue || xP).scale(JP.repeatCount))
            }
            break
          }
          case HP.ANIMATIONTYPE_MATRIX:
            switch (JP.nP) {
              case HP.ANIMATIONLOOPMODE_CYCLE:
              case HP.ANIMATIONLOOPMODE_CONSTANT:
              case HP.ANIMATIONLOOPMODE_YOYO:
                return HP.AllowMatricesInterpolation ? this.matrixInterpolateFunction(GP, lP, gP, JP.workValue) : GP;
              case HP.ANIMATIONLOOPMODE_RELATIVE:
              case HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return GP
            }
        }
        return 0
      }
      matrixInterpolateFunction(PP, JP, RP, fP) {
        return HP.AllowMatrixDecomposeForInterpolation ? fP ? (AP.d.DecomposeLerpToRef(PP, JP, RP, fP), fP) : AP.d.DecomposeLerp(PP, JP, RP) : fP ? (AP.d.LerpToRef(PP, JP, RP, fP), fP) : AP.d.Lerp(PP, JP, RP)
      }
      clone() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = new HP(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.nP);
        if (JP.enableBlending = this.enableBlending, JP.blendingSpeed = this.blendingSpeed, this._keys && JP.setKeys(this._keys, !1, PP), this._ranges) {
          JP._ranges = {};
          for (const PP in this._ranges) {
            const RP = this._ranges[PP];
            RP && (JP._ranges[PP] = RP.clone())
          }
        }
        return JP
      }
      setKeys(PP) {
        let JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = PP;
        else if (this._keys = PP.slice(0), JP)
          for (let RP = 0; RP < this._keys.length; RP++) {
            const PP = this._keys[RP];
            this._keys[RP] = {
              frame: PP.frame,
              value: PP.value.clone ? PP.value.clone() : PP.value,
              inTangent: PP.inTangent && PP.inTangent.clone ? PP.inTangent.clone() : PP.inTangent,
              outTangent: PP.outTangent && PP.outTangent.clone ? PP.outTangent.clone() : PP.outTangent,
              interpolation: PP.interpolation,
              lockedTangent: PP.lockedTangent,
              easingFunction: PP.easingFunction
            }
          }
      }
      createKeyForFrame(PP) {
        LP.key = 0;
        const JP = this._interpolate(PP, LP, !0);
        if (!JP) return this._keys[LP.key].frame === PP ? LP.key : LP.key + 1;
        const RP = {
          frame: PP,
          value: JP.clone ? JP.clone() : JP
        };
        return this._keys.splice(LP.key + 1, 0, RP), LP.key + 1
      }
      serialize() {
        const PP = {};
        PP.name = this.name, PP.property = this.targetProperty, PP.framePerSecond = this.framePerSecond, PP.dataType = this.dataType, PP.loopBehavior = this.nP, PP.enableBlending = this.enableBlending, PP.blendingSpeed = this.blendingSpeed;
        const JP = this.dataType;
        PP.keys = [];
        const RP = this.getKeys();
        for (let AP = 0; AP < RP.length; AP++) {
          const fP = RP[AP],
            sP = {};
          switch (sP.frame = fP.frame, JP) {
            case HP.ANIMATIONTYPE_FLOAT:
              sP.values = [fP.value], void 0 !== fP.inTangent && sP.values.push(fP.inTangent), void 0 !== fP.outTangent && (void 0 === fP.inTangent && sP.values.push(void 0), sP.values.push(fP.outTangent)), void 0 !== fP.interpolation && (void 0 === fP.inTangent && sP.values.push(void 0), void 0 === fP.outTangent && sP.values.push(void 0), sP.values.push(fP.interpolation));
              break;
            case HP.ANIMATIONTYPE_QUATERNION:
            case HP.ANIMATIONTYPE_MATRIX:
            case HP.ANIMATIONTYPE_VECTOR3:
            case HP.ANIMATIONTYPE_COLOR3:
            case HP.ANIMATIONTYPE_COLOR4:
              sP.values = fP.value.sGP(), void 0 != fP.inTangent && sP.values.push(fP.inTangent.sGP()), void 0 != fP.outTangent && (void 0 === fP.inTangent && sP.values.push(void 0), sP.values.push(fP.outTangent.sGP())), void 0 !== fP.interpolation && (void 0 === fP.inTangent && sP.values.push(void 0), void 0 === fP.outTangent && sP.values.push(void 0), sP.values.push(fP.interpolation))
          }
          PP.keys.push(sP)
        }
        PP.Dp = [];
        for (const AP in this._ranges) {
          const JP = this._ranges[AP];
          if (!JP) continue;
          const RP = {};
          RP.name = AP, RP.from = JP.from, RP.to = JP.to, PP.Dp.push(RP)
        }
        return PP
      }
      static _UniversalLerp(PP, JP, RP) {
        const AP = PP.constructor;
        return AP.Lerp ? AP.Lerp(PP, JP, RP) : AP.Slerp ? AP.Slerp(PP, JP, RP) : PP.toFixed ? PP * (1 - RP) + RP * JP : JP
      }
    }

    function ZP(PP, JP, RP) {
      let fP;
      fP = "object" === typeof JP ? JP : {
        referenceFrame: JP ?? 0,
        range: RP,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let sP = PP;
      fP.cloneOriginalAnimation && (sP = PP.clone(), sP.name = fP.clonedAnimationName || sP.name);
      const SP = sP.getKeys();
      if (!SP.length) return sP;
      const GP = fP.referenceFrame && fP.referenceFrame >= 0 ? fP.referenceFrame : 0;
      let lP = 0;
      const wP = SP[0];
      let IP = SP.length - 1;
      const gP = SP[IP],
        jP = {
          referenceValue: wP.value,
          referencePosition: AP.m.Cy[0],
          referenceQuaternion: AP.m.Quaternion[0],
          referenceScaling: AP.m.Cy[1],
          keyPosition: AP.m.Cy[2],
          keyQuaternion: AP.m.Quaternion[1],
          keyScaling: AP.m.Cy[3]
        };
      let vP = wP.frame,
        yP = gP.frame;
      if (fP.range) {
        const PP = sP.getRange(fP.range);
        PP && (vP = PP.from, yP = PP.to)
      } else vP = fP.fromFrame ?? vP, yP = fP.toFrame ?? yP;
      vP !== wP.frame && (lP = sP.createKeyForFrame(vP)), yP !== gP.frame && (IP = sP.createKeyForFrame(yP));
      const zP = sP.getKeys();
      if (1 === zP.length) {
        const PP = sP._getKeyValue(zP[0].value);
        jP.referenceValue = PP.clone ? PP.clone() : PP
      } else if (GP <= wP.frame) {
        const PP = sP._getKeyValue(wP.value);
        jP.referenceValue = PP.clone ? PP.clone() : PP
      } else if (GP >= gP.frame) {
        const PP = sP._getKeyValue(gP.value);
        jP.referenceValue = PP.clone ? PP.clone() : PP
      } else {
        LP.key = 0;
        const PP = sP._interpolate(GP, LP);
        jP.referenceValue = PP.clone ? PP.clone() : PP
      }
      sP.dataType === HP.ANIMATIONTYPE_QUATERNION ? jP.referenceValue.normalize().conjugateInPlace() : sP.dataType === HP.ANIMATIONTYPE_MATRIX && (jP.referenceValue.decompose(jP.referenceScaling, jP.referenceQuaternion, jP.referencePosition), jP.referenceQuaternion.normalize().conjugateInPlace());
      let pP = Number.MAX_VALUE;
      const xP = fP.clipKeys ? [] : null;
      for (let LP = lP; LP <= IP; LP++) {
        let PP = zP[LP];
        if ((xP || fP.cloneOriginalAnimation) && (PP = {
            frame: PP.frame,
            value: PP.value.clone ? PP.value.clone() : PP.value,
            inTangent: PP.inTangent,
            outTangent: PP.outTangent,
            interpolation: PP.interpolation,
            lockedTangent: PP.lockedTangent,
            easingFunction: PP.easingFunction
          }, xP && (pP === Number.MAX_VALUE && (pP = PP.frame), PP.frame -= pP, xP.push(PP))), !LP || sP.dataType === HP.ANIMATIONTYPE_FLOAT || PP.value !== wP.value) switch (sP.dataType) {
          case HP.ANIMATIONTYPE_MATRIX:
            PP.value.decompose(jP.keyScaling, jP.keyQuaternion, jP.keyPosition), jP.keyPosition.DIP(jP.referencePosition), jP.keyScaling.divideInPlace(jP.referenceScaling), jP.referenceQuaternion.multiplyToRef(jP.keyQuaternion, jP.keyQuaternion), AP.d.ComposeToRef(jP.keyScaling, jP.keyQuaternion, jP.keyPosition, PP.value);
            break;
          case HP.ANIMATIONTYPE_QUATERNION:
            jP.referenceValue.multiplyToRef(PP.value, PP.value);
            break;
          case HP.ANIMATIONTYPE_VECTOR2:
          case HP.ANIMATIONTYPE_VECTOR3:
          case HP.ANIMATIONTYPE_COLOR3:
          case HP.ANIMATIONTYPE_COLOR4:
            PP.value.subtractToRef(jP.referenceValue, PP.value);
            break;
          case HP.ANIMATIONTYPE_SIZE:
            PP.value.width -= jP.referenceValue.width, PP.value.height -= jP.referenceValue.height;
            break;
          default:
            PP.value -= jP.referenceValue
        }
      }
      return xP && sP.setKeys(xP, !0), sP
    }

    function nP(PP, JP, RP, AP) {
      const fP = new HP(PP + "Animation", PP, RP, JP, HP.ANIMATIONLOOPMODE_CONSTANT);
      return fP.setEasingFunction(AP), fP
    }

    function DP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
      const gP = HP._PrepareAnimation(PP, RP, AP, fP, sP, SP, GP, lP);
      return gP ? (JP.YM && (IP = JP.YM()), IP ? IP.beginDirectAnimation(JP, [gP], 0, fP, gP.nP !== HP.ANIMATIONLOOPMODE_CONSTANT, 1, wP) : null) : null
    }

    function TP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
      const gP = HP._PrepareAnimation(PP, AP, fP, sP, SP, GP, lP, wP);
      if (!gP) return null;
      return JP.YM().beginDirectHierarchyAnimation(JP, RP, [gP], 0, sP, 1 === gP.nP, 1, IP)
    }

    function hP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
      const IP = HP._PrepareAnimation(PP, RP, AP, fP, sP, SP, GP, lP);
      return IP ? (JP.animations.push(IP), JP.YM().beginAnimation(JP, 0, fP, 1 === IP.nP, 1, wP)) : null
    }

    function aP(PP, JP, RP, AP, fP, sP, SP) {
      let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        lP = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        wP = arguments.length > 9 ? arguments[9] : void 0;
      if (SP <= 0) return RP[PP] = JP, GP && GP(), null;
      const IP = fP * (SP / 1e3);
      sP.setKeys(wP ?? [{
        frame: 0,
        value: RP[PP].clone ? RP[PP].clone() : RP[PP]
      }, {
        frame: IP,
        value: JP
      }]), RP.animations || (RP.animations = []), RP.animations.push(sP);
      return AP.beginAnimation(RP, 0, IP, !1, 1, GP ?? void 0, void 0, lP)
    }

    function YP(PP, JP) {
      IP.d.AppendSerializedAnimations(PP, JP)
    }

    function iP(PP) {
      const JP = new HP(PP.name, PP.property, PP.framePerSecond, PP.dataType, PP.loopBehavior),
        RP = PP.dataType,
        sP = [];
      let SP, GP;
      for (PP.enableBlending && (JP.enableBlending = PP.enableBlending), PP.blendingSpeed && (JP.blendingSpeed = PP.blendingSpeed), GP = 0; GP < PP.keys.length; GP++) {
        const JP = PP.keys[GP];
        let lP, wP, IP;
        switch (RP) {
          case HP.ANIMATIONTYPE_FLOAT:
            SP = JP.values[0], JP.values.length >= 2 && (lP = JP.values[1]), JP.values.length >= 3 && (wP = JP.values[2]), JP.values.length >= 4 && (IP = JP.values[3]);
            break;
          case HP.ANIMATIONTYPE_QUATERNION:
            if (SP = AP.g.FromArray(JP.values), JP.values.length >= 8) {
              const PP = AP.g.FromArray(JP.values.slice(4, 8));
              PP.equals(AP.g.Zero()) || (lP = PP)
            }
            if (JP.values.length >= 12) {
              const PP = AP.g.FromArray(JP.values.slice(8, 12));
              PP.equals(AP.g.Zero()) || (wP = PP)
            }
            JP.values.length >= 13 && (IP = JP.values[12]);
            break;
          case HP.ANIMATIONTYPE_MATRIX:
            SP = AP.d.FromArray(JP.values), JP.values.length >= 17 && (IP = JP.values[16]);
            break;
          case HP.ANIMATIONTYPE_COLOR3:
            SP = fP.c.FromArray(JP.values), JP.values[3] && (lP = fP.c.FromArray(JP.values[3])), JP.values[4] && (wP = fP.c.FromArray(JP.values[4])), JP.values[5] && (IP = JP.values[5]);
            break;
          case HP.ANIMATIONTYPE_COLOR4:
            SP = fP.g.FromArray(JP.values), JP.values[4] && (lP = fP.g.FromArray(JP.values[4])), JP.values[5] && (wP = fP.g.FromArray(JP.values[5])), JP.values[6] && (IP = JP.values[6]);
            break;
          case HP.ANIMATIONTYPE_VECTOR3:
          default:
            SP = AP.s.FromArray(JP.values), JP.values[3] && (lP = AP.s.FromArray(JP.values[3])), JP.values[4] && (wP = AP.s.FromArray(JP.values[4])), JP.values[5] && (IP = JP.values[5])
        }
        const gP = {};
        gP.frame = JP.frame, gP.value = SP, void 0 != lP && (gP.inTangent = lP), void 0 != wP && (gP.outTangent = wP), void 0 != IP && (gP.interpolation = IP), sP.push(gP)
      }
      if (JP.setKeys(sP), PP.Dp)
        for (GP = 0; GP < PP.Dp.length; GP++) SP = PP.Dp[GP], JP.createRange(SP.name, SP.from, SP.to);
      return JP
    }
    async function WP(PP, JP) {
      return await new Promise(((RP, AP) => {
        const fP = new wP.e;
        fP.addEventListener("readystatechange", (() => {
          if (4 == fP.readyState)
            if (200 == fP.status) {
              let JP = JSON.parse(fP.responseText);
              if (JP.animations && (JP = JP.animations), JP.length) {
                const PP = [];
                for (const RP of JP) PP.push(iP(RP));
                RP(PP)
              } else {
                const AP = iP(JP);
                PP && (AP.name = PP), RP(AP)
              }
            } else AP("Unable to load the animation")
        })), fP.open("GET", JP), fP.send()
      }))
    }
    async function mP(PP) {
      const JP = this?.SnippetUrl ?? HP.SnippetUrl;
      return await new Promise(((RP, AP) => {
        const fP = new wP.e;
        fP.addEventListener("readystatechange", (() => {
          if (4 == fP.readyState)
            if (200 == fP.status) {
              const JP = JSON.parse(JSON.parse(fP.responseText).jsonPayload);
              if (JP.animations) {
                const AP = JSON.parse(JP.animations),
                  fP = [];
                for (const JP of AP.animations) {
                  const RP = iP(JP);
                  RP.snippetId = PP, fP.push(RP)
                }
                RP(fP)
              } else {
                const AP = iP(JSON.parse(JP.animation));
                AP.snippetId = PP, RP(AP)
              }
            } else AP("Unable to load the snippet " + PP)
        })), fP.open("GET", JP + "/" + PP.replace(/#/g, "/")), fP.send()
      }))
    }
    HP._UniqueIdGenerator = 0, HP.AllowMatricesInterpolation = !1, HP.AllowMatrixDecomposeForInterpolation = !0, HP.InheritOriginalValueFromActiveAnimations = !1, HP.SnippetUrl = "https://snippet.babylonjs.com", HP.ANIMATIONTYPE_FLOAT = 0, HP.ANIMATIONTYPE_VECTOR3 = 1, HP.ANIMATIONTYPE_QUATERNION = 2, HP.ANIMATIONTYPE_MATRIX = 3, HP.ANIMATIONTYPE_COLOR3 = 4, HP.ANIMATIONTYPE_COLOR4 = 7, HP.ANIMATIONTYPE_VECTOR2 = 5, HP.ANIMATIONTYPE_SIZE = 6, HP.ANIMATIONLOOPMODE_RELATIVE = 0, HP.ANIMATIONLOOPMODE_CYCLE = 1, HP.ANIMATIONLOOPMODE_CONSTANT = 2, HP.ANIMATIONLOOPMODE_YOYO = 4, HP.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const OP = mP;
    let rP = !1;

    function XP() {
      rP || (rP = !0, HP.Parse = iP, HP.ParseFromFileAsync = WP, HP.ParseFromSnippetAsync = mP, HP.CreateFromSnippetAsync = OP, HP.CreateAnimation = nP, HP.CreateAndStartAnimation = DP, HP.CreateAndStartHierarchyAnimation = TP, HP.CreateMergeAndStartAnimation = hP, HP.MakeAnimationAdditive = ZP, HP.TransitionTo = aP, HP.AppendSerializedAnimations = YP, (0, gP.f)("BABYLON.Animation", HP), GP.e._AnimationRangeFactory = (PP, JP, RP) => new SP.e(PP, JP, RP))
    }
  },
  45614: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      constructor(PP, JP, RP) {
        this.name = PP, this.from = JP, this.to = RP
      }
      clone() {
        return new AP(this.name, this.from, this.to)
      }
    }
  },
  45675: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP.c,
      f: () => AP.k
    });
    var AP = RP(44680);
    (0, AP.e)()
  },
  45655: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP.h
    });
    var AP = RP(45023);
    (0, AP.e)()
  },
  45641: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP.e
    });
    var AP = RP(45013);
    (0, AP.h)()
  },
  45680: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP.c
    });
    var AP = RP(44955);
    (0, AP.g)()
  },
  45623: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => AP.g
    });
    var AP = RP(44993);
    (0, AP.c)()
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);