export const id = 316;
export const ids = [316];
export const modules = {
  43321: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ns,
      f: () => Is,
      j: () => Ms,
      m: () => ys,
      q: () => as,
      u: () => As,
      v: () => Os,
      w: () => Bs
    });
    var Ts = fs(39049),
      ws = fs(39168),
      Ds = fs(39085),
      Ks = fs(43324),
      ls = fs(42601),
      Fs = fs(42419),
      vs = fs(42448),
      Us = fs(42422),
      Hs = fs(39095);
    const as = Object.freeze(new Ts.d(0, 0, 0, 0)),
      Bs = Object.freeze(Ts.m.Zero()),
      Os = Object.freeze(Ts.k.Zero()),
      As = Object.freeze(Fs.d.Zero()),
      Ms = Object.freeze(ws.d.Black()),
      ys = Object.freeze(new ws.e(0, 0, 0, 0)),
      es = {
        key: 0,
        repeatCount: 0,
        CD: 2
      };
    class ns {
      static _PrepareAnimation(ss, Qs, fs, Ds, Ks, ls, vs, Us) {
        let Hs;
        if (!isNaN(parseFloat(Ks)) && isFinite(Ks) ? Hs = ns.ANIMATIONTYPE_FLOAT : Ks instanceof Ts.d ? Hs = ns.ANIMATIONTYPE_QUATERNION : Ks instanceof Ts.m ? Hs = ns.ANIMATIONTYPE_VECTOR3 : Ks instanceof Ts.k ? Hs = ns.ANIMATIONTYPE_VECTOR2 : Ks instanceof ws.d ? Hs = ns.ANIMATIONTYPE_COLOR3 : Ks instanceof ws.e ? Hs = ns.ANIMATIONTYPE_COLOR4 : Ks instanceof Fs.d && (Hs = ns.ANIMATIONTYPE_SIZE), void 0 == Hs) return null;
        const as = new ns(ss, Qs, fs, Hs, vs),
          Bs = [{
            frame: 0,
            value: Ks
          }, {
            frame: Ds,
            value: ls
          }];
        return as.setKeys(Bs), void 0 !== Us && as.setEasingFunction(Us), as
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ss of this._runtimeAnimations)
          if (!ss.isStopped()) return !0;
        return !1
      }
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.name = ss, this.targetProperty = Qs, this.framePerSecond = fs, this.dataType = Ts, this.CD = ws, this.enableBlending = Ds, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Qs.split("."), this.dataType = Ts, this.CD = void 0 === ws ? ns.ANIMATIONLOOPMODE_CYCLE : ws, this.uniqueId = ns._UniqueIdGenerator++
      }
      toString(ss) {
        let Qs = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Qs += ", datatype: " + ["Float", "rO", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Qs += ", nKeys: " + (this._keys ? this._keys.length : "none"), Qs += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ss) {
          Qs += ", Ranges: {";
          let ss = !0;
          for (const fs in this._ranges) ss || (Qs += ", "), ss = !1, Qs += fs;
          Qs += "}"
        }
        return Qs
      }
      addEvent(ss) {
        this._events.push(ss), this._events.sort(((ss, Qs) => ss.frame - Qs.frame))
      }
      removeEvents(ss) {
        for (let Qs = 0; Qs < this._events.length; Qs++) this._events[Qs].frame === ss && (this._events.splice(Qs, 1), Qs--)
      }
      getEvents() {
        return this._events
      }
      createRange(ss, Qs, fs) {
        this._ranges[ss] || (this._ranges[ss] = new Ks.d(ss, Qs, fs))
      }
      deleteRange(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = this._ranges[ss];
        if (fs) {
          if (Qs) {
            const ss = fs.from,
              Qs = fs.to;
            for (let fs = this._keys.length - 1; fs >= 0; fs--) this._keys[fs].frame >= ss && this._keys[fs].frame <= Qs && this._keys.splice(fs, 1)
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
        for (let Qs = 0, fs = this._keys.length; Qs < fs; Qs++) ss < this._keys[Qs].frame && (ss = this._keys[Qs].frame);
        return ss
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ss) {
        this._easingFunction = ss
      }
      floatInterpolateFunction(ss, Qs, fs) {
        return (0, Ds.Lerp)(ss, Qs, fs)
      }
      floatInterpolateFunctionWithTangents(ss, Qs, fs, Ts, ws) {
        return (0, Ds.Hermite)(ss, Qs, fs, Ts, ws)
      }
      quaternionInterpolateFunction(ss, Qs, fs) {
        return Ts.d.Slerp(ss, Qs, fs)
      }
      quaternionInterpolateFunctionWithTangents(ss, Qs, fs, ws, Ds) {
        return Ts.d.Hermite(ss, Qs, fs, ws, Ds).normalize()
      }
      vector3InterpolateFunction(ss, Qs, fs) {
        return Ts.m.Lerp(ss, Qs, fs)
      }
      vector3InterpolateFunctionWithTangents(ss, Qs, fs, ws, Ds) {
        return Ts.m.Hermite(ss, Qs, fs, ws, Ds)
      }
      vector2InterpolateFunction(ss, Qs, fs) {
        return Ts.k.Lerp(ss, Qs, fs)
      }
      vector2InterpolateFunctionWithTangents(ss, Qs, fs, ws, Ds) {
        return Ts.k.Hermite(ss, Qs, fs, ws, Ds)
      }
      sizeInterpolateFunction(ss, Qs, fs) {
        return Fs.d.Lerp(ss, Qs, fs)
      }
      color3InterpolateFunction(ss, Qs, fs) {
        return ws.d.Lerp(ss, Qs, fs)
      }
      color3InterpolateFunctionWithTangents(ss, Qs, fs, Ts, Ds) {
        return ws.d.Hermite(ss, Qs, fs, Ts, Ds)
      }
      color4InterpolateFunction(ss, Qs, fs) {
        return ws.e.Lerp(ss, Qs, fs)
      }
      color4InterpolateFunctionWithTangents(ss, Qs, fs, Ts, Ds) {
        return ws.e.Hermite(ss, Qs, fs, Ts, Ds)
      }
      _getKeyValue(ss) {
        return "function" === typeof ss ? ss() : ss
      }
      evaluate(ss) {
        return es.key = 0, this._interpolate(ss, es)
      }
      _interpolate(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Qs.CD === ns.ANIMATIONLOOPMODE_CONSTANT && Qs.repeatCount > 0) return Qs.highLimitValue.clone ? Qs.highLimitValue.clone() : Qs.highLimitValue;
        const Ts = this._keys;
        let ws;
        if (this._coreAnimation) ws = this._coreAnimation._key;
        else {
          const Ds = Ts.length;
          for (ws = Qs.key; ws >= 0 && ss < Ts[ws].frame;) --ws;
          for (; ws + 1 <= Ds - 1 && ss >= Ts[ws + 1].frame;) ++ws;
          if (Qs.key = ws, ws < 0) return fs ? void 0 : this._getKeyValue(Ts[0].value);
          if (ws + 1 > Ds - 1) return fs ? void 0 : this._getKeyValue(Ts[Ds - 1].value);
          this._key = ws
        }
        const Ds = Ts[ws],
          Ks = Ts[ws + 1];
        if (fs && (ss === Ds.frame || ss === Ks.frame)) return;
        const ls = this._getKeyValue(Ds.value),
          Fs = this._getKeyValue(Ks.value);
        if (1 === Ds.interpolation) return Ks.frame > ss ? ls : Fs;
        const vs = void 0 !== Ds.outTangent && void 0 !== Ks.inTangent,
          Us = Ks.frame - Ds.frame;
        let Hs = (ss - Ds.frame) / Us;
        const es = Ds.easingFunction || this.getEasingFunction();
        switch (es && (Hs = es.ease(Hs)), this.dataType) {
          case ns.ANIMATIONTYPE_FLOAT: {
            const ss = vs ? this.floatInterpolateFunctionWithTangents(ls, Ds.outTangent * Us, Fs, Ks.inTangent * Us, Hs) : this.floatInterpolateFunction(ls, Fs, Hs);
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Qs.offsetValue ?? 0) * Qs.repeatCount + ss
            }
            break
          }
          case ns.ANIMATIONTYPE_QUATERNION: {
            const ss = vs ? this.quaternionInterpolateFunctionWithTangents(ls, Ds.outTangent.scale(Us), Fs, Ks.inTangent.scale(Us), Hs) : this.quaternionInterpolateFunction(ls, Fs, Hs);
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.addInPlace((Qs.offsetValue || as).scale(Qs.repeatCount))
            }
            return ss
          }
          case ns.ANIMATIONTYPE_VECTOR3: {
            const ss = vs ? this.vector3InterpolateFunctionWithTangents(ls, Ds.outTangent.scale(Us), Fs, Ks.inTangent.scale(Us), Hs) : this.vector3InterpolateFunction(ls, Fs, Hs);
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Qs.offsetValue || Bs).scale(Qs.repeatCount))
            }
            break
          }
          case ns.ANIMATIONTYPE_VECTOR2: {
            const ss = vs ? this.vector2InterpolateFunctionWithTangents(ls, Ds.outTangent.scale(Us), Fs, Ks.inTangent.scale(Us), Hs) : this.vector2InterpolateFunction(ls, Fs, Hs);
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Qs.offsetValue || Os).scale(Qs.repeatCount))
            }
            break
          }
          case ns.ANIMATIONTYPE_SIZE:
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(ls, Fs, Hs);
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(ls, Fs, Hs).add((Qs.offsetValue || As).scale(Qs.repeatCount))
            }
            break;
          case ns.ANIMATIONTYPE_COLOR3: {
            const ss = vs ? this.color3InterpolateFunctionWithTangents(ls, Ds.outTangent.scale(Us), Fs, Ks.inTangent.scale(Us), Hs) : this.color3InterpolateFunction(ls, Fs, Hs);
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Qs.offsetValue || Ms).scale(Qs.repeatCount))
            }
            break
          }
          case ns.ANIMATIONTYPE_COLOR4: {
            const ss = vs ? this.color4InterpolateFunctionWithTangents(ls, Ds.outTangent.scale(Us), Fs, Ks.inTangent.scale(Us), Hs) : this.color4InterpolateFunction(ls, Fs, Hs);
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Qs.offsetValue || ys).scale(Qs.repeatCount))
            }
            break
          }
          case ns.ANIMATIONTYPE_MATRIX:
            switch (Qs.CD) {
              case ns.ANIMATIONLOOPMODE_CYCLE:
              case ns.ANIMATIONLOOPMODE_CONSTANT:
              case ns.ANIMATIONLOOPMODE_YOYO:
                return ns.AllowMatricesInterpolation ? this.matrixInterpolateFunction(ls, Fs, Hs, Qs.workValue) : ls;
              case ns.ANIMATIONLOOPMODE_RELATIVE:
              case ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ls
            }
        }
        return 0
      }
      matrixInterpolateFunction(ss, Qs, fs, ws) {
        return ns.AllowMatrixDecomposeForInterpolation ? ws ? (Ts.c.DecomposeLerpToRef(ss, Qs, fs, ws), ws) : Ts.c.DecomposeLerp(ss, Qs, fs) : ws ? (Ts.c.LerpToRef(ss, Qs, fs, ws), ws) : Ts.c.Lerp(ss, Qs, fs)
      }
      clone() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = new ns(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.CD);
        if (Qs.enableBlending = this.enableBlending, Qs.blendingSpeed = this.blendingSpeed, this._keys && Qs.setKeys(this._keys, !1, ss), this._ranges) {
          Qs._ranges = {};
          for (const ss in this._ranges) {
            const fs = this._ranges[ss];
            fs && (Qs._ranges[ss] = fs.clone())
          }
        }
        return Qs
      }
      setKeys(ss) {
        let Qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ss;
        else if (this._keys = ss.slice(0), Qs)
          for (let fs = 0; fs < this._keys.length; fs++) {
            const ss = this._keys[fs];
            this._keys[fs] = {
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
        es.key = 0;
        const Qs = this._interpolate(ss, es, !0);
        if (!Qs) return this._keys[es.key].frame === ss ? es.key : es.key + 1;
        const fs = {
          frame: ss,
          value: Qs.clone ? Qs.clone() : Qs
        };
        return this._keys.splice(es.key + 1, 0, fs), es.key + 1
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.property = this.targetProperty, ss.framePerSecond = this.framePerSecond, ss.dataType = this.dataType, ss.loopBehavior = this.CD, ss.enableBlending = this.enableBlending, ss.blendingSpeed = this.blendingSpeed;
        const Qs = this.dataType;
        ss.keys = [];
        const fs = this.getKeys();
        for (let Ts = 0; Ts < fs.length; Ts++) {
          const ws = fs[Ts],
            Ds = {};
          switch (Ds.frame = ws.frame, Qs) {
            case ns.ANIMATIONTYPE_FLOAT:
              Ds.values = [ws.value], void 0 !== ws.inTangent && Ds.values.push(ws.inTangent), void 0 !== ws.outTangent && (void 0 === ws.inTangent && Ds.values.push(void 0), Ds.values.push(ws.outTangent)), void 0 !== ws.interpolation && (void 0 === ws.inTangent && Ds.values.push(void 0), void 0 === ws.outTangent && Ds.values.push(void 0), Ds.values.push(ws.interpolation));
              break;
            case ns.ANIMATIONTYPE_QUATERNION:
            case ns.ANIMATIONTYPE_MATRIX:
            case ns.ANIMATIONTYPE_VECTOR3:
            case ns.ANIMATIONTYPE_COLOR3:
            case ns.ANIMATIONTYPE_COLOR4:
              Ds.values = ws.value.aDs(), void 0 != ws.inTangent && Ds.values.push(ws.inTangent.aDs()), void 0 != ws.outTangent && (void 0 === ws.inTangent && Ds.values.push(void 0), Ds.values.push(ws.outTangent.aDs())), void 0 !== ws.interpolation && (void 0 === ws.inTangent && Ds.values.push(void 0), void 0 === ws.outTangent && Ds.values.push(void 0), Ds.values.push(ws.interpolation))
          }
          ss.keys.push(Ds)
        }
        ss.DM = [];
        for (const Ts in this._ranges) {
          const Qs = this._ranges[Ts];
          if (!Qs) continue;
          const fs = {};
          fs.name = Ts, fs.from = Qs.from, fs.to = Qs.to, ss.DM.push(fs)
        }
        return ss
      }
      static _UniversalLerp(ss, Qs, fs) {
        const Ts = ss.constructor;
        return Ts.Lerp ? Ts.Lerp(ss, Qs, fs) : Ts.Slerp ? Ts.Slerp(ss, Qs, fs) : ss.toFixed ? ss * (1 - fs) + fs * Qs : Qs
      }
    }

    function Ns(ss, Qs, fs) {
      let ws;
      ws = "object" === typeof Qs ? Qs : {
        referenceFrame: Qs ?? 0,
        range: fs,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Ds = ss;
      ws.cloneOriginalAnimation && (Ds = ss.clone(), Ds.name = ws.clonedAnimationName || Ds.name);
      const Ks = Ds.getKeys();
      if (!Ks.length) return Ds;
      const ls = ws.referenceFrame && ws.referenceFrame >= 0 ? ws.referenceFrame : 0;
      let Fs = 0;
      const vs = Ks[0];
      let Us = Ks.length - 1;
      const Hs = Ks[Us],
        as = {
          referenceValue: vs.value,
          referencePosition: Ts.i.rO[0],
          referenceQuaternion: Ts.i.Quaternion[0],
          referenceScaling: Ts.i.rO[1],
          keyPosition: Ts.i.rO[2],
          keyQuaternion: Ts.i.Quaternion[1],
          keyScaling: Ts.i.rO[3]
        };
      let Bs = vs.frame,
        Os = Hs.frame;
      if (ws.range) {
        const ss = Ds.getRange(ws.range);
        ss && (Bs = ss.from, Os = ss.to)
      } else Bs = ws.fromFrame ?? Bs, Os = ws.toFrame ?? Os;
      Bs !== vs.frame && (Fs = Ds.createKeyForFrame(Bs)), Os !== Hs.frame && (Us = Ds.createKeyForFrame(Os));
      const As = Ds.getKeys();
      if (1 === As.length) {
        const ss = Ds._getKeyValue(As[0].value);
        as.referenceValue = ss.clone ? ss.clone() : ss
      } else if (ls <= vs.frame) {
        const ss = Ds._getKeyValue(vs.value);
        as.referenceValue = ss.clone ? ss.clone() : ss
      } else if (ls >= Hs.frame) {
        const ss = Ds._getKeyValue(Hs.value);
        as.referenceValue = ss.clone ? ss.clone() : ss
      } else {
        es.key = 0;
        const ss = Ds._interpolate(ls, es);
        as.referenceValue = ss.clone ? ss.clone() : ss
      }
      Ds.dataType === ns.ANIMATIONTYPE_QUATERNION ? as.referenceValue.normalize().conjugateInPlace() : Ds.dataType === ns.ANIMATIONTYPE_MATRIX && (as.referenceValue.decompose(as.referenceScaling, as.referenceQuaternion, as.referencePosition), as.referenceQuaternion.normalize().conjugateInPlace());
      let Ms = Number.MAX_VALUE;
      const ys = ws.clipKeys ? [] : null;
      for (let es = Fs; es <= Us; es++) {
        let ss = As[es];
        if ((ys || ws.cloneOriginalAnimation) && (ss = {
            frame: ss.frame,
            value: ss.value.clone ? ss.value.clone() : ss.value,
            inTangent: ss.inTangent,
            outTangent: ss.outTangent,
            interpolation: ss.interpolation,
            lockedTangent: ss.lockedTangent,
            easingFunction: ss.easingFunction
          }, ys && (Ms === Number.MAX_VALUE && (Ms = ss.frame), ss.frame -= Ms, ys.push(ss))), !es || Ds.dataType === ns.ANIMATIONTYPE_FLOAT || ss.value !== vs.value) switch (Ds.dataType) {
          case ns.ANIMATIONTYPE_MATRIX:
            ss.value.decompose(as.keyScaling, as.keyQuaternion, as.keyPosition), as.keyPosition.MFs(as.referencePosition), as.keyScaling.divideInPlace(as.referenceScaling), as.referenceQuaternion.multiplyToRef(as.keyQuaternion, as.keyQuaternion), Ts.c.ComposeToRef(as.keyScaling, as.keyQuaternion, as.keyPosition, ss.value);
            break;
          case ns.ANIMATIONTYPE_QUATERNION:
            as.referenceValue.multiplyToRef(ss.value, ss.value);
            break;
          case ns.ANIMATIONTYPE_VECTOR2:
          case ns.ANIMATIONTYPE_VECTOR3:
          case ns.ANIMATIONTYPE_COLOR3:
          case ns.ANIMATIONTYPE_COLOR4:
            ss.value.subtractToRef(as.referenceValue, ss.value);
            break;
          case ns.ANIMATIONTYPE_SIZE:
            ss.value.width -= as.referenceValue.width, ss.value.height -= as.referenceValue.height;
            break;
          default:
            ss.value -= as.referenceValue
        }
      }
      return ys && Ds.setKeys(ys, !0), Ds
    }

    function cs(ss, Qs, fs, Ts) {
      const ws = new ns(ss + "Animation", ss, fs, Qs, ns.ANIMATIONLOOPMODE_CONSTANT);
      return ws.setEasingFunction(Ts), ws
    }

    function Gs(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
      const Hs = ns._PrepareAnimation(ss, fs, Ts, ws, Ds, Ks, ls, Fs);
      return Hs ? (Qs.Rm && (Us = Qs.Rm()), Us ? Us.beginDirectAnimation(Qs, [Hs], 0, ws, Hs.CD !== ns.ANIMATIONLOOPMODE_CONSTANT, 1, vs) : null) : null
    }

    function Cs(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, Us) {
      const Hs = ns._PrepareAnimation(ss, Ts, ws, Ds, Ks, ls, Fs, vs);
      if (!Hs) return null;
      return Qs.Rm().beginDirectHierarchyAnimation(Qs, fs, [Hs], 0, Ds, 1 === Hs.CD, 1, Us)
    }

    function ks(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
      const Us = ns._PrepareAnimation(ss, fs, Ts, ws, Ds, Ks, ls, Fs);
      return Us ? (Qs.animations.push(Us), Qs.Rm().beginAnimation(Qs, 0, ws, 1 === Us.CD, 1, vs)) : null
    }

    function hs(ss, Qs, fs, Ts, ws, Ds, Ks) {
      let ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Fs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        vs = arguments.length > 9 ? arguments[9] : void 0;
      if (Ks <= 0) return fs[ss] = Qs, ls && ls(), null;
      const Us = ws * (Ks / 1e3);
      Ds.setKeys(vs ?? [{
        frame: 0,
        value: fs[ss].clone ? fs[ss].clone() : fs[ss]
      }, {
        frame: Us,
        value: Qs
      }]), fs.animations || (fs.animations = []), fs.animations.push(Ds);
      return Ts.beginAnimation(fs, 0, Us, !1, 1, ls ?? void 0, void 0, Fs)
    }

    function Zs(ss, Qs) {
      Us.e.AppendSerializedAnimations(ss, Qs)
    }

    function Ls(ss) {
      const Qs = new ns(ss.name, ss.property, ss.framePerSecond, ss.dataType, ss.loopBehavior),
        fs = ss.dataType,
        Ds = [];
      let Ks, ls;
      for (ss.enableBlending && (Qs.enableBlending = ss.enableBlending), ss.blendingSpeed && (Qs.blendingSpeed = ss.blendingSpeed), ls = 0; ls < ss.keys.length; ls++) {
        const Qs = ss.keys[ls];
        let Fs, vs, Us;
        switch (fs) {
          case ns.ANIMATIONTYPE_FLOAT:
            Ks = Qs.values[0], Qs.values.length >= 2 && (Fs = Qs.values[1]), Qs.values.length >= 3 && (vs = Qs.values[2]), Qs.values.length >= 4 && (Us = Qs.values[3]);
            break;
          case ns.ANIMATIONTYPE_QUATERNION:
            if (Ks = Ts.d.FromArray(Qs.values), Qs.values.length >= 8) {
              const ss = Ts.d.FromArray(Qs.values.slice(4, 8));
              ss.equals(Ts.d.Zero()) || (Fs = ss)
            }
            if (Qs.values.length >= 12) {
              const ss = Ts.d.FromArray(Qs.values.slice(8, 12));
              ss.equals(Ts.d.Zero()) || (vs = ss)
            }
            Qs.values.length >= 13 && (Us = Qs.values[12]);
            break;
          case ns.ANIMATIONTYPE_MATRIX:
            Ks = Ts.c.FromArray(Qs.values), Qs.values.length >= 17 && (Us = Qs.values[16]);
            break;
          case ns.ANIMATIONTYPE_COLOR3:
            Ks = ws.d.FromArray(Qs.values), Qs.values[3] && (Fs = ws.d.FromArray(Qs.values[3])), Qs.values[4] && (vs = ws.d.FromArray(Qs.values[4])), Qs.values[5] && (Us = Qs.values[5]);
            break;
          case ns.ANIMATIONTYPE_COLOR4:
            Ks = ws.e.FromArray(Qs.values), Qs.values[4] && (Fs = ws.e.FromArray(Qs.values[4])), Qs.values[5] && (vs = ws.e.FromArray(Qs.values[5])), Qs.values[6] && (Us = Qs.values[6]);
            break;
          case ns.ANIMATIONTYPE_VECTOR3:
          default:
            Ks = Ts.m.FromArray(Qs.values), Qs.values[3] && (Fs = Ts.m.FromArray(Qs.values[3])), Qs.values[4] && (vs = Ts.m.FromArray(Qs.values[4])), Qs.values[5] && (Us = Qs.values[5])
        }
        const Hs = {};
        Hs.frame = Qs.frame, Hs.value = Ks, void 0 != Fs && (Hs.inTangent = Fs), void 0 != vs && (Hs.outTangent = vs), void 0 != Us && (Hs.interpolation = Us), Ds.push(Hs)
      }
      if (Qs.setKeys(Ds), ss.DM)
        for (ls = 0; ls < ss.DM.length; ls++) Ks = ss.DM[ls], Qs.createRange(Ks.name, Ks.from, Ks.to);
      return Qs
    }
    async function ds(ss, Qs) {
      return await new Promise(((fs, Ts) => {
        const ws = new vs.d;
        ws.addEventListener("readystatechange", (() => {
          if (4 == ws.readyState)
            if (200 == ws.status) {
              let Qs = JSON.parse(ws.responseText);
              if (Qs.animations && (Qs = Qs.animations), Qs.length) {
                const ss = [];
                for (const fs of Qs) ss.push(Ls(fs));
                fs(ss)
              } else {
                const Ts = Ls(Qs);
                ss && (Ts.name = ss), fs(Ts)
              }
            } else Ts("Unable to load the animation")
        })), ws.open("GET", Qs), ws.send()
      }))
    }
    async function ts(ss) {
      const Qs = this?.SnippetUrl ?? ns.SnippetUrl;
      return await new Promise(((fs, Ts) => {
        const ws = new vs.d;
        ws.addEventListener("readystatechange", (() => {
          if (4 == ws.readyState)
            if (200 == ws.status) {
              const Qs = JSON.parse(JSON.parse(ws.responseText).jsonPayload);
              if (Qs.animations) {
                const Ts = JSON.parse(Qs.animations),
                  ws = [];
                for (const Qs of Ts.animations) {
                  const fs = Ls(Qs);
                  fs.snippetId = ss, ws.push(fs)
                }
                fs(ws)
              } else {
                const Ts = Ls(JSON.parse(Qs.animation));
                Ts.snippetId = ss, fs(Ts)
              }
            } else Ts("Unable to load the snippet " + ss)
        })), ws.open("GET", Qs + "/" + ss.replace(/#/g, "/")), ws.send()
      }))
    }
    ns._UniqueIdGenerator = 0, ns.AllowMatricesInterpolation = !1, ns.AllowMatrixDecomposeForInterpolation = !0, ns.InheritOriginalValueFromActiveAnimations = !1, ns.SnippetUrl = "https://snippet.babylonjs.com", ns.ANIMATIONTYPE_FLOAT = 0, ns.ANIMATIONTYPE_VECTOR3 = 1, ns.ANIMATIONTYPE_QUATERNION = 2, ns.ANIMATIONTYPE_MATRIX = 3, ns.ANIMATIONTYPE_COLOR3 = 4, ns.ANIMATIONTYPE_COLOR4 = 7, ns.ANIMATIONTYPE_VECTOR2 = 5, ns.ANIMATIONTYPE_SIZE = 6, ns.ANIMATIONLOOPMODE_RELATIVE = 0, ns.ANIMATIONLOOPMODE_CYCLE = 1, ns.ANIMATIONLOOPMODE_CONSTANT = 2, ns.ANIMATIONLOOPMODE_YOYO = 4, ns.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const rs = ts;
    let us = !1;

    function Is() {
      us || (us = !0, ns.Parse = Ls, ns.ParseFromFileAsync = ds, ns.ParseFromSnippetAsync = ts, ns.CreateFromSnippetAsync = rs, ns.CreateAnimation = cs, ns.CreateAndStartAnimation = Gs, ns.CreateAndStartHierarchyAnimation = Cs, ns.CreateMergeAndStartAnimation = ks, ns.MakeAnimationAdditive = Ns, ns.TransitionTo = hs, ns.AppendSerializedAnimations = Zs, (0, Hs.h)("BABYLON.Animation", ns), ls.b._AnimationRangeFactory = (ss, Qs, fs) => new Ks.d(ss, Qs, fs))
    }
  },
  43324: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs) {
        this.name = ss, this.from = Qs, this.to = fs
      }
      clone() {
        return new Ts(this.name, this.from, this.to)
      }
    }
  },
  43371: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.c,
      c: () => Ts.n
    });
    var Ts = fs(42534);
    (0, Ts.g)()
  },
  43352: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.f
    });
    var Ts = fs(42862);
    (0, Ts.c)()
  },
  43335: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts.b
    });
    var Ts = fs(42851);
    (0, Ts.d)()
  },
  43375: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts.d
    });
    var Ts = fs(42789);
    (0, Ts.f)()
  },
  43327: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts.f
    });
    var Ts = fs(42834);
    (0, Ts.c)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);