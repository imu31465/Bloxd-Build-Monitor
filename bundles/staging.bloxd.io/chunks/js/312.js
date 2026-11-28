export const id = 312;
export const ids = [312];
export const modules = {
  42930: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => It,
      b: () => Rt,
      f: () => mt,
      j: () => ot,
      n: () => rt,
      q: () => pt,
      u: () => nt,
      w: () => Tt
    });
    var dt = bt(38548),
      qt = bt(38663),
      Kt = bt(38584),
      Wt = bt(42939),
      Dt = bt(42037),
      Qt = bt(41814),
      Ct = bt(41849),
      Jt = bt(41818),
      Vt = bt(38591);
    const pt = Object.freeze(new dt.e(0, 0, 0, 0)),
      It = Object.freeze(dt.o.Zero()),
      Tt = Object.freeze(dt.n.Zero()),
      nt = Object.freeze(Qt.d.Zero()),
      ot = Object.freeze(qt.b.Black()),
      rt = Object.freeze(new qt.d(0, 0, 0, 0)),
      it = {
        key: 0,
        repeatCount: 0,
        zb: 2
      };
    class Rt {
      static _PrepareAnimation(tt, jt, bt, Kt, Wt, Dt, Ct, Jt) {
        let Vt;
        if (!isNaN(parseFloat(Wt)) && isFinite(Wt) ? Vt = Rt.ANIMATIONTYPE_FLOAT : Wt instanceof dt.e ? Vt = Rt.ANIMATIONTYPE_QUATERNION : Wt instanceof dt.o ? Vt = Rt.ANIMATIONTYPE_VECTOR3 : Wt instanceof dt.n ? Vt = Rt.ANIMATIONTYPE_VECTOR2 : Wt instanceof qt.b ? Vt = Rt.ANIMATIONTYPE_COLOR3 : Wt instanceof qt.d ? Vt = Rt.ANIMATIONTYPE_COLOR4 : Wt instanceof Qt.d && (Vt = Rt.ANIMATIONTYPE_SIZE), void 0 == Vt) return null;
        const pt = new Rt(tt, jt, bt, Vt, Ct),
          It = [{
            frame: 0,
            value: Wt
          }, {
            frame: Kt,
            value: Dt
          }];
        return pt.setKeys(It), void 0 !== Jt && pt.setEasingFunction(Jt), pt
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const tt of this._runtimeAnimations)
          if (!tt.isStopped()) return !0;
        return !1
      }
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.name = tt, this.targetProperty = jt, this.framePerSecond = bt, this.dataType = dt, this.zb = qt, this.enableBlending = Kt, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = jt.split("."), this.dataType = dt, this.zb = void 0 === qt ? Rt.ANIMATIONLOOPMODE_CYCLE : qt, this.uniqueId = Rt._UniqueIdGenerator++
      }
      toString(tt) {
        let jt = "Name: " + this.name + ", property: " + this.targetProperty;
        if (jt += ", datatype: " + ["Float", "sI", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], jt += ", nKeys: " + (this._keys ? this._keys.length : "none"), jt += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), tt) {
          jt += ", Ranges: {";
          let tt = !0;
          for (const bt in this._ranges) tt || (jt += ", "), tt = !1, jt += bt;
          jt += "}"
        }
        return jt
      }
      addEvent(tt) {
        this._events.push(tt), this._events.sort(((tt, jt) => tt.frame - jt.frame))
      }
      removeEvents(tt) {
        for (let jt = 0; jt < this._events.length; jt++) this._events[jt].frame === tt && (this._events.splice(jt, 1), jt--)
      }
      getEvents() {
        return this._events
      }
      createRange(tt, jt, bt) {
        this._ranges[tt] || (this._ranges[tt] = new Wt.e(tt, jt, bt))
      }
      deleteRange(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bt = this._ranges[tt];
        if (bt) {
          if (jt) {
            const tt = bt.from,
              jt = bt.to;
            for (let bt = this._keys.length - 1; bt >= 0; bt--) this._keys[bt].frame >= tt && this._keys[bt].frame <= jt && this._keys.splice(bt, 1)
          }
          this._ranges[tt] = null
        }
      }
      getRange(tt) {
        return this._ranges[tt]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let tt = 0;
        for (let jt = 0, bt = this._keys.length; jt < bt; jt++) tt < this._keys[jt].frame && (tt = this._keys[jt].frame);
        return tt
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(tt) {
        this._easingFunction = tt
      }
      floatInterpolateFunction(tt, jt, bt) {
        return (0, Kt.Lerp)(tt, jt, bt)
      }
      floatInterpolateFunctionWithTangents(tt, jt, bt, dt, qt) {
        return (0, Kt.Hermite)(tt, jt, bt, dt, qt)
      }
      quaternionInterpolateFunction(tt, jt, bt) {
        return dt.e.Slerp(tt, jt, bt)
      }
      quaternionInterpolateFunctionWithTangents(tt, jt, bt, qt, Kt) {
        return dt.e.Hermite(tt, jt, bt, qt, Kt).normalize()
      }
      vector3InterpolateFunction(tt, jt, bt) {
        return dt.o.Lerp(tt, jt, bt)
      }
      vector3InterpolateFunctionWithTangents(tt, jt, bt, qt, Kt) {
        return dt.o.Hermite(tt, jt, bt, qt, Kt)
      }
      vector2InterpolateFunction(tt, jt, bt) {
        return dt.n.Lerp(tt, jt, bt)
      }
      vector2InterpolateFunctionWithTangents(tt, jt, bt, qt, Kt) {
        return dt.n.Hermite(tt, jt, bt, qt, Kt)
      }
      sizeInterpolateFunction(tt, jt, bt) {
        return Qt.d.Lerp(tt, jt, bt)
      }
      color3InterpolateFunction(tt, jt, bt) {
        return qt.b.Lerp(tt, jt, bt)
      }
      color3InterpolateFunctionWithTangents(tt, jt, bt, dt, Kt) {
        return qt.b.Hermite(tt, jt, bt, dt, Kt)
      }
      color4InterpolateFunction(tt, jt, bt) {
        return qt.d.Lerp(tt, jt, bt)
      }
      color4InterpolateFunctionWithTangents(tt, jt, bt, dt, Kt) {
        return qt.d.Hermite(tt, jt, bt, dt, Kt)
      }
      _getKeyValue(tt) {
        return "function" === typeof tt ? tt() : tt
      }
      evaluate(tt) {
        return it.key = 0, this._interpolate(tt, it)
      }
      _interpolate(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (jt.zb === Rt.ANIMATIONLOOPMODE_CONSTANT && jt.repeatCount > 0) return jt.highLimitValue.clone ? jt.highLimitValue.clone() : jt.highLimitValue;
        const dt = this._keys;
        let qt;
        if (this._coreAnimation) qt = this._coreAnimation._key;
        else {
          const Kt = dt.length;
          for (qt = jt.key; qt >= 0 && tt < dt[qt].frame;) --qt;
          for (; qt + 1 <= Kt - 1 && tt >= dt[qt + 1].frame;) ++qt;
          if (jt.key = qt, qt < 0) return bt ? void 0 : this._getKeyValue(dt[0].value);
          if (qt + 1 > Kt - 1) return bt ? void 0 : this._getKeyValue(dt[Kt - 1].value);
          this._key = qt
        }
        const Kt = dt[qt],
          Wt = dt[qt + 1];
        if (bt && (tt === Kt.frame || tt === Wt.frame)) return;
        const Dt = this._getKeyValue(Kt.value),
          Qt = this._getKeyValue(Wt.value);
        if (1 === Kt.interpolation) return Wt.frame > tt ? Dt : Qt;
        const Ct = void 0 !== Kt.outTangent && void 0 !== Wt.inTangent,
          Jt = Wt.frame - Kt.frame;
        let Vt = (tt - Kt.frame) / Jt;
        const it = Kt.easingFunction || this.getEasingFunction();
        switch (it && (Vt = it.ease(Vt)), this.dataType) {
          case Rt.ANIMATIONTYPE_FLOAT: {
            const tt = Ct ? this.floatInterpolateFunctionWithTangents(Dt, Kt.outTangent * Jt, Qt, Wt.inTangent * Jt, Vt) : this.floatInterpolateFunction(Dt, Qt, Vt);
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (jt.offsetValue ?? 0) * jt.repeatCount + tt
            }
            break
          }
          case Rt.ANIMATIONTYPE_QUATERNION: {
            const tt = Ct ? this.quaternionInterpolateFunctionWithTangents(Dt, Kt.outTangent.scale(Jt), Qt, Wt.inTangent.scale(Jt), Vt) : this.quaternionInterpolateFunction(Dt, Qt, Vt);
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.addInPlace((jt.offsetValue || pt).scale(jt.repeatCount))
            }
            return tt
          }
          case Rt.ANIMATIONTYPE_VECTOR3: {
            const tt = Ct ? this.vector3InterpolateFunctionWithTangents(Dt, Kt.outTangent.scale(Jt), Qt, Wt.inTangent.scale(Jt), Vt) : this.vector3InterpolateFunction(Dt, Qt, Vt);
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((jt.offsetValue || It).scale(jt.repeatCount))
            }
            break
          }
          case Rt.ANIMATIONTYPE_VECTOR2: {
            const tt = Ct ? this.vector2InterpolateFunctionWithTangents(Dt, Kt.outTangent.scale(Jt), Qt, Wt.inTangent.scale(Jt), Vt) : this.vector2InterpolateFunction(Dt, Qt, Vt);
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((jt.offsetValue || Tt).scale(jt.repeatCount))
            }
            break
          }
          case Rt.ANIMATIONTYPE_SIZE:
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Dt, Qt, Vt);
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Dt, Qt, Vt).add((jt.offsetValue || nt).scale(jt.repeatCount))
            }
            break;
          case Rt.ANIMATIONTYPE_COLOR3: {
            const tt = Ct ? this.color3InterpolateFunctionWithTangents(Dt, Kt.outTangent.scale(Jt), Qt, Wt.inTangent.scale(Jt), Vt) : this.color3InterpolateFunction(Dt, Qt, Vt);
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((jt.offsetValue || ot).scale(jt.repeatCount))
            }
            break
          }
          case Rt.ANIMATIONTYPE_COLOR4: {
            const tt = Ct ? this.color4InterpolateFunctionWithTangents(Dt, Kt.outTangent.scale(Jt), Qt, Wt.inTangent.scale(Jt), Vt) : this.color4InterpolateFunction(Dt, Qt, Vt);
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((jt.offsetValue || rt).scale(jt.repeatCount))
            }
            break
          }
          case Rt.ANIMATIONTYPE_MATRIX:
            switch (jt.zb) {
              case Rt.ANIMATIONLOOPMODE_CYCLE:
              case Rt.ANIMATIONLOOPMODE_CONSTANT:
              case Rt.ANIMATIONLOOPMODE_YOYO:
                return Rt.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Dt, Qt, Vt, jt.workValue) : Dt;
              case Rt.ANIMATIONLOOPMODE_RELATIVE:
              case Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Dt
            }
        }
        return 0
      }
      matrixInterpolateFunction(tt, jt, bt, qt) {
        return Rt.AllowMatrixDecomposeForInterpolation ? qt ? (dt.c.DecomposeLerpToRef(tt, jt, bt, qt), qt) : dt.c.DecomposeLerp(tt, jt, bt) : qt ? (dt.c.LerpToRef(tt, jt, bt, qt), qt) : dt.c.Lerp(tt, jt, bt)
      }
      clone() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = new Rt(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.zb);
        if (jt.enableBlending = this.enableBlending, jt.blendingSpeed = this.blendingSpeed, this._keys && jt.setKeys(this._keys, !1, tt), this._ranges) {
          jt._ranges = {};
          for (const tt in this._ranges) {
            const bt = this._ranges[tt];
            bt && (jt._ranges[tt] = bt.clone())
          }
        }
        return jt
      }
      setKeys(tt) {
        let jt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = tt;
        else if (this._keys = tt.slice(0), jt)
          for (let bt = 0; bt < this._keys.length; bt++) {
            const tt = this._keys[bt];
            this._keys[bt] = {
              frame: tt.frame,
              value: tt.value.clone ? tt.value.clone() : tt.value,
              inTangent: tt.inTangent && tt.inTangent.clone ? tt.inTangent.clone() : tt.inTangent,
              outTangent: tt.outTangent && tt.outTangent.clone ? tt.outTangent.clone() : tt.outTangent,
              interpolation: tt.interpolation,
              lockedTangent: tt.lockedTangent,
              easingFunction: tt.easingFunction
            }
          }
      }
      createKeyForFrame(tt) {
        it.key = 0;
        const jt = this._interpolate(tt, it, !0);
        if (!jt) return this._keys[it.key].frame === tt ? it.key : it.key + 1;
        const bt = {
          frame: tt,
          value: jt.clone ? jt.clone() : jt
        };
        return this._keys.splice(it.key + 1, 0, bt), it.key + 1
      }
      serialize() {
        const tt = {};
        tt.name = this.name, tt.property = this.targetProperty, tt.framePerSecond = this.framePerSecond, tt.dataType = this.dataType, tt.loopBehavior = this.zb, tt.enableBlending = this.enableBlending, tt.blendingSpeed = this.blendingSpeed;
        const jt = this.dataType;
        tt.keys = [];
        const bt = this.getKeys();
        for (let dt = 0; dt < bt.length; dt++) {
          const qt = bt[dt],
            Kt = {};
          switch (Kt.frame = qt.frame, jt) {
            case Rt.ANIMATIONTYPE_FLOAT:
              Kt.values = [qt.value], void 0 !== qt.inTangent && Kt.values.push(qt.inTangent), void 0 !== qt.outTangent && (void 0 === qt.inTangent && Kt.values.push(void 0), Kt.values.push(qt.outTangent)), void 0 !== qt.interpolation && (void 0 === qt.inTangent && Kt.values.push(void 0), void 0 === qt.outTangent && Kt.values.push(void 0), Kt.values.push(qt.interpolation));
              break;
            case Rt.ANIMATIONTYPE_QUATERNION:
            case Rt.ANIMATIONTYPE_MATRIX:
            case Rt.ANIMATIONTYPE_VECTOR3:
            case Rt.ANIMATIONTYPE_COLOR3:
            case Rt.ANIMATIONTYPE_COLOR4:
              Kt.values = qt.value.RKt(), void 0 != qt.inTangent && Kt.values.push(qt.inTangent.RKt()), void 0 != qt.outTangent && (void 0 === qt.inTangent && Kt.values.push(void 0), Kt.values.push(qt.outTangent.RKt())), void 0 !== qt.interpolation && (void 0 === qt.inTangent && Kt.values.push(void 0), void 0 === qt.outTangent && Kt.values.push(void 0), Kt.values.push(qt.interpolation))
          }
          tt.keys.push(Kt)
        }
        tt.Dn = [];
        for (const dt in this._ranges) {
          const jt = this._ranges[dt];
          if (!jt) continue;
          const bt = {};
          bt.name = dt, bt.from = jt.from, bt.to = jt.to, tt.Dn.push(bt)
        }
        return tt
      }
      static _UniversalLerp(tt, jt, bt) {
        const dt = tt.constructor;
        return dt.Lerp ? dt.Lerp(tt, jt, bt) : dt.Slerp ? dt.Slerp(tt, jt, bt) : tt.toFixed ? tt * (1 - bt) + bt * jt : jt
      }
    }

    function zt(tt, jt, bt) {
      let qt;
      qt = "object" === typeof jt ? jt : {
        referenceFrame: jt ?? 0,
        range: bt,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Kt = tt;
      qt.cloneOriginalAnimation && (Kt = tt.clone(), Kt.name = qt.clonedAnimationName || Kt.name);
      const Wt = Kt.getKeys();
      if (!Wt.length) return Kt;
      const Dt = qt.referenceFrame && qt.referenceFrame >= 0 ? qt.referenceFrame : 0;
      let Qt = 0;
      const Ct = Wt[0];
      let Jt = Wt.length - 1;
      const Vt = Wt[Jt],
        pt = {
          referenceValue: Ct.value,
          referencePosition: dt.j.sI[0],
          referenceQuaternion: dt.j.Quaternion[0],
          referenceScaling: dt.j.sI[1],
          keyPosition: dt.j.sI[2],
          keyQuaternion: dt.j.Quaternion[1],
          keyScaling: dt.j.sI[3]
        };
      let It = Ct.frame,
        Tt = Vt.frame;
      if (qt.range) {
        const tt = Kt.getRange(qt.range);
        tt && (It = tt.from, Tt = tt.to)
      } else It = qt.fromFrame ?? It, Tt = qt.toFrame ?? Tt;
      It !== Ct.frame && (Qt = Kt.createKeyForFrame(It)), Tt !== Vt.frame && (Jt = Kt.createKeyForFrame(Tt));
      const nt = Kt.getKeys();
      if (1 === nt.length) {
        const tt = Kt._getKeyValue(nt[0].value);
        pt.referenceValue = tt.clone ? tt.clone() : tt
      } else if (Dt <= Ct.frame) {
        const tt = Kt._getKeyValue(Ct.value);
        pt.referenceValue = tt.clone ? tt.clone() : tt
      } else if (Dt >= Vt.frame) {
        const tt = Kt._getKeyValue(Vt.value);
        pt.referenceValue = tt.clone ? tt.clone() : tt
      } else {
        it.key = 0;
        const tt = Kt._interpolate(Dt, it);
        pt.referenceValue = tt.clone ? tt.clone() : tt
      }
      Kt.dataType === Rt.ANIMATIONTYPE_QUATERNION ? pt.referenceValue.normalize().conjugateInPlace() : Kt.dataType === Rt.ANIMATIONTYPE_MATRIX && (pt.referenceValue.decompose(pt.referenceScaling, pt.referenceQuaternion, pt.referencePosition), pt.referenceQuaternion.normalize().conjugateInPlace());
      let ot = Number.MAX_VALUE;
      const rt = qt.clipKeys ? [] : null;
      for (let it = Qt; it <= Jt; it++) {
        let tt = nt[it];
        if ((rt || qt.cloneOriginalAnimation) && (tt = {
            frame: tt.frame,
            value: tt.value.clone ? tt.value.clone() : tt.value,
            inTangent: tt.inTangent,
            outTangent: tt.outTangent,
            interpolation: tt.interpolation,
            lockedTangent: tt.lockedTangent,
            easingFunction: tt.easingFunction
          }, rt && (ot === Number.MAX_VALUE && (ot = tt.frame), tt.frame -= ot, rt.push(tt))), !it || Kt.dataType === Rt.ANIMATIONTYPE_FLOAT || tt.value !== Ct.value) switch (Kt.dataType) {
          case Rt.ANIMATIONTYPE_MATRIX:
            tt.value.decompose(pt.keyScaling, pt.keyQuaternion, pt.keyPosition), pt.keyPosition.GKt(pt.referencePosition), pt.keyScaling.divideInPlace(pt.referenceScaling), pt.referenceQuaternion.multiplyToRef(pt.keyQuaternion, pt.keyQuaternion), dt.c.ComposeToRef(pt.keyScaling, pt.keyQuaternion, pt.keyPosition, tt.value);
            break;
          case Rt.ANIMATIONTYPE_QUATERNION:
            pt.referenceValue.multiplyToRef(tt.value, tt.value);
            break;
          case Rt.ANIMATIONTYPE_VECTOR2:
          case Rt.ANIMATIONTYPE_VECTOR3:
          case Rt.ANIMATIONTYPE_COLOR3:
          case Rt.ANIMATIONTYPE_COLOR4:
            tt.value.subtractToRef(pt.referenceValue, tt.value);
            break;
          case Rt.ANIMATIONTYPE_SIZE:
            tt.value.width -= pt.referenceValue.width, tt.value.height -= pt.referenceValue.height;
            break;
          default:
            tt.value -= pt.referenceValue
        }
      }
      return rt && Kt.setKeys(rt, !0), Kt
    }

    function lt(tt, jt, bt, dt) {
      const qt = new Rt(tt + "Animation", tt, bt, jt, Rt.ANIMATIONLOOPMODE_CONSTANT);
      return qt.setEasingFunction(dt), qt
    }

    function Bt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
      const Vt = Rt._PrepareAnimation(tt, bt, dt, qt, Kt, Wt, Dt, Qt);
      return Vt ? (jt.Hx && (Jt = jt.Hx()), Jt ? Jt.beginDirectAnimation(jt, [Vt], 0, qt, Vt.zb !== Rt.ANIMATIONLOOPMODE_CONSTANT, 1, Ct) : null) : null
    }

    function Yt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt) {
      const Vt = Rt._PrepareAnimation(tt, dt, qt, Kt, Wt, Dt, Qt, Ct);
      if (!Vt) return null;
      return jt.Hx().beginDirectHierarchyAnimation(jt, bt, [Vt], 0, Kt, 1 === Vt.zb, 1, Jt)
    }

    function Nt(tt, jt, bt, dt, qt, Kt, Wt, Dt, Qt, Ct) {
      const Jt = Rt._PrepareAnimation(tt, bt, dt, qt, Kt, Wt, Dt, Qt);
      return Jt ? (jt.animations.push(Jt), jt.Hx().beginAnimation(jt, 0, qt, 1 === Jt.zb, 1, Ct)) : null
    }

    function vt(tt, jt, bt, dt, qt, Kt, Wt) {
      let Dt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Qt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Ct = arguments.length > 9 ? arguments[9] : void 0;
      if (Wt <= 0) return bt[tt] = jt, Dt && Dt(), null;
      const Jt = qt * (Wt / 1e3);
      Kt.setKeys(Ct ?? [{
        frame: 0,
        value: bt[tt].clone ? bt[tt].clone() : bt[tt]
      }, {
        frame: Jt,
        value: jt
      }]), bt.animations || (bt.animations = []), bt.animations.push(Kt);
      return dt.beginAnimation(bt, 0, Jt, !1, 1, Dt ?? void 0, void 0, Qt)
    }

    function Ot(tt, jt) {
      Jt.e.AppendSerializedAnimations(tt, jt)
    }

    function St(tt) {
      const jt = new Rt(tt.name, tt.property, tt.framePerSecond, tt.dataType, tt.loopBehavior),
        bt = tt.dataType,
        Kt = [];
      let Wt, Dt;
      for (tt.enableBlending && (jt.enableBlending = tt.enableBlending), tt.blendingSpeed && (jt.blendingSpeed = tt.blendingSpeed), Dt = 0; Dt < tt.keys.length; Dt++) {
        const jt = tt.keys[Dt];
        let Qt, Ct, Jt;
        switch (bt) {
          case Rt.ANIMATIONTYPE_FLOAT:
            Wt = jt.values[0], jt.values.length >= 2 && (Qt = jt.values[1]), jt.values.length >= 3 && (Ct = jt.values[2]), jt.values.length >= 4 && (Jt = jt.values[3]);
            break;
          case Rt.ANIMATIONTYPE_QUATERNION:
            if (Wt = dt.e.FromArray(jt.values), jt.values.length >= 8) {
              const tt = dt.e.FromArray(jt.values.slice(4, 8));
              tt.equals(dt.e.Zero()) || (Qt = tt)
            }
            if (jt.values.length >= 12) {
              const tt = dt.e.FromArray(jt.values.slice(8, 12));
              tt.equals(dt.e.Zero()) || (Ct = tt)
            }
            jt.values.length >= 13 && (Jt = jt.values[12]);
            break;
          case Rt.ANIMATIONTYPE_MATRIX:
            Wt = dt.c.FromArray(jt.values), jt.values.length >= 17 && (Jt = jt.values[16]);
            break;
          case Rt.ANIMATIONTYPE_COLOR3:
            Wt = qt.b.FromArray(jt.values), jt.values[3] && (Qt = qt.b.FromArray(jt.values[3])), jt.values[4] && (Ct = qt.b.FromArray(jt.values[4])), jt.values[5] && (Jt = jt.values[5]);
            break;
          case Rt.ANIMATIONTYPE_COLOR4:
            Wt = qt.d.FromArray(jt.values), jt.values[4] && (Qt = qt.d.FromArray(jt.values[4])), jt.values[5] && (Ct = qt.d.FromArray(jt.values[5])), jt.values[6] && (Jt = jt.values[6]);
            break;
          case Rt.ANIMATIONTYPE_VECTOR3:
          default:
            Wt = dt.o.FromArray(jt.values), jt.values[3] && (Qt = dt.o.FromArray(jt.values[3])), jt.values[4] && (Ct = dt.o.FromArray(jt.values[4])), jt.values[5] && (Jt = jt.values[5])
        }
        const Vt = {};
        Vt.frame = jt.frame, Vt.value = Wt, void 0 != Qt && (Vt.inTangent = Qt), void 0 != Ct && (Vt.outTangent = Ct), void 0 != Jt && (Vt.interpolation = Jt), Kt.push(Vt)
      }
      if (jt.setKeys(Kt), tt.Dn)
        for (Dt = 0; Dt < tt.Dn.length; Dt++) Wt = tt.Dn[Dt], jt.createRange(Wt.name, Wt.from, Wt.to);
      return jt
    }
    async function Mt(tt, jt) {
      return await new Promise(((bt, dt) => {
        const qt = new Ct.b;
        qt.addEventListener("readystatechange", (() => {
          if (4 == qt.readyState)
            if (200 == qt.status) {
              let jt = JSON.parse(qt.responseText);
              if (jt.animations && (jt = jt.animations), jt.length) {
                const tt = [];
                for (const bt of jt) tt.push(St(bt));
                bt(tt)
              } else {
                const dt = St(jt);
                tt && (dt.name = tt), bt(dt)
              }
            } else dt("Unable to load the animation")
        })), qt.open("GET", jt), qt.send()
      }))
    }
    async function Ht(tt) {
      const jt = this?.SnippetUrl ?? Rt.SnippetUrl;
      return await new Promise(((bt, dt) => {
        const qt = new Ct.b;
        qt.addEventListener("readystatechange", (() => {
          if (4 == qt.readyState)
            if (200 == qt.status) {
              const jt = JSON.parse(JSON.parse(qt.responseText).jsonPayload);
              if (jt.animations) {
                const dt = JSON.parse(jt.animations),
                  qt = [];
                for (const jt of dt.animations) {
                  const bt = St(jt);
                  bt.snippetId = tt, qt.push(bt)
                }
                bt(qt)
              } else {
                const dt = St(JSON.parse(jt.animation));
                dt.snippetId = tt, bt(dt)
              }
            } else dt("Unable to load the snippet " + tt)
        })), qt.open("GET", jt + "/" + tt.replace(/#/g, "/")), qt.send()
      }))
    }
    Rt._UniqueIdGenerator = 0, Rt.AllowMatricesInterpolation = !1, Rt.AllowMatrixDecomposeForInterpolation = !0, Rt.InheritOriginalValueFromActiveAnimations = !1, Rt.SnippetUrl = "https://snippet.babylonjs.com", Rt.ANIMATIONTYPE_FLOAT = 0, Rt.ANIMATIONTYPE_VECTOR3 = 1, Rt.ANIMATIONTYPE_QUATERNION = 2, Rt.ANIMATIONTYPE_MATRIX = 3, Rt.ANIMATIONTYPE_COLOR3 = 4, Rt.ANIMATIONTYPE_COLOR4 = 7, Rt.ANIMATIONTYPE_VECTOR2 = 5, Rt.ANIMATIONTYPE_SIZE = 6, Rt.ANIMATIONLOOPMODE_RELATIVE = 0, Rt.ANIMATIONLOOPMODE_CYCLE = 1, Rt.ANIMATIONLOOPMODE_CONSTANT = 2, Rt.ANIMATIONLOOPMODE_YOYO = 4, Rt.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const ct = Ht;
    let st = !1;

    function mt() {
      st || (st = !0, Rt.Parse = St, Rt.ParseFromFileAsync = Mt, Rt.ParseFromSnippetAsync = Ht, Rt.CreateFromSnippetAsync = ct, Rt.CreateAnimation = lt, Rt.CreateAndStartAnimation = Bt, Rt.CreateAndStartHierarchyAnimation = Yt, Rt.CreateMergeAndStartAnimation = Nt, Rt.MakeAnimationAdditive = zt, Rt.TransitionTo = vt, Rt.AppendSerializedAnimations = Ot, (0, Vt.g)("BABYLON.Animation", Rt), Dt.b._AnimationRangeFactory = (tt, jt, bt) => new Wt.e(tt, jt, bt))
    }
  },
  42939: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt, jt, bt) {
        this.name = tt, this.from = jt, this.to = bt
      }
      clone() {
        return new dt(this.name, this.from, this.to)
      }
    }
  },
  42994: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt.b,
      g: () => dt.m
    });
    var dt = bt(41955);
    (0, dt.f)()
  },
  42979: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt.g
    });
    var dt = bt(42298);
    (0, dt.e)()
  },
  42960: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt.d
    });
    var dt = bt(42287);
    (0, dt.e)()
  },
  42999: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.d
    });
    var dt = bt(42224);
    (0, dt.g)()
  },
  42942: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.f
    });
    var dt = bt(42268);
    (0, dt.c)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);