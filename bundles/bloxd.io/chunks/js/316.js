export const id = 316;
export const ids = [316];
export const modules = {
  43694: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Xx,
      e: () => Tx,
      h: () => mx,
      k: () => Nx,
      n: () => Ax,
      q: () => ix,
      u: () => jx,
      y: () => Ix
    });
    var rx = Ox(39428),
      Kx = Ox(39555),
      hx = Ox(39472),
      cx = Ox(43700),
      Jx = Ox(42989),
      tx = Ox(42751),
      Sx = Ox(42788),
      Dx = Ox(42758),
      ox = Ox(39478);
    const ix = Object.freeze(new rx.f(0, 0, 0, 0)),
      Xx = Object.freeze(rx.n.Zero()),
      Ix = Object.freeze(rx.m.Zero()),
      jx = Object.freeze(tx.d.Zero()),
      Nx = Object.freeze(Kx.e.Black()),
      Ax = Object.freeze(new Kx.g(0, 0, 0, 0)),
      fx = {
        key: 0,
        repeatCount: 0,
        ah: 2
      };
    class Tx {
      static _PrepareAnimation(xx, Hx, Ox, hx, cx, Jx, Sx, Dx) {
        let ox;
        if (!isNaN(parseFloat(cx)) && isFinite(cx) ? ox = Tx.ANIMATIONTYPE_FLOAT : cx instanceof rx.f ? ox = Tx.ANIMATIONTYPE_QUATERNION : cx instanceof rx.n ? ox = Tx.ANIMATIONTYPE_VECTOR3 : cx instanceof rx.m ? ox = Tx.ANIMATIONTYPE_VECTOR2 : cx instanceof Kx.e ? ox = Tx.ANIMATIONTYPE_COLOR3 : cx instanceof Kx.g ? ox = Tx.ANIMATIONTYPE_COLOR4 : cx instanceof tx.d && (ox = Tx.ANIMATIONTYPE_SIZE), void 0 == ox) return null;
        const ix = new Tx(xx, Hx, Ox, ox, Sx),
          Xx = [{
            frame: 0,
            value: cx
          }, {
            frame: hx,
            value: Jx
          }];
        return ix.setKeys(Xx), void 0 !== Dx && ix.setEasingFunction(Dx), ix
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const xx of this._runtimeAnimations)
          if (!xx.isStopped()) return !0;
        return !1
      }
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.name = xx, this.targetProperty = Hx, this.framePerSecond = Ox, this.dataType = rx, this.ah = Kx, this.enableBlending = hx, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Hx.split("."), this.dataType = rx, this.ah = void 0 === Kx ? Tx.ANIMATIONLOOPMODE_CYCLE : Kx, this.uniqueId = Tx._UniqueIdGenerator++
      }
      toString(xx) {
        let Hx = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Hx += ", datatype: " + ["Float", "hj", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Hx += ", nKeys: " + (this._keys ? this._keys.length : "none"), Hx += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), xx) {
          Hx += ", Ranges: {";
          let xx = !0;
          for (const Ox in this._ranges) xx || (Hx += ", "), xx = !1, Hx += Ox;
          Hx += "}"
        }
        return Hx
      }
      addEvent(xx) {
        this._events.push(xx), this._events.sort(((xx, Hx) => xx.frame - Hx.frame))
      }
      removeEvents(xx) {
        for (let Hx = 0; Hx < this._events.length; Hx++) this._events[Hx].frame === xx && (this._events.splice(Hx, 1), Hx--)
      }
      getEvents() {
        return this._events
      }
      createRange(xx, Hx, Ox) {
        this._ranges[xx] || (this._ranges[xx] = new cx.d(xx, Hx, Ox))
      }
      deleteRange(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = this._ranges[xx];
        if (Ox) {
          if (Hx) {
            const xx = Ox.from,
              Hx = Ox.to;
            for (let Ox = this._keys.length - 1; Ox >= 0; Ox--) this._keys[Ox].frame >= xx && this._keys[Ox].frame <= Hx && this._keys.splice(Ox, 1)
          }
          this._ranges[xx] = null
        }
      }
      getRange(xx) {
        return this._ranges[xx]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let xx = 0;
        for (let Hx = 0, Ox = this._keys.length; Hx < Ox; Hx++) xx < this._keys[Hx].frame && (xx = this._keys[Hx].frame);
        return xx
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(xx) {
        this._easingFunction = xx
      }
      floatInterpolateFunction(xx, Hx, Ox) {
        return (0, hx.Lerp)(xx, Hx, Ox)
      }
      floatInterpolateFunctionWithTangents(xx, Hx, Ox, rx, Kx) {
        return (0, hx.Hermite)(xx, Hx, Ox, rx, Kx)
      }
      quaternionInterpolateFunction(xx, Hx, Ox) {
        return rx.f.Slerp(xx, Hx, Ox)
      }
      quaternionInterpolateFunctionWithTangents(xx, Hx, Ox, Kx, hx) {
        return rx.f.Hermite(xx, Hx, Ox, Kx, hx).normalize()
      }
      vector3InterpolateFunction(xx, Hx, Ox) {
        return rx.n.Lerp(xx, Hx, Ox)
      }
      vector3InterpolateFunctionWithTangents(xx, Hx, Ox, Kx, hx) {
        return rx.n.Hermite(xx, Hx, Ox, Kx, hx)
      }
      vector2InterpolateFunction(xx, Hx, Ox) {
        return rx.m.Lerp(xx, Hx, Ox)
      }
      vector2InterpolateFunctionWithTangents(xx, Hx, Ox, Kx, hx) {
        return rx.m.Hermite(xx, Hx, Ox, Kx, hx)
      }
      sizeInterpolateFunction(xx, Hx, Ox) {
        return tx.d.Lerp(xx, Hx, Ox)
      }
      color3InterpolateFunction(xx, Hx, Ox) {
        return Kx.e.Lerp(xx, Hx, Ox)
      }
      color3InterpolateFunctionWithTangents(xx, Hx, Ox, rx, hx) {
        return Kx.e.Hermite(xx, Hx, Ox, rx, hx)
      }
      color4InterpolateFunction(xx, Hx, Ox) {
        return Kx.g.Lerp(xx, Hx, Ox)
      }
      color4InterpolateFunctionWithTangents(xx, Hx, Ox, rx, hx) {
        return Kx.g.Hermite(xx, Hx, Ox, rx, hx)
      }
      _getKeyValue(xx) {
        return "function" === typeof xx ? xx() : xx
      }
      evaluate(xx) {
        return fx.key = 0, this._interpolate(xx, fx)
      }
      _interpolate(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Hx.ah === Tx.ANIMATIONLOOPMODE_CONSTANT && Hx.repeatCount > 0) return Hx.highLimitValue.clone ? Hx.highLimitValue.clone() : Hx.highLimitValue;
        const rx = this._keys;
        let Kx;
        if (this._coreAnimation) Kx = this._coreAnimation._key;
        else {
          const hx = rx.length;
          for (Kx = Hx.key; Kx >= 0 && xx < rx[Kx].frame;) --Kx;
          for (; Kx + 1 <= hx - 1 && xx >= rx[Kx + 1].frame;) ++Kx;
          if (Hx.key = Kx, Kx < 0) return Ox ? void 0 : this._getKeyValue(rx[0].value);
          if (Kx + 1 > hx - 1) return Ox ? void 0 : this._getKeyValue(rx[hx - 1].value);
          this._key = Kx
        }
        const hx = rx[Kx],
          cx = rx[Kx + 1];
        if (Ox && (xx === hx.frame || xx === cx.frame)) return;
        const Jx = this._getKeyValue(hx.value),
          tx = this._getKeyValue(cx.value);
        if (1 === hx.interpolation) return cx.frame > xx ? Jx : tx;
        const Sx = void 0 !== hx.outTangent && void 0 !== cx.inTangent,
          Dx = cx.frame - hx.frame;
        let ox = (xx - hx.frame) / Dx;
        const fx = hx.easingFunction || this.getEasingFunction();
        switch (fx && (ox = fx.ease(ox)), this.dataType) {
          case Tx.ANIMATIONTYPE_FLOAT: {
            const xx = Sx ? this.floatInterpolateFunctionWithTangents(Jx, hx.outTangent * Dx, tx, cx.inTangent * Dx, ox) : this.floatInterpolateFunction(Jx, tx, ox);
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Hx.offsetValue ?? 0) * Hx.repeatCount + xx
            }
            break
          }
          case Tx.ANIMATIONTYPE_QUATERNION: {
            const xx = Sx ? this.quaternionInterpolateFunctionWithTangents(Jx, hx.outTangent.scale(Dx), tx, cx.inTangent.scale(Dx), ox) : this.quaternionInterpolateFunction(Jx, tx, ox);
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.addInPlace((Hx.offsetValue || ix).scale(Hx.repeatCount))
            }
            return xx
          }
          case Tx.ANIMATIONTYPE_VECTOR3: {
            const xx = Sx ? this.vector3InterpolateFunctionWithTangents(Jx, hx.outTangent.scale(Dx), tx, cx.inTangent.scale(Dx), ox) : this.vector3InterpolateFunction(Jx, tx, ox);
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Hx.offsetValue || Xx).scale(Hx.repeatCount))
            }
            break
          }
          case Tx.ANIMATIONTYPE_VECTOR2: {
            const xx = Sx ? this.vector2InterpolateFunctionWithTangents(Jx, hx.outTangent.scale(Dx), tx, cx.inTangent.scale(Dx), ox) : this.vector2InterpolateFunction(Jx, tx, ox);
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Hx.offsetValue || Ix).scale(Hx.repeatCount))
            }
            break
          }
          case Tx.ANIMATIONTYPE_SIZE:
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Jx, tx, ox);
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Jx, tx, ox).add((Hx.offsetValue || jx).scale(Hx.repeatCount))
            }
            break;
          case Tx.ANIMATIONTYPE_COLOR3: {
            const xx = Sx ? this.color3InterpolateFunctionWithTangents(Jx, hx.outTangent.scale(Dx), tx, cx.inTangent.scale(Dx), ox) : this.color3InterpolateFunction(Jx, tx, ox);
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Hx.offsetValue || Nx).scale(Hx.repeatCount))
            }
            break
          }
          case Tx.ANIMATIONTYPE_COLOR4: {
            const xx = Sx ? this.color4InterpolateFunctionWithTangents(Jx, hx.outTangent.scale(Dx), tx, cx.inTangent.scale(Dx), ox) : this.color4InterpolateFunction(Jx, tx, ox);
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((Hx.offsetValue || Ax).scale(Hx.repeatCount))
            }
            break
          }
          case Tx.ANIMATIONTYPE_MATRIX:
            switch (Hx.ah) {
              case Tx.ANIMATIONLOOPMODE_CYCLE:
              case Tx.ANIMATIONLOOPMODE_CONSTANT:
              case Tx.ANIMATIONLOOPMODE_YOYO:
                return Tx.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Jx, tx, ox, Hx.workValue) : Jx;
              case Tx.ANIMATIONLOOPMODE_RELATIVE:
              case Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Jx
            }
        }
        return 0
      }
      matrixInterpolateFunction(xx, Hx, Ox, Kx) {
        return Tx.AllowMatrixDecomposeForInterpolation ? Kx ? (rx.b.DecomposeLerpToRef(xx, Hx, Ox, Kx), Kx) : rx.b.DecomposeLerp(xx, Hx, Ox) : Kx ? (rx.b.LerpToRef(xx, Hx, Ox, Kx), Kx) : rx.b.Lerp(xx, Hx, Ox)
      }
      clone() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = new Tx(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.ah);
        if (Hx.enableBlending = this.enableBlending, Hx.blendingSpeed = this.blendingSpeed, this._keys && Hx.setKeys(this._keys, !1, xx), this._ranges) {
          Hx._ranges = {};
          for (const xx in this._ranges) {
            const Ox = this._ranges[xx];
            Ox && (Hx._ranges[xx] = Ox.clone())
          }
        }
        return Hx
      }
      setKeys(xx) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = xx;
        else if (this._keys = xx.slice(0), Hx)
          for (let Ox = 0; Ox < this._keys.length; Ox++) {
            const xx = this._keys[Ox];
            this._keys[Ox] = {
              frame: xx.frame,
              value: xx.value.clone ? xx.value.clone() : xx.value,
              inTangent: xx.inTangent && xx.inTangent.clone ? xx.inTangent.clone() : xx.inTangent,
              outTangent: xx.outTangent && xx.outTangent.clone ? xx.outTangent.clone() : xx.outTangent,
              interpolation: xx.interpolation,
              lockedTangent: xx.lockedTangent,
              easingFunction: xx.easingFunction
            }
          }
      }
      createKeyForFrame(xx) {
        fx.key = 0;
        const Hx = this._interpolate(xx, fx, !0);
        if (!Hx) return this._keys[fx.key].frame === xx ? fx.key : fx.key + 1;
        const Ox = {
          frame: xx,
          value: Hx.clone ? Hx.clone() : Hx
        };
        return this._keys.splice(fx.key + 1, 0, Ox), fx.key + 1
      }
      serialize() {
        const xx = {};
        xx.name = this.name, xx.property = this.targetProperty, xx.framePerSecond = this.framePerSecond, xx.dataType = this.dataType, xx.loopBehavior = this.ah, xx.enableBlending = this.enableBlending, xx.blendingSpeed = this.blendingSpeed;
        const Hx = this.dataType;
        xx.keys = [];
        const Ox = this.getKeys();
        for (let rx = 0; rx < Ox.length; rx++) {
          const Kx = Ox[rx],
            hx = {};
          switch (hx.frame = Kx.frame, Hx) {
            case Tx.ANIMATIONTYPE_FLOAT:
              hx.values = [Kx.value], void 0 !== Kx.inTangent && hx.values.push(Kx.inTangent), void 0 !== Kx.outTangent && (void 0 === Kx.inTangent && hx.values.push(void 0), hx.values.push(Kx.outTangent)), void 0 !== Kx.interpolation && (void 0 === Kx.inTangent && hx.values.push(void 0), void 0 === Kx.outTangent && hx.values.push(void 0), hx.values.push(Kx.interpolation));
              break;
            case Tx.ANIMATIONTYPE_QUATERNION:
            case Tx.ANIMATIONTYPE_MATRIX:
            case Tx.ANIMATIONTYPE_VECTOR3:
            case Tx.ANIMATIONTYPE_COLOR3:
            case Tx.ANIMATIONTYPE_COLOR4:
              hx.values = Kx.value.Jhx(), void 0 != Kx.inTangent && hx.values.push(Kx.inTangent.Jhx()), void 0 != Kx.outTangent && (void 0 === Kx.inTangent && hx.values.push(void 0), hx.values.push(Kx.outTangent.Jhx())), void 0 !== Kx.interpolation && (void 0 === Kx.inTangent && hx.values.push(void 0), void 0 === Kx.outTangent && hx.values.push(void 0), hx.values.push(Kx.interpolation))
          }
          xx.keys.push(hx)
        }
        xx.bN = [];
        for (const rx in this._ranges) {
          const Hx = this._ranges[rx];
          if (!Hx) continue;
          const Ox = {};
          Ox.name = rx, Ox.from = Hx.from, Ox.to = Hx.to, xx.bN.push(Ox)
        }
        return xx
      }
      static _UniversalLerp(xx, Hx, Ox) {
        const rx = xx.constructor;
        return rx.Lerp ? rx.Lerp(xx, Hx, Ox) : rx.Slerp ? rx.Slerp(xx, Hx, Ox) : xx.toFixed ? xx * (1 - Ox) + Ox * Hx : Hx
      }
    }

    function ax(xx, Hx, Ox) {
      let Kx;
      Kx = "object" === typeof Hx ? Hx : {
        referenceFrame: Hx ?? 0,
        range: Ox,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let hx = xx;
      Kx.cloneOriginalAnimation && (hx = xx.clone(), hx.name = Kx.clonedAnimationName || hx.name);
      const cx = hx.getKeys();
      if (!cx.length) return hx;
      const Jx = Kx.referenceFrame && Kx.referenceFrame >= 0 ? Kx.referenceFrame : 0;
      let tx = 0;
      const Sx = cx[0];
      let Dx = cx.length - 1;
      const ox = cx[Dx],
        ix = {
          referenceValue: Sx.value,
          referencePosition: rx.j.hj[0],
          referenceQuaternion: rx.j.Quaternion[0],
          referenceScaling: rx.j.hj[1],
          keyPosition: rx.j.hj[2],
          keyQuaternion: rx.j.Quaternion[1],
          keyScaling: rx.j.hj[3]
        };
      let Xx = Sx.frame,
        Ix = ox.frame;
      if (Kx.range) {
        const xx = hx.getRange(Kx.range);
        xx && (Xx = xx.from, Ix = xx.to)
      } else Xx = Kx.fromFrame ?? Xx, Ix = Kx.toFrame ?? Ix;
      Xx !== Sx.frame && (tx = hx.createKeyForFrame(Xx)), Ix !== ox.frame && (Dx = hx.createKeyForFrame(Ix));
      const jx = hx.getKeys();
      if (1 === jx.length) {
        const xx = hx._getKeyValue(jx[0].value);
        ix.referenceValue = xx.clone ? xx.clone() : xx
      } else if (Jx <= Sx.frame) {
        const xx = hx._getKeyValue(Sx.value);
        ix.referenceValue = xx.clone ? xx.clone() : xx
      } else if (Jx >= ox.frame) {
        const xx = hx._getKeyValue(ox.value);
        ix.referenceValue = xx.clone ? xx.clone() : xx
      } else {
        fx.key = 0;
        const xx = hx._interpolate(Jx, fx);
        ix.referenceValue = xx.clone ? xx.clone() : xx
      }
      hx.dataType === Tx.ANIMATIONTYPE_QUATERNION ? ix.referenceValue.normalize().conjugateInPlace() : hx.dataType === Tx.ANIMATIONTYPE_MATRIX && (ix.referenceValue.decompose(ix.referenceScaling, ix.referenceQuaternion, ix.referencePosition), ix.referenceQuaternion.normalize().conjugateInPlace());
      let Nx = Number.MAX_VALUE;
      const Ax = Kx.clipKeys ? [] : null;
      for (let fx = tx; fx <= Dx; fx++) {
        let xx = jx[fx];
        if ((Ax || Kx.cloneOriginalAnimation) && (xx = {
            frame: xx.frame,
            value: xx.value.clone ? xx.value.clone() : xx.value,
            inTangent: xx.inTangent,
            outTangent: xx.outTangent,
            interpolation: xx.interpolation,
            lockedTangent: xx.lockedTangent,
            easingFunction: xx.easingFunction
          }, Ax && (Nx === Number.MAX_VALUE && (Nx = xx.frame), xx.frame -= Nx, Ax.push(xx))), !fx || hx.dataType === Tx.ANIMATIONTYPE_FLOAT || xx.value !== Sx.value) switch (hx.dataType) {
          case Tx.ANIMATIONTYPE_MATRIX:
            xx.value.decompose(ix.keyScaling, ix.keyQuaternion, ix.keyPosition), ix.keyPosition.htx(ix.referencePosition), ix.keyScaling.divideInPlace(ix.referenceScaling), ix.referenceQuaternion.multiplyToRef(ix.keyQuaternion, ix.keyQuaternion), rx.b.ComposeToRef(ix.keyScaling, ix.keyQuaternion, ix.keyPosition, xx.value);
            break;
          case Tx.ANIMATIONTYPE_QUATERNION:
            ix.referenceValue.multiplyToRef(xx.value, xx.value);
            break;
          case Tx.ANIMATIONTYPE_VECTOR2:
          case Tx.ANIMATIONTYPE_VECTOR3:
          case Tx.ANIMATIONTYPE_COLOR3:
          case Tx.ANIMATIONTYPE_COLOR4:
            xx.value.subtractToRef(ix.referenceValue, xx.value);
            break;
          case Tx.ANIMATIONTYPE_SIZE:
            xx.value.width -= ix.referenceValue.width, xx.value.height -= ix.referenceValue.height;
            break;
          default:
            xx.value -= ix.referenceValue
        }
      }
      return Ax && hx.setKeys(Ax, !0), hx
    }

    function Px(xx, Hx, Ox, rx) {
      const Kx = new Tx(xx + "Animation", xx, Ox, Hx, Tx.ANIMATIONLOOPMODE_CONSTANT);
      return Kx.setEasingFunction(rx), Kx
    }

    function zx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
      const ox = Tx._PrepareAnimation(xx, Ox, rx, Kx, hx, cx, Jx, tx);
      return ox ? (Hx.qL && (Dx = Hx.qL()), Dx ? Dx.beginDirectAnimation(Hx, [ox], 0, Kx, ox.ah !== Tx.ANIMATIONLOOPMODE_CONSTANT, 1, Sx) : null) : null
    }

    function Wx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
      const ox = Tx._PrepareAnimation(xx, rx, Kx, hx, cx, Jx, tx, Sx);
      if (!ox) return null;
      return Hx.qL().beginDirectHierarchyAnimation(Hx, Ox, [ox], 0, hx, 1 === ox.ah, 1, Dx)
    }

    function Yx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
      const Dx = Tx._PrepareAnimation(xx, Ox, rx, Kx, hx, cx, Jx, tx);
      return Dx ? (Hx.animations.push(Dx), Hx.qL().beginAnimation(Hx, 0, Kx, 1 === Dx.ah, 1, Sx)) : null
    }

    function Fx(xx, Hx, Ox, rx, Kx, hx, cx) {
      let Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        tx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Sx = arguments.length > 9 ? arguments[9] : void 0;
      if (cx <= 0) return Ox[xx] = Hx, Jx && Jx(), null;
      const Dx = Kx * (cx / 1e3);
      hx.setKeys(Sx ?? [{
        frame: 0,
        value: Ox[xx].clone ? Ox[xx].clone() : Ox[xx]
      }, {
        frame: Dx,
        value: Hx
      }]), Ox.animations || (Ox.animations = []), Ox.animations.push(hx);
      return rx.beginAnimation(Ox, 0, Dx, !1, 1, Jx ?? void 0, void 0, tx)
    }

    function ux(xx, Hx) {
      Dx.c.AppendSerializedAnimations(xx, Hx)
    }

    function dx(xx) {
      const Hx = new Tx(xx.name, xx.property, xx.framePerSecond, xx.dataType, xx.loopBehavior),
        Ox = xx.dataType,
        hx = [];
      let cx, Jx;
      for (xx.enableBlending && (Hx.enableBlending = xx.enableBlending), xx.blendingSpeed && (Hx.blendingSpeed = xx.blendingSpeed), Jx = 0; Jx < xx.keys.length; Jx++) {
        const Hx = xx.keys[Jx];
        let tx, Sx, Dx;
        switch (Ox) {
          case Tx.ANIMATIONTYPE_FLOAT:
            cx = Hx.values[0], Hx.values.length >= 2 && (tx = Hx.values[1]), Hx.values.length >= 3 && (Sx = Hx.values[2]), Hx.values.length >= 4 && (Dx = Hx.values[3]);
            break;
          case Tx.ANIMATIONTYPE_QUATERNION:
            if (cx = rx.f.FromArray(Hx.values), Hx.values.length >= 8) {
              const xx = rx.f.FromArray(Hx.values.slice(4, 8));
              xx.equals(rx.f.Zero()) || (tx = xx)
            }
            if (Hx.values.length >= 12) {
              const xx = rx.f.FromArray(Hx.values.slice(8, 12));
              xx.equals(rx.f.Zero()) || (Sx = xx)
            }
            Hx.values.length >= 13 && (Dx = Hx.values[12]);
            break;
          case Tx.ANIMATIONTYPE_MATRIX:
            cx = rx.b.FromArray(Hx.values), Hx.values.length >= 17 && (Dx = Hx.values[16]);
            break;
          case Tx.ANIMATIONTYPE_COLOR3:
            cx = Kx.e.FromArray(Hx.values), Hx.values[3] && (tx = Kx.e.FromArray(Hx.values[3])), Hx.values[4] && (Sx = Kx.e.FromArray(Hx.values[4])), Hx.values[5] && (Dx = Hx.values[5]);
            break;
          case Tx.ANIMATIONTYPE_COLOR4:
            cx = Kx.g.FromArray(Hx.values), Hx.values[4] && (tx = Kx.g.FromArray(Hx.values[4])), Hx.values[5] && (Sx = Kx.g.FromArray(Hx.values[5])), Hx.values[6] && (Dx = Hx.values[6]);
            break;
          case Tx.ANIMATIONTYPE_VECTOR3:
          default:
            cx = rx.n.FromArray(Hx.values), Hx.values[3] && (tx = rx.n.FromArray(Hx.values[3])), Hx.values[4] && (Sx = rx.n.FromArray(Hx.values[4])), Hx.values[5] && (Dx = Hx.values[5])
        }
        const ox = {};
        ox.frame = Hx.frame, ox.value = cx, void 0 != tx && (ox.inTangent = tx), void 0 != Sx && (ox.outTangent = Sx), void 0 != Dx && (ox.interpolation = Dx), hx.push(ox)
      }
      if (Hx.setKeys(hx), xx.bN)
        for (Jx = 0; Jx < xx.bN.length; Jx++) cx = xx.bN[Jx], Hx.createRange(cx.name, cx.from, cx.to);
      return Hx
    }
    async function Gx(xx, Hx) {
      return await new Promise(((Ox, rx) => {
        const Kx = new Sx.c;
        Kx.addEventListener("readystatechange", (() => {
          if (4 == Kx.readyState)
            if (200 == Kx.status) {
              let Hx = JSON.parse(Kx.responseText);
              if (Hx.animations && (Hx = Hx.animations), Hx.length) {
                const xx = [];
                for (const Ox of Hx) xx.push(dx(Ox));
                Ox(xx)
              } else {
                const rx = dx(Hx);
                xx && (rx.name = xx), Ox(rx)
              }
            } else rx("Unable to load the animation")
        })), Kx.open("GET", Hx), Kx.send()
      }))
    }
    async function bx(xx) {
      const Hx = this?.SnippetUrl ?? Tx.SnippetUrl;
      return await new Promise(((Ox, rx) => {
        const Kx = new Sx.c;
        Kx.addEventListener("readystatechange", (() => {
          if (4 == Kx.readyState)
            if (200 == Kx.status) {
              const Hx = JSON.parse(JSON.parse(Kx.responseText).jsonPayload);
              if (Hx.animations) {
                const rx = JSON.parse(Hx.animations),
                  Kx = [];
                for (const Hx of rx.animations) {
                  const Ox = dx(Hx);
                  Ox.snippetId = xx, Kx.push(Ox)
                }
                Ox(Kx)
              } else {
                const rx = dx(JSON.parse(Hx.animation));
                rx.snippetId = xx, Ox(rx)
              }
            } else rx("Unable to load the snippet " + xx)
        })), Kx.open("GET", Hx + "/" + xx.replace(/#/g, "/")), Kx.send()
      }))
    }
    Tx._UniqueIdGenerator = 0, Tx.AllowMatricesInterpolation = !1, Tx.AllowMatrixDecomposeForInterpolation = !0, Tx.InheritOriginalValueFromActiveAnimations = !1, Tx.SnippetUrl = "https://snippet.babylonjs.com", Tx.ANIMATIONTYPE_FLOAT = 0, Tx.ANIMATIONTYPE_VECTOR3 = 1, Tx.ANIMATIONTYPE_QUATERNION = 2, Tx.ANIMATIONTYPE_MATRIX = 3, Tx.ANIMATIONTYPE_COLOR3 = 4, Tx.ANIMATIONTYPE_COLOR4 = 7, Tx.ANIMATIONTYPE_VECTOR2 = 5, Tx.ANIMATIONTYPE_SIZE = 6, Tx.ANIMATIONLOOPMODE_RELATIVE = 0, Tx.ANIMATIONLOOPMODE_CYCLE = 1, Tx.ANIMATIONLOOPMODE_CONSTANT = 2, Tx.ANIMATIONLOOPMODE_YOYO = 4, Tx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const Mx = bx;
    let Qx = !1;

    function mx() {
      Qx || (Qx = !0, Tx.Parse = dx, Tx.ParseFromFileAsync = Gx, Tx.ParseFromSnippetAsync = bx, Tx.CreateFromSnippetAsync = Mx, Tx.CreateAnimation = Px, Tx.CreateAndStartAnimation = zx, Tx.CreateAndStartHierarchyAnimation = Wx, Tx.CreateMergeAndStartAnimation = Yx, Tx.MakeAnimationAdditive = ax, Tx.TransitionTo = Fx, Tx.AppendSerializedAnimations = ux, (0, ox.f)("BABYLON.Animation", Tx), Jx.c._AnimationRangeFactory = (xx, Hx, Ox) => new cx.d(xx, Hx, Ox))
    }
  },
  43700: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox) {
        this.name = xx, this.from = Hx, this.to = Ox
      }
      clone() {
        return new rx(this.name, this.from, this.to)
      }
    }
  },
  43756: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx.b,
      g: () => rx.k
    });
    var rx = Ox(42912);
    (0, rx.f)()
  },
  43736: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx.c
    });
    var rx = Ox(43225);
    (0, rx.b)()
  },
  43719: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.c
    });
    var rx = Ox(43212);
    (0, rx.e)()
  },
  43763: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.c
    });
    var rx = Ox(43156);
    (0, rx.f)()
  },
  43704: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx.i
    });
    var rx = Ox(43190);
    (0, rx.e)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);