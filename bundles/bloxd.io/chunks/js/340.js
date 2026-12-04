export const id = 340;
export const ids = [340];
export const modules = {
  44578: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => os,
      e: () => Gs,
      h: () => ks,
      l: () => is,
      p: () => Ds,
      t: () => ds,
      v: () => Os,
      w: () => Bs
    });
    var Ps = qs(40067),
      as = qs(40196),
      Ys = qs(40101),
      bs = qs(44583),
      gs = qs(43753),
      vs = qs(43544),
      Fs = qs(43586),
      zs = qs(43552),
      Xs = qs(40115);
    const ds = Object.freeze(new Ps.f(0, 0, 0, 0)),
      os = Object.freeze(Ps.l.Zero()),
      Bs = Object.freeze(Ps.k.Zero()),
      Os = Object.freeze(vs.b.Zero()),
      is = Object.freeze(as.c.Black()),
      Ds = Object.freeze(new as.f(0, 0, 0, 0)),
      ts = {
        key: 0,
        repeatCount: 0,
        Fs: 2
      };
    class Gs {
      static _PrepareAnimation(ss, Ms, qs, Ys, bs, gs, Fs, zs) {
        let Xs;
        if (!isNaN(parseFloat(bs)) && isFinite(bs) ? Xs = Gs.ANIMATIONTYPE_FLOAT : bs instanceof Ps.f ? Xs = Gs.ANIMATIONTYPE_QUATERNION : bs instanceof Ps.l ? Xs = Gs.ANIMATIONTYPE_VECTOR3 : bs instanceof Ps.k ? Xs = Gs.ANIMATIONTYPE_VECTOR2 : bs instanceof as.c ? Xs = Gs.ANIMATIONTYPE_COLOR3 : bs instanceof as.f ? Xs = Gs.ANIMATIONTYPE_COLOR4 : bs instanceof vs.b && (Xs = Gs.ANIMATIONTYPE_SIZE), void 0 == Xs) return null;
        const ds = new Gs(ss, Ms, qs, Xs, Fs),
          os = [{
            frame: 0,
            value: bs
          }, {
            frame: Ys,
            value: gs
          }];
        return ds.setKeys(os), void 0 !== zs && ds.setEasingFunction(zs), ds
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ss of this._runtimeAnimations)
          if (!ss.isStopped()) return !0;
        return !1
      }
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.name = ss, this.targetProperty = Ms, this.framePerSecond = qs, this.dataType = Ps, this.Fs = as, this.enableBlending = Ys, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Ms.split("."), this.dataType = Ps, this.Fs = void 0 === as ? Gs.ANIMATIONLOOPMODE_CYCLE : as, this.uniqueId = Gs._UniqueIdGenerator++
      }
      toString(ss) {
        let Ms = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Ms += ", datatype: " + ["Float", "uB", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Ms += ", nKeys: " + (this._keys ? this._keys.length : "none"), Ms += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ss) {
          Ms += ", Ranges: {";
          let ss = !0;
          for (const qs in this._ranges) ss || (Ms += ", "), ss = !1, Ms += qs;
          Ms += "}"
        }
        return Ms
      }
      addEvent(ss) {
        this._events.push(ss), this._events.sort(((ss, Ms) => ss.frame - Ms.frame))
      }
      removeEvents(ss) {
        for (let Ms = 0; Ms < this._events.length; Ms++) this._events[Ms].frame === ss && (this._events.splice(Ms, 1), Ms--)
      }
      getEvents() {
        return this._events
      }
      createRange(ss, Ms, qs) {
        this._ranges[ss] || (this._ranges[ss] = new bs.c(ss, Ms, qs))
      }
      deleteRange(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const qs = this._ranges[ss];
        if (qs) {
          if (Ms) {
            const ss = qs.from,
              Ms = qs.to;
            for (let qs = this._keys.length - 1; qs >= 0; qs--) this._keys[qs].frame >= ss && this._keys[qs].frame <= Ms && this._keys.splice(qs, 1)
          }
          this._ranges[ss] = null
        }
      }
      getRange(ss) {
        return this._ranges[ss]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let ss = 0;
        for (let Ms = 0, qs = this._keys.length; Ms < qs; Ms++) ss < this._keys[Ms].frame && (ss = this._keys[Ms].frame);
        return ss
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ss) {
        this._easingFunction = ss
      }
      floatInterpolateFunction(ss, Ms, qs) {
        return (0, Ys.Lerp)(ss, Ms, qs)
      }
      floatInterpolateFunctionWithTangents(ss, Ms, qs, Ps, as) {
        return (0, Ys.Hermite)(ss, Ms, qs, Ps, as)
      }
      quaternionInterpolateFunction(ss, Ms, qs) {
        return Ps.f.Slerp(ss, Ms, qs)
      }
      quaternionInterpolateFunctionWithTangents(ss, Ms, qs, as, Ys) {
        return Ps.f.Hermite(ss, Ms, qs, as, Ys).normalize()
      }
      vector3InterpolateFunction(ss, Ms, qs) {
        return Ps.l.Lerp(ss, Ms, qs)
      }
      vector3InterpolateFunctionWithTangents(ss, Ms, qs, as, Ys) {
        return Ps.l.Hermite(ss, Ms, qs, as, Ys)
      }
      vector2InterpolateFunction(ss, Ms, qs) {
        return Ps.k.Lerp(ss, Ms, qs)
      }
      vector2InterpolateFunctionWithTangents(ss, Ms, qs, as, Ys) {
        return Ps.k.Hermite(ss, Ms, qs, as, Ys)
      }
      sizeInterpolateFunction(ss, Ms, qs) {
        return vs.b.Lerp(ss, Ms, qs)
      }
      color3InterpolateFunction(ss, Ms, qs) {
        return as.c.Lerp(ss, Ms, qs)
      }
      color3InterpolateFunctionWithTangents(ss, Ms, qs, Ps, Ys) {
        return as.c.Hermite(ss, Ms, qs, Ps, Ys)
      }
      color4InterpolateFunction(ss, Ms, qs) {
        return as.f.Lerp(ss, Ms, qs)
      }
      color4InterpolateFunctionWithTangents(ss, Ms, qs, Ps, Ys) {
        return as.f.Hermite(ss, Ms, qs, Ps, Ys)
      }
      _getKeyValue(ss) {
        return "function" === typeof ss ? ss() : ss
      }
      evaluate(ss) {
        return ts.key = 0, this._interpolate(ss, ts)
      }
      _interpolate(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Ms.Fs === Gs.ANIMATIONLOOPMODE_CONSTANT && Ms.repeatCount > 0) return Ms.highLimitValue.clone ? Ms.highLimitValue.clone() : Ms.highLimitValue;
        const Ps = this._keys;
        let as;
        if (this._coreAnimation) as = this._coreAnimation._key;
        else {
          const Ys = Ps.length;
          for (as = Ms.key; as >= 0 && ss < Ps[as].frame;) --as;
          for (; as + 1 <= Ys - 1 && ss >= Ps[as + 1].frame;) ++as;
          if (Ms.key = as, as < 0) return qs ? void 0 : this._getKeyValue(Ps[0].value);
          if (as + 1 > Ys - 1) return qs ? void 0 : this._getKeyValue(Ps[Ys - 1].value);
          this._key = as
        }
        const Ys = Ps[as],
          bs = Ps[as + 1];
        if (qs && (ss === Ys.frame || ss === bs.frame)) return;
        const gs = this._getKeyValue(Ys.value),
          vs = this._getKeyValue(bs.value);
        if (1 === Ys.interpolation) return bs.frame > ss ? gs : vs;
        const Fs = void 0 !== Ys.outTangent && void 0 !== bs.inTangent,
          zs = bs.frame - Ys.frame;
        let Xs = (ss - Ys.frame) / zs;
        const ts = Ys.easingFunction || this.getEasingFunction();
        switch (ts && (Xs = ts.ease(Xs)), this.dataType) {
          case Gs.ANIMATIONTYPE_FLOAT: {
            const ss = Fs ? this.floatInterpolateFunctionWithTangents(gs, Ys.outTangent * zs, vs, bs.inTangent * zs, Xs) : this.floatInterpolateFunction(gs, vs, Xs);
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Ms.offsetValue ?? 0) * Ms.repeatCount + ss
            }
            break
          }
          case Gs.ANIMATIONTYPE_QUATERNION: {
            const ss = Fs ? this.quaternionInterpolateFunctionWithTangents(gs, Ys.outTangent.scale(zs), vs, bs.inTangent.scale(zs), Xs) : this.quaternionInterpolateFunction(gs, vs, Xs);
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.addInPlace((Ms.offsetValue || ds).scale(Ms.repeatCount))
            }
            return ss
          }
          case Gs.ANIMATIONTYPE_VECTOR3: {
            const ss = Fs ? this.vector3InterpolateFunctionWithTangents(gs, Ys.outTangent.scale(zs), vs, bs.inTangent.scale(zs), Xs) : this.vector3InterpolateFunction(gs, vs, Xs);
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Ms.offsetValue || os).scale(Ms.repeatCount))
            }
            break
          }
          case Gs.ANIMATIONTYPE_VECTOR2: {
            const ss = Fs ? this.vector2InterpolateFunctionWithTangents(gs, Ys.outTangent.scale(zs), vs, bs.inTangent.scale(zs), Xs) : this.vector2InterpolateFunction(gs, vs, Xs);
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Ms.offsetValue || Bs).scale(Ms.repeatCount))
            }
            break
          }
          case Gs.ANIMATIONTYPE_SIZE:
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(gs, vs, Xs);
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(gs, vs, Xs).add((Ms.offsetValue || Os).scale(Ms.repeatCount))
            }
            break;
          case Gs.ANIMATIONTYPE_COLOR3: {
            const ss = Fs ? this.color3InterpolateFunctionWithTangents(gs, Ys.outTangent.scale(zs), vs, bs.inTangent.scale(zs), Xs) : this.color3InterpolateFunction(gs, vs, Xs);
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Ms.offsetValue || is).scale(Ms.repeatCount))
            }
            break
          }
          case Gs.ANIMATIONTYPE_COLOR4: {
            const ss = Fs ? this.color4InterpolateFunctionWithTangents(gs, Ys.outTangent.scale(zs), vs, bs.inTangent.scale(zs), Xs) : this.color4InterpolateFunction(gs, vs, Xs);
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Ms.offsetValue || Ds).scale(Ms.repeatCount))
            }
            break
          }
          case Gs.ANIMATIONTYPE_MATRIX:
            switch (Ms.Fs) {
              case Gs.ANIMATIONLOOPMODE_CYCLE:
              case Gs.ANIMATIONLOOPMODE_CONSTANT:
              case Gs.ANIMATIONLOOPMODE_YOYO:
                return Gs.AllowMatricesInterpolation ? this.matrixInterpolateFunction(gs, vs, Xs, Ms.workValue) : gs;
              case Gs.ANIMATIONLOOPMODE_RELATIVE:
              case Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return gs
            }
        }
        return 0
      }
      matrixInterpolateFunction(ss, Ms, qs, as) {
        return Gs.AllowMatrixDecomposeForInterpolation ? as ? (Ps.c.DecomposeLerpToRef(ss, Ms, qs, as), as) : Ps.c.DecomposeLerp(ss, Ms, qs) : as ? (Ps.c.LerpToRef(ss, Ms, qs, as), as) : Ps.c.Lerp(ss, Ms, qs)
      }
      clone() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = new Gs(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Fs);
        if (Ms.enableBlending = this.enableBlending, Ms.blendingSpeed = this.blendingSpeed, this._keys && Ms.setKeys(this._keys, !1, ss), this._ranges) {
          Ms._ranges = {};
          for (const ss in this._ranges) {
            const qs = this._ranges[ss];
            qs && (Ms._ranges[ss] = qs.clone())
          }
        }
        return Ms
      }
      setKeys(ss) {
        let Ms = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ss;
        else if (this._keys = ss.slice(0), Ms)
          for (let qs = 0; qs < this._keys.length; qs++) {
            const ss = this._keys[qs];
            this._keys[qs] = {
              frame: ss.frame,
              value: ss.value.clone ? ss.value.clone() : ss.value,
              inTangent: ss.inTangent && ss.inTangent.clone ? ss.inTangent.clone() : ss.inTangent,
              outTangent: ss.outTangent && ss.outTangent.clone ? ss.outTangent.clone() : ss.outTangent,
              interpolation: ss.interpolation,
              lockedTangent: ss.lockedTangent,
              easingFunction: ss.easingFunction
            }
          }
      }
      createKeyForFrame(ss) {
        ts.key = 0;
        const Ms = this._interpolate(ss, ts, !0);
        if (!Ms) return this._keys[ts.key].frame === ss ? ts.key : ts.key + 1;
        const qs = {
          frame: ss,
          value: Ms.clone ? Ms.clone() : Ms
        };
        return this._keys.splice(ts.key + 1, 0, qs), ts.key + 1
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.property = this.targetProperty, ss.framePerSecond = this.framePerSecond, ss.dataType = this.dataType, ss.loopBehavior = this.Fs, ss.enableBlending = this.enableBlending, ss.blendingSpeed = this.blendingSpeed;
        const Ms = this.dataType;
        ss.keys = [];
        const qs = this.getKeys();
        for (let Ps = 0; Ps < qs.length; Ps++) {
          const as = qs[Ps],
            Ys = {};
          switch (Ys.frame = as.frame, Ms) {
            case Gs.ANIMATIONTYPE_FLOAT:
              Ys.values = [as.value], void 0 !== as.inTangent && Ys.values.push(as.inTangent), void 0 !== as.outTangent && (void 0 === as.inTangent && Ys.values.push(void 0), Ys.values.push(as.outTangent)), void 0 !== as.interpolation && (void 0 === as.inTangent && Ys.values.push(void 0), void 0 === as.outTangent && Ys.values.push(void 0), Ys.values.push(as.interpolation));
              break;
            case Gs.ANIMATIONTYPE_QUATERNION:
            case Gs.ANIMATIONTYPE_MATRIX:
            case Gs.ANIMATIONTYPE_VECTOR3:
            case Gs.ANIMATIONTYPE_COLOR3:
            case Gs.ANIMATIONTYPE_COLOR4:
              Ys.values = as.value.mbs(), void 0 != as.inTangent && Ys.values.push(as.inTangent.mbs()), void 0 != as.outTangent && (void 0 === as.inTangent && Ys.values.push(void 0), Ys.values.push(as.outTangent.mbs())), void 0 !== as.interpolation && (void 0 === as.inTangent && Ys.values.push(void 0), void 0 === as.outTangent && Ys.values.push(void 0), Ys.values.push(as.interpolation))
          }
          ss.keys.push(Ys)
        }
        ss.GJ = [];
        for (const Ps in this._ranges) {
          const Ms = this._ranges[Ps];
          if (!Ms) continue;
          const qs = {};
          qs.name = Ps, qs.from = Ms.from, qs.to = Ms.to, ss.GJ.push(qs)
        }
        return ss
      }
      static _UniversalLerp(ss, Ms, qs) {
        const Ps = ss.constructor;
        return Ps.Lerp ? Ps.Lerp(ss, Ms, qs) : Ps.Slerp ? Ps.Slerp(ss, Ms, qs) : ss.toFixed ? ss * (1 - qs) + qs * Ms : Ms
      }
    }

    function Zs(ss, Ms, qs) {
      let as;
      as = "object" === typeof Ms ? Ms : {
        referenceFrame: Ms ?? 0,
        range: qs,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Ys = ss;
      as.cloneOriginalAnimation && (Ys = ss.clone(), Ys.name = as.clonedAnimationName || Ys.name);
      const bs = Ys.getKeys();
      if (!bs.length) return Ys;
      const gs = as.referenceFrame && as.referenceFrame >= 0 ? as.referenceFrame : 0;
      let vs = 0;
      const Fs = bs[0];
      let zs = bs.length - 1;
      const Xs = bs[zs],
        ds = {
          referenceValue: Fs.value,
          referencePosition: Ps.i.uB[0],
          referenceQuaternion: Ps.i.Quaternion[0],
          referenceScaling: Ps.i.uB[1],
          keyPosition: Ps.i.uB[2],
          keyQuaternion: Ps.i.Quaternion[1],
          keyScaling: Ps.i.uB[3]
        };
      let os = Fs.frame,
        Bs = Xs.frame;
      if (as.range) {
        const ss = Ys.getRange(as.range);
        ss && (os = ss.from, Bs = ss.to)
      } else os = as.fromFrame ?? os, Bs = as.toFrame ?? Bs;
      os !== Fs.frame && (vs = Ys.createKeyForFrame(os)), Bs !== Xs.frame && (zs = Ys.createKeyForFrame(Bs));
      const Os = Ys.getKeys();
      if (1 === Os.length) {
        const ss = Ys._getKeyValue(Os[0].value);
        ds.referenceValue = ss.clone ? ss.clone() : ss
      } else if (gs <= Fs.frame) {
        const ss = Ys._getKeyValue(Fs.value);
        ds.referenceValue = ss.clone ? ss.clone() : ss
      } else if (gs >= Xs.frame) {
        const ss = Ys._getKeyValue(Xs.value);
        ds.referenceValue = ss.clone ? ss.clone() : ss
      } else {
        ts.key = 0;
        const ss = Ys._interpolate(gs, ts);
        ds.referenceValue = ss.clone ? ss.clone() : ss
      }
      Ys.dataType === Gs.ANIMATIONTYPE_QUATERNION ? ds.referenceValue.normalize().conjugateInPlace() : Ys.dataType === Gs.ANIMATIONTYPE_MATRIX && (ds.referenceValue.decompose(ds.referenceScaling, ds.referenceQuaternion, ds.referencePosition), ds.referenceQuaternion.normalize().conjugateInPlace());
      let is = Number.MAX_VALUE;
      const Ds = as.clipKeys ? [] : null;
      for (let ts = vs; ts <= zs; ts++) {
        let ss = Os[ts];
        if ((Ds || as.cloneOriginalAnimation) && (ss = {
            frame: ss.frame,
            value: ss.value.clone ? ss.value.clone() : ss.value,
            inTangent: ss.inTangent,
            outTangent: ss.outTangent,
            interpolation: ss.interpolation,
            lockedTangent: ss.lockedTangent,
            easingFunction: ss.easingFunction
          }, Ds && (is === Number.MAX_VALUE && (is = ss.frame), ss.frame -= is, Ds.push(ss))), !ts || Ys.dataType === Gs.ANIMATIONTYPE_FLOAT || ss.value !== Fs.value) switch (Ys.dataType) {
          case Gs.ANIMATIONTYPE_MATRIX:
            ss.value.decompose(ds.keyScaling, ds.keyQuaternion, ds.keyPosition), ds.keyPosition.Mzs(ds.referencePosition), ds.keyScaling.divideInPlace(ds.referenceScaling), ds.referenceQuaternion.multiplyToRef(ds.keyQuaternion, ds.keyQuaternion), Ps.c.ComposeToRef(ds.keyScaling, ds.keyQuaternion, ds.keyPosition, ss.value);
            break;
          case Gs.ANIMATIONTYPE_QUATERNION:
            ds.referenceValue.multiplyToRef(ss.value, ss.value);
            break;
          case Gs.ANIMATIONTYPE_VECTOR2:
          case Gs.ANIMATIONTYPE_VECTOR3:
          case Gs.ANIMATIONTYPE_COLOR3:
          case Gs.ANIMATIONTYPE_COLOR4:
            ss.value.subtractToRef(ds.referenceValue, ss.value);
            break;
          case Gs.ANIMATIONTYPE_SIZE:
            ss.value.width -= ds.referenceValue.width, ss.value.height -= ds.referenceValue.height;
            break;
          default:
            ss.value -= ds.referenceValue
        }
      }
      return Ds && Ys.setKeys(Ds, !0), Ys
    }

    function Us(ss, Ms, qs, Ps) {
      const as = new Gs(ss + "Animation", ss, qs, Ms, Gs.ANIMATIONLOOPMODE_CONSTANT);
      return as.setEasingFunction(Ps), as
    }

    function Qs(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
      const Xs = Gs._PrepareAnimation(ss, qs, Ps, as, Ys, bs, gs, vs);
      return Xs ? (Ms.kN && (zs = Ms.kN()), zs ? zs.beginDirectAnimation(Ms, [Xs], 0, as, Xs.Fs !== Gs.ANIMATIONLOOPMODE_CONSTANT, 1, Fs) : null) : null
    }

    function Ws(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
      const Xs = Gs._PrepareAnimation(ss, Ps, as, Ys, bs, gs, vs, Fs);
      if (!Xs) return null;
      return Ms.kN().beginDirectHierarchyAnimation(Ms, qs, [Xs], 0, Ys, 1 === Xs.Fs, 1, zs)
    }

    function Es(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
      const zs = Gs._PrepareAnimation(ss, qs, Ps, as, Ys, bs, gs, vs);
      return zs ? (Ms.animations.push(zs), Ms.kN().beginAnimation(Ms, 0, as, 1 === zs.Fs, 1, Fs)) : null
    }

    function cs(ss, Ms, qs, Ps, as, Ys, bs) {
      let gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        vs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Fs = arguments.length > 9 ? arguments[9] : void 0;
      if (bs <= 0) return qs[ss] = Ms, gs && gs(), null;
      const zs = as * (bs / 1e3);
      Ys.setKeys(Fs ?? [{
        frame: 0,
        value: qs[ss].clone ? qs[ss].clone() : qs[ss]
      }, {
        frame: zs,
        value: Ms
      }]), qs.animations || (qs.animations = []), qs.animations.push(Ys);
      return Ps.beginAnimation(qs, 0, zs, !1, 1, gs ?? void 0, void 0, vs)
    }

    function Ss(ss, Ms) {
      zs.e.AppendSerializedAnimations(ss, Ms)
    }

    function ps(ss) {
      const Ms = new Gs(ss.name, ss.property, ss.framePerSecond, ss.dataType, ss.loopBehavior),
        qs = ss.dataType,
        Ys = [];
      let bs, gs;
      for (ss.enableBlending && (Ms.enableBlending = ss.enableBlending), ss.blendingSpeed && (Ms.blendingSpeed = ss.blendingSpeed), gs = 0; gs < ss.keys.length; gs++) {
        const Ms = ss.keys[gs];
        let vs, Fs, zs;
        switch (qs) {
          case Gs.ANIMATIONTYPE_FLOAT:
            bs = Ms.values[0], Ms.values.length >= 2 && (vs = Ms.values[1]), Ms.values.length >= 3 && (Fs = Ms.values[2]), Ms.values.length >= 4 && (zs = Ms.values[3]);
            break;
          case Gs.ANIMATIONTYPE_QUATERNION:
            if (bs = Ps.f.FromArray(Ms.values), Ms.values.length >= 8) {
              const ss = Ps.f.FromArray(Ms.values.slice(4, 8));
              ss.equals(Ps.f.Zero()) || (vs = ss)
            }
            if (Ms.values.length >= 12) {
              const ss = Ps.f.FromArray(Ms.values.slice(8, 12));
              ss.equals(Ps.f.Zero()) || (Fs = ss)
            }
            Ms.values.length >= 13 && (zs = Ms.values[12]);
            break;
          case Gs.ANIMATIONTYPE_MATRIX:
            bs = Ps.c.FromArray(Ms.values), Ms.values.length >= 17 && (zs = Ms.values[16]);
            break;
          case Gs.ANIMATIONTYPE_COLOR3:
            bs = as.c.FromArray(Ms.values), Ms.values[3] && (vs = as.c.FromArray(Ms.values[3])), Ms.values[4] && (Fs = as.c.FromArray(Ms.values[4])), Ms.values[5] && (zs = Ms.values[5]);
            break;
          case Gs.ANIMATIONTYPE_COLOR4:
            bs = as.f.FromArray(Ms.values), Ms.values[4] && (vs = as.f.FromArray(Ms.values[4])), Ms.values[5] && (Fs = as.f.FromArray(Ms.values[5])), Ms.values[6] && (zs = Ms.values[6]);
            break;
          case Gs.ANIMATIONTYPE_VECTOR3:
          default:
            bs = Ps.l.FromArray(Ms.values), Ms.values[3] && (vs = Ps.l.FromArray(Ms.values[3])), Ms.values[4] && (Fs = Ps.l.FromArray(Ms.values[4])), Ms.values[5] && (zs = Ms.values[5])
        }
        const Xs = {};
        Xs.frame = Ms.frame, Xs.value = bs, void 0 != vs && (Xs.inTangent = vs), void 0 != Fs && (Xs.outTangent = Fs), void 0 != zs && (Xs.interpolation = zs), Ys.push(Xs)
      }
      if (Ms.setKeys(Ys), ss.GJ)
        for (gs = 0; gs < ss.GJ.length; gs++) bs = ss.GJ[gs], Ms.createRange(bs.name, bs.from, bs.to);
      return Ms
    }
    async function Hs(ss, Ms) {
      return await new Promise(((qs, Ps) => {
        const as = new Fs.e;
        as.addEventListener("readystatechange", (() => {
          if (4 == as.readyState)
            if (200 == as.status) {
              let Ms = JSON.parse(as.responseText);
              if (Ms.animations && (Ms = Ms.animations), Ms.length) {
                const ss = [];
                for (const qs of Ms) ss.push(ps(qs));
                qs(ss)
              } else {
                const Ps = ps(Ms);
                ss && (Ps.name = ss), qs(Ps)
              }
            } else Ps("Unable to load the animation")
        })), as.open("GET", Ms), as.send()
      }))
    }
    async function Ks(ss) {
      const Ms = this?.SnippetUrl ?? Gs.SnippetUrl;
      return await new Promise(((qs, Ps) => {
        const as = new Fs.e;
        as.addEventListener("readystatechange", (() => {
          if (4 == as.readyState)
            if (200 == as.status) {
              const Ms = JSON.parse(JSON.parse(as.responseText).jsonPayload);
              if (Ms.animations) {
                const Ps = JSON.parse(Ms.animations),
                  as = [];
                for (const Ms of Ps.animations) {
                  const qs = ps(Ms);
                  qs.snippetId = ss, as.push(qs)
                }
                qs(as)
              } else {
                const Ps = ps(JSON.parse(Ms.animation));
                Ps.snippetId = ss, qs(Ps)
              }
            } else Ps("Unable to load the snippet " + ss)
        })), as.open("GET", Ms + "/" + ss.replace(/#/g, "/")), as.send()
      }))
    }
    Gs._UniqueIdGenerator = 0, Gs.AllowMatricesInterpolation = !1, Gs.AllowMatrixDecomposeForInterpolation = !0, Gs.InheritOriginalValueFromActiveAnimations = !1, Gs.SnippetUrl = "https://snippet.babylonjs.com", Gs.ANIMATIONTYPE_FLOAT = 0, Gs.ANIMATIONTYPE_VECTOR3 = 1, Gs.ANIMATIONTYPE_QUATERNION = 2, Gs.ANIMATIONTYPE_MATRIX = 3, Gs.ANIMATIONTYPE_COLOR3 = 4, Gs.ANIMATIONTYPE_COLOR4 = 7, Gs.ANIMATIONTYPE_VECTOR2 = 5, Gs.ANIMATIONTYPE_SIZE = 6, Gs.ANIMATIONLOOPMODE_RELATIVE = 0, Gs.ANIMATIONLOOPMODE_CYCLE = 1, Gs.ANIMATIONLOOPMODE_CONSTANT = 2, Gs.ANIMATIONLOOPMODE_YOYO = 4, Gs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const ns = Ks;
    let Is = !1;

    function ks() {
      Is || (Is = !0, Gs.Parse = ps, Gs.ParseFromFileAsync = Hs, Gs.ParseFromSnippetAsync = Ks, Gs.CreateFromSnippetAsync = ns, Gs.CreateAnimation = Us, Gs.CreateAndStartAnimation = Qs, Gs.CreateAndStartHierarchyAnimation = Ws, Gs.CreateMergeAndStartAnimation = Es, Gs.MakeAnimationAdditive = Zs, Gs.TransitionTo = cs, Gs.AppendSerializedAnimations = Ss, (0, Xs.e)("BABYLON.Animation", Gs), gs.c._AnimationRangeFactory = (ss, Ms, qs) => new bs.c(ss, Ms, qs))
    }
  },
  44583: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps
    });
    class Ps {
      constructor(ss, Ms, qs) {
        this.name = ss, this.from = Ms, this.to = qs
      }
      clone() {
        return new Ps(this.name, this.from, this.to)
      }
    }
  },
  44641: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps.d,
      i: () => Ps.g
    });
    var Ps = qs(43680);
    (0, Ps.e)()
  },
  44622: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps.e
    });
    var Ps = qs(44014);
    (0, Ps.d)()
  },
  44601: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps.c
    });
    var Ps = qs(44e3);
    (0, Ps.e)()
  },
  44644: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps.b
    });
    var Ps = qs(43943);
    (0, Ps.e)()
  },
  44585: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps.c
    });
    var Ps = qs(43974);
    (0, Ps.b)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);