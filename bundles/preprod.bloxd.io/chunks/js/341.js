export const id = 341;
export const ids = [341];
export const modules = {
  44815: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => ps,
      e: () => ys,
      f: () => Fs,
      j: () => is,
      m: () => Ks,
      p: () => Vs,
      s: () => Ls,
      w: () => ws
    });
    var fs = xs(40273),
      Bs = xs(40390),
      Gs = xs(40301),
      Ys = xs(44821),
      Xs = xs(43930),
      rs = xs(43732),
      Es = xs(43769),
      qs = xs(43740),
      Ns = xs(40317);
    const Ks = Object.freeze(new fs.f(0, 0, 0, 0)),
      ws = Object.freeze(fs.o.Zero()),
      Ls = Object.freeze(fs.m.Zero()),
      Vs = Object.freeze(rs.c.Zero()),
      Fs = Object.freeze(Bs.c.Black()),
      is = Object.freeze(new Bs.d(0, 0, 0, 0)),
      Os = {
        key: 0,
        repeatCount: 0,
        gJ: 2
      };
    class ps {
      static _PrepareAnimation(ss, ds, xs, Gs, Ys, Xs, Es, qs) {
        let Ns;
        if (!isNaN(parseFloat(Ys)) && isFinite(Ys) ? Ns = ps.ANIMATIONTYPE_FLOAT : Ys instanceof fs.f ? Ns = ps.ANIMATIONTYPE_QUATERNION : Ys instanceof fs.o ? Ns = ps.ANIMATIONTYPE_VECTOR3 : Ys instanceof fs.m ? Ns = ps.ANIMATIONTYPE_VECTOR2 : Ys instanceof Bs.c ? Ns = ps.ANIMATIONTYPE_COLOR3 : Ys instanceof Bs.d ? Ns = ps.ANIMATIONTYPE_COLOR4 : Ys instanceof rs.c && (Ns = ps.ANIMATIONTYPE_SIZE), void 0 == Ns) return null;
        const Ks = new ps(ss, ds, xs, Ns, Es),
          ws = [{
            frame: 0,
            value: Ys
          }, {
            frame: Gs,
            value: Xs
          }];
        return Ks.setKeys(ws), void 0 !== qs && Ks.setEasingFunction(qs), Ks
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ss of this._runtimeAnimations)
          if (!ss.isStopped()) return !0;
        return !1
      }
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.name = ss, this.targetProperty = ds, this.framePerSecond = xs, this.dataType = fs, this.gJ = Bs, this.enableBlending = Gs, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = ds.split("."), this.dataType = fs, this.gJ = void 0 === Bs ? ps.ANIMATIONLOOPMODE_CYCLE : Bs, this.uniqueId = ps._UniqueIdGenerator++
      }
      toString(ss) {
        let ds = "Name: " + this.name + ", property: " + this.targetProperty;
        if (ds += ", datatype: " + ["Float", "kK", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], ds += ", nKeys: " + (this._keys ? this._keys.length : "none"), ds += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ss) {
          ds += ", Ranges: {";
          let ss = !0;
          for (const xs in this._ranges) ss || (ds += ", "), ss = !1, ds += xs;
          ds += "}"
        }
        return ds
      }
      addEvent(ss) {
        this._events.push(ss), this._events.sort(((ss, ds) => ss.frame - ds.frame))
      }
      removeEvents(ss) {
        for (let ds = 0; ds < this._events.length; ds++) this._events[ds].frame === ss && (this._events.splice(ds, 1), ds--)
      }
      getEvents() {
        return this._events
      }
      createRange(ss, ds, xs) {
        this._ranges[ss] || (this._ranges[ss] = new Ys.e(ss, ds, xs))
      }
      deleteRange(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = this._ranges[ss];
        if (xs) {
          if (ds) {
            const ss = xs.from,
              ds = xs.to;
            for (let xs = this._keys.length - 1; xs >= 0; xs--) this._keys[xs].frame >= ss && this._keys[xs].frame <= ds && this._keys.splice(xs, 1)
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
        for (let ds = 0, xs = this._keys.length; ds < xs; ds++) ss < this._keys[ds].frame && (ss = this._keys[ds].frame);
        return ss
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ss) {
        this._easingFunction = ss
      }
      floatInterpolateFunction(ss, ds, xs) {
        return (0, Gs.Lerp)(ss, ds, xs)
      }
      floatInterpolateFunctionWithTangents(ss, ds, xs, fs, Bs) {
        return (0, Gs.Hermite)(ss, ds, xs, fs, Bs)
      }
      quaternionInterpolateFunction(ss, ds, xs) {
        return fs.f.Slerp(ss, ds, xs)
      }
      quaternionInterpolateFunctionWithTangents(ss, ds, xs, Bs, Gs) {
        return fs.f.Hermite(ss, ds, xs, Bs, Gs).normalize()
      }
      vector3InterpolateFunction(ss, ds, xs) {
        return fs.o.Lerp(ss, ds, xs)
      }
      vector3InterpolateFunctionWithTangents(ss, ds, xs, Bs, Gs) {
        return fs.o.Hermite(ss, ds, xs, Bs, Gs)
      }
      vector2InterpolateFunction(ss, ds, xs) {
        return fs.m.Lerp(ss, ds, xs)
      }
      vector2InterpolateFunctionWithTangents(ss, ds, xs, Bs, Gs) {
        return fs.m.Hermite(ss, ds, xs, Bs, Gs)
      }
      sizeInterpolateFunction(ss, ds, xs) {
        return rs.c.Lerp(ss, ds, xs)
      }
      color3InterpolateFunction(ss, ds, xs) {
        return Bs.c.Lerp(ss, ds, xs)
      }
      color3InterpolateFunctionWithTangents(ss, ds, xs, fs, Gs) {
        return Bs.c.Hermite(ss, ds, xs, fs, Gs)
      }
      color4InterpolateFunction(ss, ds, xs) {
        return Bs.d.Lerp(ss, ds, xs)
      }
      color4InterpolateFunctionWithTangents(ss, ds, xs, fs, Gs) {
        return Bs.d.Hermite(ss, ds, xs, fs, Gs)
      }
      _getKeyValue(ss) {
        return "function" === typeof ss ? ss() : ss
      }
      evaluate(ss) {
        return Os.key = 0, this._interpolate(ss, Os)
      }
      _interpolate(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (ds.gJ === ps.ANIMATIONLOOPMODE_CONSTANT && ds.repeatCount > 0) return ds.highLimitValue.clone ? ds.highLimitValue.clone() : ds.highLimitValue;
        const fs = this._keys;
        let Bs;
        if (this._coreAnimation) Bs = this._coreAnimation._key;
        else {
          const Gs = fs.length;
          for (Bs = ds.key; Bs >= 0 && ss < fs[Bs].frame;) --Bs;
          for (; Bs + 1 <= Gs - 1 && ss >= fs[Bs + 1].frame;) ++Bs;
          if (ds.key = Bs, Bs < 0) return xs ? void 0 : this._getKeyValue(fs[0].value);
          if (Bs + 1 > Gs - 1) return xs ? void 0 : this._getKeyValue(fs[Gs - 1].value);
          this._key = Bs
        }
        const Gs = fs[Bs],
          Ys = fs[Bs + 1];
        if (xs && (ss === Gs.frame || ss === Ys.frame)) return;
        const Xs = this._getKeyValue(Gs.value),
          rs = this._getKeyValue(Ys.value);
        if (1 === Gs.interpolation) return Ys.frame > ss ? Xs : rs;
        const Es = void 0 !== Gs.outTangent && void 0 !== Ys.inTangent,
          qs = Ys.frame - Gs.frame;
        let Ns = (ss - Gs.frame) / qs;
        const Os = Gs.easingFunction || this.getEasingFunction();
        switch (Os && (Ns = Os.ease(Ns)), this.dataType) {
          case ps.ANIMATIONTYPE_FLOAT: {
            const ss = Es ? this.floatInterpolateFunctionWithTangents(Xs, Gs.outTangent * qs, rs, Ys.inTangent * qs, Ns) : this.floatInterpolateFunction(Xs, rs, Ns);
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (ds.offsetValue ?? 0) * ds.repeatCount + ss
            }
            break
          }
          case ps.ANIMATIONTYPE_QUATERNION: {
            const ss = Es ? this.quaternionInterpolateFunctionWithTangents(Xs, Gs.outTangent.scale(qs), rs, Ys.inTangent.scale(qs), Ns) : this.quaternionInterpolateFunction(Xs, rs, Ns);
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.addInPlace((ds.offsetValue || Ks).scale(ds.repeatCount))
            }
            return ss
          }
          case ps.ANIMATIONTYPE_VECTOR3: {
            const ss = Es ? this.vector3InterpolateFunctionWithTangents(Xs, Gs.outTangent.scale(qs), rs, Ys.inTangent.scale(qs), Ns) : this.vector3InterpolateFunction(Xs, rs, Ns);
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ds.offsetValue || ws).scale(ds.repeatCount))
            }
            break
          }
          case ps.ANIMATIONTYPE_VECTOR2: {
            const ss = Es ? this.vector2InterpolateFunctionWithTangents(Xs, Gs.outTangent.scale(qs), rs, Ys.inTangent.scale(qs), Ns) : this.vector2InterpolateFunction(Xs, rs, Ns);
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ds.offsetValue || Ls).scale(ds.repeatCount))
            }
            break
          }
          case ps.ANIMATIONTYPE_SIZE:
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Xs, rs, Ns);
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Xs, rs, Ns).add((ds.offsetValue || Vs).scale(ds.repeatCount))
            }
            break;
          case ps.ANIMATIONTYPE_COLOR3: {
            const ss = Es ? this.color3InterpolateFunctionWithTangents(Xs, Gs.outTangent.scale(qs), rs, Ys.inTangent.scale(qs), Ns) : this.color3InterpolateFunction(Xs, rs, Ns);
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ds.offsetValue || Fs).scale(ds.repeatCount))
            }
            break
          }
          case ps.ANIMATIONTYPE_COLOR4: {
            const ss = Es ? this.color4InterpolateFunctionWithTangents(Xs, Gs.outTangent.scale(qs), rs, Ys.inTangent.scale(qs), Ns) : this.color4InterpolateFunction(Xs, rs, Ns);
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ds.offsetValue || is).scale(ds.repeatCount))
            }
            break
          }
          case ps.ANIMATIONTYPE_MATRIX:
            switch (ds.gJ) {
              case ps.ANIMATIONLOOPMODE_CYCLE:
              case ps.ANIMATIONLOOPMODE_CONSTANT:
              case ps.ANIMATIONLOOPMODE_YOYO:
                return ps.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Xs, rs, Ns, ds.workValue) : Xs;
              case ps.ANIMATIONLOOPMODE_RELATIVE:
              case ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Xs
            }
        }
        return 0
      }
      matrixInterpolateFunction(ss, ds, xs, Bs) {
        return ps.AllowMatrixDecomposeForInterpolation ? Bs ? (fs.d.DecomposeLerpToRef(ss, ds, xs, Bs), Bs) : fs.d.DecomposeLerp(ss, ds, xs) : Bs ? (fs.d.LerpToRef(ss, ds, xs, Bs), Bs) : fs.d.Lerp(ss, ds, xs)
      }
      clone() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = new ps(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.gJ);
        if (ds.enableBlending = this.enableBlending, ds.blendingSpeed = this.blendingSpeed, this._keys && ds.setKeys(this._keys, !1, ss), this._ranges) {
          ds._ranges = {};
          for (const ss in this._ranges) {
            const xs = this._ranges[ss];
            xs && (ds._ranges[ss] = xs.clone())
          }
        }
        return ds
      }
      setKeys(ss) {
        let ds = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ss;
        else if (this._keys = ss.slice(0), ds)
          for (let xs = 0; xs < this._keys.length; xs++) {
            const ss = this._keys[xs];
            this._keys[xs] = {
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
        Os.key = 0;
        const ds = this._interpolate(ss, Os, !0);
        if (!ds) return this._keys[Os.key].frame === ss ? Os.key : Os.key + 1;
        const xs = {
          frame: ss,
          value: ds.clone ? ds.clone() : ds
        };
        return this._keys.splice(Os.key + 1, 0, xs), Os.key + 1
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.property = this.targetProperty, ss.framePerSecond = this.framePerSecond, ss.dataType = this.dataType, ss.loopBehavior = this.gJ, ss.enableBlending = this.enableBlending, ss.blendingSpeed = this.blendingSpeed;
        const ds = this.dataType;
        ss.keys = [];
        const xs = this.getKeys();
        for (let fs = 0; fs < xs.length; fs++) {
          const Bs = xs[fs],
            Gs = {};
          switch (Gs.frame = Bs.frame, ds) {
            case ps.ANIMATIONTYPE_FLOAT:
              Gs.values = [Bs.value], void 0 !== Bs.inTangent && Gs.values.push(Bs.inTangent), void 0 !== Bs.outTangent && (void 0 === Bs.inTangent && Gs.values.push(void 0), Gs.values.push(Bs.outTangent)), void 0 !== Bs.interpolation && (void 0 === Bs.inTangent && Gs.values.push(void 0), void 0 === Bs.outTangent && Gs.values.push(void 0), Gs.values.push(Bs.interpolation));
              break;
            case ps.ANIMATIONTYPE_QUATERNION:
            case ps.ANIMATIONTYPE_MATRIX:
            case ps.ANIMATIONTYPE_VECTOR3:
            case ps.ANIMATIONTYPE_COLOR3:
            case ps.ANIMATIONTYPE_COLOR4:
              Gs.values = Bs.value.cGs(), void 0 != Bs.inTangent && Gs.values.push(Bs.inTangent.cGs()), void 0 != Bs.outTangent && (void 0 === Bs.inTangent && Gs.values.push(void 0), Gs.values.push(Bs.outTangent.cGs())), void 0 !== Bs.interpolation && (void 0 === Bs.inTangent && Gs.values.push(void 0), void 0 === Bs.outTangent && Gs.values.push(void 0), Gs.values.push(Bs.interpolation))
          }
          ss.keys.push(Gs)
        }
        ss.pL = [];
        for (const fs in this._ranges) {
          const ds = this._ranges[fs];
          if (!ds) continue;
          const xs = {};
          xs.name = fs, xs.from = ds.from, xs.to = ds.to, ss.pL.push(xs)
        }
        return ss
      }
      static _UniversalLerp(ss, ds, xs) {
        const fs = ss.constructor;
        return fs.Lerp ? fs.Lerp(ss, ds, xs) : fs.Slerp ? fs.Slerp(ss, ds, xs) : ss.toFixed ? ss * (1 - xs) + xs * ds : ds
      }
    }

    function us(ss, ds, xs) {
      let Bs;
      Bs = "object" === typeof ds ? ds : {
        referenceFrame: ds ?? 0,
        range: xs,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Gs = ss;
      Bs.cloneOriginalAnimation && (Gs = ss.clone(), Gs.name = Bs.clonedAnimationName || Gs.name);
      const Ys = Gs.getKeys();
      if (!Ys.length) return Gs;
      const Xs = Bs.referenceFrame && Bs.referenceFrame >= 0 ? Bs.referenceFrame : 0;
      let rs = 0;
      const Es = Ys[0];
      let qs = Ys.length - 1;
      const Ns = Ys[qs],
        Ks = {
          referenceValue: Es.value,
          referencePosition: fs.k.kK[0],
          referenceQuaternion: fs.k.Quaternion[0],
          referenceScaling: fs.k.kK[1],
          keyPosition: fs.k.kK[2],
          keyQuaternion: fs.k.Quaternion[1],
          keyScaling: fs.k.kK[3]
        };
      let ws = Es.frame,
        Ls = Ns.frame;
      if (Bs.range) {
        const ss = Gs.getRange(Bs.range);
        ss && (ws = ss.from, Ls = ss.to)
      } else ws = Bs.fromFrame ?? ws, Ls = Bs.toFrame ?? Ls;
      ws !== Es.frame && (rs = Gs.createKeyForFrame(ws)), Ls !== Ns.frame && (qs = Gs.createKeyForFrame(Ls));
      const Vs = Gs.getKeys();
      if (1 === Vs.length) {
        const ss = Gs._getKeyValue(Vs[0].value);
        Ks.referenceValue = ss.clone ? ss.clone() : ss
      } else if (Xs <= Es.frame) {
        const ss = Gs._getKeyValue(Es.value);
        Ks.referenceValue = ss.clone ? ss.clone() : ss
      } else if (Xs >= Ns.frame) {
        const ss = Gs._getKeyValue(Ns.value);
        Ks.referenceValue = ss.clone ? ss.clone() : ss
      } else {
        Os.key = 0;
        const ss = Gs._interpolate(Xs, Os);
        Ks.referenceValue = ss.clone ? ss.clone() : ss
      }
      Gs.dataType === ps.ANIMATIONTYPE_QUATERNION ? Ks.referenceValue.normalize().conjugateInPlace() : Gs.dataType === ps.ANIMATIONTYPE_MATRIX && (Ks.referenceValue.decompose(Ks.referenceScaling, Ks.referenceQuaternion, Ks.referencePosition), Ks.referenceQuaternion.normalize().conjugateInPlace());
      let Fs = Number.MAX_VALUE;
      const is = Bs.clipKeys ? [] : null;
      for (let Os = rs; Os <= qs; Os++) {
        let ss = Vs[Os];
        if ((is || Bs.cloneOriginalAnimation) && (ss = {
            frame: ss.frame,
            value: ss.value.clone ? ss.value.clone() : ss.value,
            inTangent: ss.inTangent,
            outTangent: ss.outTangent,
            interpolation: ss.interpolation,
            lockedTangent: ss.lockedTangent,
            easingFunction: ss.easingFunction
          }, is && (Fs === Number.MAX_VALUE && (Fs = ss.frame), ss.frame -= Fs, is.push(ss))), !Os || Gs.dataType === ps.ANIMATIONTYPE_FLOAT || ss.value !== Es.value) switch (Gs.dataType) {
          case ps.ANIMATIONTYPE_MATRIX:
            ss.value.decompose(Ks.keyScaling, Ks.keyQuaternion, Ks.keyPosition), Ks.keyPosition.yrs(Ks.referencePosition), Ks.keyScaling.divideInPlace(Ks.referenceScaling), Ks.referenceQuaternion.multiplyToRef(Ks.keyQuaternion, Ks.keyQuaternion), fs.d.ComposeToRef(Ks.keyScaling, Ks.keyQuaternion, Ks.keyPosition, ss.value);
            break;
          case ps.ANIMATIONTYPE_QUATERNION:
            Ks.referenceValue.multiplyToRef(ss.value, ss.value);
            break;
          case ps.ANIMATIONTYPE_VECTOR2:
          case ps.ANIMATIONTYPE_VECTOR3:
          case ps.ANIMATIONTYPE_COLOR3:
          case ps.ANIMATIONTYPE_COLOR4:
            ss.value.subtractToRef(Ks.referenceValue, ss.value);
            break;
          case ps.ANIMATIONTYPE_SIZE:
            ss.value.width -= Ks.referenceValue.width, ss.value.height -= Ks.referenceValue.height;
            break;
          default:
            ss.value -= Ks.referenceValue
        }
      }
      return is && Gs.setKeys(is, !0), Gs
    }

    function gs(ss, ds, xs, fs) {
      const Bs = new ps(ss + "Animation", ss, xs, ds, ps.ANIMATIONLOOPMODE_CONSTANT);
      return Bs.setEasingFunction(fs), Bs
    }

    function es(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
      const Ns = ps._PrepareAnimation(ss, xs, fs, Bs, Gs, Ys, Xs, rs);
      return Ns ? (ds.x_ && (qs = ds.x_()), qs ? qs.beginDirectAnimation(ds, [Ns], 0, Bs, Ns.gJ !== ps.ANIMATIONLOOPMODE_CONSTANT, 1, Es) : null) : null
    }

    function Rs(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs) {
      const Ns = ps._PrepareAnimation(ss, fs, Bs, Gs, Ys, Xs, rs, Es);
      if (!Ns) return null;
      return ds.x_().beginDirectHierarchyAnimation(ds, xs, [Ns], 0, Gs, 1 === Ns.gJ, 1, qs)
    }

    function Ss(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
      const qs = ps._PrepareAnimation(ss, xs, fs, Bs, Gs, Ys, Xs, rs);
      return qs ? (ds.animations.push(qs), ds.x_().beginAnimation(ds, 0, Bs, 1 === qs.gJ, 1, Es)) : null
    }

    function bs(ss, ds, xs, fs, Bs, Gs, Ys) {
      let Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        rs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Es = arguments.length > 9 ? arguments[9] : void 0;
      if (Ys <= 0) return xs[ss] = ds, Xs && Xs(), null;
      const qs = Bs * (Ys / 1e3);
      Gs.setKeys(Es ?? [{
        frame: 0,
        value: xs[ss].clone ? xs[ss].clone() : xs[ss]
      }, {
        frame: qs,
        value: ds
      }]), xs.animations || (xs.animations = []), xs.animations.push(Gs);
      return fs.beginAnimation(xs, 0, qs, !1, 1, Xs ?? void 0, void 0, rs)
    }

    function Ws(ss, ds) {
      qs.b.AppendSerializedAnimations(ss, ds)
    }

    function cs(ss) {
      const ds = new ps(ss.name, ss.property, ss.framePerSecond, ss.dataType, ss.loopBehavior),
        xs = ss.dataType,
        Gs = [];
      let Ys, Xs;
      for (ss.enableBlending && (ds.enableBlending = ss.enableBlending), ss.blendingSpeed && (ds.blendingSpeed = ss.blendingSpeed), Xs = 0; Xs < ss.keys.length; Xs++) {
        const ds = ss.keys[Xs];
        let rs, Es, qs;
        switch (xs) {
          case ps.ANIMATIONTYPE_FLOAT:
            Ys = ds.values[0], ds.values.length >= 2 && (rs = ds.values[1]), ds.values.length >= 3 && (Es = ds.values[2]), ds.values.length >= 4 && (qs = ds.values[3]);
            break;
          case ps.ANIMATIONTYPE_QUATERNION:
            if (Ys = fs.f.FromArray(ds.values), ds.values.length >= 8) {
              const ss = fs.f.FromArray(ds.values.slice(4, 8));
              ss.equals(fs.f.Zero()) || (rs = ss)
            }
            if (ds.values.length >= 12) {
              const ss = fs.f.FromArray(ds.values.slice(8, 12));
              ss.equals(fs.f.Zero()) || (Es = ss)
            }
            ds.values.length >= 13 && (qs = ds.values[12]);
            break;
          case ps.ANIMATIONTYPE_MATRIX:
            Ys = fs.d.FromArray(ds.values), ds.values.length >= 17 && (qs = ds.values[16]);
            break;
          case ps.ANIMATIONTYPE_COLOR3:
            Ys = Bs.c.FromArray(ds.values), ds.values[3] && (rs = Bs.c.FromArray(ds.values[3])), ds.values[4] && (Es = Bs.c.FromArray(ds.values[4])), ds.values[5] && (qs = ds.values[5]);
            break;
          case ps.ANIMATIONTYPE_COLOR4:
            Ys = Bs.d.FromArray(ds.values), ds.values[4] && (rs = Bs.d.FromArray(ds.values[4])), ds.values[5] && (Es = Bs.d.FromArray(ds.values[5])), ds.values[6] && (qs = ds.values[6]);
            break;
          case ps.ANIMATIONTYPE_VECTOR3:
          default:
            Ys = fs.o.FromArray(ds.values), ds.values[3] && (rs = fs.o.FromArray(ds.values[3])), ds.values[4] && (Es = fs.o.FromArray(ds.values[4])), ds.values[5] && (qs = ds.values[5])
        }
        const Ns = {};
        Ns.frame = ds.frame, Ns.value = Ys, void 0 != rs && (Ns.inTangent = rs), void 0 != Es && (Ns.outTangent = Es), void 0 != qs && (Ns.interpolation = qs), Gs.push(Ns)
      }
      if (ds.setKeys(Gs), ss.pL)
        for (Xs = 0; Xs < ss.pL.length; Xs++) Ys = ss.pL[Xs], ds.createRange(Ys.name, Ys.from, Ys.to);
      return ds
    }
    async function Hs(ss, ds) {
      return await new Promise(((xs, fs) => {
        const Bs = new Es.e;
        Bs.addEventListener("readystatechange", (() => {
          if (4 == Bs.readyState)
            if (200 == Bs.status) {
              let ds = JSON.parse(Bs.responseText);
              if (ds.animations && (ds = ds.animations), ds.length) {
                const ss = [];
                for (const xs of ds) ss.push(cs(xs));
                xs(ss)
              } else {
                const fs = cs(ds);
                ss && (fs.name = ss), xs(fs)
              }
            } else fs("Unable to load the animation")
        })), Bs.open("GET", ds), Bs.send()
      }))
    }
    async function vs(ss) {
      const ds = this?.SnippetUrl ?? ps.SnippetUrl;
      return await new Promise(((xs, fs) => {
        const Bs = new Es.e;
        Bs.addEventListener("readystatechange", (() => {
          if (4 == Bs.readyState)
            if (200 == Bs.status) {
              const ds = JSON.parse(JSON.parse(Bs.responseText).jsonPayload);
              if (ds.animations) {
                const fs = JSON.parse(ds.animations),
                  Bs = [];
                for (const ds of fs.animations) {
                  const xs = cs(ds);
                  xs.snippetId = ss, Bs.push(xs)
                }
                xs(Bs)
              } else {
                const fs = cs(JSON.parse(ds.animation));
                fs.snippetId = ss, xs(fs)
              }
            } else fs("Unable to load the snippet " + ss)
        })), Bs.open("GET", ds + "/" + ss.replace(/#/g, "/")), Bs.send()
      }))
    }
    ps._UniqueIdGenerator = 0, ps.AllowMatricesInterpolation = !1, ps.AllowMatrixDecomposeForInterpolation = !0, ps.InheritOriginalValueFromActiveAnimations = !1, ps.SnippetUrl = "https://snippet.babylonjs.com", ps.ANIMATIONTYPE_FLOAT = 0, ps.ANIMATIONTYPE_VECTOR3 = 1, ps.ANIMATIONTYPE_QUATERNION = 2, ps.ANIMATIONTYPE_MATRIX = 3, ps.ANIMATIONTYPE_COLOR3 = 4, ps.ANIMATIONTYPE_COLOR4 = 7, ps.ANIMATIONTYPE_VECTOR2 = 5, ps.ANIMATIONTYPE_SIZE = 6, ps.ANIMATIONLOOPMODE_RELATIVE = 0, ps.ANIMATIONLOOPMODE_CYCLE = 1, ps.ANIMATIONLOOPMODE_CONSTANT = 2, ps.ANIMATIONLOOPMODE_YOYO = 4, ps.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const Us = vs;
    let Ts = !1;

    function ys() {
      Ts || (Ts = !0, ps.Parse = cs, ps.ParseFromFileAsync = Hs, ps.ParseFromSnippetAsync = vs, ps.CreateFromSnippetAsync = Us, ps.CreateAnimation = gs, ps.CreateAndStartAnimation = es, ps.CreateAndStartHierarchyAnimation = Rs, ps.CreateMergeAndStartAnimation = Ss, ps.MakeAnimationAdditive = us, ps.TransitionTo = bs, ps.AppendSerializedAnimations = Ws, (0, Ns.e)("BABYLON.Animation", ps), Xs.e._AnimationRangeFactory = (ss, ds, xs) => new Ys.e(ss, ds, xs))
    }
  },
  44821: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
      constructor(ss, ds, xs) {
        this.name = ss, this.from = ds, this.to = xs
      }
      clone() {
        return new fs(this.name, this.from, this.to)
      }
    }
  },
  44897: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs.c,
      f: () => fs.l
    });
    var fs = xs(43867);
    (0, fs.d)()
  },
  44870: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.i
    });
    var fs = xs(44225);
    (0, fs.e)()
  },
  44842: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.b
    });
    var fs = xs(44213);
    (0, fs.e)()
  },
  44904: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs.b
    });
    var fs = xs(44140);
    (0, fs.d)()
  },
  44827: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs.d
    });
    var fs = xs(44183);
    (0, fs.c)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);