export const id = 340;
export const ids = [340];
export const modules = {
  44630: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Xs,
      e: () => cs,
      f: () => Ts,
      i: () => Ms,
      m: () => Ds,
      q: () => Hs,
      r: () => fs,
      t: () => qs
    });
    var ks = ts(40170),
      os = ts(40282),
      Es = ts(40206),
      Ps = ts(44633),
      Os = ts(43787),
      zs = ts(43601),
      hs = ts(43640),
      ps = ts(43608),
      xs = ts(40220);
    const Ds = Object.freeze(new ks.d(0, 0, 0, 0)),
      qs = Object.freeze(ks.r.Zero()),
      fs = Object.freeze(ks.n.Zero()),
      Hs = Object.freeze(zs.c.Zero()),
      Ts = Object.freeze(os.c.Black()),
      Ms = Object.freeze(new os.f(0, 0, 0, 0)),
      ws = {
        key: 0,
        repeatCount: 0,
        hs: 2
      };
    class Xs {
      static _PrepareAnimation(ss, Cs, ts, Es, Ps, Os, hs, ps) {
        let xs;
        if (!isNaN(parseFloat(Ps)) && isFinite(Ps) ? xs = Xs.ANIMATIONTYPE_FLOAT : Ps instanceof ks.d ? xs = Xs.ANIMATIONTYPE_QUATERNION : Ps instanceof ks.r ? xs = Xs.ANIMATIONTYPE_VECTOR3 : Ps instanceof ks.n ? xs = Xs.ANIMATIONTYPE_VECTOR2 : Ps instanceof os.c ? xs = Xs.ANIMATIONTYPE_COLOR3 : Ps instanceof os.f ? xs = Xs.ANIMATIONTYPE_COLOR4 : Ps instanceof zs.c && (xs = Xs.ANIMATIONTYPE_SIZE), void 0 == xs) return null;
        const Ds = new Xs(ss, Cs, ts, xs, hs),
          qs = [{
            frame: 0,
            value: Ps
          }, {
            frame: Es,
            value: Os
          }];
        return Ds.setKeys(qs), void 0 !== ps && Ds.setEasingFunction(ps), Ds
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ss of this._runtimeAnimations)
          if (!ss.isStopped()) return !0;
        return !1
      }
      constructor(ss, Cs, ts, ks, os, Es) {
        this.name = ss, this.targetProperty = Cs, this.framePerSecond = ts, this.dataType = ks, this.hs = os, this.enableBlending = Es, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Cs.split("."), this.dataType = ks, this.hs = void 0 === os ? Xs.ANIMATIONLOOPMODE_CYCLE : os, this.uniqueId = Xs._UniqueIdGenerator++
      }
      toString(ss) {
        let Cs = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Cs += ", datatype: " + ["Float", "pH", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Cs += ", nKeys: " + (this._keys ? this._keys.length : "none"), Cs += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ss) {
          Cs += ", Ranges: {";
          let ss = !0;
          for (const ts in this._ranges) ss || (Cs += ", "), ss = !1, Cs += ts;
          Cs += "}"
        }
        return Cs
      }
      addEvent(ss) {
        this._events.push(ss), this._events.sort(((ss, Cs) => ss.frame - Cs.frame))
      }
      removeEvents(ss) {
        for (let Cs = 0; Cs < this._events.length; Cs++) this._events[Cs].frame === ss && (this._events.splice(Cs, 1), Cs--)
      }
      getEvents() {
        return this._events
      }
      createRange(ss, Cs, ts) {
        this._ranges[ss] || (this._ranges[ss] = new Ps.d(ss, Cs, ts))
      }
      deleteRange(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = this._ranges[ss];
        if (ts) {
          if (Cs) {
            const ss = ts.from,
              Cs = ts.to;
            for (let ts = this._keys.length - 1; ts >= 0; ts--) this._keys[ts].frame >= ss && this._keys[ts].frame <= Cs && this._keys.splice(ts, 1)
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
        for (let Cs = 0, ts = this._keys.length; Cs < ts; Cs++) ss < this._keys[Cs].frame && (ss = this._keys[Cs].frame);
        return ss
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ss) {
        this._easingFunction = ss
      }
      floatInterpolateFunction(ss, Cs, ts) {
        return (0, Es.Lerp)(ss, Cs, ts)
      }
      floatInterpolateFunctionWithTangents(ss, Cs, ts, ks, os) {
        return (0, Es.Hermite)(ss, Cs, ts, ks, os)
      }
      quaternionInterpolateFunction(ss, Cs, ts) {
        return ks.d.Slerp(ss, Cs, ts)
      }
      quaternionInterpolateFunctionWithTangents(ss, Cs, ts, os, Es) {
        return ks.d.Hermite(ss, Cs, ts, os, Es).normalize()
      }
      vector3InterpolateFunction(ss, Cs, ts) {
        return ks.r.Lerp(ss, Cs, ts)
      }
      vector3InterpolateFunctionWithTangents(ss, Cs, ts, os, Es) {
        return ks.r.Hermite(ss, Cs, ts, os, Es)
      }
      vector2InterpolateFunction(ss, Cs, ts) {
        return ks.n.Lerp(ss, Cs, ts)
      }
      vector2InterpolateFunctionWithTangents(ss, Cs, ts, os, Es) {
        return ks.n.Hermite(ss, Cs, ts, os, Es)
      }
      sizeInterpolateFunction(ss, Cs, ts) {
        return zs.c.Lerp(ss, Cs, ts)
      }
      color3InterpolateFunction(ss, Cs, ts) {
        return os.c.Lerp(ss, Cs, ts)
      }
      color3InterpolateFunctionWithTangents(ss, Cs, ts, ks, Es) {
        return os.c.Hermite(ss, Cs, ts, ks, Es)
      }
      color4InterpolateFunction(ss, Cs, ts) {
        return os.f.Lerp(ss, Cs, ts)
      }
      color4InterpolateFunctionWithTangents(ss, Cs, ts, ks, Es) {
        return os.f.Hermite(ss, Cs, ts, ks, Es)
      }
      _getKeyValue(ss) {
        return "function" === typeof ss ? ss() : ss
      }
      evaluate(ss) {
        return ws.key = 0, this._interpolate(ss, ws)
      }
      _interpolate(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Cs.hs === Xs.ANIMATIONLOOPMODE_CONSTANT && Cs.repeatCount > 0) return Cs.highLimitValue.clone ? Cs.highLimitValue.clone() : Cs.highLimitValue;
        const ks = this._keys;
        let os;
        if (this._coreAnimation) os = this._coreAnimation._key;
        else {
          const Es = ks.length;
          for (os = Cs.key; os >= 0 && ss < ks[os].frame;) --os;
          for (; os + 1 <= Es - 1 && ss >= ks[os + 1].frame;) ++os;
          if (Cs.key = os, os < 0) return ts ? void 0 : this._getKeyValue(ks[0].value);
          if (os + 1 > Es - 1) return ts ? void 0 : this._getKeyValue(ks[Es - 1].value);
          this._key = os
        }
        const Es = ks[os],
          Ps = ks[os + 1];
        if (ts && (ss === Es.frame || ss === Ps.frame)) return;
        const Os = this._getKeyValue(Es.value),
          zs = this._getKeyValue(Ps.value);
        if (1 === Es.interpolation) return Ps.frame > ss ? Os : zs;
        const hs = void 0 !== Es.outTangent && void 0 !== Ps.inTangent,
          ps = Ps.frame - Es.frame;
        let xs = (ss - Es.frame) / ps;
        const ws = Es.easingFunction || this.getEasingFunction();
        switch (ws && (xs = ws.ease(xs)), this.dataType) {
          case Xs.ANIMATIONTYPE_FLOAT: {
            const ss = hs ? this.floatInterpolateFunctionWithTangents(Os, Es.outTangent * ps, zs, Ps.inTangent * ps, xs) : this.floatInterpolateFunction(Os, zs, xs);
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Cs.offsetValue ?? 0) * Cs.repeatCount + ss
            }
            break
          }
          case Xs.ANIMATIONTYPE_QUATERNION: {
            const ss = hs ? this.quaternionInterpolateFunctionWithTangents(Os, Es.outTangent.scale(ps), zs, Ps.inTangent.scale(ps), xs) : this.quaternionInterpolateFunction(Os, zs, xs);
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.addInPlace((Cs.offsetValue || Ds).scale(Cs.repeatCount))
            }
            return ss
          }
          case Xs.ANIMATIONTYPE_VECTOR3: {
            const ss = hs ? this.vector3InterpolateFunctionWithTangents(Os, Es.outTangent.scale(ps), zs, Ps.inTangent.scale(ps), xs) : this.vector3InterpolateFunction(Os, zs, xs);
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Cs.offsetValue || qs).scale(Cs.repeatCount))
            }
            break
          }
          case Xs.ANIMATIONTYPE_VECTOR2: {
            const ss = hs ? this.vector2InterpolateFunctionWithTangents(Os, Es.outTangent.scale(ps), zs, Ps.inTangent.scale(ps), xs) : this.vector2InterpolateFunction(Os, zs, xs);
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Cs.offsetValue || fs).scale(Cs.repeatCount))
            }
            break
          }
          case Xs.ANIMATIONTYPE_SIZE:
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Os, zs, xs);
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Os, zs, xs).add((Cs.offsetValue || Hs).scale(Cs.repeatCount))
            }
            break;
          case Xs.ANIMATIONTYPE_COLOR3: {
            const ss = hs ? this.color3InterpolateFunctionWithTangents(Os, Es.outTangent.scale(ps), zs, Ps.inTangent.scale(ps), xs) : this.color3InterpolateFunction(Os, zs, xs);
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Cs.offsetValue || Ts).scale(Cs.repeatCount))
            }
            break
          }
          case Xs.ANIMATIONTYPE_COLOR4: {
            const ss = hs ? this.color4InterpolateFunctionWithTangents(Os, Es.outTangent.scale(ps), zs, Ps.inTangent.scale(ps), xs) : this.color4InterpolateFunction(Os, zs, xs);
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((Cs.offsetValue || Ms).scale(Cs.repeatCount))
            }
            break
          }
          case Xs.ANIMATIONTYPE_MATRIX:
            switch (Cs.hs) {
              case Xs.ANIMATIONLOOPMODE_CYCLE:
              case Xs.ANIMATIONLOOPMODE_CONSTANT:
              case Xs.ANIMATIONLOOPMODE_YOYO:
                return Xs.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Os, zs, xs, Cs.workValue) : Os;
              case Xs.ANIMATIONLOOPMODE_RELATIVE:
              case Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Os
            }
        }
        return 0
      }
      matrixInterpolateFunction(ss, Cs, ts, os) {
        return Xs.AllowMatrixDecomposeForInterpolation ? os ? (ks.b.DecomposeLerpToRef(ss, Cs, ts, os), os) : ks.b.DecomposeLerp(ss, Cs, ts) : os ? (ks.b.LerpToRef(ss, Cs, ts, os), os) : ks.b.Lerp(ss, Cs, ts)
      }
      clone() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = new Xs(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.hs);
        if (Cs.enableBlending = this.enableBlending, Cs.blendingSpeed = this.blendingSpeed, this._keys && Cs.setKeys(this._keys, !1, ss), this._ranges) {
          Cs._ranges = {};
          for (const ss in this._ranges) {
            const ts = this._ranges[ss];
            ts && (Cs._ranges[ss] = ts.clone())
          }
        }
        return Cs
      }
      setKeys(ss) {
        let Cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ss;
        else if (this._keys = ss.slice(0), Cs)
          for (let ts = 0; ts < this._keys.length; ts++) {
            const ss = this._keys[ts];
            this._keys[ts] = {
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
        ws.key = 0;
        const Cs = this._interpolate(ss, ws, !0);
        if (!Cs) return this._keys[ws.key].frame === ss ? ws.key : ws.key + 1;
        const ts = {
          frame: ss,
          value: Cs.clone ? Cs.clone() : Cs
        };
        return this._keys.splice(ws.key + 1, 0, ts), ws.key + 1
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.property = this.targetProperty, ss.framePerSecond = this.framePerSecond, ss.dataType = this.dataType, ss.loopBehavior = this.hs, ss.enableBlending = this.enableBlending, ss.blendingSpeed = this.blendingSpeed;
        const Cs = this.dataType;
        ss.keys = [];
        const ts = this.getKeys();
        for (let ks = 0; ks < ts.length; ks++) {
          const os = ts[ks],
            Es = {};
          switch (Es.frame = os.frame, Cs) {
            case Xs.ANIMATIONTYPE_FLOAT:
              Es.values = [os.value], void 0 !== os.inTangent && Es.values.push(os.inTangent), void 0 !== os.outTangent && (void 0 === os.inTangent && Es.values.push(void 0), Es.values.push(os.outTangent)), void 0 !== os.interpolation && (void 0 === os.inTangent && Es.values.push(void 0), void 0 === os.outTangent && Es.values.push(void 0), Es.values.push(os.interpolation));
              break;
            case Xs.ANIMATIONTYPE_QUATERNION:
            case Xs.ANIMATIONTYPE_MATRIX:
            case Xs.ANIMATIONTYPE_VECTOR3:
            case Xs.ANIMATIONTYPE_COLOR3:
            case Xs.ANIMATIONTYPE_COLOR4:
              Es.values = os.value.xOs(), void 0 != os.inTangent && Es.values.push(os.inTangent.xOs()), void 0 != os.outTangent && (void 0 === os.inTangent && Es.values.push(void 0), Es.values.push(os.outTangent.xOs())), void 0 !== os.interpolation && (void 0 === os.inTangent && Es.values.push(void 0), void 0 === os.outTangent && Es.values.push(void 0), Es.values.push(os.interpolation))
          }
          ss.keys.push(Es)
        }
        ss.LT = [];
        for (const ks in this._ranges) {
          const Cs = this._ranges[ks];
          if (!Cs) continue;
          const ts = {};
          ts.name = ks, ts.from = Cs.from, ts.to = Cs.to, ss.LT.push(ts)
        }
        return ss
      }
      static _UniversalLerp(ss, Cs, ts) {
        const ks = ss.constructor;
        return ks.Lerp ? ks.Lerp(ss, Cs, ts) : ks.Slerp ? ks.Slerp(ss, Cs, ts) : ss.toFixed ? ss * (1 - ts) + ts * Cs : Cs
      }
    }

    function As(ss, Cs, ts) {
      let os;
      os = "object" === typeof Cs ? Cs : {
        referenceFrame: Cs ?? 0,
        range: ts,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Es = ss;
      os.cloneOriginalAnimation && (Es = ss.clone(), Es.name = os.clonedAnimationName || Es.name);
      const Ps = Es.getKeys();
      if (!Ps.length) return Es;
      const Os = os.referenceFrame && os.referenceFrame >= 0 ? os.referenceFrame : 0;
      let zs = 0;
      const hs = Ps[0];
      let ps = Ps.length - 1;
      const xs = Ps[ps],
        Ds = {
          referenceValue: hs.value,
          referencePosition: ks.j.pH[0],
          referenceQuaternion: ks.j.Quaternion[0],
          referenceScaling: ks.j.pH[1],
          keyPosition: ks.j.pH[2],
          keyQuaternion: ks.j.Quaternion[1],
          keyScaling: ks.j.pH[3]
        };
      let qs = hs.frame,
        fs = xs.frame;
      if (os.range) {
        const ss = Es.getRange(os.range);
        ss && (qs = ss.from, fs = ss.to)
      } else qs = os.fromFrame ?? qs, fs = os.toFrame ?? fs;
      qs !== hs.frame && (zs = Es.createKeyForFrame(qs)), fs !== xs.frame && (ps = Es.createKeyForFrame(fs));
      const Hs = Es.getKeys();
      if (1 === Hs.length) {
        const ss = Es._getKeyValue(Hs[0].value);
        Ds.referenceValue = ss.clone ? ss.clone() : ss
      } else if (Os <= hs.frame) {
        const ss = Es._getKeyValue(hs.value);
        Ds.referenceValue = ss.clone ? ss.clone() : ss
      } else if (Os >= xs.frame) {
        const ss = Es._getKeyValue(xs.value);
        Ds.referenceValue = ss.clone ? ss.clone() : ss
      } else {
        ws.key = 0;
        const ss = Es._interpolate(Os, ws);
        Ds.referenceValue = ss.clone ? ss.clone() : ss
      }
      Es.dataType === Xs.ANIMATIONTYPE_QUATERNION ? Ds.referenceValue.normalize().conjugateInPlace() : Es.dataType === Xs.ANIMATIONTYPE_MATRIX && (Ds.referenceValue.decompose(Ds.referenceScaling, Ds.referenceQuaternion, Ds.referencePosition), Ds.referenceQuaternion.normalize().conjugateInPlace());
      let Ts = Number.MAX_VALUE;
      const Ms = os.clipKeys ? [] : null;
      for (let ws = zs; ws <= ps; ws++) {
        let ss = Hs[ws];
        if ((Ms || os.cloneOriginalAnimation) && (ss = {
            frame: ss.frame,
            value: ss.value.clone ? ss.value.clone() : ss.value,
            inTangent: ss.inTangent,
            outTangent: ss.outTangent,
            interpolation: ss.interpolation,
            lockedTangent: ss.lockedTangent,
            easingFunction: ss.easingFunction
          }, Ms && (Ts === Number.MAX_VALUE && (Ts = ss.frame), ss.frame -= Ts, Ms.push(ss))), !ws || Es.dataType === Xs.ANIMATIONTYPE_FLOAT || ss.value !== hs.value) switch (Es.dataType) {
          case Xs.ANIMATIONTYPE_MATRIX:
            ss.value.decompose(Ds.keyScaling, Ds.keyQuaternion, Ds.keyPosition), Ds.keyPosition.Sps(Ds.referencePosition), Ds.keyScaling.divideInPlace(Ds.referenceScaling), Ds.referenceQuaternion.multiplyToRef(Ds.keyQuaternion, Ds.keyQuaternion), ks.b.ComposeToRef(Ds.keyScaling, Ds.keyQuaternion, Ds.keyPosition, ss.value);
            break;
          case Xs.ANIMATIONTYPE_QUATERNION:
            Ds.referenceValue.multiplyToRef(ss.value, ss.value);
            break;
          case Xs.ANIMATIONTYPE_VECTOR2:
          case Xs.ANIMATIONTYPE_VECTOR3:
          case Xs.ANIMATIONTYPE_COLOR3:
          case Xs.ANIMATIONTYPE_COLOR4:
            ss.value.subtractToRef(Ds.referenceValue, ss.value);
            break;
          case Xs.ANIMATIONTYPE_SIZE:
            ss.value.width -= Ds.referenceValue.width, ss.value.height -= Ds.referenceValue.height;
            break;
          default:
            ss.value -= Ds.referenceValue
        }
      }
      return Ms && Es.setKeys(Ms, !0), Es
    }

    function Ss(ss, Cs, ts, ks) {
      const os = new Xs(ss + "Animation", ss, ts, Cs, Xs.ANIMATIONLOOPMODE_CONSTANT);
      return os.setEasingFunction(ks), os
    }

    function us(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
      const xs = Xs._PrepareAnimation(ss, ts, ks, os, Es, Ps, Os, zs);
      return xs ? (Cs.JY && (ps = Cs.JY()), ps ? ps.beginDirectAnimation(Cs, [xs], 0, os, xs.hs !== Xs.ANIMATIONLOOPMODE_CONSTANT, 1, hs) : null) : null
    }

    function ns(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps) {
      const xs = Xs._PrepareAnimation(ss, ks, os, Es, Ps, Os, zs, hs);
      if (!xs) return null;
      return Cs.JY().beginDirectHierarchyAnimation(Cs, ts, [xs], 0, Es, 1 === xs.hs, 1, ps)
    }

    function vs(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
      const ps = Xs._PrepareAnimation(ss, ts, ks, os, Es, Ps, Os, zs);
      return ps ? (Cs.animations.push(ps), Cs.JY().beginAnimation(Cs, 0, os, 1 === ps.hs, 1, hs)) : null
    }

    function ls(ss, Cs, ts, ks, os, Es, Ps) {
      let Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        zs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        hs = arguments.length > 9 ? arguments[9] : void 0;
      if (Ps <= 0) return ts[ss] = Cs, Os && Os(), null;
      const ps = os * (Ps / 1e3);
      Es.setKeys(hs ?? [{
        frame: 0,
        value: ts[ss].clone ? ts[ss].clone() : ts[ss]
      }, {
        frame: ps,
        value: Cs
      }]), ts.animations || (ts.animations = []), ts.animations.push(Es);
      return ks.beginAnimation(ts, 0, ps, !1, 1, Os ?? void 0, void 0, zs)
    }

    function Vs(ss, Cs) {
      ps.c.AppendSerializedAnimations(ss, Cs)
    }

    function Gs(ss) {
      const Cs = new Xs(ss.name, ss.property, ss.framePerSecond, ss.dataType, ss.loopBehavior),
        ts = ss.dataType,
        Es = [];
      let Ps, Os;
      for (ss.enableBlending && (Cs.enableBlending = ss.enableBlending), ss.blendingSpeed && (Cs.blendingSpeed = ss.blendingSpeed), Os = 0; Os < ss.keys.length; Os++) {
        const Cs = ss.keys[Os];
        let zs, hs, ps;
        switch (ts) {
          case Xs.ANIMATIONTYPE_FLOAT:
            Ps = Cs.values[0], Cs.values.length >= 2 && (zs = Cs.values[1]), Cs.values.length >= 3 && (hs = Cs.values[2]), Cs.values.length >= 4 && (ps = Cs.values[3]);
            break;
          case Xs.ANIMATIONTYPE_QUATERNION:
            if (Ps = ks.d.FromArray(Cs.values), Cs.values.length >= 8) {
              const ss = ks.d.FromArray(Cs.values.slice(4, 8));
              ss.equals(ks.d.Zero()) || (zs = ss)
            }
            if (Cs.values.length >= 12) {
              const ss = ks.d.FromArray(Cs.values.slice(8, 12));
              ss.equals(ks.d.Zero()) || (hs = ss)
            }
            Cs.values.length >= 13 && (ps = Cs.values[12]);
            break;
          case Xs.ANIMATIONTYPE_MATRIX:
            Ps = ks.b.FromArray(Cs.values), Cs.values.length >= 17 && (ps = Cs.values[16]);
            break;
          case Xs.ANIMATIONTYPE_COLOR3:
            Ps = os.c.FromArray(Cs.values), Cs.values[3] && (zs = os.c.FromArray(Cs.values[3])), Cs.values[4] && (hs = os.c.FromArray(Cs.values[4])), Cs.values[5] && (ps = Cs.values[5]);
            break;
          case Xs.ANIMATIONTYPE_COLOR4:
            Ps = os.f.FromArray(Cs.values), Cs.values[4] && (zs = os.f.FromArray(Cs.values[4])), Cs.values[5] && (hs = os.f.FromArray(Cs.values[5])), Cs.values[6] && (ps = Cs.values[6]);
            break;
          case Xs.ANIMATIONTYPE_VECTOR3:
          default:
            Ps = ks.r.FromArray(Cs.values), Cs.values[3] && (zs = ks.r.FromArray(Cs.values[3])), Cs.values[4] && (hs = ks.r.FromArray(Cs.values[4])), Cs.values[5] && (ps = Cs.values[5])
        }
        const xs = {};
        xs.frame = Cs.frame, xs.value = Ps, void 0 != zs && (xs.inTangent = zs), void 0 != hs && (xs.outTangent = hs), void 0 != ps && (xs.interpolation = ps), Es.push(xs)
      }
      if (Cs.setKeys(Es), ss.LT)
        for (Os = 0; Os < ss.LT.length; Os++) Ps = ss.LT[Os], Cs.createRange(Ps.name, Ps.from, Ps.to);
      return Cs
    }
    async function as(ss, Cs) {
      return await new Promise(((ts, ks) => {
        const os = new hs.e;
        os.addEventListener("readystatechange", (() => {
          if (4 == os.readyState)
            if (200 == os.status) {
              let Cs = JSON.parse(os.responseText);
              if (Cs.animations && (Cs = Cs.animations), Cs.length) {
                const ss = [];
                for (const ts of Cs) ss.push(Gs(ts));
                ts(ss)
              } else {
                const ks = Gs(Cs);
                ss && (ks.name = ss), ts(ks)
              }
            } else ks("Unable to load the animation")
        })), os.open("GET", Cs), os.send()
      }))
    }
    async function Fs(ss) {
      const Cs = this?.SnippetUrl ?? Xs.SnippetUrl;
      return await new Promise(((ts, ks) => {
        const os = new hs.e;
        os.addEventListener("readystatechange", (() => {
          if (4 == os.readyState)
            if (200 == os.status) {
              const Cs = JSON.parse(JSON.parse(os.responseText).jsonPayload);
              if (Cs.animations) {
                const ks = JSON.parse(Cs.animations),
                  os = [];
                for (const Cs of ks.animations) {
                  const ts = Gs(Cs);
                  ts.snippetId = ss, os.push(ts)
                }
                ts(os)
              } else {
                const ks = Gs(JSON.parse(Cs.animation));
                ks.snippetId = ss, ts(ks)
              }
            } else ks("Unable to load the snippet " + ss)
        })), os.open("GET", Cs + "/" + ss.replace(/#/g, "/")), os.send()
      }))
    }
    Xs._UniqueIdGenerator = 0, Xs.AllowMatricesInterpolation = !1, Xs.AllowMatrixDecomposeForInterpolation = !0, Xs.InheritOriginalValueFromActiveAnimations = !1, Xs.SnippetUrl = "https://snippet.babylonjs.com", Xs.ANIMATIONTYPE_FLOAT = 0, Xs.ANIMATIONTYPE_VECTOR3 = 1, Xs.ANIMATIONTYPE_QUATERNION = 2, Xs.ANIMATIONTYPE_MATRIX = 3, Xs.ANIMATIONTYPE_COLOR3 = 4, Xs.ANIMATIONTYPE_COLOR4 = 7, Xs.ANIMATIONTYPE_VECTOR2 = 5, Xs.ANIMATIONTYPE_SIZE = 6, Xs.ANIMATIONLOOPMODE_RELATIVE = 0, Xs.ANIMATIONLOOPMODE_CYCLE = 1, Xs.ANIMATIONLOOPMODE_CONSTANT = 2, Xs.ANIMATIONLOOPMODE_YOYO = 4, Xs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const Bs = Fs;
    let bs = !1;

    function cs() {
      bs || (bs = !0, Xs.Parse = Gs, Xs.ParseFromFileAsync = as, Xs.ParseFromSnippetAsync = Fs, Xs.CreateFromSnippetAsync = Bs, Xs.CreateAnimation = Ss, Xs.CreateAndStartAnimation = us, Xs.CreateAndStartHierarchyAnimation = ns, Xs.CreateMergeAndStartAnimation = vs, Xs.MakeAnimationAdditive = As, Xs.TransitionTo = ls, Xs.AppendSerializedAnimations = Vs, (0, xs.g)("BABYLON.Animation", Xs), Os.e._AnimationRangeFactory = (ss, Cs, ts) => new Ps.d(ss, Cs, ts))
    }
  },
  44633: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      constructor(ss, Cs, ts) {
        this.name = ss, this.from = Cs, this.to = ts
      }
      clone() {
        return new ks(this.name, this.from, this.to)
      }
    }
  },
  44690: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks.e,
      h: () => ks.m
    });
    var ks = ts(43716);
    (0, ks.g)()
  },
  44674: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks.f
    });
    var ks = ts(44036);
    (0, ks.d)()
  },
  44649: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.b
    });
    var ks = ts(44024);
    (0, ks.f)()
  },
  44692: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks.b
    });
    var ks = ts(43954);
    (0, ks.e)()
  },
  44637: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks.f
    });
    var ks = ts(43997);
    (0, ks.e)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);