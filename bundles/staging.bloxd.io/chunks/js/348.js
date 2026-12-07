export const id = 348;
export const ids = [348];
export const modules = {
  45174: (xx, px, gx) => {
    gx.d(px, {
      c: () => dx,
      g: () => yx,
      k: () => Ix,
      o: () => cx,
      q: () => ax,
      s: () => lx,
      u: () => Nx,
      v: () => wx
    });
    var Zx = gx(40666),
      Px = gx(40779),
      Ux = gx(40700),
      bx = gx(45177),
      Fx = gx(44328),
      fx = gx(44134),
      zx = gx(44167),
      kx = gx(44143),
      sx = gx(40711);
    const ax = Object.freeze(new Zx.d(0, 0, 0, 0)),
      wx = Object.freeze(Zx.o.Zero()),
      Nx = Object.freeze(Zx.m.Zero()),
      lx = Object.freeze(fx.e.Zero()),
      Ix = Object.freeze(Px.b.Black()),
      cx = Object.freeze(new Px.c(0, 0, 0, 0)),
      vx = {
        key: 0,
        repeatCount: 0,
        lP: 2
      };
    class dx {
      static _PrepareAnimation(xx, px, gx, Ux, bx, Fx, zx, kx) {
        let sx;
        if (!isNaN(parseFloat(bx)) && isFinite(bx) ? sx = dx.ANIMATIONTYPE_FLOAT : bx instanceof Zx.d ? sx = dx.ANIMATIONTYPE_QUATERNION : bx instanceof Zx.o ? sx = dx.ANIMATIONTYPE_VECTOR3 : bx instanceof Zx.m ? sx = dx.ANIMATIONTYPE_VECTOR2 : bx instanceof Px.b ? sx = dx.ANIMATIONTYPE_COLOR3 : bx instanceof Px.c ? sx = dx.ANIMATIONTYPE_COLOR4 : bx instanceof fx.e && (sx = dx.ANIMATIONTYPE_SIZE), void 0 == sx) return null;
        const ax = new dx(xx, px, gx, sx, zx),
          wx = [{
            frame: 0,
            value: bx
          }, {
            frame: Ux,
            value: Fx
          }];
        return ax.setKeys(wx), void 0 !== kx && ax.setEasingFunction(kx), ax
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const xx of this._runtimeAnimations)
          if (!xx.isStopped()) return !0;
        return !1
      }
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.name = xx, this.targetProperty = px, this.framePerSecond = gx, this.dataType = Zx, this.lP = Px, this.enableBlending = Ux, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = px.split("."), this.dataType = Zx, this.lP = void 0 === Px ? dx.ANIMATIONLOOPMODE_CYCLE : Px, this.uniqueId = dx._UniqueIdGenerator++
      }
      toString(xx) {
        let px = "Name: " + this.name + ", property: " + this.targetProperty;
        if (px += ", datatype: " + ["Float", "rN", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], px += ", nKeys: " + (this._keys ? this._keys.length : "none"), px += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), xx) {
          px += ", Ranges: {";
          let xx = !0;
          for (const gx in this._ranges) xx || (px += ", "), xx = !1, px += gx;
          px += "}"
        }
        return px
      }
      addEvent(xx) {
        this._events.push(xx), this._events.sort(((xx, px) => xx.frame - px.frame))
      }
      removeEvents(xx) {
        for (let px = 0; px < this._events.length; px++) this._events[px].frame === xx && (this._events.splice(px, 1), px--)
      }
      getEvents() {
        return this._events
      }
      createRange(xx, px, gx) {
        this._ranges[xx] || (this._ranges[xx] = new bx.d(xx, px, gx))
      }
      deleteRange(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gx = this._ranges[xx];
        if (gx) {
          if (px) {
            const xx = gx.from,
              px = gx.to;
            for (let gx = this._keys.length - 1; gx >= 0; gx--) this._keys[gx].frame >= xx && this._keys[gx].frame <= px && this._keys.splice(gx, 1)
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
        for (let px = 0, gx = this._keys.length; px < gx; px++) xx < this._keys[px].frame && (xx = this._keys[px].frame);
        return xx
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(xx) {
        this._easingFunction = xx
      }
      floatInterpolateFunction(xx, px, gx) {
        return (0, Ux.Lerp)(xx, px, gx)
      }
      floatInterpolateFunctionWithTangents(xx, px, gx, Zx, Px) {
        return (0, Ux.Hermite)(xx, px, gx, Zx, Px)
      }
      quaternionInterpolateFunction(xx, px, gx) {
        return Zx.d.Slerp(xx, px, gx)
      }
      quaternionInterpolateFunctionWithTangents(xx, px, gx, Px, Ux) {
        return Zx.d.Hermite(xx, px, gx, Px, Ux).normalize()
      }
      vector3InterpolateFunction(xx, px, gx) {
        return Zx.o.Lerp(xx, px, gx)
      }
      vector3InterpolateFunctionWithTangents(xx, px, gx, Px, Ux) {
        return Zx.o.Hermite(xx, px, gx, Px, Ux)
      }
      vector2InterpolateFunction(xx, px, gx) {
        return Zx.m.Lerp(xx, px, gx)
      }
      vector2InterpolateFunctionWithTangents(xx, px, gx, Px, Ux) {
        return Zx.m.Hermite(xx, px, gx, Px, Ux)
      }
      sizeInterpolateFunction(xx, px, gx) {
        return fx.e.Lerp(xx, px, gx)
      }
      color3InterpolateFunction(xx, px, gx) {
        return Px.b.Lerp(xx, px, gx)
      }
      color3InterpolateFunctionWithTangents(xx, px, gx, Zx, Ux) {
        return Px.b.Hermite(xx, px, gx, Zx, Ux)
      }
      color4InterpolateFunction(xx, px, gx) {
        return Px.c.Lerp(xx, px, gx)
      }
      color4InterpolateFunctionWithTangents(xx, px, gx, Zx, Ux) {
        return Px.c.Hermite(xx, px, gx, Zx, Ux)
      }
      _getKeyValue(xx) {
        return "function" === typeof xx ? xx() : xx
      }
      evaluate(xx) {
        return vx.key = 0, this._interpolate(xx, vx)
      }
      _interpolate(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (px.lP === dx.ANIMATIONLOOPMODE_CONSTANT && px.repeatCount > 0) return px.highLimitValue.clone ? px.highLimitValue.clone() : px.highLimitValue;
        const Zx = this._keys;
        let Px;
        if (this._coreAnimation) Px = this._coreAnimation._key;
        else {
          const Ux = Zx.length;
          for (Px = px.key; Px >= 0 && xx < Zx[Px].frame;) --Px;
          for (; Px + 1 <= Ux - 1 && xx >= Zx[Px + 1].frame;) ++Px;
          if (px.key = Px, Px < 0) return gx ? void 0 : this._getKeyValue(Zx[0].value);
          if (Px + 1 > Ux - 1) return gx ? void 0 : this._getKeyValue(Zx[Ux - 1].value);
          this._key = Px
        }
        const Ux = Zx[Px],
          bx = Zx[Px + 1];
        if (gx && (xx === Ux.frame || xx === bx.frame)) return;
        const Fx = this._getKeyValue(Ux.value),
          fx = this._getKeyValue(bx.value);
        if (1 === Ux.interpolation) return bx.frame > xx ? Fx : fx;
        const zx = void 0 !== Ux.outTangent && void 0 !== bx.inTangent,
          kx = bx.frame - Ux.frame;
        let sx = (xx - Ux.frame) / kx;
        const vx = Ux.easingFunction || this.getEasingFunction();
        switch (vx && (sx = vx.ease(sx)), this.dataType) {
          case dx.ANIMATIONTYPE_FLOAT: {
            const xx = zx ? this.floatInterpolateFunctionWithTangents(Fx, Ux.outTangent * kx, fx, bx.inTangent * kx, sx) : this.floatInterpolateFunction(Fx, fx, sx);
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (px.offsetValue ?? 0) * px.repeatCount + xx
            }
            break
          }
          case dx.ANIMATIONTYPE_QUATERNION: {
            const xx = zx ? this.quaternionInterpolateFunctionWithTangents(Fx, Ux.outTangent.scale(kx), fx, bx.inTangent.scale(kx), sx) : this.quaternionInterpolateFunction(Fx, fx, sx);
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.addInPlace((px.offsetValue || ax).scale(px.repeatCount))
            }
            return xx
          }
          case dx.ANIMATIONTYPE_VECTOR3: {
            const xx = zx ? this.vector3InterpolateFunctionWithTangents(Fx, Ux.outTangent.scale(kx), fx, bx.inTangent.scale(kx), sx) : this.vector3InterpolateFunction(Fx, fx, sx);
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((px.offsetValue || wx).scale(px.repeatCount))
            }
            break
          }
          case dx.ANIMATIONTYPE_VECTOR2: {
            const xx = zx ? this.vector2InterpolateFunctionWithTangents(Fx, Ux.outTangent.scale(kx), fx, bx.inTangent.scale(kx), sx) : this.vector2InterpolateFunction(Fx, fx, sx);
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((px.offsetValue || Nx).scale(px.repeatCount))
            }
            break
          }
          case dx.ANIMATIONTYPE_SIZE:
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Fx, fx, sx);
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Fx, fx, sx).add((px.offsetValue || lx).scale(px.repeatCount))
            }
            break;
          case dx.ANIMATIONTYPE_COLOR3: {
            const xx = zx ? this.color3InterpolateFunctionWithTangents(Fx, Ux.outTangent.scale(kx), fx, bx.inTangent.scale(kx), sx) : this.color3InterpolateFunction(Fx, fx, sx);
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((px.offsetValue || Ix).scale(px.repeatCount))
            }
            break
          }
          case dx.ANIMATIONTYPE_COLOR4: {
            const xx = zx ? this.color4InterpolateFunctionWithTangents(Fx, Ux.outTangent.scale(kx), fx, bx.inTangent.scale(kx), sx) : this.color4InterpolateFunction(Fx, fx, sx);
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return xx;
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return xx.add((px.offsetValue || cx).scale(px.repeatCount))
            }
            break
          }
          case dx.ANIMATIONTYPE_MATRIX:
            switch (px.lP) {
              case dx.ANIMATIONLOOPMODE_CYCLE:
              case dx.ANIMATIONLOOPMODE_CONSTANT:
              case dx.ANIMATIONLOOPMODE_YOYO:
                return dx.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Fx, fx, sx, px.workValue) : Fx;
              case dx.ANIMATIONLOOPMODE_RELATIVE:
              case dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Fx
            }
        }
        return 0
      }
      matrixInterpolateFunction(xx, px, gx, Px) {
        return dx.AllowMatrixDecomposeForInterpolation ? Px ? (Zx.b.DecomposeLerpToRef(xx, px, gx, Px), Px) : Zx.b.DecomposeLerp(xx, px, gx) : Px ? (Zx.b.LerpToRef(xx, px, gx, Px), Px) : Zx.b.Lerp(xx, px, gx)
      }
      clone() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = new dx(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.lP);
        if (px.enableBlending = this.enableBlending, px.blendingSpeed = this.blendingSpeed, this._keys && px.setKeys(this._keys, !1, xx), this._ranges) {
          px._ranges = {};
          for (const xx in this._ranges) {
            const gx = this._ranges[xx];
            gx && (px._ranges[xx] = gx.clone())
          }
        }
        return px
      }
      setKeys(xx) {
        let px = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = xx;
        else if (this._keys = xx.slice(0), px)
          for (let gx = 0; gx < this._keys.length; gx++) {
            const xx = this._keys[gx];
            this._keys[gx] = {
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
        vx.key = 0;
        const px = this._interpolate(xx, vx, !0);
        if (!px) return this._keys[vx.key].frame === xx ? vx.key : vx.key + 1;
        const gx = {
          frame: xx,
          value: px.clone ? px.clone() : px
        };
        return this._keys.splice(vx.key + 1, 0, gx), vx.key + 1
      }
      serialize() {
        const xx = {};
        xx.name = this.name, xx.property = this.targetProperty, xx.framePerSecond = this.framePerSecond, xx.dataType = this.dataType, xx.loopBehavior = this.lP, xx.enableBlending = this.enableBlending, xx.blendingSpeed = this.blendingSpeed;
        const px = this.dataType;
        xx.keys = [];
        const gx = this.getKeys();
        for (let Zx = 0; Zx < gx.length; Zx++) {
          const Px = gx[Zx],
            Ux = {};
          switch (Ux.frame = Px.frame, px) {
            case dx.ANIMATIONTYPE_FLOAT:
              Ux.values = [Px.value], void 0 !== Px.inTangent && Ux.values.push(Px.inTangent), void 0 !== Px.outTangent && (void 0 === Px.inTangent && Ux.values.push(void 0), Ux.values.push(Px.outTangent)), void 0 !== Px.interpolation && (void 0 === Px.inTangent && Ux.values.push(void 0), void 0 === Px.outTangent && Ux.values.push(void 0), Ux.values.push(Px.interpolation));
              break;
            case dx.ANIMATIONTYPE_QUATERNION:
            case dx.ANIMATIONTYPE_MATRIX:
            case dx.ANIMATIONTYPE_VECTOR3:
            case dx.ANIMATIONTYPE_COLOR3:
            case dx.ANIMATIONTYPE_COLOR4:
              Ux.values = Px.value.dbx(), void 0 != Px.inTangent && Ux.values.push(Px.inTangent.dbx()), void 0 != Px.outTangent && (void 0 === Px.inTangent && Ux.values.push(void 0), Ux.values.push(Px.outTangent.dbx())), void 0 !== Px.interpolation && (void 0 === Px.inTangent && Ux.values.push(void 0), void 0 === Px.outTangent && Ux.values.push(void 0), Ux.values.push(Px.interpolation))
          }
          xx.keys.push(Ux)
        }
        xx.hI = [];
        for (const Zx in this._ranges) {
          const px = this._ranges[Zx];
          if (!px) continue;
          const gx = {};
          gx.name = Zx, gx.from = px.from, gx.to = px.to, xx.hI.push(gx)
        }
        return xx
      }
      static _UniversalLerp(xx, px, gx) {
        const Zx = xx.constructor;
        return Zx.Lerp ? Zx.Lerp(xx, px, gx) : Zx.Slerp ? Zx.Slerp(xx, px, gx) : xx.toFixed ? xx * (1 - gx) + gx * px : px
      }
    }

    function Yx(xx, px, gx) {
      let Px;
      Px = "object" === typeof px ? px : {
        referenceFrame: px ?? 0,
        range: gx,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Ux = xx;
      Px.cloneOriginalAnimation && (Ux = xx.clone(), Ux.name = Px.clonedAnimationName || Ux.name);
      const bx = Ux.getKeys();
      if (!bx.length) return Ux;
      const Fx = Px.referenceFrame && Px.referenceFrame >= 0 ? Px.referenceFrame : 0;
      let fx = 0;
      const zx = bx[0];
      let kx = bx.length - 1;
      const sx = bx[kx],
        ax = {
          referenceValue: zx.value,
          referencePosition: Zx.i.rN[0],
          referenceQuaternion: Zx.i.Quaternion[0],
          referenceScaling: Zx.i.rN[1],
          keyPosition: Zx.i.rN[2],
          keyQuaternion: Zx.i.Quaternion[1],
          keyScaling: Zx.i.rN[3]
        };
      let wx = zx.frame,
        Nx = sx.frame;
      if (Px.range) {
        const xx = Ux.getRange(Px.range);
        xx && (wx = xx.from, Nx = xx.to)
      } else wx = Px.fromFrame ?? wx, Nx = Px.toFrame ?? Nx;
      wx !== zx.frame && (fx = Ux.createKeyForFrame(wx)), Nx !== sx.frame && (kx = Ux.createKeyForFrame(Nx));
      const lx = Ux.getKeys();
      if (1 === lx.length) {
        const xx = Ux._getKeyValue(lx[0].value);
        ax.referenceValue = xx.clone ? xx.clone() : xx
      } else if (Fx <= zx.frame) {
        const xx = Ux._getKeyValue(zx.value);
        ax.referenceValue = xx.clone ? xx.clone() : xx
      } else if (Fx >= sx.frame) {
        const xx = Ux._getKeyValue(sx.value);
        ax.referenceValue = xx.clone ? xx.clone() : xx
      } else {
        vx.key = 0;
        const xx = Ux._interpolate(Fx, vx);
        ax.referenceValue = xx.clone ? xx.clone() : xx
      }
      Ux.dataType === dx.ANIMATIONTYPE_QUATERNION ? ax.referenceValue.normalize().conjugateInPlace() : Ux.dataType === dx.ANIMATIONTYPE_MATRIX && (ax.referenceValue.decompose(ax.referenceScaling, ax.referenceQuaternion, ax.referencePosition), ax.referenceQuaternion.normalize().conjugateInPlace());
      let Ix = Number.MAX_VALUE;
      const cx = Px.clipKeys ? [] : null;
      for (let vx = fx; vx <= kx; vx++) {
        let xx = lx[vx];
        if ((cx || Px.cloneOriginalAnimation) && (xx = {
            frame: xx.frame,
            value: xx.value.clone ? xx.value.clone() : xx.value,
            inTangent: xx.inTangent,
            outTangent: xx.outTangent,
            interpolation: xx.interpolation,
            lockedTangent: xx.lockedTangent,
            easingFunction: xx.easingFunction
          }, cx && (Ix === Number.MAX_VALUE && (Ix = xx.frame), xx.frame -= Ix, cx.push(xx))), !vx || Ux.dataType === dx.ANIMATIONTYPE_FLOAT || xx.value !== zx.value) switch (Ux.dataType) {
          case dx.ANIMATIONTYPE_MATRIX:
            xx.value.decompose(ax.keyScaling, ax.keyQuaternion, ax.keyPosition), ax.keyPosition.wzx(ax.referencePosition), ax.keyScaling.divideInPlace(ax.referenceScaling), ax.referenceQuaternion.multiplyToRef(ax.keyQuaternion, ax.keyQuaternion), Zx.b.ComposeToRef(ax.keyScaling, ax.keyQuaternion, ax.keyPosition, xx.value);
            break;
          case dx.ANIMATIONTYPE_QUATERNION:
            ax.referenceValue.multiplyToRef(xx.value, xx.value);
            break;
          case dx.ANIMATIONTYPE_VECTOR2:
          case dx.ANIMATIONTYPE_VECTOR3:
          case dx.ANIMATIONTYPE_COLOR3:
          case dx.ANIMATIONTYPE_COLOR4:
            xx.value.subtractToRef(ax.referenceValue, xx.value);
            break;
          case dx.ANIMATIONTYPE_SIZE:
            xx.value.width -= ax.referenceValue.width, xx.value.height -= ax.referenceValue.height;
            break;
          default:
            xx.value -= ax.referenceValue
        }
      }
      return cx && Ux.setKeys(cx, !0), Ux
    }

    function qx(xx, px, gx, Zx) {
      const Px = new dx(xx + "Animation", xx, gx, px, dx.ANIMATIONLOOPMODE_CONSTANT);
      return Px.setEasingFunction(Zx), Px
    }

    function hx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
      const sx = dx._PrepareAnimation(xx, gx, Zx, Px, Ux, bx, Fx, fx);
      return sx ? (px.pG && (kx = px.pG()), kx ? kx.beginDirectAnimation(px, [sx], 0, Px, sx.lP !== dx.ANIMATIONLOOPMODE_CONSTANT, 1, zx) : null) : null
    }

    function nx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
      const sx = dx._PrepareAnimation(xx, Zx, Px, Ux, bx, Fx, fx, zx);
      if (!sx) return null;
      return px.pG().beginDirectHierarchyAnimation(px, gx, [sx], 0, Ux, 1 === sx.lP, 1, kx)
    }

    function ox(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
      const kx = dx._PrepareAnimation(xx, gx, Zx, Px, Ux, bx, Fx, fx);
      return kx ? (px.animations.push(kx), px.pG().beginAnimation(px, 0, Px, 1 === kx.lP, 1, zx)) : null
    }

    function Lx(xx, px, gx, Zx, Px, Ux, bx) {
      let Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        fx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        zx = arguments.length > 9 ? arguments[9] : void 0;
      if (bx <= 0) return gx[xx] = px, Fx && Fx(), null;
      const kx = Px * (bx / 1e3);
      Ux.setKeys(zx ?? [{
        frame: 0,
        value: gx[xx].clone ? gx[xx].clone() : gx[xx]
      }, {
        frame: kx,
        value: px
      }]), gx.animations || (gx.animations = []), gx.animations.push(Ux);
      return Zx.beginAnimation(gx, 0, kx, !1, 1, Fx ?? void 0, void 0, fx)
    }

    function Tx(xx, px) {
      kx.e.AppendSerializedAnimations(xx, px)
    }

    function Cx(xx) {
      const px = new dx(xx.name, xx.property, xx.framePerSecond, xx.dataType, xx.loopBehavior),
        gx = xx.dataType,
        Ux = [];
      let bx, Fx;
      for (xx.enableBlending && (px.enableBlending = xx.enableBlending), xx.blendingSpeed && (px.blendingSpeed = xx.blendingSpeed), Fx = 0; Fx < xx.keys.length; Fx++) {
        const px = xx.keys[Fx];
        let fx, zx, kx;
        switch (gx) {
          case dx.ANIMATIONTYPE_FLOAT:
            bx = px.values[0], px.values.length >= 2 && (fx = px.values[1]), px.values.length >= 3 && (zx = px.values[2]), px.values.length >= 4 && (kx = px.values[3]);
            break;
          case dx.ANIMATIONTYPE_QUATERNION:
            if (bx = Zx.d.FromArray(px.values), px.values.length >= 8) {
              const xx = Zx.d.FromArray(px.values.slice(4, 8));
              xx.equals(Zx.d.Zero()) || (fx = xx)
            }
            if (px.values.length >= 12) {
              const xx = Zx.d.FromArray(px.values.slice(8, 12));
              xx.equals(Zx.d.Zero()) || (zx = xx)
            }
            px.values.length >= 13 && (kx = px.values[12]);
            break;
          case dx.ANIMATIONTYPE_MATRIX:
            bx = Zx.b.FromArray(px.values), px.values.length >= 17 && (kx = px.values[16]);
            break;
          case dx.ANIMATIONTYPE_COLOR3:
            bx = Px.b.FromArray(px.values), px.values[3] && (fx = Px.b.FromArray(px.values[3])), px.values[4] && (zx = Px.b.FromArray(px.values[4])), px.values[5] && (kx = px.values[5]);
            break;
          case dx.ANIMATIONTYPE_COLOR4:
            bx = Px.c.FromArray(px.values), px.values[4] && (fx = Px.c.FromArray(px.values[4])), px.values[5] && (zx = Px.c.FromArray(px.values[5])), px.values[6] && (kx = px.values[6]);
            break;
          case dx.ANIMATIONTYPE_VECTOR3:
          default:
            bx = Zx.o.FromArray(px.values), px.values[3] && (fx = Zx.o.FromArray(px.values[3])), px.values[4] && (zx = Zx.o.FromArray(px.values[4])), px.values[5] && (kx = px.values[5])
        }
        const sx = {};
        sx.frame = px.frame, sx.value = bx, void 0 != fx && (sx.inTangent = fx), void 0 != zx && (sx.outTangent = zx), void 0 != kx && (sx.interpolation = kx), Ux.push(sx)
      }
      if (px.setKeys(Ux), xx.hI)
        for (Fx = 0; Fx < xx.hI.length; Fx++) bx = xx.hI[Fx], px.createRange(bx.name, bx.from, bx.to);
      return px
    }
    async function Hx(xx, px) {
      return await new Promise(((gx, Zx) => {
        const Px = new zx.d;
        Px.addEventListener("readystatechange", (() => {
          if (4 == Px.readyState)
            if (200 == Px.status) {
              let px = JSON.parse(Px.responseText);
              if (px.animations && (px = px.animations), px.length) {
                const xx = [];
                for (const gx of px) xx.push(Cx(gx));
                gx(xx)
              } else {
                const Zx = Cx(px);
                xx && (Zx.name = xx), gx(Zx)
              }
            } else Zx("Unable to load the animation")
        })), Px.open("GET", px), Px.send()
      }))
    }
    async function Bx(xx) {
      const px = this?.SnippetUrl ?? dx.SnippetUrl;
      return await new Promise(((gx, Zx) => {
        const Px = new zx.d;
        Px.addEventListener("readystatechange", (() => {
          if (4 == Px.readyState)
            if (200 == Px.status) {
              const px = JSON.parse(JSON.parse(Px.responseText).jsonPayload);
              if (px.animations) {
                const Zx = JSON.parse(px.animations),
                  Px = [];
                for (const px of Zx.animations) {
                  const gx = Cx(px);
                  gx.snippetId = xx, Px.push(gx)
                }
                gx(Px)
              } else {
                const Zx = Cx(JSON.parse(px.animation));
                Zx.snippetId = xx, gx(Zx)
              }
            } else Zx("Unable to load the snippet " + xx)
        })), Px.open("GET", px + "/" + xx.replace(/#/g, "/")), Px.send()
      }))
    }
    dx._UniqueIdGenerator = 0, dx.AllowMatricesInterpolation = !1, dx.AllowMatrixDecomposeForInterpolation = !0, dx.InheritOriginalValueFromActiveAnimations = !1, dx.SnippetUrl = "https://snippet.babylonjs.com", dx.ANIMATIONTYPE_FLOAT = 0, dx.ANIMATIONTYPE_VECTOR3 = 1, dx.ANIMATIONTYPE_QUATERNION = 2, dx.ANIMATIONTYPE_MATRIX = 3, dx.ANIMATIONTYPE_COLOR3 = 4, dx.ANIMATIONTYPE_COLOR4 = 7, dx.ANIMATIONTYPE_VECTOR2 = 5, dx.ANIMATIONTYPE_SIZE = 6, dx.ANIMATIONLOOPMODE_RELATIVE = 0, dx.ANIMATIONLOOPMODE_CYCLE = 1, dx.ANIMATIONLOOPMODE_CONSTANT = 2, dx.ANIMATIONLOOPMODE_YOYO = 4, dx.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const ex = Bx;
    let Xx = !1;

    function yx() {
      Xx || (Xx = !0, dx.Parse = Cx, dx.ParseFromFileAsync = Hx, dx.ParseFromSnippetAsync = Bx, dx.CreateFromSnippetAsync = ex, dx.CreateAnimation = qx, dx.CreateAndStartAnimation = hx, dx.CreateAndStartHierarchyAnimation = nx, dx.CreateMergeAndStartAnimation = ox, dx.MakeAnimationAdditive = Yx, dx.TransitionTo = Lx, dx.AppendSerializedAnimations = Tx, (0, sx.f)("BABYLON.Animation", dx), Fx.b._AnimationRangeFactory = (xx, px, gx) => new bx.d(xx, px, gx))
    }
  },
  45177: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx
    });
    class Zx {
      constructor(xx, px, gx) {
        this.name = xx, this.from = px, this.to = gx
      }
      clone() {
        return new Zx(this.name, this.from, this.to)
      }
    }
  },
  45242: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.c,
      g: () => Zx.h
    });
    var Zx = gx(44259);
    (0, Zx.e)()
  },
  45213: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx.e
    });
    var Zx = gx(44572);
    (0, Zx.c)()
  },
  45191: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx.e
    });
    var Zx = gx(44564);
    (0, Zx.i)()
  },
  45247: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.b
    });
    var Zx = gx(44508);
    (0, Zx.c)()
  },
  45179: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx.h
    });
    var Zx = gx(44550);
    (0, Zx.d)()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);