export const id = 316;
export const ids = [316];
export const modules = {
  43433: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => RC,
      g: () => dC,
      j: () => yC,
      k: () => iC,
      m: () => hC,
      p: () => rC,
      r: () => QC,
      s: () => kC
    });
    var oC = lC(39144),
      aC = lC(39268),
      PC = lC(39177),
      AC = lC(43439),
      KC = lC(42763),
      LC = lC(42552),
      vC = lC(42594),
      bC = lC(42557),
      cC = lC(39182);
    const hC = Object.freeze(new oC.e(0, 0, 0, 0)),
      kC = Object.freeze(oC.k.Zero()),
      QC = Object.freeze(oC.i.Zero()),
      rC = Object.freeze(LC.b.Zero()),
      yC = Object.freeze(aC.e.Black()),
      iC = Object.freeze(new aC.f(0, 0, 0, 0)),
      XC = {
        key: 0,
        repeatCount: 0,
        EP: 2
      };
    class RC {
      static _PrepareAnimation(CC, DC, lC, PC, AC, KC, vC, bC) {
        let cC;
        if (!isNaN(parseFloat(AC)) && isFinite(AC) ? cC = RC.ANIMATIONTYPE_FLOAT : AC instanceof oC.e ? cC = RC.ANIMATIONTYPE_QUATERNION : AC instanceof oC.k ? cC = RC.ANIMATIONTYPE_VECTOR3 : AC instanceof oC.i ? cC = RC.ANIMATIONTYPE_VECTOR2 : AC instanceof aC.e ? cC = RC.ANIMATIONTYPE_COLOR3 : AC instanceof aC.f ? cC = RC.ANIMATIONTYPE_COLOR4 : AC instanceof LC.b && (cC = RC.ANIMATIONTYPE_SIZE), void 0 == cC) return null;
        const hC = new RC(CC, DC, lC, cC, vC),
          kC = [{
            frame: 0,
            value: AC
          }, {
            frame: PC,
            value: KC
          }];
        return hC.setKeys(kC), void 0 !== bC && hC.setEasingFunction(bC), hC
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const CC of this._runtimeAnimations)
          if (!CC.isStopped()) return !0;
        return !1
      }
      constructor(CC, DC, lC, oC, aC, PC) {
        this.name = CC, this.targetProperty = DC, this.framePerSecond = lC, this.dataType = oC, this.EP = aC, this.enableBlending = PC, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = DC.split("."), this.dataType = oC, this.EP = void 0 === aC ? RC.ANIMATIONLOOPMODE_CYCLE : aC, this.uniqueId = RC._UniqueIdGenerator++
      }
      toString(CC) {
        let DC = "Name: " + this.name + ", property: " + this.targetProperty;
        if (DC += ", datatype: " + ["Float", "tQ", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], DC += ", nKeys: " + (this._keys ? this._keys.length : "none"), DC += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), CC) {
          DC += ", Ranges: {";
          let CC = !0;
          for (const lC in this._ranges) CC || (DC += ", "), CC = !1, DC += lC;
          DC += "}"
        }
        return DC
      }
      addEvent(CC) {
        this._events.push(CC), this._events.sort(((CC, DC) => CC.frame - DC.frame))
      }
      removeEvents(CC) {
        for (let DC = 0; DC < this._events.length; DC++) this._events[DC].frame === CC && (this._events.splice(DC, 1), DC--)
      }
      getEvents() {
        return this._events
      }
      createRange(CC, DC, lC) {
        this._ranges[CC] || (this._ranges[CC] = new AC.d(CC, DC, lC))
      }
      deleteRange(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const lC = this._ranges[CC];
        if (lC) {
          if (DC) {
            const CC = lC.from,
              DC = lC.to;
            for (let lC = this._keys.length - 1; lC >= 0; lC--) this._keys[lC].frame >= CC && this._keys[lC].frame <= DC && this._keys.splice(lC, 1)
          }
          this._ranges[CC] = null
        }
      }
      getRange(CC) {
        return this._ranges[CC]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let CC = 0;
        for (let DC = 0, lC = this._keys.length; DC < lC; DC++) CC < this._keys[DC].frame && (CC = this._keys[DC].frame);
        return CC
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(CC) {
        this._easingFunction = CC
      }
      floatInterpolateFunction(CC, DC, lC) {
        return (0, PC.Lerp)(CC, DC, lC)
      }
      floatInterpolateFunctionWithTangents(CC, DC, lC, oC, aC) {
        return (0, PC.Hermite)(CC, DC, lC, oC, aC)
      }
      quaternionInterpolateFunction(CC, DC, lC) {
        return oC.e.Slerp(CC, DC, lC)
      }
      quaternionInterpolateFunctionWithTangents(CC, DC, lC, aC, PC) {
        return oC.e.Hermite(CC, DC, lC, aC, PC).normalize()
      }
      vector3InterpolateFunction(CC, DC, lC) {
        return oC.k.Lerp(CC, DC, lC)
      }
      vector3InterpolateFunctionWithTangents(CC, DC, lC, aC, PC) {
        return oC.k.Hermite(CC, DC, lC, aC, PC)
      }
      vector2InterpolateFunction(CC, DC, lC) {
        return oC.i.Lerp(CC, DC, lC)
      }
      vector2InterpolateFunctionWithTangents(CC, DC, lC, aC, PC) {
        return oC.i.Hermite(CC, DC, lC, aC, PC)
      }
      sizeInterpolateFunction(CC, DC, lC) {
        return LC.b.Lerp(CC, DC, lC)
      }
      color3InterpolateFunction(CC, DC, lC) {
        return aC.e.Lerp(CC, DC, lC)
      }
      color3InterpolateFunctionWithTangents(CC, DC, lC, oC, PC) {
        return aC.e.Hermite(CC, DC, lC, oC, PC)
      }
      color4InterpolateFunction(CC, DC, lC) {
        return aC.f.Lerp(CC, DC, lC)
      }
      color4InterpolateFunctionWithTangents(CC, DC, lC, oC, PC) {
        return aC.f.Hermite(CC, DC, lC, oC, PC)
      }
      _getKeyValue(CC) {
        return "function" === typeof CC ? CC() : CC
      }
      evaluate(CC) {
        return XC.key = 0, this._interpolate(CC, XC)
      }
      _interpolate(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (DC.EP === RC.ANIMATIONLOOPMODE_CONSTANT && DC.repeatCount > 0) return DC.highLimitValue.clone ? DC.highLimitValue.clone() : DC.highLimitValue;
        const oC = this._keys;
        let aC;
        if (this._coreAnimation) aC = this._coreAnimation._key;
        else {
          const PC = oC.length;
          for (aC = DC.key; aC >= 0 && CC < oC[aC].frame;) --aC;
          for (; aC + 1 <= PC - 1 && CC >= oC[aC + 1].frame;) ++aC;
          if (DC.key = aC, aC < 0) return lC ? void 0 : this._getKeyValue(oC[0].value);
          if (aC + 1 > PC - 1) return lC ? void 0 : this._getKeyValue(oC[PC - 1].value);
          this._key = aC
        }
        const PC = oC[aC],
          AC = oC[aC + 1];
        if (lC && (CC === PC.frame || CC === AC.frame)) return;
        const KC = this._getKeyValue(PC.value),
          LC = this._getKeyValue(AC.value);
        if (1 === PC.interpolation) return AC.frame > CC ? KC : LC;
        const vC = void 0 !== PC.outTangent && void 0 !== AC.inTangent,
          bC = AC.frame - PC.frame;
        let cC = (CC - PC.frame) / bC;
        const XC = PC.easingFunction || this.getEasingFunction();
        switch (XC && (cC = XC.ease(cC)), this.dataType) {
          case RC.ANIMATIONTYPE_FLOAT: {
            const CC = vC ? this.floatInterpolateFunctionWithTangents(KC, PC.outTangent * bC, LC, AC.inTangent * bC, cC) : this.floatInterpolateFunction(KC, LC, cC);
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return CC;
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (DC.offsetValue ?? 0) * DC.repeatCount + CC
            }
            break
          }
          case RC.ANIMATIONTYPE_QUATERNION: {
            const CC = vC ? this.quaternionInterpolateFunctionWithTangents(KC, PC.outTangent.scale(bC), LC, AC.inTangent.scale(bC), cC) : this.quaternionInterpolateFunction(KC, LC, cC);
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return CC;
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return CC.addInPlace((DC.offsetValue || hC).scale(DC.repeatCount))
            }
            return CC
          }
          case RC.ANIMATIONTYPE_VECTOR3: {
            const CC = vC ? this.vector3InterpolateFunctionWithTangents(KC, PC.outTangent.scale(bC), LC, AC.inTangent.scale(bC), cC) : this.vector3InterpolateFunction(KC, LC, cC);
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return CC;
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return CC.add((DC.offsetValue || kC).scale(DC.repeatCount))
            }
            break
          }
          case RC.ANIMATIONTYPE_VECTOR2: {
            const CC = vC ? this.vector2InterpolateFunctionWithTangents(KC, PC.outTangent.scale(bC), LC, AC.inTangent.scale(bC), cC) : this.vector2InterpolateFunction(KC, LC, cC);
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return CC;
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return CC.add((DC.offsetValue || QC).scale(DC.repeatCount))
            }
            break
          }
          case RC.ANIMATIONTYPE_SIZE:
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(KC, LC, cC);
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(KC, LC, cC).add((DC.offsetValue || rC).scale(DC.repeatCount))
            }
            break;
          case RC.ANIMATIONTYPE_COLOR3: {
            const CC = vC ? this.color3InterpolateFunctionWithTangents(KC, PC.outTangent.scale(bC), LC, AC.inTangent.scale(bC), cC) : this.color3InterpolateFunction(KC, LC, cC);
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return CC;
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return CC.add((DC.offsetValue || yC).scale(DC.repeatCount))
            }
            break
          }
          case RC.ANIMATIONTYPE_COLOR4: {
            const CC = vC ? this.color4InterpolateFunctionWithTangents(KC, PC.outTangent.scale(bC), LC, AC.inTangent.scale(bC), cC) : this.color4InterpolateFunction(KC, LC, cC);
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return CC;
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return CC.add((DC.offsetValue || iC).scale(DC.repeatCount))
            }
            break
          }
          case RC.ANIMATIONTYPE_MATRIX:
            switch (DC.EP) {
              case RC.ANIMATIONLOOPMODE_CYCLE:
              case RC.ANIMATIONLOOPMODE_CONSTANT:
              case RC.ANIMATIONLOOPMODE_YOYO:
                return RC.AllowMatricesInterpolation ? this.matrixInterpolateFunction(KC, LC, cC, DC.workValue) : KC;
              case RC.ANIMATIONLOOPMODE_RELATIVE:
              case RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return KC
            }
        }
        return 0
      }
      matrixInterpolateFunction(CC, DC, lC, aC) {
        return RC.AllowMatrixDecomposeForInterpolation ? aC ? (oC.d.DecomposeLerpToRef(CC, DC, lC, aC), aC) : oC.d.DecomposeLerp(CC, DC, lC) : aC ? (oC.d.LerpToRef(CC, DC, lC, aC), aC) : oC.d.Lerp(CC, DC, lC)
      }
      clone() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = new RC(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.EP);
        if (DC.enableBlending = this.enableBlending, DC.blendingSpeed = this.blendingSpeed, this._keys && DC.setKeys(this._keys, !1, CC), this._ranges) {
          DC._ranges = {};
          for (const CC in this._ranges) {
            const lC = this._ranges[CC];
            lC && (DC._ranges[CC] = lC.clone())
          }
        }
        return DC
      }
      setKeys(CC) {
        let DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = CC;
        else if (this._keys = CC.slice(0), DC)
          for (let lC = 0; lC < this._keys.length; lC++) {
            const CC = this._keys[lC];
            this._keys[lC] = {
              frame: CC.frame,
              value: CC.value.clone ? CC.value.clone() : CC.value,
              inTangent: CC.inTangent && CC.inTangent.clone ? CC.inTangent.clone() : CC.inTangent,
              outTangent: CC.outTangent && CC.outTangent.clone ? CC.outTangent.clone() : CC.outTangent,
              interpolation: CC.interpolation,
              lockedTangent: CC.lockedTangent,
              easingFunction: CC.easingFunction
            }
          }
      }
      createKeyForFrame(CC) {
        XC.key = 0;
        const DC = this._interpolate(CC, XC, !0);
        if (!DC) return this._keys[XC.key].frame === CC ? XC.key : XC.key + 1;
        const lC = {
          frame: CC,
          value: DC.clone ? DC.clone() : DC
        };
        return this._keys.splice(XC.key + 1, 0, lC), XC.key + 1
      }
      serialize() {
        const CC = {};
        CC.name = this.name, CC.property = this.targetProperty, CC.framePerSecond = this.framePerSecond, CC.dataType = this.dataType, CC.loopBehavior = this.EP, CC.enableBlending = this.enableBlending, CC.blendingSpeed = this.blendingSpeed;
        const DC = this.dataType;
        CC.keys = [];
        const lC = this.getKeys();
        for (let oC = 0; oC < lC.length; oC++) {
          const aC = lC[oC],
            PC = {};
          switch (PC.frame = aC.frame, DC) {
            case RC.ANIMATIONTYPE_FLOAT:
              PC.values = [aC.value], void 0 !== aC.inTangent && PC.values.push(aC.inTangent), void 0 !== aC.outTangent && (void 0 === aC.inTangent && PC.values.push(void 0), PC.values.push(aC.outTangent)), void 0 !== aC.interpolation && (void 0 === aC.inTangent && PC.values.push(void 0), void 0 === aC.outTangent && PC.values.push(void 0), PC.values.push(aC.interpolation));
              break;
            case RC.ANIMATIONTYPE_QUATERNION:
            case RC.ANIMATIONTYPE_MATRIX:
            case RC.ANIMATIONTYPE_VECTOR3:
            case RC.ANIMATIONTYPE_COLOR3:
            case RC.ANIMATIONTYPE_COLOR4:
              PC.values = aC.value.OaC(), void 0 != aC.inTangent && PC.values.push(aC.inTangent.OaC()), void 0 != aC.outTangent && (void 0 === aC.inTangent && PC.values.push(void 0), PC.values.push(aC.outTangent.OaC())), void 0 !== aC.interpolation && (void 0 === aC.inTangent && PC.values.push(void 0), void 0 === aC.outTangent && PC.values.push(void 0), PC.values.push(aC.interpolation))
          }
          CC.keys.push(PC)
        }
        CC.Ey = [];
        for (const oC in this._ranges) {
          const DC = this._ranges[oC];
          if (!DC) continue;
          const lC = {};
          lC.name = oC, lC.from = DC.from, lC.to = DC.to, CC.Ey.push(lC)
        }
        return CC
      }
      static _UniversalLerp(CC, DC, lC) {
        const oC = CC.constructor;
        return oC.Lerp ? oC.Lerp(CC, DC, lC) : oC.Slerp ? oC.Slerp(CC, DC, lC) : CC.toFixed ? CC * (1 - lC) + lC * DC : DC
      }
    }

    function EC(CC, DC, lC) {
      let aC;
      aC = "object" === typeof DC ? DC : {
        referenceFrame: DC ?? 0,
        range: lC,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let PC = CC;
      aC.cloneOriginalAnimation && (PC = CC.clone(), PC.name = aC.clonedAnimationName || PC.name);
      const AC = PC.getKeys();
      if (!AC.length) return PC;
      const KC = aC.referenceFrame && aC.referenceFrame >= 0 ? aC.referenceFrame : 0;
      let LC = 0;
      const vC = AC[0];
      let bC = AC.length - 1;
      const cC = AC[bC],
        hC = {
          referenceValue: vC.value,
          referencePosition: oC.g.tQ[0],
          referenceQuaternion: oC.g.Quaternion[0],
          referenceScaling: oC.g.tQ[1],
          keyPosition: oC.g.tQ[2],
          keyQuaternion: oC.g.Quaternion[1],
          keyScaling: oC.g.tQ[3]
        };
      let kC = vC.frame,
        QC = cC.frame;
      if (aC.range) {
        const CC = PC.getRange(aC.range);
        CC && (kC = CC.from, QC = CC.to)
      } else kC = aC.fromFrame ?? kC, QC = aC.toFrame ?? QC;
      kC !== vC.frame && (LC = PC.createKeyForFrame(kC)), QC !== cC.frame && (bC = PC.createKeyForFrame(QC));
      const rC = PC.getKeys();
      if (1 === rC.length) {
        const CC = PC._getKeyValue(rC[0].value);
        hC.referenceValue = CC.clone ? CC.clone() : CC
      } else if (KC <= vC.frame) {
        const CC = PC._getKeyValue(vC.value);
        hC.referenceValue = CC.clone ? CC.clone() : CC
      } else if (KC >= cC.frame) {
        const CC = PC._getKeyValue(cC.value);
        hC.referenceValue = CC.clone ? CC.clone() : CC
      } else {
        XC.key = 0;
        const CC = PC._interpolate(KC, XC);
        hC.referenceValue = CC.clone ? CC.clone() : CC
      }
      PC.dataType === RC.ANIMATIONTYPE_QUATERNION ? hC.referenceValue.normalize().conjugateInPlace() : PC.dataType === RC.ANIMATIONTYPE_MATRIX && (hC.referenceValue.decompose(hC.referenceScaling, hC.referenceQuaternion, hC.referencePosition), hC.referenceQuaternion.normalize().conjugateInPlace());
      let yC = Number.MAX_VALUE;
      const iC = aC.clipKeys ? [] : null;
      for (let XC = LC; XC <= bC; XC++) {
        let CC = rC[XC];
        if ((iC || aC.cloneOriginalAnimation) && (CC = {
            frame: CC.frame,
            value: CC.value.clone ? CC.value.clone() : CC.value,
            inTangent: CC.inTangent,
            outTangent: CC.outTangent,
            interpolation: CC.interpolation,
            lockedTangent: CC.lockedTangent,
            easingFunction: CC.easingFunction
          }, iC && (yC === Number.MAX_VALUE && (yC = CC.frame), CC.frame -= yC, iC.push(CC))), !XC || PC.dataType === RC.ANIMATIONTYPE_FLOAT || CC.value !== vC.value) switch (PC.dataType) {
          case RC.ANIMATIONTYPE_MATRIX:
            CC.value.decompose(hC.keyScaling, hC.keyQuaternion, hC.keyPosition), hC.keyPosition.fKC(hC.referencePosition), hC.keyScaling.divideInPlace(hC.referenceScaling), hC.referenceQuaternion.multiplyToRef(hC.keyQuaternion, hC.keyQuaternion), oC.d.ComposeToRef(hC.keyScaling, hC.keyQuaternion, hC.keyPosition, CC.value);
            break;
          case RC.ANIMATIONTYPE_QUATERNION:
            hC.referenceValue.multiplyToRef(CC.value, CC.value);
            break;
          case RC.ANIMATIONTYPE_VECTOR2:
          case RC.ANIMATIONTYPE_VECTOR3:
          case RC.ANIMATIONTYPE_COLOR3:
          case RC.ANIMATIONTYPE_COLOR4:
            CC.value.subtractToRef(hC.referenceValue, CC.value);
            break;
          case RC.ANIMATIONTYPE_SIZE:
            CC.value.width -= hC.referenceValue.width, CC.value.height -= hC.referenceValue.height;
            break;
          default:
            CC.value -= hC.referenceValue
        }
      }
      return iC && PC.setKeys(iC, !0), PC
    }

    function xC(CC, DC, lC, oC) {
      const aC = new RC(CC + "Animation", CC, lC, DC, RC.ANIMATIONLOOPMODE_CONSTANT);
      return aC.setEasingFunction(oC), aC
    }

    function nC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
      const cC = RC._PrepareAnimation(CC, lC, oC, aC, PC, AC, KC, LC);
      return cC ? (DC.YV && (bC = DC.YV()), bC ? bC.beginDirectAnimation(DC, [cC], 0, aC, cC.EP !== RC.ANIMATIONLOOPMODE_CONSTANT, 1, vC) : null) : null
    }

    function wC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
      const cC = RC._PrepareAnimation(CC, oC, aC, PC, AC, KC, LC, vC);
      if (!cC) return null;
      return DC.YV().beginDirectHierarchyAnimation(DC, lC, [cC], 0, PC, 1 === cC.EP, 1, bC)
    }

    function uC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
      const bC = RC._PrepareAnimation(CC, lC, oC, aC, PC, AC, KC, LC);
      return bC ? (DC.animations.push(bC), DC.YV().beginAnimation(DC, 0, aC, 1 === bC.EP, 1, vC)) : null
    }

    function jC(CC, DC, lC, oC, aC, PC, AC) {
      let KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        LC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        vC = arguments.length > 9 ? arguments[9] : void 0;
      if (AC <= 0) return lC[CC] = DC, KC && KC(), null;
      const bC = aC * (AC / 1e3);
      PC.setKeys(vC ?? [{
        frame: 0,
        value: lC[CC].clone ? lC[CC].clone() : lC[CC]
      }, {
        frame: bC,
        value: DC
      }]), lC.animations || (lC.animations = []), lC.animations.push(PC);
      return oC.beginAnimation(lC, 0, bC, !1, 1, KC ?? void 0, void 0, LC)
    }

    function SC(CC, DC) {
      bC.e.AppendSerializedAnimations(CC, DC)
    }

    function BC(CC) {
      const DC = new RC(CC.name, CC.property, CC.framePerSecond, CC.dataType, CC.loopBehavior),
        lC = CC.dataType,
        PC = [];
      let AC, KC;
      for (CC.enableBlending && (DC.enableBlending = CC.enableBlending), CC.blendingSpeed && (DC.blendingSpeed = CC.blendingSpeed), KC = 0; KC < CC.keys.length; KC++) {
        const DC = CC.keys[KC];
        let LC, vC, bC;
        switch (lC) {
          case RC.ANIMATIONTYPE_FLOAT:
            AC = DC.values[0], DC.values.length >= 2 && (LC = DC.values[1]), DC.values.length >= 3 && (vC = DC.values[2]), DC.values.length >= 4 && (bC = DC.values[3]);
            break;
          case RC.ANIMATIONTYPE_QUATERNION:
            if (AC = oC.e.FromArray(DC.values), DC.values.length >= 8) {
              const CC = oC.e.FromArray(DC.values.slice(4, 8));
              CC.equals(oC.e.Zero()) || (LC = CC)
            }
            if (DC.values.length >= 12) {
              const CC = oC.e.FromArray(DC.values.slice(8, 12));
              CC.equals(oC.e.Zero()) || (vC = CC)
            }
            DC.values.length >= 13 && (bC = DC.values[12]);
            break;
          case RC.ANIMATIONTYPE_MATRIX:
            AC = oC.d.FromArray(DC.values), DC.values.length >= 17 && (bC = DC.values[16]);
            break;
          case RC.ANIMATIONTYPE_COLOR3:
            AC = aC.e.FromArray(DC.values), DC.values[3] && (LC = aC.e.FromArray(DC.values[3])), DC.values[4] && (vC = aC.e.FromArray(DC.values[4])), DC.values[5] && (bC = DC.values[5]);
            break;
          case RC.ANIMATIONTYPE_COLOR4:
            AC = aC.f.FromArray(DC.values), DC.values[4] && (LC = aC.f.FromArray(DC.values[4])), DC.values[5] && (vC = aC.f.FromArray(DC.values[5])), DC.values[6] && (bC = DC.values[6]);
            break;
          case RC.ANIMATIONTYPE_VECTOR3:
          default:
            AC = oC.k.FromArray(DC.values), DC.values[3] && (LC = oC.k.FromArray(DC.values[3])), DC.values[4] && (vC = oC.k.FromArray(DC.values[4])), DC.values[5] && (bC = DC.values[5])
        }
        const cC = {};
        cC.frame = DC.frame, cC.value = AC, void 0 != LC && (cC.inTangent = LC), void 0 != vC && (cC.outTangent = vC), void 0 != bC && (cC.interpolation = bC), PC.push(cC)
      }
      if (DC.setKeys(PC), CC.Ey)
        for (KC = 0; KC < CC.Ey.length; KC++) AC = CC.Ey[KC], DC.createRange(AC.name, AC.from, AC.to);
      return DC
    }
    async function sC(CC, DC) {
      return await new Promise(((lC, oC) => {
        const aC = new vC.e;
        aC.addEventListener("readystatechange", (() => {
          if (4 == aC.readyState)
            if (200 == aC.status) {
              let DC = JSON.parse(aC.responseText);
              if (DC.animations && (DC = DC.animations), DC.length) {
                const CC = [];
                for (const lC of DC) CC.push(BC(lC));
                lC(CC)
              } else {
                const oC = BC(DC);
                CC && (oC.name = CC), lC(oC)
              }
            } else oC("Unable to load the animation")
        })), aC.open("GET", DC), aC.send()
      }))
    }
    async function ZC(CC) {
      const DC = this?.SnippetUrl ?? RC.SnippetUrl;
      return await new Promise(((lC, oC) => {
        const aC = new vC.e;
        aC.addEventListener("readystatechange", (() => {
          if (4 == aC.readyState)
            if (200 == aC.status) {
              const DC = JSON.parse(JSON.parse(aC.responseText).jsonPayload);
              if (DC.animations) {
                const oC = JSON.parse(DC.animations),
                  aC = [];
                for (const DC of oC.animations) {
                  const lC = BC(DC);
                  lC.snippetId = CC, aC.push(lC)
                }
                lC(aC)
              } else {
                const oC = BC(JSON.parse(DC.animation));
                oC.snippetId = CC, lC(oC)
              }
            } else oC("Unable to load the snippet " + CC)
        })), aC.open("GET", DC + "/" + CC.replace(/#/g, "/")), aC.send()
      }))
    }
    RC._UniqueIdGenerator = 0, RC.AllowMatricesInterpolation = !1, RC.AllowMatrixDecomposeForInterpolation = !0, RC.InheritOriginalValueFromActiveAnimations = !1, RC.SnippetUrl = "https://snippet.babylonjs.com", RC.ANIMATIONTYPE_FLOAT = 0, RC.ANIMATIONTYPE_VECTOR3 = 1, RC.ANIMATIONTYPE_QUATERNION = 2, RC.ANIMATIONTYPE_MATRIX = 3, RC.ANIMATIONTYPE_COLOR3 = 4, RC.ANIMATIONTYPE_COLOR4 = 7, RC.ANIMATIONTYPE_VECTOR2 = 5, RC.ANIMATIONTYPE_SIZE = 6, RC.ANIMATIONLOOPMODE_RELATIVE = 0, RC.ANIMATIONLOOPMODE_CYCLE = 1, RC.ANIMATIONLOOPMODE_CONSTANT = 2, RC.ANIMATIONLOOPMODE_YOYO = 4, RC.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const UC = ZC;
    let TC = !1;

    function dC() {
      TC || (TC = !0, RC.Parse = BC, RC.ParseFromFileAsync = sC, RC.ParseFromSnippetAsync = ZC, RC.CreateFromSnippetAsync = UC, RC.CreateAnimation = xC, RC.CreateAndStartAnimation = nC, RC.CreateAndStartHierarchyAnimation = wC, RC.CreateMergeAndStartAnimation = uC, RC.MakeAnimationAdditive = EC, RC.TransitionTo = jC, RC.AppendSerializedAnimations = SC, (0, cC.f)("BABYLON.Animation", RC), KC.c._AnimationRangeFactory = (CC, DC, lC) => new AC.d(CC, DC, lC))
    }
  },
  43439: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor(CC, DC, lC) {
        this.name = CC, this.from = DC, this.to = lC
      }
      clone() {
        return new oC(this.name, this.from, this.to)
      }
    }
  },
  43496: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC.b,
      d: () => oC.l
    });
    var oC = lC(42704);
    (0, oC.e)()
  },
  43471: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.c
    });
    var oC = lC(43006);
    (0, oC.b)()
  },
  43451: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC.c
    });
    var oC = lC(42998);
    (0, oC.g)()
  },
  43504: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC.b
    });
    var oC = lC(42942);
    (0, oC.f)()
  },
  43441: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC.g
    });
    var oC = lC(42975);
    (0, oC.c)()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);