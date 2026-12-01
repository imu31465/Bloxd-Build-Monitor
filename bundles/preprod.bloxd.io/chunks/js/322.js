export const id = 322;
export const ids = [322];
export const modules = {
  43701: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => RF,
      f: () => xF,
      g: () => ZF,
      i: () => yF,
      l: () => gF,
      o: () => sF,
      p: () => lF,
      r: () => iF
    });
    var HF = pF(39410),
      oF = pF(39509),
      vF = pF(39433),
      WF = pF(43704),
      tF = pF(43015),
      KF = pF(42826),
      zF = pF(42860),
      CF = pF(42835),
      qF = pF(39443);
    const gF = Object.freeze(new HF.f(0, 0, 0, 0)),
      iF = Object.freeze(HF.q.Zero()),
      lF = Object.freeze(HF.o.Zero()),
      sF = Object.freeze(KF.b.Zero()),
      ZF = Object.freeze(oF.e.Black()),
      yF = Object.freeze(new oF.h(0, 0, 0, 0)),
      JF = {
        key: 0,
        repeatCount: 0,
        kv: 2
      };
    class RF {
      static _PrepareAnimation(FF, jF, pF, vF, WF, tF, zF, CF) {
        let qF;
        if (!isNaN(parseFloat(WF)) && isFinite(WF) ? qF = RF.ANIMATIONTYPE_FLOAT : WF instanceof HF.f ? qF = RF.ANIMATIONTYPE_QUATERNION : WF instanceof HF.q ? qF = RF.ANIMATIONTYPE_VECTOR3 : WF instanceof HF.o ? qF = RF.ANIMATIONTYPE_VECTOR2 : WF instanceof oF.e ? qF = RF.ANIMATIONTYPE_COLOR3 : WF instanceof oF.h ? qF = RF.ANIMATIONTYPE_COLOR4 : WF instanceof KF.b && (qF = RF.ANIMATIONTYPE_SIZE), void 0 == qF) return null;
        const gF = new RF(FF, jF, pF, qF, zF),
          iF = [{
            frame: 0,
            value: WF
          }, {
            frame: vF,
            value: tF
          }];
        return gF.setKeys(iF), void 0 !== CF && gF.setEasingFunction(CF), gF
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const FF of this._runtimeAnimations)
          if (!FF.isStopped()) return !0;
        return !1
      }
      constructor(FF, jF, pF, HF, oF, vF) {
        this.name = FF, this.targetProperty = jF, this.framePerSecond = pF, this.dataType = HF, this.kv = oF, this.enableBlending = vF, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = jF.split("."), this.dataType = HF, this.kv = void 0 === oF ? RF.ANIMATIONLOOPMODE_CYCLE : oF, this.uniqueId = RF._UniqueIdGenerator++
      }
      toString(FF) {
        let jF = "Name: " + this.name + ", property: " + this.targetProperty;
        if (jF += ", datatype: " + ["Float", "wl", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], jF += ", nKeys: " + (this._keys ? this._keys.length : "none"), jF += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), FF) {
          jF += ", Ranges: {";
          let FF = !0;
          for (const pF in this._ranges) FF || (jF += ", "), FF = !1, jF += pF;
          jF += "}"
        }
        return jF
      }
      addEvent(FF) {
        this._events.push(FF), this._events.sort(((FF, jF) => FF.frame - jF.frame))
      }
      removeEvents(FF) {
        for (let jF = 0; jF < this._events.length; jF++) this._events[jF].frame === FF && (this._events.splice(jF, 1), jF--)
      }
      getEvents() {
        return this._events
      }
      createRange(FF, jF, pF) {
        this._ranges[FF] || (this._ranges[FF] = new WF.d(FF, jF, pF))
      }
      deleteRange(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = this._ranges[FF];
        if (pF) {
          if (jF) {
            const FF = pF.from,
              jF = pF.to;
            for (let pF = this._keys.length - 1; pF >= 0; pF--) this._keys[pF].frame >= FF && this._keys[pF].frame <= jF && this._keys.splice(pF, 1)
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
        for (let jF = 0, pF = this._keys.length; jF < pF; jF++) FF < this._keys[jF].frame && (FF = this._keys[jF].frame);
        return FF
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(FF) {
        this._easingFunction = FF
      }
      floatInterpolateFunction(FF, jF, pF) {
        return (0, vF.Lerp)(FF, jF, pF)
      }
      floatInterpolateFunctionWithTangents(FF, jF, pF, HF, oF) {
        return (0, vF.Hermite)(FF, jF, pF, HF, oF)
      }
      quaternionInterpolateFunction(FF, jF, pF) {
        return HF.f.Slerp(FF, jF, pF)
      }
      quaternionInterpolateFunctionWithTangents(FF, jF, pF, oF, vF) {
        return HF.f.Hermite(FF, jF, pF, oF, vF).normalize()
      }
      vector3InterpolateFunction(FF, jF, pF) {
        return HF.q.Lerp(FF, jF, pF)
      }
      vector3InterpolateFunctionWithTangents(FF, jF, pF, oF, vF) {
        return HF.q.Hermite(FF, jF, pF, oF, vF)
      }
      vector2InterpolateFunction(FF, jF, pF) {
        return HF.o.Lerp(FF, jF, pF)
      }
      vector2InterpolateFunctionWithTangents(FF, jF, pF, oF, vF) {
        return HF.o.Hermite(FF, jF, pF, oF, vF)
      }
      sizeInterpolateFunction(FF, jF, pF) {
        return KF.b.Lerp(FF, jF, pF)
      }
      color3InterpolateFunction(FF, jF, pF) {
        return oF.e.Lerp(FF, jF, pF)
      }
      color3InterpolateFunctionWithTangents(FF, jF, pF, HF, vF) {
        return oF.e.Hermite(FF, jF, pF, HF, vF)
      }
      color4InterpolateFunction(FF, jF, pF) {
        return oF.h.Lerp(FF, jF, pF)
      }
      color4InterpolateFunctionWithTangents(FF, jF, pF, HF, vF) {
        return oF.h.Hermite(FF, jF, pF, HF, vF)
      }
      _getKeyValue(FF) {
        return "function" === typeof FF ? FF() : FF
      }
      evaluate(FF) {
        return JF.key = 0, this._interpolate(FF, JF)
      }
      _interpolate(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (jF.kv === RF.ANIMATIONLOOPMODE_CONSTANT && jF.repeatCount > 0) return jF.highLimitValue.clone ? jF.highLimitValue.clone() : jF.highLimitValue;
        const HF = this._keys;
        let oF;
        if (this._coreAnimation) oF = this._coreAnimation._key;
        else {
          const vF = HF.length;
          for (oF = jF.key; oF >= 0 && FF < HF[oF].frame;) --oF;
          for (; oF + 1 <= vF - 1 && FF >= HF[oF + 1].frame;) ++oF;
          if (jF.key = oF, oF < 0) return pF ? void 0 : this._getKeyValue(HF[0].value);
          if (oF + 1 > vF - 1) return pF ? void 0 : this._getKeyValue(HF[vF - 1].value);
          this._key = oF
        }
        const vF = HF[oF],
          WF = HF[oF + 1];
        if (pF && (FF === vF.frame || FF === WF.frame)) return;
        const tF = this._getKeyValue(vF.value),
          KF = this._getKeyValue(WF.value);
        if (1 === vF.interpolation) return WF.frame > FF ? tF : KF;
        const zF = void 0 !== vF.outTangent && void 0 !== WF.inTangent,
          CF = WF.frame - vF.frame;
        let qF = (FF - vF.frame) / CF;
        const JF = vF.easingFunction || this.getEasingFunction();
        switch (JF && (qF = JF.ease(qF)), this.dataType) {
          case RF.ANIMATIONTYPE_FLOAT: {
            const FF = zF ? this.floatInterpolateFunctionWithTangents(tF, vF.outTangent * CF, KF, WF.inTangent * CF, qF) : this.floatInterpolateFunction(tF, KF, qF);
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (jF.offsetValue ?? 0) * jF.repeatCount + FF
            }
            break
          }
          case RF.ANIMATIONTYPE_QUATERNION: {
            const FF = zF ? this.quaternionInterpolateFunctionWithTangents(tF, vF.outTangent.scale(CF), KF, WF.inTangent.scale(CF), qF) : this.quaternionInterpolateFunction(tF, KF, qF);
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.addInPlace((jF.offsetValue || gF).scale(jF.repeatCount))
            }
            return FF
          }
          case RF.ANIMATIONTYPE_VECTOR3: {
            const FF = zF ? this.vector3InterpolateFunctionWithTangents(tF, vF.outTangent.scale(CF), KF, WF.inTangent.scale(CF), qF) : this.vector3InterpolateFunction(tF, KF, qF);
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((jF.offsetValue || iF).scale(jF.repeatCount))
            }
            break
          }
          case RF.ANIMATIONTYPE_VECTOR2: {
            const FF = zF ? this.vector2InterpolateFunctionWithTangents(tF, vF.outTangent.scale(CF), KF, WF.inTangent.scale(CF), qF) : this.vector2InterpolateFunction(tF, KF, qF);
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((jF.offsetValue || lF).scale(jF.repeatCount))
            }
            break
          }
          case RF.ANIMATIONTYPE_SIZE:
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(tF, KF, qF);
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(tF, KF, qF).add((jF.offsetValue || sF).scale(jF.repeatCount))
            }
            break;
          case RF.ANIMATIONTYPE_COLOR3: {
            const FF = zF ? this.color3InterpolateFunctionWithTangents(tF, vF.outTangent.scale(CF), KF, WF.inTangent.scale(CF), qF) : this.color3InterpolateFunction(tF, KF, qF);
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((jF.offsetValue || ZF).scale(jF.repeatCount))
            }
            break
          }
          case RF.ANIMATIONTYPE_COLOR4: {
            const FF = zF ? this.color4InterpolateFunctionWithTangents(tF, vF.outTangent.scale(CF), KF, WF.inTangent.scale(CF), qF) : this.color4InterpolateFunction(tF, KF, qF);
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return FF;
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return FF.add((jF.offsetValue || yF).scale(jF.repeatCount))
            }
            break
          }
          case RF.ANIMATIONTYPE_MATRIX:
            switch (jF.kv) {
              case RF.ANIMATIONLOOPMODE_CYCLE:
              case RF.ANIMATIONLOOPMODE_CONSTANT:
              case RF.ANIMATIONLOOPMODE_YOYO:
                return RF.AllowMatricesInterpolation ? this.matrixInterpolateFunction(tF, KF, qF, jF.workValue) : tF;
              case RF.ANIMATIONLOOPMODE_RELATIVE:
              case RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tF
            }
        }
        return 0
      }
      matrixInterpolateFunction(FF, jF, pF, oF) {
        return RF.AllowMatrixDecomposeForInterpolation ? oF ? (HF.e.DecomposeLerpToRef(FF, jF, pF, oF), oF) : HF.e.DecomposeLerp(FF, jF, pF) : oF ? (HF.e.LerpToRef(FF, jF, pF, oF), oF) : HF.e.Lerp(FF, jF, pF)
      }
      clone() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = new RF(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.kv);
        if (jF.enableBlending = this.enableBlending, jF.blendingSpeed = this.blendingSpeed, this._keys && jF.setKeys(this._keys, !1, FF), this._ranges) {
          jF._ranges = {};
          for (const FF in this._ranges) {
            const pF = this._ranges[FF];
            pF && (jF._ranges[FF] = pF.clone())
          }
        }
        return jF
      }
      setKeys(FF) {
        let jF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = FF;
        else if (this._keys = FF.slice(0), jF)
          for (let pF = 0; pF < this._keys.length; pF++) {
            const FF = this._keys[pF];
            this._keys[pF] = {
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
        JF.key = 0;
        const jF = this._interpolate(FF, JF, !0);
        if (!jF) return this._keys[JF.key].frame === FF ? JF.key : JF.key + 1;
        const pF = {
          frame: FF,
          value: jF.clone ? jF.clone() : jF
        };
        return this._keys.splice(JF.key + 1, 0, pF), JF.key + 1
      }
      serialize() {
        const FF = {};
        FF.name = this.name, FF.property = this.targetProperty, FF.framePerSecond = this.framePerSecond, FF.dataType = this.dataType, FF.loopBehavior = this.kv, FF.enableBlending = this.enableBlending, FF.blendingSpeed = this.blendingSpeed;
        const jF = this.dataType;
        FF.keys = [];
        const pF = this.getKeys();
        for (let HF = 0; HF < pF.length; HF++) {
          const oF = pF[HF],
            vF = {};
          switch (vF.frame = oF.frame, jF) {
            case RF.ANIMATIONTYPE_FLOAT:
              vF.values = [oF.value], void 0 !== oF.inTangent && vF.values.push(oF.inTangent), void 0 !== oF.outTangent && (void 0 === oF.inTangent && vF.values.push(void 0), vF.values.push(oF.outTangent)), void 0 !== oF.interpolation && (void 0 === oF.inTangent && vF.values.push(void 0), void 0 === oF.outTangent && vF.values.push(void 0), vF.values.push(oF.interpolation));
              break;
            case RF.ANIMATIONTYPE_QUATERNION:
            case RF.ANIMATIONTYPE_MATRIX:
            case RF.ANIMATIONTYPE_VECTOR3:
            case RF.ANIMATIONTYPE_COLOR3:
            case RF.ANIMATIONTYPE_COLOR4:
              vF.values = oF.value.RvF(), void 0 != oF.inTangent && vF.values.push(oF.inTangent.RvF()), void 0 != oF.outTangent && (void 0 === oF.inTangent && vF.values.push(void 0), vF.values.push(oF.outTangent.RvF())), void 0 !== oF.interpolation && (void 0 === oF.inTangent && vF.values.push(void 0), void 0 === oF.outTangent && vF.values.push(void 0), vF.values.push(oF.interpolation))
          }
          FF.keys.push(vF)
        }
        FF.TZ = [];
        for (const HF in this._ranges) {
          const jF = this._ranges[HF];
          if (!jF) continue;
          const pF = {};
          pF.name = HF, pF.from = jF.from, pF.to = jF.to, FF.TZ.push(pF)
        }
        return FF
      }
      static _UniversalLerp(FF, jF, pF) {
        const HF = FF.constructor;
        return HF.Lerp ? HF.Lerp(FF, jF, pF) : HF.Slerp ? HF.Slerp(FF, jF, pF) : FF.toFixed ? FF * (1 - pF) + pF * jF : jF
      }
    }

    function DF(FF, jF, pF) {
      let oF;
      oF = "object" === typeof jF ? jF : {
        referenceFrame: jF ?? 0,
        range: pF,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let vF = FF;
      oF.cloneOriginalAnimation && (vF = FF.clone(), vF.name = oF.clonedAnimationName || vF.name);
      const WF = vF.getKeys();
      if (!WF.length) return vF;
      const tF = oF.referenceFrame && oF.referenceFrame >= 0 ? oF.referenceFrame : 0;
      let KF = 0;
      const zF = WF[0];
      let CF = WF.length - 1;
      const qF = WF[CF],
        gF = {
          referenceValue: zF.value,
          referencePosition: HF.m.wl[0],
          referenceQuaternion: HF.m.Quaternion[0],
          referenceScaling: HF.m.wl[1],
          keyPosition: HF.m.wl[2],
          keyQuaternion: HF.m.Quaternion[1],
          keyScaling: HF.m.wl[3]
        };
      let iF = zF.frame,
        lF = qF.frame;
      if (oF.range) {
        const FF = vF.getRange(oF.range);
        FF && (iF = FF.from, lF = FF.to)
      } else iF = oF.fromFrame ?? iF, lF = oF.toFrame ?? lF;
      iF !== zF.frame && (KF = vF.createKeyForFrame(iF)), lF !== qF.frame && (CF = vF.createKeyForFrame(lF));
      const sF = vF.getKeys();
      if (1 === sF.length) {
        const FF = vF._getKeyValue(sF[0].value);
        gF.referenceValue = FF.clone ? FF.clone() : FF
      } else if (tF <= zF.frame) {
        const FF = vF._getKeyValue(zF.value);
        gF.referenceValue = FF.clone ? FF.clone() : FF
      } else if (tF >= qF.frame) {
        const FF = vF._getKeyValue(qF.value);
        gF.referenceValue = FF.clone ? FF.clone() : FF
      } else {
        JF.key = 0;
        const FF = vF._interpolate(tF, JF);
        gF.referenceValue = FF.clone ? FF.clone() : FF
      }
      vF.dataType === RF.ANIMATIONTYPE_QUATERNION ? gF.referenceValue.normalize().conjugateInPlace() : vF.dataType === RF.ANIMATIONTYPE_MATRIX && (gF.referenceValue.decompose(gF.referenceScaling, gF.referenceQuaternion, gF.referencePosition), gF.referenceQuaternion.normalize().conjugateInPlace());
      let ZF = Number.MAX_VALUE;
      const yF = oF.clipKeys ? [] : null;
      for (let JF = KF; JF <= CF; JF++) {
        let FF = sF[JF];
        if ((yF || oF.cloneOriginalAnimation) && (FF = {
            frame: FF.frame,
            value: FF.value.clone ? FF.value.clone() : FF.value,
            inTangent: FF.inTangent,
            outTangent: FF.outTangent,
            interpolation: FF.interpolation,
            lockedTangent: FF.lockedTangent,
            easingFunction: FF.easingFunction
          }, yF && (ZF === Number.MAX_VALUE && (ZF = FF.frame), FF.frame -= ZF, yF.push(FF))), !JF || vF.dataType === RF.ANIMATIONTYPE_FLOAT || FF.value !== zF.value) switch (vF.dataType) {
          case RF.ANIMATIONTYPE_MATRIX:
            FF.value.decompose(gF.keyScaling, gF.keyQuaternion, gF.keyPosition), gF.keyPosition.ZKF(gF.referencePosition), gF.keyScaling.divideInPlace(gF.referenceScaling), gF.referenceQuaternion.multiplyToRef(gF.keyQuaternion, gF.keyQuaternion), HF.e.ComposeToRef(gF.keyScaling, gF.keyQuaternion, gF.keyPosition, FF.value);
            break;
          case RF.ANIMATIONTYPE_QUATERNION:
            gF.referenceValue.multiplyToRef(FF.value, FF.value);
            break;
          case RF.ANIMATIONTYPE_VECTOR2:
          case RF.ANIMATIONTYPE_VECTOR3:
          case RF.ANIMATIONTYPE_COLOR3:
          case RF.ANIMATIONTYPE_COLOR4:
            FF.value.subtractToRef(gF.referenceValue, FF.value);
            break;
          case RF.ANIMATIONTYPE_SIZE:
            FF.value.width -= gF.referenceValue.width, FF.value.height -= gF.referenceValue.height;
            break;
          default:
            FF.value -= gF.referenceValue
        }
      }
      return yF && vF.setKeys(yF, !0), vF
    }

    function hF(FF, jF, pF, HF) {
      const oF = new RF(FF + "Animation", FF, pF, jF, RF.ANIMATIONLOOPMODE_CONSTANT);
      return oF.setEasingFunction(HF), oF
    }

    function bF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
      const qF = RF._PrepareAnimation(FF, pF, HF, oF, vF, WF, tF, KF);
      return qF ? (jF.TE && (CF = jF.TE()), CF ? CF.beginDirectAnimation(jF, [qF], 0, oF, qF.kv !== RF.ANIMATIONLOOPMODE_CONSTANT, 1, zF) : null) : null
    }

    function OF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
      const qF = RF._PrepareAnimation(FF, HF, oF, vF, WF, tF, KF, zF);
      if (!qF) return null;
      return jF.TE().beginDirectHierarchyAnimation(jF, pF, [qF], 0, vF, 1 === qF.kv, 1, CF)
    }

    function YF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
      const CF = RF._PrepareAnimation(FF, pF, HF, oF, vF, WF, tF, KF);
      return CF ? (jF.animations.push(CF), jF.TE().beginAnimation(jF, 0, oF, 1 === CF.kv, 1, zF)) : null
    }

    function XF(FF, jF, pF, HF, oF, vF, WF) {
      let tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        KF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        zF = arguments.length > 9 ? arguments[9] : void 0;
      if (WF <= 0) return pF[FF] = jF, tF && tF(), null;
      const CF = oF * (WF / 1e3);
      vF.setKeys(zF ?? [{
        frame: 0,
        value: pF[FF].clone ? pF[FF].clone() : pF[FF]
      }, {
        frame: CF,
        value: jF
      }]), pF.animations || (pF.animations = []), pF.animations.push(vF);
      return HF.beginAnimation(pF, 0, CF, !1, 1, tF ?? void 0, void 0, KF)
    }

    function QF(FF, jF) {
      CF.b.AppendSerializedAnimations(FF, jF)
    }

    function mF(FF) {
      const jF = new RF(FF.name, FF.property, FF.framePerSecond, FF.dataType, FF.loopBehavior),
        pF = FF.dataType,
        vF = [];
      let WF, tF;
      for (FF.enableBlending && (jF.enableBlending = FF.enableBlending), FF.blendingSpeed && (jF.blendingSpeed = FF.blendingSpeed), tF = 0; tF < FF.keys.length; tF++) {
        const jF = FF.keys[tF];
        let KF, zF, CF;
        switch (pF) {
          case RF.ANIMATIONTYPE_FLOAT:
            WF = jF.values[0], jF.values.length >= 2 && (KF = jF.values[1]), jF.values.length >= 3 && (zF = jF.values[2]), jF.values.length >= 4 && (CF = jF.values[3]);
            break;
          case RF.ANIMATIONTYPE_QUATERNION:
            if (WF = HF.f.FromArray(jF.values), jF.values.length >= 8) {
              const FF = HF.f.FromArray(jF.values.slice(4, 8));
              FF.equals(HF.f.Zero()) || (KF = FF)
            }
            if (jF.values.length >= 12) {
              const FF = HF.f.FromArray(jF.values.slice(8, 12));
              FF.equals(HF.f.Zero()) || (zF = FF)
            }
            jF.values.length >= 13 && (CF = jF.values[12]);
            break;
          case RF.ANIMATIONTYPE_MATRIX:
            WF = HF.e.FromArray(jF.values), jF.values.length >= 17 && (CF = jF.values[16]);
            break;
          case RF.ANIMATIONTYPE_COLOR3:
            WF = oF.e.FromArray(jF.values), jF.values[3] && (KF = oF.e.FromArray(jF.values[3])), jF.values[4] && (zF = oF.e.FromArray(jF.values[4])), jF.values[5] && (CF = jF.values[5]);
            break;
          case RF.ANIMATIONTYPE_COLOR4:
            WF = oF.h.FromArray(jF.values), jF.values[4] && (KF = oF.h.FromArray(jF.values[4])), jF.values[5] && (zF = oF.h.FromArray(jF.values[5])), jF.values[6] && (CF = jF.values[6]);
            break;
          case RF.ANIMATIONTYPE_VECTOR3:
          default:
            WF = HF.q.FromArray(jF.values), jF.values[3] && (KF = HF.q.FromArray(jF.values[3])), jF.values[4] && (zF = HF.q.FromArray(jF.values[4])), jF.values[5] && (CF = jF.values[5])
        }
        const qF = {};
        qF.frame = jF.frame, qF.value = WF, void 0 != KF && (qF.inTangent = KF), void 0 != zF && (qF.outTangent = zF), void 0 != CF && (qF.interpolation = CF), vF.push(qF)
      }
      if (jF.setKeys(vF), FF.TZ)
        for (tF = 0; tF < FF.TZ.length; tF++) WF = FF.TZ[tF], jF.createRange(WF.name, WF.from, WF.to);
      return jF
    }
    async function IF(FF, jF) {
      return await new Promise(((pF, HF) => {
        const oF = new zF.e;
        oF.addEventListener("readystatechange", (() => {
          if (4 == oF.readyState)
            if (200 == oF.status) {
              let jF = JSON.parse(oF.responseText);
              if (jF.animations && (jF = jF.animations), jF.length) {
                const FF = [];
                for (const pF of jF) FF.push(mF(pF));
                pF(FF)
              } else {
                const HF = mF(jF);
                FF && (HF.name = FF), pF(HF)
              }
            } else HF("Unable to load the animation")
        })), oF.open("GET", jF), oF.send()
      }))
    }
    async function MF(FF) {
      const jF = this?.SnippetUrl ?? RF.SnippetUrl;
      return await new Promise(((pF, HF) => {
        const oF = new zF.e;
        oF.addEventListener("readystatechange", (() => {
          if (4 == oF.readyState)
            if (200 == oF.status) {
              const jF = JSON.parse(JSON.parse(oF.responseText).jsonPayload);
              if (jF.animations) {
                const HF = JSON.parse(jF.animations),
                  oF = [];
                for (const jF of HF.animations) {
                  const pF = mF(jF);
                  pF.snippetId = FF, oF.push(pF)
                }
                pF(oF)
              } else {
                const HF = mF(JSON.parse(jF.animation));
                HF.snippetId = FF, pF(HF)
              }
            } else HF("Unable to load the snippet " + FF)
        })), oF.open("GET", jF + "/" + FF.replace(/#/g, "/")), oF.send()
      }))
    }
    RF._UniqueIdGenerator = 0, RF.AllowMatricesInterpolation = !1, RF.AllowMatrixDecomposeForInterpolation = !0, RF.InheritOriginalValueFromActiveAnimations = !1, RF.SnippetUrl = "https://snippet.babylonjs.com", RF.ANIMATIONTYPE_FLOAT = 0, RF.ANIMATIONTYPE_VECTOR3 = 1, RF.ANIMATIONTYPE_QUATERNION = 2, RF.ANIMATIONTYPE_MATRIX = 3, RF.ANIMATIONTYPE_COLOR3 = 4, RF.ANIMATIONTYPE_COLOR4 = 7, RF.ANIMATIONTYPE_VECTOR2 = 5, RF.ANIMATIONTYPE_SIZE = 6, RF.ANIMATIONLOOPMODE_RELATIVE = 0, RF.ANIMATIONLOOPMODE_CYCLE = 1, RF.ANIMATIONLOOPMODE_CONSTANT = 2, RF.ANIMATIONLOOPMODE_YOYO = 4, RF.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const TF = MF;
    let LF = !1;

    function xF() {
      LF || (LF = !0, RF.Parse = mF, RF.ParseFromFileAsync = IF, RF.ParseFromSnippetAsync = MF, RF.CreateFromSnippetAsync = TF, RF.CreateAnimation = hF, RF.CreateAndStartAnimation = bF, RF.CreateAndStartHierarchyAnimation = OF, RF.CreateMergeAndStartAnimation = YF, RF.MakeAnimationAdditive = DF, RF.TransitionTo = XF, RF.AppendSerializedAnimations = QF, (0, qF.d)("BABYLON.Animation", RF), tF.d._AnimationRangeFactory = (FF, jF, pF) => new WF.d(FF, jF, pF))
    }
  },
  43704: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor(FF, jF, pF) {
        this.name = FF, this.from = jF, this.to = pF
      }
      clone() {
        return new HF(this.name, this.from, this.to)
      }
    }
  },
  43764: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF.b,
      f: () => HF.j
    });
    var HF = pF(42944);
    (0, HF.f)()
  },
  43743: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF.g
    });
    var HF = pF(43248);
    (0, HF.c)()
  },
  43720: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF.b
    });
    var HF = pF(43237);
    (0, HF.c)()
  },
  43766: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.b
    });
    var HF = pF(43187);
    (0, HF.e)()
  },
  43708: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.d
    });
    var HF = pF(43220);
    (0, HF.b)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);