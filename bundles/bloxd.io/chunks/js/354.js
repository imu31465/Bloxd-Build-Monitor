export const id = 354;
export const ids = [354];
export const modules = {
  45536: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Cs,
      h: () => Ts,
      l: () => Qs,
      m: () => Ms,
      q: () => Ps,
      u: () => ks,
      w: () => qs,
      x: () => xs
    });
    var us = Gs(41092),
      ns = Gs(41193),
      cs = Gs(41124),
      Es = Gs(45538),
      Ks = Gs(44736),
      bs = Gs(44526),
      os = Gs(44558),
      Zs = Gs(44535),
      Us = Gs(41135);
    const Ps = Object.freeze(new us.g(0, 0, 0, 0)),
      xs = Object.freeze(us.o.Zero()),
      qs = Object.freeze(us.m.Zero()),
      ks = Object.freeze(bs.d.Zero()),
      Qs = Object.freeze(ns.d.Black()),
      Ms = Object.freeze(new ns.e(0, 0, 0, 0)),
      ls = {
        key: 0,
        repeatCount: 0,
        su: 2
      };
    class Cs {
      static _PrepareAnimation(ss, ws, Gs, cs, Es, Ks, os, Zs) {
        let Us;
        if (!isNaN(parseFloat(Es)) && isFinite(Es) ? Us = Cs.ANIMATIONTYPE_FLOAT : Es instanceof us.g ? Us = Cs.ANIMATIONTYPE_QUATERNION : Es instanceof us.o ? Us = Cs.ANIMATIONTYPE_VECTOR3 : Es instanceof us.m ? Us = Cs.ANIMATIONTYPE_VECTOR2 : Es instanceof ns.d ? Us = Cs.ANIMATIONTYPE_COLOR3 : Es instanceof ns.e ? Us = Cs.ANIMATIONTYPE_COLOR4 : Es instanceof bs.d && (Us = Cs.ANIMATIONTYPE_SIZE), void 0 == Us) return null;
        const Ps = new Cs(ss, ws, Gs, Us, os),
          xs = [{
            frame: 0,
            value: Es
          }, {
            frame: cs,
            value: Ks
          }];
        return Ps.setKeys(xs), void 0 !== Zs && Ps.setEasingFunction(Zs), Ps
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ss of this._runtimeAnimations)
          if (!ss.isStopped()) return !0;
        return !1
      }
      constructor(ss, ws, Gs, us, ns, cs) {
        this.name = ss, this.targetProperty = ws, this.framePerSecond = Gs, this.dataType = us, this.su = ns, this.enableBlending = cs, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = ws.split("."), this.dataType = us, this.su = void 0 === ns ? Cs.ANIMATIONLOOPMODE_CYCLE : ns, this.uniqueId = Cs._UniqueIdGenerator++
      }
      toString(ss) {
        let ws = "Name: " + this.name + ", property: " + this.targetProperty;
        if (ws += ", datatype: " + ["Float", "AP", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], ws += ", nKeys: " + (this._keys ? this._keys.length : "none"), ws += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ss) {
          ws += ", Ranges: {";
          let ss = !0;
          for (const Gs in this._ranges) ss || (ws += ", "), ss = !1, ws += Gs;
          ws += "}"
        }
        return ws
      }
      addEvent(ss) {
        this._events.push(ss), this._events.sort(((ss, ws) => ss.frame - ws.frame))
      }
      removeEvents(ss) {
        for (let ws = 0; ws < this._events.length; ws++) this._events[ws].frame === ss && (this._events.splice(ws, 1), ws--)
      }
      getEvents() {
        return this._events
      }
      createRange(ss, ws, Gs) {
        this._ranges[ss] || (this._ranges[ss] = new Es.e(ss, ws, Gs))
      }
      deleteRange(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Gs = this._ranges[ss];
        if (Gs) {
          if (ws) {
            const ss = Gs.from,
              ws = Gs.to;
            for (let Gs = this._keys.length - 1; Gs >= 0; Gs--) this._keys[Gs].frame >= ss && this._keys[Gs].frame <= ws && this._keys.splice(Gs, 1)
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
        for (let ws = 0, Gs = this._keys.length; ws < Gs; ws++) ss < this._keys[ws].frame && (ss = this._keys[ws].frame);
        return ss
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ss) {
        this._easingFunction = ss
      }
      floatInterpolateFunction(ss, ws, Gs) {
        return (0, cs.Lerp)(ss, ws, Gs)
      }
      floatInterpolateFunctionWithTangents(ss, ws, Gs, us, ns) {
        return (0, cs.Hermite)(ss, ws, Gs, us, ns)
      }
      quaternionInterpolateFunction(ss, ws, Gs) {
        return us.g.Slerp(ss, ws, Gs)
      }
      quaternionInterpolateFunctionWithTangents(ss, ws, Gs, ns, cs) {
        return us.g.Hermite(ss, ws, Gs, ns, cs).normalize()
      }
      vector3InterpolateFunction(ss, ws, Gs) {
        return us.o.Lerp(ss, ws, Gs)
      }
      vector3InterpolateFunctionWithTangents(ss, ws, Gs, ns, cs) {
        return us.o.Hermite(ss, ws, Gs, ns, cs)
      }
      vector2InterpolateFunction(ss, ws, Gs) {
        return us.m.Lerp(ss, ws, Gs)
      }
      vector2InterpolateFunctionWithTangents(ss, ws, Gs, ns, cs) {
        return us.m.Hermite(ss, ws, Gs, ns, cs)
      }
      sizeInterpolateFunction(ss, ws, Gs) {
        return bs.d.Lerp(ss, ws, Gs)
      }
      color3InterpolateFunction(ss, ws, Gs) {
        return ns.d.Lerp(ss, ws, Gs)
      }
      color3InterpolateFunctionWithTangents(ss, ws, Gs, us, cs) {
        return ns.d.Hermite(ss, ws, Gs, us, cs)
      }
      color4InterpolateFunction(ss, ws, Gs) {
        return ns.e.Lerp(ss, ws, Gs)
      }
      color4InterpolateFunctionWithTangents(ss, ws, Gs, us, cs) {
        return ns.e.Hermite(ss, ws, Gs, us, cs)
      }
      _getKeyValue(ss) {
        return "function" === typeof ss ? ss() : ss
      }
      evaluate(ss) {
        return ls.key = 0, this._interpolate(ss, ls)
      }
      _interpolate(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (ws.su === Cs.ANIMATIONLOOPMODE_CONSTANT && ws.repeatCount > 0) return ws.highLimitValue.clone ? ws.highLimitValue.clone() : ws.highLimitValue;
        const us = this._keys;
        let ns;
        if (this._coreAnimation) ns = this._coreAnimation._key;
        else {
          const cs = us.length;
          for (ns = ws.key; ns >= 0 && ss < us[ns].frame;) --ns;
          for (; ns + 1 <= cs - 1 && ss >= us[ns + 1].frame;) ++ns;
          if (ws.key = ns, ns < 0) return Gs ? void 0 : this._getKeyValue(us[0].value);
          if (ns + 1 > cs - 1) return Gs ? void 0 : this._getKeyValue(us[cs - 1].value);
          this._key = ns
        }
        const cs = us[ns],
          Es = us[ns + 1];
        if (Gs && (ss === cs.frame || ss === Es.frame)) return;
        const Ks = this._getKeyValue(cs.value),
          bs = this._getKeyValue(Es.value);
        if (1 === cs.interpolation) return Es.frame > ss ? Ks : bs;
        const os = void 0 !== cs.outTangent && void 0 !== Es.inTangent,
          Zs = Es.frame - cs.frame;
        let Us = (ss - cs.frame) / Zs;
        const ls = cs.easingFunction || this.getEasingFunction();
        switch (ls && (Us = ls.ease(Us)), this.dataType) {
          case Cs.ANIMATIONTYPE_FLOAT: {
            const ss = os ? this.floatInterpolateFunctionWithTangents(Ks, cs.outTangent * Zs, bs, Es.inTangent * Zs, Us) : this.floatInterpolateFunction(Ks, bs, Us);
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (ws.offsetValue ?? 0) * ws.repeatCount + ss
            }
            break
          }
          case Cs.ANIMATIONTYPE_QUATERNION: {
            const ss = os ? this.quaternionInterpolateFunctionWithTangents(Ks, cs.outTangent.scale(Zs), bs, Es.inTangent.scale(Zs), Us) : this.quaternionInterpolateFunction(Ks, bs, Us);
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.addInPlace((ws.offsetValue || Ps).scale(ws.repeatCount))
            }
            return ss
          }
          case Cs.ANIMATIONTYPE_VECTOR3: {
            const ss = os ? this.vector3InterpolateFunctionWithTangents(Ks, cs.outTangent.scale(Zs), bs, Es.inTangent.scale(Zs), Us) : this.vector3InterpolateFunction(Ks, bs, Us);
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ws.offsetValue || xs).scale(ws.repeatCount))
            }
            break
          }
          case Cs.ANIMATIONTYPE_VECTOR2: {
            const ss = os ? this.vector2InterpolateFunctionWithTangents(Ks, cs.outTangent.scale(Zs), bs, Es.inTangent.scale(Zs), Us) : this.vector2InterpolateFunction(Ks, bs, Us);
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ws.offsetValue || qs).scale(ws.repeatCount))
            }
            break
          }
          case Cs.ANIMATIONTYPE_SIZE:
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Ks, bs, Us);
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Ks, bs, Us).add((ws.offsetValue || ks).scale(ws.repeatCount))
            }
            break;
          case Cs.ANIMATIONTYPE_COLOR3: {
            const ss = os ? this.color3InterpolateFunctionWithTangents(Ks, cs.outTangent.scale(Zs), bs, Es.inTangent.scale(Zs), Us) : this.color3InterpolateFunction(Ks, bs, Us);
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ws.offsetValue || Qs).scale(ws.repeatCount))
            }
            break
          }
          case Cs.ANIMATIONTYPE_COLOR4: {
            const ss = os ? this.color4InterpolateFunctionWithTangents(Ks, cs.outTangent.scale(Zs), bs, Es.inTangent.scale(Zs), Us) : this.color4InterpolateFunction(Ks, bs, Us);
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return ss;
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ss.add((ws.offsetValue || Ms).scale(ws.repeatCount))
            }
            break
          }
          case Cs.ANIMATIONTYPE_MATRIX:
            switch (ws.su) {
              case Cs.ANIMATIONLOOPMODE_CYCLE:
              case Cs.ANIMATIONLOOPMODE_CONSTANT:
              case Cs.ANIMATIONLOOPMODE_YOYO:
                return Cs.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Ks, bs, Us, ws.workValue) : Ks;
              case Cs.ANIMATIONLOOPMODE_RELATIVE:
              case Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Ks
            }
        }
        return 0
      }
      matrixInterpolateFunction(ss, ws, Gs, ns) {
        return Cs.AllowMatrixDecomposeForInterpolation ? ns ? (us.d.DecomposeLerpToRef(ss, ws, Gs, ns), ns) : us.d.DecomposeLerp(ss, ws, Gs) : ns ? (us.d.LerpToRef(ss, ws, Gs, ns), ns) : us.d.Lerp(ss, ws, Gs)
      }
      clone() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = new Cs(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.su);
        if (ws.enableBlending = this.enableBlending, ws.blendingSpeed = this.blendingSpeed, this._keys && ws.setKeys(this._keys, !1, ss), this._ranges) {
          ws._ranges = {};
          for (const ss in this._ranges) {
            const Gs = this._ranges[ss];
            Gs && (ws._ranges[ss] = Gs.clone())
          }
        }
        return ws
      }
      setKeys(ss) {
        let ws = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ss;
        else if (this._keys = ss.slice(0), ws)
          for (let Gs = 0; Gs < this._keys.length; Gs++) {
            const ss = this._keys[Gs];
            this._keys[Gs] = {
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
        ls.key = 0;
        const ws = this._interpolate(ss, ls, !0);
        if (!ws) return this._keys[ls.key].frame === ss ? ls.key : ls.key + 1;
        const Gs = {
          frame: ss,
          value: ws.clone ? ws.clone() : ws
        };
        return this._keys.splice(ls.key + 1, 0, Gs), ls.key + 1
      }
      serialize() {
        const ss = {};
        ss.name = this.name, ss.property = this.targetProperty, ss.framePerSecond = this.framePerSecond, ss.dataType = this.dataType, ss.loopBehavior = this.su, ss.enableBlending = this.enableBlending, ss.blendingSpeed = this.blendingSpeed;
        const ws = this.dataType;
        ss.keys = [];
        const Gs = this.getKeys();
        for (let us = 0; us < Gs.length; us++) {
          const ns = Gs[us],
            cs = {};
          switch (cs.frame = ns.frame, ws) {
            case Cs.ANIMATIONTYPE_FLOAT:
              cs.values = [ns.value], void 0 !== ns.inTangent && cs.values.push(ns.inTangent), void 0 !== ns.outTangent && (void 0 === ns.inTangent && cs.values.push(void 0), cs.values.push(ns.outTangent)), void 0 !== ns.interpolation && (void 0 === ns.inTangent && cs.values.push(void 0), void 0 === ns.outTangent && cs.values.push(void 0), cs.values.push(ns.interpolation));
              break;
            case Cs.ANIMATIONTYPE_QUATERNION:
            case Cs.ANIMATIONTYPE_MATRIX:
            case Cs.ANIMATIONTYPE_VECTOR3:
            case Cs.ANIMATIONTYPE_COLOR3:
            case Cs.ANIMATIONTYPE_COLOR4:
              cs.values = ns.value.MJs(), void 0 != ns.inTangent && cs.values.push(ns.inTangent.MJs()), void 0 != ns.outTangent && (void 0 === ns.inTangent && cs.values.push(void 0), cs.values.push(ns.outTangent.MJs())), void 0 !== ns.interpolation && (void 0 === ns.inTangent && cs.values.push(void 0), void 0 === ns.outTangent && cs.values.push(void 0), cs.values.push(ns.interpolation))
          }
          ss.keys.push(cs)
        }
        ss.Sq = [];
        for (const us in this._ranges) {
          const ws = this._ranges[us];
          if (!ws) continue;
          const Gs = {};
          Gs.name = us, Gs.from = ws.from, Gs.to = ws.to, ss.Sq.push(Gs)
        }
        return ss
      }
      static _UniversalLerp(ss, ws, Gs) {
        const us = ss.constructor;
        return us.Lerp ? us.Lerp(ss, ws, Gs) : us.Slerp ? us.Slerp(ss, ws, Gs) : ss.toFixed ? ss * (1 - Gs) + Gs * ws : ws
      }
    }

    function ms(ss, ws, Gs) {
      let ns;
      ns = "object" === typeof ws ? ws : {
        referenceFrame: ws ?? 0,
        range: Gs,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let cs = ss;
      ns.cloneOriginalAnimation && (cs = ss.clone(), cs.name = ns.clonedAnimationName || cs.name);
      const Es = cs.getKeys();
      if (!Es.length) return cs;
      const Ks = ns.referenceFrame && ns.referenceFrame >= 0 ? ns.referenceFrame : 0;
      let bs = 0;
      const os = Es[0];
      let Zs = Es.length - 1;
      const Us = Es[Zs],
        Ps = {
          referenceValue: os.value,
          referencePosition: us.l.AP[0],
          referenceQuaternion: us.l.Quaternion[0],
          referenceScaling: us.l.AP[1],
          keyPosition: us.l.AP[2],
          keyQuaternion: us.l.Quaternion[1],
          keyScaling: us.l.AP[3]
        };
      let xs = os.frame,
        qs = Us.frame;
      if (ns.range) {
        const ss = cs.getRange(ns.range);
        ss && (xs = ss.from, qs = ss.to)
      } else xs = ns.fromFrame ?? xs, qs = ns.toFrame ?? qs;
      xs !== os.frame && (bs = cs.createKeyForFrame(xs)), qs !== Us.frame && (Zs = cs.createKeyForFrame(qs));
      const ks = cs.getKeys();
      if (1 === ks.length) {
        const ss = cs._getKeyValue(ks[0].value);
        Ps.referenceValue = ss.clone ? ss.clone() : ss
      } else if (Ks <= os.frame) {
        const ss = cs._getKeyValue(os.value);
        Ps.referenceValue = ss.clone ? ss.clone() : ss
      } else if (Ks >= Us.frame) {
        const ss = cs._getKeyValue(Us.value);
        Ps.referenceValue = ss.clone ? ss.clone() : ss
      } else {
        ls.key = 0;
        const ss = cs._interpolate(Ks, ls);
        Ps.referenceValue = ss.clone ? ss.clone() : ss
      }
      cs.dataType === Cs.ANIMATIONTYPE_QUATERNION ? Ps.referenceValue.normalize().conjugateInPlace() : cs.dataType === Cs.ANIMATIONTYPE_MATRIX && (Ps.referenceValue.decompose(Ps.referenceScaling, Ps.referenceQuaternion, Ps.referencePosition), Ps.referenceQuaternion.normalize().conjugateInPlace());
      let Qs = Number.MAX_VALUE;
      const Ms = ns.clipKeys ? [] : null;
      for (let ls = bs; ls <= Zs; ls++) {
        let ss = ks[ls];
        if ((Ms || ns.cloneOriginalAnimation) && (ss = {
            frame: ss.frame,
            value: ss.value.clone ? ss.value.clone() : ss.value,
            inTangent: ss.inTangent,
            outTangent: ss.outTangent,
            interpolation: ss.interpolation,
            lockedTangent: ss.lockedTangent,
            easingFunction: ss.easingFunction
          }, Ms && (Qs === Number.MAX_VALUE && (Qs = ss.frame), ss.frame -= Qs, Ms.push(ss))), !ls || cs.dataType === Cs.ANIMATIONTYPE_FLOAT || ss.value !== os.value) switch (cs.dataType) {
          case Cs.ANIMATIONTYPE_MATRIX:
            ss.value.decompose(Ps.keyScaling, Ps.keyQuaternion, Ps.keyPosition), Ps.keyPosition.Cbs(Ps.referencePosition), Ps.keyScaling.divideInPlace(Ps.referenceScaling), Ps.referenceQuaternion.multiplyToRef(Ps.keyQuaternion, Ps.keyQuaternion), us.d.ComposeToRef(Ps.keyScaling, Ps.keyQuaternion, Ps.keyPosition, ss.value);
            break;
          case Cs.ANIMATIONTYPE_QUATERNION:
            Ps.referenceValue.multiplyToRef(ss.value, ss.value);
            break;
          case Cs.ANIMATIONTYPE_VECTOR2:
          case Cs.ANIMATIONTYPE_VECTOR3:
          case Cs.ANIMATIONTYPE_COLOR3:
          case Cs.ANIMATIONTYPE_COLOR4:
            ss.value.subtractToRef(Ps.referenceValue, ss.value);
            break;
          case Cs.ANIMATIONTYPE_SIZE:
            ss.value.width -= Ps.referenceValue.width, ss.value.height -= Ps.referenceValue.height;
            break;
          default:
            ss.value -= Ps.referenceValue
        }
      }
      return Ms && cs.setKeys(Ms, !0), cs
    }

    function gs(ss, ws, Gs, us) {
      const ns = new Cs(ss + "Animation", ss, Gs, ws, Cs.ANIMATIONLOOPMODE_CONSTANT);
      return ns.setEasingFunction(us), ns
    }

    function rs(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
      const Us = Cs._PrepareAnimation(ss, Gs, us, ns, cs, Es, Ks, bs);
      return Us ? (ws.RY && (Zs = ws.RY()), Zs ? Zs.beginDirectAnimation(ws, [Us], 0, ns, Us.su !== Cs.ANIMATIONLOOPMODE_CONSTANT, 1, os) : null) : null
    }

    function Ds(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs) {
      const Us = Cs._PrepareAnimation(ss, us, ns, cs, Es, Ks, bs, os);
      if (!Us) return null;
      return ws.RY().beginDirectHierarchyAnimation(ws, Gs, [Us], 0, cs, 1 === Us.su, 1, Zs)
    }

    function ys(ss, ws, Gs, us, ns, cs, Es, Ks, bs, os) {
      const Zs = Cs._PrepareAnimation(ss, Gs, us, ns, cs, Es, Ks, bs);
      return Zs ? (ws.animations.push(Zs), ws.RY().beginAnimation(ws, 0, ns, 1 === Zs.su, 1, os)) : null
    }

    function Fs(ss, ws, Gs, us, ns, cs, Es) {
      let Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        bs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        os = arguments.length > 9 ? arguments[9] : void 0;
      if (Es <= 0) return Gs[ss] = ws, Ks && Ks(), null;
      const Zs = ns * (Es / 1e3);
      cs.setKeys(os ?? [{
        frame: 0,
        value: Gs[ss].clone ? Gs[ss].clone() : Gs[ss]
      }, {
        frame: Zs,
        value: ws
      }]), Gs.animations || (Gs.animations = []), Gs.animations.push(cs);
      return us.beginAnimation(Gs, 0, Zs, !1, 1, Ks ?? void 0, void 0, bs)
    }

    function zs(ss, ws) {
      Zs.b.AppendSerializedAnimations(ss, ws)
    }

    function Os(ss) {
      const ws = new Cs(ss.name, ss.property, ss.framePerSecond, ss.dataType, ss.loopBehavior),
        Gs = ss.dataType,
        cs = [];
      let Es, Ks;
      for (ss.enableBlending && (ws.enableBlending = ss.enableBlending), ss.blendingSpeed && (ws.blendingSpeed = ss.blendingSpeed), Ks = 0; Ks < ss.keys.length; Ks++) {
        const ws = ss.keys[Ks];
        let bs, os, Zs;
        switch (Gs) {
          case Cs.ANIMATIONTYPE_FLOAT:
            Es = ws.values[0], ws.values.length >= 2 && (bs = ws.values[1]), ws.values.length >= 3 && (os = ws.values[2]), ws.values.length >= 4 && (Zs = ws.values[3]);
            break;
          case Cs.ANIMATIONTYPE_QUATERNION:
            if (Es = us.g.FromArray(ws.values), ws.values.length >= 8) {
              const ss = us.g.FromArray(ws.values.slice(4, 8));
              ss.equals(us.g.Zero()) || (bs = ss)
            }
            if (ws.values.length >= 12) {
              const ss = us.g.FromArray(ws.values.slice(8, 12));
              ss.equals(us.g.Zero()) || (os = ss)
            }
            ws.values.length >= 13 && (Zs = ws.values[12]);
            break;
          case Cs.ANIMATIONTYPE_MATRIX:
            Es = us.d.FromArray(ws.values), ws.values.length >= 17 && (Zs = ws.values[16]);
            break;
          case Cs.ANIMATIONTYPE_COLOR3:
            Es = ns.d.FromArray(ws.values), ws.values[3] && (bs = ns.d.FromArray(ws.values[3])), ws.values[4] && (os = ns.d.FromArray(ws.values[4])), ws.values[5] && (Zs = ws.values[5]);
            break;
          case Cs.ANIMATIONTYPE_COLOR4:
            Es = ns.e.FromArray(ws.values), ws.values[4] && (bs = ns.e.FromArray(ws.values[4])), ws.values[5] && (os = ns.e.FromArray(ws.values[5])), ws.values[6] && (Zs = ws.values[6]);
            break;
          case Cs.ANIMATIONTYPE_VECTOR3:
          default:
            Es = us.o.FromArray(ws.values), ws.values[3] && (bs = us.o.FromArray(ws.values[3])), ws.values[4] && (os = us.o.FromArray(ws.values[4])), ws.values[5] && (Zs = ws.values[5])
        }
        const Us = {};
        Us.frame = ws.frame, Us.value = Es, void 0 != bs && (Us.inTangent = bs), void 0 != os && (Us.outTangent = os), void 0 != Zs && (Us.interpolation = Zs), cs.push(Us)
      }
      if (ws.setKeys(cs), ss.Sq)
        for (Ks = 0; Ks < ss.Sq.length; Ks++) Es = ss.Sq[Ks], ws.createRange(Es.name, Es.from, Es.to);
      return ws
    }
    async function Is(ss, ws) {
      return await new Promise(((Gs, us) => {
        const ns = new os.e;
        ns.addEventListener("readystatechange", (() => {
          if (4 == ns.readyState)
            if (200 == ns.status) {
              let ws = JSON.parse(ns.responseText);
              if (ws.animations && (ws = ws.animations), ws.length) {
                const ss = [];
                for (const Gs of ws) ss.push(Os(Gs));
                Gs(ss)
              } else {
                const us = Os(ws);
                ss && (us.name = ss), Gs(us)
              }
            } else us("Unable to load the animation")
        })), ns.open("GET", ws), ns.send()
      }))
    }
    async function es(ss) {
      const ws = this?.SnippetUrl ?? Cs.SnippetUrl;
      return await new Promise(((Gs, us) => {
        const ns = new os.e;
        ns.addEventListener("readystatechange", (() => {
          if (4 == ns.readyState)
            if (200 == ns.status) {
              const ws = JSON.parse(JSON.parse(ns.responseText).jsonPayload);
              if (ws.animations) {
                const us = JSON.parse(ws.animations),
                  ns = [];
                for (const ws of us.animations) {
                  const Gs = Os(ws);
                  Gs.snippetId = ss, ns.push(Gs)
                }
                Gs(ns)
              } else {
                const us = Os(JSON.parse(ws.animation));
                us.snippetId = ss, Gs(us)
              }
            } else us("Unable to load the snippet " + ss)
        })), ns.open("GET", ws + "/" + ss.replace(/#/g, "/")), ns.send()
      }))
    }
    Cs._UniqueIdGenerator = 0, Cs.AllowMatricesInterpolation = !1, Cs.AllowMatrixDecomposeForInterpolation = !0, Cs.InheritOriginalValueFromActiveAnimations = !1, Cs.SnippetUrl = "https://snippet.babylonjs.com", Cs.ANIMATIONTYPE_FLOAT = 0, Cs.ANIMATIONTYPE_VECTOR3 = 1, Cs.ANIMATIONTYPE_QUATERNION = 2, Cs.ANIMATIONTYPE_MATRIX = 3, Cs.ANIMATIONTYPE_COLOR3 = 4, Cs.ANIMATIONTYPE_COLOR4 = 7, Cs.ANIMATIONTYPE_VECTOR2 = 5, Cs.ANIMATIONTYPE_SIZE = 6, Cs.ANIMATIONLOOPMODE_RELATIVE = 0, Cs.ANIMATIONLOOPMODE_CYCLE = 1, Cs.ANIMATIONLOOPMODE_CONSTANT = 2, Cs.ANIMATIONLOOPMODE_YOYO = 4, Cs.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const Bs = es;
    let Hs = !1;

    function Ts() {
      Hs || (Hs = !0, Cs.Parse = Os, Cs.ParseFromFileAsync = Is, Cs.ParseFromSnippetAsync = es, Cs.CreateFromSnippetAsync = Bs, Cs.CreateAnimation = gs, Cs.CreateAndStartAnimation = rs, Cs.CreateAndStartHierarchyAnimation = Ds, Cs.CreateMergeAndStartAnimation = ys, Cs.MakeAnimationAdditive = ms, Cs.TransitionTo = Fs, Cs.AppendSerializedAnimations = zs, (0, Us.c)("BABYLON.Animation", Cs), Ks.b._AnimationRangeFactory = (ss, ws, Gs) => new Es.e(ss, ws, Gs))
    }
  },
  45538: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      constructor(ss, ws, Gs) {
        this.name = ss, this.from = ws, this.to = Gs
      }
      clone() {
        return new us(this.name, this.from, this.to)
      }
    }
  },
  45599: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us.c,
      f: () => us.h
    });
    var us = Gs(44657);
    (0, us.e)()
  },
  45578: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us.d
    });
    var us = Gs(44985);
    (0, us.c)()
  },
  45560: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us.d
    });
    var us = Gs(44969);
    (0, us.h)()
  },
  45604: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us.d
    });
    var us = Gs(44907);
    (0, us.e)()
  },
  45547: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us.h
    });
    var us = Gs(44945);
    (0, us.d)()
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);