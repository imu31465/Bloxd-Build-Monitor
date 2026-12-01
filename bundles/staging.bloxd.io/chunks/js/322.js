export const id = 322;
export const ids = [322];
export const modules = {
  43898: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ze,
      h: () => Xe,
      j: () => Oe,
      k: () => Re,
      o: () => ke,
      q: () => me,
      t: () => de,
      v: () => ie
    });
    var Be = Pe(39549),
      fe = Pe(39674),
      Ee = Pe(39582),
      Ne = Pe(43901),
      Qe = Pe(43225),
      Fe = Pe(43028),
      ge = Pe(43062),
      Ue = Pe(43032),
      Ke = Pe(39593);
    const ke = Object.freeze(new Be.g(0, 0, 0, 0)),
      ie = Object.freeze(Be.v.Zero()),
      de = Object.freeze(Be.s.Zero()),
      me = Object.freeze(Fe.b.Zero()),
      Oe = Object.freeze(fe.b.Black()),
      Re = Object.freeze(new fe.c(0, 0, 0, 0)),
      ue = {
        key: 0,
        repeatCount: 0,
        jE: 2
      };
    class Ze {
      static _PrepareAnimation(ee, Me, Pe, Ee, Ne, Qe, ge, Ue) {
        let Ke;
        if (!isNaN(parseFloat(Ne)) && isFinite(Ne) ? Ke = Ze.ANIMATIONTYPE_FLOAT : Ne instanceof Be.g ? Ke = Ze.ANIMATIONTYPE_QUATERNION : Ne instanceof Be.v ? Ke = Ze.ANIMATIONTYPE_VECTOR3 : Ne instanceof Be.s ? Ke = Ze.ANIMATIONTYPE_VECTOR2 : Ne instanceof fe.b ? Ke = Ze.ANIMATIONTYPE_COLOR3 : Ne instanceof fe.c ? Ke = Ze.ANIMATIONTYPE_COLOR4 : Ne instanceof Fe.b && (Ke = Ze.ANIMATIONTYPE_SIZE), void 0 == Ke) return null;
        const ke = new Ze(ee, Me, Pe, Ke, ge),
          ie = [{
            frame: 0,
            value: Ne
          }, {
            frame: Ee,
            value: Qe
          }];
        return ke.setKeys(ie), void 0 !== Ue && ke.setEasingFunction(Ue), ke
      }
      get runtimeAnimations() {
        return this._runtimeAnimations
      }
      get hasRunningRuntimeAnimations() {
        for (const ee of this._runtimeAnimations)
          if (!ee.isStopped()) return !0;
        return !1
      }
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.name = ee, this.targetProperty = Me, this.framePerSecond = Pe, this.dataType = Be, this.jE = fe, this.enableBlending = Ee, this._easingFunction = null, this._runtimeAnimations = new Array, this._events = new Array, this.blendingSpeed = .01, this._ranges = {}, this._coreAnimation = null, this.targetPropertyPath = Me.split("."), this.dataType = Be, this.jE = void 0 === fe ? Ze.ANIMATIONLOOPMODE_CYCLE : fe, this.uniqueId = Ze._UniqueIdGenerator++
      }
      toString(ee) {
        let Me = "Name: " + this.name + ", property: " + this.targetProperty;
        if (Me += ", datatype: " + ["Float", "qd", "Quaternion", "Matrix", "Color3", "Vector2"][this.dataType], Me += ", nKeys: " + (this._keys ? this._keys.length : "none"), Me += ", nRanges: " + (this._ranges ? Object.keys(this._ranges).length : "none"), ee) {
          Me += ", Ranges: {";
          let ee = !0;
          for (const Pe in this._ranges) ee || (Me += ", "), ee = !1, Me += Pe;
          Me += "}"
        }
        return Me
      }
      addEvent(ee) {
        this._events.push(ee), this._events.sort(((ee, Me) => ee.frame - Me.frame))
      }
      removeEvents(ee) {
        for (let Me = 0; Me < this._events.length; Me++) this._events[Me].frame === ee && (this._events.splice(Me, 1), Me--)
      }
      getEvents() {
        return this._events
      }
      createRange(ee, Me, Pe) {
        this._ranges[ee] || (this._ranges[ee] = new Ne.e(ee, Me, Pe))
      }
      deleteRange(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Pe = this._ranges[ee];
        if (Pe) {
          if (Me) {
            const ee = Pe.from,
              Me = Pe.to;
            for (let Pe = this._keys.length - 1; Pe >= 0; Pe--) this._keys[Pe].frame >= ee && this._keys[Pe].frame <= Me && this._keys.splice(Pe, 1)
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
        for (let Me = 0, Pe = this._keys.length; Me < Pe; Me++) ee < this._keys[Me].frame && (ee = this._keys[Me].frame);
        return ee
      }
      getEasingFunction() {
        return this._easingFunction
      }
      setEasingFunction(ee) {
        this._easingFunction = ee
      }
      floatInterpolateFunction(ee, Me, Pe) {
        return (0, Ee.Lerp)(ee, Me, Pe)
      }
      floatInterpolateFunctionWithTangents(ee, Me, Pe, Be, fe) {
        return (0, Ee.Hermite)(ee, Me, Pe, Be, fe)
      }
      quaternionInterpolateFunction(ee, Me, Pe) {
        return Be.g.Slerp(ee, Me, Pe)
      }
      quaternionInterpolateFunctionWithTangents(ee, Me, Pe, fe, Ee) {
        return Be.g.Hermite(ee, Me, Pe, fe, Ee).normalize()
      }
      vector3InterpolateFunction(ee, Me, Pe) {
        return Be.v.Lerp(ee, Me, Pe)
      }
      vector3InterpolateFunctionWithTangents(ee, Me, Pe, fe, Ee) {
        return Be.v.Hermite(ee, Me, Pe, fe, Ee)
      }
      vector2InterpolateFunction(ee, Me, Pe) {
        return Be.s.Lerp(ee, Me, Pe)
      }
      vector2InterpolateFunctionWithTangents(ee, Me, Pe, fe, Ee) {
        return Be.s.Hermite(ee, Me, Pe, fe, Ee)
      }
      sizeInterpolateFunction(ee, Me, Pe) {
        return Fe.b.Lerp(ee, Me, Pe)
      }
      color3InterpolateFunction(ee, Me, Pe) {
        return fe.b.Lerp(ee, Me, Pe)
      }
      color3InterpolateFunctionWithTangents(ee, Me, Pe, Be, Ee) {
        return fe.b.Hermite(ee, Me, Pe, Be, Ee)
      }
      color4InterpolateFunction(ee, Me, Pe) {
        return fe.c.Lerp(ee, Me, Pe)
      }
      color4InterpolateFunctionWithTangents(ee, Me, Pe, Be, Ee) {
        return fe.c.Hermite(ee, Me, Pe, Be, Ee)
      }
      _getKeyValue(ee) {
        return "function" === typeof ee ? ee() : ee
      }
      evaluate(ee) {
        return ue.key = 0, this._interpolate(ee, ue)
      }
      _interpolate(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (Me.jE === Ze.ANIMATIONLOOPMODE_CONSTANT && Me.repeatCount > 0) return Me.highLimitValue.clone ? Me.highLimitValue.clone() : Me.highLimitValue;
        const Be = this._keys;
        let fe;
        if (this._coreAnimation) fe = this._coreAnimation._key;
        else {
          const Ee = Be.length;
          for (fe = Me.key; fe >= 0 && ee < Be[fe].frame;) --fe;
          for (; fe + 1 <= Ee - 1 && ee >= Be[fe + 1].frame;) ++fe;
          if (Me.key = fe, fe < 0) return Pe ? void 0 : this._getKeyValue(Be[0].value);
          if (fe + 1 > Ee - 1) return Pe ? void 0 : this._getKeyValue(Be[Ee - 1].value);
          this._key = fe
        }
        const Ee = Be[fe],
          Ne = Be[fe + 1];
        if (Pe && (ee === Ee.frame || ee === Ne.frame)) return;
        const Qe = this._getKeyValue(Ee.value),
          Fe = this._getKeyValue(Ne.value);
        if (1 === Ee.interpolation) return Ne.frame > ee ? Qe : Fe;
        const ge = void 0 !== Ee.outTangent && void 0 !== Ne.inTangent,
          Ue = Ne.frame - Ee.frame;
        let Ke = (ee - Ee.frame) / Ue;
        const ue = Ee.easingFunction || this.getEasingFunction();
        switch (ue && (Ke = ue.ease(Ke)), this.dataType) {
          case Ze.ANIMATIONTYPE_FLOAT: {
            const ee = ge ? this.floatInterpolateFunctionWithTangents(Qe, Ee.outTangent * Ue, Fe, Ne.inTangent * Ue, Ke) : this.floatInterpolateFunction(Qe, Fe, Ke);
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return (Me.offsetValue ?? 0) * Me.repeatCount + ee
            }
            break
          }
          case Ze.ANIMATIONTYPE_QUATERNION: {
            const ee = ge ? this.quaternionInterpolateFunctionWithTangents(Qe, Ee.outTangent.scale(Ue), Fe, Ne.inTangent.scale(Ue), Ke) : this.quaternionInterpolateFunction(Qe, Fe, Ke);
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.addInPlace((Me.offsetValue || ke).scale(Me.repeatCount))
            }
            return ee
          }
          case Ze.ANIMATIONTYPE_VECTOR3: {
            const ee = ge ? this.vector3InterpolateFunctionWithTangents(Qe, Ee.outTangent.scale(Ue), Fe, Ne.inTangent.scale(Ue), Ke) : this.vector3InterpolateFunction(Qe, Fe, Ke);
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Me.offsetValue || ie).scale(Me.repeatCount))
            }
            break
          }
          case Ze.ANIMATIONTYPE_VECTOR2: {
            const ee = ge ? this.vector2InterpolateFunctionWithTangents(Qe, Ee.outTangent.scale(Ue), Fe, Ne.inTangent.scale(Ue), Ke) : this.vector2InterpolateFunction(Qe, Fe, Ke);
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Me.offsetValue || de).scale(Me.repeatCount))
            }
            break
          }
          case Ze.ANIMATIONTYPE_SIZE:
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return this.sizeInterpolateFunction(Qe, Fe, Ke);
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return this.sizeInterpolateFunction(Qe, Fe, Ke).add((Me.offsetValue || me).scale(Me.repeatCount))
            }
            break;
          case Ze.ANIMATIONTYPE_COLOR3: {
            const ee = ge ? this.color3InterpolateFunctionWithTangents(Qe, Ee.outTangent.scale(Ue), Fe, Ne.inTangent.scale(Ue), Ke) : this.color3InterpolateFunction(Qe, Fe, Ke);
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Me.offsetValue || Oe).scale(Me.repeatCount))
            }
            break
          }
          case Ze.ANIMATIONTYPE_COLOR4: {
            const ee = ge ? this.color4InterpolateFunctionWithTangents(Qe, Ee.outTangent.scale(Ue), Fe, Ne.inTangent.scale(Ue), Ke) : this.color4InterpolateFunction(Qe, Fe, Ke);
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return ee;
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return ee.add((Me.offsetValue || Re).scale(Me.repeatCount))
            }
            break
          }
          case Ze.ANIMATIONTYPE_MATRIX:
            switch (Me.jE) {
              case Ze.ANIMATIONLOOPMODE_CYCLE:
              case Ze.ANIMATIONLOOPMODE_CONSTANT:
              case Ze.ANIMATIONLOOPMODE_YOYO:
                return Ze.AllowMatricesInterpolation ? this.matrixInterpolateFunction(Qe, Fe, Ke, Me.workValue) : Qe;
              case Ze.ANIMATIONLOOPMODE_RELATIVE:
              case Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
                return Qe
            }
        }
        return 0
      }
      matrixInterpolateFunction(ee, Me, Pe, fe) {
        return Ze.AllowMatrixDecomposeForInterpolation ? fe ? (Be.e.DecomposeLerpToRef(ee, Me, Pe, fe), fe) : Be.e.DecomposeLerp(ee, Me, Pe) : fe ? (Be.e.LerpToRef(ee, Me, Pe, fe), fe) : Be.e.Lerp(ee, Me, Pe)
      }
      clone() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = new Ze(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.jE);
        if (Me.enableBlending = this.enableBlending, Me.blendingSpeed = this.blendingSpeed, this._keys && Me.setKeys(this._keys, !1, ee), this._ranges) {
          Me._ranges = {};
          for (const ee in this._ranges) {
            const Pe = this._ranges[ee];
            Pe && (Me._ranges[ee] = Pe.clone())
          }
        }
        return Me
      }
      setKeys(ee) {
        let Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) this._keys = ee;
        else if (this._keys = ee.slice(0), Me)
          for (let Pe = 0; Pe < this._keys.length; Pe++) {
            const ee = this._keys[Pe];
            this._keys[Pe] = {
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
        ue.key = 0;
        const Me = this._interpolate(ee, ue, !0);
        if (!Me) return this._keys[ue.key].frame === ee ? ue.key : ue.key + 1;
        const Pe = {
          frame: ee,
          value: Me.clone ? Me.clone() : Me
        };
        return this._keys.splice(ue.key + 1, 0, Pe), ue.key + 1
      }
      serialize() {
        const ee = {};
        ee.name = this.name, ee.property = this.targetProperty, ee.framePerSecond = this.framePerSecond, ee.dataType = this.dataType, ee.loopBehavior = this.jE, ee.enableBlending = this.enableBlending, ee.blendingSpeed = this.blendingSpeed;
        const Me = this.dataType;
        ee.keys = [];
        const Pe = this.getKeys();
        for (let Be = 0; Be < Pe.length; Be++) {
          const fe = Pe[Be],
            Ee = {};
          switch (Ee.frame = fe.frame, Me) {
            case Ze.ANIMATIONTYPE_FLOAT:
              Ee.values = [fe.value], void 0 !== fe.inTangent && Ee.values.push(fe.inTangent), void 0 !== fe.outTangent && (void 0 === fe.inTangent && Ee.values.push(void 0), Ee.values.push(fe.outTangent)), void 0 !== fe.interpolation && (void 0 === fe.inTangent && Ee.values.push(void 0), void 0 === fe.outTangent && Ee.values.push(void 0), Ee.values.push(fe.interpolation));
              break;
            case Ze.ANIMATIONTYPE_QUATERNION:
            case Ze.ANIMATIONTYPE_MATRIX:
            case Ze.ANIMATIONTYPE_VECTOR3:
            case Ze.ANIMATIONTYPE_COLOR3:
            case Ze.ANIMATIONTYPE_COLOR4:
              Ee.values = fe.value.GEe(), void 0 != fe.inTangent && Ee.values.push(fe.inTangent.GEe()), void 0 != fe.outTangent && (void 0 === fe.inTangent && Ee.values.push(void 0), Ee.values.push(fe.outTangent.GEe())), void 0 !== fe.interpolation && (void 0 === fe.inTangent && Ee.values.push(void 0), void 0 === fe.outTangent && Ee.values.push(void 0), Ee.values.push(fe.interpolation))
          }
          ee.keys.push(Ee)
        }
        ee.OO = [];
        for (const Be in this._ranges) {
          const Me = this._ranges[Be];
          if (!Me) continue;
          const Pe = {};
          Pe.name = Be, Pe.from = Me.from, Pe.to = Me.to, ee.OO.push(Pe)
        }
        return ee
      }
      static _UniversalLerp(ee, Me, Pe) {
        const Be = ee.constructor;
        return Be.Lerp ? Be.Lerp(ee, Me, Pe) : Be.Slerp ? Be.Slerp(ee, Me, Pe) : ee.toFixed ? ee * (1 - Pe) + Pe * Me : Me
      }
    }

    function Se(ee, Me, Pe) {
      let fe;
      fe = "object" === typeof Me ? Me : {
        referenceFrame: Me ?? 0,
        range: Pe,
        cloneOriginalAnimation: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        clonedAnimationName: arguments.length > 4 ? arguments[4] : void 0
      };
      let Ee = ee;
      fe.cloneOriginalAnimation && (Ee = ee.clone(), Ee.name = fe.clonedAnimationName || Ee.name);
      const Ne = Ee.getKeys();
      if (!Ne.length) return Ee;
      const Qe = fe.referenceFrame && fe.referenceFrame >= 0 ? fe.referenceFrame : 0;
      let Fe = 0;
      const ge = Ne[0];
      let Ue = Ne.length - 1;
      const Ke = Ne[Ue],
        ke = {
          referenceValue: ge.value,
          referencePosition: Be.o.qd[0],
          referenceQuaternion: Be.o.Quaternion[0],
          referenceScaling: Be.o.qd[1],
          keyPosition: Be.o.qd[2],
          keyQuaternion: Be.o.Quaternion[1],
          keyScaling: Be.o.qd[3]
        };
      let ie = ge.frame,
        de = Ke.frame;
      if (fe.range) {
        const ee = Ee.getRange(fe.range);
        ee && (ie = ee.from, de = ee.to)
      } else ie = fe.fromFrame ?? ie, de = fe.toFrame ?? de;
      ie !== ge.frame && (Fe = Ee.createKeyForFrame(ie)), de !== Ke.frame && (Ue = Ee.createKeyForFrame(de));
      const me = Ee.getKeys();
      if (1 === me.length) {
        const ee = Ee._getKeyValue(me[0].value);
        ke.referenceValue = ee.clone ? ee.clone() : ee
      } else if (Qe <= ge.frame) {
        const ee = Ee._getKeyValue(ge.value);
        ke.referenceValue = ee.clone ? ee.clone() : ee
      } else if (Qe >= Ke.frame) {
        const ee = Ee._getKeyValue(Ke.value);
        ke.referenceValue = ee.clone ? ee.clone() : ee
      } else {
        ue.key = 0;
        const ee = Ee._interpolate(Qe, ue);
        ke.referenceValue = ee.clone ? ee.clone() : ee
      }
      Ee.dataType === Ze.ANIMATIONTYPE_QUATERNION ? ke.referenceValue.normalize().conjugateInPlace() : Ee.dataType === Ze.ANIMATIONTYPE_MATRIX && (ke.referenceValue.decompose(ke.referenceScaling, ke.referenceQuaternion, ke.referencePosition), ke.referenceQuaternion.normalize().conjugateInPlace());
      let Oe = Number.MAX_VALUE;
      const Re = fe.clipKeys ? [] : null;
      for (let ue = Fe; ue <= Ue; ue++) {
        let ee = me[ue];
        if ((Re || fe.cloneOriginalAnimation) && (ee = {
            frame: ee.frame,
            value: ee.value.clone ? ee.value.clone() : ee.value,
            inTangent: ee.inTangent,
            outTangent: ee.outTangent,
            interpolation: ee.interpolation,
            lockedTangent: ee.lockedTangent,
            easingFunction: ee.easingFunction
          }, Re && (Oe === Number.MAX_VALUE && (Oe = ee.frame), ee.frame -= Oe, Re.push(ee))), !ue || Ee.dataType === Ze.ANIMATIONTYPE_FLOAT || ee.value !== ge.value) switch (Ee.dataType) {
          case Ze.ANIMATIONTYPE_MATRIX:
            ee.value.decompose(ke.keyScaling, ke.keyQuaternion, ke.keyPosition), ke.keyPosition.wFe(ke.referencePosition), ke.keyScaling.divideInPlace(ke.referenceScaling), ke.referenceQuaternion.multiplyToRef(ke.keyQuaternion, ke.keyQuaternion), Be.e.ComposeToRef(ke.keyScaling, ke.keyQuaternion, ke.keyPosition, ee.value);
            break;
          case Ze.ANIMATIONTYPE_QUATERNION:
            ke.referenceValue.multiplyToRef(ee.value, ee.value);
            break;
          case Ze.ANIMATIONTYPE_VECTOR2:
          case Ze.ANIMATIONTYPE_VECTOR3:
          case Ze.ANIMATIONTYPE_COLOR3:
          case Ze.ANIMATIONTYPE_COLOR4:
            ee.value.subtractToRef(ke.referenceValue, ee.value);
            break;
          case Ze.ANIMATIONTYPE_SIZE:
            ee.value.width -= ke.referenceValue.width, ee.value.height -= ke.referenceValue.height;
            break;
          default:
            ee.value -= ke.referenceValue
        }
      }
      return Re && Ee.setKeys(Re, !0), Ee
    }

    function re(ee, Me, Pe, Be) {
      const fe = new Ze(ee + "Animation", ee, Pe, Me, Ze.ANIMATIONLOOPMODE_CONSTANT);
      return fe.setEasingFunction(Be), fe
    }

    function Ie(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
      const Ke = Ze._PrepareAnimation(ee, Pe, Be, fe, Ee, Ne, Qe, Fe);
      return Ke ? (Me.oW && (Ue = Me.oW()), Ue ? Ue.beginDirectAnimation(Me, [Ke], 0, fe, Ke.jE !== Ze.ANIMATIONLOOPMODE_CONSTANT, 1, ge) : null) : null
    }

    function De(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
      const Ke = Ze._PrepareAnimation(ee, Be, fe, Ee, Ne, Qe, Fe, ge);
      if (!Ke) return null;
      return Me.oW().beginDirectHierarchyAnimation(Me, Pe, [Ke], 0, Ee, 1 === Ke.jE, 1, Ue)
    }

    function be(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
      const Ue = Ze._PrepareAnimation(ee, Pe, Be, fe, Ee, Ne, Qe, Fe);
      return Ue ? (Me.animations.push(Ue), Me.oW().beginAnimation(Me, 0, fe, 1 === Ue.jE, 1, ge)) : null
    }

    function ve(ee, Me, Pe, Be, fe, Ee, Ne) {
      let Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
        Fe = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
        ge = arguments.length > 9 ? arguments[9] : void 0;
      if (Ne <= 0) return Pe[ee] = Me, Qe && Qe(), null;
      const Ue = fe * (Ne / 1e3);
      Ee.setKeys(ge ?? [{
        frame: 0,
        value: Pe[ee].clone ? Pe[ee].clone() : Pe[ee]
      }, {
        frame: Ue,
        value: Me
      }]), Pe.animations || (Pe.animations = []), Pe.animations.push(Ee);
      return Be.beginAnimation(Pe, 0, Ue, !1, 1, Qe ?? void 0, void 0, Fe)
    }

    function ne(ee, Me) {
      Ue.e.AppendSerializedAnimations(ee, Me)
    }

    function Ae(ee) {
      const Me = new Ze(ee.name, ee.property, ee.framePerSecond, ee.dataType, ee.loopBehavior),
        Pe = ee.dataType,
        Ee = [];
      let Ne, Qe;
      for (ee.enableBlending && (Me.enableBlending = ee.enableBlending), ee.blendingSpeed && (Me.blendingSpeed = ee.blendingSpeed), Qe = 0; Qe < ee.keys.length; Qe++) {
        const Me = ee.keys[Qe];
        let Fe, ge, Ue;
        switch (Pe) {
          case Ze.ANIMATIONTYPE_FLOAT:
            Ne = Me.values[0], Me.values.length >= 2 && (Fe = Me.values[1]), Me.values.length >= 3 && (ge = Me.values[2]), Me.values.length >= 4 && (Ue = Me.values[3]);
            break;
          case Ze.ANIMATIONTYPE_QUATERNION:
            if (Ne = Be.g.FromArray(Me.values), Me.values.length >= 8) {
              const ee = Be.g.FromArray(Me.values.slice(4, 8));
              ee.equals(Be.g.Zero()) || (Fe = ee)
            }
            if (Me.values.length >= 12) {
              const ee = Be.g.FromArray(Me.values.slice(8, 12));
              ee.equals(Be.g.Zero()) || (ge = ee)
            }
            Me.values.length >= 13 && (Ue = Me.values[12]);
            break;
          case Ze.ANIMATIONTYPE_MATRIX:
            Ne = Be.e.FromArray(Me.values), Me.values.length >= 17 && (Ue = Me.values[16]);
            break;
          case Ze.ANIMATIONTYPE_COLOR3:
            Ne = fe.b.FromArray(Me.values), Me.values[3] && (Fe = fe.b.FromArray(Me.values[3])), Me.values[4] && (ge = fe.b.FromArray(Me.values[4])), Me.values[5] && (Ue = Me.values[5]);
            break;
          case Ze.ANIMATIONTYPE_COLOR4:
            Ne = fe.c.FromArray(Me.values), Me.values[4] && (Fe = fe.c.FromArray(Me.values[4])), Me.values[5] && (ge = fe.c.FromArray(Me.values[5])), Me.values[6] && (Ue = Me.values[6]);
            break;
          case Ze.ANIMATIONTYPE_VECTOR3:
          default:
            Ne = Be.v.FromArray(Me.values), Me.values[3] && (Fe = Be.v.FromArray(Me.values[3])), Me.values[4] && (ge = Be.v.FromArray(Me.values[4])), Me.values[5] && (Ue = Me.values[5])
        }
        const Ke = {};
        Ke.frame = Me.frame, Ke.value = Ne, void 0 != Fe && (Ke.inTangent = Fe), void 0 != ge && (Ke.outTangent = ge), void 0 != Ue && (Ke.interpolation = Ue), Ee.push(Ke)
      }
      if (Me.setKeys(Ee), ee.OO)
        for (Qe = 0; Qe < ee.OO.length; Qe++) Ne = ee.OO[Qe], Me.createRange(Ne.name, Ne.from, Ne.to);
      return Me
    }
    async function ae(ee, Me) {
      return await new Promise(((Pe, Be) => {
        const fe = new ge.b;
        fe.addEventListener("readystatechange", (() => {
          if (4 == fe.readyState)
            if (200 == fe.status) {
              let Me = JSON.parse(fe.responseText);
              if (Me.animations && (Me = Me.animations), Me.length) {
                const ee = [];
                for (const Pe of Me) ee.push(Ae(Pe));
                Pe(ee)
              } else {
                const Be = Ae(Me);
                ee && (Be.name = ee), Pe(Be)
              }
            } else Be("Unable to load the animation")
        })), fe.open("GET", Me), fe.send()
      }))
    }
    async function oe(ee) {
      const Me = this?.SnippetUrl ?? Ze.SnippetUrl;
      return await new Promise(((Pe, Be) => {
        const fe = new ge.b;
        fe.addEventListener("readystatechange", (() => {
          if (4 == fe.readyState)
            if (200 == fe.status) {
              const Me = JSON.parse(JSON.parse(fe.responseText).jsonPayload);
              if (Me.animations) {
                const Be = JSON.parse(Me.animations),
                  fe = [];
                for (const Me of Be.animations) {
                  const Pe = Ae(Me);
                  Pe.snippetId = ee, fe.push(Pe)
                }
                Pe(fe)
              } else {
                const Be = Ae(JSON.parse(Me.animation));
                Be.snippetId = ee, Pe(Be)
              }
            } else Be("Unable to load the snippet " + ee)
        })), fe.open("GET", Me + "/" + ee.replace(/#/g, "/")), fe.send()
      }))
    }
    Ze._UniqueIdGenerator = 0, Ze.AllowMatricesInterpolation = !1, Ze.AllowMatrixDecomposeForInterpolation = !0, Ze.InheritOriginalValueFromActiveAnimations = !1, Ze.SnippetUrl = "https://snippet.babylonjs.com", Ze.ANIMATIONTYPE_FLOAT = 0, Ze.ANIMATIONTYPE_VECTOR3 = 1, Ze.ANIMATIONTYPE_QUATERNION = 2, Ze.ANIMATIONTYPE_MATRIX = 3, Ze.ANIMATIONTYPE_COLOR3 = 4, Ze.ANIMATIONTYPE_COLOR4 = 7, Ze.ANIMATIONTYPE_VECTOR2 = 5, Ze.ANIMATIONTYPE_SIZE = 6, Ze.ANIMATIONLOOPMODE_RELATIVE = 0, Ze.ANIMATIONLOOPMODE_CYCLE = 1, Ze.ANIMATIONLOOPMODE_CONSTANT = 2, Ze.ANIMATIONLOOPMODE_YOYO = 4, Ze.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT = 5;
    const we = oe;
    let Je = !1;

    function Xe() {
      Je || (Je = !0, Ze.Parse = Ae, Ze.ParseFromFileAsync = ae, Ze.ParseFromSnippetAsync = oe, Ze.CreateFromSnippetAsync = we, Ze.CreateAnimation = re, Ze.CreateAndStartAnimation = Ie, Ze.CreateAndStartHierarchyAnimation = De, Ze.CreateMergeAndStartAnimation = be, Ze.MakeAnimationAdditive = Se, Ze.TransitionTo = ve, Ze.AppendSerializedAnimations = ne, (0, Ke.h)("BABYLON.Animation", Ze), Qe.c._AnimationRangeFactory = (ee, Me, Pe) => new Ne.e(ee, Me, Pe))
    }
  },
  43901: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be {
      constructor(ee, Me, Pe) {
        this.name = ee, this.from = Me, this.to = Pe
      }
      clone() {
        return new Be(this.name, this.from, this.to)
      }
    }
  },
  43950: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be.c,
      g: () => Be.k
    });
    var Be = Pe(43146);
    (0, Be.g)()
  },
  43932: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be.d
    });
    var Be = Pe(43489);
    (0, Be.c)()
  },
  43913: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be.d
    });
    var Be = Pe(43473);
    (0, Be.e)()
  },
  43953: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be.c
    });
    var Be = Pe(43411);
    (0, Be.f)()
  },
  43903: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be.e
    });
    var Be = Pe(43447);
    (0, Be.d)()
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);