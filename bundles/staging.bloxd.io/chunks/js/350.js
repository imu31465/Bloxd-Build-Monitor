export const id = 350;
export const ids = [350];
export const modules = {
  45513: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => pe,
      e: () => Ue,
      f: () => Ne,
      j: () => Pe,
      m: () => ie,
      n: () => fe,
      p: () => we,
      s: () => Ae
    });
    var le = je(40916),
      Me = je(41046),
      ae = je(40951),
      Re = je(45518),
      ne = je(44643),
      Ye = je(44432),
      re = je(44467),
      oe = je(44441),
      Ke = je(40959);
    const ie = Object.freeze(new le.f(0, 0, 0, 0)),
      Ae = Object.freeze(le.q.Zero()),
      we = Object.freeze(le.o.Zero()),
      fe = Object.freeze(Ye.c.Zero()),
      Ne = Object.freeze(Me.d.Black()),
      Pe = Object.freeze(new Me.h(0, 0, 0, 0)),
      me = {
        key: 0,
        repeatCount: 0,
        ge: 2
      };
    class pe {
      static _PrepareAnimation(ee, Qe, je, ae, Re, ne, re, oe) {
        let Ke;
        if (!isNaN(parseFloat(Re)) && isFinite(Re) ? Ke = pe.ANIMATIONTYPE_FLOAT : Re instanceof le.f ? Ke = pe.ANIMATIONTYPE_QUATERNION : Re instanceof le.q ? Ke = pe.ANIMATIONTYPE_VECTOR3 : Re instanceof le.o ? Ke = pe.ANIMATIONTYPE_VECTOR2 : Re instanceof Me.d ? Ke = pe.ANIMATIONTYPE_COLOR3 : Re instanceof Me.h ? Ke = pe.ANIMATIONTYPE_COLOR4 : Re instanceof Ye.c && (Ke = pe.ANIMATIONTYPE_SIZE), void 0 == Ke) return null;
        const ie = new pe(ee, Qe, je, Ke, re),
          Ae = [{
            frame: 0,
            value: Re
          }, {
            frame: ae,
            value: ne
          }];
        return ie.setKeys(Ae), void 0 !== oe && ie.setEasingFunction(oe), ie
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ee of this._runtimeAnimations)
          if (!ee.isStopped()) return !0;
        return !1
      }
      constructor(ee, Qe, je, le, Me, ae) {
        this.name = ee, this.targetProperty = Qe, this.framePerSecond = je, this.dataType = le, this.ge = Me, this.enableBlending = ae, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Qe.split("."), this.dataType = le, this.ge = void 0 === Me ? pe.ANIMATIONLOOPMODE_CYCLE : Me, this.uniqueId = pe._UniqueIdGenerator++
      }
      toString(ee) {
        let Qe = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Qe += ", datatype: " + ["Float", "Qf", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Qe += ", nKeys: " + (this._keys ? this._keys.length : "none"), Qe += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ee) {
          Qe += ", Ranges: {";
          let ee = !0;
          for (const je in this._ranges) ee || (Qe += ", "), ee = !1, Qe += je;
          Qe += "}"
        }
        return Qe
      }
      addEvent(ee) {
        this._events.push(ee), this._events.sort(((ee, Qe) => ee.frame - Qe.frame))
      }
      removeEvents(ee) {
        for (let Qe = 0; Qe < this._events.length; Qe++) this._events[Qe].frame === ee && (this._events.splice(Qe, 1), Qe--)
      }
      getEvents() {
        return this._events
      }
      createRange(ee, Qe, je) {
        this._ranges[ee] || (this._ranges[ee] = new Re.e(ee, Qe, je))
      }
      deleteRange(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const je = this._ranges[ee];
        if (je) {
          if (Qe) {
            const ee = je.from,
              Qe = je.to;
            for (let je = this._keys.length - 1; je >= 0; je--) this._keys[je].frame >= ee && this._keys[je].frame <= Qe && this._keys.splice(je, 1)
          }
          this._ranges[ee] = null
        }
      }
      getRange(ee) {
        return this._ranges[ee]
      }
      getKeys() {
        return this._keys
      }
      getHighestFrame() {
        let ee = 0;
        for (let Qe = 0, je = this._keys.length; Qe < je; Qe++) ee < this._keys[Qe].frame && (ee = this._keys[Qe].frame);
        return ee
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ee) {
        this._easingFunction = ee
      }
      floatInterpolateFunction(ee, Qe, je) {
        return (0, ae.Lerp)(ee, Qe, je)
      }
      floatInterpolateFunctionWithTangents(ee, Qe, je, le, Me) {
        return (0, ae.Hermite)(ee, Qe, je, le, Me)
      }
      quaternionInterpolateFunction(ee, Qe, je) {
        return le.f.Slerp(ee, Qe, je)
      }
      quaternionInterpolateFunctionWithTangents(ee, Qe, je, Me, ae) {
        return le.f.Hermite(ee, Qe, je, Me, ae).normalize()
      }
      vector3InterpolateFunction(ee, Qe, je) {
        return le.q.Lerp(ee, Qe, je)
      }
      vector3InterpolateFunctionWithTangents(ee, Qe, je, Me, ae) {
        return le.q.Hermite(ee, Qe, je, Me, ae)
      }
      vector2InterpolateFunction(ee, Qe, je) {
        return le.o.Lerp(ee, Qe, je)
      }
      vector2InterpolateFunctionWithTangents(ee, Qe, je, Me, ae) {
        return le.o.Hermite(ee, Qe, je, Me, ae)
      }
      sizeInterpolateFunction(ee, Qe, je) {
        return Ye.c.Lerp(ee, Qe, je)
      }
      color3InterpolateFunction(ee, Qe, je) {
        return Me.d.Lerp(ee, Qe, je)
      }
      color3InterpolateFunctionWithTangents(ee, Qe, je, le, ae) {
        return Me.d.Hermite(ee, Qe, je, le, ae)
      }
      color4InterpolateFunction(ee, Qe, je) {
        return Me.h.Lerp(ee, Qe, je)
      }
      color4InterpolateFunctionWithTangents(ee, Qe, je, le, ae) {
        return Me.h.Hermite(ee, Qe, je, le, ae)
      }
      _getKeyValue(ee) {
        return "function" === typeof ee ? ee() : ee
      }
      evaluate(ee) {
        return me.key = 0, this._interpolate(ee, me)
      }
      _interpolate(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Qe.ge === pe.ANIMATIONLOOPMODE_CONSTANT && Qe.repeatCount > 0) return Qe.highLimitValue.clone ? Qe.highLimitValue.clone() : Qe.highLimitValue;
        const le = this._keys;
        let Me;
        if (this._coreAnimation) Me = this._coreAnimation._key;
        else {
          const ae = le.length;
          for (Me = Qe.key; Me >= 0 && ee < le[Me].frame;) --Me;
          for (; Me + 1 <= ae - 1 && ee >= le[Me + 1].frame;) ++Me;
          if (Qe.key = Me, Me < 0) return je ? void 0 : this._getKeyValue(le[0].value);
          if (Me + 1 > ae - 1) return je ? void 0 : this._getKeyValue(le[ae - 1].value);
          this._key = Me
        }
        const ae = le[Me],
          Re = le[Me + 1];
        if (je && (ee === ae.frame || ee === Re.frame)) return;
        const ne = this._getKeyValue(ae.value),
          Ye = this._getKeyValue(Re.value);
        if (1 === ae.interpolation) return Re.frame > ee ? ne : Ye;
        const re = void 0 !== ae.outTangent && void 0 !== Re.inTangent,
          oe = Re.frame - ae.frame;
        let Ke = (ee - ae.frame) / oe;
        const me = ae.easingFunction || this.getEasingFunction();
        switch (me && (Ke = me.ease(Ke)), this.dataType) {
          case pe.ANIMATIONTYPE_FLOAT: {
            const ee = re ? this.floatInterpolateFunctionWithTangents(ne, ae.outTangent * oe, Ye, Re.inTangent * oe, Ke) : this.floatInterpolateFunction(ne, Ye, Ke);
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Qe.offsetValue ?? 0) * Qe.repeatCount + ee
            }
            break
          }
          case pe.ANIMATIONTYPE_QUATERNION: {
            const ee = re ? this.quaternionInterpolateFunctionWithTangents(ne, ae.outTangent.scale(oe), Ye, Re.inTangent.scale(oe), Ke) : this.quaternionInterpolateFunction(ne, Ye, Ke);
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.addInPlace((Qe.offsetValue || ie).scale(Qe.repeatCount))
            }
            return ee
          }
          case pe.ANIMATIONTYPE_VECTOR3: {
            const ee = re ? this.vector3InterpolateFunctionWithTangents(ne, ae.outTangent.scale(oe), Ye, Re.inTangent.scale(oe), Ke) : this.vector3InterpolateFunction(ne, Ye, Ke);
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Qe.offsetValue || Ae).scale(Qe.repeatCount))
            }
            break
          }
          case pe.ANIMATIONTYPE_VECTOR2: {
            const ee = re ? this.vector2InterpolateFunctionWithTangents(ne, ae.outTangent.scale(oe), Ye, Re.inTangent.scale(oe), Ke) : this.vector2InterpolateFunction(ne, Ye, Ke);
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Qe.offsetValue || we).scale(Qe.repeatCount))
            }
            break
          }
          case pe.ANIMATIONTYPE_SIZE:
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(ne, Ye, Ke);
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(ne, Ye, Ke).add((Qe.offsetValue || fe).scale(Qe.repeatCount))
            }
            break;
          case pe.ANIMATIONTYPE_COLOR3: {
            const ee = re ? this.color3InterpolateFunctionWithTangents(ne, ae.outTangent.scale(oe), Ye, Re.inTangent.scale(oe), Ke) : this.color3InterpolateFunction(ne, Ye, Ke);
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Qe.offsetValue || Ne).scale(Qe.repeatCount))
            }
            break
          }
          case pe.ANIMATIONTYPE_COLOR4: {
            const ee = re ? this.color4InterpolateFunctionWithTangents(ne, ae.outTangent.scale(oe), Ye, Re.inTangent.scale(oe), Ke) : this.color4InterpolateFunction(ne, Ye, Ke);
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Qe.offsetValue || Pe).scale(Qe.repeatCount))
            }
            break
          }
          case pe.ANIMATIONTYPE_MATRIX:
            switch (Qe.ge) {
              case pe.ANIMATIONLOOPMODE_CYCLE:
              case pe.ANIMATIONLOOPMODE_CONSTANT:
              case pe.ANIMATIONLOOPMODE_YOYO:
                return pe.AllowMatricesInterpolation ? this.matrixInterpolateFunction(ne, Ye, Ke, Qe.workValue) : ne;
              case pe.ANIMATIONLOOPMODE_RELATIVE:
              case pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ne
            }
        }
        return 0
      }
      matrixInterpolateFunction(ee, Qe, je, Me) {
        return pe.AllowMatrixDecomposeForInterpolation ? Me ? (le.b.DecomposeLerpToRef(ee, Qe, je, Me), Me) : le.b.DecomposeLerp(ee, Qe, je) : Me ? (le.b.LerpToRef(ee, Qe, je, Me), Me) : le.b.Lerp(ee, Qe, je)
      }
      clone() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = new pe(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.ge);
        if (Qe.enableBlending = this.enableBlending, Qe.blendingSpeed = this.blendingSpeed, this._keys && Qe.setKeys(this._keys, !1, ee), this._ranges) {
          Qe._ranges = {};
          for (const ee in this._ranges) {
            const je = this._ranges[ee];
            je && (Qe._ranges[ee] = je.clone())
          }
        }
        return Qe
      }
      setKeys(ee) {
        let Qe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ee;
        else if (this._keys = ee.slice(0), Qe)
          for (let je = 0; je < this._keys.length; je++) {
            const ee = this._keys[je];
            this._keys[je] = {
              frame: ee.frame,
              value: ee.value.clone ? ee.value.clone() : ee.value,
              inTangent: ee.inTangent && ee.inTangent.clone ? ee.inTangent.clone() : ee.inTangent,
              outTangent: ee.outTangent && ee.outTangent.clone ? ee.outTangent.clone() : ee.outTangent,
              interpolation: ee.interpolation,
              lockedTangent: ee.lockedTangent,
              easingFunction: ee.easingFunction
            }
          }
      }
      createKeyForFrame(ee) {
        me.key = 0;
        const Qe = this._interpolate(ee, me, !0);
        if (!Qe) return this._keys[me.key].frame === ee ? me.key : me.key + 1;
        const je = {
          frame: ee,
          value: Qe.clone ? Qe.clone() : Qe
        };
        return this._keys.splice(me.key + 1, 0, je), me.key + 1
      }
      serialize() {
        const ee = {};
        ee.name = this.name, ee.property = this.targetProperty, ee.framePerSecond = this.framePerSecond, ee.dataType = this.dataType, ee.loopBehavior = this.ge, ee.enableBlending = this.enableBlending, ee.blendingSpeed = this.blendingSpeed;
        const Qe = this.dataType;
        ee.keys = [];
        const je = this.getKeys();
        for (let le = 0; le < je.length; le++) {
          const Me = je[le],
            ae = {};
          switch (ae.frame = Me.frame, Qe) {
            case pe.ANIMATIONTYPE_FLOAT:
              ae.values = [Me.value], void 0 !== Me.inTangent && ae.values.push(Me.inTangent), void 0 !== Me.outTangent && (void 0 === Me.inTangent && ae.values.push(void 0), ae.values.push(Me.outTangent)), void 0 !== Me.interpolation && (void 0 === Me.inTangent && ae.values.push(void 0), void 0 === Me.outTangent && ae.values.push(void 0), ae.values.push(Me.interpolation));
              break;
            case pe.ANIMATIONTYPE_QUATERNION:
            case pe.ANIMATIONTYPE_MATRIX:
            case pe.ANIMATIONTYPE_VECTOR3:
            case pe.ANIMATIONTYPE_COLOR3:
            case pe.ANIMATIONTYPE_COLOR4:
              ae.values = Me.value.XRe(), void 0 != Me.inTangent && ae.values.push(Me.inTangent.XRe()), void 0 != Me.outTangent && (void 0 === Me.inTangent && ae.values.push(void 0), ae.values.push(Me.outTangent.XRe())), void 0 !== Me.interpolation && (void 0 === Me.inTangent && ae.values.push(void 0), void 0 === Me.outTangent && ae.values.push(void 0), ae.values.push(Me.interpolation))
          }
          ee.keys.push(ae)
        }
        ee.tN = [];
        for (const le in this._ranges) {
          const Qe = this._ranges[le];
          if (!Qe) continue;
          const je = {};
          je.name = le, je.from = Qe.from, je.to = Qe.to, ee.tN.push(je)
        }
        return ee
      }
      static _UniversalLerp(ee, Qe, je) {
        const le = ee.constructor;
        return le.Lerp ? le.Lerp(ee, Qe, je) : le.Slerp ? le.Slerp(ee, Qe, je) : ee.toFixed ? ee * (1 - je) + je * Qe : Qe
      }
    }

    function ce(ee, Qe, je) {
      let Me;
      Me = "object" === typeof Qe ? Qe : {
        referenceFrame: Qe ?? 0,
        range: je,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let ae = ee;
      Me.cloneOriginalAnimation && (ae = ee.clone(), ae.name = Me.clonedAnimationName || ae.name);
      const Re = ae.getKeys();
      if (!Re.length) return ae;
      const ne = Me.referenceFrame && Me.referenceFrame >= 0 ? Me.referenceFrame : 0;
      let Ye = 0;
      const re = Re[0];
      let oe = Re.length - 1;
      const Ke = Re[oe],
        ie = {
          referenceValue: re.value,
          referencePosition: le.m.Qf[0],
          referenceQuaternion: le.m.Quaternion[0],
          referenceScaling: le.m.Qf[1],
          keyPosition: le.m.Qf[2],
          keyQuaternion: le.m.Quaternion[1],
          keyScaling: le.m.Qf[3]
        };
      let Ae = re.frame,
        we = Ke.frame;
      if (Me.range) {
        const ee = ae.getRange(Me.range);
        ee && (Ae = ee.from, we = ee.to)
      } else Ae = Me.fromFrame ?? Ae, we = Me.toFrame ?? we;
      Ae !== re.frame && (Ye = ae.createKeyForFrame(Ae)), we !== Ke.frame && (oe = ae.createKeyForFrame(we));
      const fe = ae.getKeys();
      if (1 === fe.length) {
        const ee = ae._getKeyValue(fe[0].value);
        ie.referenceValue = ee.clone ? ee.clone() : ee
      } else if (ne <= re.frame) {
        const ee = ae._getKeyValue(re.value);
        ie.referenceValue = ee.clone ? ee.clone() : ee
      } else if (ne >= Ke.frame) {
        const ee = ae._getKeyValue(Ke.value);
        ie.referenceValue = ee.clone ? ee.clone() : ee
      } else {
        me.key = 0;
        const ee = ae._interpolate(ne, me);
        ie.referenceValue = ee.clone ? ee.clone() : ee
      }
      ae.dataType === pe.ANIMATIONTYPE_QUATERNION ? ie.referenceValue.normalize().conjugateInPlace() : ae.dataType === pe.ANIMATIONTYPE_MATRIX && (ie.referenceValue.decompose(ie.referenceScaling, ie.referenceQuaternion, ie.referencePosition), ie.referenceQuaternion.normalize().conjugateInPlace());
      let Ne = Number.MAX_VALUE;
      const Pe = Me.clipKeys ? [] : null;
      for (let me = Ye; me <= oe; me++) {
        let ee = fe[me];
        if ((Pe || Me.cloneOriginalAnimation) && (ee = {
            frame: ee.frame,
            value: ee.value.clone ? ee.value.clone() : ee.value,
            inTangent: ee.inTangent,
            outTangent: ee.outTangent,
            interpolation: ee.interpolation,
            lockedTangent: ee.lockedTangent,
            easingFunction: ee.easingFunction
          }, Pe && (Ne === Number.MAX_VALUE && (Ne = ee.frame), ee.frame -= Ne, Pe.push(ee))), !me || ae.dataType === pe.ANIMATIONTYPE_FLOAT || ee.value !== re.value) switch (ae.dataType) {
          case pe.ANIMATIONTYPE_MATRIX:
            ee.value.decompose(ie.keyScaling, ie.keyQuaternion, ie.keyPosition), ie.keyPosition.Zre(ie.referencePosition), ie.keyScaling.divideInPlace(ie.referenceScaling), ie.referenceQuaternion.multiplyToRef(ie.keyQuaternion, ie.keyQuaternion), le.b.ComposeToRef(ie.keyScaling, ie.keyQuaternion, ie.keyPosition, ee.value);
            break;
          case pe.ANIMATIONTYPE_QUATERNION:
            ie.referenceValue.multiplyToRef(ee.value, ee.value);
            break;
          case pe.ANIMATIONTYPE_VECTOR2:
          case pe.ANIMATIONTYPE_VECTOR3:
          case pe.ANIMATIONTYPE_COLOR3:
          case pe.ANIMATIONTYPE_COLOR4:
            ee.value.subtractToRef(ie.referenceValue, ee.value);
            break;
          case pe.ANIMATIONTYPE_SIZE:
            ee.value.width -= ie.referenceValue.width, ee.value.height -= ie.referenceValue.height;
            break;
          default:
            ee.value -= ie.referenceValue
        }
      }
      return Pe && ae.setKeys(Pe, !0), ae
    }

    function ve(ee, Qe, je, le) {
      const Me = new pe(ee + "Animation", ee, je, Qe, pe.ANIMATIONLOOPMODE_CONSTANT);
      return Me.setEasingFunction(le), Me
    }

    function Se(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
      const Ke = pe._PrepareAnimation(ee, je, le, Me, ae, Re, ne, Ye);
      return Ke ? (Qe.yE && (oe = Qe.yE()), oe ? oe.beginDirectAnimation(Qe, [Ke], 0, Me, Ke.ge !== pe.ANIMATIONLOOPMODE_CONSTANT, 1, re) : null) : null
    }

    function he(ee, Qe, je, le, Me, ae, Re, ne, Ye, re, oe) {
      const Ke = pe._PrepareAnimation(ee, le, Me, ae, Re, ne, Ye, re);
      if (!Ke) return null;
      return Qe.yE().beginDirectHierarchyAnimation(Qe, je, [Ke], 0, ae, 1 === Ke.ge, 1, oe)
    }

    function Ge(ee, Qe, je, le, Me, ae, Re, ne, Ye, re) {
      const oe = pe._PrepareAnimation(ee, je, le, Me, ae, Re, ne, Ye);
      return oe ? (Qe.animations.push(oe), Qe.yE().beginAnimation(Qe, 0, Me, 1 === oe.ge, 1, re)) : null
    }

    function Fe(ee, Qe, je, le, Me, ae, Re) {
      let ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Ye = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        re = arguments.length > 9 ? arguments[9] : void 0;
      if (Re <= 0) return je[ee] = Qe, ne && ne(), null;
      const oe = Me * (Re / 1e3);
      ae.setKeys(re ?? [{
        frame: 0,
        value: je[ee].clone ? je[ee].clone() : je[ee]
      }, {
        frame: oe,
        value: Qe
      }]), je.animations || (je.animations = []), je.animations.push(ae);
      return le.beginAnimation(je, 0, oe, !1, 1, ne ?? void 0, void 0, Ye)
    }

    function ge(ee, Qe) {
      oe.c.AppendSerializedAnimations(ee, Qe)
    }

    function te(ee) {
      const Qe = new pe(ee.name, ee.property, ee.framePerSecond, ee.dataType, ee.loopBehavior),
        je = ee.dataType,
        ae = [];
      let Re, ne;
      for (ee.enableBlending && (Qe.enableBlending = ee.enableBlending), ee.blendingSpeed && (Qe.blendingSpeed = ee.blendingSpeed), ne = 0; ne < ee.keys.length; ne++) {
        const Qe = ee.keys[ne];
        let Ye, re, oe;
        switch (je) {
          case pe.ANIMATIONTYPE_FLOAT:
            Re = Qe.values[0], Qe.values.length >= 2 && (Ye = Qe.values[1]), Qe.values.length >= 3 && (re = Qe.values[2]), Qe.values.length >= 4 && (oe = Qe.values[3]);
            break;
          case pe.ANIMATIONTYPE_QUATERNION:
            if (Re = le.f.FromArray(Qe.values), Qe.values.length >= 8) {
              const ee = le.f.FromArray(Qe.values.slice(4, 8));
              ee.equals(le.f.Zero()) || (Ye = ee)
            }
            if (Qe.values.length >= 12) {
              const ee = le.f.FromArray(Qe.values.slice(8, 12));
              ee.equals(le.f.Zero()) || (re = ee)
            }
            Qe.values.length >= 13 && (oe = Qe.values[12]);
            break;
          case pe.ANIMATIONTYPE_MATRIX:
            Re = le.b.FromArray(Qe.values), Qe.values.length >= 17 && (oe = Qe.values[16]);
            break;
          case pe.ANIMATIONTYPE_COLOR3:
            Re = Me.d.FromArray(Qe.values), Qe.values[3] && (Ye = Me.d.FromArray(Qe.values[3])), Qe.values[4] && (re = Me.d.FromArray(Qe.values[4])), Qe.values[5] && (oe = Qe.values[5]);
            break;
          case pe.ANIMATIONTYPE_COLOR4:
            Re = Me.h.FromArray(Qe.values), Qe.values[4] && (Ye = Me.h.FromArray(Qe.values[4])), Qe.values[5] && (re = Me.h.FromArray(Qe.values[5])), Qe.values[6] && (oe = Qe.values[6]);
            break;
          case pe.ANIMATIONTYPE_VECTOR3:
          default:
            Re = le.q.FromArray(Qe.values), Qe.values[3] && (Ye = le.q.FromArray(Qe.values[3])), Qe.values[4] && (re = le.q.FromArray(Qe.values[4])), Qe.values[5] && (oe = Qe.values[5])
        }
        const Ke = {};
        Ke.frame = Qe.frame, Ke.value = Re, void 0 != Ye && (Ke.inTangent = Ye), void 0 != re && (Ke.outTangent = re), void 0 != oe && (Ke.interpolation = oe), ae.push(Ke)
      }
      if (Qe.setKeys(ae), ee.tN)
        for (ne = 0; ne < ee.tN.length; ne++) Re = ee.tN[ne], Qe.createRange(Re.name, Re.from, Re.to);
      return Qe
    }
    async function Be(ee, Qe) {
      return await new Promise(((je, le) => {
        const Me = new re.b;
        Me.addEventListener("readystatechange", (() => {
          if (4 == Me.readyState)
            if (200 == Me.status) {
              let Qe = JSON.parse(Me.responseText);
              if (Qe.animations && (Qe = Qe.animations), Qe.length) {
                const ee = [];
                for (const je of Qe) ee.push(te(je));
                je(ee)
              } else {
                const le = te(Qe);
                ee && (le.name = ee), je(le)
              }
            } else le("Unable to load the animation")
        })), Me.open("GET", Qe), Me.send()
      }))
    }
    async function ze(ee) {
      const Qe = this?.SnippetUrl ?? pe.SnippetUrl;
      return await new Promise(((je, le) => {
        const Me = new re.b;
        Me.addEventListener("readystatechange", (() => {
          if (4 == Me.readyState)
            if (200 == Me.status) {
              const Qe = JSON.parse(JSON.parse(Me.responseText).jsonPayload);
              if (Qe.animations) {
                const le = JSON.parse(Qe.animations),
                  Me = [];
                for (const Qe of le.animations) {
                  const je = te(Qe);
                  je.snippetId = ee, Me.push(je)
                }
                je(Me)
              } else {
                const le = te(JSON.parse(Qe.animation));
                le.snippetId = ee, je(le)
              }
            } else le("Unable to load the snippet " + ee)
        })), Me.open("GET", Qe + "/" + ee.replace(/#/g, "/")), Me.send()
      }))
    }
    pe._UniqueIdGenerator = 0, pe.AllowMatricesInterpolation = !1, pe.AllowMatrixDecomposeForInterpolation = !0, pe.InheritOriginalValueFromActiveAnimations = !1, pe.SnippetUrl = "https://snippet.babylonjs.com", pe.ANIMATIONTYPE_FLOAT = 0, pe.ANIMATIONTYPE_VECTOR3 = 1, pe.ANIMATIONTYPE_QUATERNION = 2, pe.ANIMATIONTYPE_MATRIX = 3, pe.ANIMATIONTYPE_COLOR3 = 4, pe.ANIMATIONTYPE_COLOR4 = 7, pe.ANIMATIONTYPE_VECTOR2 = 5, pe.ANIMATIONTYPE_SIZE = 6, pe.ANIMATIONLOOPMODE_RELATIVE = 0, pe.ANIMATIONLOOPMODE_CYCLE = 1, pe.ANIMATIONLOOPMODE_CONSTANT = 2, pe.ANIMATIONLOOPMODE_YOYO = 4, pe.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const Le = ze;
    let Te = !1;

    function Ue() {
      Te || (Te = !0, pe.Parse = te, pe.ParseFromFileAsync = Be, pe.ParseFromSnippetAsync = ze, pe.CreateFromSnippetAsync = Le, pe.CreateAnimation = ve, pe.CreateAndStartAnimation = Se, pe.CreateAndStartHierarchyAnimation = he, pe.CreateMergeAndStartAnimation = Ge, pe.MakeAnimationAdditive = ce, pe.TransitionTo = Fe, pe.AppendSerializedAnimations = ge, (0, Ke.e)("BABYLON.Animation", pe), ne.b._AnimationRangeFactory = (ee, Qe, je) => new Re.e(ee, Qe, je))
    }
  },
  45518: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le
    });
    class le {
      constructor(ee, Qe, je) {
        this.name = ee, this.from = Qe, this.to = je
      }
      clone() {
        return new le(this.name, this.from, this.to)
      }
    }
  },
  45576: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le.e,
      d: () => le.m
    });
    var le = je(44558);
    (0, le.i)()
  },
  45554: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le.d
    });
    var le = je(44912);
    (0, le.b)()
  },
  45533: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le.d
    });
    var le = je(44902);
    (0, le.f)()
  },
  45580: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le.b
    });
    var le = je(44840);
    (0, le.e)()
  },
  45523: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le.h
    });
    var le = je(44883);
    (0, le.e)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);