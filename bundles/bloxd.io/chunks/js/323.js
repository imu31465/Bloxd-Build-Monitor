export const id = 323;
export const ids = [323];
export const modules = {
  43699: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => wr,
      f: () => nr,
      j: () => er,
      m: () => Zr,
      q: () => yr,
      r: () => ar,
      v: () => Br,
      w: () => qr
    });
    var pr = tr(39282),
      sr = tr(39406),
      Kr = tr(39319),
      Cr = tr(43708),
      br = tr(42988),
      kr = tr(42790),
      Sr = tr(42813),
      Rr = tr(42797),
      Nr = tr(39332);
    const yr = Object.freeze(new pr.e(0, 0, 0, 0)),
      qr = Object.freeze(pr.r.Zero()),
      Br = Object.freeze(pr.n.Zero()),
      ar = Object.freeze(kr.b.Zero()),
      er = Object.freeze(sr.d.Black()),
      Zr = Object.freeze(new sr.f(0, 0, 0, 0)),
      vr = {
        key: 0,
        repeatCount: 0,
        CC: 2
      };
    class wr {
      static _PrepareAnimation(rr, Lr, tr, Kr, Cr, br, Sr, Rr) {
        let Nr;
        if (!isNaN(parseFloat(Cr)) && isFinite(Cr) ? Nr = wr.ANIMATIONTYPE_FLOAT : Cr instanceof pr.e ? Nr = wr.ANIMATIONTYPE_QUATERNION : Cr instanceof pr.r ? Nr = wr.ANIMATIONTYPE_VECTOR3 : Cr instanceof pr.n ? Nr = wr.ANIMATIONTYPE_VECTOR2 : Cr instanceof sr.d ? Nr = wr.ANIMATIONTYPE_COLOR3 : Cr instanceof sr.f ? Nr = wr.ANIMATIONTYPE_COLOR4 : Cr instanceof kr.b && (Nr = wr.ANIMATIONTYPE_SIZE), void 0 == Nr) return null;
        const yr = new wr(rr, Lr, tr, Nr, Sr),
          qr = [{
            frame: 0,
            value: Cr
          }, {
            frame: Kr,
            value: br
          }];
        return yr.setKeys(qr), void 0 !== Rr && yr.setEasingFunction(Rr), yr
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const rr of this._runtimeAnimations)
          if (!rr.isStopped()) return !0;
        return !1
      }
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.name = rr, this.targetProperty = Lr, this.framePerSecond = tr, this.dataType = pr, this.CC = sr, this.enableBlending = Kr, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Lr.split("."), this.dataType = pr, this.CC = void 0 === sr ? wr.ANIMATIONLOOPMODE_CYCLE : sr, this.uniqueId = wr._UniqueIdGenerator++
      }
      toString(rr) {
        let Lr = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Lr += ", datatype: " + ["Float", "ra", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Lr += ", nKeys: " + (this._keys ? this._keys.length : "none"), Lr += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), rr) {
          Lr += ", Ranges: {";
          let rr = !0;
          for (const tr in this._ranges) rr || (Lr += ", "), rr = !1, Lr += tr;
          Lr += "}"
        }
        return Lr
      }
      addEvent(rr) {
        this._events.push(rr), this._events.sort(((rr, Lr) => rr.frame - Lr.frame))
      }
      removeEvents(rr) {
        for (let Lr = 0; Lr < this._events.length; Lr++) this._events[Lr].frame === rr && (this._events.splice(Lr, 1), Lr--)
      }
      getEvents() {
        return this._events
      }
      createRange(rr, Lr, tr) {
        this._ranges[rr] || (this._ranges[rr] = new Cr.b(rr, Lr, tr))
      }
      deleteRange(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = this._ranges[rr];
        if (tr) {
          if (Lr) {
            const rr = tr.from,
              Lr = tr.to;
            for (let tr = this._keys.length - 1; tr >= 0; tr--) this._keys[tr].frame >= rr && this._keys[tr].frame <= Lr && this._keys.splice(tr, 1)
          }
          this._ranges[rr] = null
        }
      }
      getRange(rr) {
        return this._ranges[rr]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let rr = 0;
        for (let Lr = 0, tr = this._keys.length; Lr < tr; Lr++) rr < this._keys[Lr].frame && (rr = this._keys[Lr].frame);
        return rr
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(rr) {
        this._easingFunction = rr
      }
      floatInterpolateFunction(rr, Lr, tr) {
        return (0, Kr.Lerp)(rr, Lr, tr)
      }
      floatInterpolateFunctionWithTangents(rr, Lr, tr, pr, sr) {
        return (0, Kr.Hermite)(rr, Lr, tr, pr, sr)
      }
      quaternionInterpolateFunction(rr, Lr, tr) {
        return pr.e.Slerp(rr, Lr, tr)
      }
      quaternionInterpolateFunctionWithTangents(rr, Lr, tr, sr, Kr) {
        return pr.e.Hermite(rr, Lr, tr, sr, Kr).normalize()
      }
      vector3InterpolateFunction(rr, Lr, tr) {
        return pr.r.Lerp(rr, Lr, tr)
      }
      vector3InterpolateFunctionWithTangents(rr, Lr, tr, sr, Kr) {
        return pr.r.Hermite(rr, Lr, tr, sr, Kr)
      }
      vector2InterpolateFunction(rr, Lr, tr) {
        return pr.n.Lerp(rr, Lr, tr)
      }
      vector2InterpolateFunctionWithTangents(rr, Lr, tr, sr, Kr) {
        return pr.n.Hermite(rr, Lr, tr, sr, Kr)
      }
      sizeInterpolateFunction(rr, Lr, tr) {
        return kr.b.Lerp(rr, Lr, tr)
      }
      color3InterpolateFunction(rr, Lr, tr) {
        return sr.d.Lerp(rr, Lr, tr)
      }
      color3InterpolateFunctionWithTangents(rr, Lr, tr, pr, Kr) {
        return sr.d.Hermite(rr, Lr, tr, pr, Kr)
      }
      color4InterpolateFunction(rr, Lr, tr) {
        return sr.f.Lerp(rr, Lr, tr)
      }
      color4InterpolateFunctionWithTangents(rr, Lr, tr, pr, Kr) {
        return sr.f.Hermite(rr, Lr, tr, pr, Kr)
      }
      _getKeyValue(rr) {
        return "function" === typeof rr ? rr() : rr
      }
      evaluate(rr) {
        return vr.key = 0, this._interpolate(rr, vr)
      }
      _interpolate(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Lr.CC === wr.ANIMATIONLOOPMODE_CONSTANT && Lr.repeatCount > 0) return Lr.highLimitValue.clone ? Lr.highLimitValue.clone() : Lr.highLimitValue;
        const pr = this._keys;
        let sr;
        if (this._coreAnimation) sr = this._coreAnimation._key;
        else {
          const Kr = pr.length;
          for (sr = Lr.key; sr >= 0 && rr < pr[sr].frame;) --sr;
          for (; sr + 1 <= Kr - 1 && rr >= pr[sr + 1].frame;) ++sr;
          if (Lr.key = sr, sr < 0) return tr ? void 0 : this._getKeyValue(pr[0].value);
          if (sr + 1 > Kr - 1) return tr ? void 0 : this._getKeyValue(pr[Kr - 1].value);
          this._key = sr
        }
        const Kr = pr[sr],
          Cr = pr[sr + 1];
        if (tr && (rr === Kr.frame || rr === Cr.frame)) return;
        const br = this._getKeyValue(Kr.value),
          kr = this._getKeyValue(Cr.value);
        if (1 === Kr.interpolation) return Cr.frame > rr ? br : kr;
        const Sr = void 0 !== Kr.outTangent && void 0 !== Cr.inTangent,
          Rr = Cr.frame - Kr.frame;
        let Nr = (rr - Kr.frame) / Rr;
        const vr = Kr.easingFunction || this.getEasingFunction();
        switch (vr && (Nr = vr.ease(Nr)), this.dataType) {
          case wr.ANIMATIONTYPE_FLOAT: {
            const rr = Sr ? this.floatInterpolateFunctionWithTangents(br, Kr.outTangent * Rr, kr, Cr.inTangent * Rr, Nr) : this.floatInterpolateFunction(br, kr, Nr);
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Lr.offsetValue ?? 0) * Lr.repeatCount + rr
            }
            break
          }
          case wr.ANIMATIONTYPE_QUATERNION: {
            const rr = Sr ? this.quaternionInterpolateFunctionWithTangents(br, Kr.outTangent.scale(Rr), kr, Cr.inTangent.scale(Rr), Nr) : this.quaternionInterpolateFunction(br, kr, Nr);
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.addInPlace((Lr.offsetValue || yr).scale(Lr.repeatCount))
            }
            return rr
          }
          case wr.ANIMATIONTYPE_VECTOR3: {
            const rr = Sr ? this.vector3InterpolateFunctionWithTangents(br, Kr.outTangent.scale(Rr), kr, Cr.inTangent.scale(Rr), Nr) : this.vector3InterpolateFunction(br, kr, Nr);
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Lr.offsetValue || qr).scale(Lr.repeatCount))
            }
            break
          }
          case wr.ANIMATIONTYPE_VECTOR2: {
            const rr = Sr ? this.vector2InterpolateFunctionWithTangents(br, Kr.outTangent.scale(Rr), kr, Cr.inTangent.scale(Rr), Nr) : this.vector2InterpolateFunction(br, kr, Nr);
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Lr.offsetValue || Br).scale(Lr.repeatCount))
            }
            break
          }
          case wr.ANIMATIONTYPE_SIZE:
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(br, kr, Nr);
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(br, kr, Nr).add((Lr.offsetValue || ar).scale(Lr.repeatCount))
            }
            break;
          case wr.ANIMATIONTYPE_COLOR3: {
            const rr = Sr ? this.color3InterpolateFunctionWithTangents(br, Kr.outTangent.scale(Rr), kr, Cr.inTangent.scale(Rr), Nr) : this.color3InterpolateFunction(br, kr, Nr);
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Lr.offsetValue || er).scale(Lr.repeatCount))
            }
            break
          }
          case wr.ANIMATIONTYPE_COLOR4: {
            const rr = Sr ? this.color4InterpolateFunctionWithTangents(br, Kr.outTangent.scale(Rr), kr, Cr.inTangent.scale(Rr), Nr) : this.color4InterpolateFunction(br, kr, Nr);
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return rr;
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return rr.add((Lr.offsetValue || Zr).scale(Lr.repeatCount))
            }
            break
          }
          case wr.ANIMATIONTYPE_MATRIX:
            switch (Lr.CC) {
              case wr.ANIMATIONLOOPMODE_CYCLE:
              case wr.ANIMATIONLOOPMODE_CONSTANT:
              case wr.ANIMATIONLOOPMODE_YOYO:
                return wr.AllowMatricesInterpolation ? this.matrixInterpolateFunction(br, kr, Nr, Lr.workValue) : br;
              case wr.ANIMATIONLOOPMODE_RELATIVE:
              case wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return br
            }
        }
        return 0
      }
      matrixInterpolateFunction(rr, Lr, tr, sr) {
        return wr.AllowMatrixDecomposeForInterpolation ? sr ? (pr.c.DecomposeLerpToRef(rr, Lr, tr, sr), sr) : pr.c.DecomposeLerp(rr, Lr, tr) : sr ? (pr.c.LerpToRef(rr, Lr, tr, sr), sr) : pr.c.Lerp(rr, Lr, tr)
      }
      clone() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = new wr(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.CC);
        if (Lr.enableBlending = this.enableBlending, Lr.blendingSpeed = this.blendingSpeed, this._keys && Lr.setKeys(this._keys, !1, rr), this._ranges) {
          Lr._ranges = {};
          for (const rr in this._ranges) {
            const tr = this._ranges[rr];
            tr && (Lr._ranges[rr] = tr.clone())
          }
        }
        return Lr
      }
      setKeys(rr) {
        let Lr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = rr;
        else if (this._keys = rr.slice(0), Lr)
          for (let tr = 0; tr < this._keys.length; tr++) {
            const rr = this._keys[tr];
            this._keys[tr] = {
              frame: rr.frame,
              value: rr.value.clone ? rr.value.clone() : rr.value,
              inTangent: rr.inTangent && rr.inTangent.clone ? rr.inTangent.clone() : rr.inTangent,
              outTangent: rr.outTangent && rr.outTangent.clone ? rr.outTangent.clone() : rr.outTangent,
              interpolation: rr.interpolation,
              lockedTangent: rr.lockedTangent,
              easingFunction: rr.easingFunction
            }
          }
      }
      createKeyForFrame(rr) {
        vr.key = 0;
        const Lr = this._interpolate(rr, vr, !0);
        if (!Lr) return this._keys[vr.key].frame === rr ? vr.key : vr.key + 1;
        const tr = {
          frame: rr,
          value: Lr.clone ? Lr.clone() : Lr
        };
        return this._keys.splice(vr.key + 1, 0, tr), vr.key + 1
      }
      serialize() {
        const rr = {};
        rr.name = this.name, rr.property = this.targetProperty, rr.framePerSecond = this.framePerSecond, rr.dataType = this.dataType, rr.loopBehavior = this.CC, rr.enableBlending = this.enableBlending, rr.blendingSpeed = this.blendingSpeed;
        const Lr = this.dataType;
        rr.keys = [];
        const tr = this.getKeys();
        for (let pr = 0; pr < tr.length; pr++) {
          const sr = tr[pr],
            Kr = {};
          switch (Kr.frame = sr.frame, Lr) {
            case wr.ANIMATIONTYPE_FLOAT:
              Kr.values = [sr.value], void 0 !== sr.inTangent && Kr.values.push(sr.inTangent), void 0 !== sr.outTangent && (void 0 === sr.inTangent && Kr.values.push(void 0), Kr.values.push(sr.outTangent)), void 0 !== sr.interpolation && (void 0 === sr.inTangent && Kr.values.push(void 0), void 0 === sr.outTangent && Kr.values.push(void 0), Kr.values.push(sr.interpolation));
              break;
            case wr.ANIMATIONTYPE_QUATERNION:
            case wr.ANIMATIONTYPE_MATRIX:
            case wr.ANIMATIONTYPE_VECTOR3:
            case wr.ANIMATIONTYPE_COLOR3:
            case wr.ANIMATIONTYPE_COLOR4:
              Kr.values = sr.value.VKr(), void 0 != sr.inTangent && Kr.values.push(sr.inTangent.VKr()), void 0 != sr.outTangent && (void 0 === sr.inTangent && Kr.values.push(void 0), Kr.values.push(sr.outTangent.VKr())), void 0 !== sr.interpolation && (void 0 === sr.inTangent && Kr.values.push(void 0), void 0 === sr.outTangent && Kr.values.push(void 0), Kr.values.push(sr.interpolation))
          }
          rr.keys.push(Kr)
        }
        rr.Ye = [];
        for (const pr in this._ranges) {
          const Lr = this._ranges[pr];
          if (!Lr) continue;
          const tr = {};
          tr.name = pr, tr.from = Lr.from, tr.to = Lr.to, rr.Ye.push(tr)
        }
        return rr
      }
      static _UniversalLerp(rr, Lr, tr) {
        const pr = rr.constructor;
        return pr.Lerp ? pr.Lerp(rr, Lr, tr) : pr.Slerp ? pr.Slerp(rr, Lr, tr) : rr.toFixed ? rr * (1 - tr) + tr * Lr : Lr
      }
    }

    function xr(rr, Lr, tr) {
      let sr;
      sr = "object" === typeof Lr ? Lr : {
        referenceFrame: Lr ?? 0,
        range: tr,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Kr = rr;
      sr.cloneOriginalAnimation && (Kr = rr.clone(), Kr.name = sr.clonedAnimationName || Kr.name);
      const Cr = Kr.getKeys();
      if (!Cr.length) return Kr;
      const br = sr.referenceFrame && sr.referenceFrame >= 0 ? sr.referenceFrame : 0;
      let kr = 0;
      const Sr = Cr[0];
      let Rr = Cr.length - 1;
      const Nr = Cr[Rr],
        yr = {
          referenceValue: Sr.value,
          referencePosition: pr.k.ra[0],
          referenceQuaternion: pr.k.Quaternion[0],
          referenceScaling: pr.k.ra[1],
          keyPosition: pr.k.ra[2],
          keyQuaternion: pr.k.Quaternion[1],
          keyScaling: pr.k.ra[3]
        };
      let qr = Sr.frame,
        Br = Nr.frame;
      if (sr.range) {
        const rr = Kr.getRange(sr.range);
        rr && (qr = rr.from, Br = rr.to)
      } else qr = sr.fromFrame ?? qr, Br = sr.toFrame ?? Br;
      qr !== Sr.frame && (kr = Kr.createKeyForFrame(qr)), Br !== Nr.frame && (Rr = Kr.createKeyForFrame(Br));
      const ar = Kr.getKeys();
      if (1 === ar.length) {
        const rr = Kr._getKeyValue(ar[0].value);
        yr.referenceValue = rr.clone ? rr.clone() : rr
      } else if (br <= Sr.frame) {
        const rr = Kr._getKeyValue(Sr.value);
        yr.referenceValue = rr.clone ? rr.clone() : rr
      } else if (br >= Nr.frame) {
        const rr = Kr._getKeyValue(Nr.value);
        yr.referenceValue = rr.clone ? rr.clone() : rr
      } else {
        vr.key = 0;
        const rr = Kr._interpolate(br, vr);
        yr.referenceValue = rr.clone ? rr.clone() : rr
      }
      Kr.dataType === wr.ANIMATIONTYPE_QUATERNION ? yr.referenceValue.normalize().conjugateInPlace() : Kr.dataType === wr.ANIMATIONTYPE_MATRIX && (yr.referenceValue.decompose(yr.referenceScaling, yr.referenceQuaternion, yr.referencePosition), yr.referenceQuaternion.normalize().conjugateInPlace());
      let er = Number.MAX_VALUE;
      const Zr = sr.clipKeys ? [] : null;
      for (let vr = kr; vr <= Rr; vr++) {
        let rr = ar[vr];
        if ((Zr || sr.cloneOriginalAnimation) && (rr = {
            frame: rr.frame,
            value: rr.value.clone ? rr.value.clone() : rr.value,
            inTangent: rr.inTangent,
            outTangent: rr.outTangent,
            interpolation: rr.interpolation,
            lockedTangent: rr.lockedTangent,
            easingFunction: rr.easingFunction
          }, Zr && (er === Number.MAX_VALUE && (er = rr.frame), rr.frame -= er, Zr.push(rr))), !vr || Kr.dataType === wr.ANIMATIONTYPE_FLOAT || rr.value !== Sr.value) switch (Kr.dataType) {
          case wr.ANIMATIONTYPE_MATRIX:
            rr.value.decompose(yr.keyScaling, yr.keyQuaternion, yr.keyPosition), yr.keyPosition.rSr(yr.referencePosition), yr.keyScaling.divideInPlace(yr.referenceScaling), yr.referenceQuaternion.multiplyToRef(yr.keyQuaternion, yr.keyQuaternion), pr.c.ComposeToRef(yr.keyScaling, yr.keyQuaternion, yr.keyPosition, rr.value);
            break;
          case wr.ANIMATIONTYPE_QUATERNION:
            yr.referenceValue.multiplyToRef(rr.value, rr.value);
            break;
          case wr.ANIMATIONTYPE_VECTOR2:
          case wr.ANIMATIONTYPE_VECTOR3:
          case wr.ANIMATIONTYPE_COLOR3:
          case wr.ANIMATIONTYPE_COLOR4:
            rr.value.subtractToRef(yr.referenceValue, rr.value);
            break;
          case wr.ANIMATIONTYPE_SIZE:
            rr.value.width -= yr.referenceValue.width, rr.value.height -= yr.referenceValue.height;
            break;
          default:
            rr.value -= yr.referenceValue
        }
      }
      return Zr && Kr.setKeys(Zr, !0), Kr
    }

    function jr(rr, Lr, tr, pr) {
      const sr = new wr(rr + "Animation", rr, tr, Lr, wr.ANIMATIONLOOPMODE_CONSTANT);
      return sr.setEasingFunction(pr), sr
    }

    function gr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
      const Nr = wr._PrepareAnimation(rr, tr, pr, sr, Kr, Cr, br, kr);
      return Nr ? (Lr.rM && (Rr = Lr.rM()), Rr ? Rr.beginDirectAnimation(Lr, [Nr], 0, sr, Nr.CC !== wr.ANIMATIONLOOPMODE_CONSTANT, 1, Sr) : null) : null
    }

    function cr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
      const Nr = wr._PrepareAnimation(rr, pr, sr, Kr, Cr, br, kr, Sr);
      if (!Nr) return null;
      return Lr.rM().beginDirectHierarchyAnimation(Lr, tr, [Nr], 0, Kr, 1 === Nr.CC, 1, Rr)
    }

    function lr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
      const Rr = wr._PrepareAnimation(rr, tr, pr, sr, Kr, Cr, br, kr);
      return Rr ? (Lr.animations.push(Rr), Lr.rM().beginAnimation(Lr, 0, sr, 1 === Rr.CC, 1, Sr)) : null
    }

    function fr(rr, Lr, tr, pr, sr, Kr, Cr) {
      let br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        kr = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        Sr = arguments.length > 9 ? arguments[9] : void 0;
      if (Cr <= 0) return tr[rr] = Lr, br && br(), null;
      const Rr = sr * (Cr / 1e3);
      Kr.setKeys(Sr ?? [{
        frame: 0,
        value: tr[rr].clone ? tr[rr].clone() : tr[rr]
      }, {
        frame: Rr,
        value: Lr
      }]), tr.animations || (tr.animations = []), tr.animations.push(Kr);
      return pr.beginAnimation(tr, 0, Rr, !1, 1, br ?? void 0, void 0, kr)
    }

    function ur(rr, Lr) {
      Rr.e.AppendSerializedAnimations(rr, Lr)
    }

    function Hr(rr) {
      const Lr = new wr(rr.name, rr.property, rr.framePerSecond, rr.dataType, rr.loopBehavior),
        tr = rr.dataType,
        Kr = [];
      let Cr, br;
      for (rr.enableBlending && (Lr.enableBlending = rr.enableBlending), rr.blendingSpeed && (Lr.blendingSpeed = rr.blendingSpeed), br = 0; br < rr.keys.length; br++) {
        const Lr = rr.keys[br];
        let kr, Sr, Rr;
        switch (tr) {
          case wr.ANIMATIONTYPE_FLOAT:
            Cr = Lr.values[0], Lr.values.length >= 2 && (kr = Lr.values[1]), Lr.values.length >= 3 && (Sr = Lr.values[2]), Lr.values.length >= 4 && (Rr = Lr.values[3]);
            break;
          case wr.ANIMATIONTYPE_QUATERNION:
            if (Cr = pr.e.FromArray(Lr.values), Lr.values.length >= 8) {
              const rr = pr.e.FromArray(Lr.values.slice(4, 8));
              rr.equals(pr.e.Zero()) || (kr = rr)
            }
            if (Lr.values.length >= 12) {
              const rr = pr.e.FromArray(Lr.values.slice(8, 12));
              rr.equals(pr.e.Zero()) || (Sr = rr)
            }
            Lr.values.length >= 13 && (Rr = Lr.values[12]);
            break;
          case wr.ANIMATIONTYPE_MATRIX:
            Cr = pr.c.FromArray(Lr.values), Lr.values.length >= 17 && (Rr = Lr.values[16]);
            break;
          case wr.ANIMATIONTYPE_COLOR3:
            Cr = sr.d.FromArray(Lr.values), Lr.values[3] && (kr = sr.d.FromArray(Lr.values[3])), Lr.values[4] && (Sr = sr.d.FromArray(Lr.values[4])), Lr.values[5] && (Rr = Lr.values[5]);
            break;
          case wr.ANIMATIONTYPE_COLOR4:
            Cr = sr.f.FromArray(Lr.values), Lr.values[4] && (kr = sr.f.FromArray(Lr.values[4])), Lr.values[5] && (Sr = sr.f.FromArray(Lr.values[5])), Lr.values[6] && (Rr = Lr.values[6]);
            break;
          case wr.ANIMATIONTYPE_VECTOR3:
          default:
            Cr = pr.r.FromArray(Lr.values), Lr.values[3] && (kr = pr.r.FromArray(Lr.values[3])), Lr.values[4] && (Sr = pr.r.FromArray(Lr.values[4])), Lr.values[5] && (Rr = Lr.values[5])
        }
        const Nr = {};
        Nr.frame = Lr.frame, Nr.value = Cr, void 0 != kr && (Nr.inTangent = kr), void 0 != Sr && (Nr.outTangent = Sr), void 0 != Rr && (Nr.interpolation = Rr), Kr.push(Nr)
      }
      if (Lr.setKeys(Kr), rr.Ye)
        for (br = 0; br < rr.Ye.length; br++) Cr = rr.Ye[br], Lr.createRange(Cr.name, Cr.from, Cr.to);
      return Lr
    }
    async function Er(rr, Lr) {
      return await new Promise(((tr, pr) => {
        const sr = new Sr.e;
        sr.addEventListener("readystatechange", (() => {
          if (4 == sr.readyState)
            if (200 == sr.status) {
              let Lr = JSON.parse(sr.responseText);
              if (Lr.animations && (Lr = Lr.animations), Lr.length) {
                const rr = [];
                for (const tr of Lr) rr.push(Hr(tr));
                tr(rr)
              } else {
                const pr = Hr(Lr);
                rr && (pr.name = rr), tr(pr)
              }
            } else pr("Unable to load the animation")
        })), sr.open("GET", Lr), sr.send()
      }))
    }
    async function Yr(rr) {
      const Lr = this?.SnippetUrl ?? wr.SnippetUrl;
      return await new Promise(((tr, pr) => {
        const sr = new Sr.e;
        sr.addEventListener("readystatechange", (() => {
          if (4 == sr.readyState)
            if (200 == sr.status) {
              const Lr = JSON.parse(JSON.parse(sr.responseText).jsonPayload);
              if (Lr.animations) {
                const pr = JSON.parse(Lr.animations),
                  sr = [];
                for (const Lr of pr.animations) {
                  const tr = Hr(Lr);
                  tr.snippetId = rr, sr.push(tr)
                }
                tr(sr)
              } else {
                const pr = Hr(JSON.parse(Lr.animation));
                pr.snippetId = rr, tr(pr)
              }
            } else pr("Unable to load the snippet " + rr)
        })), sr.open("GET", Lr + "/" + rr.replace(/#/g, "/")), sr.send()
      }))
    }
    wr._UniqueIdGenerator = 0, wr.AllowMatricesInterpolation = !1, wr.AllowMatrixDecomposeForInterpolation = !0, wr.InheritOriginalValueFromActiveAnimations = !1, wr.SnippetUrl = "https://snippet.babylonjs.com", wr.ANIMATIONTYPE_FLOAT = 0, wr.ANIMATIONTYPE_VECTOR3 = 1, wr.ANIMATIONTYPE_QUATERNION = 2, wr.ANIMATIONTYPE_MATRIX = 3, wr.ANIMATIONTYPE_COLOR3 = 4, wr.ANIMATIONTYPE_COLOR4 = 7, wr.ANIMATIONTYPE_VECTOR2 = 5, wr.ANIMATIONTYPE_SIZE = 6, wr.ANIMATIONLOOPMODE_RELATIVE = 0, wr.ANIMATIONLOOPMODE_CYCLE = 1, wr.ANIMATIONLOOPMODE_CONSTANT = 2, wr.ANIMATIONLOOPMODE_YOYO = 4, wr.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const Fr = Yr;
    let ir = !1;

    function nr() {
      ir || (ir = !0, wr.Parse = Hr, wr.ParseFromFileAsync = Er, wr.ParseFromSnippetAsync = Yr, wr.CreateFromSnippetAsync = Fr, wr.CreateAnimation = jr, wr.CreateAndStartAnimation = gr, wr.CreateAndStartHierarchyAnimation = cr, wr.CreateMergeAndStartAnimation = lr, wr.MakeAnimationAdditive = xr, wr.TransitionTo = fr, wr.AppendSerializedAnimations = ur, (0, Nr.h)("BABYLON.Animation", wr), br.d._AnimationRangeFactory = (rr, Lr, tr) => new Cr.b(rr, Lr, tr))
    }
  },
  43708: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr, Lr, tr) {
        this.name = rr, this.from = Lr, this.to = tr
      }
      clone() {
        return new pr(this.name, this.from, this.to)
      }
    }
  },
  43761: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.e,
      f: () => pr.m
    });
    var pr = tr(42911);
    (0, pr.h)()
  },
  43740: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr.f
    });
    var pr = tr(43254);
    (0, pr.d)()
  },
  43720: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr.c
    });
    var pr = tr(43242);
    (0, pr.g)()
  },
  43767: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr.c
    });
    var pr = tr(43186);
    (0, pr.e)()
  },
  43712: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.h
    });
    var pr = tr(43223);
    (0, pr.d)()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);