export const id = 289;
export const ids = [289];
export const modules = {
  55281: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee
    });
    var Be = Pe(43112),
      fe = Pe(55290);
    class Ee {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = Pe, this.vFe = [], this._maxBlockCapacity = Me || 64, this._selectionContent = new Be.c(1024), this._creationFunc = ee
      }
      update(ee, Me, Pe) {
        fe.b._CreateBlocks(ee, Me, Pe, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      JEe(ee) {
        for (let Me = 0; Me < this.blocks.length; Me++) {
          this.blocks[Me].addEntry(ee)
        }
      }
      FY(ee) {
        for (let Me = 0; Me < this.blocks.length; Me++) {
          this.blocks[Me].removeEntry(ee)
        }
      }
      select(ee, Me) {
        this._selectionContent.reset();
        for (let Pe = 0; Pe < this.blocks.length; Pe++) {
          this.blocks[Pe].select(ee, this._selectionContent, Me)
        }
        return Me ? this._selectionContent.concat(this.vFe) : this._selectionContent.concatWithNoDuplicate(this.vFe), this._selectionContent
      }
      intersects(ee, Me, Pe) {
        this._selectionContent.reset();
        for (let Be = 0; Be < this.blocks.length; Be++) {
          this.blocks[Be].intersects(ee, Me, this._selectionContent, Pe)
        }
        return Pe ? this._selectionContent.concat(this.vFe) : this._selectionContent.concatWithNoDuplicate(this.vFe), this._selectionContent
      }
      intersectsRay(ee) {
        this._selectionContent.reset();
        for (let Me = 0; Me < this.blocks.length; Me++) {
          this.blocks[Me].intersectsRay(ee, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.vFe), this._selectionContent
      }
    }
    Ee.CreationFuncForMeshes = (ee, Me) => {
      const Pe = ee.TY();
      !ee.isBlocked && Pe.boundingBox.intersectsMinMax(Me.uFe, Me.RFe) && Me.entries.push(ee)
    }, Ee.CreationFuncForSubMeshes = (ee, Me) => {
      ee.TY().boundingBox.intersectsMinMax(Me.uFe, Me.RFe) && Me.entries.push(ee)
    }
  },
  55290: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(39549),
      fe = Pe(43311);
    class Ee {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.entries = [], this.nFe = new Array, this._capacity = Pe, this._depth = Be, this._maxDepth = fe, this._creationFunc = Ee, this._minPoint = ee, this._maxPoint = Me, this.nFe.push(ee.clone()), this.nFe.push(Me.clone()), this.nFe.push(ee.clone()), this.nFe[2].x = Me.x, this.nFe.push(ee.clone()), this.nFe[3].y = Me.y, this.nFe.push(ee.clone()), this.nFe[4].z = Me.z, this.nFe.push(Me.clone()), this.nFe[5].z = ee.z, this.nFe.push(Me.clone()), this.nFe[6].x = ee.x, this.nFe.push(Me.clone()), this.nFe[7].y = ee.y
      }
      get TK() {
        return this._capacity
      }
      get uFe() {
        return this._minPoint
      }
      get RFe() {
        return this._maxPoint
      }
      addEntry(ee) {
        if (this.blocks)
          for (let Me = 0; Me < this.blocks.length; Me++) {
            this.blocks[Me].addEntry(ee)
          } else this._creationFunc(ee, this), this.entries.length > this.TK && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ee) {
        if (this.blocks) {
          for (let Me = 0; Me < this.blocks.length; Me++) {
            this.blocks[Me].removeEntry(ee)
          }
          return
        }
        const Me = this.entries.indexOf(ee);
        Me > -1 && this.entries.splice(Me, 1)
      }
      addEntries(ee) {
        for (let Me = 0; Me < ee.length; Me++) {
          const Pe = ee[Me];
          this.addEntry(Pe)
        }
      }
      select(ee, Me, Pe) {
        if (fe.e.IsInFrustum(this.nFe, ee)) {
          if (this.blocks) {
            for (let Be = 0; Be < this.blocks.length; Be++) {
              this.blocks[Be].select(ee, Me, Pe)
            }
            return
          }
          Pe ? Me.concat(this.entries) : Me.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ee, Me, Pe, Be) {
        if (fe.e.IntersectsSphere(this._minPoint, this._maxPoint, ee, Me)) {
          if (this.blocks) {
            for (let fe = 0; fe < this.blocks.length; fe++) {
              this.blocks[fe].intersects(ee, Me, Pe, Be)
            }
            return
          }
          Be ? Pe.concat(this.entries) : Pe.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ee, Me) {
        if (ee.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let Pe = 0; Pe < this.blocks.length; Pe++) {
              this.blocks[Pe].intersectsRay(ee, Me)
            }
            return
          }
          Me.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        Ee._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ee, Me, Pe, fe, Ne, Qe, Fe, ge) {
        Fe.blocks = new Array;
        const Ue = new Be.v((Me.x - ee.x) / 2, (Me.y - ee.y) / 2, (Me.z - ee.z) / 2);
        for (let Be = 0; Be < 2; Be++)
          for (let Me = 0; Me < 2; Me++)
            for (let Ke = 0; Ke < 2; Ke++) {
              const ke = ee.add(Ue.multiplyByFloats(Be, Me, Ke)),
                ie = ee.add(Ue.multiplyByFloats(Be + 1, Me + 1, Ke + 1)),
                de = new Ee(ke, ie, fe, Ne + 1, Qe, ge);
              de.addEntries(Pe), Fe.blocks.push(de)
            }
      }
    }
  },
  55298: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue
    });
    var Be = Pe(43100),
      fe = Pe(39549),
      Ee = Pe(43445),
      Ne = Pe(55230),
      Qe = Pe(43174),
      Fe = Pe(39574),
      ge = Pe(55281);
    class Ue {
      constructor(ee) {
        this.name = Qe.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Ne.E(fe.v.Zero(), new fe.v(1, 1, 1)), (ee = ee || Fe.c.LastCreatedScene) && (this.PO = ee, this.PO.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.PO.getActiveSubMeshCandidates = ee => this.getActiveSubMeshCandidates(ee), this.PO.getCollidingSubMeshCandidates = (ee, Me) => this.getCollidingSubMeshCandidates(ee, Me), this.PO.getIntersectingSubMeshCandidates = (ee, Me) => this.getIntersectingSubMeshCandidates(ee, Me))
      }
      register() {
        this.PO.onMeshRemovedObservable.add((ee => {
          const Me = this.PO.selectionOctree;
          if (void 0 !== Me && null !== Me) {
            const Pe = Me.vFe.indexOf(ee); - 1 !== Pe && Me.vFe.splice(Pe, 1)
          }
        })), this.PO.onMeshImportedObservable.add((ee => {
          const Me = this.PO.selectionOctree;
          void 0 !== Me && null !== Me && Me.JEe(ee)
        }))
      }
      getActiveMeshCandidates() {
        return this.PO.XFe?.select(this.PO.frustumPlanes) || this.PO._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ee) {
        if (ee._submeshesOctree && ee.useOctreeForRenderingSelection) {
          return ee._submeshesOctree.select(this.PO.frustumPlanes)
        }
        return this.PO._getDefaultSubMeshCandidates(ee)
      }
      getIntersectingSubMeshCandidates(ee, Me) {
        if (ee._submeshesOctree && ee.useOctreeForPicking) {
          Ne.E.TransformToRef(Me, ee.getWorldMatrix(), this._tempRay);
          return ee._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.PO._getDefaultSubMeshCandidates(ee)
      }
      getCollidingSubMeshCandidates(ee, Me) {
        if (ee._submeshesOctree && ee.useOctreeForCollisions) {
          const Pe = Me._velocityWorldLength + Math.max(Me._radius.x, Me._radius.y, Me._radius.z);
          return ee._submeshesOctree.intersects(Me._basePointWorld, Pe)
        }
        return this.PO._getDefaultSubMeshCandidates(ee)
      }
      rebuild() {}
      dispose() {}
    }
    let Ke = !1;
    Ke || (Ke = !0, Be.d.prototype.createOrUpdateSelectionOctree = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        Pe = this._getComponent(Qe.d.NAME_OCTREE);
      Pe || (Pe = new Ue(this), this.kEe(Pe)), this.XFe || (this.XFe = new ge.e(ge.e.CreationFuncForMeshes, ee, Me));
      const Be = this.getWorldExtends();
      return this.XFe.update(Be.min, Be.max, this.meshes), this.XFe
    }, Object.defineProperty(Be.d.prototype, "selectionOctree", {
      get: function() {
        return this.XFe
      },
      enumerable: !0,
      configurable: !0
    }), Ee.c.prototype.createOrUpdateSubmeshesOctree = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Pe = this.oW();
      let Be = Pe._getComponent(Qe.d.NAME_OCTREE);
      Be || (Be = new Ue(Pe), Pe.kEe(Be)), this._submeshesOctree || (this._submeshesOctree = new ge.e(ge.e.CreationFuncForSubMeshes, ee, Me)), this.computeWorldMatrix(!0);
      const fe = this.TY().boundingBox;
      return this._submeshesOctree.update(fe.minimumWorld, fe.maximumWorld, this.aJ), this._submeshesOctree
    })
  },
  55230: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => be,
      E: () => Ke,
      e: () => oe,
      i: () => me,
      j: () => de,
      m: () => ie,
      q: () => Ae,
      u: () => ne,
      v: () => De,
      w: () => ve
    });
    var Be = Pe(39558),
      fe = Pe(39549),
      Ee = Pe(39564),
      Ne = Pe(43304),
      Qe = Pe(43142),
      Fe = Pe(39574),
      ge = Pe(43192);
    const Ue = {
      internalPickerForMesh: void 0
    };
    class Ke {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Be.e;
        this.origin = ee, this.direction = Me, this.length = Pe, this.epsilon = fe
      }
      clone() {
        return new Ke(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Be = Ke._TmpVector3[0].FPe(ee.x - Pe, ee.y - Pe, ee.z - Pe),
          fe = Ke._TmpVector3[1].FPe(Me.x + Pe, Me.y + Pe, Me.z + Pe);
        let Ee, Ne, Qe, Fe, ge = 0,
          Ue = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Be.x || this.origin.x > fe.x) return !1
        } else if (Ee = 1 / this.direction.x, Ne = (Be.x - this.origin.x) * Ee, Qe = (fe.x - this.origin.x) * Ee, Qe === -1 / 0 && (Qe = 1 / 0), Ne > Qe && (Fe = Ne, Ne = Qe, Qe = Fe), ge = Math.max(Ne, ge), Ue = Math.min(Qe, Ue), ge > Ue) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Be.y || this.origin.y > fe.y) return !1
        } else if (Ee = 1 / this.direction.y, Ne = (Be.y - this.origin.y) * Ee, Qe = (fe.y - this.origin.y) * Ee, Qe === -1 / 0 && (Qe = 1 / 0), Ne > Qe && (Fe = Ne, Ne = Qe, Qe = Fe), ge = Math.max(Ne, ge), Ue = Math.min(Qe, Ue), ge > Ue) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Be.z || this.origin.z > fe.z) return !1
        } else if (Ee = 1 / this.direction.z, Ne = (Be.z - this.origin.z) * Ee, Qe = (fe.z - this.origin.z) * Ee, Qe === -1 / 0 && (Qe = 1 / 0), Ne > Qe && (Fe = Ne, Ne = Qe, Qe = Fe), ge = Math.max(Ne, ge), Ue = Math.min(Qe, Ue), ge > Ue) return !1;
        return !0
      }
      intersectsBox(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ee.minimum, ee.maximum, Me)
      }
      intersectsSphere(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = ee.center.x - this.origin.x,
          Be = ee.center.y - this.origin.y,
          fe = ee.center.z - this.origin.z,
          Ee = Pe * Pe + Be * Be + fe * fe,
          Ne = ee.radius + Me,
          Qe = Ne * Ne;
        if (Ee <= Qe) return !0;
        const Fe = Pe * this.direction.x + Be * this.direction.y + fe * this.direction.z;
        if (Fe < 0) return !1;
        return Ee - Fe * Fe <= Qe
      }
      intersectsTriangle(ee, Me, Pe) {
        const Be = Ke._TmpVector3[0],
          Ee = Ke._TmpVector3[1],
          Qe = Ke._TmpVector3[2],
          Fe = Ke._TmpVector3[3],
          ge = Ke._TmpVector3[4];
        Me.subtractToRef(ee, Be), Pe.subtractToRef(ee, Ee), fe.v.CrossToRef(this.direction, Ee, Qe);
        const Ue = fe.v.Dot(Be, Qe);
        if (0 === Ue) return null;
        const ke = 1 / Ue;
        this.origin.subtractToRef(ee, Fe);
        const ie = fe.v.Dot(Fe, Qe) * ke;
        if (ie < -this.epsilon || ie > 1 + this.epsilon) return null;
        fe.v.CrossToRef(Fe, Be, ge);
        const de = fe.v.Dot(this.direction, ge) * ke;
        if (de < -this.epsilon || ie + de > 1 + this.epsilon) return null;
        const me = fe.v.Dot(Ee, ge) * ke;
        return me > this.length || me < 0 ? null : new Ne.c(1 - ie - de, ie, me)
      }
      intersectsPlane(ee) {
        let Me;
        const Pe = fe.v.Dot(ee.normal, this.direction);
        if (Math.abs(Pe) < 9.99999997475243e-7) return null;
        {
          const Be = fe.v.Dot(ee.normal, this.origin);
          return Me = (-ee.d - Be) / Pe, Me < 0 ? Me < -9.99999997475243e-7 ? null : 0 : Me
        }
      }
      intersectsAxis(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ee) {
          case "y": {
            const ee = (this.origin.y - Me) / this.direction.y;
            return ee > 0 ? null : new fe.v(this.origin.x + this.direction.x * -ee, Me, this.origin.z + this.direction.z * -ee)
          }
          case "x": {
            const ee = (this.origin.x - Me) / this.direction.x;
            return ee > 0 ? null : new fe.v(Me, this.origin.y + this.direction.y * -ee, this.origin.z + this.direction.z * -ee)
          }
          case "z": {
            const ee = (this.origin.z - Me) / this.direction.z;
            return ee > 0 ? null : new fe.v(this.origin.x + this.direction.x * -ee, this.origin.y + this.direction.y * -ee, Me)
          }
          default:
            return null
        }
      }
      hFe(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ee = arguments.length > 4 ? arguments[4] : void 0,
          Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Qe = fe.o.Matrix[0];
        return ee.getWorldMatrix().invertToRef(Qe), this._tmpRay ? Ke.TransformToRef(this, Qe, this._tmpRay) : this._tmpRay = Ke.Transform(this, Qe), ee.intersects(this._tmpRay, Me, Pe, Be, Ee, Ne)
      }
      intersectsMeshes(ee, Me, Pe) {
        Pe ? Pe.length = 0 : Pe = [];
        for (let Be = 0; Be < ee.length; Be++) {
          const fe = this.hFe(ee[Be], Me);
          fe.hit && Pe.push(fe)
        }
        return Pe.sort(this._comparePickingInfo), Pe
      }
      _comparePickingInfo(ee, Me) {
        return ee.distance < Me.distance ? -1 : ee.distance > Me.distance ? 1 : 0
      }
      intersectionSegment(ee, Me, Pe) {
        const Be = this.origin,
          Ee = fe.o.qd[0],
          Ne = fe.o.qd[1],
          Qe = fe.o.qd[2],
          Fe = fe.o.qd[3];
        Me.subtractToRef(ee, Ee), this.direction.scaleToRef(Ke._Rayl, Qe), Be.addToRef(Qe, Ne), ee.subtractToRef(Be, Fe);
        const ge = fe.v.Dot(Ee, Ee),
          Ue = fe.v.Dot(Ee, Qe),
          ke = fe.v.Dot(Qe, Qe),
          ie = fe.v.Dot(Ee, Fe),
          de = fe.v.Dot(Qe, Fe),
          me = ge * ke - Ue * Ue;
        let Oe, Re, ue = me,
          Ze = me;
        me < Ke._Smallnum ? (Oe = 0, ue = 1, Re = de, Ze = ke) : (Oe = Ue * de - ke * ie, Re = ge * de - Ue * ie, Oe < 0 ? (Oe = 0, Re = de, Ze = ke) : Oe > ue && (Oe = ue, Re = de + Ue, Ze = ke)), Re < 0 ? (Re = 0, -ie < 0 ? Oe = 0 : -ie > ge ? Oe = ue : (Oe = -ie, ue = ge)) : Re > Ze && (Re = Ze, -ie + Ue < 0 ? Oe = 0 : -ie + Ue > ge ? Oe = ue : (Oe = -ie + Ue, ue = ge));
        const Se = Math.abs(Oe) < Ke._Smallnum ? 0 : Oe / ue,
          re = Math.abs(Re) < Ke._Smallnum ? 0 : Re / Ze,
          Ie = fe.o.qd[4];
        Qe.scaleToRef(re, Ie);
        const De = fe.o.qd[5];
        Ee.scaleToRef(Se, De), De.addInPlace(Fe);
        const be = fe.o.qd[6];
        De.subtractToRef(Ie, be);
        return re > 0 && re <= this.length && be.lengthSquared() < Pe * Pe ? De.length() : -1
      }
      update(ee, Me, Pe, Be, Ee, Ne, Qe) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Ke._RayDistant || (Ke._RayDistant = Ke.Zero()), Ke._RayDistant.unprojectRayToRef(ee, Me, Pe, Be, fe.e.IdentityReadOnly, Ne, Qe);
          const Fe = fe.o.Matrix[0];
          Ee.invertToRef(Fe), Ke.TransformToRef(Ke._RayDistant, Fe, this)
        } else this.unprojectRayToRef(ee, Me, Pe, Be, Ee, Ne, Qe);
        return this
      }
      static Zero() {
        return new Ke(fe.v.Zero(), fe.v.Zero())
      }
      static CreateNew(ee, Me, Pe, Be, fe, Ee, Ne) {
        return Ke.Zero().update(ee, Me, Pe, Be, fe, Ee, Ne)
      }
      static CreateNewFromTo(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe.e.IdentityReadOnly;
        const Be = new Ke(new fe.v(0, 0, 0), new fe.v(0, 0, 0));
        return Ke.CreateFromToToRef(ee, Me, Be, Pe)
      }
      static CreateFromToToRef(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fe.e.IdentityReadOnly;
        Pe.origin.tV(ee);
        const Ee = Me.subtractToRef(ee, Pe.direction),
          Ne = Math.sqrt(Ee.x * Ee.x + Ee.y * Ee.y + Ee.z * Ee.z);
        return Pe.length = Ne, Pe.direction.normalize(), Ke.TransformToRef(Pe, Be, Pe)
      }
      static Transform(ee, Me) {
        const Pe = new Ke(new fe.v(0, 0, 0), new fe.v(0, 0, 0));
        return Ke.TransformToRef(ee, Me, Pe), Pe
      }
      static TransformToRef(ee, Me, Pe) {
        fe.v.TransformCoordinatesToRef(ee.origin, Me, Pe.origin), fe.v.TransformNormalToRef(ee.direction, Me, Pe.direction), Pe.length = ee.length, Pe.epsilon = ee.epsilon;
        const Be = Pe.direction,
          Ee = Be.length();
        if (0 !== Ee && 1 !== Ee) {
          const ee = 1 / Ee;
          Be.x *= ee, Be.y *= ee, Be.z *= ee, Pe.length *= Ee
        }
        return Pe
      }
      unprojectRayToRef(ee, Me, Pe, Be, Ee, Ne, Qe) {
        const ge = fe.o.Matrix[0];
        Ee.multiplyToRef(Ne, ge), ge.multiplyToRef(Qe, ge), ge.invert();
        const Ue = Fe.c.LastCreatedEngine,
          Ke = fe.o.qd[0];
        Ke.x = ee / Pe * 2 - 1, Ke.y = -(Me / Be * 2 - 1), Ke.z = Ue?.XEe ? 1 : Ue?.isNDCHalfZRange ? 0 : -1;
        const ke = fe.o.qd[1].FPe(Ke.x, Ke.y, 1 - 1e-8),
          ie = fe.o.qd[2],
          de = fe.o.qd[3];
        fe.v.TransformCoordinatesToRef(Ke, ge, ie), fe.v.TransformCoordinatesToRef(ke, ge, de), this.origin.tV(ie), de.subtractToRef(ie, this.direction), this.direction.normalize()
      }
    }

    function ke(ee, Me, Pe, Be, fe) {
      let Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ne = Ke.Zero();
      return ie(ee, Me, Pe, Be, Ne, fe, Ee), Ne
    }

    function ie(ee, Me, Pe, Be, Ee, Ne) {
      let Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const ge = ee.xd();
      if (!Ne && !(Ne = ee.activeCamera) && !(Ne = ee.cameraToUseForPointers)) return ee;
      const Ue = Ne.viewport,
        Ke = ge.getRenderHeight(),
        {
          x: ke,
          y: ie,
          width: de,
          height: me
        } = Ue.toGlobal(ge.getRenderWidth(), Ke),
        Oe = 1 / ge.getHardwareScalingLevel();
      return Me = Me * Oe - ke, Pe = Pe * Oe - (Ke - ie - me), Ee.update(Me, Pe, de, me, Be || fe.e.IdentityReadOnly, Qe ? fe.e.IdentityReadOnly : Ne.getViewMatrix(), Ne.getProjectionMatrix(), Fe), ee
    }

    function de(ee, Me, Pe, Be) {
      const fe = Ke.Zero();
      return me(ee, Me, Pe, fe, Be), fe
    }

    function me(ee, Me, Pe, Be, Ee) {
      if (!Qe.e) return ee;
      const Ne = ee.xd();
      if (!Ee && !(Ee = ee.activeCamera) && !(Ee = ee.cameraToUseForPointers)) throw new Error("Active camera not set");
      const Fe = Ee.viewport,
        ge = Ne.getRenderHeight(),
        {
          x: Ue,
          y: Ke,
          width: ke,
          height: ie
        } = Fe.toGlobal(Ne.getRenderWidth(), ge),
        de = fe.e.Identity(),
        me = 1 / Ne.getHardwareScalingLevel();
      return Me = Me * me - Ue, Pe = Pe * me - (ge - Ke - ie), Be.update(Me, Pe, ke, ie, de, de, Ee.getProjectionMatrix()), ee
    }

    function Oe(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
      return Re(ee, Pe, Be, Me(Be, Pe.enableDistantPicking), fe, Ee, Ne, Qe)
    }

    function Re(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
      const Fe = Me.intersects(Be, fe, Ne, Ee, Pe, Qe);
      return Fe && Fe.hit ? !fe && null != ee && Fe.distance >= ee.distance ? null : Fe : null
    }

    function ue(ee, Me) {
      return "InstancedLinesMesh" === ee || "LinesMesh" === ee ? Me.intersectionThreshold : 0
    }

    function Ze(ee) {
      const Me = ee.getClassName();
      if ("GreasedLineMesh" === Me) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const Pe = ee.rawBoundingInfo;
      return {
        rawBoundingInfo: Pe,
        intersectionThreshold: Pe ? ue(Me, ee) : 0
      }
    }

    function Se(ee, Me, Pe, Be, fe) {
      const Ee = ee(Pe, Me.enableDistantPicking);
      return Ee.intersectsSphere(Be.GFe, fe) && Ee.intersectsBox(Be.boundingBox, fe) ? Ee : null
    }

    function re(ee, Me, Pe, Be, Ee, Ne) {
      let Fe = null;
      const ge = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
        Ke = ee.cameraToUseForPointers || ee.activeCamera,
        ke = Ue.internalPickerForMesh || Oe,
        ie = ke === Oe;
      for (let Qe = 0; Qe < ee.meshes.length; Qe++) {
        const Ue = ee.meshes[Qe];
        if (Pe) {
          if (!Pe(Ue, -1)) continue
        } else if (!Ue.isEnabled() || !Ue.isVisible || !Ue.fO) continue;
        const de = ge && Ue.isWorldMatrixCameraDependent(),
          me = Ue.computeWorldMatrix(de, Ke);
        if (Ue.hasThinInstances && Ue.WBe) {
          const ee = ke(Fe, Me, Ue, me, !0, !0, Ne);
          if (ee) {
            if (Ee) return ee;
            const {
              rawBoundingInfo: Qe,
              intersectionThreshold: ge
            } = Ze(Ue), Ke = Ue._thinInstanceDataStorage.matrixData;
            if (Ke) {
              const ee = fe.o.Matrix[0],
                de = fe.o.Matrix[1],
                Oe = Math.min(Ue.WMe, Ke.length >> 4);
              for (let ue = 0; ue < Oe; ue++) {
                if (Pe && !Pe(Ue, ue)) continue;
                fe.e.FromArrayToRef(Ke, ue << 4, ee), ee.multiplyToRef(me, de);
                const Oe = ie && Qe ? Se(Me, Ue, de, Qe, ge) : null;
                if (ie && Qe && !Oe) continue;
                const Ze = ie && Oe ? Re(Fe, Ue, de, Oe, Be, Ee, Ne, !0) : ke(Fe, Me, Ue, de, Be, Ee, Ne, !0);
                if (Ze && (Fe = Ze, Fe.thinInstanceIndex = ue, Be)) return Fe
              }
            }
          }
        } else {
          const ee = ke(Fe, Me, Ue, me, Be, Ee, Ne);
          if (ee && (Fe = ee, Be)) return Fe
        }
      }
      return Fe || new Qe.e
    }

    function Ie(ee, Me, Pe, Be) {
      if (!Qe.e) return null;
      const Ee = [],
        Ne = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
        Fe = ee.cameraToUseForPointers || ee.activeCamera,
        ge = Ue.internalPickerForMesh || Oe,
        Ke = ge === Oe;
      for (let Qe = 0; Qe < ee.meshes.length; Qe++) {
        const Ue = ee.meshes[Qe];
        if (Pe) {
          if (!Pe(Ue, -1)) continue
        } else if (!Ue.isEnabled() || !Ue.isVisible || !Ue.fO) continue;
        const ke = Ne && Ue.isWorldMatrixCameraDependent(),
          ie = Ue.computeWorldMatrix(ke, Fe);
        if (Ue.hasThinInstances && Ue.WBe) {
          if (ge(null, Me, Ue, ie, !0, !0, Be)) {
            const {
              rawBoundingInfo: ee,
              intersectionThreshold: Ne
            } = Ze(Ue), Qe = Ue._thinInstanceDataStorage.matrixData;
            if (Qe) {
              const Fe = fe.o.Matrix[0],
                ke = fe.o.Matrix[1],
                de = Math.min(Ue.WMe, Qe.length >> 4);
              for (let me = 0; me < de; me++) {
                if (Pe && !Pe(Ue, me)) continue;
                fe.e.FromArrayToRef(Qe, me << 4, Fe), Fe.multiplyToRef(ie, ke);
                const de = Ke && ee ? Se(Me, Ue, ke, ee, Ne) : null;
                if (Ke && ee && !de) continue;
                const Oe = Ke && de ? Re(null, Ue, ke, de, !1, !1, Be, !0) : ge(null, Me, Ue, ke, !1, !1, Be, !0);
                Oe && (Oe.thinInstanceIndex = me, Ee.push(Oe))
              }
            }
          }
        } else {
          const ee = ge(null, Me, Ue, ie, !1, !1, Be);
          ee && Ee.push(ee)
        }
      }
      return Ee
    }

    function De(ee, Me, Pe, Be, Ee, Ne) {
      if (!Qe.e) return null;
      const Fe = re(ee, (Be => (ee._tempPickingRay || (ee._tempPickingRay = Ke.Zero()), ie(ee, Me, Pe, Be, ee._tempPickingRay, Ne || null), ee._tempPickingRay)), Be, Ee, !0);
      return Fe && (Fe.ray = ke(ee, Me, Pe, fe.e.Identity(), Ne || null)), Fe
    }

    function be(ee, Me, Pe, Be, Ee, Ne, Qe) {
      const Fe = re(ee, ((Be, fe) => (ee._tempPickingRay || (ee._tempPickingRay = Ke.Zero()), ie(ee, Me, Pe, Be, ee._tempPickingRay, Ne || null, !1, fe), ee._tempPickingRay)), Be, Ee, !1, Qe);
      return Fe && (Fe.ray = ke(ee, Me, Pe, fe.e.Identity(), Ne || null)), Fe
    }

    function ve(ee, Me, Pe, Be, Ee) {
      const Ne = re(ee, (Pe => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = fe.e.Identity()), Pe.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = Ke.Zero()), Ke.TransformToRef(Me, ee._pickWithRayInverseMatrix, ee._cachedRayForTransform), ee._cachedRayForTransform)), Pe, Be, !1, Ee);
      return Ne && (Ne.ray = Me), Ne
    }

    function ne(ee, Me, Pe, Be, fe, Ee) {
      return Ie(ee, (Be => ke(ee, Me, Pe, Be, fe || null)), Be, Ee)
    }

    function Ae(ee, Me, Pe, Be) {
      return Ie(ee, (Pe => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = fe.e.Identity()), Pe.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = Ke.Zero()), Ke.TransformToRef(Me, ee._pickWithRayInverseMatrix, ee._cachedRayForTransform), ee._cachedRayForTransform)), Pe, Be)
    }

    function ae(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Be = arguments.length > 3 ? arguments[3] : void 0,
        Ee = arguments.length > 4 ? arguments[4] : void 0;
      Be || (Be = ee.getWorldMatrix()), Me.length = Pe, Ee ? Me.origin.tV(Ee) : Me.origin.tV(ee.position);
      const Ne = fe.o.qd[2];
      Ne.set(0, 0, ee._scene.useRightHandedSystem ? -1 : 1);
      const Qe = fe.o.qd[3];
      return fe.v.TransformNormalToRef(Ne, Be, Qe), fe.v.NormalizeToRef(Qe, Me.direction), Me
    }

    function oe(ee, Me) {
      Me && (Me.prototype.getForwardRay = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        return ae(this, new Ke(fe.v.Zero(), fe.v.Zero(), ee), ee, Me, Pe)
      }, Me.prototype.getForwardRayToRef = function(ee) {
        return ae(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ee && (ge.c._IsPickingAvailable = !0, ee.prototype.createPickingRay = function(ee, Me, Pe, Be) {
        return ke(this, ee, Me, Pe, Be, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Ke._TmpVector3 = (0, Ee.c)(6, fe.v.Zero), Ke._RayDistant = Ke.Zero(), Ke._Smallnum = 1e-8, Ke._Rayl = 1e9
  },
  55222: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee.E
    });
    var Be = Pe(43100),
      fe = Pe(43218),
      Ee = Pe(55230);
    let Ne = !1;
    Ne || (Ne = !0, (0, Ee.e)(Be.d, fe.d), Be.d.prototype.createPickingRayToRef = function(ee, Me, Pe, Be, fe) {
      let Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ee.m)(this, ee, Me, Pe, Be, fe, Ne, Qe)
    }, Be.d.prototype.createPickingRayInCameraSpace = function(ee, Me, Pe) {
      return (0, Ee.j)(this, ee, Me, Pe)
    }, Be.d.prototype.createPickingRayInCameraSpaceToRef = function(ee, Me, Pe, Be) {
      return (0, Ee.i)(this, ee, Me, Pe, Be)
    }, Be.d.prototype.pickWithBoundingInfo = function(ee, Me, Pe, Be, fe) {
      return (0, Ee.v)(this, ee, Me, Pe, Be, fe)
    }, Be.d.prototype.ki = function(ee, Me, Pe, Be, fe, Ne) {
      let Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, Ee.A)(this, ee, Me, Pe, Be, fe, Ne, Qe)
    }, Be.d.prototype.pickWithRay = function(ee, Me, Pe, Be) {
      return (0, Ee.w)(this, ee, Me, Pe, Be)
    }, Be.d.prototype.multiPick = function(ee, Me, Pe, Be, fe) {
      return (0, Ee.u)(this, ee, Me, Pe, Be, fe)
    }, Be.d.prototype.multiPickWithRay = function(ee, Me, Pe) {
      return (0, Ee.q)(this, ee, Me, Pe)
    })
  },
  55232: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(39549),
      Ne = Pe(43268),
      Qe = Pe(55237),
      Fe = Pe(43225),
      ge = Pe(39593);
    let Ue = (() => {
        var ee;
        let Me, Pe, Fe, ge, Ue, Ke, ke, ie, de = Qe.d,
          me = [],
          Oe = [],
          Re = [],
          ue = [],
          Ze = [],
          Se = [],
          re = [],
          Ie = [],
          De = [],
          be = [],
          ve = [],
          ne = [],
          Ae = [];
        return ee = class extends de {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(ee) {
            this._shadowFrustumSize = ee, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(ee) {
            this._shadowOrthoScale = ee, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(ee) {
            this._orthoLeft = ee
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(ee) {
            this._orthoRight = ee
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(ee) {
            this._orthoTop = ee
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(ee) {
            this._orthoBottom = ee
          }
          constructor(ee, Me, Pe, fe) {
            super(ee, Pe, fe), this._shadowFrustumSize = ((0, Be.m)(this, me), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Be.m)(this, Oe, !0), this.autoCalcShadowZBounds = ((0, Be.m)(this, Re), (0, Be.m)(this, ue, !1)), this._orthoLeft = ((0, Be.m)(this, Ze), (0, Be.m)(this, Se, Number.MAX_VALUE)), this._orthoRight = ((0, Be.m)(this, re), (0, Be.m)(this, Ie, Number.MIN_VALUE)), this._orthoTop = ((0, Be.m)(this, De), (0, Be.m)(this, be, Number.MIN_VALUE)), this._orthoBottom = ((0, Be.m)(this, ve), (0, Be.m)(this, ne, Number.MAX_VALUE)), (0, Be.m)(this, Ae), this.position = Me.scale(-1), this.direction = Me
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Ne.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ee, Me, Pe) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ee) : this._setDefaultAutoExtendShadowProjectionMatrix(ee, Me, Pe)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ee) {
            const Me = this.oW().activeCamera;
            Ee.e.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Me ? Me.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Me ? Me.maxZ : 1e4, ee, this.oW().xd().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ee, Me, Pe) {
            const Be = this.oW().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ee = Ee.v.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Be = Number.MAX_VALUE,
                fe = -Number.MAX_VALUE;
              for (let Ne = 0; Ne < Pe.length; Ne++) {
                const Qe = Pe[Ne];
                if (!Qe) continue;
                const Fe = Qe.TY().boundingBox;
                for (let Pe = 0; Pe < Fe.vectorsWorld.length; Pe++) Ee.v.TransformCoordinatesToRef(Fe.vectorsWorld[Pe], Me, ee), ee.x < this._orthoLeft && (this._orthoLeft = ee.x), ee.y < this._orthoBottom && (this._orthoBottom = ee.y), ee.x > this._orthoRight && (this._orthoRight = ee.x), ee.y > this._orthoTop && (this._orthoTop = ee.y), this.autoCalcShadowZBounds && (ee.z < Be && (Be = ee.z), ee.z > fe && (fe = ee.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Be, this._shadowMaxZ = fe)
            }
            const fe = this._orthoRight - this._orthoLeft,
              Ne = this._orthoTop - this._orthoBottom,
              Qe = void 0 !== this.shadowMinZ ? this.shadowMinZ : Be?.minZ || 0,
              Fe = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Be?.maxZ || 1e4,
              ge = this.oW().xd().XEe;
            Ee.e.OrthoOffCenterLHToRef(this._orthoLeft - fe * this.shadowOrthoScale, this._orthoRight + fe * this.shadowOrthoScale, this._orthoBottom - Ne * this.shadowOrthoScale, this._orthoTop + Ne * this.shadowOrthoScale, ge ? Fe : Qe, ge ? Qe : Fe, ee, this.oW().xd().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ee, Me) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Me), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Me), this)
          }
          transferToNodeMaterialEffect(ee, Me) {
            return this.computeTransformedInformation() ? (ee.setFloat3(Me, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ee.setFloat3(Me, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ee) {
            const Me = this._scene.xd();
            return !Me.XEe && Me.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ee) {
            const Me = this._scene.xd();
            return Me.XEe && Me.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ee, Me) {
            ee["DIRLIGHT" + Me] = !0
          }
        }, (() => {
          const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(de[Symbol.metadata] ?? null) : void 0;
          Me = [(0, fe.L)()], Pe = [(0, fe.L)()], Fe = [(0, fe.L)()], ge = [(0, fe.L)()], Ue = [(0, fe.L)("orthoLeft")], Ke = [(0, fe.L)("orthoRight")], ke = [(0, fe.L)("orthoTop")], ie = [(0, fe.L)("orthoBottom")], (0, Be.j)(ee, null, Me, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ee => "shadowFrustumSize" in ee,
              get: ee => ee.shadowFrustumSize
            },
            metadata: Ee
          }, null, me), (0, Be.j)(ee, null, Pe, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "shadowOrthoScale" in ee,
              get: ee => ee.shadowOrthoScale
            },
            metadata: Ee
          }, null, me), (0, Be.j)(null, null, Fe, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoUpdateExtends" in ee,
              get: ee => ee.autoUpdateExtends,
              set: (ee, Me) => {
                ee.autoUpdateExtends = Me
              }
            },
            metadata: Ee
          }, Oe, Re), (0, Be.j)(null, null, ge, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoCalcShadowZBounds" in ee,
              get: ee => ee.autoCalcShadowZBounds,
              set: (ee, Me) => {
                ee.autoCalcShadowZBounds = Me
              }
            },
            metadata: Ee
          }, ue, Ze), (0, Be.j)(null, null, Ue, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoLeft" in ee,
              get: ee => ee._orthoLeft,
              set: (ee, Me) => {
                ee._orthoLeft = Me
              }
            },
            metadata: Ee
          }, Se, re), (0, Be.j)(null, null, Ke, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoRight" in ee,
              get: ee => ee._orthoRight,
              set: (ee, Me) => {
                ee._orthoRight = Me
              }
            },
            metadata: Ee
          }, Ie, De), (0, Be.j)(null, null, ke, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoTop" in ee,
              get: ee => ee._orthoTop,
              set: (ee, Me) => {
                ee._orthoTop = Me
              }
            },
            metadata: Ee
          }, be, ve), (0, Be.j)(null, null, ie, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoBottom" in ee,
              get: ee => ee._orthoBottom,
              set: (ee, Me) => {
                ee._orthoBottom = Me
              }
            },
            metadata: Ee
          }, ne, Ae), Ee && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ee
          })
        })(), ee
      })(),
      Ke = !1;
    Ke || (Ke = !0, Fe.c.AddNodeConstructor("Light_Type_1", ((ee, Me) => () => new Ue(ee, Ee.v.Zero(), Me))), (0, ge.h)("BABYLON.DirectionalLight", Ue))
  },
  41314: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      f: () => Ee,
      g: () => Ne,
      i: () => Qe
    });
    var Be = Pe(39674);
    class fe {
      constructor(ee, Me, Pe) {
        this.gradient = ee, this.color1 = Me, this.color2 = Pe
      }
      getColorToRef(ee) {
        this.color2 ? Be.c.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.tV(this.color1)
      }
    }
    class Ee {
      constructor(ee, Me) {
        this.gradient = ee, this.color = Me
      }
    }
    class Ne {
      constructor(ee, Me, Pe) {
        this.gradient = ee, this.factor1 = Me, this.factor2 = Pe
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Qe {
      static GetCurrentGradient(ee, Me, Pe) {
        if (Me[0].gradient > ee) return void Pe(Me[0], Me[0], 1);
        for (let fe = 0; fe < Me.length - 1; fe++) {
          const Be = Me[fe],
            Ee = Me[fe + 1];
          if (ee >= Be.gradient && ee <= Ee.gradient) {
            return void Pe(Be, Ee, (ee - Be.gradient) / (Ee.gradient - Be.gradient))
          }
        }
        const Be = Me.length - 1;
        Pe(Me[Be], Me[Be], 1)
      }
    }
  },
  41322: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(39549),
      fe = Pe(39582),
      Ee = Pe(41285);
    class Ne {
      constructor() {
        this.direction1 = new Be.v(0, 1, 0), this.direction2 = new Be.v(0, 1, 0), this.minEmitBox = new Be.v(-.5, -.5, -.5), this.maxEmitBox = new Be.v(.5, .5, .5)
      }
      startDirectionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(this.direction1.x, this.direction2.x),
          Qe = (0, fe.RandomRange)(this.direction1.y, this.direction2.y),
          Fe = (0, fe.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ee) return Me.x = Ne, Me.y = Qe, void(Me.z = Fe);
        Be.v.TransformNormalFromFloatsToRef(Ne, Qe, Fe, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Qe = (0, fe.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Fe = (0, fe.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ee) return Me.x = Ne, Me.y = Qe, void(Me.z = Fe);
        Be.v.TransformCoordinatesFromFloatsToRef(Ne, Qe, Fe, ee, Me)
      }
      clone() {
        const ee = new Ne;
        return Ee.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2), ee.setVector3("minEmitBox", this.minEmitBox), ee.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ee) {
        ee.addUniform("direction1", 3), ee.addUniform("direction2", 3), ee.addUniform("minEmitBox", 3), ee.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee.minEmitBox = this.minEmitBox.GEe(), ee.maxEmitBox = this.maxEmitBox.GEe(), ee
      }
      parse(ee) {
        Be.v.FromArrayToRef(ee.direction1, 0, this.direction1), Be.v.FromArrayToRef(ee.direction2, 0, this.direction2), Be.v.FromArrayToRef(ee.minEmitBox, 0, this.minEmitBox), Be.v.FromArrayToRef(ee.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41280: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      c: () => Ne
    });
    var Be = Pe(39549),
      fe = Pe(39582),
      Ee = Pe(41285);
    class Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ee, this.height = Me, this.radiusRange = Pe, this.directionRandomizer = fe, this._tempVector = Be.v.Zero()
      }
      startDirectionFunction(ee, Me, Pe, Ee, Ne) {
        Pe.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), Be.v.TransformNormalToRef(this._tempVector, Ne, this._tempVector);
        const Qe = (0, fe.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Fe = Math.atan2(this._tempVector.x, this._tempVector.z);
        Fe += (0, fe.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Qe, this._tempVector.x = Math.sin(Fe), this._tempVector.z = Math.cos(Fe), this._tempVector.normalize(), Ee ? Me.tV(this._tempVector) : Be.v.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(-this.height / 2, this.height / 2),
          Qe = (0, fe.RandomRange)(0, 2 * Math.PI),
          Fe = (0, fe.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          ge = Math.sqrt(Fe) * this.radius,
          Ue = ge * Math.cos(Qe),
          Ke = ge * Math.sin(Qe);
        Ee ? Me.FPe(Ue, Ne, Ke) : Be.v.TransformCoordinatesFromFloatsToRef(Ue, Ne, Ke, ee, Me)
      }
      clone() {
        const ee = new Ne(this.radius, this.directionRandomizer);
        return Ee.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat("radius", this.radius), ee.setFloat("height", this.height), ee.setFloat("radiusRange", this.radiusRange), ee.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 1), ee.addUniform("height", 1), ee.addUniform("radiusRange", 1), ee.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.radius = this.radius, ee.height = this.height, ee.radiusRange = this.radiusRange, ee.directionRandomizer = this.directionRandomizer, ee
      }
      parse(ee) {
        this.radius = ee.radius, this.height = ee.height, this.radiusRange = ee.radiusRange, this.directionRandomizer = ee.directionRandomizer
      }
    }
    class Qe extends Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Be.v(0, 1, 0),
          Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Be.v(0, 1, 0);
        super(ee, Me, Pe), this.direction1 = fe, this.direction2 = Ee
      }
      startDirectionFunction(ee, Me, Pe, Ee) {
        const Ne = (0, fe.RandomRange)(this.direction1.x, this.direction2.x),
          Qe = (0, fe.RandomRange)(this.direction1.y, this.direction2.y),
          Fe = (0, fe.RandomRange)(this.direction1.z, this.direction2.z);
        Ee ? Me.FPe(Ne, Qe, Fe) : Be.v.TransformNormalFromFloatsToRef(Ne, Qe, Fe, ee, Me)
      }
      clone() {
        const ee = new Qe(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ee.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat("radius", this.radius), ee.setFloat("height", this.height), ee.setFloat("radiusRange", this.radiusRange), ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 1), ee.addUniform("height", 1), ee.addUniform("radiusRange", 1), ee.addUniform("direction1", 3), ee.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ee = super.serialize();
        return ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee
      }
      parse(ee) {
        super.parse(ee), Be.v.FromArrayToRef(ee.direction1, 0, this.direction1), Be.v.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
  },
  55250: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => qM
    });
    var Be = Pe(41314),
      fe = Pe(39579),
      Ee = Pe(39549),
      Ne = Pe(43146),
      Qe = Pe(55256),
      Fe = Pe(39574),
      ge = Pe(43289),
      Ue = Pe(39674),
      Ke = Pe(41322),
      ke = Pe(41285),
      ie = Pe(39582);
    class de {
      constructor() {
        this.direction1 = new Ee.v(0, 1, 0), this.direction2 = new Ee.v(0, 1, 0)
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        const fe = (0, ie.RandomRange)(this.direction1.x, this.direction2.x),
          Ne = (0, ie.RandomRange)(this.direction1.y, this.direction2.y),
          Qe = (0, ie.RandomRange)(this.direction1.z, this.direction2.z);
        Be ? Me.FPe(fe, Ne, Qe) : Ee.v.TransformNormalFromFloatsToRef(fe, Ne, Qe, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Be) {
        Be ? Me.FPe(0, 0, 0) : Ee.v.TransformCoordinatesFromFloatsToRef(0, 0, 0, ee, Me)
      }
      clone() {
        const ee = new de;
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ee) {
        ee.addUniform("direction1", 3), ee.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee
      }
      parse(ee) {
        Ee.v.FromArrayToRef(ee.direction1, 0, this.direction1), Ee.v.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class me {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ee, this.radiusRange = Me, this.directionRandomizer = Pe
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        const fe = Pe.position.subtract(ee.getTranslation()).normalize(),
          Ne = (0, ie.RandomRange)(0, this.directionRandomizer),
          Qe = (0, ie.RandomRange)(0, this.directionRandomizer),
          Fe = (0, ie.RandomRange)(0, this.directionRandomizer);
        fe.x += Ne, fe.y += Qe, fe.z += Fe, fe.normalize(), Be ? Me.tV(fe) : Ee.v.TransformNormalFromFloatsToRef(fe.x, fe.y, fe.z, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Be) {
        const fe = this.radius - (0, ie.RandomRange)(0, this.radius * this.radiusRange),
          Ne = (0, ie.RandomRange)(0, 1),
          Qe = (0, ie.RandomRange)(0, 2 * Math.PI),
          Fe = Math.acos(2 * Ne - 1),
          ge = fe * Math.cos(Qe) * Math.sin(Fe),
          Ue = fe * Math.cos(Fe),
          Ke = fe * Math.sin(Qe) * Math.sin(Fe);
        Be ? Me.FPe(ge, Math.abs(Ue), Ke) : Ee.v.TransformCoordinatesFromFloatsToRef(ge, Math.abs(Ue), Ke, ee, Me)
      }
      clone() {
        const ee = new me(this.radius, this.directionRandomizer);
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat("radius", this.radius), ee.setFloat("radiusRange", this.radiusRange), ee.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 1), ee.addUniform("radiusRange", 1), ee.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.radius = this.radius, ee.radiusRange = this.radiusRange, ee.directionRandomizer = this.directionRandomizer, ee
      }
      parse(ee) {
        this.radius = ee.radius, this.radiusRange = ee.radiusRange, this.directionRandomizer = ee.directionRandomizer
      }
    }
    class Oe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ee, this.radiusRange = Me, this.directionRandomizer = Pe
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        const fe = Pe.position.subtract(ee.getTranslation()).normalize(),
          Ne = (0, ie.RandomRange)(0, this.directionRandomizer),
          Qe = (0, ie.RandomRange)(0, this.directionRandomizer),
          Fe = (0, ie.RandomRange)(0, this.directionRandomizer);
        fe.x += Ne, fe.y += Qe, fe.z += Fe, fe.normalize(), Be ? Me.tV(fe) : Ee.v.TransformNormalFromFloatsToRef(fe.x, fe.y, fe.z, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Be) {
        const fe = this.radius - (0, ie.RandomRange)(0, this.radius * this.radiusRange),
          Ne = (0, ie.RandomRange)(0, 1),
          Qe = (0, ie.RandomRange)(0, 2 * Math.PI),
          Fe = Math.acos(2 * Ne - 1),
          ge = fe * Math.cos(Qe) * Math.sin(Fe),
          Ue = fe * Math.cos(Fe),
          Ke = fe * Math.sin(Qe) * Math.sin(Fe);
        Be ? Me.FPe(ge, Ue, Ke) : Ee.v.TransformCoordinatesFromFloatsToRef(ge, Ue, Ke, ee, Me)
      }
      clone() {
        const ee = new Oe(this.radius, this.directionRandomizer);
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat("radius", this.radius), ee.setFloat("radiusRange", this.radiusRange), ee.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 1), ee.addUniform("radiusRange", 1), ee.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.radius = this.radius, ee.radiusRange = this.radiusRange, ee.directionRandomizer = this.directionRandomizer, ee
      }
      parse(ee) {
        this.radius = ee.radius, this.radiusRange = ee.radiusRange, this.directionRandomizer = ee.directionRandomizer
      }
    }
    class Re extends Oe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ee.v(0, 1, 0),
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.v(0, 1, 0);
        super(ee), this.direction1 = Me, this.direction2 = Pe
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        const fe = (0, ie.RandomRange)(this.direction1.x, this.direction2.x),
          Ne = (0, ie.RandomRange)(this.direction1.y, this.direction2.y),
          Qe = (0, ie.RandomRange)(this.direction1.z, this.direction2.z);
        Be ? Me.FPe(fe, Ne, Qe) : Ee.v.TransformNormalFromFloatsToRef(fe, Ne, Qe, ee, Me)
      }
      clone() {
        const ee = new Re(this.radius, this.direction1, this.direction2);
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat("radius", this.radius), ee.setFloat("radiusRange", this.radiusRange), ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 1), ee.addUniform("radiusRange", 1), ee.addUniform("direction1", 3), ee.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const ee = super.serialize();
        return ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee
      }
      parse(ee) {
        super.parse(ee), Ee.v.FromArrayToRef(ee.direction1, 0, this.direction1), Ee.v.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    var ue = Pe(41280);
    class Ze {
      get radius() {
        return this._radius
      }
      set radius(ee) {
        this._radius = ee, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(ee) {
        this._angle = ee, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = Pe, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Me, this.radius = ee
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        const fe = Pe.position.subtract(ee.getTranslation()).normalize(),
          Ne = (0, ie.RandomRange)(0, this.directionRandomizer),
          Qe = (0, ie.RandomRange)(0, this.directionRandomizer),
          Fe = (0, ie.RandomRange)(0, this.directionRandomizer);
        fe.x += Ne, fe.y += Qe, fe.z += Fe, fe.normalize(), Be ? Me.tV(fe) : Ee.v.TransformNormalFromFloatsToRef(fe.x, fe.y, fe.z, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Be) {
        const fe = (0, ie.RandomRange)(0, 2 * Math.PI);
        let Ne;
        this.emitFromSpawnPointOnly ? Ne = 1e-4 : (Ne = (0, ie.RandomRange)(0, this.heightRange), Ne = 1 - Ne * Ne);
        let Qe = this._radius - (0, ie.RandomRange)(0, this._radius * this.radiusRange);
        Qe *= Ne;
        const Fe = Qe * Math.sin(fe),
          ge = Qe * Math.cos(fe),
          Ue = Ne * this._height;
        if (Be) return Me.x = Fe, Me.y = Ue, void(Me.z = ge);
        Ee.v.TransformCoordinatesFromFloatsToRef(Fe, Ue, ge, ee, Me)
      }
      clone() {
        const ee = new Ze(this._radius, this._angle, this.directionRandomizer);
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setFloat2("radius", this._radius, this.radiusRange), ee.setFloat("coneAngle", this._angle), ee.setFloat2("height", this._height, this.heightRange), ee.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ee) {
        ee.addUniform("radius", 2), ee.addUniform("coneAngle", 1), ee.addUniform("height", 2), ee.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let ee = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (ee += "\n#define CONEEMITTERSPAWNPOINT"), ee
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.radius = this._radius, ee.angle = this._angle, ee.directionRandomizer = this.directionRandomizer, ee.radiusRange = this.radiusRange, ee.heightRange = this.heightRange, ee.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, ee
      }
      parse(ee) {
        this.radius = ee.radius, this.angle = ee.angle, this.directionRandomizer = ee.directionRandomizer, this.radiusRange = void 0 !== ee.radiusRange ? ee.radiusRange : 1, this.heightRange = void 0 !== ee.heightRange ? ee.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== ee.emitFromSpawnPointOnly && ee.emitFromSpawnPointOnly
      }
    }
    class Se extends Ze {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.v(0, 1, 0),
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ee.v(0, 1, 0);
        super(ee, Me), this.direction1 = Pe, this.direction2 = Be
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        const fe = (0, ie.RandomRange)(this.direction1.x, this.direction2.x),
          Ne = (0, ie.RandomRange)(this.direction1.y, this.direction2.y),
          Qe = (0, ie.RandomRange)(this.direction1.z, this.direction2.z);
        Be ? Me.FPe(fe, Ne, Qe) : Ee.v.TransformNormalFromFloatsToRef(fe, Ne, Qe, ee, Me)
      }
      clone() {
        const ee = new Se(this.radius, this.angle, this.direction1, this.direction2);
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        super.applyToShader(ee), ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ee) {
        super.buildUniformLayout(ee), ee.addUniform("direction1", 3), ee.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const ee = super.serialize();
        return ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee
      }
      parse(ee) {
        super.parse(ee), Ee.v.FromArrayToRef(ee.direction1, 0, this.direction1), Ee.v.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class re {
      get mesh() {
        return this._mesh
      }
      set mesh(ee) {
        this._mesh !== ee && (this._mesh = ee, ee ? (this._indices = ee.VEe(), this._positions = ee.getVerticesData(Ne.k.PositionKind), this._normals = ee.getVerticesData(Ne.k.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Ee.v.Zero(), this._mesh = null, this.direction1 = new Ee.v(0, 1, 0), this.direction2 = new Ee.v(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ee
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        if (this.useMeshNormalsForDirection && this._normals) return void Ee.v.TransformNormalToRef(this._storedNormal, ee, Me);
        const fe = (0, ie.RandomRange)(this.direction1.x, this.direction2.x),
          Ne = (0, ie.RandomRange)(this.direction1.y, this.direction2.y),
          Qe = (0, ie.RandomRange)(this.direction1.z, this.direction2.z);
        Be ? Me.FPe(fe, Ne, Qe) : Ee.v.TransformNormalFromFloatsToRef(fe, Ne, Qe, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Be) {
        if (!this._indices || !this._positions) return;
        const fe = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Ne = Math.random(),
          Qe = Math.random() * (1 - Ne),
          Fe = 1 - Ne - Qe,
          ge = this._indices[fe],
          Ue = this._indices[fe + 1],
          Ke = this._indices[fe + 2],
          ke = Ee.o.qd[0],
          ie = Ee.o.qd[1],
          de = Ee.o.qd[2],
          me = Ee.o.qd[3];
        Ee.v.FromArrayToRef(this._positions, 3 * ge, ke), Ee.v.FromArrayToRef(this._positions, 3 * Ue, ie), Ee.v.FromArrayToRef(this._positions, 3 * Ke, de), me.x = Ne * ke.x + Qe * ie.x + Fe * de.x, me.y = Ne * ke.y + Qe * ie.y + Fe * de.y, me.z = Ne * ke.z + Qe * ie.z + Fe * de.z, Be ? Me.FPe(me.x, me.y, me.z) : Ee.v.TransformCoordinatesFromFloatsToRef(me.x, me.y, me.z, ee, Me), this.useMeshNormalsForDirection && this._normals && (Ee.v.FromArrayToRef(this._normals, 3 * ge, ke), Ee.v.FromArrayToRef(this._normals, 3 * Ue, ie), Ee.v.FromArrayToRef(this._normals, 3 * Ke, de), this._storedNormal.x = Ne * ke.x + Qe * ie.x + Fe * de.x, this._storedNormal.y = Ne * ke.y + Qe * ie.y + Fe * de.y, this._storedNormal.z = Ne * ke.z + Qe * ie.z + Fe * de.z)
      }
      clone() {
        const ee = new re(this.mesh);
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {
        ee.setVector3("direction1", this.direction1), ee.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ee) {
        ee.addUniform("direction1", 3), ee.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.GEe(), ee.direction2 = this.direction2.GEe(), ee.meshId = this.mesh?.id, ee.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ee
      }
      parse(ee, Me) {
        Ee.v.FromArrayToRef(ee.direction1, 0, this.direction1), Ee.v.FromArrayToRef(ee.direction2, 0, this.direction2), ee.meshId && Me && (this.mesh = Me.getLastMeshById(ee.meshId)), this.useMeshNormalsForDirection = ee.useMeshNormalsForDirection
      }
    }
    class Ie {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ee) {
        this._targetStopDuration !== ee && (this._targetStopDuration = ee)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ee) {
        this._noiseTexture !== ee && (this._noiseTexture = ee, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(ee) {
        this._attractors.push(ee)
      }
      removeAttractor(ee) {
        const Me = this._attractors.indexOf(ee); - 1 !== Me && this._attractors.splice(Me, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ee) {
        this._animationSheetEnabled !== ee && (this._animationSheetEnabled = ee)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(ee) {
        this._isAnimationSheetEnabled != ee && (this._isAnimationSheetEnabled = ee, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(ee) {
        this._useLogarithmicDepth = ee && this.oW().xd().getCaps().fragmentDepthSupported
      }
      oW() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ee) {
        switch (ee) {
          case Ie.BLENDMODE_MULTIPLYADD:
            return;
          case Ie.BLENDMODE_ADD:
            ee = 1;
            break;
          case Ie.BLENDMODE_ONEONE:
            ee = 6;
            break;
          case Ie.BLENDMODE_STANDARD:
            ee = 2;
            break;
          case Ie.BLENDMODE_MULTIPLY:
            ee = 4;
            break;
          case Ie.BLENDMODE_SUBTRACT:
            ee = 3
        }
        this._engine.setAlphaMode(ee)
      }
      getDragGradients() {
        return this._dragGradients
      }
      getLimitVelocityGradients() {
        return this._limitVelocityGradients
      }
      getColorGradients() {
        return this._colorGradients
      }
      getSizeGradients() {
        return this._sizeGradients
      }
      getColorRemapGradients() {
        return this._colorRemapGradients
      }
      getAlphaRemapGradients() {
        return this._alphaRemapGradients
      }
      getLifeTimeGradients() {
        return this._lifeTimeGradients
      }
      getAngularSpeedGradients() {
        return this._angularSpeedGradients
      }
      getVelocityGradients() {
        return this._velocityGradients
      }
      getStartSizeGradients() {
        return this._startSizeGradients
      }
      getEmitRateGradients() {
        return this._emitRateGradients
      }
      addEmitRateGradient(ee, Me, Pe) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ee, Me, Pe), this
      }
      removeEmitRateGradient(ee) {
        return this._removeFactorGradient(this._emitRateGradients, ee), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Ee.v.Zero()
      }
      set direction1(ee) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ee)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Ee.v.Zero()
      }
      set direction2(ee) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ee)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Ee.v.Zero()
      }
      set minEmitBox(ee) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ee)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Ee.v.Zero()
      }
      set maxEmitBox(ee) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = ee)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(ee) {
        this._billboardMode !== ee && (this._billboardMode = ee, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(ee) {
        this._isBillboardBased !== ee && (this._isBillboardBased = ee, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(ee) {
        this._attachImageProcessingConfiguration(ee)
      }
      _attachImageProcessingConfiguration(ee) {
        ee !== this._imageProcessingConfiguration && (!ee && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = ee)
      }
      _reset() {}
      _addFactorGradient(ee, Me, Pe, fe) {
        const Ee = new Be.g(Me, Pe, fe);
        ee.push(Ee), ee.sort(((ee, Me) => ee.gradient < Me.gradient ? -1 : ee.gradient > Me.gradient ? 1 : 0))
      }
      _removeFactorGradient(ee, Me) {
        if (!ee) return;
        let Pe = 0;
        for (const Be of ee) {
          if (Be.gradient === Me) {
            ee.splice(Pe, 1);
            break
          }
          Pe++
        }
      }
      _removeGradientAndTexture(ee, Me, Pe) {
        if (!Me) return this;
        let Be = 0;
        for (const fe of Me) {
          if (fe.gradient === ee) {
            Me.splice(Be, 1);
            break
          }
          Be++
        }
        return Pe && Pe.dispose(), this
      }
      constructor(ee) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = Ee.v.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new Ee.v(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Ie.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new Ee.s(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new Ee.v(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = Ee.v.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Ue.c(1, 1, 1, 1), this.color2 = new Ue.c(1, 1, 1, 1), this.colorDead = new Ue.c(0, 0, 0, 1), this.textureMask = new Ue.c(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new ge.b, this.id = ee, this.name = ee
      }
      createPointEmitter(ee, Me) {
        const Pe = function(ee, Me) {
          const Pe = new de;
          return Pe.direction1 = ee, Pe.direction2 = Me, Pe
        }(ee, Me);
        return this.particleEmitterType = Pe, Pe
      }
      createHemisphericEmitter() {
        const ee = function() {
          return new me(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ee, ee
      }
      createSphereEmitter() {
        const ee = function() {
          return new Oe(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ee, ee
      }
      createDirectedSphereEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ee.v(0, 1, 0),
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.v(0, 1, 0);
          return new Re(ee, Me, Pe)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ee.v(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.v(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createCylinderEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new ue.c(ee, Me, Pe, Be)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ee, ee
      }
      createDirectedCylinderEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ee.v(0, 1, 0),
            fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ee.v(0, 1, 0);
          return new ue.b(ee, Me, Pe, Be, fe)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ee.v(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ee.v(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createConeEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Ze(ee, Me)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ee, ee
      }
      createDirectedConeEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.v(0, 1, 0),
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ee.v(0, 1, 0);
          return new Se(ee, Me, Pe, Be)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ee.v(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ee.v(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createBoxEmitter(ee, Me, Pe, Be) {
        const fe = new Ke.c;
        return this.particleEmitterType = fe, this.direction1 = ee, this.direction2 = Me, this.minEmitBox = Pe, this.maxEmitBox = Be, fe
      }
      createMeshEmitter() {
        const ee = function() {
          return new re(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ee, ee
      }
    }
    Ie.BLENDMODE_ONEONE = 0, Ie.BLENDMODE_STANDARD = 1, Ie.BLENDMODE_ADD = 2, Ie.BLENDMODE_MULTIPLY = 3, Ie.BLENDMODE_MULTIPLYADD = 4, Ie.BLENDMODE_SUBTRACT = -1;
    class De {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Ue.c(0, 0, 0, 0), this.currentColor2 = new Ue.c(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = Ee.v.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class be {
      constructor(ee) {
        this.particleSystem = ee, this.position = Ee.v.Zero(), this.direction = Ee.v.Zero(), this.color = new Ue.c(0, 0, 0, 0), this.colorStep = new Ue.c(0, 0, 0, 0), this.initialColor = new Ue.c(0, 0, 0, 0), this.colorDead = new Ue.c(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new Ee.s(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new De, this.id = be._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ee = this.age,
          Me = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Me ? (Me = 1, ee = this._properties.randomCellOffset) : ee += this._properties.randomCellOffset);
        const Pe = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Be;
        Be = this._properties.initialSpriteCellLoop ? (0, ie.Clamp)(ee * Me % this.lifeTime / this.lifeTime) : (0, ie.Clamp)(ee * Me / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Be * Pe | 0
      }
      _inheritParticleInfoToSubEmitter(ee) {
        if (ee.particleSystem.emitter.position) {
          const Me = ee.particleSystem.emitter;
          if (Me.position.tV(this.position), ee.inheritDirection) {
            const ee = Ee.o.qd[0];
            this.direction.normalizeToRef(ee), Me.setDirection(ee, 0, Math.PI / 2)
          }
        } else {
          ee.particleSystem.emitter.tV(this.position)
        }
        this.direction.scaleToRef(ee.inheritedVelocityAmount / 2, Ee.o.qd[0]), ee.particleSystem._inheritedVelocityOffset.tV(Ee.o.qd[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ee of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ee)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = be._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ee) {
        ee.position.tV(this.position), this._properties.initialDirection ? ee._properties.initialDirection ? ee._properties.initialDirection.tV(this._properties.initialDirection) : ee._properties.initialDirection = this._properties.initialDirection.clone() : ee._properties.initialDirection = null, ee.direction.tV(this.direction), this._properties.localPosition && (ee._properties.localPosition ? ee._properties.localPosition.tV(this._properties.localPosition) : ee._properties.localPosition = this._properties.localPosition.clone()), ee.color.tV(this.color), ee.colorStep.tV(this.colorStep), ee.initialColor.tV(this.initialColor), ee.colorDead.tV(this.colorDead), ee.lifeTime = this.lifeTime, ee.age = this.age, ee._properties.randomCellOffset = this._properties.randomCellOffset, ee.size = this.size, ee.scale.tV(this.scale), ee.angle = this.angle, ee.angularSpeed = this.angularSpeed, ee.particleSystem = this.particleSystem, ee.cellIndex = this.cellIndex, ee.id = this.id, ee._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ee._properties.currentColorGradient = this._properties.currentColorGradient, ee._properties.currentColor1.tV(this._properties.currentColor1), ee._properties.currentColor2.tV(this._properties.currentColor2)), this._properties.currentSizeGradient && (ee._properties.currentSizeGradient = this._properties.currentSizeGradient, ee._properties.currentSize1 = this._properties.currentSize1, ee._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ee._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ee._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ee._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ee._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ee._properties.currentVelocity1 = this._properties.currentVelocity1, ee._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ee._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ee._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ee._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ee._properties.currentDragGradient = this._properties.currentDragGradient, ee._properties.currentDrag1 = this._properties.currentDrag1, ee._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ee._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ee._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ee._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ee.remapData && this.remapData ? ee.remapData.tV(this.remapData) : ee.remapData = new Ee.x(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2 ? (ee._properties.randomNoiseCoordinates1.tV(this._properties.randomNoiseCoordinates1), ee._properties.randomNoiseCoordinates2.tV(this._properties.randomNoiseCoordinates2)) : (ee._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ee._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ee.metadata = this.metadata
      }
    }
    be._Count = 0;
    var ve = Pe(43898);
    class ne {
      get currentFrame() {
        return this._currentFrame
      }
      get _evaluatedFrom() {
        return this._playbackFrom
      }
      get _evaluatedTo() {
        return this._playbackTo
      }
      get _evaluatedProgress() {
        return this._playbackProgress
      }
      get _evaluatedSyncRoot() {
        return this._playbackSyncRoot
      }
      get _evaluatedJump() {
        return this._playbackJumped
      }
      get weight() {
        return this._weight
      }
      get currentValue() {
        return this._currentValue
      }
      get targetPath() {
        return this._targetPath
      }
      get target() {
        return this._currentActiveTarget
      }
      get isAdditive() {
        return this._host && this._host.isAdditive
      }
      constructor(ee, Me, Pe, Be) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Me, this.DK = ee, this._scene = Pe, this._host = Be, this._activeTargets = [], Me._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            jE: this._getCorrectLoopMode()
          }, this._animation.dataType === ve.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Ee.e.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ee = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ee)
        }
        if (this.DK instanceof Array) {
          let ee = 0;
          for (const Me of this.DK) this._preparePath(Me, ee), this._getOriginalValues(ee), ee++;
          this._targetIsArray = !0
        } else this._preparePath(this.DK), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const fe = Me.getEvents();
        if (fe && fe.length > 0)
          for (const Ee of fe) this._events.push(Ee._clone());
        this._enableBlending = ee && ee.animationPropertiesOverride ? ee.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = this._animation.targetPropertyPath;
        if (Pe.length > 1) {
          let Be = ee;
          for (let ee = 0; ee < Pe.length - 1; ee++) {
            const Me = Pe[ee];
            if (Be = Be[Me], void 0 === Be) throw new Error(`Invalid property (${Me}) in property path (${Pe.join(".")})`)
          }
          this._targetPath = Pe[Pe.length - 1], this._activeTargets[Me] = Be
        } else this._targetPath = Pe[0], this._activeTargets[Me] = ee;
        if (void 0 === this._activeTargets[Me][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Pe.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.DK instanceof Array) {
            let ee = 0;
            for (const Me of this.DK) void 0 !== this._originalValue[ee] && this._setValue(Me, this._activeTargets[ee], this._originalValue[ee], -1, ee), ee++
          } else void 0 !== this._originalValue[0] && this._setValue(this.DK, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let ee = 0; ee < this._events.length; ee++) this._events[ee].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const ee = this._animation.runtimeAnimations.indexOf(this);
        ee > -1 && this._animation.runtimeAnimations.splice(ee, 1)
      }
      setValue(ee, Me) {
        if (this._targetIsArray)
          for (let Pe = 0; Pe < this.DK.length; Pe++) {
            const Be = this.DK[Pe];
            this._setValue(Be, this._activeTargets[Pe], ee, Me, Pe)
          } else this._setValue(this.DK, this._directTarget, ee, Me, 0)
      }
      _getOriginalValues() {
        let ee, Me = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Pe = this._activeTargets[Me];
        if (ve.d.InheritOriginalValueFromActiveAnimations) {
          const ee = this._scene._activeAnimatables;
          for (let Be = 0; Be < ee.length; Be++) {
            const fe = ee[Be]._runtimeAnimations;
            for (let ee = 0; ee < fe.length; ee++) {
              const Be = fe[ee];
              if (Be !== this && Be._targetPath === this._targetPath)
                for (let ee = 0; ee < Be._activeTargets.length; ee++)
                  if (Be._activeTargets[ee] === Pe && void 0 !== Be._originalValue[ee]) return void(Be._originalValue[ee] && Be._originalValue[ee].clone ? this._originalValue[Me] = Be._originalValue[ee].clone() : this._originalValue[Me] = Be._originalValue[ee])
            }
          }
        }
        ee = Pe.getLocalMatrix && "_matrix" === this._targetPath ? Pe.getLocalMatrix() : Pe[this._targetPath], ee && ee.clone ? this._originalValue[Me] = ee.clone() : this._originalValue[Me] = ee
      }
      _registerTargetForLateAnimationBinding(ee, Me) {
        const Pe = ee.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(Pe), Pe._lateAnimationHolders || (Pe._lateAnimationHolders = {}), Pe._lateAnimationHolders[ee.targetPath] || (Pe._lateAnimationHolders[ee.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Me
        }), ee.isAdditive ? (Pe._lateAnimationHolders[ee.targetPath].additiveAnimations.push(ee), Pe._lateAnimationHolders[ee.targetPath].totalAdditiveWeight += ee.weight) : (Pe._lateAnimationHolders[ee.targetPath].animations.push(ee), Pe._lateAnimationHolders[ee.targetPath].totalWeight += ee.weight)
      }
      _setValue(ee, Me, Pe, Be, fe) {
        const Ne = this._scene._animationWrites,
          Qe = this._scene._animationWriteCount++;
        let Fe = Ne[Qe];
        if (Fe || (Fe = Ne[Qe] = {
            runtimeAnimation: this,
            target: ee,
            weight: Be,
            additive: !1,
            blendingFactor: 1,
            rO: !1
          }), Fe.runtimeAnimation = this, Fe.target = ee, Fe.weight = Be, Fe.additive = this.isAdditive, Fe.rO = !1, this._currentActiveTarget = Me, this._weight = Be, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ee = Me[this._targetPath];
            ee.clone ? this._originalBlendValue = ee.clone() : this._originalBlendValue = ee
          }
          this._originalBlendValue.m ? ve.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Ee.e.DecomposeLerpToRef(this._originalBlendValue, Pe, this._blendingFactor, this._currentValue) : this._currentValue = Ee.e.DecomposeLerp(this._originalBlendValue, Pe, this._blendingFactor) : this._currentValue ? Ee.e.LerpToRef(this._originalBlendValue, Pe, this._blendingFactor, this._currentValue) : this._currentValue = Ee.e.Lerp(this._originalBlendValue, Pe, this._blendingFactor) : this._currentValue = ve.d._UniversalLerp(this._originalBlendValue, Pe, this._blendingFactor);
          const Be = ee && ee.animationPropertiesOverride ? ee.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          Fe.blendingFactor = this._blendingFactor, this._blendingFactor += Be
        } else Fe.blendingFactor = 1, this._currentValue ? this._currentValue.tV ? this._currentValue.tV(Pe) : this._currentValue = Pe : this._currentValue = Pe?.clone ? Pe.clone() : Pe; - 1 !== Be ? this._registerTargetForLateAnimationBinding(this, this._originalValue[fe]) : this._animationState.jE === ve.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[fe], Me[this._targetPath]) : Me[this._targetPath] = this._originalValue[fe] + this._currentValue : Me[this._targetPath] = this._currentValue, ee.jBe && ee.jBe(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.DK && this.DK.animationPropertiesOverride) {
          return "MorphTarget" === this.DK.getClassName?.() && null == this.DK._animationPropertiesOverride ? this._animation.jE : this.DK.animationPropertiesOverride.jE
        }
        return this._animation.jE
      }
      goToFrame(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const Pe = this._animation.getKeys();
        ee < Pe[0].frame ? ee = Pe[0].frame : ee > Pe[Pe.length - 1].frame && (ee = Pe[Pe.length - 1].frame);
        const Be = this._events;
        if (Be.length)
          for (let Ee = 0; Ee < Be.length; Ee++) Be[Ee].onlyOnce || (Be[Ee].isDone = Be[Ee].frame < ee);
        this._currentFrame = ee;
        const fe = this._animation._interpolate(ee, this._animationState);
        this.setValue(fe, Me)
      }
      _prepareForSpeedRatioChange(ee) {
        const Me = this._previousElapsedTime * (this._animation.framePerSecond * ee) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Me
      }
      animate(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Ne = this._animation,
          Qe = Ne.targetPropertyPath;
        if (!Qe || Qe.length < 1) return this._stopped = !0, !1;
        let Fe, ge = !0;
        const Ue = this._events;
        let Ke;
        if (this._coreRuntimeAnimation) Ke = Pe - Me, Fe = this._coreRuntimeAnimation.currentFrame, this._currentFrame = Fe, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let Ee;
          (Me < this._minFrame || Me > this._maxFrame) && (Me = this._minFrame), (Pe < this._minFrame || Pe > this._maxFrame) && (Pe = this._maxFrame), Ke = Pe - Me;
          let Qe = ee * (Ne.framePerSecond * fe) / 1e3 + this._absoluteFrameOffset,
            ke = 0,
            ie = !1;
          const de = Be && this._animationState.jE === ve.d.ANIMATIONLOOPMODE_YOYO;
          if (de) {
            const ee = (Qe - Me) / Ke,
              Pe = Math.sin(ee * Math.PI);
            Qe = Math.abs(Pe) * Ke + Me;
            const Be = Pe >= 0 ? 1 : -1;
            this._yoyoDirection !== Be && (ie = !0), this._yoyoDirection = Be
          }
          if (this._previousElapsedTime = ee, this._previousAbsoluteFrame = Qe, !Be && Pe >= Me && (Qe >= Ke && fe > 0 || Qe <= 0 && fe < 0)) ge = !1, ke = Ne.evaluate(Pe);
          else if (!Be && Me >= Pe && (Qe <= Ke && fe < 0 || Qe >= 0 && fe > 0)) ge = !1, ke = Ne.evaluate(Me);
          else if (this._animationState.jE !== ve.d.ANIMATIONLOOPMODE_CYCLE) {
            const ee = Pe.toString() + Me.toString();
            if (!this._offsetsCache[ee]) {
              this._animationState.repeatCount = 0, this._animationState.jE = ve.d.ANIMATIONLOOPMODE_CYCLE;
              const Be = Ne._interpolate(Me, this._animationState),
                fe = Ne._interpolate(Pe, this._animationState);
              switch (this._animationState.jE = this._getCorrectLoopMode(), Ne.dataType) {
                case ve.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ee] = fe - Be;
                  break;
                case ve.d.ANIMATIONTYPE_QUATERNION:
                case ve.d.ANIMATIONTYPE_VECTOR3:
                case ve.d.ANIMATIONTYPE_VECTOR2:
                case ve.d.ANIMATIONTYPE_SIZE:
                case ve.d.ANIMATIONTYPE_COLOR3:
                case ve.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ee] = fe.subtract(Be)
              }
              this._highLimitsCache[ee] = fe
            }
            ke = this._highLimitsCache[ee], Ee = this._offsetsCache[ee]
          }
          if (void 0 === Ee) switch (Ne.dataType) {
            case ve.d.ANIMATIONTYPE_FLOAT:
              Ee = 0;
              break;
            case ve.d.ANIMATIONTYPE_QUATERNION:
              Ee = ve.o;
              break;
            case ve.d.ANIMATIONTYPE_VECTOR3:
              Ee = ve.v;
              break;
            case ve.d.ANIMATIONTYPE_VECTOR2:
              Ee = ve.t;
              break;
            case ve.d.ANIMATIONTYPE_SIZE:
              Ee = ve.q;
              break;
            case ve.d.ANIMATIONTYPE_COLOR3:
              Ee = ve.j;
              break;
            case ve.d.ANIMATIONTYPE_COLOR4:
              Ee = ve.k
          }
          const me = this._host ? this._host.syncRoot : null;
          let Oe, Re = this._playbackFrames,
            ue = !1;
          if (me) {
            const ee = me.toFrame - me.fromFrame,
              Pe = me.masterFrame,
              Be = (Pe - me.fromFrame) / ee;
            Fe = Me + Ke * Be;
            const fe = me.getAnimations()[0];
            if (fe && 0 !== ee) {
              const ee = Ke * Be,
                Me = fe._playbackTo - fe._playbackFrom;
              if (0 !== Me && fe._playbackFrom <= me.fromFrame && fe._playbackTo >= me.toFrame) {
                Re = Ke * Math.round((fe._playbackFrames - (fe._currentFrame - fe._playbackFrom)) / Me) + ee
              } else ue = (Pe - this._playbackSyncMasterFrame) * (fe._playbackFrames - this._playbackSyncMasterPlayed) < 0, Re = ee;
              ue = ue || fe._playbackJumped, this._playbackSyncMasterPlayed = fe._playbackFrames, this._playbackSyncMasterFrame = Pe
            }
          } else Fe = Qe > 0 && Me > Pe || Qe < 0 && Me < Pe ? ge && 0 !== Ke ? Pe + Qe % Ke : Me : ge && 0 !== Ke ? Me + Qe % Ke : Pe;
          if (!de && (fe > 0 && this.currentFrame > Fe || fe < 0 && this.currentFrame < Fe) || de && ie) {
            this._onLoop();
            for (let ee = 0; ee < Ue.length; ee++) Ue[ee].onlyOnce || (Ue[ee].isDone = !1);
            this._animationState.key = fe > 0 ? 0 : Ne.getKeys().length - 1
          }
          if (this._currentFrame = Fe, this._animationState.repeatCount = 0 === Ke ? 0 : Qe / Ke | 0, this._animationState.highLimitValue = ke, this._animationState.offsetValue = Ee, this._playbackFrom = Me, this._playbackTo = Pe, this._playbackJumped = ue, this._playbackSyncRoot = me, me) Oe = Re;
          else if (ge) Oe = de ? Fe === Me && Qe === Pe ? Ke : Fe - Me : Qe;
          else {
            const ee = 0 !== Ke ? Math.floor(this._playbackFrames / Ke) : 0;
            Oe = (Fe === Pe ? ee + 1 : ee) * Ke
          }
          this._playbackFrames = Oe, this._playbackProgress = this._animationState.jE === ve.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Ke : Oe
        }
        const ke = Ne._interpolate(Fe, this._animationState);
        if (this.setValue(ke, Ee), Ue.length)
          for (let ie = 0; ie < Ue.length; ie++)
            if (Ke >= 0 && Fe >= Ue[ie].frame && Ue[ie].frame >= Me || Ke < 0 && Fe <= Ue[ie].frame && Ue[ie].frame <= Me) {
              const ee = Ue[ie];
              ee.isDone || (ee.onlyOnce && (Ue.splice(ie, 1), ie--), ee.isDone = !0, ee.action(Fe))
            } return ge || (this._stopped = !0), ge
      }
    }
    var Ae = Pe(42920);
    class ae {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(ee) {
        this._weight = -1 !== ee ? Math.min(Math.max(ee, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(ee) {
        for (let Me = 0; Me < this._runtimeAnimations.length; Me++) {
          this._runtimeAnimations[Me]._prepareForSpeedRatioChange(ee)
        }
        this._speedRatio = ee, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Qe = arguments.length > 6 ? arguments[6] : void 0,
          Fe = arguments.length > 7 ? arguments[7] : void 0,
          ge = arguments.length > 8 ? arguments[8] : void 0,
          Ue = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Me, this.fromFrame = Pe, this.toFrame = Be, this.loopAnimation = Ee, this.onAnimationEnd = Qe, this.onAnimationLoop = ge, this.isAdditive = Ue, this.playOrder = Ke, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.rK = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new fe.d, this.onAnimationLoopObservable = new fe.d, this._scene = ee, Fe && this.appendAnimations(Me, Fe), this._speedRatio = Ne, ee._activeAnimatables.push(this)
      }
      syncWith(ee) {
        if (this._syncRoot = ee, ee) {
          const ee = this._scene._activeAnimatables.indexOf(this);
          ee > -1 && (this._scene._activeAnimatables.splice(ee, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(ee, Me) {
        for (let Pe = 0; Pe < Me.length; Pe++) {
          const Be = Me[Pe],
            fe = new ne(ee, Be, this._scene, this);
          fe._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(fe)
        }
      }
      getAnimationByTargetProperty(ee) {
        const Me = this._runtimeAnimations;
        for (let Pe = 0; Pe < Me.length; Pe++)
          if (Me[Pe].animation.targetProperty === ee) return Me[Pe].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ee) {
        const Me = this._runtimeAnimations;
        for (let Pe = 0; Pe < Me.length; Pe++)
          if (Me[Pe].animation.targetProperty === ee) return Me[Pe];
        return null
      }
      reset() {
        const ee = this._runtimeAnimations;
        for (let Me = 0; Me < ee.length; Me++) ee[Me].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ee) {
        const Me = this._runtimeAnimations;
        for (let Pe = 0; Pe < Me.length; Pe++) Me[Pe].animation.enableBlending = !0, Me[Pe].animation.blendingSpeed = ee
      }
      disableBlending() {
        const ee = this._runtimeAnimations;
        for (let Me = 0; Me < ee.length; Me++) ee[Me].animation.enableBlending = !1
      }
      goToFrame(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = this._runtimeAnimations;
        if (Pe[0]) {
          const Me = Pe[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? Pe[0].currentFrame;
          const Be = 0 === this.speedRatio ? 0 : (ee - this._frameToSyncFromJump) / Me * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Be
        }
        for (let Be = 0; Be < Pe.length; Be++) Pe[Be].goToFrame(ee, Me ? this._weight : -1);
        this._goToFrame = ee
      }
      get paused() {
        return this.rK
      }
      pause() {
        this.rK || (this.rK = !0)
      }
      restart() {
        this.rK = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ee || Me) {
          const fe = this._scene._activeAnimatables.indexOf(this);
          if (fe > -1) {
            const Ee = this._runtimeAnimations;
            for (let Pe = Ee.length - 1; Pe >= 0; Pe--) {
              const Be = Ee[Pe];
              ee && Be.animation.name != ee || (Me && !Me(Be.target) || (Be.dispose(), Ee.splice(Pe, 1)))
            }
            0 == Ee.length && (Pe || this._scene._activeAnimatables.splice(fe, 1), Be || this._raiseOnAnimationEnd())
          }
        } else {
          const ee = this._scene._activeAnimatables.indexOf(this);
          if (ee > -1) {
            Pe || this._scene._activeAnimatables.splice(ee, 1);
            const Me = this._runtimeAnimations;
            for (let ee = 0; ee < Me.length; ee++) Me[ee].dispose();
            this._runtimeAnimations.length = 0, Be || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((ee => {
          this.onAnimationEndObservable.add((() => {
            ee(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(ee) {
        if (this.rK) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ee), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ee, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ee - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !ae.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Me = !1;
        const Pe = this._runtimeAnimations;
        let Be;
        for (Be = 0; Be < Pe.length; Be++) {
          const fe = Pe[Be].animate(ee - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Me = Me || fe
        }
        if (this.animationStarted = Me, !Me) {
          if (this.disposeOnEnd)
            for (Be = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Be, 1), Be = 0; Be < Pe.length; Be++) Pe[Be].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Me
      }
    }

    function oe(ee) {
      if (0 === ee.totalWeight && 0 === ee.totalAdditiveWeight) return ee.originalValue;
      let Me = 1;
      const Pe = Ee.o.qd[0],
        Be = Ee.o.qd[1],
        fe = Ee.o.Quaternion[0];
      let Ne = 0;
      const Qe = ee.animations[0],
        Fe = ee.originalValue;
      let ge, Ue = !1;
      if (ee.totalWeight < 1) ge = 1 - ee.totalWeight, Fe.decompose(Be, fe, Pe);
      else {
        if (Ne = 1, Me = ee.totalWeight, ge = Qe.weight / Me, 1 == ge) {
          if (!ee.totalAdditiveWeight) return Qe.currentValue;
          Ue = !0
        }
        Qe.currentValue.decompose(Be, fe, Pe)
      }
      if (!Ue) {
        Be.scaleInPlace(ge), Pe.scaleInPlace(ge), fe.scaleInPlace(ge);
        for (let Qe = Ne; Qe < ee.animations.length; Qe++) {
          const Ne = ee.animations[Qe];
          if (0 === Ne.weight) continue;
          ge = Ne.weight / Me;
          const Fe = Ee.o.qd[2],
            Ue = Ee.o.qd[3],
            Ke = Ee.o.Quaternion[1];
          Ne.currentValue.decompose(Ue, Ke, Fe), Ue.scaleAndAddToRef(ge, Be), Ke.scaleAndAddToRef(Ee.g.Dot(fe, Ke) > 0 ? ge : -ge, fe), Fe.scaleAndAddToRef(ge, Pe)
        }
        fe.normalize()
      }
      for (let ke = 0; ke < ee.additiveAnimations.length; ke++) {
        const Me = ee.additiveAnimations[ke];
        if (0 === Me.weight) continue;
        const Ne = Ee.o.qd[2],
          Qe = Ee.o.qd[3],
          Fe = Ee.o.Quaternion[1];
        Me.currentValue.decompose(Qe, Fe, Ne), Qe.multiplyToRef(Be, Qe), Ee.v.LerpToRef(Be, Qe, Me.weight, Be), fe.multiplyToRef(Fe, Fe), Ee.g.SlerpToRef(fe, Fe, Me.weight, fe), Ne.scaleAndAddToRef(Me.weight, Pe)
      }
      const Ke = Qe ? Qe._animationState.workValue : Ee.o.Matrix[0].clone();
      return Ee.e.ComposeToRef(Be, fe, Pe, Ke), Ke
    }

    function we(ee, Me) {
      if (0 === ee.totalWeight && 0 === ee.totalAdditiveWeight) return Me;
      const Pe = ee.animations[0],
        Be = ee.originalValue;
      let fe = Me;
      if (0 === ee.totalWeight && ee.totalAdditiveWeight > 0) fe.tV(Be);
      else if (1 === ee.animations.length) {
        if (Ee.g.SlerpToRef(Be, Pe.currentValue, Math.min(1, ee.totalWeight), fe), 0 === ee.totalAdditiveWeight) return fe
      } else if (ee.animations.length > 1) {
        let Pe, Ne, Qe = 1;
        if (ee.totalWeight < 1) {
          const Me = 1 - ee.totalWeight;
          Pe = [], Ne = [], Pe.push(Be), Ne.push(Me)
        } else {
          if (2 === ee.animations.length && (Ee.g.SlerpToRef(ee.animations[0].currentValue, ee.animations[1].currentValue, ee.animations[1].weight / ee.totalWeight, Me), 0 === ee.totalAdditiveWeight)) return Me;
          Pe = [], Ne = [], Qe = ee.totalWeight
        }
        for (let Me = 0; Me < ee.animations.length; Me++) {
          const Be = ee.animations[Me];
          Pe.push(Be.currentValue), Ne.push(Be.weight / Qe)
        }
        let Fe = 0;
        for (let ee = 0; ee < Pe.length;) ee ? (Fe += Ne[ee], Ee.g.SlerpToRef(fe, Pe[ee], Ne[ee] / Fe, fe), ee++) : (Ee.g.SlerpToRef(Pe[ee], Pe[ee + 1], Ne[ee + 1] / (Ne[ee] + Ne[ee + 1]), Me), fe = Me, Fe = Ne[ee] + Ne[ee + 1], ee += 2)
      }
      for (let Ne = 0; Ne < ee.additiveAnimations.length; Ne++) {
        const Me = ee.additiveAnimations[Ne];
        0 !== Me.weight && (fe.multiplyToRef(Me.currentValue, Ee.o.Quaternion[0]), Ee.g.SlerpToRef(fe, Ee.o.Quaternion[0], Me.weight, fe))
      }
      return fe
    }

    function Je(ee, Me) {
      Me && (Me.prototype.copyAnimationRange = function(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new ve.d(this.name, "_matrix", ee.animations[0].framePerSecond, ve.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const Ee = ee.animations[0].getRange(Me);
        if (!Ee) return !1;
        const Ne = Ee.from,
          Qe = Ee.to,
          Fe = ee.animations[0].getKeys(),
          ge = ee.length,
          Ue = ee.getParent(),
          Ke = this.getParent(),
          ke = Be && Ue && ge && this.length && ge !== this.length,
          ie = ke && Ke && Ue ? Ke.length / Ue.length : 1,
          de = Be && !Ke && fe && (1 !== fe.x || 1 !== fe.y || 1 !== fe.z),
          me = this.animations[0].getKeys();
        let Oe, Re, ue;
        for (let Ze = 0, Se = Fe.length; Ze < Se; Ze++) Oe = Fe[Ze], Oe.frame >= Ne && Oe.frame <= Qe && (Be ? (ue = Oe.value.clone(), ke ? (Re = ue.getTranslation(), ue.setTranslation(Re.scaleInPlace(ie))) : de && fe ? (Re = ue.getTranslation(), ue.setTranslation(Re.multiplyInPlace(fe))) : ue = Oe.value) : ue = Oe.value, me.push({
          frame: Oe.frame + Pe,
          value: ue
        }));
        return this.animations[0].createRange(Me, Ne + Pe, Qe + Pe), !0
      }), ee && (ee.prototype._animate = function(ee) {
        const Me = this._animationWrites,
          Pe = this._animationWriteCount;
        let Be = 0;
        for (let Ee = this._animationStepWriteCount; Ee < Pe; Ee++) {
          const ee = Me[Ee];
          ee.rO && -1 === ee.weight || (ee.rO = !0, Me[Ee] = Me[Be], Me[Be] = ee, Be++)
        }
        for (let Ee = Be; Ee < Pe; Ee++) {
          const ee = Me[Ee];
          ee.runtimeAnimation = null, ee.target = null
        }
        if (this._animationWriteCount = Be, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const fe = Ae.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = fe
        }
        this.deltaTime = void 0 !== ee ? ee : this.useConstantAnimationDeltaTime ? 16 : (fe - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = fe;
        const Ne = this._activeAnimatables;
        if (0 === Ne.length) return;
        this._animationTime += this.deltaTime;
        const Qe = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let Ee = 0; Ee < Ne.length; Ee++) {
          const ee = Ne[Ee];
          !ee._animate(Qe) && ee.disposeOnEnd && Ee--
        }! function(ee) {
          if (ee._registeredForLateAnimationBindings.length) {
            for (let Me = 0; Me < ee._registeredForLateAnimationBindings.length; Me++) {
              const Pe = ee._registeredForLateAnimationBindings.data[Me];
              for (const ee in Pe._lateAnimationHolders) {
                const Me = Pe._lateAnimationHolders[ee],
                  Be = Me.animations[0],
                  fe = Me.originalValue;
                if (void 0 === fe || null === fe) continue;
                const Ne = ve.d.AllowMatrixDecomposeForInterpolation && fe.m;
                let Qe = Pe[ee];
                if (Ne) Qe = oe(Me);
                else if (void 0 !== fe.w) Qe = we(Me, Qe || Ee.g.Identity());
                else {
                  let ee = 0,
                    Pe = 1;
                  const Ee = Be && Be._animationState.jE === ve.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Me.totalWeight < 1) Qe = Ee ? fe.clone ? fe.clone() : fe : Be && fe.scale ? fe.scale(1 - Me.totalWeight) : Be ? fe * (1 - Me.totalWeight) : fe.clone ? fe.clone() : fe;
                  else if (Be) {
                    Pe = Me.totalWeight;
                    const Ne = Be.weight / Pe;
                    Qe = 1 !== Ne ? Be.currentValue.scale ? Be.currentValue.scale(Ne) : Be.currentValue * Ne : (Me.animations.length > 1 || Me.additiveAnimations.length > 0) && Be.currentValue.clone ? Be.currentValue.clone() : Be.currentValue, Ee && (Qe.addToRef ? Qe.addToRef(fe, Qe) : Qe += fe), ee = 1
                  }
                  for (let Be = ee; Be < Me.animations.length; Be++) {
                    const ee = Me.animations[Be],
                      fe = ee.weight / Pe;
                    fe && (ee.currentValue.scaleAndAddToRef ? ee.currentValue.scaleAndAddToRef(fe, Qe) : Qe += ee.currentValue * fe)
                  }
                  for (let Be = 0; Be < Me.additiveAnimations.length; Be++) {
                    const ee = Me.additiveAnimations[Be],
                      Pe = ee.weight;
                    Pe && (ee.currentValue.scaleAndAddToRef ? ee.currentValue.scaleAndAddToRef(Pe, Qe) : Qe += ee.currentValue * Pe)
                  }
                }
                Pe[ee] = Qe
              }
              Pe._lateAnimationHolders = {}
            }
            ee._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ee.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ee, Me) => ee.playOrder - Me.playOrder))
      }, ee.prototype.beginWeightedAnimation = function(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          fe = arguments.length > 4 ? arguments[4] : void 0,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 ? arguments[7] : void 0,
          Fe = arguments.length > 8 ? arguments[8] : void 0,
          ge = arguments.length > 9 ? arguments[9] : void 0,
          Ue = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ke = this.beginAnimation(ee, Me, Pe, fe, Ee, Ne, Qe, !1, Fe, ge, Ue);
        return Ke.weight = Be, Ke
      }, ee.prototype.beginAnimation = function(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          Ee = arguments.length > 5 ? arguments[5] : void 0,
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Fe = arguments.length > 8 ? arguments[8] : void 0,
          ge = arguments.length > 9 ? arguments[9] : void 0,
          Ue = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (fe < 0) {
          const ee = Me;
          Me = Pe, Pe = ee, fe = -fe
        }
        Me > Pe && (fe = -fe), Qe && this.stopAnimation(ee, void 0, Fe), Ne || (Ne = new ae(this, ee, Me, Pe, Be, fe, Ee, void 0, ge, Ue));
        const Ke = !Fe || Fe(ee);
        if (ee.animations && Ke && Ne.appendAnimations(ee, ee.animations), ee.getAnimatables) {
          const Ue = ee.getAnimatables();
          for (let ee = 0; ee < Ue.length; ee++) this.beginAnimation(Ue[ee], Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge)
        }
        return Ne.reset(), Ne
      }, ee.prototype.beginHierarchyAnimation = function(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ne = arguments.length > 6 ? arguments[6] : void 0,
          Qe = arguments.length > 7 ? arguments[7] : void 0,
          Fe = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          ge = arguments.length > 9 ? arguments[9] : void 0,
          Ue = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Ke = ee.getDescendants(Me),
          ke = [];
        ke.push(this.beginAnimation(ee, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, void 0, Ue));
        for (const ie of Ke) ke.push(this.beginAnimation(ie, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, void 0, Ue));
        return ke
      }, ee.prototype.beginDirectAnimation = function(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (Ee < 0) {
          const ee = Pe;
          Pe = Be, Be = ee, Ee = -Ee
        }
        Pe > Be && (Ee = -Ee);
        return new ae(this, ee, Pe, Be, fe, Ee, arguments.length > 6 ? arguments[6] : void 0, Me, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ee.prototype.beginDirectHierarchyAnimation = function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        let ge = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Ue = ee.getDescendants(Me),
          Ke = [];
        Ke.push(this.beginDirectAnimation(ee, Pe, Be, fe, Ee, Ne, Qe, Fe, ge));
        for (const ke of Ue) Ke.push(this.beginDirectAnimation(ke, Pe, Be, fe, Ee, Ne, Qe, Fe, ge));
        return Ke
      }, ee.prototype.getAnimatableByTarget = function(ee) {
        for (let Me = 0; Me < this._activeAnimatables.length; Me++)
          if (this._activeAnimatables[Me].target === ee) return this._activeAnimatables[Me];
        return null
      }, ee.prototype.getAllAnimatablesByTarget = function(ee) {
        const Me = [];
        for (let Pe = 0; Pe < this._activeAnimatables.length; Pe++) this._activeAnimatables[Pe].target === ee && Me.push(this._activeAnimatables[Pe]);
        return Me
      }, ee.prototype.stopAnimation = function(ee, Me, Pe) {
        const Be = this.getAllAnimatablesByTarget(ee);
        for (const fe of Be) fe.stop(Me, Pe)
      }, ee.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ee = 0; ee < this._activeAnimatables.length; ee++) this._activeAnimatables[ee].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ee of this.animationGroups) ee.stop()
      })
    }
    ae.ProcessPausedAnimatables = !1;
    var Xe, le = Pe(39564),
      Ge = Pe(43225),
      Ve = Pe(42895);
    class ye extends Ge.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ee) {
        (ee.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.tV(ee), this._markAsDirtyAndDecompose())
      }
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ee, Me.oW(), !1), this.name = ee, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Me, this._localMatrix = Be?.clone() ?? Ee.e.Identity(), this._restMatrix = fe ?? this._localMatrix.clone(), this._bindMatrix = Ne ?? this._localMatrix.clone(), this._index = Qe, this._absoluteMatrix = new Ee.e, this._absoluteBindMatrix = new Ee.e, this._absoluteInverseBindMatrix = new Ee.e, this._finalMatrix = new Ee.e, Me.bones.push(this), this.setParent(Pe, !1), this._updateAbsoluteBindMatrices()
      }
      getClassName() {
        return "Bone"
      }
      getSkeleton() {
        return this._skeleton
      }
      get parent() {
        return this._parentNode
      }
      getParent() {
        return this.parent
      }
      getChildren() {
        return this.children
      }
      getIndex() {
        return null === this._index ? this.getSkeleton().bones.indexOf(this) : this._index
      }
      set parent(ee) {
        this.setParent(ee)
      }
      setParent(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ee) {
          if (this.parent) {
            const ee = this.parent.children.indexOf(this); - 1 !== ee && this.parent.children.splice(ee, 1)
          }
          this._parentNode = ee, this.parent && this.parent.children.push(this), Me && this._updateAbsoluteBindMatrices(), this.jBe()
        }
      }
      getLocalMatrix() {
        return this._compose(), this._localMatrix
      }
      getBindMatrix() {
        return this._bindMatrix
      }
      getBaseMatrix() {
        return this.getBindMatrix()
      }
      getRestMatrix() {
        return this._restMatrix
      }
      getRestPose() {
        return this.getRestMatrix()
      }
      setRestMatrix(ee) {
        this._restMatrix.tV(ee)
      }
      setRestPose(ee) {
        this.setRestMatrix(ee)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ee) {
        this.pMe(ee)
      }
      setBindPose(ee) {
        this.setBindMatrix(ee)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const ee = Ee.o.qd[0],
            Me = Ee.o.Quaternion[0],
            Pe = Ee.o.qd[1];
          this.getRestMatrix().decompose(ee, Me, Pe), this._linkedTransformNode.position.tV(Pe), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Ee.g.Identity(), this._linkedTransformNode.rotationQuaternion.tV(Me), this._linkedTransformNode.uK.tV(ee)
        } else this._matrix = this._restMatrix
      }
      getAbsoluteInverseBindMatrix() {
        return this._absoluteInverseBindMatrix
      }
      getInvertedAbsoluteTransform() {
        return this.getAbsoluteInverseBindMatrix()
      }
      getAbsoluteMatrix() {
        return this._skeleton.computeAbsoluteMatrices(), this._absoluteMatrix
      }
      getAbsoluteTransform() {
        return this.getAbsoluteMatrix()
      }
      linkTransformNode(ee) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = ee, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.KBe
      }
      set position(ee) {
        this._decompose(), this.KBe.tV(ee), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(ee) {
        this.setRotation(ee)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(ee) {
        this.setRotationQuaternion(ee)
      }
      get uK() {
        return this.getScale()
      }
      set uK(ee) {
        this.setScale(ee)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Ee.v.Zero(), this._localRotation = Ee.g.Zero(), this.KBe = Ee.v.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.KBe))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Ee.e.ComposeToRef(this._localScaling, this._localRotation, this.KBe, this._localMatrix)) : this._needToCompose = !1)
      }
      pMe(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.tV(ee), Me && this._updateAbsoluteBindMatrices(), Pe ? this._matrix = ee : this.jBe()
      }
      _updateAbsoluteBindMatrices(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ee || (ee = this._bindMatrix), this.parent ? ee.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.tV(ee), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Me)
          for (let Pe = 0; Pe < this.children.length; Pe++) this.children[Pe]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      jBe() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.jBe(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.jBe(), this._needToDecompose = !0
      }
      _updatePosition(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const fe = this.getLocalMatrix();
        if (0 == Me) Be ? (fe.addAtIndex(12, ee.x), fe.addAtIndex(13, ee.y), fe.addAtIndex(14, ee.z)) : fe.setTranslationFromFloats(ee.x, ee.y, ee.z);
        else {
          const Me = ye._TmpMats[0],
            Ne = ye._TmpVecs[0];
          this.parent ? (Me.tV(this.parent.getAbsoluteMatrix()), Pe && Me.multiplyToRef(Pe.getWorldMatrix(), Me)) : Ee.e.IdentityToRef(Me), Be && Me.setTranslationFromFloats(0, 0, 0), Me.invert(), Ee.v.TransformCoordinatesToRef(ee, Me, Ne), Be ? (fe.addAtIndex(12, Ne.x), fe.addAtIndex(13, Ne.y), fe.addAtIndex(14, Ne.z)) : fe.setTranslationFromFloats(Ne.x, Ne.y, Ne.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ee, Me, Pe, !0)
      }
      setPosition(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ee, Me, Pe, !1)
      }
      setAbsolutePosition(ee, Me) {
        this.setPosition(ee, 1, Me)
      }
      scale(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fe = this.getLocalMatrix(),
          Ne = ye._TmpMats[0];
        Ee.e.ScalingToRef(ee, Me, Pe, Ne), Ne.multiplyToRef(fe, fe), Ne.invert();
        for (const Ee of this.children) {
          const Be = Ee.getLocalMatrix();
          Be.multiplyToRef(Ne, Be), Be.multiplyAtIndex(12, ee), Be.multiplyAtIndex(13, Me), Be.multiplyAtIndex(14, Pe), Ee._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Be)
          for (const Ee of this.children) Ee.scale(ee, Me, Pe, Be)
      }
      setScale(ee) {
        this._decompose(), this._localScaling.tV(ee), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ee) {
        this._decompose(), ee.tV(this._localScaling)
      }
      setYawPitchRoll(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fe = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Be) {
          const Ne = ye._TmpQuat;
          return Ee.g.RotationYawPitchRollToRef(ee, Me, Pe, Ne), void this.setRotationQuaternion(Ne, Be, fe)
        }
        const Ne = ye._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ne, fe)) return;
        const Qe = ye._TmpMats[1];
        Ee.e.RotationYawPitchRollToRef(ee, Me, Pe, Qe), Ne.multiplyToRef(Qe, Qe), this._rotateWithMatrix(Qe, Be, fe)
      }
      rotate(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        const fe = ye._TmpMats[0];
        fe.setTranslationFromFloats(0, 0, 0), Ee.e.RotationAxisToRef(ee, Me, fe), this._rotateWithMatrix(fe, Pe, Be)
      }
      setAxisAngle(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === Pe) {
          const fe = ye._TmpQuat;
          return Ee.g.RotationAxisToRef(ee, Me, fe), void this.setRotationQuaternion(fe, Pe, Be)
        }
        const fe = ye._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(fe, Be)) return;
        const Ne = ye._TmpMats[1];
        Ee.e.RotationAxisToRef(ee, Me, Ne), fe.multiplyToRef(Ne, Ne), this._rotateWithMatrix(Ne, Pe, Be)
      }
      setRotation(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ee.y, ee.x, ee.z, Me, Pe)
      }
      setRotationQuaternion(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Me) return this._decompose(), this._localRotation.tV(ee), void this._markAsDirtyAndCompose();
        const Be = ye._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Be, Pe)) return;
        const fe = ye._TmpMats[1];
        Ee.e.FromQuaternionToRef(ee, fe), Be.multiplyToRef(fe, fe), this._rotateWithMatrix(fe, Me, Pe)
      }
      setRotationMatrix(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Me) {
          const Be = ye._TmpQuat;
          return Ee.g.FromRotationMatrixToRef(ee, Be), void this.setRotationQuaternion(Be, Me, Pe)
        }
        const Be = ye._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Be, Pe)) return;
        const fe = ye._TmpMats[1];
        fe.tV(ee), Be.multiplyToRef(ee, fe), this._rotateWithMatrix(fe, Me, Pe)
      }
      _rotateWithMatrix(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = this.getLocalMatrix(),
          fe = Be.m[12],
          Ee = Be.m[13],
          Ne = Be.m[14],
          Qe = this.getParent(),
          Fe = ye._TmpMats[3],
          ge = ye._TmpMats[4];
        Qe && 1 == Me ? (Pe ? (Fe.tV(Pe.getWorldMatrix()), Qe.getAbsoluteMatrix().multiplyToRef(Fe, Fe)) : Fe.tV(Qe.getAbsoluteMatrix()), ge.tV(Fe), ge.invert(), Be.multiplyToRef(Fe, Be), Be.multiplyToRef(ee, Be), Be.multiplyToRef(ge, Be)) : 1 == Me && Pe ? (Fe.tV(Pe.getWorldMatrix()), ge.tV(Fe), ge.invert(), Be.multiplyToRef(Fe, Be), Be.multiplyToRef(ee, Be), Be.multiplyToRef(ge, Be)) : Be.multiplyToRef(ee, Be), Be.setTranslationFromFloats(fe, Ee, Ne), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ee, Me) {
        const Pe = ye._TmpMats[2];
        return ee.tV(this.getAbsoluteMatrix()), Me ? (ee.multiplyToRef(Me.getWorldMatrix(), ee), Ee.e.ScalingToRef(Me.uK.x, Me.uK.y, Me.uK.z, Pe)) : Ee.e.IdentityToRef(Pe), ee.invert(), !isNaN(ee.m[0]) && (Pe.multiplyAtIndex(0, this._scalingDeterminant), ee.multiplyToRef(Pe, ee), !0)
      }
      pI() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = Ee.v.Zero();
        return this.getPositionToRef(ee, Me, Pe), Pe
      }
      getPositionToRef() {
        let ee = arguments.length > 1 ? arguments[1] : void 0,
          Me = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ee = this.getLocalMatrix();
          Me.x = ee.m[12], Me.y = ee.m[13], Me.z = ee.m[14]
        } else {
          const Pe = ye._TmpMats[0].tV(this.getAbsoluteMatrix());
          ee && Pe.multiplyToRef(ee.getWorldMatrix(), Pe), Me.x = Pe.m[12], Me.y = Pe.m[13], Me.z = Pe.m[14]
        }
      }
      getAbsolutePosition() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Me = Ee.v.Zero();
        return this.getPositionToRef(1, ee, Me), Me
      }
      getAbsolutePositionToRef(ee, Me) {
        this.getPositionToRef(1, ee, Me)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.tV(this._localMatrix);
          const ee = this._skeleton.getPoseMatrix();
          ee && this._absoluteMatrix.multiplyToRef(ee, this._absoluteMatrix)
        }
        const ee = this.children,
          Me = ee.length;
        for (let Pe = 0; Pe < Me; Pe++) ee[Pe].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      Mee(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = Ee.v.Zero();
        return this.getDirectionToRef(ee, Me, Pe), Pe
      }
      getDirectionToRef(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = ye._TmpMats[0].tV(this.getAbsoluteMatrix());
        Me && Be.multiplyToRef(Me.getWorldMatrix(), Be), Ee.v.TransformNormalToRef(ee, Be, Pe), Pe.normalize()
      }
      getRotation() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = Ee.v.Zero();
        return this.getRotationToRef(ee, Me, Pe), Pe
      }
      getRotationToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = ye._TmpQuat;
        this.getRotationQuaternionToRef(ee, Me, Be), Be.toEulerAnglesToRef(Pe)
      }
      getRotationQuaternion() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = Ee.g.Identity();
        return this.getRotationQuaternionToRef(ee, Me, Pe), Pe
      }
      getRotationQuaternionToRef() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Me = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Me.tV(this._localRotation);
        else {
          const Pe = ye._TmpMats[0],
            Be = this.getAbsoluteMatrix();
          ee ? Be.multiplyToRef(ee.getWorldMatrix(), Pe) : Pe.tV(Be), Pe.multiplyAtIndex(0, this._scalingDeterminant), Pe.multiplyAtIndex(1, this._scalingDeterminant), Pe.multiplyAtIndex(2, this._scalingDeterminant), Pe.decompose(void 0, Me, void 0)
        }
      }
      getRotationMatrix() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 ? arguments[1] : void 0;
        const Pe = Ee.e.Identity();
        return this.getRotationMatrixToRef(ee, Me, Pe), Pe
      }
      getRotationMatrixToRef() {
        let ee = arguments.length > 1 ? arguments[1] : void 0,
          Me = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Me);
        else {
          const Pe = ye._TmpMats[0],
            Be = this.getAbsoluteMatrix();
          ee ? Be.multiplyToRef(ee.getWorldMatrix(), Pe) : Pe.tV(Be), Pe.multiplyAtIndex(0, this._scalingDeterminant), Pe.multiplyAtIndex(1, this._scalingDeterminant), Pe.multiplyAtIndex(2, this._scalingDeterminant), Pe.getRotationMatrixToRef(Me)
        }
      }
      getAbsolutePositionFromLocal(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = Ee.v.Zero();
        return this.getAbsolutePositionFromLocalToRef(ee, Me, Pe), Pe
      }
      getAbsolutePositionFromLocalToRef(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = ye._TmpMats[0].tV(this.getAbsoluteMatrix());
        Me && Be.multiplyToRef(Me.getWorldMatrix(), Be), Ee.v.TransformCoordinatesToRef(ee, Be, Pe)
      }
      getLocalPositionFromAbsolute(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Pe = Ee.v.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ee, Me, Pe), Pe
      }
      getLocalPositionFromAbsoluteToRef(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const Be = ye._TmpMats[0].tV(this.getAbsoluteMatrix());
        Me && Be.multiplyToRef(Me.getWorldMatrix(), Be), Be.invert(), Ee.v.TransformCoordinatesToRef(ee, Be, Pe)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ee = this._skeleton.bones.indexOf(this);
        if (-1 !== ee && this._skeleton.bones.splice(ee, 1), this._parentNode && this._parentNode.children) {
          const ee = this._parentNode.children,
            Me = ee.indexOf(this); - 1 !== Me && ee.splice(Me, 1)
        }
        super.dispose()
      }
    }
    ye._TmpVecs = (0, le.c)(2, Ee.v.Zero), ye._TmpQuat = Ee.g.Identity(), ye._TmpMats = (0, le.c)(5, Ee.e.Identity), (Xe = ye.prototype).copyAnimationRange ?? (Xe.copyAnimationRange = (0, Ve.g)("Bone", "copyAnimationRange"));
    var Le = Pe(43100);
    let Ce = !1;
    var We = Pe(42979),
      Ye = Pe(43322),
      Te = Pe(43338),
      xe = Pe(43331),
      He = Pe(43125);

    function qe(ee, Me) {
      const Pe = (0, ie.RandomRange)(0, 1);
      Ue.c.LerpToRef(Me.color1, Me.color2, Pe, ee.color)
    }

    function ze(ee, Me) {
      Me.colorDead.subtractToRef(ee.color, Me._colorDiff), Me._colorDiff.scaleToRef(1 / ee.lifeTime, ee.colorStep)
    }

    function pe(ee, Me) {
      ee._properties.currentColorGradient = Me._colorGradients[0], ee._properties.currentColorGradient.getColorToRef(ee.color), ee._properties.currentColor1.tV(ee.color), Me._colorGradients.length > 1 ? Me._colorGradients[1].getColorToRef(ee._properties.currentColor2) : ee._properties.currentColor2.tV(ee.color)
    }

    function ce(ee, Me) {
      const Pe = Me._colorGradients;
      Be.i.GetCurrentGradient(Me._ratio, Pe, ((Me, Pe, Be) => {
        Me !== ee._properties.currentColorGradient && (ee._properties.currentColor1.tV(ee._properties.currentColor2), Pe.getColorToRef(ee._properties.currentColor2), ee._properties.currentColorGradient = Me), Ue.c.LerpToRef(ee._properties.currentColor1, ee._properties.currentColor2, Be, ee.color), ee.color.a < 0 && (ee.color.a = 0)
      }))
    }

    function je(ee, Me) {
      ee.colorStep.scaleToRef(Me._scaledUpdateSpeed, Me._scaledColorStep), ee.color.addInPlace(Me._scaledColorStep), ee.color.a < 0 && (ee.color.a = 0)
    }

    function se(ee, Me) {
      Be.i.GetCurrentGradient(Me._ratio, Me._angularSpeedGradients, ((Me, Pe, Be) => {
        Me !== ee._properties.currentAngularSpeedGradient && (ee._properties.currentAngularSpeed1 = ee._properties.currentAngularSpeed2, ee._properties.currentAngularSpeed2 = Pe.getFactor(), ee._properties.currentAngularSpeedGradient = Me), ee.angularSpeed = (0, ie.Lerp)(ee._properties.currentAngularSpeed1, ee._properties.currentAngularSpeed2, Be)
      }))
    }

    function he(ee, Me) {
      ee.angle += ee.angularSpeed * Me._scaledUpdateSpeed
    }

    function te(ee, Me) {
      Me.particleEmitterType.startDirectionFunction(Me._emitterWorldMatrix, ee.direction, ee, Me.isLocal, Me._emitterInverseWorldMatrix)
    }

    function eM(ee, Me) {
      Me.startDirectionFunction(Me._emitterWorldMatrix, ee.direction, ee, Me.isLocal)
    }

    function MM(ee, Me) {
      ee._properties.currentVelocityGradient = Me._velocityGradients[0], ee._properties.currentVelocity1 = ee._properties.currentVelocityGradient.getFactor(), Me._velocityGradients.length > 1 ? ee._properties.currentVelocity2 = Me._velocityGradients[1].getFactor() : ee._properties.currentVelocity2 = ee._properties.currentVelocity1
    }

    function PM(ee, Me) {
      ee._properties.currentLimitVelocityGradient = Me._limitVelocityGradients[0], ee._properties.currentLimitVelocity1 = ee._properties.currentLimitVelocityGradient.getFactor(), Me._limitVelocityGradients.length > 1 ? ee._properties.currentLimitVelocity2 = Me._limitVelocityGradients[1].getFactor() : ee._properties.currentLimitVelocity2 = ee._properties.currentLimitVelocity1
    }

    function BM(ee, Me) {
      Be.i.GetCurrentGradient(Me._ratio, Me._velocityGradients, ((Me, Pe, Be) => {
        Me !== ee._properties.currentVelocityGradient && (ee._properties.currentVelocity1 = ee._properties.currentVelocity2, ee._properties.currentVelocity2 = Pe.getFactor(), ee._properties.currentVelocityGradient = Me), ee._properties.directionScale *= (0, ie.Lerp)(ee._properties.currentVelocity1, ee._properties.currentVelocity2, Be)
      }))
    }

    function fM(ee, Me) {
      Be.i.GetCurrentGradient(Me._ratio, Me._limitVelocityGradients, ((Pe, Be, fe) => {
        Pe !== ee._properties.currentLimitVelocityGradient && (ee._properties.currentLimitVelocity1 = ee._properties.currentLimitVelocity2, ee._properties.currentLimitVelocity2 = Be.getFactor(), ee._properties.currentLimitVelocityGradient = Pe);
        const Ee = (0, ie.Lerp)(ee._properties.currentLimitVelocity1, ee._properties.currentLimitVelocity2, fe);
        ee.direction.length() > Ee && ee.direction.scaleInPlace(Me.limitVelocityDamping)
      }))
    }

    function EM(ee) {
      ee.direction.scaleToRef(ee._properties.directionScale, ee._properties.scaledDirection)
    }

    function NM(ee, Me) {
      Me.particleEmitterType.startPositionFunction(Me._emitterWorldMatrix, ee.position, ee, Me.isLocal)
    }

    function QM(ee, Me) {
      Me.startPositionFunction(Me._emitterWorldMatrix, ee.position, ee, Me.isLocal)
    }

    function FM(ee, Me) {
      ee._properties.localPosition ? ee._properties.localPosition.tV(ee.position) : ee._properties.localPosition = ee.position.clone(), Ee.v.TransformCoordinatesToRef(ee._properties.localPosition, Me._emitterWorldMatrix, ee.position)
    }

    function gM(ee, Me) {
      Me.isLocal && ee._properties.localPosition ? (ee._properties.localPosition.addInPlace(ee._properties.scaledDirection), Ee.v.TransformCoordinatesToRef(ee._properties.localPosition, Me._emitterWorldMatrix, ee.position)) : ee.position.addInPlace(ee._properties.scaledDirection)
    }

    function UM(ee, Me) {
      ee._properties.currentDragGradient = Me._dragGradients[0], ee._properties.currentDrag1 = ee._properties.currentDragGradient.getFactor(), Me._dragGradients.length > 1 ? ee._properties.currentDrag2 = Me._dragGradients[1].getFactor() : ee._properties.currentDrag2 = ee._properties.currentDrag1
    }

    function KM(ee, Me) {
      Be.i.GetCurrentGradient(Me._ratio, Me._dragGradients, ((Me, Pe, Be) => {
        Me !== ee._properties.currentDragGradient && (ee._properties.currentDrag1 = ee._properties.currentDrag2, ee._properties.currentDrag2 = Pe.getFactor(), ee._properties.currentDragGradient = Me);
        const fe = (0, ie.Lerp)(ee._properties.currentDrag1, ee._properties.currentDrag2, Be);
        ee._properties.scaledDirection.scaleInPlace(1 - fe)
      }))
    }

    function kM(ee, Me) {
      ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2 ? (ee._properties.randomNoiseCoordinates1.FPe(Math.random(), Math.random(), Math.random()), ee._properties.randomNoiseCoordinates2.FPe(Math.random(), Math.random(), Math.random())) : (ee._properties.randomNoiseCoordinates1 = new Ee.v(Math.random(), Math.random(), Math.random()), ee._properties.randomNoiseCoordinates2 = new Ee.v(Math.random(), Math.random(), Math.random()))
    }

    function iM(ee, Me) {
      const Pe = Me._noiseTextureData,
        Be = Me._noiseTextureSize;
      if (Pe && Be && ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2) {
        const fe = Me._fetchR(ee._properties.randomNoiseCoordinates1.x, ee._properties.randomNoiseCoordinates1.y, Be.width, Be.height, Pe),
          Ne = Me._fetchR(ee._properties.randomNoiseCoordinates1.z, ee._properties.randomNoiseCoordinates2.x, Be.width, Be.height, Pe),
          Qe = Me._fetchR(ee._properties.randomNoiseCoordinates2.y, ee._properties.randomNoiseCoordinates2.z, Be.width, Be.height, Pe),
          Fe = Ee.o.qd[0],
          ge = Ee.o.qd[1];
        Fe.FPe((2 * fe - 1) * Me.noiseStrength.x, (2 * Ne - 1) * Me.noiseStrength.y, (2 * Qe - 1) * Me.noiseStrength.z), Fe.scaleToRef(Me._tempScaledUpdateSpeed, ge), ee.direction.addInPlace(ge)
      }
    }

    function dM(ee, Me) {
      Me.gravity.scaleToRef(Me._tempScaledUpdateSpeed, Me._scaledGravity), ee.direction.addInPlace(Me._scaledGravity)
    }

    function mM(ee, Me) {
      ee.size = (0, ie.RandomRange)(Me.minSize, Me.maxSize), ee.scale.FPe((0, ie.RandomRange)(Me.minScaleX, Me.maxScaleX), (0, ie.RandomRange)(Me.minScaleY, Me.maxScaleY))
    }

    function OM(ee, Me) {
      ee._properties.currentSizeGradient = Me._sizeGradients[0], ee._properties.currentSize1 = ee._properties.currentSizeGradient.getFactor(), ee.size = ee._properties.currentSize1, Me._sizeGradients.length > 1 ? ee._properties.currentSize2 = Me._sizeGradients[1].getFactor() : ee._properties.currentSize2 = ee._properties.currentSize1, ee.scale.FPe((0, ie.RandomRange)(Me.minScaleX, Me.maxScaleX), (0, ie.RandomRange)(Me.minScaleY, Me.maxScaleY))
    }

    function RM(ee, Me) {
      const Pe = Me._actualFrame / Me.targetStopDuration;
      Be.i.GetCurrentGradient(Pe, Me._startSizeGradients, ((Pe, Be, fe) => {
        Pe !== Me._currentStartSizeGradient && (Me._currentStartSize1 = Me._currentStartSize2, Me._currentStartSize2 = Be.getFactor(), Me._currentStartSizeGradient = Pe);
        const Ee = (0, ie.Lerp)(Me._currentStartSize1, Me._currentStartSize2, fe);
        ee.scale.scaleInPlace(Ee)
      }))
    }

    function uM(ee, Me) {
      Be.i.GetCurrentGradient(Me._ratio, Me._sizeGradients, ((Me, Pe, Be) => {
        Me !== ee._properties.currentSizeGradient && (ee._properties.currentSize1 = ee._properties.currentSize2, ee._properties.currentSize2 = Pe.getFactor(), ee._properties.currentSizeGradient = Me), ee.size = (0, ie.Lerp)(ee._properties.currentSize1, ee._properties.currentSize2, Be)
      }))
    }

    function ZM(ee, Me) {
      ee.remapData = new Ee.x(0, 1, 0, 1)
    }

    function SM(ee, Me) {
      Me._colorRemapGradients && Me._colorRemapGradients.length > 0 && Be.i.GetCurrentGradient(Me._ratio, Me._colorRemapGradients, ((Me, Pe, Be) => {
        const fe = (0, ie.Lerp)(Me.factor1, Pe.factor1, Be),
          Ee = (0, ie.Lerp)(Me.factor2, Pe.factor2, Be);
        ee.remapData.x = fe, ee.remapData.y = Ee - fe
      })), Me._alphaRemapGradients && Me._alphaRemapGradients.length > 0 && Be.i.GetCurrentGradient(Me._ratio, Me._alphaRemapGradients, ((Me, Pe, Be) => {
        const fe = (0, ie.Lerp)(Me.factor1, Pe.factor1, Be),
          Ee = (0, ie.Lerp)(Me.factor2, Pe.factor2, Be);
        ee.remapData.z = fe, ee.remapData.w = Ee - fe
      }))
    }

    function rM(ee, Me) {
      const Pe = (0, ie.Clamp)(Me._actualFrame / Me.targetStopDuration);
      Be.i.GetCurrentGradient(Pe, Me._lifeTimeGradients, ((Me, Be) => {
        const fe = Me,
          Ee = Be,
          Ne = fe.getFactor(),
          Qe = Ee.getFactor(),
          Fe = (Pe - fe.gradient) / (Ee.gradient - fe.gradient);
        ee.lifeTime = (0, ie.Lerp)(Ne, Qe, Fe)
      })), Me._emitPower = (0, ie.RandomRange)(Me.minEmitPower, Me.maxEmitPower)
    }

    function IM(ee, Me) {
      ee.lifeTime = (0, ie.RandomRange)(Me.minLifeTime, Me.maxLifeTime), Me._emitPower = (0, ie.RandomRange)(Me.minEmitPower, Me.maxEmitPower)
    }

    function DM(ee, Me) {
      0 === Me._emitPower ? (ee._properties.initialDirection ? ee._properties.initialDirection.tV(ee.direction) : ee._properties.initialDirection = ee.direction.clone(), ee.direction.set(0, 0, 0)) : (ee._properties.initialDirection = null, ee.direction.scaleInPlace(Me._emitPower)), ee.direction.addInPlace(Me._inheritedVelocityOffset)
    }

    function bM(ee, Me) {
      ee.angularSpeed = (0, ie.RandomRange)(Me.minAngularSpeed, Me.maxAngularSpeed), ee.angle = (0, ie.RandomRange)(Me.minInitialRotation, Me.maxInitialRotation)
    }

    function vM(ee, Me) {
      ee._properties.currentAngularSpeedGradient = Me._angularSpeedGradients[0], ee.angularSpeed = ee._properties.currentAngularSpeedGradient.getFactor(), ee._properties.currentAngularSpeed1 = ee.angularSpeed, Me._angularSpeedGradients.length > 1 ? ee._properties.currentAngularSpeed2 = Me._angularSpeedGradients[1].getFactor() : ee._properties.currentAngularSpeed2 = ee._properties.currentAngularSpeed1, ee.angle = (0, ie.RandomRange)(Me.minInitialRotation, Me.maxInitialRotation)
    }

    function nM(ee, Me) {
      ee._properties.initialStartSpriteCellId = Me.startSpriteCellID, ee._properties.initialEndSpriteCellId = Me.endSpriteCellID, ee._properties.initialSpriteCellLoop = Me.spriteCellLoop
    }

    function AM(ee, Me) {
      ee.previousItem = Me.previousItem, ee.nextItem = Me, Me.previousItem && (Me.previousItem.nextItem = ee), Me.previousItem = ee
    }

    function aM(ee, Me) {
      ee.previousItem = Me, ee.nextItem = Me.nextItem, Me.nextItem && (Me.nextItem.previousItem = ee), Me.nextItem = ee
    }

    function oM(ee) {
      ee.previousItem && (ee.previousItem.nextItem = ee.nextItem), ee.nextItem && (ee.nextItem.previousItem = ee.previousItem)
    }
    var wM = Pe(43385);
    class JM extends Ie {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ee) {
        this._startDirectionFunction !== ee && (this._startDirectionFunction = ee, this._directionCreation.process = ee ? eM : te)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ee) {
        this._startPositionFunction !== ee && (this._startPositionFunction = ee, this._positionCreation.process = ee ? QM : NM)
      }
      set onDispose(ee) {
        this._onDisposeObserver && this.zW.remove(this._onDisposeObserver), this._onDisposeObserver = this.zW.add(ee)
      }
      get mG() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ee) {
        this._useRampGradients !== ee && (this._useRampGradients = ee, this._resetEffect(), ee ? (this._rampCreation = {
          process: ZM,
          previousItem: null,
          nextItem: null
        }, aM(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: SM,
          previousItem: null,
          nextItem: null
        }, aM(this._remapGradientProcessing, this._gravityProcessing))) : (oM(this._rampCreation), oM(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ee) {
        this._isLocal !== ee && (this._isLocal = ee, ee ? (this._isLocalCreation = {
          process: FM,
          previousItem: null,
          nextItem: null
        }, aM(this._isLocalCreation, this._positionCreation)) : oM(this._isLocalCreation))
      }
      get particles() {
        return this._particles
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ee) {
        this._animationSheetEnabled !== ee && (this._animationSheetEnabled = ee, ee ? (this._sheetCreation = {
          process: nM,
          previousItem: null,
          nextItem: null
        }, aM(this._sheetCreation, this._colorDeadCreation)) : oM(this._sheetCreation), this._reset())
      }
      getActiveCount() {
        return this._particles.length
      }
      getClassName() {
        return "ParticleSystem"
      }
      isStopping() {
        return this._stopped && this.isAlive()
      }
      getCustomEffect() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ee]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ee] ?? this._customWrappers[0]
      }
      setCustomEffect(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Me] = new Ye.b(this._engine), this._customWrappers[Me].effect = ee, this._customWrappers[Me].drawContext && (this._customWrappers[Me].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new fe.d), this._onBeforeDrawParticlesObservable
      }
      get vertexShaderName() {
        return "particles"
      }
      get vertexBuffers() {
        return this._vertexBuffers
      }
      get indexBuffer() {
        return this._indexBuffer
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ee) {
        if (this.noiseTexture !== ee) {
          if (this._noiseTexture = ee, !ee) return oM(this._noiseCreation), void oM(this._noiseProcessing);
          this._noiseCreation = {
            process: kM,
            previousItem: null,
            nextItem: null
          }, aM(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: iM,
            previousItem: null,
            nextItem: null
          }, aM(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          ge = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Ce || (Ce = !0, Je(Le.d, ye)), (0, We.b)(), super(ee), this._emitterInverseWorldMatrix = Ee.e.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Ee.v, this.zW = new fe.d, this.onStoppedObservable = new fe.d, this.onStartedObservable = new fe.d, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Ue.c(0, 0, 0, 0), this._colorDiff = new Ue.c(0, 0, 0, 0), this._scaledGravity = Ee.v.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ee => {}, this.recycleParticle = ee => {
          const Me = this._particles.pop();
          Me !== ee && Me.copyTo(ee), Me.metadata = null, this._stockParticles.push(Me)
        }, this._createParticle = () => {
          let ee;
          return 0 !== this._stockParticles.length ? (ee = this._stockParticles.pop(), ee._reset()) : ee = new be(this), this._prepareParticle(ee), ee
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Me, this._epsilon = Qe, Pe && "Scene" !== Pe.getClassName() ? (this._engine = Pe, this.defaultProjectionMatrix = Ee.e.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Pe || Fe.c.LastCreatedScene, this._engine = this._scene.xd(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.GJ.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: IM,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: NM,
          previousItem: null,
          nextItem: null
        }, aM(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: te,
          previousItem: null,
          nextItem: null
        }, aM(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: DM,
          previousItem: null,
          nextItem: null
        }, aM(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: mM,
          previousItem: null,
          nextItem: null
        }, aM(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: bM,
          previousItem: null,
          nextItem: null
        }, aM(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: qe,
          previousItem: null,
          nextItem: null
        }, aM(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: ze,
          previousItem: null,
          nextItem: null
        }, aM(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, ge || (this._colorProcessing = {
          process: je,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: he,
          previousItem: null,
          nextItem: null
        }, aM(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: EM,
          previousItem: null,
          nextItem: null
        }, aM(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: gM,
          previousItem: null,
          nextItem: null
        }, aM(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: dM,
          previousItem: null,
          nextItem: null
        }, aM(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Ne, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Ye.b(this._engine)
        }, this._customWrappers[0].effect = Be, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Ke.c, this.updateFunction = ee => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ee => {
            this._noiseTextureData = ee
          })));
          const Me = ee === this._particles;
          for (let Pe = 0; Pe < ee.length; Pe++) {
            const Be = ee[Pe];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const fe = Be.age;
            if (Be.age += this._tempScaledUpdateSpeed, Be.age > Be.lifeTime) {
              const ee = Be.age - fe,
                Me = Be.lifeTime - fe;
              this._tempScaledUpdateSpeed = Me * this._tempScaledUpdateSpeed / ee, Be.age = Be.lifeTime
            }
            this._ratio = Be.age / Be.lifeTime, Be._properties.directionScale = this._tempScaledUpdateSpeed;
            let Ee = this._updateQueueStart;
            for (; Ee;) Ee.process(Be, this), Ee = Ee.nextItem;
            if (this._isAnimationSheetEnabled && !ge && Be.updateCellIndex(), Be._inheritParticleInfoToSubEmitters(), Be.age >= Be.lifeTime) {
              if (this._emitFromParticle(Be), Be._properties.attachedSubEmitters) {
                for (const ee of Be._properties.attachedSubEmitters) ee.particleSystem.disposeOnStop = !0, ee.particleSystem.stop();
                Be._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Be), Me && Pe--
            } else;
          }
        }
      }
      serialize(ee) {
        throw new Error("Method not implemented.")
      }
      clone(ee, Me) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = rM : this._lifeTimeCreation.process = IM
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: RM,
          previousItem: null,
          nextItem: null
        }, aM(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (oM(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ee) {
        this.targetStopDuration !== ee && (this._targetStopDuration = ee, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ee, Me, Pe) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ee, Me, Pe), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ee) {
        return this._removeFactorGradient(this._lifeTimeGradients, ee), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ee, Me, Pe) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = OM, this._sizeGradientProcessing = {
          process: uM,
          previousItem: null,
          nextItem: null
        }, AM(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ee, Me, Pe), this
      }
      removeSizeGradient(ee) {
        return this._removeFactorGradient(this._sizeGradients, ee), 0 === this._sizeGradients?.length && (oM(this._sizeGradientProcessing), this._sizeCreation.process = mM), this
      }
      addColorRemapGradient(ee, Me, Pe) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ee, Me, Pe), this
      }
      removeColorRemapGradient(ee) {
        return this._removeFactorGradient(this._colorRemapGradients, ee), this
      }
      addAlphaRemapGradient(ee, Me, Pe) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ee, Me, Pe), this
      }
      removeAlphaRemapGradient(ee) {
        return this._removeFactorGradient(this._alphaRemapGradients, ee), this
      }
      addAngularSpeedGradient(ee, Me, Pe) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = vM, this._angularSpeedGradientProcessing = {
          process: se,
          previousItem: null,
          nextItem: null
        }, AM(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ee, Me, Pe), this
      }
      removeAngularSpeedGradient(ee) {
        return this._removeFactorGradient(this._angularSpeedGradients, ee), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = bM, oM(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ee, Me, Pe) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: MM,
          previousItem: null,
          nextItem: null
        }, aM(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: BM,
          previousItem: null,
          nextItem: null
        }, AM(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ee, Me, Pe), this
      }
      removeVelocityGradient(ee) {
        return this._removeFactorGradient(this._velocityGradients, ee), 0 === this._velocityGradients?.length && (oM(this._velocityCreation), oM(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ee, Me, Pe) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: PM,
          previousItem: null,
          nextItem: null
        }, aM(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: fM,
          previousItem: null,
          nextItem: null
        }, aM(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ee, Me, Pe), this
      }
      removeLimitVelocityGradient(ee) {
        return this._removeFactorGradient(this._limitVelocityGradients, ee), 0 === this._limitVelocityGradients?.length && (oM(this._limitVelocityCreation), oM(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ee, Me, Pe) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: UM,
          previousItem: null,
          nextItem: null
        }, AM(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: KM,
          previousItem: null,
          nextItem: null
        }, AM(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ee, Me, Pe), this
      }
      removeDragGradient(ee) {
        return this._removeFactorGradient(this._dragGradients, ee), 0 === this._dragGradients?.length && (oM(this._dragCreation), oM(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ee, Me, Pe) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ee, Me, Pe), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ee) {
        return this._removeFactorGradient(this._startSizeGradients, ee), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ee = new Uint8Array(4 * this._rawTextureWidth),
          Me = Ue.h.Color3[0];
        for (let Pe = 0; Pe < this._rawTextureWidth; Pe++) {
          const fe = Pe / this._rawTextureWidth;
          Be.i.GetCurrentGradient(fe, this._rampGradients, ((Be, fe, Ee) => {
            Ue.b.LerpToRef(Be.color, fe.color, Ee, Me), ee[4 * Pe] = 255 * Me.r, ee[4 * Pe + 1] = 255 * Me.g, ee[4 * Pe + 2] = 255 * Me.b, ee[4 * Pe + 3] = 255
          }))
        }
        this._rampGradientsTexture = Qe.e.CreateRGBATexture(ee, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ee, Me) => ee.gradient < Me.gradient ? -1 : ee.gradient > Me.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ee, Me) {
        this._rampGradients || (this._rampGradients = []);
        const Pe = new Be.f(ee, Me);
        return this._rampGradients.push(Pe), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ee) {
        return this._removeGradientAndTexture(ee, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ee, Me, Pe) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = pe, this._colorProcessing.process = ce);
        const fe = new Be.e(ee, Me, Pe);
        return this._colorGradients.push(fe), this._colorGradients.sort(((ee, Me) => ee.gradient < Me.gradient ? -1 : ee.gradient > Me.gradient ? 1 : 0)), this
      }
      removeColorGradient(ee) {
        if (!this._colorGradients) return this;
        let Me = 0;
        for (const Pe of this._colorGradients) {
          if (Pe.gradient === ee) {
            this._colorGradients.splice(Me, 1);
            break
          }
          Me++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = qe, this._colorProcessing.process = je), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ee of this._drawWrappers)
            if (ee)
              for (const Me of ee) Me?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ee, Me, Pe, Be, fe) {
        return fe[4 * (((ee = .5 * Math.abs(ee) + .5) * Pe % Pe | 0) + ((Me = .5 * Math.abs(Me) + .5) * Be % Be | 0) * Pe)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const ee = this._engine,
          Me = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Me), this._vertexBuffer = new Ne.c(ee, this._vertexData, !0, Me);
        let Pe = 0;
        const Be = this._vertexBuffer.createVertexBuffer(Ne.k.PositionKind, Pe, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ne.k.PositionKind] = Be, Pe += 3;
        const fe = this._vertexBuffer.createVertexBuffer(Ne.k.ColorKind, Pe, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ne.k.ColorKind] = fe, Pe += 4;
        const Ee = this._vertexBuffer.createVertexBuffer("angle", Pe, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = Ee, Pe += 1;
        const Qe = this._vertexBuffer.createVertexBuffer("size", Pe, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Qe, Pe += 2, this._isAnimationSheetEnabled) {
          const ee = this._vertexBuffer.createVertexBuffer("cellIndex", Pe, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ee, Pe += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ee = this._vertexBuffer.createVertexBuffer("direction", Pe, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ee, Pe += 3
        }
        if (this._useRampGradients) {
          const ee = this._vertexBuffer.createVertexBuffer("remapData", Pe, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ee, Pe += 4
        }
        let Fe;
        if (this._useInstancing) {
          const Me = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Ne.c(ee, Me, !1, 2), Fe = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else Fe = this._vertexBuffer.createVertexBuffer("offset", Pe, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = Fe, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ee = [],
          Me = [];
        let Pe = 0;
        for (let Be = 0; Be < this._capacity; Be++) ee.push(Pe), ee.push(Pe + 1), ee.push(Pe + 2), ee.push(Pe), ee.push(Pe + 2), ee.push(Pe + 3), Me.push(Pe, Pe + 1, Pe + 1, Pe + 2, Pe + 2, Pe + 3, Pe + 3, Pe, Pe, Pe + 3), Pe += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ee), this._linesIndexBuffer = this._engine.createIndexBuffer(Me)
      }
      getCapacity() {
        return this._capacity
      }
      isAlive() {
        return this._alive
      }
      isStarted() {
        return this._started
      }
      _preStart() {}
      start() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (ee) return this.startDelay = ee, void setTimeout((() => {
          this.start(0)
        }), ee);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const ee = this.noiseTexture;
          if (ee && ee.onGeneratedObservable) ee.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let Me = 0; Me < this.preWarmCycles; Me++) this.animate(!0), ee.render()
            }))
          }));
          else
            for (let Me = 0; Me < this.preWarmCycles; Me++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(ee))
      }
      _postStop(ee) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(ee, Me, Pe, Be) {
        let fe = ee * this._vertexBufferSize;
        const Ne = Ee.o.qd[0].tV(this._scene?.floatingOriginOffset || Ee.v.ZeroReadOnly);
        if (this._vertexData[fe++] = Me.position.x + this.worldOffset.x - Ne.x, this._vertexData[fe++] = Me.position.y + this.worldOffset.y - Ne.y, this._vertexData[fe++] = Me.position.z + this.worldOffset.z - Ne.z, this._vertexData[fe++] = Me.color.r, this._vertexData[fe++] = Me.color.g, this._vertexData[fe++] = Me.color.b, this._vertexData[fe++] = Me.color.a, this._vertexData[fe++] = Me.angle, this._vertexData[fe++] = Me.scale.x * Me.size, this._vertexData[fe++] = Me.scale.y * Me.size, this._isAnimationSheetEnabled && (this._vertexData[fe++] = Me.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[fe++] = Me.direction.x, this._vertexData[fe++] = Me.direction.y, this._vertexData[fe++] = Me.direction.z);
        else if (Me._properties.initialDirection) {
          let ee = Me._properties.initialDirection;
          this.isLocal && (Ee.v.TransformNormalToRef(ee, this._emitterWorldMatrix, Ee.o.qd[0]), ee = Ee.o.qd[0]), 0 === ee.x && 0 === ee.z && (ee.x = .001), this._vertexData[fe++] = ee.x, this._vertexData[fe++] = ee.y, this._vertexData[fe++] = ee.z
        } else {
          let ee = Me.direction;
          this.isLocal && (Ee.v.TransformNormalToRef(ee, this._emitterWorldMatrix, Ee.o.qd[0]), ee = Ee.o.qd[0]), 0 === ee.x && 0 === ee.z && (ee.x = .001), this._vertexData[fe++] = ee.x, this._vertexData[fe++] = ee.y, this._vertexData[fe++] = ee.z
        }
        this._useRampGradients && Me.remapData && (this._vertexData[fe++] = Me.remapData.x, this._vertexData[fe++] = Me.remapData.y, this._vertexData[fe++] = Me.remapData.z, this._vertexData[fe++] = Me.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === Pe ? Pe = this._epsilon : 1 === Pe && (Pe = 1 - this._epsilon), 0 === Be ? Be = this._epsilon : 1 === Be && (Be = 1 - this._epsilon)), this._vertexData[fe++] = Pe, this._vertexData[fe] = Be)
      }
      _prepareParticle(ee) {}
      _createNewOnes(ee) {
        let Me;
        for (let Pe = 0; Pe < ee && this._particles.length !== this._capacity; Pe++) {
          Me = this._createParticle(), this._particles.push(Me);
          let ee = this._createQueueStart;
          for (; ee;) ee.process(Me, this), ee = ee.nextItem;
          Me._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ee) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ee = this.emitter;
          this._emitterWorldMatrix = ee.getWorldMatrix()
        } else {
          const ee = this.emitter;
          this._emitterWorldMatrix = Ee.e.Translation(ee.x, ee.y, ee.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ee)
      }
      static _GetAttributeNamesOrOptions() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = [Ne.k.PositionKind, Ne.k.ColorKind, "angle", "offset", "size"];
        return ee && Be.push("cellIndex"), Me || Be.push("direction"), Pe && Be.push("remapData"), Be
      }
      static _GetEffectCreationOptions() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, Te.d)(Be), ee && Be.push("particlesInfos"), Me && Be.push("logarithmicDepthConstant"), Pe && (Be.push("vFogInfos"), Be.push("vFogColor")), Be
      }
      fillDefines(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, Te.k)(this, this._scene, ee), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ee.push("#define FOG")), this._isAnimationSheetEnabled && ee.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ee.push("#define LOGARITHMICDEPTH"), Me === Ie.BLENDMODE_MULTIPLY && ee.push("#define BLENDMULTIPLYMODE"), this.isLocal && ee.push("#define LOCAL"), this._useRampGradients && ee.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ee.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            ee.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            ee.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && ee.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            ee.push("#define BILLBOARDMODE_ALL")
        }
        Pe && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ee.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ee, Me, Pe) {
        Me.push(...JM._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ee.push(...JM._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), Pe.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, He.f)(ee, this._imageProcessingConfigurationDefines), (0, He.e)(Pe, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ee) {
        var Me;
        const Pe = this._getCustomDrawWrapper(ee);
        if (Pe?.effect) return Pe;
        const Be = [];
        this.fillDefines(Be, ee);
        const Ee = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Ne = wM.b._PrepareStringDefines(Ee, Be),
          Qe = Ne ? wM.b.GetConfiguration(Ee) : void 0;
        let Fe = this._drawWrappers[Ee];
        Fe || (Fe = this._drawWrappers[Ee] = [], 0 === Ee || this._renderPassObserver || (this._renderPassObserver = ((Me = this._engine)._onReleaseRenderPassObservable ?? (Me._onReleaseRenderPassObservable = new fe.d)).add((ee => {
          const Me = this._drawWrappers[ee];
          if (Me) {
            for (const ee of Me) ee?.dispose();
            delete this._drawWrappers[ee]
          }
        }))));
        let ge = Fe[ee];
        ge || (ge = new Ye.b(this._engine), ge.drawContext && (ge.drawContext.useInstancing = this._useInstancing), Fe[ee] = ge);
        const Ue = Be.join("\n");
        if (ge.defines !== Ue) {
          const ee = [],
            Me = [],
            Pe = [];
          this.fillUniformsAttributesAndSamplerNames(Me, ee, Pe), Ne && (Me.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Qe?.defines.PREPASS_LOCAL_POSITION_INDEX && Me.push("inverseEmitterWM", "geometryWorldOffset")), ge.setEffect(this._engine.createEffect("particles", {
            attributes: ee,
            uniformsNames: Me,
            samplers: Pe,
            defines: Ue,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Ne,
            indexParameters: Ne ? {
              buffersCount: Qe?._mrtCount ?? 0
            } : void 0
          }, this._engine), Ue)
        }
        return ge
      }
      _bindGeometryRendering(ee) {
        const Me = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Pe = wM.b.GetConfiguration(Me);
        if (!Pe?._defines) return;
        ee.setFloat("objectId", 0), ee.setInt("meshBlendTag", 0);
        const Be = this._scene?.activeCamera;
        if (ee.setFloat2("cameraInfo", Be?.minZ ?? 0, Be?.maxZ ?? 1), this.isLocal && void 0 !== Pe.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ee.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Me = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Ee.v.ZeroReadOnly, Ee.o.qd[0]);
          ee.setVector3("geometryWorldOffset", Me)
        }
      }
      animate() {
        let ee, Me = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Me && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Me ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ee = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Me = this._calculateEmitRate();
            ee = Me * this._scaledUpdateSpeed | 0, this._newPartsExcess += Me * this._scaledUpdateSpeed - ee
          }
          if (this._newPartsExcess > 1 && (ee += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ee = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ee), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Me) {
            let ee = 0;
            for (let Me = 0; Me < this._particles.length; Me++) {
              const Pe = this._particles[Me];
              this._appendParticleVertices(ee, Pe), ee += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ee = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Me = this._particles.length;
                Me < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Me * ee, this._fixedCapacityHighWaterMark * ee), this._fixedCapacityHighWaterMark = Me, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
              } else this._vertexBuffer.updateDirectly(this._vertexData, 0, this._particles.length)
          }
          0 === this.manualEmitCount && this.disposeOnStop && this.stop()
        }
      }
      _initFixedCapacitySnapshotData() {
        return !this._useFixedCapacityForSnapshot && (this._useFixedCapacityForSnapshot = !0, this._vertexData.fill(0), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer?.updateDirectly(this._vertexData, 0, this._capacity), !0)
      }
      _clearFixedCapacitySnapshotData() {
        if (!this._useFixedCapacityForSnapshot || !this._vertexBuffer || 0 === this._fixedCapacityHighWaterMark) return;
        const ee = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * ee), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let ee = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const Me = this._actualFrame / this.targetStopDuration;
          Be.i.GetCurrentGradient(Me, this._emitRateGradients, ((Me, Pe, Be) => {
            Me !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Pe.getFactor(), this._currentEmitRateGradient = Me), ee = (0, ie.Lerp)(this._currentEmitRate1, this._currentEmitRate2, Be)
          }))
        }
        return ee
      }
      _appendParticleVertices(ee, Me) {
        this._appendParticleVertex(ee++, Me, 0, 0), this._useInstancing || (this._appendParticleVertex(ee++, Me, 1, 0), this._appendParticleVertex(ee++, Me, 1, 1), this._appendParticleVertex(ee, Me, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !JM.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Pe.e(680).then((() => Pe(66056))), Pe.e(674).then((() => Pe(66062)))])) : await Promise.all([Pe.e(663).then((() => Pe(66065))), Promise.all([Pe.e(656), Pe.e(689)]).then((() => Pe(66067)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Ie.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Ie.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Ie.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ee) {
        const Me = this._getWrapper(ee),
          Pe = Me.effect,
          Be = this._engine;
        Be.enableEffect(Me);
        const fe = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        Pe.setTexture("diffuseSampler", this.particleTexture), Pe.setMatrix("view", fe);
        const Ne = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (Pe.setMatrix("projection", Ne), this._isAnimationSheetEnabled && this.particleTexture) {
          const ee = this.particleTexture.getBaseSize();
          Pe.setFloat3("particlesInfos", this.spriteCellWidth / ee.width, this.spriteCellHeight / ee.height, this.spriteCellWidth / ee.width)
        }
        if (Pe.setVector2("translationPivot", this.translationPivot), Pe.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ee = this._scene.activeCamera;
          Pe.setVector3("eyePosition", ee.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), Pe.setTexture("rampSampler", this._rampGradientsTexture));
        const Qe = Pe.defines;
        this._scene && ((0, Te.e)(Pe, this, this._scene), this.applyFog && (0, xe.j)(this._scene, void 0, Pe)), Qe.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (fe.invertToRef(Ee.o.Matrix[0]), Pe.setMatrix("invView", Ee.o.Matrix[0])), Pe._multiTarget && this._bindGeometryRendering(Pe), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Be.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, Pe) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, Pe)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Be.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, Pe) : Be.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, Pe), this.useLogarithmicDepth && this._scene && (0, xe.r)(Qe, Pe, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(Pe), this._setEngineBasedOnBlendMode(ee), Pe._multiTarget && wM.b._BindZeroAlphaDiscard(Be, Pe);
        let Fe = !1;
        try {
          wM.b._BindAttachmentsForEffect(Be, Pe) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Pe), this._useInstancing ? this._scene?.forceWireframe ? Be.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Be.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Be.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Be.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), Fe = !0)
        } finally {
          wM.b._RestoreAttachments(Be)
        }
        return Fe ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ee = this._engine;
        let Me;
        return ee.setState && (ee.setState(!1), this.forceDepthWrite && ee.setDepthWrite(!0)), Me = this.blendMode === Ie.BLENDMODE_MULTIPLYADD ? this._render(Ie.BLENDMODE_MULTIPLY) + this._render(Ie.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Me
      }
      _onDispose() {}
      dispose() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ee && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ee && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Me, Pe), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ee = this._scene.GJ.indexOf(this);
          ee > -1 && this._scene.GJ.splice(ee, 1), this._scene._activeParticleSystems.dispose()
        }
        this.zW.notifyObservers(this), this.zW.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    JM.ForceGLSL = !1;
    var XM, lM = Pe(39593);
    ! function(ee) {
      ee[ee.ATTACHED = 0] = "ATTACHED", ee[ee.END = 1] = "END"
    }(XM || (XM = {}));
    class GM {
      constructor(ee) {
        if (this.particleSystem = ee, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ee.emitter || !ee.emitter.dispose) {
          const Me = (0, lM.e)("BABYLON.AbstractMesh");
          ee.emitter = new Me("SubemitterSystemEmitter", ee.oW()), ee._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ee = this.particleSystem.emitter;
        if (ee) {
          if (ee instanceof Ee.v) ee = ee.clone();
          else if (-1 !== ee.getClassName().indexOf("Mesh")) {
            ee = new((0, lM.e)("BABYLON.Mesh"))("", ee.oW()), ee.isVisible = !1
          }
        } else ee = new Ee.v;
        const Me = new GM(this.particleSystem.clone(this.particleSystem.name, ee));
        return Me.particleSystem.name += "Clone", Me.type = this.type, Me.inheritDirection = this.inheritDirection, Me.inheritedVelocityAmount = this.inheritedVelocityAmount, Me.particleSystem._disposeEmitterOnDispose = !0, Me.particleSystem.disposeOnStop = !0, Me
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = {};
        return Me.type = this.type, Me.inheritDirection = this.inheritDirection, Me.inheritedVelocityAmount = this.inheritedVelocityAmount, Me.particleSystem = this.particleSystem.serialize(ee), Me
      }
      static _ParseParticleSystem(ee, Me, Pe) {
        throw (0, Ve.j)("ParseParticle")
      }
      static Parse(ee, Me, Pe) {
        const Be = ee.particleSystem,
          fe = new GM(GM._ParseParticleSystem(Be, Me, Pe, !0));
        return fe.type = ee.type, fe.inheritDirection = ee.inheritDirection, fe.inheritedVelocityAmount = ee.inheritedVelocityAmount, fe.particleSystem._isSubEmitter = !0, fe
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var VM = Pe(42912),
      yM = Pe(43032);
    const LM = () => {};
    class CM {
      constructor() {
        this.particlePositionGenerator = LM, this.particleDestinationGenerator = LM, this.particleDirectionGenerator = LM
      }
      startDirectionFunction(ee, Me, Pe, Be) {
        const fe = Ee.o.qd[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== LM) this.particleDirectionGenerator(-1, Pe, fe);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== LM) {
          this.particleDestinationGenerator(-1, Pe, fe);
          const ee = Ee.o.qd[1];
          fe.subtractToRef(Pe.position, ee), ee.scaleToRef(1 / Pe.lifeTime, fe)
        } else fe.set(0, 0, 0);
        Be ? Me.tV(fe) : Ee.v.TransformNormalToRef(fe, ee, Me)
      }
      startPositionFunction(ee, Me, Pe, Be) {
        const fe = Ee.o.qd[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== LM ? this.particlePositionGenerator(-1, Pe, fe) : fe.set(0, 0, 0), Be ? Me.tV(fe) : Ee.v.TransformCoordinatesToRef(fe, ee, Me)
      }
      clone() {
        const ee = new CM;
        return ke.c.DeepCopy(this, ee), ee
      }
      applyToShader(ee) {}
      buildUniformLayout(ee) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const ee = {};
        return ee.type = this.getClassName(), ee.particlePositionGenerator = this.particlePositionGenerator, ee.particleDestinationGenerator = this.particleDestinationGenerator, ee
      }
      parse(ee) {
        ee.particlePositionGenerator && (this.particlePositionGenerator = ee.particlePositionGenerator), ee.particleDestinationGenerator && (this.particleDestinationGenerator = ee.particleDestinationGenerator)
      }
    }
    const WM = Ee.v.Zero(),
      YM = Ee.v.Zero(),
      TM = Ee.v.Zero();
    class xM {
      constructor() {
        this.strength = 0, this.position = Ee.v.Zero()
      }
      _processParticle(ee, Me) {
        this.position.subtractToRef(ee.position, WM);
        const Pe = WM.lengthSquared() + 1;
        WM.normalize().scaleToRef(this.strength / Pe, YM), YM.scaleToRef(Me._tempScaledUpdateSpeed, TM), ee.direction.addInPlace(TM)
      }
      serialize() {
        return {
          position: this.position.GEe(),
          strength: this.strength
        }
      }
    }
    const HM = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class qM extends JM {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ee => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Me = Math.floor(Math.random() * this._subEmitters.length);
          for (const Pe of this._subEmitters[Me])
            if (1 === Pe.type) {
              const Me = Pe.clone();
              ee._inheritParticleInfoToSubEmitter(Me), Me.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Me.particleSystem), Me.particleSystem.start()
            }
        }
      }
      get source() {
        return this._source
      }
      get isNodeGenerated() {
        return null !== this._source
      }
      get flowMap() {
        return this._flowMap
      }
      set flowMap(ee) {
        this._flowMap !== ee && (this._flowMap = ee, this._flowMapUpdate && (oM(this._flowMapUpdate), this._flowMapUpdate = null), ee && (this._flowMapUpdate = {
          process: ee => {
            const Me = this.oW()?.getTransformMatrix();
            this._flowMap._processParticle(ee, this.flowMapStrength * this._tempScaledUpdateSpeed, Me)
          },
          previousItem: null,
          nextItem: null
        }, aM(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ee) {
        super.addAttractor(ee), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ee => {
            for (const Me of this._attractors) Me._processParticle(ee, this)
          },
          previousItem: null,
          nextItem: null
        }, aM(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ee) {
        super.removeAttractor(ee), 0 === this._attractors.length && this._attractorUpdate && oM(this._attractorUpdate)
      }
      start() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ee)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ee of this.subEmitters) ee instanceof qM ? this._subEmitters.push([new GM(ee)]) : ee instanceof GM ? this._subEmitters.push([ee]) : ee instanceof Array && this._subEmitters.push(ee)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const ee of this.activeSubSystems) ee.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const ee = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== ee && this._rootParticleSystem.activeSubSystems.splice(ee, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(ee) {
        ee && this._stopSubEmitters()
      }
      _prepareParticle(ee) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const Me = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ee._properties.attachedSubEmitters = [];
          for (const Pe of Me)
            if (0 === Pe.type) {
              const Me = Pe.clone();
              ee._properties.attachedSubEmitters.push(Me), Me.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ee && this.particles)
          for (const Pe of this.particles)
            if (Pe._properties.attachedSubEmitters)
              for (let ee = Pe._properties.attachedSubEmitters.length - 1; ee >= 0; ee -= 1) Pe._properties.attachedSubEmitters[ee].dispose();
        if (Me && this.activeSubSystems)
          for (let Pe = this.activeSubSystems.length - 1; Pe >= 0; Pe -= 1) this.activeSubSystems[Pe].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ee = 0; ee < this._subEmitters.length; ee++)
            for (const Me of this._subEmitters[ee]) Me.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ee, Me, Pe, Be) {
        let fe;
        fe = Pe instanceof VM.b ? null : Pe;
        const Ne = (0, lM.e)("BABYLON.Texture");
        if (Ne && fe)
          if (ee.texture) Me.particleTexture = Ne.Parse(ee.texture, fe, Be);
          else if (ee.textureName) {
          const Pe = ee.textureSettings;
          if (Me.particleTexture = new Ne(Be + ee.textureName, fe, !1, void 0 === ee.invertY || ee.invertY, Pe ? Pe.samplingMode : void 0), Me.particleTexture.name = ee.textureName, Pe) {
            const ee = Me.particleTexture;
            for (const Me of HM) void 0 !== Pe[Me] && (ee[Me] = Pe[Me])
          }
        }
        if (ee.emitterId || 0 === ee.emitterId || void 0 !== ee.emitter ? (ee.emitterId || 0 === ee.emitterId) && fe ? (Me.emitter = fe.getLastMeshById(ee.emitterId), Me.emitter || (Me.emitter = Ee.v.Zero())) : Me.emitter = Ee.v.FromArray(ee.emitter) : Me.emitter = Ee.v.Zero(), Me.isLocal = !!ee.isLocal, void 0 !== ee.renderingGroupId && (Me.renderingGroupId = ee.renderingGroupId), void 0 !== ee.isBillboardBased && (Me.isBillboardBased = ee.isBillboardBased), void 0 !== ee.billboardMode && (Me.billboardMode = ee.billboardMode), void 0 !== ee.useLogarithmicDepth && (Me.useLogarithmicDepth = ee.useLogarithmicDepth), ee.animations) {
          for (let Pe = 0; Pe < ee.animations.length; Pe++) {
            const Be = ee.animations[Pe],
              fe = (0, lM.e)("BABYLON.Animation");
            fe && Me.animations.push(fe.Parse(Be))
          }
          Me.beginAnimationOnStart = ee.beginAnimationOnStart, Me.beginAnimationFrom = ee.beginAnimationFrom, Me.beginAnimationTo = ee.beginAnimationTo, Me.beginAnimationLoop = ee.beginAnimationLoop
        }
        if (ee.autoAnimate && fe && fe.beginAnimation(Me, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), Me.startDelay = 0 | ee.startDelay, Me.minAngularSpeed = ee.minAngularSpeed, Me.maxAngularSpeed = ee.maxAngularSpeed, Me.minSize = ee.minSize, Me.maxSize = ee.maxSize, ee.minScaleX && (Me.minScaleX = ee.minScaleX, Me.maxScaleX = ee.maxScaleX, Me.minScaleY = ee.minScaleY, Me.maxScaleY = ee.maxScaleY), void 0 !== ee.preWarmCycles && (Me.preWarmCycles = ee.preWarmCycles, Me.preWarmStepOffset = ee.preWarmStepOffset), void 0 !== ee.minInitialRotation && (Me.minInitialRotation = ee.minInitialRotation, Me.maxInitialRotation = ee.maxInitialRotation), Me.minLifeTime = ee.minLifeTime, Me.maxLifeTime = ee.maxLifeTime, Me.minEmitPower = ee.minEmitPower, Me.maxEmitPower = ee.maxEmitPower, Me.emitRate = ee.emitRate, Me.gravity = Ee.v.FromArray(ee.gravity), ee.noiseStrength && (Me.noiseStrength = Ee.v.FromArray(ee.noiseStrength)), Me.color1 = Ue.c.FromArray(ee.color1), Me.color2 = Ue.c.FromArray(ee.color2), Me.colorDead = Ue.c.FromArray(ee.colorDead), Me.updateSpeed = ee.updateSpeed, Me.targetStopDuration = ee.targetStopDuration, Me.blendMode = ee.blendMode, ee.colorGradients)
          for (const Ee of ee.colorGradients) Me.addColorGradient(Ee.gradient, Ue.c.FromArray(Ee.color1), Ee.color2 ? Ue.c.FromArray(Ee.color2) : void 0);
        if (ee.rampGradients) {
          for (const Pe of ee.rampGradients) Me.addRampGradient(Pe.gradient, Ue.b.FromArray(Pe.color));
          Me.useRampGradients = ee.useRampGradients
        }
        if (ee.colorRemapGradients)
          for (const Ee of ee.colorRemapGradients) Me.addColorRemapGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.alphaRemapGradients)
          for (const Ee of ee.alphaRemapGradients) Me.addAlphaRemapGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.sizeGradients)
          for (const Ee of ee.sizeGradients) Me.addSizeGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.angularSpeedGradients)
          for (const Ee of ee.angularSpeedGradients) Me.addAngularSpeedGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.velocityGradients)
          for (const Ee of ee.velocityGradients) Me.addVelocityGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.dragGradients)
          for (const Ee of ee.dragGradients) Me.addDragGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.emitRateGradients)
          for (const Ee of ee.emitRateGradients) Me.addEmitRateGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.startSizeGradients)
          for (const Ee of ee.startSizeGradients) Me.addStartSizeGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.lifeTimeGradients)
          for (const Ee of ee.lifeTimeGradients) Me.addLifeTimeGradient(Ee.gradient, void 0 !== Ee.factor1 ? Ee.factor1 : Ee.factor, Ee.factor2);
        if (ee.limitVelocityGradients) {
          for (const Pe of ee.limitVelocityGradients) Me.addLimitVelocityGradient(Pe.gradient, void 0 !== Pe.factor1 ? Pe.factor1 : Pe.factor, Pe.factor2);
          Me.limitVelocityDamping = ee.limitVelocityDamping
        }
        if (ee.noiseTexture && fe) {
          const Pe = (0, lM.e)("BABYLON.ProceduralTexture");
          Me.noiseTexture = Pe.Parse(ee.noiseTexture, fe, Be)
        }
        let Qe;
        if (ee.particleEmitterType) {
          switch (ee.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Qe = new Oe;
              break;
            case "SphereDirectedParticleEmitter":
              Qe = new Re;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Qe = new Ze;
              break;
            case "ConeDirectedParticleEmitter":
              Qe = new Se;
              break;
            case "CylinderParticleEmitter":
              Qe = new ue.c;
              break;
            case "CylinderDirectedParticleEmitter":
              Qe = new ue.b;
              break;
            case "HemisphericParticleEmitter":
              Qe = new me;
              break;
            case "PointParticleEmitter":
              Qe = new de;
              break;
            case "MeshParticleEmitter":
              Qe = new re;
              break;
            case "CustomParticleEmitter":
              Qe = new CM;
              break;
            default:
              Qe = new Ke.c
          }
          Qe.parse(ee.particleEmitterType, fe)
        } else Qe = new Ke.c, Qe.parse(ee, fe);
        Me.particleEmitterType = Qe, Me.startSpriteCellID = ee.startSpriteCellID, Me.endSpriteCellID = ee.endSpriteCellID, Me.spriteCellLoop = ee.spriteCellLoop ?? !0, Me.spriteCellWidth = ee.spriteCellWidth, Me.spriteCellHeight = ee.spriteCellHeight, Me.spriteCellChangeSpeed = ee.spriteCellChangeSpeed, Me.spriteRandomStartCell = ee.spriteRandomStartCell, Me.disposeOnStop = ee.disposeOnStop ?? !1, Me.manualEmitCount = ee.manualEmitCount ?? -1
      }
      static Parse(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          fe = arguments.length > 4 ? arguments[4] : void 0;
        const Ne = ee.name;
        let Qe, Fe, ge = null,
          Ke = null;
        if (Me instanceof VM.b ? Qe = Me : (Fe = Me, Qe = Fe.xd()), ee.customShader && (0, Ve.b)(Qe.createEffectForParticles)) {
          Ke = ee.customShader;
          const Me = Ke.shaderOptions.defines.length > 0 ? Ke.shaderOptions.defines.join("\n") : "";
          ge = Qe.createEffectForParticles(Ke.shaderPath.fragmentElement, Ke.shaderOptions.uniforms, Ke.shaderOptions.samplers, Me)
        }
        const ke = new qM(Ne, fe || ee.TK, Me, ge, ee.isAnimationSheetEnabled);
        if (ke.customShader = Ke, ke._rootUrl = Pe, ee.id && (ke.id = ee.id), ee.subEmitters) {
          ke.subEmitters = [];
          for (const Be of ee.subEmitters) {
            const ee = [];
            for (const fe of Be) ee.push(GM.Parse(fe, Me, Pe));
            ke.subEmitters.push(ee)
          }
        }
        if (ee.attractors)
          for (const Ue of ee.attractors) {
            const ee = new xM;
            ee.position = Ee.v.FromArray(Ue.position), ee.strength = Ue.strength, ke.addAttractor(ee)
          }
        return qM._Parse(ee, ke, Me, Pe), ee.textureMask && (ke.textureMask = Ue.c.FromArray(ee.textureMask)), ee.worldOffset && (ke.worldOffset = Ee.v.FromArray(ee.worldOffset)), ee.preventAutoStart && (ke.preventAutoStart = ee.preventAutoStart), ee.metadata && (ke.metadata = ee.metadata), Be || ke.preventAutoStart || ke.start(), ke
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = {};
        if (qM._Serialize(Me, this, ee), Me.textureMask = this.textureMask.GEe(), Me.customShader = this.customShader, Me.preventAutoStart = this.preventAutoStart, Me.worldOffset = this.worldOffset.GEe(), this.metadata && (Me.metadata = this.metadata), this.subEmitters) {
          Me.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const Pe of this._subEmitters) {
            const Be = [];
            for (const Me of Pe) Me.particleSystem.doNotSerialize || Be.push(Me.serialize(ee));
            Me.subEmitters.push(Be)
          }
        }
        if (this._attractors && this._attractors.length) {
          Me.attractors = [];
          for (const ee of this._attractors) Me.attractors.push(ee.serialize())
        }
        return Me
      }
      static _Serialize(ee, Me, Pe) {
        if (ee.name = Me.name, ee.id = Me.id, ee.TK = Me.getCapacity(), ee.disposeOnStop = Me.disposeOnStop, ee.manualEmitCount = Me.manualEmitCount, Me.emitter.position) {
          const Pe = Me.emitter;
          ee.emitterId = Pe.id
        } else {
          const Pe = Me.emitter;
          ee.emitter = Pe.GEe()
        }
        if (Me.particleEmitterType && (ee.particleEmitterType = Me.particleEmitterType.serialize()), Me.particleTexture)
          if (Pe) ee.texture = Me.particleTexture.serialize();
          else {
            const Pe = Me.particleTexture;
            ee.textureName = Me.particleTexture.name, ee.invertY = !!Pe._invertY;
            const Be = {};
            for (const ee of HM) Be[ee] = Pe[ee];
            Be.samplingMode = Pe.samplingMode, ee.textureSettings = Be
          } ee.isLocal = Me.isLocal, yM.e.AppendSerializedAnimations(Me, ee), ee.beginAnimationOnStart = Me.beginAnimationOnStart, ee.beginAnimationFrom = Me.beginAnimationFrom, ee.beginAnimationTo = Me.beginAnimationTo, ee.beginAnimationLoop = Me.beginAnimationLoop, ee.startDelay = Me.startDelay, ee.renderingGroupId = Me.renderingGroupId, ee.isBillboardBased = Me.isBillboardBased, ee.billboardMode = Me.billboardMode, ee.minAngularSpeed = Me.minAngularSpeed, ee.maxAngularSpeed = Me.maxAngularSpeed, ee.minSize = Me.minSize, ee.maxSize = Me.maxSize, ee.minScaleX = Me.minScaleX, ee.maxScaleX = Me.maxScaleX, ee.minScaleY = Me.minScaleY, ee.maxScaleY = Me.maxScaleY, ee.minEmitPower = Me.minEmitPower, ee.maxEmitPower = Me.maxEmitPower, ee.minLifeTime = Me.minLifeTime, ee.maxLifeTime = Me.maxLifeTime, ee.emitRate = Me.emitRate, ee.gravity = Me.gravity.GEe(), ee.noiseStrength = Me.noiseStrength.GEe(), ee.color1 = Me.color1.GEe(), ee.color2 = Me.color2.GEe(), ee.colorDead = Me.colorDead.GEe(), ee.updateSpeed = Me.updateSpeed, ee.targetStopDuration = Me.targetStopDuration, ee.blendMode = Me.blendMode, ee.preWarmCycles = Me.preWarmCycles, ee.preWarmStepOffset = Me.preWarmStepOffset, ee.minInitialRotation = Me.minInitialRotation, ee.maxInitialRotation = Me.maxInitialRotation, ee.startSpriteCellID = Me.startSpriteCellID, ee.spriteCellLoop = Me.spriteCellLoop, ee.endSpriteCellID = Me.endSpriteCellID, ee.spriteCellChangeSpeed = Me.spriteCellChangeSpeed, ee.spriteCellWidth = Me.spriteCellWidth, ee.spriteCellHeight = Me.spriteCellHeight, ee.spriteRandomStartCell = Me.spriteRandomStartCell, ee.isAnimationSheetEnabled = Me.isAnimationSheetEnabled, ee.useLogarithmicDepth = Me.useLogarithmicDepth;
        const Be = Me.getColorGradients();
        if (Be) {
          ee.colorGradients = [];
          for (const Me of Be) {
            const Pe = {
              gradient: Me.gradient,
              color1: Me.color1.GEe()
            };
            Me.color2 ? Pe.color2 = Me.color2.GEe() : Pe.color2 = Me.color1.GEe(), ee.colorGradients.push(Pe)
          }
        }
        const fe = Me.getRampGradients();
        if (fe) {
          ee.rampGradients = [];
          for (const Me of fe) {
            const Pe = {
              gradient: Me.gradient,
              color: Me.color.GEe()
            };
            ee.rampGradients.push(Pe)
          }
          ee.useRampGradients = Me.useRampGradients
        }
        const Ee = Me.getColorRemapGradients();
        if (Ee) {
          ee.colorRemapGradients = [];
          for (const Me of Ee) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.colorRemapGradients.push(Pe)
          }
        }
        const Ne = Me.getAlphaRemapGradients();
        if (Ne) {
          ee.alphaRemapGradients = [];
          for (const Me of Ne) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.alphaRemapGradients.push(Pe)
          }
        }
        const Qe = Me.getSizeGradients();
        if (Qe) {
          ee.sizeGradients = [];
          for (const Me of Qe) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.sizeGradients.push(Pe)
          }
        }
        const Fe = Me.getAngularSpeedGradients();
        if (Fe) {
          ee.angularSpeedGradients = [];
          for (const Me of Fe) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.angularSpeedGradients.push(Pe)
          }
        }
        const ge = Me.getVelocityGradients();
        if (ge) {
          ee.velocityGradients = [];
          for (const Me of ge) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.velocityGradients.push(Pe)
          }
        }
        const Ue = Me.getDragGradients();
        if (Ue) {
          ee.dragGradients = [];
          for (const Me of Ue) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.dragGradients.push(Pe)
          }
        }
        const Ke = Me.getEmitRateGradients();
        if (Ke) {
          ee.emitRateGradients = [];
          for (const Me of Ke) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.emitRateGradients.push(Pe)
          }
        }
        const ke = Me.getStartSizeGradients();
        if (ke) {
          ee.startSizeGradients = [];
          for (const Me of ke) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.startSizeGradients.push(Pe)
          }
        }
        const ie = Me.getLifeTimeGradients();
        if (ie) {
          ee.lifeTimeGradients = [];
          for (const Me of ie) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.lifeTimeGradients.push(Pe)
          }
        }
        const de = Me.getLimitVelocityGradients();
        if (de) {
          ee.limitVelocityGradients = [];
          for (const Me of de) {
            const Pe = {
              gradient: Me.gradient,
              factor1: Me.factor1
            };
            void 0 !== Me.factor2 ? Pe.factor2 = Me.factor2 : Pe.factor2 = Me.factor1, ee.limitVelocityGradients.push(Pe)
          }
          ee.limitVelocityDamping = Me.limitVelocityDamping
        }
        Me.noiseTexture && (ee.noiseTexture = Me.noiseTexture.serialize())
      }
      clone(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = {
          ...this._customWrappers
        };
        let fe = null;
        const Ee = this._engine;
        if ((0, Ve.b)(Ee.createEffectForParticles) && null != this.customShader) {
          fe = this.customShader;
          const ee = fe.shaderOptions.defines.length > 0 ? fe.shaderOptions.defines.join("\n") : "",
            Me = Ee.createEffectForParticles(fe.shaderPath.fragmentElement, fe.shaderOptions.uniforms, fe.shaderOptions.samplers, ee);
          Be[0] ? Be[0].effect = Me : this.setCustomEffect(Me, 0)
        }
        const Ne = this.serialize(Pe),
          Qe = !1 === Pe && this.particleTexture ? this.particleTexture.clone() : null;
        Qe && (Ne.textureName = void 0);
        const Fe = qM.Parse(Ne, this._scene || this._engine, this._rootUrl);
        return Fe.name = ee, Fe.customShader = fe, Fe._customWrappers = Be, Qe && (Fe.particleTexture = Qe), void 0 === Me && (Me = this.emitter), this.noiseTexture && (Fe.noiseTexture = this.noiseTexture.clone()), Fe.emitter = Me, this.preventAutoStart || Fe.start(), Fe
      }
    }
    qM.BILLBOARDMODE_Y = 2, qM.BILLBOARDMODE_ALL = 7, qM.BILLBOARDMODE_STRETCHED = 8, qM.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let zM = !1;
    zM || (zM = !0, GM._ParseParticleSystem = qM.Parse)
  },
  55314: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      SkyMaterial: () => Ze,
      _MaxColorValueForRenderTarget: () => ue
    });
    var Be = Pe(43010),
      fe = Pe(43017),
      Ee = Pe(43032),
      Ne = Pe(39545),
      Qe = Pe(43295),
      Fe = Pe(43356),
      ge = Pe(55261),
      Ue = Pe(43950),
      Ke = Pe(43098),
      ke = Pe(39593),
      ie = Pe(43378),
      de = Pe(43360),
      me = Pe(43338),
      Oe = Pe(43331);
    class Re extends Qe.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function ue(ee) {
      switch (ee) {
        case ge.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case ge.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Ze = (() => {
      var ee;
      let Me, Qe, ge, ke, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we = Fe.e,
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [],
        Ce = [],
        We = [],
        Ye = [],
        Te = [],
        xe = [],
        He = [],
        qe = [],
        ze = [],
        pe = [],
        ce = [],
        je = [],
        se = [],
        he = [],
        te = [],
        eM = [],
        MM = [],
        PM = [],
        BM = [],
        fM = [],
        EM = [],
        NM = [],
        QM = [],
        FM = [];
      return ee = class extends we {
        constructor(ee, Me) {
          super(ee, Me, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Be.m)(this, Je, 1), this.turbidity = ((0, Be.m)(this, Xe), (0, Be.m)(this, le, 10)), this.rayleigh = ((0, Be.m)(this, Ge), (0, Be.m)(this, Ve, 2)), this.mieCoefficient = ((0, Be.m)(this, ye), (0, Be.m)(this, Le, .005)), this.mieDirectionalG = ((0, Be.m)(this, Ce), (0, Be.m)(this, We, .8)), this.distance = ((0, Be.m)(this, Ye), (0, Be.m)(this, Te, 500)), this.inclination = ((0, Be.m)(this, xe), (0, Be.m)(this, He, .49)), this.azimuth = ((0, Be.m)(this, qe), (0, Be.m)(this, ze, .25)), this.sunPosition = ((0, Be.m)(this, pe), (0, Be.m)(this, ce, new Ne.qd(0, 100, 0))), this.useSunPosition = ((0, Be.m)(this, je), (0, Be.m)(this, se, !1)), this.cameraOffset = ((0, Be.m)(this, he), (0, Be.m)(this, te, Ne.qd.Zero())), this.up = ((0, Be.m)(this, eM), (0, Be.m)(this, MM, Ne.qd.Up())), this.dithering = ((0, Be.m)(this, PM), (0, Be.m)(this, BM, !1)), this.rawHdrOutput = ((0, Be.m)(this, fM), (0, Be.m)(this, EM, !1)), this.cloudiness = ((0, Be.m)(this, NM), (0, Be.m)(this, QM, 0)), this._cameraPosition = ((0, Be.m)(this, FM), Ne.qd.Zero()), this._skyOrientation = new Ne.Quaternion
        }
        needAlphaBlending() {
          return this.alpha < 1
        }
        needAlphaTesting() {
          return !1
        }
        getAlphaTestTexture() {
          return null
        }
        isReadyForSubMesh(Me, Pe) {
          const Be = Pe._drawWrapper;
          if (this.isFrozen && Be.effect && Be._wasPreviouslyReady) return !0;
          Pe.materialDefines || (Pe.materialDefines = new Re);
          const fe = Pe.materialDefines,
            Ee = this.oW();
          if (this._isReadyForSubMesh(Pe)) return !0;
          if ((0, Oe.db)(Me, Ee, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, fe, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Oe.R)(Me, fe, !0, !1), fe.IMAGEPROCESSINGPOSTPROCESS !== Ee.imageProcessingConfiguration.applyByPostProcess && fe.markAsMiscDirty(), fe.DITHER !== this.dithering && fe.markAsMiscDirty(), fe.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && fe.markAsMiscDirty(), fe.isDirty) {
            fe.markAsProcessed(), Ee.resetCachedMaterial();
            const Me = new de.d;
            fe.FOG && Me.addFallback(1, "FOG"), fe.IMAGEPROCESSINGPOSTPROCESS = Ee.imageProcessingConfiguration.applyByPostProcess, fe.DITHER = this.dithering, fe.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Be = [Ue.g.PositionKind];
            fe.VERTEXCOLOR && Be.push(Ue.g.ColorKind);
            const Ne = "sky",
              Qe = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, me.d)(Qe);
            const Fe = fe.toString();
            Pe.setEffect(Ee.xd().createEffect(Ne, {
              attributes: Be,
              uniformsNames: Qe,
              uniformBuffersNames: [],
              samplers: [],
              defines: Fe,
              fallbacks: Me,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Ee.xd()), fe, this._materialContext)
          }
          return !(!Pe.effect || !Pe.effect.isReady()) && (fe._renderId = Ee.getRenderId(), Be._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ee, Me, Pe) {
          const Be = this.oW(),
            fe = Pe.materialDefines;
          if (!fe) return;
          const Ee = Pe.effect;
          if (!Ee) return;
          this._activeEffect = Ee, this.bindOnlyWorldMatrix(ee), this._activeEffect.setMatrix("viewProjection", Be.getTransformMatrix()), this._mustRebind(Be, Ee, Pe) && ((0, me.e)(Ee, this, Be), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Oe.r)(fe, Ee, Be)), Be.fogEnabled && Me.applyFog && Be.fogMode !== Ke.d.FOGMODE_NONE && this._activeEffect.setMatrix("view", Be.getViewMatrix()), (0, Oe.j)(Be, Me, this._activeEffect, this.rawHdrOutput);
          const Qe = Be.activeCamera;
          if (Qe) {
            const ee = Qe.getWorldMatrix();
            this._cameraPosition.x = ee.m[12], this._cameraPosition.y = ee.m[13], this._cameraPosition.z = ee.m[14], this._activeEffect.setVector3("cameraPosition", Ne.TmpVectors.qd[0].tV(this._cameraPosition).wFe(Be.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ee = Be.xd()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", ue(ee?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ee = Math.PI * (this.inclination - .5),
              Me = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Me) * Math.cos(ee), this.sunPosition.y = this.distance * Math.sin(-ee), this.sunPosition.z = this.distance * Math.sin(Me) * Math.cos(ee), Ne.Quaternion.FromUnitVectorsToRef(Ne.qd.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Me, this._activeEffect, Pe)
        }
        getAnimatables() {
          return []
        }
        dispose(ee) {
          super.dispose(ee)
        }
        clone(Me) {
          return Ee.e.Clone((() => new ee(Me, this.oW())), this)
        }
        serialize() {
          const ee = super.serialize();
          return ee.customType = "BABYLON.SkyMaterial", ee
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Me, Pe, Be) {
          return Ee.e.Parse((() => new ee(Me.name, Pe)), Me, Pe, Be)
        }
      }, (() => {
        const Pe = "function" === typeof Symbol && Symbol.metadata ? Object.create(we[Symbol.metadata] ?? null) : void 0;
        Me = [(0, fe.L)()], Qe = [(0, fe.L)()], ge = [(0, fe.L)()], ke = [(0, fe.L)()], Ze = [(0, fe.L)()], Se = [(0, fe.L)()], re = [(0, fe.L)()], Ie = [(0, fe.L)()], De = [(0, fe.H)()], be = [(0, fe.L)()], ve = [(0, fe.H)()], ne = [(0, fe.H)()], Ae = [(0, fe.L)()], ae = [(0, fe.L)()], oe = [(0, fe.L)()], (0, Be.j)(null, null, Me, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ee => "luminance" in ee,
            get: ee => ee.luminance,
            set: (ee, Me) => {
              ee.luminance = Me
            }
          },
          metadata: Pe
        }, Je, Xe), (0, Be.j)(null, null, Qe, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ee => "turbidity" in ee,
            get: ee => ee.turbidity,
            set: (ee, Me) => {
              ee.turbidity = Me
            }
          },
          metadata: Pe
        }, le, Ge), (0, Be.j)(null, null, ge, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ee => "rayleigh" in ee,
            get: ee => ee.rayleigh,
            set: (ee, Me) => {
              ee.rayleigh = Me
            }
          },
          metadata: Pe
        }, Ve, ye), (0, Be.j)(null, null, ke, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ee => "mieCoefficient" in ee,
            get: ee => ee.mieCoefficient,
            set: (ee, Me) => {
              ee.mieCoefficient = Me
            }
          },
          metadata: Pe
        }, Le, Ce), (0, Be.j)(null, null, Ze, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ee => "mieDirectionalG" in ee,
            get: ee => ee.mieDirectionalG,
            set: (ee, Me) => {
              ee.mieDirectionalG = Me
            }
          },
          metadata: Pe
        }, We, Ye), (0, Be.j)(null, null, Se, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ee => "distance" in ee,
            get: ee => ee.distance,
            set: (ee, Me) => {
              ee.distance = Me
            }
          },
          metadata: Pe
        }, Te, xe), (0, Be.j)(null, null, re, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ee => "inclination" in ee,
            get: ee => ee.inclination,
            set: (ee, Me) => {
              ee.inclination = Me
            }
          },
          metadata: Pe
        }, He, qe), (0, Be.j)(null, null, Ie, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ee => "azimuth" in ee,
            get: ee => ee.azimuth,
            set: (ee, Me) => {
              ee.azimuth = Me
            }
          },
          metadata: Pe
        }, ze, pe), (0, Be.j)(null, null, De, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ee => "sunPosition" in ee,
            get: ee => ee.sunPosition,
            set: (ee, Me) => {
              ee.sunPosition = Me
            }
          },
          metadata: Pe
        }, ce, je), (0, Be.j)(null, null, be, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSunPosition" in ee,
            get: ee => ee.useSunPosition,
            set: (ee, Me) => {
              ee.useSunPosition = Me
            }
          },
          metadata: Pe
        }, se, he), (0, Be.j)(null, null, ve, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ee => "cameraOffset" in ee,
            get: ee => ee.cameraOffset,
            set: (ee, Me) => {
              ee.cameraOffset = Me
            }
          },
          metadata: Pe
        }, te, eM), (0, Be.j)(null, null, ne, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ee => "up" in ee,
            get: ee => ee.up,
            set: (ee, Me) => {
              ee.up = Me
            }
          },
          metadata: Pe
        }, MM, PM), (0, Be.j)(null, null, Ae, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ee => "dithering" in ee,
            get: ee => ee.dithering,
            set: (ee, Me) => {
              ee.dithering = Me
            }
          },
          metadata: Pe
        }, BM, fM), (0, Be.j)(null, null, ae, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ee => "rawHdrOutput" in ee,
            get: ee => ee.rawHdrOutput,
            set: (ee, Me) => {
              ee.rawHdrOutput = Me
            }
          },
          metadata: Pe
        }, EM, NM), (0, Be.j)(null, null, oe, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ee => "cloudiness" in ee,
            get: ee => ee.cloudiness,
            set: (ee, Me) => {
              ee.cloudiness = Me
            }
          },
          metadata: Pe
        }, QM, FM), Pe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Pe
        })
      })(), ee._ShaderLoader = new ie.b((() => [Pe.e(664).then((() => Pe(66069))), Pe.e(657).then((() => Pe(66074)))]), (() => [Pe.e(681).then((() => Pe(66077))), Pe.e(675).then((() => Pe(66084)))])), ee
    })();
    (0, ke.h)("BABYLON.SkyMaterial", Ze)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);