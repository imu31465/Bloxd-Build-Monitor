export const id = 348;
export const ids = [348];
export const modules = {
  45199: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => lb,
      h: () => jb,
      l: () => kb,
      m: () => ib,
      q: () => wb,
      r: () => Tb,
      s: () => Gb,
      w: () => Xb
    });
    var Yb = Qb(40628),
      Vb = Qb(40749),
      Hb = Qb(40659),
      Sb = Qb(45207),
      rb = Qb(44415),
      fb = Qb(44197),
      mb = Qb(44234),
      Ab = Qb(44202),
      Fb = Qb(40674);
    const wb = Object.freeze(new Yb.d(0, 0, 0, 0)),
      Xb = Object.freeze(Yb.l.Zero()),
      Gb = Object.freeze(Yb.i.Zero()),
      Tb = Object.freeze(fb.c.Zero()),
      kb = Object.freeze(Vb.c.Black()),
      ib = Object.freeze(new Vb.e(0, 0, 0, 0)),
      ab = {
        key: 0,
        repeatCount: 0,
        SV: 2
      };
    class lb {
      static _PrepareAnimation(bb, Lb, Qb, Hb, Sb, rb, mb, Ab) {
        let Fb;
        if (!isNaN(parseFloat(Sb)) && isFinite(Sb) ? Fb = lb.ANIMATIONTYPE_FLOAT : Sb instanceof Yb.d ? Fb = lb.ANIMATIONTYPE_QUATERNION : Sb instanceof Yb.l ? Fb = lb.ANIMATIONTYPE_VECTOR3 : Sb instanceof Yb.i ? Fb = lb.ANIMATIONTYPE_VECTOR2 : Sb instanceof Vb.c ? Fb = lb.ANIMATIONTYPE_COLOR3 : Sb instanceof Vb.e ? Fb = lb.ANIMATIONTYPE_COLOR4 : Sb instanceof fb.c && (Fb = lb.ANIMATIONTYPE_SIZE), void 0 == Fb) return null;
        const wb = new lb(bb, Lb, Qb, Fb, mb),
          Xb = [{
            frame: 0,
            value: Sb
          }, {
            frame: Hb,
            value: rb
          }];
        return wb.setKeys(Xb), void 0 !== Ab && wb.setEasingFunction(Ab), wb
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const bb of this._runtimeAnimations)
          if (!bb.isStopped()) return !0;
        return !1
      }
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.name = bb, this.targetProperty = Lb, this.framePerSecond = Qb, this.dataType = Yb, this.SV = Vb, this.enableBlending = Hb, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Lb.split("."), this.dataType = Yb, this.SV = void 0 === Vb ? lb.ANIMATIONLOOPMODE_CYCLE : Vb, this.uniqueId = lb._UniqueIdGenerator++
      }
      toString(bb) {
        let Lb = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Lb += ", datatype: " + ["Float", "jG", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Lb += ", nKeys: " + (this._keys ? this._keys.length : "none"), Lb += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), bb) {
          Lb += ", Ranges: {";
          let bb = !0;
          for (const Qb in this._ranges) bb || (Lb += ", "), bb = !1, Lb += Qb;
          Lb += "}"
        }
        return Lb
      }
      addEvent(bb) {
        this._events.push(bb), this._events.sort(((bb, Lb) => bb.frame - Lb.frame))
      }
      removeEvents(bb) {
        for (let Lb = 0; Lb < this._events.length; Lb++) this._events[Lb].frame === bb && (this._events.splice(Lb, 1), Lb--)
      }
      getEvents() {
        return this._events
      }
      createRange(bb, Lb, Qb) {
        this._ranges[bb] || (this._ranges[bb] = new Sb.d(bb, Lb, Qb))
      }
      deleteRange(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = this._ranges[bb];
        if (Qb) {
          if (Lb) {
            const bb = Qb.from,
              Lb = Qb.to;
            for (let Qb = this._keys.length - 1; Qb >= 0; Qb--) this._keys[Qb].frame >= bb && this._keys[Qb].frame <= Lb && this._keys.splice(Qb, 1)
          }
          this._ranges[bb] = null
        }
      }
      getRange(bb) {
        return this._ranges[bb]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let bb = 0;
        for (let Lb = 0, Qb = this._keys.length; Lb < Qb; Lb++) bb < this._keys[Lb].frame && (bb = this._keys[Lb].frame);
        return bb
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(bb) {
        this._easingFunction = bb
      }
      floatInterpolateFunction(bb, Lb, Qb) {
        return (0, Hb.Lerp)(bb, Lb, Qb)
      }
      floatInterpolateFunctionWithTangents(bb, Lb, Qb, Yb, Vb) {
        return (0, Hb.Hermite)(bb, Lb, Qb, Yb, Vb)
      }
      quaternionInterpolateFunction(bb, Lb, Qb) {
        return Yb.d.Slerp(bb, Lb, Qb)
      }
      quaternionInterpolateFunctionWithTangents(bb, Lb, Qb, Vb, Hb) {
        return Yb.d.Hermite(bb, Lb, Qb, Vb, Hb).normalize()
      }
      vector3InterpolateFunction(bb, Lb, Qb) {
        return Yb.l.Lerp(bb, Lb, Qb)
      }
      vector3InterpolateFunctionWithTangents(bb, Lb, Qb, Vb, Hb) {
        return Yb.l.Hermite(bb, Lb, Qb, Vb, Hb)
      }
      vector2InterpolateFunction(bb, Lb, Qb) {
        return Yb.i.Lerp(bb, Lb, Qb)
      }
      vector2InterpolateFunctionWithTangents(bb, Lb, Qb, Vb, Hb) {
        return Yb.i.Hermite(bb, Lb, Qb, Vb, Hb)
      }
      sizeInterpolateFunction(bb, Lb, Qb) {
        return fb.c.Lerp(bb, Lb, Qb)
      }
      color3InterpolateFunction(bb, Lb, Qb) {
        return Vb.c.Lerp(bb, Lb, Qb)
      }
      color3InterpolateFunctionWithTangents(bb, Lb, Qb, Yb, Hb) {
        return Vb.c.Hermite(bb, Lb, Qb, Yb, Hb)
      }
      color4InterpolateFunction(bb, Lb, Qb) {
        return Vb.e.Lerp(bb, Lb, Qb)
      }
      color4InterpolateFunctionWithTangents(bb, Lb, Qb, Yb, Hb) {
        return Vb.e.Hermite(bb, Lb, Qb, Yb, Hb)
      }
      _getKeyValue(bb) {
        return "function" === typeof bb ? bb() : bb
      }
      evaluate(bb) {
        return ab.key = 0, this._interpolate(bb, ab)
      }
      _interpolate(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Lb.SV === lb.ANIMATIONLOOPMODE_CONSTANT && Lb.repeatCount > 0) return Lb.highLimitValue.clone ? Lb.highLimitValue.clone() : Lb.highLimitValue;
        const Yb = this._keys;
        let Vb;
        if (this._coreAnimation) Vb = this._coreAnimation._key;
        else {
          const Hb = Yb.length;
          for (Vb = Lb.key; Vb >= 0 && bb < Yb[Vb].frame;) --Vb;
          for (; Vb + 1 <= Hb - 1 && bb >= Yb[Vb + 1].frame;) ++Vb;
          if (Lb.key = Vb, Vb < 0) return Qb ? void 0 : this._getKeyValue(Yb[0].value);
          if (Vb + 1 > Hb - 1) return Qb ? void 0 : this._getKeyValue(Yb[Hb - 1].value);
          this._key = Vb
        }
        const Hb = Yb[Vb],
          Sb = Yb[Vb + 1];
        if (Qb && (bb === Hb.frame || bb === Sb.frame)) return;
        const rb = this._getKeyValue(Hb.value),
          fb = this._getKeyValue(Sb.value);
        if (1 === Hb.interpolation) return Sb.frame > bb ? rb : fb;
        const mb = void 0 !== Hb.outTangent && void 0 !== Sb.inTangent,
          Ab = Sb.frame - Hb.frame;
        let Fb = (bb - Hb.frame) / Ab;
        const ab = Hb.easingFunction || this.getEasingFunction();
        switch (ab && (Fb = ab.ease(Fb)), this.dataType) {
          case lb.ANIMATIONTYPE_FLOAT: {
            const bb = mb ? this.floatInterpolateFunctionWithTangents(rb, Hb.outTangent * Ab, fb, Sb.inTangent * Ab, Fb) : this.floatInterpolateFunction(rb, fb, Fb);
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return bb;
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Lb.offsetValue ?? 0) * Lb.repeatCount + bb
            }
            break
          }
          case lb.ANIMATIONTYPE_QUATERNION: {
            const bb = mb ? this.quaternionInterpolateFunctionWithTangents(rb, Hb.outTangent.scale(Ab), fb, Sb.inTangent.scale(Ab), Fb) : this.quaternionInterpolateFunction(rb, fb, Fb);
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return bb;
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return bb.addInPlace((Lb.offsetValue || wb).scale(Lb.repeatCount))
            }
            return bb
          }
          case lb.ANIMATIONTYPE_VECTOR3: {
            const bb = mb ? this.vector3InterpolateFunctionWithTangents(rb, Hb.outTangent.scale(Ab), fb, Sb.inTangent.scale(Ab), Fb) : this.vector3InterpolateFunction(rb, fb, Fb);
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return bb;
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return bb.add((Lb.offsetValue || Xb).scale(Lb.repeatCount))
            }
            break
          }
          case lb.ANIMATIONTYPE_VECTOR2: {
            const bb = mb ? this.vector2InterpolateFunctionWithTangents(rb, Hb.outTangent.scale(Ab), fb, Sb.inTangent.scale(Ab), Fb) : this.vector2InterpolateFunction(rb, fb, Fb);
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return bb;
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return bb.add((Lb.offsetValue || Gb).scale(Lb.repeatCount))
            }
            break
          }
          case lb.ANIMATIONTYPE_SIZE:
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(rb, fb, Fb);
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(rb, fb, Fb).add((Lb.offsetValue || Tb).scale(Lb.repeatCount))
            }
            break;
          case lb.ANIMATIONTYPE_COLOR3: {
            const bb = mb ? this.color3InterpolateFunctionWithTangents(rb, Hb.outTangent.scale(Ab), fb, Sb.inTangent.scale(Ab), Fb) : this.color3InterpolateFunction(rb, fb, Fb);
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return bb;
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return bb.add((Lb.offsetValue || kb).scale(Lb.repeatCount))
            }
            break
          }
          case lb.ANIMATIONTYPE_COLOR4: {
            const bb = mb ? this.color4InterpolateFunctionWithTangents(rb, Hb.outTangent.scale(Ab), fb, Sb.inTangent.scale(Ab), Fb) : this.color4InterpolateFunction(rb, fb, Fb);
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return bb;
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return bb.add((Lb.offsetValue || ib).scale(Lb.repeatCount))
            }
            break
          }
          case lb.ANIMATIONTYPE_MATRIX:
            switch (Lb.SV) {
              case lb.ANIMATIONLOOPMODE_CYCLE:
              case lb.ANIMATIONLOOPMODE_CONSTANT:
              case lb.ANIMATIONLOOPMODE_YOYO:
                return lb.AllowMatricesInterpolation ? this.matrixInterpolateFunction(rb, fb, Fb, Lb.workValue) : rb;
              case lb.ANIMATIONLOOPMODE_RELATIVE:
              case lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rb
            }
        }
        return 0
      }
      matrixInterpolateFunction(bb, Lb, Qb, Vb) {
        return lb.AllowMatrixDecomposeForInterpolation ? Vb ? (Yb.c.DecomposeLerpToRef(bb, Lb, Qb, Vb), Vb) : Yb.c.DecomposeLerp(bb, Lb, Qb) : Vb ? (Yb.c.LerpToRef(bb, Lb, Qb, Vb), Vb) : Yb.c.Lerp(bb, Lb, Qb)
      }
      clone() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = new lb(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.SV);
        if (Lb.enableBlending = this.enableBlending, Lb.blendingSpeed = this.blendingSpeed, this._keys && Lb.setKeys(this._keys, !1, bb), this._ranges) {
          Lb._ranges = {};
          for (const bb in this._ranges) {
            const Qb = this._ranges[bb];
            Qb && (Lb._ranges[bb] = Qb.clone())
          }
        }
        return Lb
      }
      setKeys(bb) {
        let Lb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = bb;
        else if (this._keys = bb.slice(0), Lb)
          for (let Qb = 0; Qb < this._keys.length; Qb++) {
            const bb = this._keys[Qb];
            this._keys[Qb] = {
              frame: bb.frame,
              value: bb.value.clone ? bb.value.clone() : bb.value,
              inTangent: bb.inTangent && bb.inTangent.clone ? bb.inTangent.clone() : bb.inTangent,
              outTangent: bb.outTangent && bb.outTangent.clone ? bb.outTangent.clone() : bb.outTangent,
              interpolation: bb.interpolation,
              lockedTangent: bb.lockedTangent,
              easingFunction: bb.easingFunction
            }
          }
      }
      createKeyForFrame(bb) {
        ab.key = 0;
        const Lb = this._interpolate(bb, ab, !0);
        if (!Lb) return this._keys[ab.key].frame === bb ? ab.key : ab.key + 1;
        const Qb = {
          frame: bb,
          value: Lb.clone ? Lb.clone() : Lb
        };
        return this._keys.splice(ab.key + 1, 0, Qb), ab.key + 1
      }
      serialize() {
        const bb = {};
        bb.name = this.name, bb.property = this.targetProperty, bb.framePerSecond = this.framePerSecond, bb.dataType = this.dataType, bb.loopBehavior = this.SV, bb.enableBlending = this.enableBlending, bb.blendingSpeed = this.blendingSpeed;
        const Lb = this.dataType;
        bb.keys = [];
        const Qb = this.getKeys();
        for (let Yb = 0; Yb < Qb.length; Yb++) {
          const Vb = Qb[Yb],
            Hb = {};
          switch (Hb.frame = Vb.frame, Lb) {
            case lb.ANIMATIONTYPE_FLOAT:
              Hb.values = [Vb.value], void 0 !== Vb.inTangent && Hb.values.push(Vb.inTangent), void 0 !== Vb.outTangent && (void 0 === Vb.inTangent && Hb.values.push(void 0), Hb.values.push(Vb.outTangent)), void 0 !== Vb.interpolation && (void 0 === Vb.inTangent && Hb.values.push(void 0), void 0 === Vb.outTangent && Hb.values.push(void 0), Hb.values.push(Vb.interpolation));
              break;
            case lb.ANIMATIONTYPE_QUATERNION:
            case lb.ANIMATIONTYPE_MATRIX:
            case lb.ANIMATIONTYPE_VECTOR3:
            case lb.ANIMATIONTYPE_COLOR3:
            case lb.ANIMATIONTYPE_COLOR4:
              Hb.values = Vb.value.hrb(), void 0 != Vb.inTangent && Hb.values.push(Vb.inTangent.hrb()), void 0 != Vb.outTangent && (void 0 === Vb.inTangent && Hb.values.push(void 0), Hb.values.push(Vb.outTangent.hrb())), void 0 !== Vb.interpolation && (void 0 === Vb.inTangent && Hb.values.push(void 0), void 0 === Vb.outTangent && Hb.values.push(void 0), Hb.values.push(Vb.interpolation))
          }
          bb.keys.push(Hb)
        }
        bb.mk = [];
        for (const Yb in this._ranges) {
          const Lb = this._ranges[Yb];
          if (!Lb) continue;
          const Qb = {};
          Qb.name = Yb, Qb.from = Lb.from, Qb.to = Lb.to, bb.mk.push(Qb)
        }
        return bb
      }
      static _UniversalLerp(bb, Lb, Qb) {
        const Yb = bb.constructor;
        return Yb.Lerp ? Yb.Lerp(bb, Lb, Qb) : Yb.Slerp ? Yb.Slerp(bb, Lb, Qb) : bb.toFixed ? bb * (1 - Qb) + Qb * Lb : Lb
      }
    }

    function Nb(bb, Lb, Qb) {
      let Vb;
      Vb = "object" === typeof Lb ? Lb : {
        referenceFrame: Lb ?? 0,
        range: Qb,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Hb = bb;
      Vb.cloneOriginalAnimation && (Hb = bb.clone(), Hb.name = Vb.clonedAnimationName || Hb.name);
      const Sb = Hb.getKeys();
      if (!Sb.length) return Hb;
      const rb = Vb.referenceFrame && Vb.referenceFrame >= 0 ? Vb.referenceFrame : 0;
      let fb = 0;
      const mb = Sb[0];
      let Ab = Sb.length - 1;
      const Fb = Sb[Ab],
        wb = {
          referenceValue: mb.value,
          referencePosition: Yb.h.jG[0],
          referenceQuaternion: Yb.h.Quaternion[0],
          referenceScaling: Yb.h.jG[1],
          keyPosition: Yb.h.jG[2],
          keyQuaternion: Yb.h.Quaternion[1],
          keyScaling: Yb.h.jG[3]
        };
      let Xb = mb.frame,
        Gb = Fb.frame;
      if (Vb.range) {
        const bb = Hb.getRange(Vb.range);
        bb && (Xb = bb.from, Gb = bb.to)
      } else Xb = Vb.fromFrame ?? Xb, Gb = Vb.toFrame ?? Gb;
      Xb !== mb.frame && (fb = Hb.createKeyForFrame(Xb)), Gb !== Fb.frame && (Ab = Hb.createKeyForFrame(Gb));
      const Tb = Hb.getKeys();
      if (1 === Tb.length) {
        const bb = Hb._getKeyValue(Tb[0].value);
        wb.referenceValue = bb.clone ? bb.clone() : bb
      } else if (rb <= mb.frame) {
        const bb = Hb._getKeyValue(mb.value);
        wb.referenceValue = bb.clone ? bb.clone() : bb
      } else if (rb >= Fb.frame) {
        const bb = Hb._getKeyValue(Fb.value);
        wb.referenceValue = bb.clone ? bb.clone() : bb
      } else {
        ab.key = 0;
        const bb = Hb._interpolate(rb, ab);
        wb.referenceValue = bb.clone ? bb.clone() : bb
      }
      Hb.dataType === lb.ANIMATIONTYPE_QUATERNION ? wb.referenceValue.normalize().conjugateInPlace() : Hb.dataType === lb.ANIMATIONTYPE_MATRIX && (wb.referenceValue.decompose(wb.referenceScaling, wb.referenceQuaternion, wb.referencePosition), wb.referenceQuaternion.normalize().conjugateInPlace());
      let kb = Number.MAX_VALUE;
      const ib = Vb.clipKeys ? [] : null;
      for (let ab = fb; ab <= Ab; ab++) {
        let bb = Tb[ab];
        if ((ib || Vb.cloneOriginalAnimation) && (bb = {
            frame: bb.frame,
            value: bb.value.clone ? bb.value.clone() : bb.value,
            inTangent: bb.inTangent,
            outTangent: bb.outTangent,
            interpolation: bb.interpolation,
            lockedTangent: bb.lockedTangent,
            easingFunction: bb.easingFunction
          }, ib && (kb === Number.MAX_VALUE && (kb = bb.frame), bb.frame -= kb, ib.push(bb))), !ab || Hb.dataType === lb.ANIMATIONTYPE_FLOAT || bb.value !== mb.value) switch (Hb.dataType) {
          case lb.ANIMATIONTYPE_MATRIX:
            bb.value.decompose(wb.keyScaling, wb.keyQuaternion, wb.keyPosition), wb.keyPosition.EAb(wb.referencePosition), wb.keyScaling.divideInPlace(wb.referenceScaling), wb.referenceQuaternion.multiplyToRef(wb.keyQuaternion, wb.keyQuaternion), Yb.c.ComposeToRef(wb.keyScaling, wb.keyQuaternion, wb.keyPosition, bb.value);
            break;
          case lb.ANIMATIONTYPE_QUATERNION:
            wb.referenceValue.multiplyToRef(bb.value, bb.value);
            break;
          case lb.ANIMATIONTYPE_VECTOR2:
          case lb.ANIMATIONTYPE_VECTOR3:
          case lb.ANIMATIONTYPE_COLOR3:
          case lb.ANIMATIONTYPE_COLOR4:
            bb.value.subtractToRef(wb.referenceValue, bb.value);
            break;
          case lb.ANIMATIONTYPE_SIZE:
            bb.value.width -= wb.referenceValue.width, bb.value.height -= wb.referenceValue.height;
            break;
          default:
            bb.value -= wb.referenceValue
        }
      }
      return ib && Hb.setKeys(ib, !0), Hb
    }

    function sb(bb, Lb, Qb, Yb) {
      const Vb = new lb(bb + "Animation", bb, Qb, Lb, lb.ANIMATIONLOOPMODE_CONSTANT);
      return Vb.setEasingFunction(Yb), Vb
    }

    function xb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
      const Fb = lb._PrepareAnimation(bb, Qb, Yb, Vb, Hb, Sb, rb, fb);
      return Fb ? (Lb.N_ && (Ab = Lb.N_()), Ab ? Ab.beginDirectAnimation(Lb, [Fb], 0, Vb, Fb.SV !== lb.ANIMATIONLOOPMODE_CONSTANT, 1, mb) : null) : null
    }

    function zb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
      const Fb = lb._PrepareAnimation(bb, Yb, Vb, Hb, Sb, rb, fb, mb);
      if (!Fb) return null;
      return Lb.N_().beginDirectHierarchyAnimation(Lb, Qb, [Fb], 0, Hb, 1 === Fb.SV, 1, Ab)
    }

    function Pb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
      const Ab = lb._PrepareAnimation(bb, Qb, Yb, Vb, Hb, Sb, rb, fb);
      return Ab ? (Lb.animations.push(Ab), Lb.N_().beginAnimation(Lb, 0, Vb, 1 === Ab.SV, 1, mb)) : null
    }

    function gb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      let rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        fb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        mb = arguments.length > 9 ? arguments[9] : void 0;
      if (Sb <= 0) return Qb[bb] = Lb, rb && rb(), null;
      const Ab = Vb * (Sb / 1e3);
      Hb.setKeys(mb ?? [{
        frame: 0,
        value: Qb[bb].clone ? Qb[bb].clone() : Qb[bb]
      }, {
        frame: Ab,
        value: Lb
      }]), Qb.animations || (Qb.animations = []), Qb.animations.push(Hb);
      return Yb.beginAnimation(Qb, 0, Ab, !1, 1, rb ?? void 0, void 0, fb)
    }

    function Jb(bb, Lb) {
      Ab.b.AppendSerializedAnimations(bb, Lb)
    }

    function eb(bb) {
      const Lb = new lb(bb.name, bb.property, bb.framePerSecond, bb.dataType, bb.loopBehavior),
        Qb = bb.dataType,
        Hb = [];
      let Sb, rb;
      for (bb.enableBlending && (Lb.enableBlending = bb.enableBlending), bb.blendingSpeed && (Lb.blendingSpeed = bb.blendingSpeed), rb = 0; rb < bb.keys.length; rb++) {
        const Lb = bb.keys[rb];
        let fb, mb, Ab;
        switch (Qb) {
          case lb.ANIMATIONTYPE_FLOAT:
            Sb = Lb.values[0], Lb.values.length >= 2 && (fb = Lb.values[1]), Lb.values.length >= 3 && (mb = Lb.values[2]), Lb.values.length >= 4 && (Ab = Lb.values[3]);
            break;
          case lb.ANIMATIONTYPE_QUATERNION:
            if (Sb = Yb.d.FromArray(Lb.values), Lb.values.length >= 8) {
              const bb = Yb.d.FromArray(Lb.values.slice(4, 8));
              bb.equals(Yb.d.Zero()) || (fb = bb)
            }
            if (Lb.values.length >= 12) {
              const bb = Yb.d.FromArray(Lb.values.slice(8, 12));
              bb.equals(Yb.d.Zero()) || (mb = bb)
            }
            Lb.values.length >= 13 && (Ab = Lb.values[12]);
            break;
          case lb.ANIMATIONTYPE_MATRIX:
            Sb = Yb.c.FromArray(Lb.values), Lb.values.length >= 17 && (Ab = Lb.values[16]);
            break;
          case lb.ANIMATIONTYPE_COLOR3:
            Sb = Vb.c.FromArray(Lb.values), Lb.values[3] && (fb = Vb.c.FromArray(Lb.values[3])), Lb.values[4] && (mb = Vb.c.FromArray(Lb.values[4])), Lb.values[5] && (Ab = Lb.values[5]);
            break;
          case lb.ANIMATIONTYPE_COLOR4:
            Sb = Vb.e.FromArray(Lb.values), Lb.values[4] && (fb = Vb.e.FromArray(Lb.values[4])), Lb.values[5] && (mb = Vb.e.FromArray(Lb.values[5])), Lb.values[6] && (Ab = Lb.values[6]);
            break;
          case lb.ANIMATIONTYPE_VECTOR3:
          default:
            Sb = Yb.l.FromArray(Lb.values), Lb.values[3] && (fb = Yb.l.FromArray(Lb.values[3])), Lb.values[4] && (mb = Yb.l.FromArray(Lb.values[4])), Lb.values[5] && (Ab = Lb.values[5])
        }
        const Fb = {};
        Fb.frame = Lb.frame, Fb.value = Sb, void 0 != fb && (Fb.inTangent = fb), void 0 != mb && (Fb.outTangent = mb), void 0 != Ab && (Fb.interpolation = Ab), Hb.push(Fb)
      }
      if (Lb.setKeys(Hb), bb.mk)
        for (rb = 0; rb < bb.mk.length; rb++) Sb = bb.mk[rb], Lb.createRange(Sb.name, Sb.from, Sb.to);
      return Lb
    }
    async function Kb(bb, Lb) {
      return await new Promise(((Qb, Yb) => {
        const Vb = new mb.e;
        Vb.addEventListener("readystatechange", (() => {
          if (4 == Vb.readyState)
            if (200 == Vb.status) {
              let Lb = JSON.parse(Vb.responseText);
              if (Lb.animations && (Lb = Lb.animations), Lb.length) {
                const bb = [];
                for (const Qb of Lb) bb.push(eb(Qb));
                Qb(bb)
              } else {
                const Yb = eb(Lb);
                bb && (Yb.name = bb), Qb(Yb)
              }
            } else Yb("Unable to load the animation")
        })), Vb.open("GET", Lb), Vb.send()
      }))
    }
    async function pb(bb) {
      const Lb = this?.SnippetUrl ?? lb.SnippetUrl;
      return await new Promise(((Qb, Yb) => {
        const Vb = new mb.e;
        Vb.addEventListener("readystatechange", (() => {
          if (4 == Vb.readyState)
            if (200 == Vb.status) {
              const Lb = JSON.parse(JSON.parse(Vb.responseText).jsonPayload);
              if (Lb.animations) {
                const Yb = JSON.parse(Lb.animations),
                  Vb = [];
                for (const Lb of Yb.animations) {
                  const Qb = eb(Lb);
                  Qb.snippetId = bb, Vb.push(Qb)
                }
                Qb(Vb)
              } else {
                const Yb = eb(JSON.parse(Lb.animation));
                Yb.snippetId = bb, Qb(Yb)
              }
            } else Yb("Unable to load the snippet " + bb)
        })), Vb.open("GET", Lb + "/" + bb.replace(/#/g, "/")), Vb.send()
      }))
    }
    lb._UniqueIdGenerator = 0, lb.AllowMatricesInterpolation = !1, lb.AllowMatrixDecomposeForInterpolation = !0, lb.InheritOriginalValueFromActiveAnimations = !1, lb.SnippetUrl = "https://snippet.babylonjs.com", lb.ANIMATIONTYPE_FLOAT = 0, lb.ANIMATIONTYPE_VECTOR3 = 1, lb.ANIMATIONTYPE_QUATERNION = 2, lb.ANIMATIONTYPE_MATRIX = 3, lb.ANIMATIONTYPE_COLOR3 = 4, lb.ANIMATIONTYPE_COLOR4 = 7, lb.ANIMATIONTYPE_VECTOR2 = 5, lb.ANIMATIONTYPE_SIZE = 6, lb.ANIMATIONLOOPMODE_RELATIVE = 0, lb.ANIMATIONLOOPMODE_CYCLE = 1, lb.ANIMATIONLOOPMODE_CONSTANT = 2, lb.ANIMATIONLOOPMODE_YOYO = 4, lb.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const Mb = pb;
    let ob = !1;

    function jb() {
      ob || (ob = !0, lb.Parse = eb, lb.ParseFromFileAsync = Kb, lb.ParseFromSnippetAsync = pb, lb.CreateFromSnippetAsync = Mb, lb.CreateAnimation = sb, lb.CreateAndStartAnimation = xb, lb.CreateAndStartHierarchyAnimation = zb, lb.CreateMergeAndStartAnimation = Pb, lb.MakeAnimationAdditive = Nb, lb.TransitionTo = gb, lb.AppendSerializedAnimations = Jb, (0, Fb.e)("BABYLON.Animation", lb), rb.d._AnimationRangeFactory = (bb, Lb, Qb) => new Sb.d(bb, Lb, Qb))
    }
  },
  45207: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb) {
        this.name = bb, this.from = Lb, this.to = Qb
      }
      clone() {
        return new Yb(this.name, this.from, this.to)
      }
    }
  },
  45270: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb.b,
      h: () => Yb.j
    });
    var Yb = Qb(44337);
    (0, Yb.d)()
  },
  45242: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.f
    });
    var Yb = Qb(44671);
    (0, Yb.b)()
  },
  45222: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb.e
    });
    var Yb = Qb(44661);
    (0, Yb.g)()
  },
  45277: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb.b
    });
    var Yb = Qb(44600);
    (0, Yb.f)()
  },
  45212: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb.i
    });
    var Yb = Qb(44639);
    (0, Yb.e)()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);