export const id = 409;
export const ids = [409];
export const modules = {
  65799: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye
    });
    var Me = Ne(43258),
      qe = Ne(65808);
    class ye {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = Ne, this.hMe = [], this._maxBlockCapacity = Pe || 64, this._selectionContent = new Me.b(1024), this._creationFunc = ee
      }
      update(ee, Pe, Ne) {
        qe.d._CreateBlocks(ee, Pe, Ne, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      ONe(ee) {
        for (let Pe = 0; Pe < this.blocks.length; Pe++) {
          this.blocks[Pe].addEntry(ee)
        }
      }
      ZMe(ee) {
        for (let Pe = 0; Pe < this.blocks.length; Pe++) {
          this.blocks[Pe].removeEntry(ee)
        }
      }
      select(ee, Pe) {
        this._selectionContent.reset();
        for (let Ne = 0; Ne < this.blocks.length; Ne++) {
          this.blocks[Ne].select(ee, this._selectionContent, Pe)
        }
        return Pe ? this._selectionContent.concat(this.hMe) : this._selectionContent.concatWithNoDuplicate(this.hMe), this._selectionContent
      }
      intersects(ee, Pe, Ne) {
        this._selectionContent.reset();
        for (let Me = 0; Me < this.blocks.length; Me++) {
          this.blocks[Me].intersects(ee, Pe, this._selectionContent, Ne)
        }
        return Ne ? this._selectionContent.concat(this.hMe) : this._selectionContent.concatWithNoDuplicate(this.hMe), this._selectionContent
      }
      intersectsRay(ee) {
        this._selectionContent.reset();
        for (let Pe = 0; Pe < this.blocks.length; Pe++) {
          this.blocks[Pe].intersectsRay(ee, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.hMe), this._selectionContent
      }
    }
    ye.CreationFuncForMeshes = (ee, Pe) => {
      const Ne = ee.o4();
      !ee.isBlocked && Ne.boundingBox.intersectsMinMax(Pe.TNe, Pe.ENe) && Pe.entries.push(ee)
    }, ye.CreationFuncForSubMeshes = (ee, Pe) => {
      ee.o4().boundingBox.intersectsMinMax(Pe.TNe, Pe.ENe) && Pe.entries.push(ee)
    }
  },
  65808: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(43110),
      qe = Ne(43451);
    class ye {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.entries = [], this.uMe = new Array, this._capacity = Ne, this._depth = Me, this._maxDepth = qe, this._creationFunc = ye, this._minPoint = ee, this._maxPoint = Pe, this.uMe.push(ee.clone()), this.uMe.push(Pe.clone()), this.uMe.push(ee.clone()), this.uMe[2].x = Pe.x, this.uMe.push(ee.clone()), this.uMe[3].y = Pe.y, this.uMe.push(ee.clone()), this.uMe[4].z = Pe.z, this.uMe.push(Pe.clone()), this.uMe[5].z = ee.z, this.uMe.push(Pe.clone()), this.uMe[6].x = ee.x, this.uMe.push(Pe.clone()), this.uMe[7].y = ee.y
      }
      get capacity() {
        return this._capacity
      }
      get TNe() {
        return this._minPoint
      }
      get ENe() {
        return this._maxPoint
      }
      addEntry(ee) {
        if (this.blocks)
          for (let Pe = 0; Pe < this.blocks.length; Pe++) {
            this.blocks[Pe].addEntry(ee)
          } else this._creationFunc(ee, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ee) {
        if (this.blocks) {
          for (let Pe = 0; Pe < this.blocks.length; Pe++) {
            this.blocks[Pe].removeEntry(ee)
          }
          return
        }
        const Pe = this.entries.indexOf(ee);
        Pe > -1 && this.entries.splice(Pe, 1)
      }
      addEntries(ee) {
        for (let Pe = 0; Pe < ee.length; Pe++) {
          const Ne = ee[Pe];
          this.addEntry(Ne)
        }
      }
      select(ee, Pe, Ne) {
        if (qe.c.IsInFrustum(this.uMe, ee)) {
          if (this.blocks) {
            for (let Me = 0; Me < this.blocks.length; Me++) {
              this.blocks[Me].select(ee, Pe, Ne)
            }
            return
          }
          Ne ? Pe.concat(this.entries) : Pe.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ee, Pe, Ne, Me) {
        if (qe.c.IntersectsSphere(this._minPoint, this._maxPoint, ee, Pe)) {
          if (this.blocks) {
            for (let qe = 0; qe < this.blocks.length; qe++) {
              this.blocks[qe].intersects(ee, Pe, Ne, Me)
            }
            return
          }
          Me ? Ne.concat(this.entries) : Ne.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ee, Pe) {
        if (ee.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let Ne = 0; Ne < this.blocks.length; Ne++) {
              this.blocks[Ne].intersectsRay(ee, Pe)
            }
            return
          }
          Pe.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        ye._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ee, Pe, Ne, qe, Ye, te, le, se) {
        le.blocks = new Array;
        const Qe = new Me.q((Pe.x - ee.x) / 2, (Pe.y - ee.y) / 2, (Pe.z - ee.z) / 2);
        for (let Me = 0; Me < 2; Me++)
          for (let Pe = 0; Pe < 2; Pe++)
            for (let xe = 0; xe < 2; xe++) {
              const Re = ee.add(Qe.multiplyByFloats(Me, Pe, xe)),
                Le = ee.add(Qe.multiplyByFloats(Me + 1, Pe + 1, xe + 1)),
                me = new ye(Re, Le, qe, Ye + 1, te, se);
              me.addEntries(Ne), le.blocks.push(me)
            }
      }
    }
  },
  65817: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(43234),
      qe = Ne(43110),
      ye = Ne(43564),
      Ye = Ne(65763),
      te = Ne(43315),
      le = Ne(42943),
      se = Ne(65799);
    class Qe {
      constructor(ee) {
        this.name = te.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Ye.B(qe.q.Zero(), new qe.q(1, 1, 1)), (ee = ee || le.d.LastCreatedScene) && (this.AN = ee, this.AN.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.AN.getActiveSubMeshCandidates = ee => this.getActiveSubMeshCandidates(ee), this.AN.getCollidingSubMeshCandidates = (ee, Pe) => this.getCollidingSubMeshCandidates(ee, Pe), this.AN.getIntersectingSubMeshCandidates = (ee, Pe) => this.getIntersectingSubMeshCandidates(ee, Pe))
      }
      register() {
        this.AN.onMeshRemovedObservable.add((ee => {
          const Pe = this.AN.selectionOctree;
          if (void 0 !== Pe && null !== Pe) {
            const Ne = Pe.hMe.indexOf(ee); - 1 !== Ne && Pe.hMe.splice(Ne, 1)
          }
        })), this.AN.onMeshImportedObservable.add((ee => {
          const Pe = this.AN.selectionOctree;
          void 0 !== Pe && null !== Pe && Pe.ONe(ee)
        }))
      }
      getActiveMeshCandidates() {
        return this.AN.kMe?.select(this.AN.frustumPlanes) || this.AN._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ee) {
        if (ee._submeshesOctree && ee.useOctreeForRenderingSelection) {
          return ee._submeshesOctree.select(this.AN.frustumPlanes)
        }
        return this.AN._getDefaultSubMeshCandidates(ee)
      }
      getIntersectingSubMeshCandidates(ee, Pe) {
        if (ee._submeshesOctree && ee.useOctreeForPicking) {
          Ye.B.TransformToRef(Pe, ee.getWorldMatrix(), this._tempRay);
          return ee._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.AN._getDefaultSubMeshCandidates(ee)
      }
      getCollidingSubMeshCandidates(ee, Pe) {
        if (ee._submeshesOctree && ee.useOctreeForCollisions) {
          const Ne = Pe._velocityWorldLength + Math.max(Pe._radius.x, Pe._radius.y, Pe._radius.z);
          return ee._submeshesOctree.intersects(Pe._basePointWorld, Ne)
        }
        return this.AN._getDefaultSubMeshCandidates(ee)
      }
      rebuild() {}
      dispose() {}
    }
    let xe = !1;
    xe || (xe = !0, Me.d.prototype.createOrUpdateSelectionOctree = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        Ne = this._getComponent(te.b.NAME_OCTREE);
      Ne || (Ne = new Qe(this), this.eT(Ne)), this.kMe || (this.kMe = new se.c(se.c.CreationFuncForMeshes, ee, Pe));
      const Me = this.getWorldExtends();
      return this.kMe.update(Me.min, Me.max, this.meshes), this.kMe
    }, Object.defineProperty(Me.d.prototype, "selectionOctree", {
      get: function() {
        return this.kMe
      },
      enumerable: !0,
      configurable: !0
    }), ye.b.prototype.createOrUpdateSubmeshesOctree = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Ne = this.W4();
      let Me = Ne._getComponent(te.b.NAME_OCTREE);
      Me || (Me = new Qe(Ne), Ne.eT(Me)), this._submeshesOctree || (this._submeshesOctree = new se.c(se.c.CreationFuncForSubMeshes, ee, Pe)), this.computeWorldMatrix(!0);
      const qe = this.o4().boundingBox;
      return this._submeshesOctree.update(qe.minimumWorld, qe.maximumWorld, this.FW), this._submeshesOctree
    })
  },
  65763: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      B: () => xe,
      b: () => De,
      e: () => he,
      h: () => me,
      i: () => Le,
      m: () => We,
      q: () => ze,
      r: () => Ze,
      t: () => Ke,
      x: () => je
    });
    var Me = Ne(43117),
      qe = Ne(43110),
      ye = Ne(43119),
      Ye = Ne(43440),
      te = Ne(43281),
      le = Ne(42943),
      se = Ne(43338);
    const Qe = {
      internalPickerForMesh: void 0
    };
    class xe {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me.d;
        this.origin = ee, this.direction = Pe, this.length = Ne, this.epsilon = qe
      }
      clone() {
        return new xe(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Me = xe._TmpVector3[0].gNe(ee.x - Ne, ee.y - Ne, ee.z - Ne),
          qe = xe._TmpVector3[1].gNe(Pe.x + Ne, Pe.y + Ne, Pe.z + Ne);
        let ye, Ye, te, le, se = 0,
          Qe = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Me.x || this.origin.x > qe.x) return !1
        } else if (ye = 1 / this.direction.x, Ye = (Me.x - this.origin.x) * ye, te = (qe.x - this.origin.x) * ye, te === -1 / 0 && (te = 1 / 0), Ye > te && (le = Ye, Ye = te, te = le), se = Math.max(Ye, se), Qe = Math.min(te, Qe), se > Qe) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Me.y || this.origin.y > qe.y) return !1
        } else if (ye = 1 / this.direction.y, Ye = (Me.y - this.origin.y) * ye, te = (qe.y - this.origin.y) * ye, te === -1 / 0 && (te = 1 / 0), Ye > te && (le = Ye, Ye = te, te = le), se = Math.max(Ye, se), Qe = Math.min(te, Qe), se > Qe) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Me.z || this.origin.z > qe.z) return !1
        } else if (ye = 1 / this.direction.z, Ye = (Me.z - this.origin.z) * ye, te = (qe.z - this.origin.z) * ye, te === -1 / 0 && (te = 1 / 0), Ye > te && (le = Ye, Ye = te, te = le), se = Math.max(Ye, se), Qe = Math.min(te, Qe), se > Qe) return !1;
        return !0
      }
      intersectsBox(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ee.minimum, ee.maximum, Pe)
      }
      intersectsSphere(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ne = ee.center.x - this.origin.x,
          Me = ee.center.y - this.origin.y,
          qe = ee.center.z - this.origin.z,
          ye = Ne * Ne + Me * Me + qe * qe,
          Ye = ee.radius + Pe,
          te = Ye * Ye;
        if (ye <= te) return !0;
        const le = Ne * this.direction.x + Me * this.direction.y + qe * this.direction.z;
        if (le < 0) return !1;
        return ye - le * le <= te
      }
      intersectsTriangle(ee, Pe, Ne) {
        const Me = xe._TmpVector3[0],
          ye = xe._TmpVector3[1],
          te = xe._TmpVector3[2],
          le = xe._TmpVector3[3],
          se = xe._TmpVector3[4];
        Pe.subtractToRef(ee, Me), Ne.subtractToRef(ee, ye), qe.q.CrossToRef(this.direction, ye, te);
        const Qe = qe.q.Dot(Me, te);
        if (0 === Qe) return null;
        const Re = 1 / Qe;
        this.origin.subtractToRef(ee, le);
        const Le = qe.q.Dot(le, te) * Re;
        if (Le < -this.epsilon || Le > 1 + this.epsilon) return null;
        qe.q.CrossToRef(le, Me, se);
        const me = qe.q.Dot(this.direction, se) * Re;
        if (me < -this.epsilon || Le + me > 1 + this.epsilon) return null;
        const he = qe.q.Dot(ye, se) * Re;
        return he > this.length || he < 0 ? null : new Ye.b(1 - Le - me, Le, he)
      }
      intersectsPlane(ee) {
        let Pe;
        const Ne = qe.q.Dot(ee.normal, this.direction);
        if (Math.abs(Ne) < 9.99999997475243e-7) return null;
        {
          const Me = qe.q.Dot(ee.normal, this.origin);
          return Pe = (-ee.d - Me) / Ne, Pe < 0 ? Pe < -9.99999997475243e-7 ? null : 0 : Pe
        }
      }
      intersectsAxis(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ee) {
          case "y": {
            const ee = (this.origin.y - Pe) / this.direction.y;
            return ee > 0 ? null : new qe.q(this.origin.x + this.direction.x * -ee, Pe, this.origin.z + this.direction.z * -ee)
          }
          case "x": {
            const ee = (this.origin.x - Pe) / this.direction.x;
            return ee > 0 ? null : new qe.q(Pe, this.origin.y + this.direction.y * -ee, this.origin.z + this.direction.z * -ee)
          }
          case "z": {
            const ee = (this.origin.z - Pe) / this.direction.z;
            return ee > 0 ? null : new qe.q(this.origin.x + this.direction.x * -ee, this.origin.y + this.direction.y * -ee, Pe)
          }
          default:
            return null
        }
      }
      iMe(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ye = arguments.length > 4 ? arguments[4] : void 0,
          Ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const te = qe.k.Matrix[0];
        return ee.getWorldMatrix().invertToRef(te), this._tmpRay ? xe.TransformToRef(this, te, this._tmpRay) : this._tmpRay = xe.Transform(this, te), ee.intersects(this._tmpRay, Pe, Ne, Me, ye, Ye)
      }
      intersectsMeshes(ee, Pe, Ne) {
        Ne ? Ne.length = 0 : Ne = [];
        for (let Me = 0; Me < ee.length; Me++) {
          const qe = this.iMe(ee[Me], Pe);
          qe.hit && Ne.push(qe)
        }
        return Ne.sort(this._comparePickingInfo), Ne
      }
      _comparePickingInfo(ee, Pe) {
        return ee.distance < Pe.distance ? -1 : ee.distance > Pe.distance ? 1 : 0
      }
      intersectionSegment(ee, Pe, Ne) {
        const Me = this.origin,
          ye = qe.k.Cz[0],
          Ye = qe.k.Cz[1],
          te = qe.k.Cz[2],
          le = qe.k.Cz[3];
        Pe.subtractToRef(ee, ye), this.direction.scaleToRef(xe._Rayl, te), Me.addToRef(te, Ye), ee.subtractToRef(Me, le);
        const se = qe.q.Dot(ye, ye),
          Qe = qe.q.Dot(ye, te),
          Re = qe.q.Dot(te, te),
          Le = qe.q.Dot(ye, le),
          me = qe.q.Dot(te, le),
          he = se * Re - Qe * Qe;
        let ue, He, Xe = he,
          de = he;
        he < xe._Smallnum ? (ue = 0, Xe = 1, He = me, de = Re) : (ue = Qe * me - Re * Le, He = se * me - Qe * Le, ue < 0 ? (ue = 0, He = me, de = Re) : ue > Xe && (ue = Xe, He = me + Qe, de = Re)), He < 0 ? (He = 0, -Le < 0 ? ue = 0 : -Le > se ? ue = Xe : (ue = -Le, Xe = se)) : He > de && (He = de, -Le + Qe < 0 ? ue = 0 : -Le + Qe > se ? ue = Xe : (ue = -Le + Qe, Xe = se));
        const Ve = Math.abs(ue) < xe._Smallnum ? 0 : ue / Xe,
          Fe = Math.abs(He) < xe._Smallnum ? 0 : He / de,
          Se = qe.k.Cz[4];
        te.scaleToRef(Fe, Se);
        const Ze = qe.k.Cz[5];
        ye.scaleToRef(Ve, Ze), Ze.addInPlace(le);
        const je = qe.k.Cz[6];
        Ze.subtractToRef(Se, je);
        return Fe > 0 && Fe <= this.length && je.lengthSquared() < Ne * Ne ? Ze.length() : -1
      }
      update(ee, Pe, Ne, Me, ye, Ye, te) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          xe._RayDistant || (xe._RayDistant = xe.Zero()), xe._RayDistant.unprojectRayToRef(ee, Pe, Ne, Me, qe.c.IdentityReadOnly, Ye, te);
          const le = qe.k.Matrix[0];
          ye.invertToRef(le), xe.TransformToRef(xe._RayDistant, le, this)
        } else this.unprojectRayToRef(ee, Pe, Ne, Me, ye, Ye, te);
        return this
      }
      static Zero() {
        return new xe(qe.q.Zero(), qe.q.Zero())
      }
      static CreateNew(ee, Pe, Ne, Me, qe, ye, Ye) {
        return xe.Zero().update(ee, Pe, Ne, Me, qe, ye, Ye)
      }
      static CreateNewFromTo(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qe.c.IdentityReadOnly;
        const Me = new xe(new qe.q(0, 0, 0), new qe.q(0, 0, 0));
        return xe.CreateFromToToRef(ee, Pe, Me, Ne)
      }
      static CreateFromToToRef(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qe.c.IdentityReadOnly;
        Ne.origin.hC(ee);
        const ye = Pe.subtractToRef(ee, Ne.direction),
          Ye = Math.sqrt(ye.x * ye.x + ye.y * ye.y + ye.z * ye.z);
        return Ne.length = Ye, Ne.direction.normalize(), xe.TransformToRef(Ne, Me, Ne)
      }
      static Transform(ee, Pe) {
        const Ne = new xe(new qe.q(0, 0, 0), new qe.q(0, 0, 0));
        return xe.TransformToRef(ee, Pe, Ne), Ne
      }
      static TransformToRef(ee, Pe, Ne) {
        qe.q.TransformCoordinatesToRef(ee.origin, Pe, Ne.origin), qe.q.TransformNormalToRef(ee.direction, Pe, Ne.direction), Ne.length = ee.length, Ne.epsilon = ee.epsilon;
        const Me = Ne.direction,
          ye = Me.length();
        if (0 !== ye && 1 !== ye) {
          const ee = 1 / ye;
          Me.x *= ee, Me.y *= ee, Me.z *= ee, Ne.length *= ye
        }
        return Ne
      }
      unprojectRayToRef(ee, Pe, Ne, Me, ye, Ye, te) {
        const se = qe.k.Matrix[0];
        ye.multiplyToRef(Ye, se), se.multiplyToRef(te, se), se.invert();
        const Qe = le.d.LastCreatedEngine,
          xe = qe.k.Cz[0];
        xe.x = ee / Ne * 2 - 1, xe.y = -(Pe / Me * 2 - 1), xe.z = Qe?.mC ? 1 : Qe?.isNDCHalfZRange ? 0 : -1;
        const Re = qe.k.Cz[1].gNe(xe.x, xe.y, 1 - 1e-8),
          Le = qe.k.Cz[2],
          me = qe.k.Cz[3];
        qe.q.TransformCoordinatesToRef(xe, se, Le), qe.q.TransformCoordinatesToRef(Re, se, me), this.origin.hC(Le), me.subtractToRef(Le, this.direction), this.direction.normalize()
      }
    }

    function Re(ee, Pe, Ne, Me, qe) {
      let ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Ye = xe.Zero();
      return Le(ee, Pe, Ne, Me, Ye, qe, ye), Ye
    }

    function Le(ee, Pe, Ne, Me, ye, Ye) {
      let te = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        le = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const se = ee.IH();
      if (!Ye && !(Ye = ee.activeCamera) && !(Ye = ee.cameraToUseForPointers)) return ee;
      const Qe = Ye.viewport,
        xe = se.getRenderHeight(),
        {
          x: Re,
          y: Le,
          width: me,
          height: he
        } = Qe.toGlobal(se.getRenderWidth(), xe),
        ue = 1 / se.getHardwareScalingLevel();
      return Pe = Pe * ue - Re, Ne = Ne * ue - (xe - Le - he), ye.update(Pe, Ne, me, he, Me || qe.c.IdentityReadOnly, te ? qe.c.IdentityReadOnly : Ye.getViewMatrix(), Ye.getProjectionMatrix(), le), ee
    }

    function me(ee, Pe, Ne, Me) {
      const qe = xe.Zero();
      return he(ee, Pe, Ne, qe, Me), qe
    }

    function he(ee, Pe, Ne, Me, ye) {
      if (!te.e) return ee;
      const Ye = ee.IH();
      if (!ye && !(ye = ee.activeCamera) && !(ye = ee.cameraToUseForPointers)) throw new Error("Active camera not set");
      const le = ye.viewport,
        se = Ye.getRenderHeight(),
        {
          x: Qe,
          y: xe,
          width: Re,
          height: Le
        } = le.toGlobal(Ye.getRenderWidth(), se),
        me = qe.c.Identity(),
        he = 1 / Ye.getHardwareScalingLevel();
      return Pe = Pe * he - Qe, Ne = Ne * he - (se - xe - Le), Me.update(Pe, Ne, Re, Le, me, me, ye.getProjectionMatrix()), ee
    }

    function ue(ee, Pe, Ne, Me, qe, ye, Ye, te) {
      return He(ee, Ne, Me, Pe(Me, Ne.enableDistantPicking), qe, ye, Ye, te)
    }

    function He(ee, Pe, Ne, Me, qe, ye, Ye, te) {
      const le = Pe.intersects(Me, qe, Ye, ye, Ne, te);
      return le && le.hit ? !qe && null != ee && le.distance >= ee.distance ? null : le : null
    }

    function Xe(ee, Pe) {
      return "InstancedLinesMesh" === ee || "LinesMesh" === ee ? Pe.intersectionThreshold : 0
    }

    function de(ee) {
      const Pe = ee.getClassName();
      if ("GreasedLineMesh" === Pe) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const Ne = ee.rawBoundingInfo;
      return {
        rawBoundingInfo: Ne,
        intersectionThreshold: Ne ? Xe(Pe, ee) : 0
      }
    }

    function Ve(ee, Pe, Ne, Me, qe) {
      const ye = ee(Ne, Pe.enableDistantPicking);
      return ye.intersectsSphere(Me.vMe, qe) && ye.intersectsBox(Me.boundingBox, qe) ? ye : null
    }

    function Fe(ee, Pe, Ne, Me, ye, Ye) {
      let le = null;
      const se = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
        xe = ee.cameraToUseForPointers || ee.activeCamera,
        Re = Qe.internalPickerForMesh || ue,
        Le = Re === ue;
      for (let te = 0; te < ee.meshes.length; te++) {
        const Qe = ee.meshes[te];
        if (Ne) {
          if (!Ne(Qe, -1)) continue
        } else if (!Qe.isEnabled() || !Qe.isVisible || !Qe.pU) continue;
        const me = se && Qe.isWorldMatrixCameraDependent(),
          he = Qe.computeWorldMatrix(me, xe);
        if (Qe.hasThinInstances && Qe.Vqe) {
          const ee = Re(le, Pe, Qe, he, !0, !0, Ye);
          if (ee) {
            if (ye) return ee;
            const {
              rawBoundingInfo: te,
              intersectionThreshold: se
            } = de(Qe), xe = Qe._thinInstanceDataStorage.matrixData;
            if (xe) {
              const ee = qe.k.Matrix[0],
                me = qe.k.Matrix[1],
                ue = Math.min(Qe.Sqe, xe.length >> 4);
              for (let Xe = 0; Xe < ue; Xe++) {
                if (Ne && !Ne(Qe, Xe)) continue;
                qe.c.FromArrayToRef(xe, Xe << 4, ee), ee.multiplyToRef(he, me);
                const ue = Le && te ? Ve(Pe, Qe, me, te, se) : null;
                if (Le && te && !ue) continue;
                const de = Le && ue ? He(le, Qe, me, ue, Me, ye, Ye, !0) : Re(le, Pe, Qe, me, Me, ye, Ye, !0);
                if (de && (le = de, le.thinInstanceIndex = Xe, Me)) return le
              }
            }
          }
        } else {
          const ee = Re(le, Pe, Qe, he, Me, ye, Ye);
          if (ee && (le = ee, Me)) return le
        }
      }
      return le || new te.e
    }

    function Se(ee, Pe, Ne, Me) {
      if (!te.e) return null;
      const ye = [],
        Ye = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
        le = ee.cameraToUseForPointers || ee.activeCamera,
        se = Qe.internalPickerForMesh || ue,
        xe = se === ue;
      for (let te = 0; te < ee.meshes.length; te++) {
        const Qe = ee.meshes[te];
        if (Ne) {
          if (!Ne(Qe, -1)) continue
        } else if (!Qe.isEnabled() || !Qe.isVisible || !Qe.pU) continue;
        const Re = Ye && Qe.isWorldMatrixCameraDependent(),
          Le = Qe.computeWorldMatrix(Re, le);
        if (Qe.hasThinInstances && Qe.Vqe) {
          if (se(null, Pe, Qe, Le, !0, !0, Me)) {
            const {
              rawBoundingInfo: ee,
              intersectionThreshold: Ye
            } = de(Qe), te = Qe._thinInstanceDataStorage.matrixData;
            if (te) {
              const le = qe.k.Matrix[0],
                Re = qe.k.Matrix[1],
                me = Math.min(Qe.Sqe, te.length >> 4);
              for (let he = 0; he < me; he++) {
                if (Ne && !Ne(Qe, he)) continue;
                qe.c.FromArrayToRef(te, he << 4, le), le.multiplyToRef(Le, Re);
                const me = xe && ee ? Ve(Pe, Qe, Re, ee, Ye) : null;
                if (xe && ee && !me) continue;
                const ue = xe && me ? He(null, Qe, Re, me, !1, !1, Me, !0) : se(null, Pe, Qe, Re, !1, !1, Me, !0);
                ue && (ue.thinInstanceIndex = he, ye.push(ue))
              }
            }
          }
        } else {
          const ee = se(null, Pe, Qe, Le, !1, !1, Me);
          ee && ye.push(ee)
        }
      }
      return ye
    }

    function Ze(ee, Pe, Ne, Me, ye, Ye) {
      if (!te.e) return null;
      const le = Fe(ee, (Me => (ee._tempPickingRay || (ee._tempPickingRay = xe.Zero()), Le(ee, Pe, Ne, Me, ee._tempPickingRay, Ye || null), ee._tempPickingRay)), Me, ye, !0);
      return le && (le.ray = Re(ee, Pe, Ne, qe.c.Identity(), Ye || null)), le
    }

    function je(ee, Pe, Ne, Me, ye, Ye, te) {
      const le = Fe(ee, ((Me, qe) => (ee._tempPickingRay || (ee._tempPickingRay = xe.Zero()), Le(ee, Pe, Ne, Me, ee._tempPickingRay, Ye || null, !1, qe), ee._tempPickingRay)), Me, ye, !1, te);
      return le && (le.ray = Re(ee, Pe, Ne, qe.c.Identity(), Ye || null)), le
    }

    function Ke(ee, Pe, Ne, Me, ye) {
      const Ye = Fe(ee, (Ne => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = qe.c.Identity()), Ne.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = xe.Zero()), xe.TransformToRef(Pe, ee._pickWithRayInverseMatrix, ee._cachedRayForTransform), ee._cachedRayForTransform)), Ne, Me, !1, ye);
      return Ye && (Ye.ray = Pe), Ye
    }

    function ze(ee, Pe, Ne, Me, qe, ye) {
      return Se(ee, (Me => Re(ee, Pe, Ne, Me, qe || null)), Me, ye)
    }

    function We(ee, Pe, Ne, Me) {
      return Se(ee, (Ne => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = qe.c.Identity()), Ne.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = xe.Zero()), xe.TransformToRef(Pe, ee._pickWithRayInverseMatrix, ee._cachedRayForTransform), ee._cachedRayForTransform)), Ne, Me)
    }

    function ke(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Me = arguments.length > 3 ? arguments[3] : void 0,
        ye = arguments.length > 4 ? arguments[4] : void 0;
      Me || (Me = ee.getWorldMatrix()), Pe.length = Ne, ye ? Pe.origin.hC(ye) : Pe.origin.hC(ee.position);
      const Ye = qe.k.Cz[2];
      Ye.set(0, 0, ee._scene.useRightHandedSystem ? -1 : 1);
      const te = qe.k.Cz[3];
      return qe.q.TransformNormalToRef(Ye, Me, te), qe.q.NormalizeToRef(te, Pe.direction), Pe
    }

    function De(ee, Pe) {
      Pe && (Pe.prototype.getForwardRay = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Pe = arguments.length > 1 ? arguments[1] : void 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        return ke(this, new xe(qe.q.Zero(), qe.q.Zero(), ee), ee, Pe, Ne)
      }, Pe.prototype.getForwardRayToRef = function(ee) {
        return ke(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ee && (se.c._IsPickingAvailable = !0, ee.prototype.createPickingRay = function(ee, Pe, Ne, Me) {
        return Re(this, ee, Pe, Ne, Me, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    xe._TmpVector3 = (0, ye.c)(6, qe.q.Zero), xe._RayDistant = xe.Zero(), xe._Smallnum = 1e-8, xe._Rayl = 1e9
  },
  65761: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye.B
    });
    var Me = Ne(43234),
      qe = Ne(43366),
      ye = Ne(65763);
    let Ye = !1;
    Ye || (Ye = !0, (0, ye.b)(Me.d, qe.d), Me.d.prototype.createPickingRayToRef = function(ee, Pe, Ne, Me, qe) {
      let Ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        te = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, ye.i)(this, ee, Pe, Ne, Me, qe, Ye, te)
    }, Me.d.prototype.createPickingRayInCameraSpace = function(ee, Pe, Ne) {
      return (0, ye.h)(this, ee, Pe, Ne)
    }, Me.d.prototype.createPickingRayInCameraSpaceToRef = function(ee, Pe, Ne, Me) {
      return (0, ye.e)(this, ee, Pe, Ne, Me)
    }, Me.d.prototype.pickWithBoundingInfo = function(ee, Pe, Ne, Me, qe) {
      return (0, ye.r)(this, ee, Pe, Ne, Me, qe)
    }, Me.d.prototype.JL = function(ee, Pe, Ne, Me, qe, Ye) {
      let te = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, ye.x)(this, ee, Pe, Ne, Me, qe, Ye, te)
    }, Me.d.prototype.pickWithRay = function(ee, Pe, Ne, Me) {
      return (0, ye.t)(this, ee, Pe, Ne, Me)
    }, Me.d.prototype.multiPick = function(ee, Pe, Ne, Me, qe) {
      return (0, ye.q)(this, ee, Pe, Ne, Me, qe)
    }, Me.d.prototype.multiPickWithRay = function(ee, Pe, Ne) {
      return (0, ye.m)(this, ee, Pe, Ne)
    })
  },
  65796: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    class Me {}
    Me.AUTOSAMPLERSUFFIX = "Sampler", Me.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Me.ALPHA_DISABLE = 0, Me.ALPHA_ADD = 1, Me.ALPHA_COMBINE = 2, Me.ALPHA_SUBTRACT = 3, Me.ALPHA_MULTIPLY = 4, Me.ALPHA_MAXIMIZED = 5, Me.ALPHA_ONEONE = 6, Me.ALPHA_PREMULTIPLIED = 7, Me.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Me.ALPHA_INTERPOLATE = 9, Me.ALPHA_SCREENMODE = 10, Me.ALPHA_ONEONE_ONEONE = 11, Me.ALPHA_ALPHATOCOLOR = 12, Me.ALPHA_REVERSEONEMINUS = 13, Me.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Me.ALPHA_ONEONE_ONEZERO = 15, Me.ALPHA_EXCLUSION = 16, Me.ALPHA_LAYER_ACCUMULATE = 17, Me.ALPHA_MIN = 18, Me.ALPHA_MAX = 19, Me.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Me.ALPHA_REPLACE_COLOR = 21, Me.ALPHA_EQUATION_ADD = 0, Me.ALPHA_EQUATION_SUBSTRACT = 1, Me.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Me.ALPHA_EQUATION_MAX = 3, Me.ALPHA_EQUATION_MIN = 4, Me.ALPHA_EQUATION_DARKEN = 5, Me.DELAYLOADSTATE_NONE = 0, Me.DELAYLOADSTATE_LOADED = 1, Me.DELAYLOADSTATE_LOADING = 2, Me.DELAYLOADSTATE_NOTLOADED = 4, Me.NEVER = 512, Me.ALWAYS = 519, Me.LESS = 513, Me.EQUAL = 514, Me.LEQUAL = 515, Me.GREATER = 516, Me.GEQUAL = 518, Me.NOTEQUAL = 517, Me.KEEP = 7680, Me.ZERO = 0, Me.REPLACE = 7681, Me.INCR = 7682, Me.DECR = 7683, Me.INVERT = 5386, Me.INCR_WRAP = 34055, Me.DECR_WRAP = 34056, Me.TEXTURE_CLAMP_ADDRESSMODE = 0, Me.TEXTURE_WRAP_ADDRESSMODE = 1, Me.TEXTURE_MIRROR_ADDRESSMODE = 2, Me.TEXTURE_REPETITION_NONE = 0, Me.TEXTURE_REPETITION_NOISE_BLEND = 1, Me.TEXTURE_REPETITION_HEX_TILING = 2, Me.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Me.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Me.TEXTURE_CREATIONFLAG_STORAGE = 1, Me.TEXTUREFORMAT_ALPHA = 0, Me.TEXTUREFORMAT_LUMINANCE = 1, Me.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Me.TEXTUREFORMAT_RGB = 4, Me.TEXTUREFORMAT_RGBA = 5, Me.TEXTUREFORMAT_RED = 6, Me.TEXTUREFORMAT_R = 6, Me.TEXTUREFORMAT_R16_UNORM = 33322, Me.TEXTUREFORMAT_RG16_UNORM = 33324, Me.TEXTUREFORMAT_RGB16_UNORM = 32852, Me.TEXTUREFORMAT_RGBA16_UNORM = 32859, Me.TEXTUREFORMAT_R16_SNORM = 36760, Me.TEXTUREFORMAT_RG16_SNORM = 36761, Me.TEXTUREFORMAT_RGB16_SNORM = 36762, Me.TEXTUREFORMAT_RGBA16_SNORM = 36763, Me.TEXTUREFORMAT_RG = 7, Me.TEXTUREFORMAT_RED_INTEGER = 8, Me.TEXTUREFORMAT_R_INTEGER = 8, Me.TEXTUREFORMAT_RG_INTEGER = 9, Me.TEXTUREFORMAT_RGB_INTEGER = 10, Me.TEXTUREFORMAT_RGBA_INTEGER = 11, Me.TEXTUREFORMAT_BGRA = 12, Me.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Me.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Me.TEXTUREFORMAT_DEPTH16 = 15, Me.TEXTUREFORMAT_DEPTH24 = 16, Me.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Me.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Me.TEXTUREFORMAT_STENCIL8 = 19, Me.TEXTUREFORMAT_UNDEFINED = 4294967295, Me.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Me.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Me.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Me.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Me.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Me.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Me.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Me.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Me.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Me.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Me.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Me.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Me.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Me.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Me.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Me.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Me.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Me.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Me.TEXTURETYPE_UNSIGNED_BYTE = 0, Me.TEXTURETYPE_UNSIGNED_INT = 0, Me.TEXTURETYPE_FLOAT = 1, Me.TEXTURETYPE_HALF_FLOAT = 2, Me.TEXTURETYPE_BYTE = 3, Me.TEXTURETYPE_SHORT = 4, Me.TEXTURETYPE_UNSIGNED_SHORT = 5, Me.TEXTURETYPE_INT = 6, Me.TEXTURETYPE_UNSIGNED_INTEGER = 7, Me.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Me.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Me.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Me.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Me.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Me.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Me.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Me.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Me.TEXTURETYPE_UNDEFINED = 16, Me.TEXTURE_2D = 3553, Me.TEXTURE_2D_ARRAY = 35866, Me.TEXTURE_CUBE_MAP = 34067, Me.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Me.TEXTURE_3D = 32879, Me.TEXTURE_NEAREST_SAMPLINGMODE = 1, Me.TEXTURE_NEAREST_NEAREST = 1, Me.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Me.TEXTURE_LINEAR_LINEAR = 2, Me.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Me.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Me.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Me.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Me.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Me.TEXTURE_NEAREST_LINEAR = 7, Me.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Me.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Me.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Me.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Me.TEXTURE_LINEAR_NEAREST = 12, Me.TEXTURE_EXPLICIT_MODE = 0, Me.TEXTURE_SPHERICAL_MODE = 1, Me.TEXTURE_PLANAR_MODE = 2, Me.TEXTURE_CUBIC_MODE = 3, Me.TEXTURE_PROJECTION_MODE = 4, Me.TEXTURE_SKYBOX_MODE = 5, Me.TEXTURE_INVCUBIC_MODE = 6, Me.TEXTURE_EQUIRECTANGULAR_MODE = 7, Me.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Me.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Me.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Me.TEXTURE_FILTERING_QUALITY_HIGH = 64, Me.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Me.TEXTURE_FILTERING_QUALITY_LOW = 8, Me.SCALEMODE_FLOOR = 1, Me.SCALEMODE_NEAREST = 2, Me.SCALEMODE_CEILING = 3, Me.MATERIAL_TextureDirtyFlag = 1, Me.MATERIAL_LightDirtyFlag = 2, Me.MATERIAL_FresnelDirtyFlag = 4, Me.MATERIAL_AttributesDirtyFlag = 8, Me.MATERIAL_MiscDirtyFlag = 16, Me.MATERIAL_PrePassDirtyFlag = 32, Me.MATERIAL_ImageProcessingDirtyFlag = 64, Me.MATERIAL_AllDirtyFlag = 127, Me.MATERIAL_TriangleFillMode = 0, Me.MATERIAL_WireFrameFillMode = 1, Me.MATERIAL_PointFillMode = 2, Me.MATERIAL_PointListDrawMode = 3, Me.MATERIAL_LineListDrawMode = 4, Me.MATERIAL_LineLoopDrawMode = 5, Me.MATERIAL_LineStripDrawMode = 6, Me.MATERIAL_TriangleStripDrawMode = 7, Me.MATERIAL_TriangleFanDrawMode = 8, Me.MATERIAL_ClockWiseSideOrientation = 0, Me.MATERIAL_CounterClockWiseSideOrientation = 1, Me.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Me.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Me.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Me.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Me.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Me.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Me.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Me.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Me.ACTION_NothingTrigger = 0, Me.ACTION_OnPickTrigger = 1, Me.ACTION_OnLeftPickTrigger = 2, Me.ACTION_OnRightPickTrigger = 3, Me.ACTION_OnCenterPickTrigger = 4, Me.ACTION_OnPickDownTrigger = 5, Me.ACTION_OnDoublePickTrigger = 6, Me.ACTION_OnPickUpTrigger = 7, Me.ACTION_OnPickOutTrigger = 16, Me.ACTION_OnLongPressTrigger = 8, Me.ACTION_OnPointerOverTrigger = 9, Me.ACTION_OnPointerOutTrigger = 10, Me.ACTION_OnEveryFrameTrigger = 11, Me.ACTION_OnIntersectionEnterTrigger = 12, Me.ACTION_OnIntersectionExitTrigger = 13, Me.ACTION_OnKeyDownTrigger = 14, Me.ACTION_OnKeyUpTrigger = 15, Me.PARTICLES_BILLBOARDMODE_Y = 2, Me.PARTICLES_BILLBOARDMODE_ALL = 7, Me.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Me.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Me.MESHES_CULLINGSTRATEGY_STANDARD = 0, Me.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Me.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Me.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Me.SCENELOADER_NO_LOGGING = 0, Me.SCENELOADER_MINIMAL_LOGGING = 1, Me.SCENELOADER_SUMMARY_LOGGING = 2, Me.SCENELOADER_DETAILED_LOGGING = 3, Me.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Me.PREPASS_POSITION_TEXTURE_TYPE = 1, Me.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Me.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Me.PREPASS_COLOR_TEXTURE_TYPE = 4, Me.PREPASS_DEPTH_TEXTURE_TYPE = 5, Me.PREPASS_NORMAL_TEXTURE_TYPE = 6, Me.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Me.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Me.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Me.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Me.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Me.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Me.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Me.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Me.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Me.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Me.BUFFER_CREATIONFLAG_READ = 1, Me.BUFFER_CREATIONFLAG_WRITE = 2, Me.BUFFER_CREATIONFLAG_READWRITE = 3, Me.BUFFER_CREATIONFLAG_UNIFORM = 4, Me.BUFFER_CREATIONFLAG_VERTEX = 8, Me.BUFFER_CREATIONFLAG_INDEX = 16, Me.BUFFER_CREATIONFLAG_STORAGE = 32, Me.BUFFER_CREATIONFLAG_INDIRECT = 64, Me.RENDERPASS_MAIN = 0, Me.INPUT_ALT_KEY = 18, Me.INPUT_CTRL_KEY = 17, Me.INPUT_META_KEY1 = 91, Me.INPUT_META_KEY2 = 92, Me.INPUT_META_KEY3 = 93, Me.INPUT_SHIFT_KEY = 16, Me.SNAPSHOTRENDERING_STANDARD = 0, Me.SNAPSHOTRENDERING_FAST = 1, Me.PERSPECTIVE_CAMERA = 0, Me.ORTHOGRAPHIC_CAMERA = 1, Me.FOVMODE_VERTICAL_FIXED = 0, Me.FOVMODE_HORIZONTAL_FIXED = 1, Me.RIG_MODE_NONE = 0, Me.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Me.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Me.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Me.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Me.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Me.RIG_MODE_VR = 20, Me.RIG_MODE_CUSTOM = 22, Me.MAX_SUPPORTED_UV_SETS = 6, Me.GL_ALPHA_EQUATION_ADD = 32774, Me.GL_ALPHA_EQUATION_MIN = 32775, Me.GL_ALPHA_EQUATION_MAX = 32776, Me.GL_ALPHA_EQUATION_SUBTRACT = 32778, Me.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Me.GL_ALPHA_FUNCTION_SRC = 768, Me.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Me.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Me.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Me.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Me.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Me.GL_ALPHA_FUNCTION_DST_COLOR = 774, Me.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Me.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Me.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Me.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Me.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Me.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Me.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Me.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Me.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Me.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Me.SnippetUrl = "https://snippet.babylonjs.com", Me.FOGMODE_NONE = 0, Me.FOGMODE_EXP = 1, Me.FOGMODE_EXP2 = 2, Me.FOGMODE_LINEAR = 3, Me.BYTE = 5120, Me.UNSIGNED_BYTE = 5121, Me.SHORT = 5122, Me.UNSIGNED_SHORT = 5123, Me.INT = 5124, Me.UNSIGNED_INT = 5125, Me.FLOAT = 5126, Me.HALF_FLOAT = 5131, Me.PositionKind = "position", Me.NormalKind = "normal", Me.TangentKind = "tangent", Me.UVKind = "uv", Me.UV2Kind = "uv2", Me.UV3Kind = "uv3", Me.UV4Kind = "uv4", Me.UV5Kind = "uv5", Me.UV6Kind = "uv6", Me.ColorKind = "color", Me.ColorInstanceKind = "instanceColor", Me.MatricesIndicesKind = "matricesIndices", Me.MatricesWeightsKind = "matricesWeights", Me.MatricesIndicesExtraKind = "matricesIndicesExtra", Me.MatricesWeightsExtraKind = "matricesWeightsExtra", Me.ANIMATIONTYPE_FLOAT = 0, Me.ANIMATIONTYPE_VECTOR3 = 1, Me.ANIMATIONTYPE_QUATERNION = 2, Me.ANIMATIONTYPE_MATRIX = 3, Me.ANIMATIONTYPE_COLOR3 = 4, Me.ANIMATIONTYPE_COLOR4 = 7, Me.ANIMATIONTYPE_VECTOR2 = 5, Me.ANIMATIONTYPE_SIZE = 6, Me.ShadowMinZ = 0, Me.ShadowMaxZ = 1e4, Me.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Me.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  65765: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe
    });
    var Me = Ne(43148),
      qe = Ne(43155),
      ye = Ne(43110),
      Ye = Ne(43415),
      te = Ne(43384);
    let le = (() => {
      var ee;
      let Pe, Ne, le, se, Qe = Ye.c,
        xe = [];
      return ee = class extends Qe {
        constructor() {
          super(...arguments), this._position = (0, Me.l)(this, xe), this._needProjectionMatrixCompute = !0, this._viewMatrix = ye.c.Identity(), this._projectionMatrix = ye.c.Identity()
        }
        _setPosition(ee) {
          this._position = ee
        }
        get position() {
          return this._position
        }
        set position(ee) {
          this._setPosition(ee)
        }
        _setDirection(ee) {
          this._direction = ee
        }
        get direction() {
          return this._direction
        }
        set direction(ee) {
          this._setDirection(ee)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(ee) {
          this._shadowMinZ = ee, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(ee) {
          this._shadowMaxZ = ee, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = ye.q.Zero()), ye.q.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = ye.q.Zero()), ye.q.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(ee) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(ee) {
          return this.direction = ye.q.Normalize(ee.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const ee = ye.q.Cross(this.direction, te.d.Y),
            Pe = ye.q.Cross(ee, this.direction);
          return ye.q.RotationFromAxis(ee, Pe, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = ye.q.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(ee) {
          return !ee && this.isSynchronized() ? (this._currentRenderId = this.W4().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.hC(this.position), this._worldMatrix || (this._worldMatrix = ye.c.Identity()), ye.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(ee) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : ee?.minZ || 0
        }
        getDepthMaxZ(ee) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ee?.maxZ || 1e4
        }
        setShadowProjectionMatrix(ee, Pe, Ne) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Pe, Ne, ee) : this._setDefaultShadowProjectionMatrix(ee, Pe, Ne), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(ee) {
          const Pe = ye.k.Cz[0];
          let Ne = this.position;
          this.computeTransformedInformation() && (Ne = this.transformedPosition), ye.q.NormalizeToRef(this.getShadowDirection(ee), Pe), 1 === Math.abs(ye.q.Dot(Pe, ye.q.Up())) && (Pe.z = 1e-13);
          const Me = ye.k.Cz[1];
          return Ne.addToRef(Pe, Me), ye.c.LookAtLHToRef(Ne, Me, ye.q.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(ee, Pe) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, ee ?? this._viewMatrix, Pe ?? []), this._projectionMatrix
        }
      }, (() => {
        const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(Qe[Symbol.metadata] ?? null) : void 0;
        Pe = [(0, qe.G)()], Ne = [(0, qe.G)()], le = [(0, qe.K)()], se = [(0, qe.K)()], (0, Me.j)(ee, null, Pe, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: ee => "position" in ee,
            get: ee => ee.position
          },
          metadata: ye
        }, null, xe), (0, Me.j)(ee, null, Ne, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ee => "direction" in ee,
            get: ee => ee.direction
          },
          metadata: ye
        }, null, xe), (0, Me.j)(ee, null, le, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "shadowMinZ" in ee,
            get: ee => ee.shadowMinZ
          },
          metadata: ye
        }, null, xe), (0, Me.j)(ee, null, se, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ee => "shadowMaxZ" in ee,
            get: ee => ee.shadowMaxZ
          },
          metadata: ye
        }, null, xe), ye && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: ye
        })
      })(), ee
    })();
    var se = Ne(43372),
      Qe = Ne(43137);
    let xe = (() => {
        var ee;
        let Pe, Ne, te, se, Qe, xe, Re, Le, me = le,
          he = [],
          ue = [],
          He = [],
          Xe = [],
          de = [],
          Ve = [],
          Fe = [],
          Se = [],
          Ze = [],
          je = [],
          Ke = [],
          ze = [],
          We = [];
        return ee = class extends me {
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
          constructor(ee, Pe, Ne, qe) {
            super(ee, Ne, qe), this._shadowFrustumSize = ((0, Me.l)(this, he), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Me.l)(this, ue, !0), this.autoCalcShadowZBounds = ((0, Me.l)(this, He), (0, Me.l)(this, Xe, !1)), this._orthoLeft = ((0, Me.l)(this, de), (0, Me.l)(this, Ve, Number.MAX_VALUE)), this._orthoRight = ((0, Me.l)(this, Fe), (0, Me.l)(this, Se, Number.MIN_VALUE)), this._orthoTop = ((0, Me.l)(this, Ze), (0, Me.l)(this, je, Number.MIN_VALUE)), this._orthoBottom = ((0, Me.l)(this, Ke), (0, Me.l)(this, ze, Number.MAX_VALUE)), (0, Me.l)(this, We), this.position = Pe.scale(-1), this.direction = Pe
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Ye.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ee, Pe, Ne) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ee) : this._setDefaultAutoExtendShadowProjectionMatrix(ee, Pe, Ne)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ee) {
            const Pe = this.W4().activeCamera;
            ye.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Pe ? Pe.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Pe ? Pe.maxZ : 1e4, ee, this.W4().IH().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ee, Pe, Ne) {
            const Me = this.W4().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ee = ye.q.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Me = Number.MAX_VALUE,
                qe = -Number.MAX_VALUE;
              for (let Ye = 0; Ye < Ne.length; Ye++) {
                const te = Ne[Ye];
                if (!te) continue;
                const le = te.o4().boundingBox;
                for (let Ne = 0; Ne < le.vectorsWorld.length; Ne++) ye.q.TransformCoordinatesToRef(le.vectorsWorld[Ne], Pe, ee), ee.x < this._orthoLeft && (this._orthoLeft = ee.x), ee.y < this._orthoBottom && (this._orthoBottom = ee.y), ee.x > this._orthoRight && (this._orthoRight = ee.x), ee.y > this._orthoTop && (this._orthoTop = ee.y), this.autoCalcShadowZBounds && (ee.z < Me && (Me = ee.z), ee.z > qe && (qe = ee.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Me, this._shadowMaxZ = qe)
            }
            const qe = this._orthoRight - this._orthoLeft,
              Ye = this._orthoTop - this._orthoBottom,
              te = void 0 !== this.shadowMinZ ? this.shadowMinZ : Me?.minZ || 0,
              le = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Me?.maxZ || 1e4,
              se = this.W4().IH().mC;
            ye.c.OrthoOffCenterLHToRef(this._orthoLeft - qe * this.shadowOrthoScale, this._orthoRight + qe * this.shadowOrthoScale, this._orthoBottom - Ye * this.shadowOrthoScale, this._orthoTop + Ye * this.shadowOrthoScale, se ? le : te, se ? te : le, ee, this.W4().IH().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ee, Pe) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Pe), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Pe), this)
          }
          transferToNodeMaterialEffect(ee, Pe) {
            return this.computeTransformedInformation() ? (ee.setFloat3(Pe, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ee.setFloat3(Pe, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ee) {
            const Pe = this._scene.IH();
            return !Pe.mC && Pe.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ee) {
            const Pe = this._scene.IH();
            return Pe.mC && Pe.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ee, Pe) {
            ee["DIRLIGHT" + Pe] = !0
          }
        }, (() => {
          const ye = "function" === typeof Symbol && Symbol.metadata ? Object.create(me[Symbol.metadata] ?? null) : void 0;
          Pe = [(0, qe.K)()], Ne = [(0, qe.K)()], te = [(0, qe.K)()], se = [(0, qe.K)()], Qe = [(0, qe.K)("orthoLeft")], xe = [(0, qe.K)("orthoRight")], Re = [(0, qe.K)("orthoTop")], Le = [(0, qe.K)("orthoBottom")], (0, Me.j)(ee, null, Pe, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ee => "shadowFrustumSize" in ee,
              get: ee => ee.shadowFrustumSize
            },
            metadata: ye
          }, null, he), (0, Me.j)(ee, null, Ne, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "shadowOrthoScale" in ee,
              get: ee => ee.shadowOrthoScale
            },
            metadata: ye
          }, null, he), (0, Me.j)(null, null, te, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoUpdateExtends" in ee,
              get: ee => ee.autoUpdateExtends,
              set: (ee, Pe) => {
                ee.autoUpdateExtends = Pe
              }
            },
            metadata: ye
          }, ue, He), (0, Me.j)(null, null, se, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoCalcShadowZBounds" in ee,
              get: ee => ee.autoCalcShadowZBounds,
              set: (ee, Pe) => {
                ee.autoCalcShadowZBounds = Pe
              }
            },
            metadata: ye
          }, Xe, de), (0, Me.j)(null, null, Qe, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoLeft" in ee,
              get: ee => ee._orthoLeft,
              set: (ee, Pe) => {
                ee._orthoLeft = Pe
              }
            },
            metadata: ye
          }, Ve, Fe), (0, Me.j)(null, null, xe, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoRight" in ee,
              get: ee => ee._orthoRight,
              set: (ee, Pe) => {
                ee._orthoRight = Pe
              }
            },
            metadata: ye
          }, Se, Ze), (0, Me.j)(null, null, Re, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoTop" in ee,
              get: ee => ee._orthoTop,
              set: (ee, Pe) => {
                ee._orthoTop = Pe
              }
            },
            metadata: ye
          }, je, Ke), (0, Me.j)(null, null, Le, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoBottom" in ee,
              get: ee => ee._orthoBottom,
              set: (ee, Pe) => {
                ee._orthoBottom = Pe
              }
            },
            metadata: ye
          }, ze, We), ye && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ye
          })
        })(), ee
      })(),
      Re = !1;
    Re || (Re = !0, se.b.AddNodeConstructor("Light_Type_1", ((ee, Pe) => () => new xe(ee, ye.q.Zero(), Pe))), (0, Qe.g)("BABYLON.DirectionalLight", xe))
  },
  65783: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(45456);
    class qe extends Me.g {
      constructor(ee, Pe, Ne, qe, ye) {
        let Ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          te = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          le = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          se = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Qe = arguments.length > 9 ? arguments[9] : void 0,
          xe = arguments.length > 10 ? arguments[10] : void 0,
          Re = arguments.length > 11 ? arguments[11] : void 0,
          Le = arguments.length > 12 ? arguments[12] : void 0;
        super(null, ye, !Ye, te, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Qe), this.format = qe, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== se || (le = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== se || (le = 1), this._texture = this._engine.createRawTexture(ee, Pe, Ne, qe, Ye, te, le, null, se, Qe ?? 0, xe ?? !1, Le), this.wrapU = Me.g.CLAMP_ADDRESSMODE, this.wrapV = Me.g.CLAMP_ADDRESSMODE, this._waitingForData = !!Re && !ee)
      }
      update(ee) {
        this.updateMipLevel(ee, 0)
      }
      updateMipLevel(ee, Pe) {
        this._getEngine().updateRawTexture(this._texture, ee, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Pe), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const ee = new qe(null, this.getSize().width, this.getSize().height, this.format, this.W4(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return ee._texture = this._texture, this._texture.incrementReferences(), ee
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(ee, Pe, Ne, Me) {
        return new qe(ee, Pe, Ne, 1, Me, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(ee, Pe, Ne, Me) {
        return new qe(ee, Pe, Ne, 2, Me, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(ee, Pe, Ne, Me) {
        return new qe(ee, Pe, Ne, 0, Me, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(ee, Pe, Ne, Me) {
        return new qe(ee, Pe, Ne, 4, Me, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(ee, Pe, Ne, Me) {
        return new qe(ee, Pe, Ne, 5, Me, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(ee, Pe, Ne, Me) {
        return new qe(ee, Pe, Ne, 5, Me, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(ee, Pe, Ne, ye) {
        let Ye = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          te = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          le = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Me.g.TRILINEAR_SAMPLINGMODE;
        return new qe(ee, Pe, Ne, 6, ye, Ye, te, le, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(ee, Pe, Ne, ye) {
        let Ye = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          te = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          le = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Me.g.TRILINEAR_SAMPLINGMODE;
        return new qe(ee, Pe, Ne, 6, ye, Ye, te, le, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  65820: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me.b
    });
    var Me = Ne(43564);
    (0, Me.c)()
  },
  65770: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me.e
    });
    var Me = Ne(43570);
    (0, Me.i)()
  },
  65780: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      e: () => ye,
      i: () => Ye,
      l: () => te
    });
    var Me = Ne(43184);
    class qe {
      constructor(ee, Pe, Ne) {
        this.gradient = ee, this.color1 = Pe, this.color2 = Ne
      }
      getColorToRef(ee) {
        this.color2 ? Me.f.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.hC(this.color1)
      }
    }
    class ye {
      constructor(ee, Pe) {
        this.gradient = ee, this.color = Pe
      }
    }
    class Ye {
      constructor(ee, Pe, Ne) {
        this.gradient = ee, this.factor1 = Pe, this.factor2 = Ne
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class te {
      static GetCurrentGradient(ee, Pe, Ne) {
        if (Pe[0].gradient > ee) return void Ne(Pe[0], Pe[0], 1);
        for (let qe = 0; qe < Pe.length - 1; qe++) {
          const Me = Pe[qe],
            ye = Pe[qe + 1];
          if (ee >= Me.gradient && ee <= ye.gradient) {
            return void Ne(Me, ye, (ee - Me.gradient) / (ye.gradient - Me.gradient))
          }
        }
        const Me = Pe.length - 1;
        Ne(Pe[Me], Pe[Me], 1)
      }
    }
  },
  65788: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye
    });
    var Me = Ne(43110),
      qe = Ne(43127),
      ye = Ne(43245);
    class Ye {
      constructor() {
        this.direction1 = new Me.q(0, 1, 0), this.direction2 = new Me.q(0, 1, 0), this.minEmitBox = new Me.q(-.5, -.5, -.5), this.maxEmitBox = new Me.q(.5, .5, .5)
      }
      startDirectionFunction(ee, Pe, Ne, ye) {
        const Ye = (0, qe.l)(this.direction1.x, this.direction2.x),
          te = (0, qe.l)(this.direction1.y, this.direction2.y),
          le = (0, qe.l)(this.direction1.z, this.direction2.z);
        if (ye) return Pe.x = Ye, Pe.y = te, void(Pe.z = le);
        Me.q.TransformNormalFromFloatsToRef(Ye, te, le, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, ye) {
        const Ye = (0, qe.l)(this.minEmitBox.x, this.maxEmitBox.x),
          te = (0, qe.l)(this.minEmitBox.y, this.maxEmitBox.y),
          le = (0, qe.l)(this.minEmitBox.z, this.maxEmitBox.z);
        if (ye) return Pe.x = Ye, Pe.y = te, void(Pe.z = le);
        Me.q.TransformCoordinatesFromFloatsToRef(Ye, te, le, ee, Pe)
      }
      clone() {
        const ee = new Ye;
        return ye.b.DeepCopy(this, ee), ee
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
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.wNe(), ee.direction2 = this.direction2.wNe(), ee.minEmitBox = this.minEmitBox.wNe(), ee.maxEmitBox = this.maxEmitBox.wNe(), ee
      }
      parse(ee) {
        Me.q.FromArrayToRef(ee.direction1, 0, this.direction1), Me.q.FromArrayToRef(ee.direction2, 0, this.direction2), Me.q.FromArrayToRef(ee.minEmitBox, 0, this.minEmitBox), Me.q.FromArrayToRef(ee.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  65773: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => fP
    });
    var Me = Ne(65780),
      qe = Ne(42938),
      ye = Ne(43110),
      Ye = Ne(43286),
      te = Ne(65783),
      le = Ne(42943),
      se = Ne(43421),
      Qe = Ne(43184),
      xe = Ne(65788),
      Re = Ne(43245),
      Le = Ne(43127);
    class me {
      constructor() {
        this.direction1 = new ye.q(0, 1, 0), this.direction2 = new ye.q(0, 1, 0)
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = (0, Le.l)(this.direction1.x, this.direction2.x),
          Ye = (0, Le.l)(this.direction1.y, this.direction2.y),
          te = (0, Le.l)(this.direction1.z, this.direction2.z);
        Me ? Pe.gNe(qe, Ye, te) : ye.q.TransformNormalFromFloatsToRef(qe, Ye, te, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, Me) {
        Me ? Pe.gNe(0, 0, 0) : ye.q.TransformCoordinatesFromFloatsToRef(0, 0, 0, ee, Pe)
      }
      clone() {
        const ee = new me;
        return Re.b.DeepCopy(this, ee), ee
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
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.wNe(), ee.direction2 = this.direction2.wNe(), ee
      }
      parse(ee) {
        ye.q.FromArrayToRef(ee.direction1, 0, this.direction1), ye.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class he {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ee, this.radiusRange = Pe, this.directionRandomizer = Ne
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = Ne.position.subtract(ee.getTranslation()).normalize(),
          Ye = (0, Le.l)(0, this.directionRandomizer),
          te = (0, Le.l)(0, this.directionRandomizer),
          le = (0, Le.l)(0, this.directionRandomizer);
        qe.x += Ye, qe.y += te, qe.z += le, qe.normalize(), Me ? Pe.hC(qe) : ye.q.TransformNormalFromFloatsToRef(qe.x, qe.y, qe.z, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, Me) {
        const qe = this.radius - (0, Le.l)(0, this.radius * this.radiusRange),
          Ye = (0, Le.l)(0, 1),
          te = (0, Le.l)(0, 2 * Math.PI),
          le = Math.acos(2 * Ye - 1),
          se = qe * Math.cos(te) * Math.sin(le),
          Qe = qe * Math.cos(le),
          xe = qe * Math.sin(te) * Math.sin(le);
        Me ? Pe.gNe(se, Math.abs(Qe), xe) : ye.q.TransformCoordinatesFromFloatsToRef(se, Math.abs(Qe), xe, ee, Pe)
      }
      clone() {
        const ee = new he(this.radius, this.directionRandomizer);
        return Re.b.DeepCopy(this, ee), ee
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
    class ue {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ee, this.radiusRange = Pe, this.directionRandomizer = Ne
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = Ne.position.subtract(ee.getTranslation()).normalize(),
          Ye = (0, Le.l)(0, this.directionRandomizer),
          te = (0, Le.l)(0, this.directionRandomizer),
          le = (0, Le.l)(0, this.directionRandomizer);
        qe.x += Ye, qe.y += te, qe.z += le, qe.normalize(), Me ? Pe.hC(qe) : ye.q.TransformNormalFromFloatsToRef(qe.x, qe.y, qe.z, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, Me) {
        const qe = this.radius - (0, Le.l)(0, this.radius * this.radiusRange),
          Ye = (0, Le.l)(0, 1),
          te = (0, Le.l)(0, 2 * Math.PI),
          le = Math.acos(2 * Ye - 1),
          se = qe * Math.cos(te) * Math.sin(le),
          Qe = qe * Math.cos(le),
          xe = qe * Math.sin(te) * Math.sin(le);
        Me ? Pe.gNe(se, Qe, xe) : ye.q.TransformCoordinatesFromFloatsToRef(se, Qe, xe, ee, Pe)
      }
      clone() {
        const ee = new ue(this.radius, this.directionRandomizer);
        return Re.b.DeepCopy(this, ee), ee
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
    class He extends ue {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ye.q(0, 1, 0),
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ye.q(0, 1, 0);
        super(ee), this.direction1 = Pe, this.direction2 = Ne
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = (0, Le.l)(this.direction1.x, this.direction2.x),
          Ye = (0, Le.l)(this.direction1.y, this.direction2.y),
          te = (0, Le.l)(this.direction1.z, this.direction2.z);
        Me ? Pe.gNe(qe, Ye, te) : ye.q.TransformNormalFromFloatsToRef(qe, Ye, te, ee, Pe)
      }
      clone() {
        const ee = new He(this.radius, this.direction1, this.direction2);
        return Re.b.DeepCopy(this, ee), ee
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
        return ee.direction1 = this.direction1.wNe(), ee.direction2 = this.direction2.wNe(), ee
      }
      parse(ee) {
        super.parse(ee), ye.q.FromArrayToRef(ee.direction1, 0, this.direction1), ye.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class Xe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ee, this.height = Pe, this.radiusRange = Ne, this.directionRandomizer = Me, this._tempVector = ye.q.Zero()
      }
      startDirectionFunction(ee, Pe, Ne, Me, qe) {
        Ne.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), ye.q.TransformNormalToRef(this._tempVector, qe, this._tempVector);
        const Ye = (0, Le.l)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let te = Math.atan2(this._tempVector.x, this._tempVector.z);
        te += (0, Le.l)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Ye, this._tempVector.x = Math.sin(te), this._tempVector.z = Math.cos(te), this._tempVector.normalize(), Me ? Pe.hC(this._tempVector) : ye.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, Me) {
        const qe = (0, Le.l)(-this.height / 2, this.height / 2),
          Ye = (0, Le.l)(0, 2 * Math.PI),
          te = (0, Le.l)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          le = Math.sqrt(te) * this.radius,
          se = le * Math.cos(Ye),
          Qe = le * Math.sin(Ye);
        Me ? Pe.gNe(se, qe, Qe) : ye.q.TransformCoordinatesFromFloatsToRef(se, qe, Qe, ee, Pe)
      }
      clone() {
        const ee = new Xe(this.radius, this.directionRandomizer);
        return Re.b.DeepCopy(this, ee), ee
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
    class de extends Xe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ye.q(0, 1, 0),
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ye.q(0, 1, 0);
        super(ee, Pe, Ne), this.direction1 = Me, this.direction2 = qe
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = (0, Le.l)(this.direction1.x, this.direction2.x),
          Ye = (0, Le.l)(this.direction1.y, this.direction2.y),
          te = (0, Le.l)(this.direction1.z, this.direction2.z);
        Me ? Pe.gNe(qe, Ye, te) : ye.q.TransformNormalFromFloatsToRef(qe, Ye, te, ee, Pe)
      }
      clone() {
        const ee = new de(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Re.b.DeepCopy(this, ee), ee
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
        return ee.direction1 = this.direction1.wNe(), ee.direction2 = this.direction2.wNe(), ee
      }
      parse(ee) {
        super.parse(ee), ye.q.FromArrayToRef(ee.direction1, 0, this.direction1), ye.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class Ve {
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
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = Ne, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Pe, this.radius = ee
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = Ne.position.subtract(ee.getTranslation()).normalize(),
          Ye = (0, Le.l)(0, this.directionRandomizer),
          te = (0, Le.l)(0, this.directionRandomizer),
          le = (0, Le.l)(0, this.directionRandomizer);
        qe.x += Ye, qe.y += te, qe.z += le, qe.normalize(), Me ? Pe.hC(qe) : ye.q.TransformNormalFromFloatsToRef(qe.x, qe.y, qe.z, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, Me) {
        const qe = (0, Le.l)(0, 2 * Math.PI);
        let Ye;
        this.emitFromSpawnPointOnly ? Ye = 1e-4 : (Ye = (0, Le.l)(0, this.heightRange), Ye = 1 - Ye * Ye);
        let te = this._radius - (0, Le.l)(0, this._radius * this.radiusRange);
        te *= Ye;
        const le = te * Math.sin(qe),
          se = te * Math.cos(qe),
          Qe = Ye * this._height;
        if (Me) return Pe.x = le, Pe.y = Qe, void(Pe.z = se);
        ye.q.TransformCoordinatesFromFloatsToRef(le, Qe, se, ee, Pe)
      }
      clone() {
        const ee = new Ve(this._radius, this._angle, this.directionRandomizer);
        return Re.b.DeepCopy(this, ee), ee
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
    class Fe extends Ve {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ye.q(0, 1, 0),
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ye.q(0, 1, 0);
        super(ee, Pe), this.direction1 = Ne, this.direction2 = Me
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = (0, Le.l)(this.direction1.x, this.direction2.x),
          Ye = (0, Le.l)(this.direction1.y, this.direction2.y),
          te = (0, Le.l)(this.direction1.z, this.direction2.z);
        Me ? Pe.gNe(qe, Ye, te) : ye.q.TransformNormalFromFloatsToRef(qe, Ye, te, ee, Pe)
      }
      clone() {
        const ee = new Fe(this.radius, this.angle, this.direction1, this.direction2);
        return Re.b.DeepCopy(this, ee), ee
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
        return ee.direction1 = this.direction1.wNe(), ee.direction2 = this.direction2.wNe(), ee
      }
      parse(ee) {
        super.parse(ee), ye.q.FromArrayToRef(ee.direction1, 0, this.direction1), ye.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class Se {
      get mesh() {
        return this._mesh
      }
      set mesh(ee) {
        this._mesh !== ee && (this._mesh = ee, ee ? (this._indices = ee.tqe(), this._positions = ee.getVerticesData(Ye.o.PositionKind), this._normals = ee.getVerticesData(Ye.o.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = ye.q.Zero(), this._mesh = null, this.direction1 = new ye.q(0, 1, 0), this.direction2 = new ye.q(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ee
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        if (this.useMeshNormalsForDirection && this._normals) return void ye.q.TransformNormalToRef(this._storedNormal, ee, Pe);
        const qe = (0, Le.l)(this.direction1.x, this.direction2.x),
          Ye = (0, Le.l)(this.direction1.y, this.direction2.y),
          te = (0, Le.l)(this.direction1.z, this.direction2.z);
        Me ? Pe.gNe(qe, Ye, te) : ye.q.TransformNormalFromFloatsToRef(qe, Ye, te, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, Me) {
        if (!this._indices || !this._positions) return;
        const qe = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Ye = Math.random(),
          te = Math.random() * (1 - Ye),
          le = 1 - Ye - te,
          se = this._indices[qe],
          Qe = this._indices[qe + 1],
          xe = this._indices[qe + 2],
          Re = ye.k.Cz[0],
          Le = ye.k.Cz[1],
          me = ye.k.Cz[2],
          he = ye.k.Cz[3];
        ye.q.FromArrayToRef(this._positions, 3 * se, Re), ye.q.FromArrayToRef(this._positions, 3 * Qe, Le), ye.q.FromArrayToRef(this._positions, 3 * xe, me), he.x = Ye * Re.x + te * Le.x + le * me.x, he.y = Ye * Re.y + te * Le.y + le * me.y, he.z = Ye * Re.z + te * Le.z + le * me.z, Me ? Pe.gNe(he.x, he.y, he.z) : ye.q.TransformCoordinatesFromFloatsToRef(he.x, he.y, he.z, ee, Pe), this.useMeshNormalsForDirection && this._normals && (ye.q.FromArrayToRef(this._normals, 3 * se, Re), ye.q.FromArrayToRef(this._normals, 3 * Qe, Le), ye.q.FromArrayToRef(this._normals, 3 * xe, me), this._storedNormal.x = Ye * Re.x + te * Le.x + le * me.x, this._storedNormal.y = Ye * Re.y + te * Le.y + le * me.y, this._storedNormal.z = Ye * Re.z + te * Le.z + le * me.z)
      }
      clone() {
        const ee = new Se(this.mesh);
        return Re.b.DeepCopy(this, ee), ee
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
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.wNe(), ee.direction2 = this.direction2.wNe(), ee.meshId = this.mesh?.id, ee.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ee
      }
      parse(ee, Pe) {
        ye.q.FromArrayToRef(ee.direction1, 0, this.direction1), ye.q.FromArrayToRef(ee.direction2, 0, this.direction2), ee.meshId && Pe && (this.mesh = Pe.getLastMeshById(ee.meshId)), this.useMeshNormalsForDirection = ee.useMeshNormalsForDirection
      }
    }
    class Ze {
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
        const Pe = this._attractors.indexOf(ee); - 1 !== Pe && this._attractors.splice(Pe, 1)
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
        this._useLogarithmicDepth = ee && this.W4().IH().getCaps().fragmentDepthSupported
      }
      W4() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ee) {
        switch (ee) {
          case Ze.BLENDMODE_MULTIPLYADD:
            return;
          case Ze.BLENDMODE_ADD:
            ee = 1;
            break;
          case Ze.BLENDMODE_ONEONE:
            ee = 6;
            break;
          case Ze.BLENDMODE_STANDARD:
            ee = 2;
            break;
          case Ze.BLENDMODE_MULTIPLY:
            ee = 4;
            break;
          case Ze.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(ee, Pe, Ne) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ee, Pe, Ne), this
      }
      removeEmitRateGradient(ee) {
        return this._removeFactorGradient(this._emitRateGradients, ee), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : ye.q.Zero()
      }
      set direction1(ee) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ee)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : ye.q.Zero()
      }
      set direction2(ee) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ee)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : ye.q.Zero()
      }
      set minEmitBox(ee) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ee)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : ye.q.Zero()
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
      _addFactorGradient(ee, Pe, Ne, qe) {
        const ye = new Me.i(Pe, Ne, qe);
        ee.push(ye), ee.sort(((ee, Pe) => ee.gradient < Pe.gradient ? -1 : ee.gradient > Pe.gradient ? 1 : 0))
      }
      _removeFactorGradient(ee, Pe) {
        if (!ee) return;
        let Ne = 0;
        for (const Me of ee) {
          if (Me.gradient === Pe) {
            ee.splice(Ne, 1);
            break
          }
          Ne++
        }
      }
      _removeGradientAndTexture(ee, Pe, Ne) {
        if (!Pe) return this;
        let Me = 0;
        for (const qe of Pe) {
          if (qe.gradient === ee) {
            Pe.splice(Me, 1);
            break
          }
          Me++
        }
        return Ne && Ne.dispose(), this
      }
      constructor(ee) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = ye.q.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new ye.q(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Ze.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new ye.o(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new ye.q(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = ye.q.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Qe.f(1, 1, 1, 1), this.color2 = new Qe.f(1, 1, 1, 1), this.colorDead = new Qe.f(0, 0, 0, 1), this.textureMask = new Qe.f(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new se.e, this.id = ee, this.name = ee
      }
      createPointEmitter(ee, Pe) {
        const Ne = function(ee, Pe) {
          const Ne = new me;
          return Ne.direction1 = ee, Ne.direction2 = Pe, Ne
        }(ee, Pe);
        return this.particleEmitterType = Ne, Ne
      }
      createHemisphericEmitter() {
        const ee = function() {
          return new he(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ee, ee
      }
      createSphereEmitter() {
        const ee = function() {
          return new ue(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ee, ee
      }
      createDirectedSphereEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ye.q(0, 1, 0),
            Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ye.q(0, 1, 0);
          return new He(ee, Pe, Ne)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ye.q(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ye.q(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createCylinderEmitter() {
        const ee = function() {
          return new Xe(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ee, ee
      }
      createDirectedCylinderEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ye.q(0, 1, 0),
            qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ye.q(0, 1, 0);
          return new de(ee, Pe, Ne, Me, qe)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ye.q(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ye.q(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createConeEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Ve(ee, Pe)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ee, ee
      }
      createDirectedConeEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ye.q(0, 1, 0),
            Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ye.q(0, 1, 0);
          return new Fe(ee, Pe, Ne, Me)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ye.q(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ye.q(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createBoxEmitter(ee, Pe, Ne, Me) {
        const qe = new xe.c;
        return this.particleEmitterType = qe, this.direction1 = ee, this.direction2 = Pe, this.minEmitBox = Ne, this.maxEmitBox = Me, qe
      }
      createMeshEmitter() {
        const ee = function() {
          return new Se(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ee, ee
      }
    }
    Ze.BLENDMODE_ONEONE = 0, Ze.BLENDMODE_STANDARD = 1, Ze.BLENDMODE_ADD = 2, Ze.BLENDMODE_MULTIPLY = 3, Ze.BLENDMODE_MULTIPLYADD = 4, Ze.BLENDMODE_SUBTRACT = -1;
    class je {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Qe.f(0, 0, 0, 0), this.currentColor2 = new Qe.f(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = ye.q.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Ke {
      constructor(ee) {
        this.particleSystem = ee, this.position = ye.q.Zero(), this.direction = ye.q.Zero(), this.color = new Qe.f(0, 0, 0, 0), this.colorStep = new Qe.f(0, 0, 0, 0), this.initialColor = new Qe.f(0, 0, 0, 0), this.colorDead = new Qe.f(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new ye.o(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new je, this.id = Ke._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ee = this.age,
          Pe = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Pe ? (Pe = 1, ee = this._properties.randomCellOffset) : ee += this._properties.randomCellOffset);
        const Ne = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Me;
        Me = this._properties.initialSpriteCellLoop ? (0, Le.d)(ee * Pe % this.lifeTime / this.lifeTime) : (0, Le.d)(ee * Pe / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Me * Ne | 0
      }
      _inheritParticleInfoToSubEmitter(ee) {
        if (ee.particleSystem.emitter.position) {
          const Pe = ee.particleSystem.emitter;
          if (Pe.position.hC(this.position), ee.inheritDirection) {
            const ee = ye.k.Cz[0];
            this.direction.normalizeToRef(ee), Pe.setDirection(ee, 0, Math.PI / 2)
          }
        } else {
          ee.particleSystem.emitter.hC(this.position)
        }
        this.direction.scaleToRef(ee.inheritedVelocityAmount / 2, ye.k.Cz[0]), ee.particleSystem._inheritedVelocityOffset.hC(ye.k.Cz[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ee of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ee)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Ke._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ee) {
        ee.position.hC(this.position), this._properties.initialDirection ? ee._properties.initialDirection ? ee._properties.initialDirection.hC(this._properties.initialDirection) : ee._properties.initialDirection = this._properties.initialDirection.clone() : ee._properties.initialDirection = null, ee.direction.hC(this.direction), this._properties.localPosition && (ee._properties.localPosition ? ee._properties.localPosition.hC(this._properties.localPosition) : ee._properties.localPosition = this._properties.localPosition.clone()), ee.color.hC(this.color), ee.colorStep.hC(this.colorStep), ee.initialColor.hC(this.initialColor), ee.colorDead.hC(this.colorDead), ee.lifeTime = this.lifeTime, ee.age = this.age, ee._properties.randomCellOffset = this._properties.randomCellOffset, ee.size = this.size, ee.scale.hC(this.scale), ee.angle = this.angle, ee.angularSpeed = this.angularSpeed, ee.particleSystem = this.particleSystem, ee.cellIndex = this.cellIndex, ee.id = this.id, ee._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ee._properties.currentColorGradient = this._properties.currentColorGradient, ee._properties.currentColor1.hC(this._properties.currentColor1), ee._properties.currentColor2.hC(this._properties.currentColor2)), this._properties.currentSizeGradient && (ee._properties.currentSizeGradient = this._properties.currentSizeGradient, ee._properties.currentSize1 = this._properties.currentSize1, ee._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ee._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ee._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ee._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ee._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ee._properties.currentVelocity1 = this._properties.currentVelocity1, ee._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ee._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ee._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ee._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ee._properties.currentDragGradient = this._properties.currentDragGradient, ee._properties.currentDrag1 = this._properties.currentDrag1, ee._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ee._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ee._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ee._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ee.remapData && this.remapData ? ee.remapData.hC(this.remapData) : ee.remapData = new ye.r(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2 ? (ee._properties.randomNoiseCoordinates1.hC(this._properties.randomNoiseCoordinates1), ee._properties.randomNoiseCoordinates2.hC(this._properties.randomNoiseCoordinates2)) : (ee._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ee._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ee.metadata = this.metadata
      }
    }
    Ke._Count = 0;
    var ze = Ne(44612);
    class We {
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
      constructor(ee, Pe, Ne, Me) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Pe, this.lR = ee, this._scene = Ne, this._host = Me, this._activeTargets = [], Pe._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            Gy: this._getCorrectLoopMode()
          }, this._animation.dataType === ze.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = ye.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ee = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ee)
        }
        if (this.lR instanceof Array) {
          let ee = 0;
          for (const Pe of this.lR) this._preparePath(Pe, ee), this._getOriginalValues(ee), ee++;
          this._targetIsArray = !0
        } else this._preparePath(this.lR), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const qe = Pe.getEvents();
        if (qe && qe.length > 0)
          for (const ye of qe) this._events.push(ye._clone());
        this._enableBlending = ee && ee.animationPropertiesOverride ? ee.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ne = this._animation.targetPropertyPath;
        if (Ne.length > 1) {
          let Me = ee;
          for (let ee = 0; ee < Ne.length - 1; ee++) {
            const Pe = Ne[ee];
            if (Me = Me[Pe], void 0 === Me) throw new Error(`Invalid property (${Pe}) in property path (${Ne.join(".")})`)
          }
          this._targetPath = Ne[Ne.length - 1], this._activeTargets[Pe] = Me
        } else this._targetPath = Ne[0], this._activeTargets[Pe] = ee;
        if (void 0 === this._activeTargets[Pe][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Ne.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.lR instanceof Array) {
            let ee = 0;
            for (const Pe of this.lR) void 0 !== this._originalValue[ee] && this._setValue(Pe, this._activeTargets[ee], this._originalValue[ee], -1, ee), ee++
          } else void 0 !== this._originalValue[0] && this._setValue(this.lR, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(ee, Pe) {
        if (this._targetIsArray)
          for (let Ne = 0; Ne < this.lR.length; Ne++) {
            const Me = this.lR[Ne];
            this._setValue(Me, this._activeTargets[Ne], ee, Pe, Ne)
          } else this._setValue(this.lR, this._directTarget, ee, Pe, 0)
      }
      _getOriginalValues() {
        let ee, Pe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Ne = this._activeTargets[Pe];
        if (ze.c.InheritOriginalValueFromActiveAnimations) {
          const ee = this._scene._activeAnimatables;
          for (let Me = 0; Me < ee.length; Me++) {
            const qe = ee[Me]._runtimeAnimations;
            for (let ee = 0; ee < qe.length; ee++) {
              const Me = qe[ee];
              if (Me !== this && Me._targetPath === this._targetPath)
                for (let ee = 0; ee < Me._activeTargets.length; ee++)
                  if (Me._activeTargets[ee] === Ne && void 0 !== Me._originalValue[ee]) return void(Me._originalValue[ee] && Me._originalValue[ee].clone ? this._originalValue[Pe] = Me._originalValue[ee].clone() : this._originalValue[Pe] = Me._originalValue[ee])
            }
          }
        }
        ee = Ne.getLocalMatrix && "_matrix" === this._targetPath ? Ne.getLocalMatrix() : Ne[this._targetPath], ee && ee.clone ? this._originalValue[Pe] = ee.clone() : this._originalValue[Pe] = ee
      }
      _registerTargetForLateAnimationBinding(ee, Pe) {
        const Ne = ee.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(Ne), Ne._lateAnimationHolders || (Ne._lateAnimationHolders = {}), Ne._lateAnimationHolders[ee.targetPath] || (Ne._lateAnimationHolders[ee.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Pe
        }), ee.isAdditive ? (Ne._lateAnimationHolders[ee.targetPath].additiveAnimations.push(ee), Ne._lateAnimationHolders[ee.targetPath].totalAdditiveWeight += ee.weight) : (Ne._lateAnimationHolders[ee.targetPath].animations.push(ee), Ne._lateAnimationHolders[ee.targetPath].totalWeight += ee.weight)
      }
      _setValue(ee, Pe, Ne, Me, qe) {
        const Ye = this._scene._animationWrites,
          te = this._scene._animationWriteCount++;
        let le = Ye[te];
        if (le || (le = Ye[te] = {
            runtimeAnimation: this,
            target: ee,
            weight: Me,
            additive: !1,
            blendingFactor: 1,
            FL: !1
          }), le.runtimeAnimation = this, le.target = ee, le.weight = Me, le.additive = this.isAdditive, le.FL = !1, this._currentActiveTarget = Pe, this._weight = Me, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ee = Pe[this._targetPath];
            ee.clone ? this._originalBlendValue = ee.clone() : this._originalBlendValue = ee
          }
          this._originalBlendValue.m ? ze.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? ye.c.DecomposeLerpToRef(this._originalBlendValue, Ne, this._blendingFactor, this._currentValue) : this._currentValue = ye.c.DecomposeLerp(this._originalBlendValue, Ne, this._blendingFactor) : this._currentValue ? ye.c.LerpToRef(this._originalBlendValue, Ne, this._blendingFactor, this._currentValue) : this._currentValue = ye.c.Lerp(this._originalBlendValue, Ne, this._blendingFactor) : this._currentValue = ze.c._UniversalLerp(this._originalBlendValue, Ne, this._blendingFactor);
          const Me = ee && ee.animationPropertiesOverride ? ee.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          le.blendingFactor = this._blendingFactor, this._blendingFactor += Me
        } else le.blendingFactor = 1, this._currentValue ? this._currentValue.hC ? this._currentValue.hC(Ne) : this._currentValue = Ne : this._currentValue = Ne?.clone ? Ne.clone() : Ne; - 1 !== Me ? this._registerTargetForLateAnimationBinding(this, this._originalValue[qe]) : this._animationState.Gy === ze.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[qe], Pe[this._targetPath]) : Pe[this._targetPath] = this._originalValue[qe] + this._currentValue : Pe[this._targetPath] = this._currentValue, ee.Nqe && ee.Nqe(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.lR && this.lR.animationPropertiesOverride) {
          return "MorphTarget" === this.lR.getClassName?.() && null == this.lR._animationPropertiesOverride ? this._animation.Gy : this.lR.animationPropertiesOverride.Gy
        }
        return this._animation.Gy
      }
      goToFrame(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const Ne = this._animation.getKeys();
        ee < Ne[0].frame ? ee = Ne[0].frame : ee > Ne[Ne.length - 1].frame && (ee = Ne[Ne.length - 1].frame);
        const Me = this._events;
        if (Me.length)
          for (let ye = 0; ye < Me.length; ye++) Me[ye].onlyOnce || (Me[ye].isDone = Me[ye].frame < ee);
        this._currentFrame = ee;
        const qe = this._animation._interpolate(ee, this._animationState);
        this.setValue(qe, Pe)
      }
      _prepareForSpeedRatioChange(ee) {
        const Pe = this._previousElapsedTime * (this._animation.framePerSecond * ee) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Pe
      }
      animate(ee, Pe, Ne, Me, qe) {
        let ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Ye = this._animation,
          te = Ye.targetPropertyPath;
        if (!te || te.length < 1) return this._stopped = !0, !1;
        let le, se = !0;
        const Qe = this._events;
        let xe;
        if (this._coreRuntimeAnimation) xe = Ne - Pe, le = this._coreRuntimeAnimation.currentFrame, this._currentFrame = le, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let ye;
          (Pe < this._minFrame || Pe > this._maxFrame) && (Pe = this._minFrame), (Ne < this._minFrame || Ne > this._maxFrame) && (Ne = this._maxFrame), xe = Ne - Pe;
          let te = ee * (Ye.framePerSecond * qe) / 1e3 + this._absoluteFrameOffset,
            Re = 0,
            Le = !1;
          const me = Me && this._animationState.Gy === ze.c.ANIMATIONLOOPMODE_YOYO;
          if (me) {
            const ee = (te - Pe) / xe,
              Ne = Math.sin(ee * Math.PI);
            te = Math.abs(Ne) * xe + Pe;
            const Me = Ne >= 0 ? 1 : -1;
            this._yoyoDirection !== Me && (Le = !0), this._yoyoDirection = Me
          }
          if (this._previousElapsedTime = ee, this._previousAbsoluteFrame = te, !Me && Ne >= Pe && (te >= xe && qe > 0 || te <= 0 && qe < 0)) se = !1, Re = Ye.evaluate(Ne);
          else if (!Me && Pe >= Ne && (te <= xe && qe < 0 || te >= 0 && qe > 0)) se = !1, Re = Ye.evaluate(Pe);
          else if (this._animationState.Gy !== ze.c.ANIMATIONLOOPMODE_CYCLE) {
            const ee = Ne.toString() + Pe.toString();
            if (!this._offsetsCache[ee]) {
              this._animationState.repeatCount = 0, this._animationState.Gy = ze.c.ANIMATIONLOOPMODE_CYCLE;
              const Me = Ye._interpolate(Pe, this._animationState),
                qe = Ye._interpolate(Ne, this._animationState);
              switch (this._animationState.Gy = this._getCorrectLoopMode(), Ye.dataType) {
                case ze.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ee] = qe - Me;
                  break;
                case ze.c.ANIMATIONTYPE_QUATERNION:
                case ze.c.ANIMATIONTYPE_VECTOR3:
                case ze.c.ANIMATIONTYPE_VECTOR2:
                case ze.c.ANIMATIONTYPE_SIZE:
                case ze.c.ANIMATIONTYPE_COLOR3:
                case ze.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ee] = qe.subtract(Me)
              }
              this._highLimitsCache[ee] = qe
            }
            Re = this._highLimitsCache[ee], ye = this._offsetsCache[ee]
          }
          if (void 0 === ye) switch (Ye.dataType) {
            case ze.c.ANIMATIONTYPE_FLOAT:
              ye = 0;
              break;
            case ze.c.ANIMATIONTYPE_QUATERNION:
              ye = ze.g;
              break;
            case ze.c.ANIMATIONTYPE_VECTOR3:
              ye = ze.l;
              break;
            case ze.c.ANIMATIONTYPE_VECTOR2:
              ye = ze.j;
              break;
            case ze.c.ANIMATIONTYPE_SIZE:
              ye = ze.h;
              break;
            case ze.c.ANIMATIONTYPE_COLOR3:
              ye = ze.d;
              break;
            case ze.c.ANIMATIONTYPE_COLOR4:
              ye = ze.e
          }
          const he = this._host ? this._host.syncRoot : null;
          let ue, He = this._playbackFrames,
            Xe = !1;
          if (he) {
            const ee = he.toFrame - he.fromFrame,
              Ne = he.masterFrame,
              Me = (Ne - he.fromFrame) / ee;
            le = Pe + xe * Me;
            const qe = he.getAnimations()[0];
            if (qe && 0 !== ee) {
              const ee = xe * Me,
                Pe = qe._playbackTo - qe._playbackFrom;
              if (0 !== Pe && qe._playbackFrom <= he.fromFrame && qe._playbackTo >= he.toFrame) {
                He = xe * Math.round((qe._playbackFrames - (qe._currentFrame - qe._playbackFrom)) / Pe) + ee
              } else Xe = (Ne - this._playbackSyncMasterFrame) * (qe._playbackFrames - this._playbackSyncMasterPlayed) < 0, He = ee;
              Xe = Xe || qe._playbackJumped, this._playbackSyncMasterPlayed = qe._playbackFrames, this._playbackSyncMasterFrame = Ne
            }
          } else le = te > 0 && Pe > Ne || te < 0 && Pe < Ne ? se && 0 !== xe ? Ne + te % xe : Pe : se && 0 !== xe ? Pe + te % xe : Ne;
          if (!me && (qe > 0 && this.currentFrame > le || qe < 0 && this.currentFrame < le) || me && Le) {
            this._onLoop();
            for (let ee = 0; ee < Qe.length; ee++) Qe[ee].onlyOnce || (Qe[ee].isDone = !1);
            this._animationState.key = qe > 0 ? 0 : Ye.getKeys().length - 1
          }
          if (this._currentFrame = le, this._animationState.repeatCount = 0 === xe ? 0 : te / xe | 0, this._animationState.highLimitValue = Re, this._animationState.offsetValue = ye, this._playbackFrom = Pe, this._playbackTo = Ne, this._playbackJumped = Xe, this._playbackSyncRoot = he, he) ue = He;
          else if (se) ue = me ? le === Pe && te === Ne ? xe : le - Pe : te;
          else {
            const ee = 0 !== xe ? Math.floor(this._playbackFrames / xe) : 0;
            ue = (le === Ne ? ee + 1 : ee) * xe
          }
          this._playbackFrames = ue, this._playbackProgress = this._animationState.Gy === ze.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? xe : ue
        }
        const Re = Ye._interpolate(le, this._animationState);
        if (this.setValue(Re, ye), Qe.length)
          for (let Le = 0; Le < Qe.length; Le++)
            if (xe >= 0 && le >= Qe[Le].frame && Qe[Le].frame >= Pe || xe < 0 && le <= Qe[Le].frame && Qe[Le].frame <= Pe) {
              const ee = Qe[Le];
              ee.isDone || (ee.onlyOnce && (Qe.splice(Le, 1), Le--), ee.isDone = !0, ee.action(le))
            } return se || (this._stopped = !0), se
      }
    }
    var ke = Ne(43031);
    class De {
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
        for (let Pe = 0; Pe < this._runtimeAnimations.length; Pe++) {
          this._runtimeAnimations[Pe]._prepareForSpeedRatioChange(ee)
        }
        this._speedRatio = ee, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          te = arguments.length > 6 ? arguments[6] : void 0,
          le = arguments.length > 7 ? arguments[7] : void 0,
          se = arguments.length > 8 ? arguments[8] : void 0,
          Qe = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          xe = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Pe, this.fromFrame = Ne, this.toFrame = Me, this.loopAnimation = ye, this.onAnimationEnd = te, this.onAnimationLoop = se, this.isAdditive = Qe, this.playOrder = xe, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.YR = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new qe.b, this.onAnimationLoopObservable = new qe.b, this._scene = ee, le && this.appendAnimations(Pe, le), this._speedRatio = Ye, ee._activeAnimatables.push(this)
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
      appendAnimations(ee, Pe) {
        for (let Ne = 0; Ne < Pe.length; Ne++) {
          const Me = Pe[Ne],
            qe = new We(ee, Me, this._scene, this);
          qe._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(qe)
        }
      }
      getAnimationByTargetProperty(ee) {
        const Pe = this._runtimeAnimations;
        for (let Ne = 0; Ne < Pe.length; Ne++)
          if (Pe[Ne].animation.targetProperty === ee) return Pe[Ne].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ee) {
        const Pe = this._runtimeAnimations;
        for (let Ne = 0; Ne < Pe.length; Ne++)
          if (Pe[Ne].animation.targetProperty === ee) return Pe[Ne];
        return null
      }
      reset() {
        const ee = this._runtimeAnimations;
        for (let Pe = 0; Pe < ee.length; Pe++) ee[Pe].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ee) {
        const Pe = this._runtimeAnimations;
        for (let Ne = 0; Ne < Pe.length; Ne++) Pe[Ne].animation.enableBlending = !0, Pe[Ne].animation.blendingSpeed = ee
      }
      disableBlending() {
        const ee = this._runtimeAnimations;
        for (let Pe = 0; Pe < ee.length; Pe++) ee[Pe].animation.enableBlending = !1
      }
      goToFrame(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ne = this._runtimeAnimations;
        if (Ne[0]) {
          const Pe = Ne[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? Ne[0].currentFrame;
          const Me = 0 === this.speedRatio ? 0 : (ee - this._frameToSyncFromJump) / Pe * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Me
        }
        for (let Me = 0; Me < Ne.length; Me++) Ne[Me].goToFrame(ee, Pe ? this._weight : -1);
        this._goToFrame = ee
      }
      get paused() {
        return this.YR
      }
      pause() {
        this.YR || (this.YR = !0)
      }
      restart() {
        this.YR = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ee || Pe) {
          const qe = this._scene._activeAnimatables.indexOf(this);
          if (qe > -1) {
            const ye = this._runtimeAnimations;
            for (let Ne = ye.length - 1; Ne >= 0; Ne--) {
              const Me = ye[Ne];
              ee && Me.animation.name != ee || (Pe && !Pe(Me.target) || (Me.dispose(), ye.splice(Ne, 1)))
            }
            0 == ye.length && (Ne || this._scene._activeAnimatables.splice(qe, 1), Me || this._raiseOnAnimationEnd())
          }
        } else {
          const ee = this._scene._activeAnimatables.indexOf(this);
          if (ee > -1) {
            Ne || this._scene._activeAnimatables.splice(ee, 1);
            const Pe = this._runtimeAnimations;
            for (let ee = 0; ee < Pe.length; ee++) Pe[ee].dispose();
            this._runtimeAnimations.length = 0, Me || this._raiseOnAnimationEnd()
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
        if (this.YR) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ee), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ee, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ee - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !De.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Pe = !1;
        const Ne = this._runtimeAnimations;
        let Me;
        for (Me = 0; Me < Ne.length; Me++) {
          const qe = Ne[Me].animate(ee - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Pe = Pe || qe
        }
        if (this.animationStarted = Pe, !Pe) {
          if (this.disposeOnEnd)
            for (Me = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Me, 1), Me = 0; Me < Ne.length; Me++) Ne[Me].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Pe
      }
    }

    function Je(ee) {
      if (0 === ee.totalWeight && 0 === ee.totalAdditiveWeight) return ee.originalValue;
      let Pe = 1;
      const Ne = ye.k.Cz[0],
        Me = ye.k.Cz[1],
        qe = ye.k.Quaternion[0];
      let Ye = 0;
      const te = ee.animations[0],
        le = ee.originalValue;
      let se, Qe = !1;
      if (ee.totalWeight < 1) se = 1 - ee.totalWeight, le.decompose(Me, qe, Ne);
      else {
        if (Ye = 1, Pe = ee.totalWeight, se = te.weight / Pe, 1 == se) {
          if (!ee.totalAdditiveWeight) return te.currentValue;
          Qe = !0
        }
        te.currentValue.decompose(Me, qe, Ne)
      }
      if (!Qe) {
        Me.scaleInPlace(se), Ne.scaleInPlace(se), qe.scaleInPlace(se);
        for (let te = Ye; te < ee.animations.length; te++) {
          const Ye = ee.animations[te];
          if (0 === Ye.weight) continue;
          se = Ye.weight / Pe;
          const le = ye.k.Cz[2],
            Qe = ye.k.Cz[3],
            xe = ye.k.Quaternion[1];
          Ye.currentValue.decompose(Qe, xe, le), Qe.scaleAndAddToRef(se, Me), xe.scaleAndAddToRef(ye.g.Dot(qe, xe) > 0 ? se : -se, qe), le.scaleAndAddToRef(se, Ne)
        }
        qe.normalize()
      }
      for (let Re = 0; Re < ee.additiveAnimations.length; Re++) {
        const Pe = ee.additiveAnimations[Re];
        if (0 === Pe.weight) continue;
        const Ye = ye.k.Cz[2],
          te = ye.k.Cz[3],
          le = ye.k.Quaternion[1];
        Pe.currentValue.decompose(te, le, Ye), te.multiplyToRef(Me, te), ye.q.LerpToRef(Me, te, Pe.weight, Me), qe.multiplyToRef(le, le), ye.g.SlerpToRef(qe, le, Pe.weight, qe), Ye.scaleAndAddToRef(Pe.weight, Ne)
      }
      const xe = te ? te._animationState.workValue : ye.k.Matrix[0].clone();
      return ye.c.ComposeToRef(Me, qe, Ne, xe), xe
    }

    function ve(ee, Pe) {
      if (0 === ee.totalWeight && 0 === ee.totalAdditiveWeight) return Pe;
      const Ne = ee.animations[0],
        Me = ee.originalValue;
      let qe = Pe;
      if (0 === ee.totalWeight && ee.totalAdditiveWeight > 0) qe.hC(Me);
      else if (1 === ee.animations.length) {
        if (ye.g.SlerpToRef(Me, Ne.currentValue, Math.min(1, ee.totalWeight), qe), 0 === ee.totalAdditiveWeight) return qe
      } else if (ee.animations.length > 1) {
        let Ne, Ye, te = 1;
        if (ee.totalWeight < 1) {
          const Pe = 1 - ee.totalWeight;
          Ne = [], Ye = [], Ne.push(Me), Ye.push(Pe)
        } else {
          if (2 === ee.animations.length && (ye.g.SlerpToRef(ee.animations[0].currentValue, ee.animations[1].currentValue, ee.animations[1].weight / ee.totalWeight, Pe), 0 === ee.totalAdditiveWeight)) return Pe;
          Ne = [], Ye = [], te = ee.totalWeight
        }
        for (let Pe = 0; Pe < ee.animations.length; Pe++) {
          const Me = ee.animations[Pe];
          Ne.push(Me.currentValue), Ye.push(Me.weight / te)
        }
        let le = 0;
        for (let ee = 0; ee < Ne.length;) ee ? (le += Ye[ee], ye.g.SlerpToRef(qe, Ne[ee], Ye[ee] / le, qe), ee++) : (ye.g.SlerpToRef(Ne[ee], Ne[ee + 1], Ye[ee + 1] / (Ye[ee] + Ye[ee + 1]), Pe), qe = Pe, le = Ye[ee] + Ye[ee + 1], ee += 2)
      }
      for (let Ye = 0; Ye < ee.additiveAnimations.length; Ye++) {
        const Pe = ee.additiveAnimations[Ye];
        0 !== Pe.weight && (qe.multiplyToRef(Pe.currentValue, ye.k.Quaternion[0]), ye.g.SlerpToRef(qe, ye.k.Quaternion[0], Pe.weight, qe))
      }
      return qe
    }

    function pe(ee, Pe) {
      Pe && (Pe.prototype.copyAnimationRange = function(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new ze.c(this.name, "_matrix", ee.animations[0].framePerSecond, ze.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const ye = ee.animations[0].getRange(Pe);
        if (!ye) return !1;
        const Ye = ye.from,
          te = ye.to,
          le = ee.animations[0].getKeys(),
          se = ee.length,
          Qe = ee.getParent(),
          xe = this.getParent(),
          Re = Me && Qe && se && this.length && se !== this.length,
          Le = Re && xe && Qe ? xe.length / Qe.length : 1,
          me = Me && !xe && qe && (1 !== qe.x || 1 !== qe.y || 1 !== qe.z),
          he = this.animations[0].getKeys();
        let ue, He, Xe;
        for (let de = 0, Ve = le.length; de < Ve; de++) ue = le[de], ue.frame >= Ye && ue.frame <= te && (Me ? (Xe = ue.value.clone(), Re ? (He = Xe.getTranslation(), Xe.setTranslation(He.scaleInPlace(Le))) : me && qe ? (He = Xe.getTranslation(), Xe.setTranslation(He.multiplyInPlace(qe))) : Xe = ue.value) : Xe = ue.value, he.push({
          frame: ue.frame + Ne,
          value: Xe
        }));
        return this.animations[0].createRange(Pe, Ye + Ne, te + Ne), !0
      }), ee && (ee.prototype._animate = function(ee) {
        const Pe = this._animationWrites,
          Ne = this._animationWriteCount;
        let Me = 0;
        for (let ye = this._animationStepWriteCount; ye < Ne; ye++) {
          const ee = Pe[ye];
          ee.FL && -1 === ee.weight || (ee.FL = !0, Pe[ye] = Pe[Me], Pe[Me] = ee, Me++)
        }
        for (let ye = Me; ye < Ne; ye++) {
          const ee = Pe[ye];
          ee.runtimeAnimation = null, ee.target = null
        }
        if (this._animationWriteCount = Me, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const qe = ke.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = qe
        }
        this.deltaTime = void 0 !== ee ? ee : this.useConstantAnimationDeltaTime ? 16 : (qe - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = qe;
        const Ye = this._activeAnimatables;
        if (0 === Ye.length) return;
        this._animationTime += this.deltaTime;
        const te = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let ye = 0; ye < Ye.length; ye++) {
          const ee = Ye[ye];
          !ee._animate(te) && ee.disposeOnEnd && ye--
        }! function(ee) {
          if (ee._registeredForLateAnimationBindings.length) {
            for (let Pe = 0; Pe < ee._registeredForLateAnimationBindings.length; Pe++) {
              const Ne = ee._registeredForLateAnimationBindings.data[Pe];
              for (const ee in Ne._lateAnimationHolders) {
                const Pe = Ne._lateAnimationHolders[ee],
                  Me = Pe.animations[0],
                  qe = Pe.originalValue;
                if (void 0 === qe || null === qe) continue;
                const Ye = ze.c.AllowMatrixDecomposeForInterpolation && qe.m;
                let te = Ne[ee];
                if (Ye) te = Je(Pe);
                else if (void 0 !== qe.w) te = ve(Pe, te || ye.g.Identity());
                else {
                  let ee = 0,
                    Ne = 1;
                  const ye = Me && Me._animationState.Gy === ze.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Pe.totalWeight < 1) te = ye ? qe.clone ? qe.clone() : qe : Me && qe.scale ? qe.scale(1 - Pe.totalWeight) : Me ? qe * (1 - Pe.totalWeight) : qe.clone ? qe.clone() : qe;
                  else if (Me) {
                    Ne = Pe.totalWeight;
                    const Ye = Me.weight / Ne;
                    te = 1 !== Ye ? Me.currentValue.scale ? Me.currentValue.scale(Ye) : Me.currentValue * Ye : (Pe.animations.length > 1 || Pe.additiveAnimations.length > 0) && Me.currentValue.clone ? Me.currentValue.clone() : Me.currentValue, ye && (te.addToRef ? te.addToRef(qe, te) : te += qe), ee = 1
                  }
                  for (let Me = ee; Me < Pe.animations.length; Me++) {
                    const ee = Pe.animations[Me],
                      qe = ee.weight / Ne;
                    qe && (ee.currentValue.scaleAndAddToRef ? ee.currentValue.scaleAndAddToRef(qe, te) : te += ee.currentValue * qe)
                  }
                  for (let Me = 0; Me < Pe.additiveAnimations.length; Me++) {
                    const ee = Pe.additiveAnimations[Me],
                      Ne = ee.weight;
                    Ne && (ee.currentValue.scaleAndAddToRef ? ee.currentValue.scaleAndAddToRef(Ne, te) : te += ee.currentValue * Ne)
                  }
                }
                Ne[ee] = te
              }
              Ne._lateAnimationHolders = {}
            }
            ee._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ee.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ee, Pe) => ee.playOrder - Pe.playOrder))
      }, ee.prototype.beginWeightedAnimation = function(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          qe = arguments.length > 4 ? arguments[4] : void 0,
          ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ye = arguments.length > 6 ? arguments[6] : void 0,
          te = arguments.length > 7 ? arguments[7] : void 0,
          le = arguments.length > 8 ? arguments[8] : void 0,
          se = arguments.length > 9 ? arguments[9] : void 0,
          Qe = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const xe = this.beginAnimation(ee, Pe, Ne, qe, ye, Ye, te, !1, le, se, Qe);
        return xe.weight = Me, xe
      }, ee.prototype.beginAnimation = function(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          ye = arguments.length > 5 ? arguments[5] : void 0,
          Ye = arguments.length > 6 ? arguments[6] : void 0,
          te = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          le = arguments.length > 8 ? arguments[8] : void 0,
          se = arguments.length > 9 ? arguments[9] : void 0,
          Qe = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (qe < 0) {
          const ee = Pe;
          Pe = Ne, Ne = ee, qe = -qe
        }
        Pe > Ne && (qe = -qe), te && this.stopAnimation(ee, void 0, le), Ye || (Ye = new De(this, ee, Pe, Ne, Me, qe, ye, void 0, se, Qe));
        const xe = !le || le(ee);
        if (ee.animations && xe && Ye.appendAnimations(ee, ee.animations), ee.getAnimatables) {
          const Qe = ee.getAnimatables();
          for (let ee = 0; ee < Qe.length; ee++) this.beginAnimation(Qe[ee], Pe, Ne, Me, qe, ye, Ye, te, le, se)
        }
        return Ye.reset(), Ye
      }, ee.prototype.beginHierarchyAnimation = function(ee, Pe, Ne, Me, qe) {
        let ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ye = arguments.length > 6 ? arguments[6] : void 0,
          te = arguments.length > 7 ? arguments[7] : void 0,
          le = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          se = arguments.length > 9 ? arguments[9] : void 0,
          Qe = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const xe = ee.getDescendants(Pe),
          Re = [];
        Re.push(this.beginAnimation(ee, Ne, Me, qe, ye, Ye, te, le, se, void 0, Qe));
        for (const Le of xe) Re.push(this.beginAnimation(Le, Ne, Me, qe, ye, Ye, te, le, se, void 0, Qe));
        return Re
      }, ee.prototype.beginDirectAnimation = function(ee, Pe, Ne, Me, qe) {
        let ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (ye < 0) {
          const ee = Ne;
          Ne = Me, Me = ee, ye = -ye
        }
        Ne > Me && (ye = -ye);
        return new De(this, ee, Ne, Me, qe, ye, arguments.length > 6 ? arguments[6] : void 0, Pe, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ee.prototype.beginDirectHierarchyAnimation = function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
        let se = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Qe = ee.getDescendants(Pe),
          xe = [];
        xe.push(this.beginDirectAnimation(ee, Ne, Me, qe, ye, Ye, te, le, se));
        for (const Re of Qe) xe.push(this.beginDirectAnimation(Re, Ne, Me, qe, ye, Ye, te, le, se));
        return xe
      }, ee.prototype.getAnimatableByTarget = function(ee) {
        for (let Pe = 0; Pe < this._activeAnimatables.length; Pe++)
          if (this._activeAnimatables[Pe].target === ee) return this._activeAnimatables[Pe];
        return null
      }, ee.prototype.getAllAnimatablesByTarget = function(ee) {
        const Pe = [];
        for (let Ne = 0; Ne < this._activeAnimatables.length; Ne++) this._activeAnimatables[Ne].target === ee && Pe.push(this._activeAnimatables[Ne]);
        return Pe
      }, ee.prototype.stopAnimation = function(ee, Pe, Ne) {
        const Me = this.getAllAnimatablesByTarget(ee);
        for (const qe of Me) qe.stop(Pe, Ne)
      }, ee.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ee = 0; ee < this._activeAnimatables.length; ee++) this._activeAnimatables[ee].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ee of this.animationGroups) ee.stop()
      })
    }
    De.ProcessPausedAnimatables = !1;
    var Ae, ne = Ne(43119),
      Ue = Ne(43372),
      we = Ne(43e3);
    class Ee extends Ue.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ee) {
        (ee.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.hC(ee), this._markAsDirtyAndDecompose())
      }
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          te = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ee, Pe.W4(), !1), this.name = ee, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Pe, this._localMatrix = Me?.clone() ?? ye.c.Identity(), this._restMatrix = qe ?? this._localMatrix.clone(), this._bindMatrix = Ye ?? this._localMatrix.clone(), this._index = te, this._absoluteMatrix = new ye.c, this._absoluteBindMatrix = new ye.c, this._absoluteInverseBindMatrix = new ye.c, this._finalMatrix = new ye.c, Pe.bones.push(this), this.setParent(Ne, !1), this._updateAbsoluteBindMatrices()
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
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ee) {
          if (this.parent) {
            const ee = this.parent.children.indexOf(this); - 1 !== ee && this.parent.children.splice(ee, 1)
          }
          this._parentNode = ee, this.parent && this.parent.children.push(this), Pe && this._updateAbsoluteBindMatrices(), this.Nqe()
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
        this._restMatrix.hC(ee)
      }
      setRestPose(ee) {
        this.setRestMatrix(ee)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ee) {
        this.sqe(ee)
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
          const ee = ye.k.Cz[0],
            Pe = ye.k.Quaternion[0],
            Ne = ye.k.Cz[1];
          this.getRestMatrix().decompose(ee, Pe, Ne), this._linkedTransformNode.position.hC(Ne), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? ye.g.Identity(), this._linkedTransformNode.rotationQuaternion.hC(Pe), this._linkedTransformNode.MR.hC(ee)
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
        return this._decompose(), this.Uqe
      }
      set position(ee) {
        this._decompose(), this.Uqe.hC(ee), this._markAsDirtyAndCompose()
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
      get MR() {
        return this.getScale()
      }
      set MR(ee) {
        this.setScale(ee)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = ye.q.Zero(), this._localRotation = ye.g.Zero(), this.Uqe = ye.q.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.Uqe))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, ye.c.ComposeToRef(this._localScaling, this._localRotation, this.Uqe, this._localMatrix)) : this._needToCompose = !1)
      }
      sqe(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.hC(ee), Pe && this._updateAbsoluteBindMatrices(), Ne ? this._matrix = ee : this.Nqe()
      }
      _updateAbsoluteBindMatrices(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ee || (ee = this._bindMatrix), this.parent ? ee.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.hC(ee), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Pe)
          for (let Ne = 0; Ne < this.children.length; Ne++) this.children[Ne]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      Nqe() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.Nqe(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.Nqe(), this._needToDecompose = !0
      }
      _updatePosition(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0,
          Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const qe = this.getLocalMatrix();
        if (0 == Pe) Me ? (qe.addAtIndex(12, ee.x), qe.addAtIndex(13, ee.y), qe.addAtIndex(14, ee.z)) : qe.setTranslationFromFloats(ee.x, ee.y, ee.z);
        else {
          const Pe = Ee._TmpMats[0],
            Ye = Ee._TmpVecs[0];
          this.parent ? (Pe.hC(this.parent.getAbsoluteMatrix()), Ne && Pe.multiplyToRef(Ne.getWorldMatrix(), Pe)) : ye.c.IdentityToRef(Pe), Me && Pe.setTranslationFromFloats(0, 0, 0), Pe.invert(), ye.q.TransformCoordinatesToRef(ee, Pe, Ye), Me ? (qe.addAtIndex(12, Ye.x), qe.addAtIndex(13, Ye.y), qe.addAtIndex(14, Ye.z)) : qe.setTranslationFromFloats(Ye.x, Ye.y, Ye.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ee, Pe, Ne, !0)
      }
      setPosition(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ee, Pe, Ne, !1)
      }
      setAbsolutePosition(ee, Pe) {
        this.setPosition(ee, 1, Pe)
      }
      scale(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const qe = this.getLocalMatrix(),
          Ye = Ee._TmpMats[0];
        ye.c.ScalingToRef(ee, Pe, Ne, Ye), Ye.multiplyToRef(qe, qe), Ye.invert();
        for (const ye of this.children) {
          const Me = ye.getLocalMatrix();
          Me.multiplyToRef(Ye, Me), Me.multiplyAtIndex(12, ee), Me.multiplyAtIndex(13, Pe), Me.multiplyAtIndex(14, Ne), ye._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Me)
          for (const ye of this.children) ye.scale(ee, Pe, Ne, Me)
      }
      setScale(ee) {
        this._decompose(), this._localScaling.hC(ee), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ee) {
        this._decompose(), ee.hC(this._localScaling)
      }
      setYawPitchRoll(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qe = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Me) {
          const Ye = Ee._TmpQuat;
          return ye.g.RotationYawPitchRollToRef(ee, Pe, Ne, Ye), void this.setRotationQuaternion(Ye, Me, qe)
        }
        const Ye = Ee._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Ye, qe)) return;
        const te = Ee._TmpMats[1];
        ye.c.RotationYawPitchRollToRef(ee, Pe, Ne, te), Ye.multiplyToRef(te, te), this._rotateWithMatrix(te, Me, qe)
      }
      rotate(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 ? arguments[3] : void 0;
        const qe = Ee._TmpMats[0];
        qe.setTranslationFromFloats(0, 0, 0), ye.c.RotationAxisToRef(ee, Pe, qe), this._rotateWithMatrix(qe, Ne, Me)
      }
      setAxisAngle(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === Ne) {
          const qe = Ee._TmpQuat;
          return ye.g.RotationAxisToRef(ee, Pe, qe), void this.setRotationQuaternion(qe, Ne, Me)
        }
        const qe = Ee._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(qe, Me)) return;
        const Ye = Ee._TmpMats[1];
        ye.c.RotationAxisToRef(ee, Pe, Ye), qe.multiplyToRef(Ye, Ye), this._rotateWithMatrix(Ye, Ne, Me)
      }
      setRotation(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ee.y, ee.x, ee.z, Pe, Ne)
      }
      setRotationQuaternion(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Pe) return this._decompose(), this._localRotation.hC(ee), void this._markAsDirtyAndCompose();
        const Me = Ee._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Me, Ne)) return;
        const qe = Ee._TmpMats[1];
        ye.c.FromQuaternionToRef(ee, qe), Me.multiplyToRef(qe, qe), this._rotateWithMatrix(qe, Pe, Ne)
      }
      setRotationMatrix(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Pe) {
          const Me = Ee._TmpQuat;
          return ye.g.FromRotationMatrixToRef(ee, Me), void this.setRotationQuaternion(Me, Pe, Ne)
        }
        const Me = Ee._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Me, Ne)) return;
        const qe = Ee._TmpMats[1];
        qe.hC(ee), Me.multiplyToRef(ee, qe), this._rotateWithMatrix(qe, Pe, Ne)
      }
      _rotateWithMatrix(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        const Me = this.getLocalMatrix(),
          qe = Me.m[12],
          ye = Me.m[13],
          Ye = Me.m[14],
          te = this.getParent(),
          le = Ee._TmpMats[3],
          se = Ee._TmpMats[4];
        te && 1 == Pe ? (Ne ? (le.hC(Ne.getWorldMatrix()), te.getAbsoluteMatrix().multiplyToRef(le, le)) : le.hC(te.getAbsoluteMatrix()), se.hC(le), se.invert(), Me.multiplyToRef(le, Me), Me.multiplyToRef(ee, Me), Me.multiplyToRef(se, Me)) : 1 == Pe && Ne ? (le.hC(Ne.getWorldMatrix()), se.hC(le), se.invert(), Me.multiplyToRef(le, Me), Me.multiplyToRef(ee, Me), Me.multiplyToRef(se, Me)) : Me.multiplyToRef(ee, Me), Me.setTranslationFromFloats(qe, ye, Ye), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ee, Pe) {
        const Ne = Ee._TmpMats[2];
        return ee.hC(this.getAbsoluteMatrix()), Pe ? (ee.multiplyToRef(Pe.getWorldMatrix(), ee), ye.c.ScalingToRef(Pe.MR.x, Pe.MR.y, Pe.MR.z, Ne)) : ye.c.IdentityToRef(Ne), ee.invert(), !isNaN(ee.m[0]) && (Ne.multiplyAtIndex(0, this._scalingDeterminant), ee.multiplyToRef(Ne, ee), !0)
      }
      oV() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ne = ye.q.Zero();
        return this.getPositionToRef(ee, Pe, Ne), Ne
      }
      getPositionToRef() {
        let ee = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ee = this.getLocalMatrix();
          Pe.x = ee.m[12], Pe.y = ee.m[13], Pe.z = ee.m[14]
        } else {
          const Ne = Ee._TmpMats[0].hC(this.getAbsoluteMatrix());
          ee && Ne.multiplyToRef(ee.getWorldMatrix(), Ne), Pe.x = Ne.m[12], Pe.y = Ne.m[13], Pe.z = Ne.m[14]
        }
      }
      getAbsolutePosition() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Pe = ye.q.Zero();
        return this.getPositionToRef(1, ee, Pe), Pe
      }
      getAbsolutePositionToRef(ee, Pe) {
        this.getPositionToRef(1, ee, Pe)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.hC(this._localMatrix);
          const ee = this._skeleton.getPoseMatrix();
          ee && this._absoluteMatrix.multiplyToRef(ee, this._absoluteMatrix)
        }
        const ee = this.children,
          Pe = ee.length;
        for (let Ne = 0; Ne < Pe; Ne++) ee[Ne].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      yqe(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ne = ye.q.Zero();
        return this.getDirectionToRef(ee, Pe, Ne), Ne
      }
      getDirectionToRef(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Ee._TmpMats[0].hC(this.getAbsoluteMatrix());
        Pe && Me.multiplyToRef(Pe.getWorldMatrix(), Me), ye.q.TransformNormalToRef(ee, Me, Ne), Ne.normalize()
      }
      getRotation() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ne = ye.q.Zero();
        return this.getRotationToRef(ee, Pe, Ne), Ne
      }
      getRotationToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Ee._TmpQuat;
        this.getRotationQuaternionToRef(ee, Pe, Me), Me.toEulerAnglesToRef(Ne)
      }
      getRotationQuaternion() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ne = ye.g.Identity();
        return this.getRotationQuaternionToRef(ee, Pe, Ne), Ne
      }
      getRotationQuaternionToRef() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Pe.hC(this._localRotation);
        else {
          const Ne = Ee._TmpMats[0],
            Me = this.getAbsoluteMatrix();
          ee ? Me.multiplyToRef(ee.getWorldMatrix(), Ne) : Ne.hC(Me), Ne.multiplyAtIndex(0, this._scalingDeterminant), Ne.multiplyAtIndex(1, this._scalingDeterminant), Ne.multiplyAtIndex(2, this._scalingDeterminant), Ne.decompose(void 0, Pe, void 0)
        }
      }
      getRotationMatrix() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 ? arguments[1] : void 0;
        const Ne = ye.c.Identity();
        return this.getRotationMatrixToRef(ee, Pe, Ne), Ne
      }
      getRotationMatrixToRef() {
        let ee = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Pe);
        else {
          const Ne = Ee._TmpMats[0],
            Me = this.getAbsoluteMatrix();
          ee ? Me.multiplyToRef(ee.getWorldMatrix(), Ne) : Ne.hC(Me), Ne.multiplyAtIndex(0, this._scalingDeterminant), Ne.multiplyAtIndex(1, this._scalingDeterminant), Ne.multiplyAtIndex(2, this._scalingDeterminant), Ne.getRotationMatrixToRef(Pe)
        }
      }
      getAbsolutePositionFromLocal(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ne = ye.q.Zero();
        return this.getAbsolutePositionFromLocalToRef(ee, Pe, Ne), Ne
      }
      getAbsolutePositionFromLocalToRef(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Ee._TmpMats[0].hC(this.getAbsoluteMatrix());
        Pe && Me.multiplyToRef(Pe.getWorldMatrix(), Me), ye.q.TransformCoordinatesToRef(ee, Me, Ne)
      }
      getLocalPositionFromAbsolute(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ne = ye.q.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ee, Pe, Ne), Ne
      }
      getLocalPositionFromAbsoluteToRef(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Ee._TmpMats[0].hC(this.getAbsoluteMatrix());
        Pe && Me.multiplyToRef(Pe.getWorldMatrix(), Me), Me.invert(), ye.q.TransformCoordinatesToRef(ee, Me, Ne)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ee = this._skeleton.bones.indexOf(this);
        if (-1 !== ee && this._skeleton.bones.splice(ee, 1), this._parentNode && this._parentNode.children) {
          const ee = this._parentNode.children,
            Pe = ee.indexOf(this); - 1 !== Pe && ee.splice(Pe, 1)
        }
        super.dispose()
      }
    }
    Ee._TmpVecs = (0, ne.c)(2, ye.q.Zero), Ee._TmpQuat = ye.g.Identity(), Ee._TmpMats = (0, ne.c)(5, ye.c.Identity), (Ae = Ee.prototype).copyAnimationRange ?? (Ae.copyAnimationRange = (0, we.k)("Bone", "copyAnimationRange"));
    var Te = Ne(43234);
    let oe = !1;
    var ge = Ne(43091),
      Ge = Ne(43461),
      re = Ne(43473),
      Be = Ne(43465),
      Ce = Ne(43275);

    function fe(ee, Pe) {
      const Ne = (0, Le.l)(0, 1);
      Qe.f.LerpToRef(Pe.color1, Pe.color2, Ne, ee.color)
    }

    function Ie(ee, Pe) {
      Pe.colorDead.subtractToRef(ee.color, Pe._colorDiff), Pe._colorDiff.scaleToRef(1 / ee.lifeTime, ee.colorStep)
    }

    function ie(ee, Pe) {
      ee._properties.currentColorGradient = Pe._colorGradients[0], ee._properties.currentColorGradient.getColorToRef(ee.color), ee._properties.currentColor1.hC(ee.color), Pe._colorGradients.length > 1 ? Pe._colorGradients[1].getColorToRef(ee._properties.currentColor2) : ee._properties.currentColor2.hC(ee.color)
    }

    function Oe(ee, Pe) {
      const Ne = Pe._colorGradients;
      Me.l.GetCurrentGradient(Pe._ratio, Ne, ((Pe, Ne, Me) => {
        Pe !== ee._properties.currentColorGradient && (ee._properties.currentColor1.hC(ee._properties.currentColor2), Ne.getColorToRef(ee._properties.currentColor2), ee._properties.currentColorGradient = Pe), Qe.f.LerpToRef(ee._properties.currentColor1, ee._properties.currentColor2, Me, ee.color), ee.color.a < 0 && (ee.color.a = 0)
      }))
    }

    function ce(ee, Pe) {
      ee.colorStep.scaleToRef(Pe._scaledUpdateSpeed, Pe._scaledColorStep), ee.color.addInPlace(Pe._scaledColorStep), ee.color.a < 0 && (ee.color.a = 0)
    }

    function ae(ee, Pe) {
      Me.l.GetCurrentGradient(Pe._ratio, Pe._angularSpeedGradients, ((Pe, Ne, Me) => {
        Pe !== ee._properties.currentAngularSpeedGradient && (ee._properties.currentAngularSpeed1 = ee._properties.currentAngularSpeed2, ee._properties.currentAngularSpeed2 = Ne.getFactor(), ee._properties.currentAngularSpeedGradient = Pe), ee.angularSpeed = (0, Le.i)(ee._properties.currentAngularSpeed1, ee._properties.currentAngularSpeed2, Me)
      }))
    }

    function be(ee, Pe) {
      ee.angle += ee.angularSpeed * Pe._scaledUpdateSpeed
    }

    function eP(ee, Pe) {
      Pe.particleEmitterType.startDirectionFunction(Pe._emitterWorldMatrix, ee.direction, ee, Pe.isLocal, Pe._emitterInverseWorldMatrix)
    }

    function PP(ee, Pe) {
      Pe.startDirectionFunction(Pe._emitterWorldMatrix, ee.direction, ee, Pe.isLocal)
    }

    function NP(ee, Pe) {
      ee._properties.currentVelocityGradient = Pe._velocityGradients[0], ee._properties.currentVelocity1 = ee._properties.currentVelocityGradient.getFactor(), Pe._velocityGradients.length > 1 ? ee._properties.currentVelocity2 = Pe._velocityGradients[1].getFactor() : ee._properties.currentVelocity2 = ee._properties.currentVelocity1
    }

    function MP(ee, Pe) {
      ee._properties.currentLimitVelocityGradient = Pe._limitVelocityGradients[0], ee._properties.currentLimitVelocity1 = ee._properties.currentLimitVelocityGradient.getFactor(), Pe._limitVelocityGradients.length > 1 ? ee._properties.currentLimitVelocity2 = Pe._limitVelocityGradients[1].getFactor() : ee._properties.currentLimitVelocity2 = ee._properties.currentLimitVelocity1
    }

    function qP(ee, Pe) {
      Me.l.GetCurrentGradient(Pe._ratio, Pe._velocityGradients, ((Pe, Ne, Me) => {
        Pe !== ee._properties.currentVelocityGradient && (ee._properties.currentVelocity1 = ee._properties.currentVelocity2, ee._properties.currentVelocity2 = Ne.getFactor(), ee._properties.currentVelocityGradient = Pe), ee._properties.directionScale *= (0, Le.i)(ee._properties.currentVelocity1, ee._properties.currentVelocity2, Me)
      }))
    }

    function yP(ee, Pe) {
      Me.l.GetCurrentGradient(Pe._ratio, Pe._limitVelocityGradients, ((Ne, Me, qe) => {
        Ne !== ee._properties.currentLimitVelocityGradient && (ee._properties.currentLimitVelocity1 = ee._properties.currentLimitVelocity2, ee._properties.currentLimitVelocity2 = Me.getFactor(), ee._properties.currentLimitVelocityGradient = Ne);
        const ye = (0, Le.i)(ee._properties.currentLimitVelocity1, ee._properties.currentLimitVelocity2, qe);
        ee.direction.length() > ye && ee.direction.scaleInPlace(Pe.limitVelocityDamping)
      }))
    }

    function YP(ee) {
      ee.direction.scaleToRef(ee._properties.directionScale, ee._properties.scaledDirection)
    }

    function tP(ee, Pe) {
      Pe.particleEmitterType.startPositionFunction(Pe._emitterWorldMatrix, ee.position, ee, Pe.isLocal)
    }

    function lP(ee, Pe) {
      Pe.startPositionFunction(Pe._emitterWorldMatrix, ee.position, ee, Pe.isLocal)
    }

    function sP(ee, Pe) {
      ee._properties.localPosition ? ee._properties.localPosition.hC(ee.position) : ee._properties.localPosition = ee.position.clone(), ye.q.TransformCoordinatesToRef(ee._properties.localPosition, Pe._emitterWorldMatrix, ee.position)
    }

    function QP(ee, Pe) {
      Pe.isLocal && ee._properties.localPosition ? (ee._properties.localPosition.addInPlace(ee._properties.scaledDirection), ye.q.TransformCoordinatesToRef(ee._properties.localPosition, Pe._emitterWorldMatrix, ee.position)) : ee.position.addInPlace(ee._properties.scaledDirection)
    }

    function xP(ee, Pe) {
      ee._properties.currentDragGradient = Pe._dragGradients[0], ee._properties.currentDrag1 = ee._properties.currentDragGradient.getFactor(), Pe._dragGradients.length > 1 ? ee._properties.currentDrag2 = Pe._dragGradients[1].getFactor() : ee._properties.currentDrag2 = ee._properties.currentDrag1
    }

    function RP(ee, Pe) {
      Me.l.GetCurrentGradient(Pe._ratio, Pe._dragGradients, ((Pe, Ne, Me) => {
        Pe !== ee._properties.currentDragGradient && (ee._properties.currentDrag1 = ee._properties.currentDrag2, ee._properties.currentDrag2 = Ne.getFactor(), ee._properties.currentDragGradient = Pe);
        const qe = (0, Le.i)(ee._properties.currentDrag1, ee._properties.currentDrag2, Me);
        ee._properties.scaledDirection.scaleInPlace(1 - qe)
      }))
    }

    function LP(ee, Pe) {
      ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2 ? (ee._properties.randomNoiseCoordinates1.gNe(Math.random(), Math.random(), Math.random()), ee._properties.randomNoiseCoordinates2.gNe(Math.random(), Math.random(), Math.random())) : (ee._properties.randomNoiseCoordinates1 = new ye.q(Math.random(), Math.random(), Math.random()), ee._properties.randomNoiseCoordinates2 = new ye.q(Math.random(), Math.random(), Math.random()))
    }

    function mP(ee, Pe) {
      const Ne = Pe._noiseTextureData,
        Me = Pe._noiseTextureSize;
      if (Ne && Me && ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2) {
        const qe = Pe._fetchR(ee._properties.randomNoiseCoordinates1.x, ee._properties.randomNoiseCoordinates1.y, Me.width, Me.height, Ne),
          Ye = Pe._fetchR(ee._properties.randomNoiseCoordinates1.z, ee._properties.randomNoiseCoordinates2.x, Me.width, Me.height, Ne),
          te = Pe._fetchR(ee._properties.randomNoiseCoordinates2.y, ee._properties.randomNoiseCoordinates2.z, Me.width, Me.height, Ne),
          le = ye.k.Cz[0],
          se = ye.k.Cz[1];
        le.gNe((2 * qe - 1) * Pe.noiseStrength.x, (2 * Ye - 1) * Pe.noiseStrength.y, (2 * te - 1) * Pe.noiseStrength.z), le.scaleToRef(Pe._tempScaledUpdateSpeed, se), ee.direction.addInPlace(se)
      }
    }

    function hP(ee, Pe) {
      Pe.gravity.scaleToRef(Pe._tempScaledUpdateSpeed, Pe._scaledGravity), ee.direction.addInPlace(Pe._scaledGravity)
    }

    function uP(ee, Pe) {
      ee.size = (0, Le.l)(Pe.minSize, Pe.maxSize), ee.scale.gNe((0, Le.l)(Pe.minScaleX, Pe.maxScaleX), (0, Le.l)(Pe.minScaleY, Pe.maxScaleY))
    }

    function HP(ee, Pe) {
      ee._properties.currentSizeGradient = Pe._sizeGradients[0], ee._properties.currentSize1 = ee._properties.currentSizeGradient.getFactor(), ee.size = ee._properties.currentSize1, Pe._sizeGradients.length > 1 ? ee._properties.currentSize2 = Pe._sizeGradients[1].getFactor() : ee._properties.currentSize2 = ee._properties.currentSize1, ee.scale.gNe((0, Le.l)(Pe.minScaleX, Pe.maxScaleX), (0, Le.l)(Pe.minScaleY, Pe.maxScaleY))
    }

    function XP(ee, Pe) {
      const Ne = Pe._actualFrame / Pe.targetStopDuration;
      Me.l.GetCurrentGradient(Ne, Pe._startSizeGradients, ((Ne, Me, qe) => {
        Ne !== Pe._currentStartSizeGradient && (Pe._currentStartSize1 = Pe._currentStartSize2, Pe._currentStartSize2 = Me.getFactor(), Pe._currentStartSizeGradient = Ne);
        const ye = (0, Le.i)(Pe._currentStartSize1, Pe._currentStartSize2, qe);
        ee.scale.scaleInPlace(ye)
      }))
    }

    function dP(ee, Pe) {
      Me.l.GetCurrentGradient(Pe._ratio, Pe._sizeGradients, ((Pe, Ne, Me) => {
        Pe !== ee._properties.currentSizeGradient && (ee._properties.currentSize1 = ee._properties.currentSize2, ee._properties.currentSize2 = Ne.getFactor(), ee._properties.currentSizeGradient = Pe), ee.size = (0, Le.i)(ee._properties.currentSize1, ee._properties.currentSize2, Me)
      }))
    }

    function VP(ee, Pe) {
      ee.remapData = new ye.r(0, 1, 0, 1)
    }

    function FP(ee, Pe) {
      Pe._colorRemapGradients && Pe._colorRemapGradients.length > 0 && Me.l.GetCurrentGradient(Pe._ratio, Pe._colorRemapGradients, ((Pe, Ne, Me) => {
        const qe = (0, Le.i)(Pe.factor1, Ne.factor1, Me),
          ye = (0, Le.i)(Pe.factor2, Ne.factor2, Me);
        ee.remapData.x = qe, ee.remapData.y = ye - qe
      })), Pe._alphaRemapGradients && Pe._alphaRemapGradients.length > 0 && Me.l.GetCurrentGradient(Pe._ratio, Pe._alphaRemapGradients, ((Pe, Ne, Me) => {
        const qe = (0, Le.i)(Pe.factor1, Ne.factor1, Me),
          ye = (0, Le.i)(Pe.factor2, Ne.factor2, Me);
        ee.remapData.z = qe, ee.remapData.w = ye - qe
      }))
    }

    function SP(ee, Pe) {
      const Ne = (0, Le.d)(Pe._actualFrame / Pe.targetStopDuration);
      Me.l.GetCurrentGradient(Ne, Pe._lifeTimeGradients, ((Pe, Me) => {
        const qe = Pe,
          ye = Me,
          Ye = qe.getFactor(),
          te = ye.getFactor(),
          le = (Ne - qe.gradient) / (ye.gradient - qe.gradient);
        ee.lifeTime = (0, Le.i)(Ye, te, le)
      })), Pe._emitPower = (0, Le.l)(Pe.minEmitPower, Pe.maxEmitPower)
    }

    function ZP(ee, Pe) {
      ee.lifeTime = (0, Le.l)(Pe.minLifeTime, Pe.maxLifeTime), Pe._emitPower = (0, Le.l)(Pe.minEmitPower, Pe.maxEmitPower)
    }

    function jP(ee, Pe) {
      0 === Pe._emitPower ? (ee._properties.initialDirection ? ee._properties.initialDirection.hC(ee.direction) : ee._properties.initialDirection = ee.direction.clone(), ee.direction.set(0, 0, 0)) : (ee._properties.initialDirection = null, ee.direction.scaleInPlace(Pe._emitPower)), ee.direction.addInPlace(Pe._inheritedVelocityOffset)
    }

    function KP(ee, Pe) {
      ee.angularSpeed = (0, Le.l)(Pe.minAngularSpeed, Pe.maxAngularSpeed), ee.angle = (0, Le.l)(Pe.minInitialRotation, Pe.maxInitialRotation)
    }

    function zP(ee, Pe) {
      ee._properties.currentAngularSpeedGradient = Pe._angularSpeedGradients[0], ee.angularSpeed = ee._properties.currentAngularSpeedGradient.getFactor(), ee._properties.currentAngularSpeed1 = ee.angularSpeed, Pe._angularSpeedGradients.length > 1 ? ee._properties.currentAngularSpeed2 = Pe._angularSpeedGradients[1].getFactor() : ee._properties.currentAngularSpeed2 = ee._properties.currentAngularSpeed1, ee.angle = (0, Le.l)(Pe.minInitialRotation, Pe.maxInitialRotation)
    }

    function WP(ee, Pe) {
      ee._properties.initialStartSpriteCellId = Pe.startSpriteCellID, ee._properties.initialEndSpriteCellId = Pe.endSpriteCellID, ee._properties.initialSpriteCellLoop = Pe.spriteCellLoop
    }

    function kP(ee, Pe) {
      ee.previousItem = Pe.previousItem, ee.nextItem = Pe, Pe.previousItem && (Pe.previousItem.nextItem = ee), Pe.previousItem = ee
    }

    function DP(ee, Pe) {
      ee.previousItem = Pe, ee.nextItem = Pe.nextItem, Pe.nextItem && (Pe.nextItem.previousItem = ee), Pe.nextItem = ee
    }

    function JP(ee) {
      ee.previousItem && (ee.previousItem.nextItem = ee.nextItem), ee.nextItem && (ee.nextItem.previousItem = ee.previousItem)
    }
    var vP = Ne(43511);
    class pP extends Ze {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ee) {
        this._startDirectionFunction !== ee && (this._startDirectionFunction = ee, this._directionCreation.process = ee ? PP : eP)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ee) {
        this._startPositionFunction !== ee && (this._startPositionFunction = ee, this._positionCreation.process = ee ? lP : tP)
      }
      set onDispose(ee) {
        this._onDisposeObserver && this.K8.remove(this._onDisposeObserver), this._onDisposeObserver = this.K8.add(ee)
      }
      get zC() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ee) {
        this._useRampGradients !== ee && (this._useRampGradients = ee, this._resetEffect(), ee ? (this._rampCreation = {
          process: VP,
          previousItem: null,
          nextItem: null
        }, DP(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: FP,
          previousItem: null,
          nextItem: null
        }, DP(this._remapGradientProcessing, this._gravityProcessing))) : (JP(this._rampCreation), JP(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ee) {
        this._isLocal !== ee && (this._isLocal = ee, ee ? (this._isLocalCreation = {
          process: sP,
          previousItem: null,
          nextItem: null
        }, DP(this._isLocalCreation, this._positionCreation)) : JP(this._isLocalCreation))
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
          process: WP,
          previousItem: null,
          nextItem: null
        }, DP(this._sheetCreation, this._colorDeadCreation)) : JP(this._sheetCreation), this._reset())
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
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Pe] = new Ge.b(this._engine), this._customWrappers[Pe].effect = ee, this._customWrappers[Pe].drawContext && (this._customWrappers[Pe].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new qe.b), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = ee, !ee) return JP(this._noiseCreation), void JP(this._noiseProcessing);
          this._noiseCreation = {
            process: LP,
            previousItem: null,
            nextItem: null
          }, DP(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: mP,
            previousItem: null,
            nextItem: null
          }, DP(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          te = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          se = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        oe || (oe = !0, pe(Te.d, Ee)), (0, ge.c)(), super(ee), this._emitterInverseWorldMatrix = ye.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new ye.q, this.K8 = new qe.b, this.onStoppedObservable = new qe.b, this.onStartedObservable = new qe.b, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Qe.f(0, 0, 0, 0), this._colorDiff = new Qe.f(0, 0, 0, 0), this._scaledGravity = ye.q.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ee => {}, this.recycleParticle = ee => {
          const Pe = this._particles.pop();
          Pe !== ee && Pe.copyTo(ee), Pe.metadata = null, this._stockParticles.push(Pe)
        }, this._createParticle = () => {
          let ee;
          return 0 !== this._stockParticles.length ? (ee = this._stockParticles.pop(), ee._reset()) : ee = new Ke(this), this._prepareParticle(ee), ee
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Pe, this._epsilon = te, Ne && "Scene" !== Ne.getClassName() ? (this._engine = Ne, this.defaultProjectionMatrix = ye.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Ne || le.d.LastCreatedScene, this._engine = this._scene.IH(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.jW.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: ZP,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: tP,
          previousItem: null,
          nextItem: null
        }, DP(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: eP,
          previousItem: null,
          nextItem: null
        }, DP(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: jP,
          previousItem: null,
          nextItem: null
        }, DP(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: uP,
          previousItem: null,
          nextItem: null
        }, DP(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: KP,
          previousItem: null,
          nextItem: null
        }, DP(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: fe,
          previousItem: null,
          nextItem: null
        }, DP(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Ie,
          previousItem: null,
          nextItem: null
        }, DP(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, se || (this._colorProcessing = {
          process: ce,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: be,
          previousItem: null,
          nextItem: null
        }, DP(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: YP,
          previousItem: null,
          nextItem: null
        }, DP(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: QP,
          previousItem: null,
          nextItem: null
        }, DP(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: hP,
          previousItem: null,
          nextItem: null
        }, DP(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Ye, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Ge.b(this._engine)
        }, this._customWrappers[0].effect = Me, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new xe.c, this.updateFunction = ee => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ee => {
            this._noiseTextureData = ee
          })));
          const Pe = ee === this._particles;
          for (let Ne = 0; Ne < ee.length; Ne++) {
            const Me = ee[Ne];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const qe = Me.age;
            if (Me.age += this._tempScaledUpdateSpeed, Me.age > Me.lifeTime) {
              const ee = Me.age - qe,
                Pe = Me.lifeTime - qe;
              this._tempScaledUpdateSpeed = Pe * this._tempScaledUpdateSpeed / ee, Me.age = Me.lifeTime
            }
            this._ratio = Me.age / Me.lifeTime, Me._properties.directionScale = this._tempScaledUpdateSpeed;
            let ye = this._updateQueueStart;
            for (; ye;) ye.process(Me, this), ye = ye.nextItem;
            if (this._isAnimationSheetEnabled && !se && Me.updateCellIndex(), Me._inheritParticleInfoToSubEmitters(), Me.age >= Me.lifeTime) {
              if (this._emitFromParticle(Me), Me._properties.attachedSubEmitters) {
                for (const ee of Me._properties.attachedSubEmitters) ee.particleSystem.disposeOnStop = !0, ee.particleSystem.stop();
                Me._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Me), Pe && Ne--
            } else;
          }
        }
      }
      serialize(ee) {
        throw new Error("Method not implemented.")
      }
      clone(ee, Pe) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = SP : this._lifeTimeCreation.process = ZP
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: XP,
          previousItem: null,
          nextItem: null
        }, DP(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (JP(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ee) {
        this.targetStopDuration !== ee && (this._targetStopDuration = ee, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ee, Pe, Ne) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ee, Pe, Ne), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ee) {
        return this._removeFactorGradient(this._lifeTimeGradients, ee), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ee, Pe, Ne) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = HP, this._sizeGradientProcessing = {
          process: dP,
          previousItem: null,
          nextItem: null
        }, kP(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ee, Pe, Ne), this
      }
      removeSizeGradient(ee) {
        return this._removeFactorGradient(this._sizeGradients, ee), 0 === this._sizeGradients?.length && (JP(this._sizeGradientProcessing), this._sizeCreation.process = uP), this
      }
      addColorRemapGradient(ee, Pe, Ne) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ee, Pe, Ne), this
      }
      removeColorRemapGradient(ee) {
        return this._removeFactorGradient(this._colorRemapGradients, ee), this
      }
      addAlphaRemapGradient(ee, Pe, Ne) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ee, Pe, Ne), this
      }
      removeAlphaRemapGradient(ee) {
        return this._removeFactorGradient(this._alphaRemapGradients, ee), this
      }
      addAngularSpeedGradient(ee, Pe, Ne) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = zP, this._angularSpeedGradientProcessing = {
          process: ae,
          previousItem: null,
          nextItem: null
        }, kP(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ee, Pe, Ne), this
      }
      removeAngularSpeedGradient(ee) {
        return this._removeFactorGradient(this._angularSpeedGradients, ee), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = KP, JP(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ee, Pe, Ne) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: NP,
          previousItem: null,
          nextItem: null
        }, DP(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: qP,
          previousItem: null,
          nextItem: null
        }, kP(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ee, Pe, Ne), this
      }
      removeVelocityGradient(ee) {
        return this._removeFactorGradient(this._velocityGradients, ee), 0 === this._velocityGradients?.length && (JP(this._velocityCreation), JP(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ee, Pe, Ne) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: MP,
          previousItem: null,
          nextItem: null
        }, DP(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: yP,
          previousItem: null,
          nextItem: null
        }, DP(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ee, Pe, Ne), this
      }
      removeLimitVelocityGradient(ee) {
        return this._removeFactorGradient(this._limitVelocityGradients, ee), 0 === this._limitVelocityGradients?.length && (JP(this._limitVelocityCreation), JP(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ee, Pe, Ne) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: xP,
          previousItem: null,
          nextItem: null
        }, kP(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: RP,
          previousItem: null,
          nextItem: null
        }, kP(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ee, Pe, Ne), this
      }
      removeDragGradient(ee) {
        return this._removeFactorGradient(this._dragGradients, ee), 0 === this._dragGradients?.length && (JP(this._dragCreation), JP(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ee, Pe, Ne) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ee, Pe, Ne), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ee) {
        return this._removeFactorGradient(this._startSizeGradients, ee), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ee = new Uint8Array(4 * this._rawTextureWidth),
          Pe = Qe.i.Color3[0];
        for (let Ne = 0; Ne < this._rawTextureWidth; Ne++) {
          const qe = Ne / this._rawTextureWidth;
          Me.l.GetCurrentGradient(qe, this._rampGradients, ((Me, qe, ye) => {
            Qe.d.LerpToRef(Me.color, qe.color, ye, Pe), ee[4 * Ne] = 255 * Pe.r, ee[4 * Ne + 1] = 255 * Pe.g, ee[4 * Ne + 2] = 255 * Pe.b, ee[4 * Ne + 3] = 255
          }))
        }
        this._rampGradientsTexture = te.d.CreateRGBATexture(ee, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ee, Pe) => ee.gradient < Pe.gradient ? -1 : ee.gradient > Pe.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ee, Pe) {
        this._rampGradients || (this._rampGradients = []);
        const Ne = new Me.e(ee, Pe);
        return this._rampGradients.push(Ne), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ee) {
        return this._removeGradientAndTexture(ee, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ee, Pe, Ne) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = ie, this._colorProcessing.process = Oe);
        const qe = new Me.c(ee, Pe, Ne);
        return this._colorGradients.push(qe), this._colorGradients.sort(((ee, Pe) => ee.gradient < Pe.gradient ? -1 : ee.gradient > Pe.gradient ? 1 : 0)), this
      }
      removeColorGradient(ee) {
        if (!this._colorGradients) return this;
        let Pe = 0;
        for (const Ne of this._colorGradients) {
          if (Ne.gradient === ee) {
            this._colorGradients.splice(Pe, 1);
            break
          }
          Pe++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = fe, this._colorProcessing.process = ce), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ee of this._drawWrappers)
            if (ee)
              for (const Pe of ee) Pe?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ee, Pe, Ne, Me, qe) {
        return qe[4 * (((ee = .5 * Math.abs(ee) + .5) * Ne % Ne | 0) + ((Pe = .5 * Math.abs(Pe) + .5) * Me % Me | 0) * Ne)] / 255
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
          Pe = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Pe), this._vertexBuffer = new Ye.d(ee, this._vertexData, !0, Pe);
        let Ne = 0;
        const Me = this._vertexBuffer.createVertexBuffer(Ye.o.PositionKind, Ne, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ye.o.PositionKind] = Me, Ne += 3;
        const qe = this._vertexBuffer.createVertexBuffer(Ye.o.ColorKind, Ne, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Ye.o.ColorKind] = qe, Ne += 4;
        const ye = this._vertexBuffer.createVertexBuffer("angle", Ne, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = ye, Ne += 1;
        const te = this._vertexBuffer.createVertexBuffer("size", Ne, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = te, Ne += 2, this._isAnimationSheetEnabled) {
          const ee = this._vertexBuffer.createVertexBuffer("cellIndex", Ne, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ee, Ne += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ee = this._vertexBuffer.createVertexBuffer("direction", Ne, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ee, Ne += 3
        }
        if (this._useRampGradients) {
          const ee = this._vertexBuffer.createVertexBuffer("remapData", Ne, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ee, Ne += 4
        }
        let le;
        if (this._useInstancing) {
          const Pe = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Ye.d(ee, Pe, !1, 2), le = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else le = this._vertexBuffer.createVertexBuffer("offset", Ne, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = le, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ee = [],
          Pe = [];
        let Ne = 0;
        for (let Me = 0; Me < this._capacity; Me++) ee.push(Ne), ee.push(Ne + 1), ee.push(Ne + 2), ee.push(Ne), ee.push(Ne + 2), ee.push(Ne + 3), Pe.push(Ne, Ne + 1, Ne + 1, Ne + 2, Ne + 2, Ne + 3, Ne + 3, Ne, Ne, Ne + 3), Ne += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ee), this._linesIndexBuffer = this._engine.createIndexBuffer(Pe)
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
              for (let Pe = 0; Pe < this.preWarmCycles; Pe++) this.animate(!0), ee.render()
            }))
          }));
          else
            for (let Pe = 0; Pe < this.preWarmCycles; Pe++) this.animate(!0)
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
      _appendParticleVertex(ee, Pe, Ne, Me) {
        let qe = ee * this._vertexBufferSize;
        const Ye = ye.k.Cz[0].hC(this._scene?.floatingOriginOffset || ye.q.ZeroReadOnly);
        if (this._vertexData[qe++] = Pe.position.x + this.worldOffset.x - Ye.x, this._vertexData[qe++] = Pe.position.y + this.worldOffset.y - Ye.y, this._vertexData[qe++] = Pe.position.z + this.worldOffset.z - Ye.z, this._vertexData[qe++] = Pe.color.r, this._vertexData[qe++] = Pe.color.g, this._vertexData[qe++] = Pe.color.b, this._vertexData[qe++] = Pe.color.a, this._vertexData[qe++] = Pe.angle, this._vertexData[qe++] = Pe.scale.x * Pe.size, this._vertexData[qe++] = Pe.scale.y * Pe.size, this._isAnimationSheetEnabled && (this._vertexData[qe++] = Pe.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[qe++] = Pe.direction.x, this._vertexData[qe++] = Pe.direction.y, this._vertexData[qe++] = Pe.direction.z);
        else if (Pe._properties.initialDirection) {
          let ee = Pe._properties.initialDirection;
          this.isLocal && (ye.q.TransformNormalToRef(ee, this._emitterWorldMatrix, ye.k.Cz[0]), ee = ye.k.Cz[0]), 0 === ee.x && 0 === ee.z && (ee.x = .001), this._vertexData[qe++] = ee.x, this._vertexData[qe++] = ee.y, this._vertexData[qe++] = ee.z
        } else {
          let ee = Pe.direction;
          this.isLocal && (ye.q.TransformNormalToRef(ee, this._emitterWorldMatrix, ye.k.Cz[0]), ee = ye.k.Cz[0]), 0 === ee.x && 0 === ee.z && (ee.x = .001), this._vertexData[qe++] = ee.x, this._vertexData[qe++] = ee.y, this._vertexData[qe++] = ee.z
        }
        this._useRampGradients && Pe.remapData && (this._vertexData[qe++] = Pe.remapData.x, this._vertexData[qe++] = Pe.remapData.y, this._vertexData[qe++] = Pe.remapData.z, this._vertexData[qe++] = Pe.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === Ne ? Ne = this._epsilon : 1 === Ne && (Ne = 1 - this._epsilon), 0 === Me ? Me = this._epsilon : 1 === Me && (Me = 1 - this._epsilon)), this._vertexData[qe++] = Ne, this._vertexData[qe] = Me)
      }
      _prepareParticle(ee) {}
      _createNewOnes(ee) {
        let Pe;
        for (let Ne = 0; Ne < ee && this._particles.length !== this._capacity; Ne++) {
          Pe = this._createParticle(), this._particles.push(Pe);
          let ee = this._createQueueStart;
          for (; ee;) ee.process(Pe, this), ee = ee.nextItem;
          Pe._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ee) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ee = this.emitter;
          this._emitterWorldMatrix = ee.getWorldMatrix()
        } else {
          const ee = this.emitter;
          this._emitterWorldMatrix = ye.c.Translation(ee.x, ee.y, ee.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ee)
      }
      static _GetAttributeNamesOrOptions() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = [Ye.o.PositionKind, Ye.o.ColorKind, "angle", "offset", "size"];
        return ee && Me.push("cellIndex"), Pe || Me.push("direction"), Ne && Me.push("remapData"), Me
      }
      static _GetEffectCreationOptions() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, re.c)(Me), ee && Me.push("particlesInfos"), Pe && Me.push("logarithmicDepthConstant"), Ne && (Me.push("vFogInfos"), Me.push("vFogColor")), Me
      }
      fillDefines(ee, Pe) {
        let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, re.l)(this, this._scene, ee), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ee.push("#define FOG")), this._isAnimationSheetEnabled && ee.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ee.push("#define LOGARITHMICDEPTH"), Pe === Ze.BLENDMODE_MULTIPLY && ee.push("#define BLENDMULTIPLYMODE"), this.isLocal && ee.push("#define LOCAL"), this._useRampGradients && ee.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ee.push("#define BILLBOARD"), this.billboardMode) {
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
        Ne && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ee.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ee, Pe, Ne) {
        Pe.push(...pP._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ee.push(...pP._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), Ne.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Ce.g)(ee, this._imageProcessingConfigurationDefines), (0, Ce.c)(Ne, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ee) {
        var Pe;
        const Ne = this._getCustomDrawWrapper(ee);
        if (Ne?.effect) return Ne;
        const Me = [];
        this.fillDefines(Me, ee);
        const ye = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Ye = vP.c._PrepareStringDefines(ye, Me),
          te = Ye ? vP.c.GetConfiguration(ye) : void 0;
        let le = this._drawWrappers[ye];
        le || (le = this._drawWrappers[ye] = [], 0 === ye || this._renderPassObserver || (this._renderPassObserver = ((Pe = this._engine)._onReleaseRenderPassObservable ?? (Pe._onReleaseRenderPassObservable = new qe.b)).add((ee => {
          const Pe = this._drawWrappers[ee];
          if (Pe) {
            for (const ee of Pe) ee?.dispose();
            delete this._drawWrappers[ee]
          }
        }))));
        let se = le[ee];
        se || (se = new Ge.b(this._engine), se.drawContext && (se.drawContext.useInstancing = this._useInstancing), le[ee] = se);
        const Qe = Me.join("\n");
        if (se.defines !== Qe) {
          const ee = [],
            Pe = [],
            Ne = [];
          this.fillUniformsAttributesAndSamplerNames(Pe, ee, Ne), Ye && (Pe.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== te?.defines.PREPASS_LOCAL_POSITION_INDEX && Pe.push("inverseEmitterWM", "geometryWorldOffset")), se.setEffect(this._engine.createEffect("particles", {
            attributes: ee,
            uniformsNames: Pe,
            samplers: Ne,
            defines: Qe,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Ye,
            indexParameters: Ye ? {
              buffersCount: te?._mrtCount ?? 0
            } : void 0
          }, this._engine), Qe)
        }
        return se
      }
      _bindGeometryRendering(ee) {
        const Pe = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Ne = vP.c.GetConfiguration(Pe);
        if (!Ne?._defines) return;
        ee.setFloat("objectId", 0), ee.setInt("meshBlendTag", 0);
        const Me = this._scene?.activeCamera;
        if (ee.setFloat2("cameraInfo", Me?.minZ ?? 0, Me?.maxZ ?? 1), this.isLocal && void 0 !== Ne.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ee.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Pe = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || ye.q.ZeroReadOnly, ye.k.Cz[0]);
          ee.setVector3("geometryWorldOffset", Pe)
        }
      }
      animate() {
        let ee, Pe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Pe && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Pe ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ee = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Pe = this._calculateEmitRate();
            ee = Pe * this._scaledUpdateSpeed | 0, this._newPartsExcess += Pe * this._scaledUpdateSpeed - ee
          }
          if (this._newPartsExcess > 1 && (ee += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ee = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ee), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Pe) {
            let ee = 0;
            for (let Pe = 0; Pe < this._particles.length; Pe++) {
              const Ne = this._particles[Pe];
              this._appendParticleVertices(ee, Ne), ee += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ee = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Pe = this._particles.length;
                Pe < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Pe * ee, this._fixedCapacityHighWaterMark * ee), this._fixedCapacityHighWaterMark = Pe, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const Pe = this._actualFrame / this.targetStopDuration;
          Me.l.GetCurrentGradient(Pe, this._emitRateGradients, ((Pe, Ne, Me) => {
            Pe !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Ne.getFactor(), this._currentEmitRateGradient = Pe), ee = (0, Le.i)(this._currentEmitRate1, this._currentEmitRate2, Me)
          }))
        }
        return ee
      }
      _appendParticleVertices(ee, Pe) {
        this._appendParticleVertex(ee++, Pe, 0, 0), this._useInstancing || (this._appendParticleVertex(ee++, Pe, 1, 0), this._appendParticleVertex(ee++, Pe, 1, 1), this._appendParticleVertex(ee, Pe, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !pP.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Ne.e(405).then((() => Ne(68462))), Ne.e(400).then((() => Ne(68469)))])) : await Promise.all([Ne.e(395).then((() => Ne(68477))), Promise.all([Ne.e(390), Ne.e(727)]).then((() => Ne(68483)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Ze.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Ze.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Ze.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ee) {
        const Pe = this._getWrapper(ee),
          Ne = Pe.effect,
          Me = this._engine;
        Me.enableEffect(Pe);
        const qe = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        Ne.setTexture("diffuseSampler", this.particleTexture), Ne.setMatrix("view", qe);
        const Ye = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (Ne.setMatrix("projection", Ye), this._isAnimationSheetEnabled && this.particleTexture) {
          const ee = this.particleTexture.getBaseSize();
          Ne.setFloat3("particlesInfos", this.spriteCellWidth / ee.width, this.spriteCellHeight / ee.height, this.spriteCellWidth / ee.width)
        }
        if (Ne.setVector2("translationPivot", this.translationPivot), Ne.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ee = this._scene.activeCamera;
          Ne.setVector3("eyePosition", ee.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), Ne.setTexture("rampSampler", this._rampGradientsTexture));
        const te = Ne.defines;
        this._scene && ((0, re.f)(Ne, this, this._scene), this.applyFog && (0, Be.i)(this._scene, void 0, Ne)), te.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (qe.invertToRef(ye.k.Matrix[0]), Ne.setMatrix("invView", ye.k.Matrix[0])), Ne._multiTarget && this._bindGeometryRendering(Ne), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Me.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, Ne) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, Ne)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Me.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, Ne) : Me.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, Ne), this.useLogarithmicDepth && this._scene && (0, Be.m)(te, Ne, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(Ne), this._setEngineBasedOnBlendMode(ee), Ne._multiTarget && vP.c._BindZeroAlphaDiscard(Me, Ne);
        let le = !1;
        try {
          vP.c._BindAttachmentsForEffect(Me, Ne) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Ne), this._useInstancing ? this._scene?.forceWireframe ? Me.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Me.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Me.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Me.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), le = !0)
        } finally {
          vP.c._RestoreAttachments(Me)
        }
        return le ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ee = this._engine;
        let Pe;
        return ee.setState && (ee.setState(!1), this.forceDepthWrite && ee.setDepthWrite(!0)), Pe = this.blendMode === Ze.BLENDMODE_MULTIPLYADD ? this._render(Ze.BLENDMODE_MULTIPLY) + this._render(Ze.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Pe
      }
      _onDispose() {}
      dispose() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ee && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ee && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Pe, Ne), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ee = this._scene.jW.indexOf(this);
          ee > -1 && this._scene.jW.splice(ee, 1), this._scene._activeParticleSystems.dispose()
        }
        this.K8.notifyObservers(this), this.K8.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    pP.ForceGLSL = !1;
    var AP, nP = Ne(43137);
    ! function(ee) {
      ee[ee.ATTACHED = 0] = "ATTACHED", ee[ee.END = 1] = "END"
    }(AP || (AP = {}));
    class UP {
      constructor(ee) {
        if (this.particleSystem = ee, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ee.emitter || !ee.emitter.dispose) {
          const Pe = (0, nP.d)("BABYLON.AbstractMesh");
          ee.emitter = new Pe("SubemitterSystemEmitter", ee.W4()), ee._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ee = this.particleSystem.emitter;
        if (ee) {
          if (ee instanceof ye.q) ee = ee.clone();
          else if (-1 !== ee.getClassName().indexOf("Mesh")) {
            ee = new((0, nP.d)("BABYLON.Mesh"))("", ee.W4()), ee.isVisible = !1
          }
        } else ee = new ye.q;
        const Pe = new UP(this.particleSystem.clone(this.particleSystem.name, ee));
        return Pe.particleSystem.name += "Clone", Pe.type = this.type, Pe.inheritDirection = this.inheritDirection, Pe.inheritedVelocityAmount = this.inheritedVelocityAmount, Pe.particleSystem._disposeEmitterOnDispose = !0, Pe.particleSystem.disposeOnStop = !0, Pe
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = {};
        return Pe.type = this.type, Pe.inheritDirection = this.inheritDirection, Pe.inheritedVelocityAmount = this.inheritedVelocityAmount, Pe.particleSystem = this.particleSystem.serialize(ee), Pe
      }
      static _ParseParticleSystem(ee, Pe, Ne) {
        throw (0, we.m)("ParseParticle")
      }
      static Parse(ee, Pe, Ne) {
        const Me = ee.particleSystem,
          qe = new UP(UP._ParseParticleSystem(Me, Pe, Ne, !0));
        return qe.type = ee.type, qe.inheritDirection = ee.inheritDirection, qe.inheritedVelocityAmount = ee.inheritedVelocityAmount, qe.particleSystem._isSubEmitter = !0, qe
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var wP = Ne(43016),
      EP = Ne(43177);
    const TP = () => {};
    class oP {
      constructor() {
        this.particlePositionGenerator = TP, this.particleDestinationGenerator = TP, this.particleDirectionGenerator = TP
      }
      startDirectionFunction(ee, Pe, Ne, Me) {
        const qe = ye.k.Cz[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== TP) this.particleDirectionGenerator(-1, Ne, qe);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== TP) {
          this.particleDestinationGenerator(-1, Ne, qe);
          const ee = ye.k.Cz[1];
          qe.subtractToRef(Ne.position, ee), ee.scaleToRef(1 / Ne.lifeTime, qe)
        } else qe.set(0, 0, 0);
        Me ? Pe.hC(qe) : ye.q.TransformNormalToRef(qe, ee, Pe)
      }
      startPositionFunction(ee, Pe, Ne, Me) {
        const qe = ye.k.Cz[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== TP ? this.particlePositionGenerator(-1, Ne, qe) : qe.set(0, 0, 0), Me ? Pe.hC(qe) : ye.q.TransformCoordinatesToRef(qe, ee, Pe)
      }
      clone() {
        const ee = new oP;
        return Re.b.DeepCopy(this, ee), ee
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
    const gP = ye.q.Zero(),
      GP = ye.q.Zero(),
      rP = ye.q.Zero();
    class BP {
      constructor() {
        this.strength = 0, this.position = ye.q.Zero()
      }
      _processParticle(ee, Pe) {
        this.position.subtractToRef(ee.position, gP);
        const Ne = gP.lengthSquared() + 1;
        gP.normalize().scaleToRef(this.strength / Ne, GP), GP.scaleToRef(Pe._tempScaledUpdateSpeed, rP), ee.direction.addInPlace(rP)
      }
      serialize() {
        return {
          position: this.position.wNe(),
          strength: this.strength
        }
      }
    }
    const CP = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class fP extends pP {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ee => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Pe = Math.floor(Math.random() * this._subEmitters.length);
          for (const Ne of this._subEmitters[Pe])
            if (1 === Ne.type) {
              const Pe = Ne.clone();
              ee._inheritParticleInfoToSubEmitter(Pe), Pe.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Pe.particleSystem), Pe.particleSystem.start()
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
        this._flowMap !== ee && (this._flowMap = ee, this._flowMapUpdate && (JP(this._flowMapUpdate), this._flowMapUpdate = null), ee && (this._flowMapUpdate = {
          process: ee => {
            const Pe = this.W4()?.getTransformMatrix();
            this._flowMap._processParticle(ee, this.flowMapStrength * this._tempScaledUpdateSpeed, Pe)
          },
          previousItem: null,
          nextItem: null
        }, DP(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ee) {
        super.addAttractor(ee), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ee => {
            for (const Pe of this._attractors) Pe._processParticle(ee, this)
          },
          previousItem: null,
          nextItem: null
        }, DP(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ee) {
        super.removeAttractor(ee), 0 === this._attractors.length && this._attractorUpdate && JP(this._attractorUpdate)
      }
      start() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ee)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ee of this.subEmitters) ee instanceof fP ? this._subEmitters.push([new UP(ee)]) : ee instanceof UP ? this._subEmitters.push([ee]) : ee instanceof Array && this._subEmitters.push(ee)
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
          const Pe = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ee._properties.attachedSubEmitters = [];
          for (const Ne of Pe)
            if (0 === Ne.type) {
              const Pe = Ne.clone();
              ee._properties.attachedSubEmitters.push(Pe), Pe.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ee && this.particles)
          for (const Ne of this.particles)
            if (Ne._properties.attachedSubEmitters)
              for (let ee = Ne._properties.attachedSubEmitters.length - 1; ee >= 0; ee -= 1) Ne._properties.attachedSubEmitters[ee].dispose();
        if (Pe && this.activeSubSystems)
          for (let Ne = this.activeSubSystems.length - 1; Ne >= 0; Ne -= 1) this.activeSubSystems[Ne].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ee = 0; ee < this._subEmitters.length; ee++)
            for (const Pe of this._subEmitters[ee]) Pe.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ee, Pe, Ne, Me) {
        let qe;
        qe = Ne instanceof wP.d ? null : Ne;
        const Ye = (0, nP.d)("BABYLON.Texture");
        if (Ye && qe)
          if (ee.texture) Pe.particleTexture = Ye.Parse(ee.texture, qe, Me);
          else if (ee.textureName) {
          const Ne = ee.textureSettings;
          if (Pe.particleTexture = new Ye(Me + ee.textureName, qe, !1, void 0 === ee.invertY || ee.invertY, Ne ? Ne.samplingMode : void 0), Pe.particleTexture.name = ee.textureName, Ne) {
            const ee = Pe.particleTexture;
            for (const Pe of CP) void 0 !== Ne[Pe] && (ee[Pe] = Ne[Pe])
          }
        }
        if (ee.emitterId || 0 === ee.emitterId || void 0 !== ee.emitter ? (ee.emitterId || 0 === ee.emitterId) && qe ? (Pe.emitter = qe.getLastMeshById(ee.emitterId), Pe.emitter || (Pe.emitter = ye.q.Zero())) : Pe.emitter = ye.q.FromArray(ee.emitter) : Pe.emitter = ye.q.Zero(), Pe.isLocal = !!ee.isLocal, void 0 !== ee.renderingGroupId && (Pe.renderingGroupId = ee.renderingGroupId), void 0 !== ee.isBillboardBased && (Pe.isBillboardBased = ee.isBillboardBased), void 0 !== ee.billboardMode && (Pe.billboardMode = ee.billboardMode), void 0 !== ee.useLogarithmicDepth && (Pe.useLogarithmicDepth = ee.useLogarithmicDepth), ee.animations) {
          for (let Ne = 0; Ne < ee.animations.length; Ne++) {
            const Me = ee.animations[Ne],
              qe = (0, nP.d)("BABYLON.Animation");
            qe && Pe.animations.push(qe.Parse(Me))
          }
          Pe.beginAnimationOnStart = ee.beginAnimationOnStart, Pe.beginAnimationFrom = ee.beginAnimationFrom, Pe.beginAnimationTo = ee.beginAnimationTo, Pe.beginAnimationLoop = ee.beginAnimationLoop
        }
        if (ee.autoAnimate && qe && qe.beginAnimation(Pe, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), Pe.startDelay = 0 | ee.startDelay, Pe.minAngularSpeed = ee.minAngularSpeed, Pe.maxAngularSpeed = ee.maxAngularSpeed, Pe.minSize = ee.minSize, Pe.maxSize = ee.maxSize, ee.minScaleX && (Pe.minScaleX = ee.minScaleX, Pe.maxScaleX = ee.maxScaleX, Pe.minScaleY = ee.minScaleY, Pe.maxScaleY = ee.maxScaleY), void 0 !== ee.preWarmCycles && (Pe.preWarmCycles = ee.preWarmCycles, Pe.preWarmStepOffset = ee.preWarmStepOffset), void 0 !== ee.minInitialRotation && (Pe.minInitialRotation = ee.minInitialRotation, Pe.maxInitialRotation = ee.maxInitialRotation), Pe.minLifeTime = ee.minLifeTime, Pe.maxLifeTime = ee.maxLifeTime, Pe.minEmitPower = ee.minEmitPower, Pe.maxEmitPower = ee.maxEmitPower, Pe.emitRate = ee.emitRate, Pe.gravity = ye.q.FromArray(ee.gravity), ee.noiseStrength && (Pe.noiseStrength = ye.q.FromArray(ee.noiseStrength)), Pe.color1 = Qe.f.FromArray(ee.color1), Pe.color2 = Qe.f.FromArray(ee.color2), Pe.colorDead = Qe.f.FromArray(ee.colorDead), Pe.updateSpeed = ee.updateSpeed, Pe.targetStopDuration = ee.targetStopDuration, Pe.blendMode = ee.blendMode, ee.colorGradients)
          for (const ye of ee.colorGradients) Pe.addColorGradient(ye.gradient, Qe.f.FromArray(ye.color1), ye.color2 ? Qe.f.FromArray(ye.color2) : void 0);
        if (ee.rampGradients) {
          for (const Ne of ee.rampGradients) Pe.addRampGradient(Ne.gradient, Qe.d.FromArray(Ne.color));
          Pe.useRampGradients = ee.useRampGradients
        }
        if (ee.colorRemapGradients)
          for (const ye of ee.colorRemapGradients) Pe.addColorRemapGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.alphaRemapGradients)
          for (const ye of ee.alphaRemapGradients) Pe.addAlphaRemapGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.sizeGradients)
          for (const ye of ee.sizeGradients) Pe.addSizeGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.angularSpeedGradients)
          for (const ye of ee.angularSpeedGradients) Pe.addAngularSpeedGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.velocityGradients)
          for (const ye of ee.velocityGradients) Pe.addVelocityGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.dragGradients)
          for (const ye of ee.dragGradients) Pe.addDragGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.emitRateGradients)
          for (const ye of ee.emitRateGradients) Pe.addEmitRateGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.startSizeGradients)
          for (const ye of ee.startSizeGradients) Pe.addStartSizeGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.lifeTimeGradients)
          for (const ye of ee.lifeTimeGradients) Pe.addLifeTimeGradient(ye.gradient, void 0 !== ye.factor1 ? ye.factor1 : ye.factor, ye.factor2);
        if (ee.limitVelocityGradients) {
          for (const Ne of ee.limitVelocityGradients) Pe.addLimitVelocityGradient(Ne.gradient, void 0 !== Ne.factor1 ? Ne.factor1 : Ne.factor, Ne.factor2);
          Pe.limitVelocityDamping = ee.limitVelocityDamping
        }
        if (ee.noiseTexture && qe) {
          const Ne = (0, nP.d)("BABYLON.ProceduralTexture");
          Pe.noiseTexture = Ne.Parse(ee.noiseTexture, qe, Me)
        }
        let te;
        if (ee.particleEmitterType) {
          switch (ee.particleEmitterType.type) {
            case "SphereParticleEmitter":
              te = new ue;
              break;
            case "SphereDirectedParticleEmitter":
              te = new He;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              te = new Ve;
              break;
            case "ConeDirectedParticleEmitter":
              te = new Fe;
              break;
            case "CylinderParticleEmitter":
              te = new Xe;
              break;
            case "CylinderDirectedParticleEmitter":
              te = new de;
              break;
            case "HemisphericParticleEmitter":
              te = new he;
              break;
            case "PointParticleEmitter":
              te = new me;
              break;
            case "MeshParticleEmitter":
              te = new Se;
              break;
            case "CustomParticleEmitter":
              te = new oP;
              break;
            default:
              te = new xe.c
          }
          te.parse(ee.particleEmitterType, qe)
        } else te = new xe.c, te.parse(ee, qe);
        Pe.particleEmitterType = te, Pe.startSpriteCellID = ee.startSpriteCellID, Pe.endSpriteCellID = ee.endSpriteCellID, Pe.spriteCellLoop = ee.spriteCellLoop ?? !0, Pe.spriteCellWidth = ee.spriteCellWidth, Pe.spriteCellHeight = ee.spriteCellHeight, Pe.spriteCellChangeSpeed = ee.spriteCellChangeSpeed, Pe.spriteRandomStartCell = ee.spriteRandomStartCell, Pe.disposeOnStop = ee.disposeOnStop ?? !1, Pe.manualEmitCount = ee.manualEmitCount ?? -1
      }
      static Parse(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          qe = arguments.length > 4 ? arguments[4] : void 0;
        const Ye = ee.name;
        let te, le, se = null,
          xe = null;
        if (Pe instanceof wP.d ? te = Pe : (le = Pe, te = le.IH()), ee.customShader && (0, we.e)(te.createEffectForParticles)) {
          xe = ee.customShader;
          const Pe = xe.shaderOptions.defines.length > 0 ? xe.shaderOptions.defines.join("\n") : "";
          se = te.createEffectForParticles(xe.shaderPath.fragmentElement, xe.shaderOptions.uniforms, xe.shaderOptions.samplers, Pe)
        }
        const Re = new fP(Ye, qe || ee.capacity, Pe, se, ee.isAnimationSheetEnabled);
        if (Re.customShader = xe, Re._rootUrl = Ne, ee.id && (Re.id = ee.id), ee.subEmitters) {
          Re.subEmitters = [];
          for (const Me of ee.subEmitters) {
            const ee = [];
            for (const qe of Me) ee.push(UP.Parse(qe, Pe, Ne));
            Re.subEmitters.push(ee)
          }
        }
        if (ee.attractors)
          for (const Qe of ee.attractors) {
            const ee = new BP;
            ee.position = ye.q.FromArray(Qe.position), ee.strength = Qe.strength, Re.addAttractor(ee)
          }
        return fP._Parse(ee, Re, Pe, Ne), ee.textureMask && (Re.textureMask = Qe.f.FromArray(ee.textureMask)), ee.worldOffset && (Re.worldOffset = ye.q.FromArray(ee.worldOffset)), ee.preventAutoStart && (Re.preventAutoStart = ee.preventAutoStart), ee.metadata && (Re.metadata = ee.metadata), Me || Re.preventAutoStart || Re.start(), Re
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pe = {};
        if (fP._Serialize(Pe, this, ee), Pe.textureMask = this.textureMask.wNe(), Pe.customShader = this.customShader, Pe.preventAutoStart = this.preventAutoStart, Pe.worldOffset = this.worldOffset.wNe(), this.metadata && (Pe.metadata = this.metadata), this.subEmitters) {
          Pe.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const Ne of this._subEmitters) {
            const Me = [];
            for (const Pe of Ne) Pe.particleSystem.doNotSerialize || Me.push(Pe.serialize(ee));
            Pe.subEmitters.push(Me)
          }
        }
        if (this._attractors && this._attractors.length) {
          Pe.attractors = [];
          for (const ee of this._attractors) Pe.attractors.push(ee.serialize())
        }
        return Pe
      }
      static _Serialize(ee, Pe, Ne) {
        if (ee.name = Pe.name, ee.id = Pe.id, ee.capacity = Pe.getCapacity(), ee.disposeOnStop = Pe.disposeOnStop, ee.manualEmitCount = Pe.manualEmitCount, Pe.emitter.position) {
          const Ne = Pe.emitter;
          ee.emitterId = Ne.id
        } else {
          const Ne = Pe.emitter;
          ee.emitter = Ne.wNe()
        }
        if (Pe.particleEmitterType && (ee.particleEmitterType = Pe.particleEmitterType.serialize()), Pe.particleTexture)
          if (Ne) ee.texture = Pe.particleTexture.serialize();
          else {
            const Ne = Pe.particleTexture;
            ee.textureName = Pe.particleTexture.name, ee.invertY = !!Ne._invertY;
            const Me = {};
            for (const ee of CP) Me[ee] = Ne[ee];
            Me.samplingMode = Ne.samplingMode, ee.textureSettings = Me
          } ee.isLocal = Pe.isLocal, EP.e.AppendSerializedAnimations(Pe, ee), ee.beginAnimationOnStart = Pe.beginAnimationOnStart, ee.beginAnimationFrom = Pe.beginAnimationFrom, ee.beginAnimationTo = Pe.beginAnimationTo, ee.beginAnimationLoop = Pe.beginAnimationLoop, ee.startDelay = Pe.startDelay, ee.renderingGroupId = Pe.renderingGroupId, ee.isBillboardBased = Pe.isBillboardBased, ee.billboardMode = Pe.billboardMode, ee.minAngularSpeed = Pe.minAngularSpeed, ee.maxAngularSpeed = Pe.maxAngularSpeed, ee.minSize = Pe.minSize, ee.maxSize = Pe.maxSize, ee.minScaleX = Pe.minScaleX, ee.maxScaleX = Pe.maxScaleX, ee.minScaleY = Pe.minScaleY, ee.maxScaleY = Pe.maxScaleY, ee.minEmitPower = Pe.minEmitPower, ee.maxEmitPower = Pe.maxEmitPower, ee.minLifeTime = Pe.minLifeTime, ee.maxLifeTime = Pe.maxLifeTime, ee.emitRate = Pe.emitRate, ee.gravity = Pe.gravity.wNe(), ee.noiseStrength = Pe.noiseStrength.wNe(), ee.color1 = Pe.color1.wNe(), ee.color2 = Pe.color2.wNe(), ee.colorDead = Pe.colorDead.wNe(), ee.updateSpeed = Pe.updateSpeed, ee.targetStopDuration = Pe.targetStopDuration, ee.blendMode = Pe.blendMode, ee.preWarmCycles = Pe.preWarmCycles, ee.preWarmStepOffset = Pe.preWarmStepOffset, ee.minInitialRotation = Pe.minInitialRotation, ee.maxInitialRotation = Pe.maxInitialRotation, ee.startSpriteCellID = Pe.startSpriteCellID, ee.spriteCellLoop = Pe.spriteCellLoop, ee.endSpriteCellID = Pe.endSpriteCellID, ee.spriteCellChangeSpeed = Pe.spriteCellChangeSpeed, ee.spriteCellWidth = Pe.spriteCellWidth, ee.spriteCellHeight = Pe.spriteCellHeight, ee.spriteRandomStartCell = Pe.spriteRandomStartCell, ee.isAnimationSheetEnabled = Pe.isAnimationSheetEnabled, ee.useLogarithmicDepth = Pe.useLogarithmicDepth;
        const Me = Pe.getColorGradients();
        if (Me) {
          ee.colorGradients = [];
          for (const Pe of Me) {
            const Ne = {
              gradient: Pe.gradient,
              color1: Pe.color1.wNe()
            };
            Pe.color2 ? Ne.color2 = Pe.color2.wNe() : Ne.color2 = Pe.color1.wNe(), ee.colorGradients.push(Ne)
          }
        }
        const qe = Pe.getRampGradients();
        if (qe) {
          ee.rampGradients = [];
          for (const Pe of qe) {
            const Ne = {
              gradient: Pe.gradient,
              color: Pe.color.wNe()
            };
            ee.rampGradients.push(Ne)
          }
          ee.useRampGradients = Pe.useRampGradients
        }
        const ye = Pe.getColorRemapGradients();
        if (ye) {
          ee.colorRemapGradients = [];
          for (const Pe of ye) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.colorRemapGradients.push(Ne)
          }
        }
        const Ye = Pe.getAlphaRemapGradients();
        if (Ye) {
          ee.alphaRemapGradients = [];
          for (const Pe of Ye) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.alphaRemapGradients.push(Ne)
          }
        }
        const te = Pe.getSizeGradients();
        if (te) {
          ee.sizeGradients = [];
          for (const Pe of te) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.sizeGradients.push(Ne)
          }
        }
        const le = Pe.getAngularSpeedGradients();
        if (le) {
          ee.angularSpeedGradients = [];
          for (const Pe of le) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.angularSpeedGradients.push(Ne)
          }
        }
        const se = Pe.getVelocityGradients();
        if (se) {
          ee.velocityGradients = [];
          for (const Pe of se) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.velocityGradients.push(Ne)
          }
        }
        const Qe = Pe.getDragGradients();
        if (Qe) {
          ee.dragGradients = [];
          for (const Pe of Qe) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.dragGradients.push(Ne)
          }
        }
        const xe = Pe.getEmitRateGradients();
        if (xe) {
          ee.emitRateGradients = [];
          for (const Pe of xe) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.emitRateGradients.push(Ne)
          }
        }
        const Re = Pe.getStartSizeGradients();
        if (Re) {
          ee.startSizeGradients = [];
          for (const Pe of Re) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.startSizeGradients.push(Ne)
          }
        }
        const Le = Pe.getLifeTimeGradients();
        if (Le) {
          ee.lifeTimeGradients = [];
          for (const Pe of Le) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.lifeTimeGradients.push(Ne)
          }
        }
        const me = Pe.getLimitVelocityGradients();
        if (me) {
          ee.limitVelocityGradients = [];
          for (const Pe of me) {
            const Ne = {
              gradient: Pe.gradient,
              factor1: Pe.factor1
            };
            void 0 !== Pe.factor2 ? Ne.factor2 = Pe.factor2 : Ne.factor2 = Pe.factor1, ee.limitVelocityGradients.push(Ne)
          }
          ee.limitVelocityDamping = Pe.limitVelocityDamping
        }
        Pe.noiseTexture && (ee.noiseTexture = Pe.noiseTexture.serialize())
      }
      clone(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = {
          ...this._customWrappers
        };
        let qe = null;
        const ye = this._engine;
        if ((0, we.e)(ye.createEffectForParticles) && null != this.customShader) {
          qe = this.customShader;
          const ee = qe.shaderOptions.defines.length > 0 ? qe.shaderOptions.defines.join("\n") : "",
            Pe = ye.createEffectForParticles(qe.shaderPath.fragmentElement, qe.shaderOptions.uniforms, qe.shaderOptions.samplers, ee);
          Me[0] ? Me[0].effect = Pe : this.setCustomEffect(Pe, 0)
        }
        const Ye = this.serialize(Ne),
          te = !1 === Ne && this.particleTexture ? this.particleTexture.clone() : null;
        te && (Ye.textureName = void 0);
        const le = fP.Parse(Ye, this._scene || this._engine, this._rootUrl);
        return le.name = ee, le.customShader = qe, le._customWrappers = Me, te && (le.particleTexture = te), void 0 === Pe && (Pe = this.emitter), this.noiseTexture && (le.noiseTexture = this.noiseTexture.clone()), le.emitter = Pe, this.preventAutoStart || le.start(), le
      }
    }
    fP.BILLBOARDMODE_Y = 2, fP.BILLBOARDMODE_ALL = 7, fP.BILLBOARDMODE_STRETCHED = 8, fP.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let IP = !1;
    IP || (IP = !0, UP._ParseParticleSystem = fP.Parse)
  },
  65827: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      SkyMaterial: () => de,
      _MaxColorValueForRenderTarget: () => Xe
    });
    var Me = Ne(43148),
      qe = Ne(43155),
      ye = Ne(43177),
      Ye = Ne(43529),
      te = Ne(43426),
      le = Ne(43487),
      se = Ne(65796),
      Qe = Ne(45482),
      xe = Ne(43232),
      Re = Ne(43137),
      Le = Ne(43505),
      me = Ne(43493),
      he = Ne(43473),
      ue = Ne(43465);
    class He extends te.c {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function Xe(ee) {
      switch (ee) {
        case se.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case se.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let de = (() => {
      var ee;
      let Pe, te, se, Re, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De, Je = le.e,
        ve = [],
        pe = [],
        Ae = [],
        ne = [],
        Ue = [],
        we = [],
        Ee = [],
        Te = [],
        oe = [],
        ge = [],
        Ge = [],
        re = [],
        Be = [],
        Ce = [],
        fe = [],
        Ie = [],
        ie = [],
        Oe = [],
        ce = [],
        ae = [],
        be = [],
        eP = [],
        PP = [],
        NP = [],
        MP = [],
        qP = [],
        yP = [],
        YP = [],
        tP = [],
        lP = [];
      return ee = class extends Je {
        constructor(ee, Pe) {
          super(ee, Pe, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Me.l)(this, ve, 1), this.turbidity = ((0, Me.l)(this, pe), (0, Me.l)(this, Ae, 10)), this.rayleigh = ((0, Me.l)(this, ne), (0, Me.l)(this, Ue, 2)), this.mieCoefficient = ((0, Me.l)(this, we), (0, Me.l)(this, Ee, .005)), this.mieDirectionalG = ((0, Me.l)(this, Te), (0, Me.l)(this, oe, .8)), this.distance = ((0, Me.l)(this, ge), (0, Me.l)(this, Ge, 500)), this.inclination = ((0, Me.l)(this, re), (0, Me.l)(this, Be, .49)), this.azimuth = ((0, Me.l)(this, Ce), (0, Me.l)(this, fe, .25)), this.sunPosition = ((0, Me.l)(this, Ie), (0, Me.l)(this, ie, new Ye.k(0, 100, 0))), this.useSunPosition = ((0, Me.l)(this, Oe), (0, Me.l)(this, ce, !1)), this.cameraOffset = ((0, Me.l)(this, ae), (0, Me.l)(this, be, Ye.k.Zero())), this.up = ((0, Me.l)(this, eP), (0, Me.l)(this, PP, Ye.k.Up())), this.dithering = ((0, Me.l)(this, NP), (0, Me.l)(this, MP, !1)), this.rawHdrOutput = ((0, Me.l)(this, qP), (0, Me.l)(this, yP, !1)), this.cloudiness = ((0, Me.l)(this, YP), (0, Me.l)(this, tP, 0)), this._cameraPosition = ((0, Me.l)(this, lP), Ye.k.Zero()), this._skyOrientation = new Ye.g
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
        isReadyForSubMesh(Pe, Ne) {
          const Me = Ne._drawWrapper;
          if (this.isFrozen && Me.effect && Me._wasPreviouslyReady) return !0;
          Ne.materialDefines || (Ne.materialDefines = new He);
          const qe = Ne.materialDefines,
            ye = this.W4();
          if (this._isReadyForSubMesh(Ne)) return !0;
          if ((0, ue._)(Pe, ye, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, qe, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, ue.O)(Pe, qe, !0, !1), qe.IMAGEPROCESSINGPOSTPROCESS !== ye.imageProcessingConfiguration.applyByPostProcess && qe.markAsMiscDirty(), qe.DITHER !== this.dithering && qe.markAsMiscDirty(), qe.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && qe.markAsMiscDirty(), qe.isDirty) {
            qe.markAsProcessed(), ye.resetCachedMaterial();
            const Pe = new me.d;
            qe.FOG && Pe.addFallback(1, "FOG"), qe.IMAGEPROCESSINGPOSTPROCESS = ye.imageProcessingConfiguration.applyByPostProcess, qe.DITHER = this.dithering, qe.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Me = [Qe.f.PositionKind];
            qe.VERTEXCOLOR && Me.push(Qe.f.ColorKind);
            const Ye = "sky",
              te = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, he.c)(te);
            const le = qe.toString();
            Ne.setEffect(ye.IH().createEffect(Ye, {
              attributes: Me,
              uniformsNames: te,
              uniformBuffersNames: [],
              samplers: [],
              defines: le,
              fallbacks: Pe,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, ye.IH()), qe, this._materialContext)
          }
          return !(!Ne.effect || !Ne.effect.isReady()) && (qe._renderId = ye.getRenderId(), Me._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ee, Pe, Ne) {
          const Me = this.W4(),
            qe = Ne.materialDefines;
          if (!qe) return;
          const ye = Ne.effect;
          if (!ye) return;
          this._activeEffect = ye, this.bindOnlyWorldMatrix(ee), this._activeEffect.setMatrix("viewProjection", Me.getTransformMatrix()), this._mustRebind(Me, ye, Ne) && ((0, he.f)(ye, this, Me), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, ue.m)(qe, ye, Me)), Me.fogEnabled && Pe.applyFog && Me.fogMode !== xe.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", Me.getViewMatrix()), (0, ue.i)(Me, Pe, this._activeEffect, this.rawHdrOutput);
          const te = Me.activeCamera;
          if (te) {
            const ee = te.getWorldMatrix();
            this._cameraPosition.x = ee.m[12], this._cameraPosition.y = ee.m[13], this._cameraPosition.z = ee.m[14], this._activeEffect.setVector3("cameraPosition", Ye.h.Cz[0].hC(this._cameraPosition).KMe(Me.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ee = Me.IH()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", Xe(ee?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ee = Math.PI * (this.inclination - .5),
              Pe = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Pe) * Math.cos(ee), this.sunPosition.y = this.distance * Math.sin(-ee), this.sunPosition.z = this.distance * Math.sin(Pe) * Math.cos(ee), Ye.g.FromUnitVectorsToRef(Ye.k.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Pe, this._activeEffect, Ne)
        }
        getAnimatables() {
          return []
        }
        dispose(ee) {
          super.dispose(ee)
        }
        clone(Pe) {
          return ye.e.Clone((() => new ee(Pe, this.W4())), this)
        }
        serialize() {
          const ee = super.serialize();
          return ee.customType = "BABYLON.SkyMaterial", ee
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Pe, Ne, Me) {
          return ye.e.Parse((() => new ee(Pe.name, Ne)), Pe, Ne, Me)
        }
      }, (() => {
        const Ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(Je[Symbol.metadata] ?? null) : void 0;
        Pe = [(0, qe.K)()], te = [(0, qe.K)()], se = [(0, qe.K)()], Re = [(0, qe.K)()], de = [(0, qe.K)()], Ve = [(0, qe.K)()], Fe = [(0, qe.K)()], Se = [(0, qe.K)()], Ze = [(0, qe.G)()], je = [(0, qe.K)()], Ke = [(0, qe.G)()], ze = [(0, qe.G)()], We = [(0, qe.K)()], ke = [(0, qe.K)()], De = [(0, qe.K)()], (0, Me.j)(null, null, Pe, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ee => "luminance" in ee,
            get: ee => ee.luminance,
            set: (ee, Pe) => {
              ee.luminance = Pe
            }
          },
          metadata: Ne
        }, ve, pe), (0, Me.j)(null, null, te, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ee => "turbidity" in ee,
            get: ee => ee.turbidity,
            set: (ee, Pe) => {
              ee.turbidity = Pe
            }
          },
          metadata: Ne
        }, Ae, ne), (0, Me.j)(null, null, se, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ee => "rayleigh" in ee,
            get: ee => ee.rayleigh,
            set: (ee, Pe) => {
              ee.rayleigh = Pe
            }
          },
          metadata: Ne
        }, Ue, we), (0, Me.j)(null, null, Re, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ee => "mieCoefficient" in ee,
            get: ee => ee.mieCoefficient,
            set: (ee, Pe) => {
              ee.mieCoefficient = Pe
            }
          },
          metadata: Ne
        }, Ee, Te), (0, Me.j)(null, null, de, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ee => "mieDirectionalG" in ee,
            get: ee => ee.mieDirectionalG,
            set: (ee, Pe) => {
              ee.mieDirectionalG = Pe
            }
          },
          metadata: Ne
        }, oe, ge), (0, Me.j)(null, null, Ve, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ee => "distance" in ee,
            get: ee => ee.distance,
            set: (ee, Pe) => {
              ee.distance = Pe
            }
          },
          metadata: Ne
        }, Ge, re), (0, Me.j)(null, null, Fe, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ee => "inclination" in ee,
            get: ee => ee.inclination,
            set: (ee, Pe) => {
              ee.inclination = Pe
            }
          },
          metadata: Ne
        }, Be, Ce), (0, Me.j)(null, null, Se, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ee => "azimuth" in ee,
            get: ee => ee.azimuth,
            set: (ee, Pe) => {
              ee.azimuth = Pe
            }
          },
          metadata: Ne
        }, fe, Ie), (0, Me.j)(null, null, Ze, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ee => "sunPosition" in ee,
            get: ee => ee.sunPosition,
            set: (ee, Pe) => {
              ee.sunPosition = Pe
            }
          },
          metadata: Ne
        }, ie, Oe), (0, Me.j)(null, null, je, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSunPosition" in ee,
            get: ee => ee.useSunPosition,
            set: (ee, Pe) => {
              ee.useSunPosition = Pe
            }
          },
          metadata: Ne
        }, ce, ae), (0, Me.j)(null, null, Ke, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ee => "cameraOffset" in ee,
            get: ee => ee.cameraOffset,
            set: (ee, Pe) => {
              ee.cameraOffset = Pe
            }
          },
          metadata: Ne
        }, be, eP), (0, Me.j)(null, null, ze, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ee => "up" in ee,
            get: ee => ee.up,
            set: (ee, Pe) => {
              ee.up = Pe
            }
          },
          metadata: Ne
        }, PP, NP), (0, Me.j)(null, null, We, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ee => "dithering" in ee,
            get: ee => ee.dithering,
            set: (ee, Pe) => {
              ee.dithering = Pe
            }
          },
          metadata: Ne
        }, MP, qP), (0, Me.j)(null, null, ke, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ee => "rawHdrOutput" in ee,
            get: ee => ee.rawHdrOutput,
            set: (ee, Pe) => {
              ee.rawHdrOutput = Pe
            }
          },
          metadata: Ne
        }, yP, YP), (0, Me.j)(null, null, De, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ee => "cloudiness" in ee,
            get: ee => ee.cloudiness,
            set: (ee, Pe) => {
              ee.cloudiness = Pe
            }
          },
          metadata: Ne
        }, tP, lP), Ne && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ne
        })
      })(), ee._ShaderLoader = new Le.b((() => [Ne.e(396).then((() => Ne(68491))), Ne.e(391).then((() => Ne(68497)))]), (() => [Ne.e(406).then((() => Ne(68502))), Ne.e(401).then((() => Ne(68509)))])), ee
    })();
    (0, Re.g)("BABYLON.SkyMaterial", de)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);