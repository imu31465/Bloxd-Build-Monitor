export const id = 354;
export const ids = [354];
export const modules = {
  45890: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ot,
      e: () => Wt,
      i: () => Kt,
      k: () => it,
      m: () => Tt,
      o: () => ft,
      r: () => rt,
      t: () => Ot
    });
    var Lt = ht(41225),
      Rt = ht(41329),
      At = ht(41267),
      bt = ht(45897),
      Ut = ht(45047),
      Gt = ht(44845),
      et = ht(44877),
      kt = ht(44854),
      mt = ht(41278);
    const Tt = Object.freeze(new Lt.g(0, 0, 0, 0)),
      Ot = Object.freeze(Lt.s.Zero()),
      rt = Object.freeze(Lt.p.Zero()),
      ft = Object.freeze(Gt.e.Zero()),
      Kt = Object.freeze(Rt.c.Black()),
      it = Object.freeze(new Rt.e(0, 0, 0, 0)),
      qt = {
        key: 0,
        repeatCount: 0,
        Jh: 2
      };
    class ot {
      static _PrepareAnimation(tt, pt, ht, At, bt, Ut, et, kt) {
        let mt;
        if (!isNaN(parseFloat(bt)) && isFinite(bt) ? mt = ot.ANIMATIONTYPE_FLOAT : bt instanceof Lt.g ? mt = ot.ANIMATIONTYPE_QUATERNION : bt instanceof Lt.s ? mt = ot.ANIMATIONTYPE_VECTOR3 : bt instanceof Lt.p ? mt = ot.ANIMATIONTYPE_VECTOR2 : bt instanceof Rt.c ? mt = ot.ANIMATIONTYPE_COLOR3 : bt instanceof Rt.e ? mt = ot.ANIMATIONTYPE_COLOR4 : bt instanceof Gt.e && (mt = ot.ANIMATIONTYPE_SIZE), void 0 == mt) return null;
        const Tt = new ot(tt, pt, ht, mt, et),
          Ot = [{
            frame: 0,
            value: bt
          }, {
            frame: At,
            value: Ut
          }];
        return Tt.setKeys(Ot), void 0 !== kt && Tt.setEasingFunction(kt), Tt
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const tt of this._runtimeAnimations)
          if (!tt.isStopped()) return !0;
        return !1
      }
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.name = tt, this.targetProperty = pt, this.framePerSecond = ht, this.dataType = Lt, this.Jh = Rt, this.enableBlending = At, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = pt.split("."), this.dataType = Lt, this.Jh = void 0 === Rt ? ot.ANIMATIONLOOPMODE_CYCLE : Rt, this.uniqueId = ot._UniqueIdGenerator++
      }
      toString(tt) {
        let pt = "Name: " + this.name + ", property: " + this.targetProperty;
        if (pt += ", datatype: " + ["Float", "ar", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], pt += ", nKeys: " + (this._keys ? this._keys.length : "none"), pt += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), tt) {
          pt += ", Ranges: {";
          let tt = !0;
          for (const ht in this._ranges) tt || (pt += ", "), tt = !1, pt += ht;
          pt += "}"
        }
        return pt
      }
      addEvent(tt) {
        this._events.push(tt), this._events.sort(((tt, pt) => tt.frame - pt.frame))
      }
      removeEvents(tt) {
        for (let pt = 0; pt < this._events.length; pt++) this._events[pt].frame === tt && (this._events.splice(pt, 1), pt--)
      }
      getEvents() {
        return this._events
      }
      createRange(tt, pt, ht) {
        this._ranges[tt] || (this._ranges[tt] = new bt.b(tt, pt, ht))
      }
      deleteRange(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = this._ranges[tt];
        if (ht) {
          if (pt) {
            const tt = ht.from,
              pt = ht.to;
            for (let ht = this._keys.length - 1; ht >= 0; ht--) this._keys[ht].frame >= tt && this._keys[ht].frame <= pt && this._keys.splice(ht, 1)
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
        for (let pt = 0, ht = this._keys.length; pt < ht; pt++) tt < this._keys[pt].frame && (tt = this._keys[pt].frame);
        return tt
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(tt) {
        this._easingFunction = tt
      }
      floatInterpolateFunction(tt, pt, ht) {
        return (0, At.Lerp)(tt, pt, ht)
      }
      floatInterpolateFunctionWithTangents(tt, pt, ht, Lt, Rt) {
        return (0, At.Hermite)(tt, pt, ht, Lt, Rt)
      }
      quaternionInterpolateFunction(tt, pt, ht) {
        return Lt.g.Slerp(tt, pt, ht)
      }
      quaternionInterpolateFunctionWithTangents(tt, pt, ht, Rt, At) {
        return Lt.g.Hermite(tt, pt, ht, Rt, At).normalize()
      }
      vector3InterpolateFunction(tt, pt, ht) {
        return Lt.s.Lerp(tt, pt, ht)
      }
      vector3InterpolateFunctionWithTangents(tt, pt, ht, Rt, At) {
        return Lt.s.Hermite(tt, pt, ht, Rt, At)
      }
      vector2InterpolateFunction(tt, pt, ht) {
        return Lt.p.Lerp(tt, pt, ht)
      }
      vector2InterpolateFunctionWithTangents(tt, pt, ht, Rt, At) {
        return Lt.p.Hermite(tt, pt, ht, Rt, At)
      }
      sizeInterpolateFunction(tt, pt, ht) {
        return Gt.e.Lerp(tt, pt, ht)
      }
      color3InterpolateFunction(tt, pt, ht) {
        return Rt.c.Lerp(tt, pt, ht)
      }
      color3InterpolateFunctionWithTangents(tt, pt, ht, Lt, At) {
        return Rt.c.Hermite(tt, pt, ht, Lt, At)
      }
      color4InterpolateFunction(tt, pt, ht) {
        return Rt.e.Lerp(tt, pt, ht)
      }
      color4InterpolateFunctionWithTangents(tt, pt, ht, Lt, At) {
        return Rt.e.Hermite(tt, pt, ht, Lt, At)
      }
      _getKeyValue(tt) {
        return "function" === typeof tt ? tt() : tt
      }
      evaluate(tt) {
        return qt.key = 0, this._interpolate(tt, qt)
      }
      _interpolate(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (pt.Jh === ot.ANIMATIONLOOPMODE_CONSTANT && pt.repeatCount > 0) return pt.highLimitValue.clone ? pt.highLimitValue.clone() : pt.highLimitValue;
        const Lt = this._keys;
        let Rt;
        if (this._coreAnimation) Rt = this._coreAnimation._key;
        else {
          const At = Lt.length;
          for (Rt = pt.key; Rt >= 0 && tt < Lt[Rt].frame;) --Rt;
          for (; Rt + 1 <= At - 1 && tt >= Lt[Rt + 1].frame;) ++Rt;
          if (pt.key = Rt, Rt < 0) return ht ? void 0 : this._getKeyValue(Lt[0].value);
          if (Rt + 1 > At - 1) return ht ? void 0 : this._getKeyValue(Lt[At - 1].value);
          this._key = Rt
        }
        const At = Lt[Rt],
          bt = Lt[Rt + 1];
        if (ht && (tt === At.frame || tt === bt.frame)) return;
        const Ut = this._getKeyValue(At.value),
          Gt = this._getKeyValue(bt.value);
        if (1 === At.interpolation) return bt.frame > tt ? Ut : Gt;
        const et = void 0 !== At.outTangent && void 0 !== bt.inTangent,
          kt = bt.frame - At.frame;
        let mt = (tt - At.frame) / kt;
        const qt = At.easingFunction || this.getEasingFunction();
        switch (qt && (mt = qt.ease(mt)), this.dataType) {
          case ot.ANIMATIONTYPE_FLOAT: {
            const tt = et ? this.floatInterpolateFunctionWithTangents(Ut, At.outTangent * kt, Gt, bt.inTangent * kt, mt) : this.floatInterpolateFunction(Ut, Gt, mt);
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (pt.offsetValue ?? 0) * pt.repeatCount + tt
            }
            break
          }
          case ot.ANIMATIONTYPE_QUATERNION: {
            const tt = et ? this.quaternionInterpolateFunctionWithTangents(Ut, At.outTangent.scale(kt), Gt, bt.inTangent.scale(kt), mt) : this.quaternionInterpolateFunction(Ut, Gt, mt);
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.addInPlace((pt.offsetValue || Tt).scale(pt.repeatCount))
            }
            return tt
          }
          case ot.ANIMATIONTYPE_VECTOR3: {
            const tt = et ? this.vector3InterpolateFunctionWithTangents(Ut, At.outTangent.scale(kt), Gt, bt.inTangent.scale(kt), mt) : this.vector3InterpolateFunction(Ut, Gt, mt);
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((pt.offsetValue || Ot).scale(pt.repeatCount))
            }
            break
          }
          case ot.ANIMATIONTYPE_VECTOR2: {
            const tt = et ? this.vector2InterpolateFunctionWithTangents(Ut, At.outTangent.scale(kt), Gt, bt.inTangent.scale(kt), mt) : this.vector2InterpolateFunction(Ut, Gt, mt);
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((pt.offsetValue || rt).scale(pt.repeatCount))
            }
            break
          }
          case ot.ANIMATIONTYPE_SIZE:
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Ut, Gt, mt);
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Ut, Gt, mt).add((pt.offsetValue || ft).scale(pt.repeatCount))
            }
            break;
          case ot.ANIMATIONTYPE_COLOR3: {
            const tt = et ? this.color3InterpolateFunctionWithTangents(Ut, At.outTangent.scale(kt), Gt, bt.inTangent.scale(kt), mt) : this.color3InterpolateFunction(Ut, Gt, mt);
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((pt.offsetValue || Kt).scale(pt.repeatCount))
            }
            break
          }
          case ot.ANIMATIONTYPE_COLOR4: {
            const tt = et ? this.color4InterpolateFunctionWithTangents(Ut, At.outTangent.scale(kt), Gt, bt.inTangent.scale(kt), mt) : this.color4InterpolateFunction(Ut, Gt, mt);
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return tt;
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return tt.add((pt.offsetValue || it).scale(pt.repeatCount))
            }
            break
          }
          case ot.ANIMATIONTYPE_MATRIX:
            switch (pt.Jh) {
              case ot.ANIMATIONLOOPMODE_CYCLE:
              case ot.ANIMATIONLOOPMODE_CONSTANT:
              case ot.ANIMATIONLOOPMODE_YOYO:
                return ot.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Ut, Gt, mt, pt.workValue) : Ut;
              case ot.ANIMATIONLOOPMODE_RELATIVE:
              case ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Ut
            }
        }
        return 0
      }
      matrixInterpolateFunction(tt, pt, ht, Rt) {
        return ot.AllowMatrixDecomposeForInterpolation ? Rt ? (Lt.c.DecomposeLerpToRef(tt, pt, ht, Rt), Rt) : Lt.c.DecomposeLerp(tt, pt, ht) : Rt ? (Lt.c.LerpToRef(tt, pt, ht, Rt), Rt) : Lt.c.Lerp(tt, pt, ht)
      }
      clone() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = new ot(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Jh);
        if (pt.enableBlending = this.enableBlending, pt.blendingSpeed = this.blendingSpeed, this._keys && pt.setKeys(this._keys, !1, tt), this._ranges) {
          pt._ranges = {};
          for (const tt in this._ranges) {
            const ht = this._ranges[tt];
            ht && (pt._ranges[tt] = ht.clone())
          }
        }
        return pt
      }
      setKeys(tt) {
        let pt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = tt;
        else if (this._keys = tt.slice(0), pt)
          for (let ht = 0; ht < this._keys.length; ht++) {
            const tt = this._keys[ht];
            this._keys[ht] = {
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
        qt.key = 0;
        const pt = this._interpolate(tt, qt, !0);
        if (!pt) return this._keys[qt.key].frame === tt ? qt.key : qt.key + 1;
        const ht = {
          frame: tt,
          value: pt.clone ? pt.clone() : pt
        };
        return this._keys.splice(qt.key + 1, 0, ht), qt.key + 1
      }
      serialize() {
        const tt = {};
        tt.name = this.name, tt.property = this.targetProperty, tt.framePerSecond = this.framePerSecond, tt.dataType = this.dataType, tt.loopBehavior = this.Jh, tt.enableBlending = this.enableBlending, tt.blendingSpeed = this.blendingSpeed;
        const pt = this.dataType;
        tt.keys = [];
        const ht = this.getKeys();
        for (let Lt = 0; Lt < ht.length; Lt++) {
          const Rt = ht[Lt],
            At = {};
          switch (At.frame = Rt.frame, pt) {
            case ot.ANIMATIONTYPE_FLOAT:
              At.values = [Rt.value], void 0 !== Rt.inTangent && At.values.push(Rt.inTangent), void 0 !== Rt.outTangent && (void 0 === Rt.inTangent && At.values.push(void 0), At.values.push(Rt.outTangent)), void 0 !== Rt.interpolation && (void 0 === Rt.inTangent && At.values.push(void 0), void 0 === Rt.outTangent && At.values.push(void 0), At.values.push(Rt.interpolation));
              break;
            case ot.ANIMATIONTYPE_QUATERNION:
            case ot.ANIMATIONTYPE_MATRIX:
            case ot.ANIMATIONTYPE_VECTOR3:
            case ot.ANIMATIONTYPE_COLOR3:
            case ot.ANIMATIONTYPE_COLOR4:
              At.values = Rt.value.bUt(), void 0 != Rt.inTangent && At.values.push(Rt.inTangent.bUt()), void 0 != Rt.outTangent && (void 0 === Rt.inTangent && At.values.push(void 0), At.values.push(Rt.outTangent.bUt())), void 0 !== Rt.interpolation && (void 0 === Rt.inTangent && At.values.push(void 0), void 0 === Rt.outTangent && At.values.push(void 0), At.values.push(Rt.interpolation))
          }
          tt.keys.push(At)
        }
        tt.CK = [];
        for (const Lt in this._ranges) {
          const pt = this._ranges[Lt];
          if (!pt) continue;
          const ht = {};
          ht.name = Lt, ht.from = pt.from, ht.to = pt.to, tt.CK.push(ht)
        }
        return tt
      }
      static _UniversalLerp(tt, pt, ht) {
        const Lt = tt.constructor;
        return Lt.Lerp ? Lt.Lerp(tt, pt, ht) : Lt.Slerp ? Lt.Slerp(tt, pt, ht) : tt.toFixed ? tt * (1 - ht) + ht * pt : pt
      }
    }

    function It(tt, pt, ht) {
      let Rt;
      Rt = "object" === typeof pt ? pt : {
        referenceFrame: pt ?? 0,
        range: ht,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let At = tt;
      Rt.cloneOriginalAnimation && (At = tt.clone(), At.name = Rt.clonedAnimationName || At.name);
      const bt = At.getKeys();
      if (!bt.length) return At;
      const Ut = Rt.referenceFrame && Rt.referenceFrame >= 0 ? Rt.referenceFrame : 0;
      let Gt = 0;
      const et = bt[0];
      let kt = bt.length - 1;
      const mt = bt[kt],
        Tt = {
          referenceValue: et.value,
          referencePosition: Lt.n.ar[0],
          referenceQuaternion: Lt.n.Quaternion[0],
          referenceScaling: Lt.n.ar[1],
          keyPosition: Lt.n.ar[2],
          keyQuaternion: Lt.n.Quaternion[1],
          keyScaling: Lt.n.ar[3]
        };
      let Ot = et.frame,
        rt = mt.frame;
      if (Rt.range) {
        const tt = At.getRange(Rt.range);
        tt && (Ot = tt.from, rt = tt.to)
      } else Ot = Rt.fromFrame ?? Ot, rt = Rt.toFrame ?? rt;
      Ot !== et.frame && (Gt = At.createKeyForFrame(Ot)), rt !== mt.frame && (kt = At.createKeyForFrame(rt));
      const ft = At.getKeys();
      if (1 === ft.length) {
        const tt = At._getKeyValue(ft[0].value);
        Tt.referenceValue = tt.clone ? tt.clone() : tt
      } else if (Ut <= et.frame) {
        const tt = At._getKeyValue(et.value);
        Tt.referenceValue = tt.clone ? tt.clone() : tt
      } else if (Ut >= mt.frame) {
        const tt = At._getKeyValue(mt.value);
        Tt.referenceValue = tt.clone ? tt.clone() : tt
      } else {
        qt.key = 0;
        const tt = At._interpolate(Ut, qt);
        Tt.referenceValue = tt.clone ? tt.clone() : tt
      }
      At.dataType === ot.ANIMATIONTYPE_QUATERNION ? Tt.referenceValue.normalize().conjugateInPlace() : At.dataType === ot.ANIMATIONTYPE_MATRIX && (Tt.referenceValue.decompose(Tt.referenceScaling, Tt.referenceQuaternion, Tt.referencePosition), Tt.referenceQuaternion.normalize().conjugateInPlace());
      let Kt = Number.MAX_VALUE;
      const it = Rt.clipKeys ? [] : null;
      for (let qt = Gt; qt <= kt; qt++) {
        let tt = ft[qt];
        if ((it || Rt.cloneOriginalAnimation) && (tt = {
            frame: tt.frame,
            value: tt.value.clone ? tt.value.clone() : tt.value,
            inTangent: tt.inTangent,
            outTangent: tt.outTangent,
            interpolation: tt.interpolation,
            lockedTangent: tt.lockedTangent,
            easingFunction: tt.easingFunction
          }, it && (Kt === Number.MAX_VALUE && (Kt = tt.frame), tt.frame -= Kt, it.push(tt))), !qt || At.dataType === ot.ANIMATIONTYPE_FLOAT || tt.value !== et.value) switch (At.dataType) {
          case ot.ANIMATIONTYPE_MATRIX:
            tt.value.decompose(Tt.keyScaling, Tt.keyQuaternion, Tt.keyPosition), Tt.keyPosition.Ikt(Tt.referencePosition), Tt.keyScaling.divideInPlace(Tt.referenceScaling), Tt.referenceQuaternion.multiplyToRef(Tt.keyQuaternion, Tt.keyQuaternion), Lt.c.ComposeToRef(Tt.keyScaling, Tt.keyQuaternion, Tt.keyPosition, tt.value);
            break;
          case ot.ANIMATIONTYPE_QUATERNION:
            Tt.referenceValue.multiplyToRef(tt.value, tt.value);
            break;
          case ot.ANIMATIONTYPE_VECTOR2:
          case ot.ANIMATIONTYPE_VECTOR3:
          case ot.ANIMATIONTYPE_COLOR3:
          case ot.ANIMATIONTYPE_COLOR4:
            tt.value.subtractToRef(Tt.referenceValue, tt.value);
            break;
          case ot.ANIMATIONTYPE_SIZE:
            tt.value.width -= Tt.referenceValue.width, tt.value.height -= Tt.referenceValue.height;
            break;
          default:
            tt.value -= Tt.referenceValue
        }
      }
      return it && At.setKeys(it, !0), At
    }

    function Qt(tt, pt, ht, Lt) {
      const Rt = new ot(tt + "Animation", tt, ht, pt, ot.ANIMATIONLOOPMODE_CONSTANT);
      return Rt.setEasingFunction(Lt), Rt
    }

    function Yt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
      const mt = ot._PrepareAnimation(tt, ht, Lt, Rt, At, bt, Ut, Gt);
      return mt ? (pt.bJ && (kt = pt.bJ()), kt ? kt.beginDirectAnimation(pt, [mt], 0, Rt, mt.Jh !== ot.ANIMATIONLOOPMODE_CONSTANT, 1, et) : null) : null
    }

    function Bt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
      const mt = ot._PrepareAnimation(tt, Lt, Rt, At, bt, Ut, Gt, et);
      if (!mt) return null;
      return pt.bJ().beginDirectHierarchyAnimation(pt, ht, [mt], 0, At, 1 === mt.Jh, 1, kt)
    }

    function Dt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
      const kt = ot._PrepareAnimation(tt, ht, Lt, Rt, At, bt, Ut, Gt);
      return kt ? (pt.animations.push(kt), pt.bJ().beginAnimation(pt, 0, Rt, 1 === kt.Jh, 1, et)) : null
    }

    function Mt(tt, pt, ht, Lt, Rt, At, bt) {
      let Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Gt = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        et = arguments.length > 9 ? arguments[9] : void 0;
      if (bt <= 0) return ht[tt] = pt, Ut && Ut(), null;
      const kt = Rt * (bt / 1e3);
      At.setKeys(et ?? [{
        frame: 0,
        value: ht[tt].clone ? ht[tt].clone() : ht[tt]
      }, {
        frame: kt,
        value: pt
      }]), ht.animations || (ht.animations = []), ht.animations.push(At);
      return Lt.beginAnimation(ht, 0, kt, !1, 1, Ut ?? void 0, void 0, Gt)
    }

    function Ct(tt, pt) {
      kt.d.AppendSerializedAnimations(tt, pt)
    }

    function jt(tt) {
      const pt = new ot(tt.name, tt.property, tt.framePerSecond, tt.dataType, tt.loopBehavior),
        ht = tt.dataType,
        At = [];
      let bt, Ut;
      for (tt.enableBlending && (pt.enableBlending = tt.enableBlending), tt.blendingSpeed && (pt.blendingSpeed = tt.blendingSpeed), Ut = 0; Ut < tt.keys.length; Ut++) {
        const pt = tt.keys[Ut];
        let Gt, et, kt;
        switch (ht) {
          case ot.ANIMATIONTYPE_FLOAT:
            bt = pt.values[0], pt.values.length >= 2 && (Gt = pt.values[1]), pt.values.length >= 3 && (et = pt.values[2]), pt.values.length >= 4 && (kt = pt.values[3]);
            break;
          case ot.ANIMATIONTYPE_QUATERNION:
            if (bt = Lt.g.FromArray(pt.values), pt.values.length >= 8) {
              const tt = Lt.g.FromArray(pt.values.slice(4, 8));
              tt.equals(Lt.g.Zero()) || (Gt = tt)
            }
            if (pt.values.length >= 12) {
              const tt = Lt.g.FromArray(pt.values.slice(8, 12));
              tt.equals(Lt.g.Zero()) || (et = tt)
            }
            pt.values.length >= 13 && (kt = pt.values[12]);
            break;
          case ot.ANIMATIONTYPE_MATRIX:
            bt = Lt.c.FromArray(pt.values), pt.values.length >= 17 && (kt = pt.values[16]);
            break;
          case ot.ANIMATIONTYPE_COLOR3:
            bt = Rt.c.FromArray(pt.values), pt.values[3] && (Gt = Rt.c.FromArray(pt.values[3])), pt.values[4] && (et = Rt.c.FromArray(pt.values[4])), pt.values[5] && (kt = pt.values[5]);
            break;
          case ot.ANIMATIONTYPE_COLOR4:
            bt = Rt.e.FromArray(pt.values), pt.values[4] && (Gt = Rt.e.FromArray(pt.values[4])), pt.values[5] && (et = Rt.e.FromArray(pt.values[5])), pt.values[6] && (kt = pt.values[6]);
            break;
          case ot.ANIMATIONTYPE_VECTOR3:
          default:
            bt = Lt.s.FromArray(pt.values), pt.values[3] && (Gt = Lt.s.FromArray(pt.values[3])), pt.values[4] && (et = Lt.s.FromArray(pt.values[4])), pt.values[5] && (kt = pt.values[5])
        }
        const mt = {};
        mt.frame = pt.frame, mt.value = bt, void 0 != Gt && (mt.inTangent = Gt), void 0 != et && (mt.outTangent = et), void 0 != kt && (mt.interpolation = kt), At.push(mt)
      }
      if (pt.setKeys(At), tt.CK)
        for (Ut = 0; Ut < tt.CK.length; Ut++) bt = tt.CK[Ut], pt.createRange(bt.name, bt.from, bt.to);
      return pt
    }
    async function lt(tt, pt) {
      return await new Promise(((ht, Lt) => {
        const Rt = new et.b;
        Rt.addEventListener("readystatechange", (() => {
          if (4 == Rt.readyState)
            if (200 == Rt.status) {
              let pt = JSON.parse(Rt.responseText);
              if (pt.animations && (pt = pt.animations), pt.length) {
                const tt = [];
                for (const ht of pt) tt.push(jt(ht));
                ht(tt)
              } else {
                const Lt = jt(pt);
                tt && (Lt.name = tt), ht(Lt)
              }
            } else Lt("Unable to load the animation")
        })), Rt.open("GET", pt), Rt.send()
      }))
    }
    async function Xt(tt) {
      const pt = this?.SnippetUrl ?? ot.SnippetUrl;
      return await new Promise(((ht, Lt) => {
        const Rt = new et.b;
        Rt.addEventListener("readystatechange", (() => {
          if (4 == Rt.readyState)
            if (200 == Rt.status) {
              const pt = JSON.parse(JSON.parse(Rt.responseText).jsonPayload);
              if (pt.animations) {
                const Lt = JSON.parse(pt.animations),
                  Rt = [];
                for (const pt of Lt.animations) {
                  const ht = jt(pt);
                  ht.snippetId = tt, Rt.push(ht)
                }
                ht(Rt)
              } else {
                const Lt = jt(JSON.parse(pt.animation));
                Lt.snippetId = tt, ht(Lt)
              }
            } else Lt("Unable to load the snippet " + tt)
        })), Rt.open("GET", pt + "/" + tt.replace(/#/g, "/")), Rt.send()
      }))
    }
    ot._UniqueIdGenerator = 0, ot.AllowMatricesInterpolation = !1, ot.AllowMatrixDecomposeForInterpolation = !0, ot.InheritOriginalValueFromActiveAnimations = !1, ot.SnippetUrl = "https://snippet.babylonjs.com", ot.ANIMATIONTYPE_FLOAT = 0, ot.ANIMATIONTYPE_VECTOR3 = 1, ot.ANIMATIONTYPE_QUATERNION = 2, ot.ANIMATIONTYPE_MATRIX = 3, ot.ANIMATIONTYPE_COLOR3 = 4, ot.ANIMATIONTYPE_COLOR4 = 7, ot.ANIMATIONTYPE_VECTOR2 = 5, ot.ANIMATIONTYPE_SIZE = 6, ot.ANIMATIONLOOPMODE_RELATIVE = 0, ot.ANIMATIONLOOPMODE_CYCLE = 1, ot.ANIMATIONLOOPMODE_CONSTANT = 2, ot.ANIMATIONLOOPMODE_YOYO = 4, ot.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const st = Xt;
    let dt = !1;

    function Wt() {
      dt || (dt = !0, ot.Parse = jt, ot.ParseFromFileAsync = lt, ot.ParseFromSnippetAsync = Xt, ot.CreateFromSnippetAsync = st, ot.CreateAnimation = Qt, ot.CreateAndStartAnimation = Yt, ot.CreateAndStartHierarchyAnimation = Bt, ot.CreateMergeAndStartAnimation = Dt, ot.MakeAnimationAdditive = It, ot.TransitionTo = Mt, ot.AppendSerializedAnimations = Ct, (0, mt.e)("BABYLON.Animation", ot), Ut.c._AnimationRangeFactory = (tt, pt, ht) => new bt.b(tt, pt, ht))
    }
  },
  45897: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt
    });
    class Lt {
      constructor(tt, pt, ht) {
        this.name = tt, this.from = pt, this.to = ht
      }
      clone() {
        return new Lt(this.name, this.from, this.to)
      }
    }
  },
  45968: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt.b,
      g: () => Lt.l
    });
    var Lt = ht(44980);
    (0, Lt.e)()
  },
  45939: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt.d
    });
    var Lt = ht(45318);
    (0, Lt.b)()
  },
  45915: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Lt.c
    });
    var Lt = ht(45308);
    (0, Lt.g)()
  },
  45972: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt.b
    });
    var Lt = ht(45242);
    (0, Lt.c)()
  },
  45901: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt.h
    });
    var Lt = ht(45285);
    (0, Lt.e)()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);