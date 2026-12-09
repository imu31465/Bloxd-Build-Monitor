export const id = 311;
export const ids = [311];
export const modules = {
  57441: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(44532),
      Me = je(57446);
    class ae {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = je, this.Xre = [], this._maxBlockCapacity = Qe || 64, this._selectionContent = new le.e(1024), this._creationFunc = ee
      }
      update(ee, Qe, je) {
        Me.b._CreateBlocks(ee, Qe, je, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      dRe(ee) {
        for (let Qe = 0; Qe < this.blocks.length; Qe++) {
          this.blocks[Qe].addEntry(ee)
        }
      }
      RV(ee) {
        for (let Qe = 0; Qe < this.blocks.length; Qe++) {
          this.blocks[Qe].removeEntry(ee)
        }
      }
      select(ee, Qe) {
        this._selectionContent.reset();
        for (let je = 0; je < this.blocks.length; je++) {
          this.blocks[je].select(ee, this._selectionContent, Qe)
        }
        return Qe ? this._selectionContent.concat(this.Xre) : this._selectionContent.concatWithNoDuplicate(this.Xre), this._selectionContent
      }
      intersects(ee, Qe, je) {
        this._selectionContent.reset();
        for (let le = 0; le < this.blocks.length; le++) {
          this.blocks[le].intersects(ee, Qe, this._selectionContent, je)
        }
        return je ? this._selectionContent.concat(this.Xre) : this._selectionContent.concatWithNoDuplicate(this.Xre), this._selectionContent
      }
      intersectsRay(ee) {
        this._selectionContent.reset();
        for (let Qe = 0; Qe < this.blocks.length; Qe++) {
          this.blocks[Qe].intersectsRay(ee, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.Xre), this._selectionContent
      }
    }
    ae.CreationFuncForMeshes = (ee, Qe) => {
      const je = ee.wZ();
      !ee.isBlocked && je.boundingBox.intersectsMinMax(Qe.yre, Qe.Jre) && Qe.entries.push(ee)
    }, ae.CreationFuncForSubMeshes = (ee, Qe) => {
      ee.wZ().boundingBox.intersectsMinMax(Qe.yre, Qe.Jre) && Qe.entries.push(ee)
    }
  },
  57446: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(40916),
      Me = je(44733);
    class ae {
      constructor(ee, Qe, je, le, Me, ae) {
        this.entries = [], this.xre = new Array, this._capacity = je, this._depth = le, this._maxDepth = Me, this._creationFunc = ae, this._minPoint = ee, this._maxPoint = Qe, this.xre.push(ee.clone()), this.xre.push(Qe.clone()), this.xre.push(ee.clone()), this.xre[2].x = Qe.x, this.xre.push(ee.clone()), this.xre[3].y = Qe.y, this.xre.push(ee.clone()), this.xre[4].z = Qe.z, this.xre.push(Qe.clone()), this.xre[5].z = ee.z, this.xre.push(Qe.clone()), this.xre[6].x = ee.x, this.xre.push(Qe.clone()), this.xre[7].y = ee.y
      }
      get capacity() {
        return this._capacity
      }
      get yre() {
        return this._minPoint
      }
      get Jre() {
        return this._maxPoint
      }
      addEntry(ee) {
        if (this.blocks)
          for (let Qe = 0; Qe < this.blocks.length; Qe++) {
            this.blocks[Qe].addEntry(ee)
          } else this._creationFunc(ee, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ee) {
        if (this.blocks) {
          for (let Qe = 0; Qe < this.blocks.length; Qe++) {
            this.blocks[Qe].removeEntry(ee)
          }
          return
        }
        const Qe = this.entries.indexOf(ee);
        Qe > -1 && this.entries.splice(Qe, 1)
      }
      addEntries(ee) {
        for (let Qe = 0; Qe < ee.length; Qe++) {
          const je = ee[Qe];
          this.addEntry(je)
        }
      }
      select(ee, Qe, je) {
        if (Me.e.IsInFrustum(this.xre, ee)) {
          if (this.blocks) {
            for (let le = 0; le < this.blocks.length; le++) {
              this.blocks[le].select(ee, Qe, je)
            }
            return
          }
          je ? Qe.concat(this.entries) : Qe.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ee, Qe, je, le) {
        if (Me.e.IntersectsSphere(this._minPoint, this._maxPoint, ee, Qe)) {
          if (this.blocks) {
            for (let Me = 0; Me < this.blocks.length; Me++) {
              this.blocks[Me].intersects(ee, Qe, je, le)
            }
            return
          }
          le ? je.concat(this.entries) : je.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ee, Qe) {
        if (ee.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let je = 0; je < this.blocks.length; je++) {
              this.blocks[je].intersectsRay(ee, Qe)
            }
            return
          }
          Qe.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        ae._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ee, Qe, je, Me, Re, ne, Ye, re) {
        Ye.blocks = new Array;
        const oe = new le.q((Qe.x - ee.x) / 2, (Qe.y - ee.y) / 2, (Qe.z - ee.z) / 2);
        for (let le = 0; le < 2; le++)
          for (let Qe = 0; Qe < 2; Qe++)
            for (let Ke = 0; Ke < 2; Ke++) {
              const ie = ee.add(oe.multiplyByFloats(le, Qe, Ke)),
                Ae = ee.add(oe.multiplyByFloats(le + 1, Qe + 1, Ke + 1)),
                we = new ae(ie, Ae, Me, Re + 1, ne, re);
              we.addEntries(je), Ye.blocks.push(we)
            }
      }
    }
  },
  57449: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => oe
    });
    var le = je(44513),
      Me = je(40916),
      ae = je(44876),
      Re = je(57391),
      ne = je(44587),
      Ye = je(40933),
      re = je(57441);
    class oe {
      constructor(ee) {
        this.name = ne.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Re.B(Me.q.Zero(), new Me.q(1, 1, 1)), (ee = ee || Ye.b.LastCreatedScene) && (this.KN = ee, this.KN.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.KN.getActiveSubMeshCandidates = ee => this.getActiveSubMeshCandidates(ee), this.KN.getCollidingSubMeshCandidates = (ee, Qe) => this.getCollidingSubMeshCandidates(ee, Qe), this.KN.getIntersectingSubMeshCandidates = (ee, Qe) => this.getIntersectingSubMeshCandidates(ee, Qe))
      }
      register() {
        this.KN.onMeshRemovedObservable.add((ee => {
          const Qe = this.KN.selectionOctree;
          if (void 0 !== Qe && null !== Qe) {
            const je = Qe.Xre.indexOf(ee); - 1 !== je && Qe.Xre.splice(je, 1)
          }
        })), this.KN.onMeshImportedObservable.add((ee => {
          const Qe = this.KN.selectionOctree;
          void 0 !== Qe && null !== Qe && Qe.dRe(ee)
        }))
      }
      getActiveMeshCandidates() {
        return this.KN.eoe?.select(this.KN.frustumPlanes) || this.KN._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ee) {
        if (ee._submeshesOctree && ee.useOctreeForRenderingSelection) {
          return ee._submeshesOctree.select(this.KN.frustumPlanes)
        }
        return this.KN._getDefaultSubMeshCandidates(ee)
      }
      getIntersectingSubMeshCandidates(ee, Qe) {
        if (ee._submeshesOctree && ee.useOctreeForPicking) {
          Re.B.TransformToRef(Qe, ee.getWorldMatrix(), this._tempRay);
          return ee._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.KN._getDefaultSubMeshCandidates(ee)
      }
      getCollidingSubMeshCandidates(ee, Qe) {
        if (ee._submeshesOctree && ee.useOctreeForCollisions) {
          const je = Qe._velocityWorldLength + Math.max(Qe._radius.x, Qe._radius.y, Qe._radius.z);
          return ee._submeshesOctree.intersects(Qe._basePointWorld, je)
        }
        return this.KN._getDefaultSubMeshCandidates(ee)
      }
      rebuild() {}
      dispose() {}
    }
    let Ke = !1;
    Ke || (Ke = !0, le.i.prototype.createOrUpdateSelectionOctree = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        je = this._getComponent(ne.b.NAME_OCTREE);
      je || (je = new oe(this), this.pRe(je)), this.eoe || (this.eoe = new re.b(re.b.CreationFuncForMeshes, ee, Qe));
      const le = this.getWorldExtends();
      return this.eoe.update(le.min, le.max, this.meshes), this.eoe
    }, Object.defineProperty(le.i.prototype, "selectionOctree", {
      get: function() {
        return this.eoe
      },
      enumerable: !0,
      configurable: !0
    }), ae.c.prototype.createOrUpdateSubmeshesOctree = function() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const je = this.yE();
      let le = je._getComponent(ne.b.NAME_OCTREE);
      le || (le = new oe(je), je.pRe(le)), this._submeshesOctree || (this._submeshesOctree = new re.b(re.b.CreationFuncForSubMeshes, ee, Qe)), this.computeWorldMatrix(!0);
      const Me = this.wZ().boundingBox;
      return this._submeshesOctree.update(Me.minimumWorld, Me.maximumWorld, this.fT), this._submeshesOctree
    })
  },
  57391: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => Ke,
      e: () => ze,
      g: () => fe,
      k: () => we,
      m: () => Ae,
      o: () => te,
      s: () => ge,
      u: () => he,
      w: () => Fe,
      x: () => Ge
    });
    var le = je(40920),
      Me = je(40916),
      ae = je(40924),
      Re = je(44722),
      ne = je(44554),
      Ye = je(40933),
      re = je(44619);
    const oe = {
      internalPickerForMesh: void 0
    };
    class Ke {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : le.c;
        this.origin = ee, this.direction = Qe, this.length = je, this.epsilon = Me
      }
      clone() {
        return new Ke(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const le = Ke._TmpVector3[0].fle(ee.x - je, ee.y - je, ee.z - je),
          Me = Ke._TmpVector3[1].fle(Qe.x + je, Qe.y + je, Qe.z + je);
        let ae, Re, ne, Ye, re = 0,
          oe = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < le.x || this.origin.x > Me.x) return !1
        } else if (ae = 1 / this.direction.x, Re = (le.x - this.origin.x) * ae, ne = (Me.x - this.origin.x) * ae, ne === -1 / 0 && (ne = 1 / 0), Re > ne && (Ye = Re, Re = ne, ne = Ye), re = Math.max(Re, re), oe = Math.min(ne, oe), re > oe) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < le.y || this.origin.y > Me.y) return !1
        } else if (ae = 1 / this.direction.y, Re = (le.y - this.origin.y) * ae, ne = (Me.y - this.origin.y) * ae, ne === -1 / 0 && (ne = 1 / 0), Re > ne && (Ye = Re, Re = ne, ne = Ye), re = Math.max(Re, re), oe = Math.min(ne, oe), re > oe) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < le.z || this.origin.z > Me.z) return !1
        } else if (ae = 1 / this.direction.z, Re = (le.z - this.origin.z) * ae, ne = (Me.z - this.origin.z) * ae, ne === -1 / 0 && (ne = 1 / 0), Re > ne && (Ye = Re, Re = ne, ne = Ye), re = Math.max(Re, re), oe = Math.min(ne, oe), re > oe) return !1;
        return !0
      }
      intersectsBox(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ee.minimum, ee.maximum, Qe)
      }
      intersectsSphere(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = ee.center.x - this.origin.x,
          le = ee.center.y - this.origin.y,
          Me = ee.center.z - this.origin.z,
          ae = je * je + le * le + Me * Me,
          Re = ee.radius + Qe,
          ne = Re * Re;
        if (ae <= ne) return !0;
        const Ye = je * this.direction.x + le * this.direction.y + Me * this.direction.z;
        if (Ye < 0) return !1;
        return ae - Ye * Ye <= ne
      }
      intersectsTriangle(ee, Qe, je) {
        const le = Ke._TmpVector3[0],
          ae = Ke._TmpVector3[1],
          ne = Ke._TmpVector3[2],
          Ye = Ke._TmpVector3[3],
          re = Ke._TmpVector3[4];
        Qe.subtractToRef(ee, le), je.subtractToRef(ee, ae), Me.q.CrossToRef(this.direction, ae, ne);
        const oe = Me.q.Dot(le, ne);
        if (0 === oe) return null;
        const ie = 1 / oe;
        this.origin.subtractToRef(ee, Ye);
        const Ae = Me.q.Dot(Ye, ne) * ie;
        if (Ae < -this.epsilon || Ae > 1 + this.epsilon) return null;
        Me.q.CrossToRef(Ye, le, re);
        const we = Me.q.Dot(this.direction, re) * ie;
        if (we < -this.epsilon || Ae + we > 1 + this.epsilon) return null;
        const fe = Me.q.Dot(ae, re) * ie;
        return fe > this.length || fe < 0 ? null : new Re.e(1 - Ae - we, Ae, fe)
      }
      intersectsPlane(ee) {
        let Qe;
        const je = Me.q.Dot(ee.normal, this.direction);
        if (Math.abs(je) < 9.99999997475243e-7) return null;
        {
          const le = Me.q.Dot(ee.normal, this.origin);
          return Qe = (-ee.d - le) / je, Qe < 0 ? Qe < -9.99999997475243e-7 ? null : 0 : Qe
        }
      }
      intersectsAxis(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ee) {
          case "y": {
            const ee = (this.origin.y - Qe) / this.direction.y;
            return ee > 0 ? null : new Me.q(this.origin.x + this.direction.x * -ee, Qe, this.origin.z + this.direction.z * -ee)
          }
          case "x": {
            const ee = (this.origin.x - Qe) / this.direction.x;
            return ee > 0 ? null : new Me.q(Qe, this.origin.y + this.direction.y * -ee, this.origin.z + this.direction.z * -ee)
          }
          case "z": {
            const ee = (this.origin.z - Qe) / this.direction.z;
            return ee > 0 ? null : new Me.q(this.origin.x + this.direction.x * -ee, this.origin.y + this.direction.y * -ee, Qe)
          }
          default:
            return null
        }
      }
      poe(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ae = arguments.length > 4 ? arguments[4] : void 0,
          Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const ne = Me.m.Matrix[0];
        return ee.getWorldMatrix().invertToRef(ne), this._tmpRay ? Ke.TransformToRef(this, ne, this._tmpRay) : this._tmpRay = Ke.Transform(this, ne), ee.intersects(this._tmpRay, Qe, je, le, ae, Re)
      }
      intersectsMeshes(ee, Qe, je) {
        je ? je.length = 0 : je = [];
        for (let le = 0; le < ee.length; le++) {
          const Me = this.poe(ee[le], Qe);
          Me.hit && je.push(Me)
        }
        return je.sort(this._comparePickingInfo), je
      }
      _comparePickingInfo(ee, Qe) {
        return ee.distance < Qe.distance ? -1 : ee.distance > Qe.distance ? 1 : 0
      }
      intersectionSegment(ee, Qe, je) {
        const le = this.origin,
          ae = Me.m.Qf[0],
          Re = Me.m.Qf[1],
          ne = Me.m.Qf[2],
          Ye = Me.m.Qf[3];
        Qe.subtractToRef(ee, ae), this.direction.scaleToRef(Ke._Rayl, ne), le.addToRef(ne, Re), ee.subtractToRef(le, Ye);
        const re = Me.q.Dot(ae, ae),
          oe = Me.q.Dot(ae, ne),
          ie = Me.q.Dot(ne, ne),
          Ae = Me.q.Dot(ae, Ye),
          we = Me.q.Dot(ne, Ye),
          fe = re * ie - oe * oe;
        let Ne, Pe, me = fe,
          pe = fe;
        fe < Ke._Smallnum ? (Ne = 0, me = 1, Pe = we, pe = ie) : (Ne = oe * we - ie * Ae, Pe = re * we - oe * Ae, Ne < 0 ? (Ne = 0, Pe = we, pe = ie) : Ne > me && (Ne = me, Pe = we + oe, pe = ie)), Pe < 0 ? (Pe = 0, -Ae < 0 ? Ne = 0 : -Ae > re ? Ne = me : (Ne = -Ae, me = re)) : Pe > pe && (Pe = pe, -Ae + oe < 0 ? Ne = 0 : -Ae + oe > re ? Ne = me : (Ne = -Ae + oe, me = re));
        const ce = Math.abs(Ne) < Ke._Smallnum ? 0 : Ne / me,
          ve = Math.abs(Pe) < Ke._Smallnum ? 0 : Pe / pe,
          Se = Me.m.Qf[4];
        ne.scaleToRef(ve, Se);
        const he = Me.m.Qf[5];
        ae.scaleToRef(ce, he), he.addInPlace(Ye);
        const Ge = Me.m.Qf[6];
        he.subtractToRef(Se, Ge);
        return ve > 0 && ve <= this.length && Ge.lengthSquared() < je * je ? he.length() : -1
      }
      update(ee, Qe, je, le, ae, Re, ne) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Ke._RayDistant || (Ke._RayDistant = Ke.Zero()), Ke._RayDistant.unprojectRayToRef(ee, Qe, je, le, Me.b.IdentityReadOnly, Re, ne);
          const Ye = Me.m.Matrix[0];
          ae.invertToRef(Ye), Ke.TransformToRef(Ke._RayDistant, Ye, this)
        } else this.unprojectRayToRef(ee, Qe, je, le, ae, Re, ne);
        return this
      }
      static Zero() {
        return new Ke(Me.q.Zero(), Me.q.Zero())
      }
      static CreateNew(ee, Qe, je, le, Me, ae, Re) {
        return Ke.Zero().update(ee, Qe, je, le, Me, ae, Re)
      }
      static CreateNewFromTo(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.b.IdentityReadOnly;
        const le = new Ke(new Me.q(0, 0, 0), new Me.q(0, 0, 0));
        return Ke.CreateFromToToRef(ee, Qe, le, je)
      }
      static CreateFromToToRef(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me.b.IdentityReadOnly;
        je.origin.fC(ee);
        const ae = Qe.subtractToRef(ee, je.direction),
          Re = Math.sqrt(ae.x * ae.x + ae.y * ae.y + ae.z * ae.z);
        return je.length = Re, je.direction.normalize(), Ke.TransformToRef(je, le, je)
      }
      static Transform(ee, Qe) {
        const je = new Ke(new Me.q(0, 0, 0), new Me.q(0, 0, 0));
        return Ke.TransformToRef(ee, Qe, je), je
      }
      static TransformToRef(ee, Qe, je) {
        Me.q.TransformCoordinatesToRef(ee.origin, Qe, je.origin), Me.q.TransformNormalToRef(ee.direction, Qe, je.direction), je.length = ee.length, je.epsilon = ee.epsilon;
        const le = je.direction,
          ae = le.length();
        if (0 !== ae && 1 !== ae) {
          const ee = 1 / ae;
          le.x *= ee, le.y *= ee, le.z *= ee, je.length *= ae
        }
        return je
      }
      unprojectRayToRef(ee, Qe, je, le, ae, Re, ne) {
        const re = Me.m.Matrix[0];
        ae.multiplyToRef(Re, re), re.multiplyToRef(ne, re), re.invert();
        const oe = Ye.b.LastCreatedEngine,
          Ke = Me.m.Qf[0];
        Ke.x = ee / je * 2 - 1, Ke.y = -(Qe / le * 2 - 1), Ke.z = oe?.kRe ? 1 : oe?.isNDCHalfZRange ? 0 : -1;
        const ie = Me.m.Qf[1].fle(Ke.x, Ke.y, 1 - 1e-8),
          Ae = Me.m.Qf[2],
          we = Me.m.Qf[3];
        Me.q.TransformCoordinatesToRef(Ke, re, Ae), Me.q.TransformCoordinatesToRef(ie, re, we), this.origin.fC(Ae), we.subtractToRef(Ae, this.direction), this.direction.normalize()
      }
    }

    function ie(ee, Qe, je, le, Me) {
      let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Re = Ke.Zero();
      return Ae(ee, Qe, je, le, Re, Me, ae), Re
    }

    function Ae(ee, Qe, je, le, ae, Re) {
      let ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        Ye = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const re = ee.Dw();
      if (!Re && !(Re = ee.activeCamera) && !(Re = ee.cameraToUseForPointers)) return ee;
      const oe = Re.viewport,
        Ke = re.getRenderHeight(),
        {
          x: ie,
          y: Ae,
          width: we,
          height: fe
        } = oe.toGlobal(re.getRenderWidth(), Ke),
        Ne = 1 / re.getHardwareScalingLevel();
      return Qe = Qe * Ne - ie, je = je * Ne - (Ke - Ae - fe), ae.update(Qe, je, we, fe, le || Me.b.IdentityReadOnly, ne ? Me.b.IdentityReadOnly : Re.getViewMatrix(), Re.getProjectionMatrix(), Ye), ee
    }

    function we(ee, Qe, je, le) {
      const Me = Ke.Zero();
      return fe(ee, Qe, je, Me, le), Me
    }

    function fe(ee, Qe, je, le, ae) {
      if (!ne.d) return ee;
      const Re = ee.Dw();
      if (!ae && !(ae = ee.activeCamera) && !(ae = ee.cameraToUseForPointers)) throw new Error("Active camera not set");
      const Ye = ae.viewport,
        re = Re.getRenderHeight(),
        {
          x: oe,
          y: Ke,
          width: ie,
          height: Ae
        } = Ye.toGlobal(Re.getRenderWidth(), re),
        we = Me.b.Identity(),
        fe = 1 / Re.getHardwareScalingLevel();
      return Qe = Qe * fe - oe, je = je * fe - (re - Ke - Ae), le.update(Qe, je, ie, Ae, we, we, ae.getProjectionMatrix()), ee
    }

    function Ne(ee, Qe, je, le, Me, ae, Re, ne) {
      return Pe(ee, je, le, Qe(le, je.enableDistantPicking), Me, ae, Re, ne)
    }

    function Pe(ee, Qe, je, le, Me, ae, Re, ne) {
      const Ye = Qe.intersects(le, Me, Re, ae, je, ne);
      return Ye && Ye.hit ? !Me && null != ee && Ye.distance >= ee.distance ? null : Ye : null
    }

    function me(ee, Qe) {
      return "InstancedLinesMesh" === ee || "LinesMesh" === ee ? Qe.intersectionThreshold : 0
    }

    function pe(ee) {
      const Qe = ee.getClassName();
      if ("GreasedLineMesh" === Qe) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const je = ee.rawBoundingInfo;
      return {
        rawBoundingInfo: je,
        intersectionThreshold: je ? me(Qe, ee) : 0
      }
    }

    function ce(ee, Qe, je, le, Me) {
      const ae = ee(je, Qe.enableDistantPicking);
      return ae.intersectsSphere(le.loe, Me) && ae.intersectsBox(le.boundingBox, Me) ? ae : null
    }

    function ve(ee, Qe, je, le, ae, Re) {
      let Ye = null;
      const re = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
        Ke = ee.cameraToUseForPointers || ee.activeCamera,
        ie = oe.internalPickerForMesh || Ne,
        Ae = ie === Ne;
      for (let ne = 0; ne < ee.meshes.length; ne++) {
        const oe = ee.meshes[ne];
        if (je) {
          if (!je(oe, -1)) continue
        } else if (!oe.isEnabled() || !oe.isVisible || !oe.AN) continue;
        const we = re && oe.isWorldMatrixCameraDependent(),
          fe = oe.computeWorldMatrix(we, Ke);
        if (oe.hasThinInstances && oe.uMe) {
          const ee = ie(Ye, Qe, oe, fe, !0, !0, Re);
          if (ee) {
            if (ae) return ee;
            const {
              rawBoundingInfo: ne,
              intersectionThreshold: re
            } = pe(oe), Ke = oe._thinInstanceDataStorage.matrixData;
            if (Ke) {
              const ee = Me.m.Matrix[0],
                we = Me.m.Matrix[1],
                Ne = Math.min(oe.kje, Ke.length >> 4);
              for (let me = 0; me < Ne; me++) {
                if (je && !je(oe, me)) continue;
                Me.b.FromArrayToRef(Ke, me << 4, ee), ee.multiplyToRef(fe, we);
                const Ne = Ae && ne ? ce(Qe, oe, we, ne, re) : null;
                if (Ae && ne && !Ne) continue;
                const pe = Ae && Ne ? Pe(Ye, oe, we, Ne, le, ae, Re, !0) : ie(Ye, Qe, oe, we, le, ae, Re, !0);
                if (pe && (Ye = pe, Ye.thinInstanceIndex = me, le)) return Ye
              }
            }
          }
        } else {
          const ee = ie(Ye, Qe, oe, fe, le, ae, Re);
          if (ee && (Ye = ee, le)) return Ye
        }
      }
      return Ye || new ne.d
    }

    function Se(ee, Qe, je, le) {
      if (!ne.d) return null;
      const ae = [],
        Re = !!(ee.activeCameras && ee.activeCameras.length > 1 && ee.cameraToUseForPointers !== ee.activeCamera),
        Ye = ee.cameraToUseForPointers || ee.activeCamera,
        re = oe.internalPickerForMesh || Ne,
        Ke = re === Ne;
      for (let ne = 0; ne < ee.meshes.length; ne++) {
        const oe = ee.meshes[ne];
        if (je) {
          if (!je(oe, -1)) continue
        } else if (!oe.isEnabled() || !oe.isVisible || !oe.AN) continue;
        const ie = Re && oe.isWorldMatrixCameraDependent(),
          Ae = oe.computeWorldMatrix(ie, Ye);
        if (oe.hasThinInstances && oe.uMe) {
          if (re(null, Qe, oe, Ae, !0, !0, le)) {
            const {
              rawBoundingInfo: ee,
              intersectionThreshold: Re
            } = pe(oe), ne = oe._thinInstanceDataStorage.matrixData;
            if (ne) {
              const Ye = Me.m.Matrix[0],
                ie = Me.m.Matrix[1],
                we = Math.min(oe.kje, ne.length >> 4);
              for (let fe = 0; fe < we; fe++) {
                if (je && !je(oe, fe)) continue;
                Me.b.FromArrayToRef(ne, fe << 4, Ye), Ye.multiplyToRef(Ae, ie);
                const we = Ke && ee ? ce(Qe, oe, ie, ee, Re) : null;
                if (Ke && ee && !we) continue;
                const Ne = Ke && we ? Pe(null, oe, ie, we, !1, !1, le, !0) : re(null, Qe, oe, ie, !1, !1, le, !0);
                Ne && (Ne.thinInstanceIndex = fe, ae.push(Ne))
              }
            }
          }
        } else {
          const ee = re(null, Qe, oe, Ae, !1, !1, le);
          ee && ae.push(ee)
        }
      }
      return ae
    }

    function he(ee, Qe, je, le, ae, Re) {
      if (!ne.d) return null;
      const Ye = ve(ee, (le => (ee._tempPickingRay || (ee._tempPickingRay = Ke.Zero()), Ae(ee, Qe, je, le, ee._tempPickingRay, Re || null), ee._tempPickingRay)), le, ae, !0);
      return Ye && (Ye.ray = ie(ee, Qe, je, Me.b.Identity(), Re || null)), Ye
    }

    function Ge(ee, Qe, je, le, ae, Re, ne) {
      const Ye = ve(ee, ((le, Me) => (ee._tempPickingRay || (ee._tempPickingRay = Ke.Zero()), Ae(ee, Qe, je, le, ee._tempPickingRay, Re || null, !1, Me), ee._tempPickingRay)), le, ae, !1, ne);
      return Ye && (Ye.ray = ie(ee, Qe, je, Me.b.Identity(), Re || null)), Ye
    }

    function Fe(ee, Qe, je, le, ae) {
      const Re = ve(ee, (je => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = Me.b.Identity()), je.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = Ke.Zero()), Ke.TransformToRef(Qe, ee._pickWithRayInverseMatrix, ee._cachedRayForTransform), ee._cachedRayForTransform)), je, le, !1, ae);
      return Re && (Re.ray = Qe), Re
    }

    function ge(ee, Qe, je, le, Me, ae) {
      return Se(ee, (le => ie(ee, Qe, je, le, Me || null)), le, ae)
    }

    function te(ee, Qe, je, le) {
      return Se(ee, (je => (ee._pickWithRayInverseMatrix || (ee._pickWithRayInverseMatrix = Me.b.Identity()), je.invertToRef(ee._pickWithRayInverseMatrix), ee._cachedRayForTransform || (ee._cachedRayForTransform = Ke.Zero()), Ke.TransformToRef(Qe, ee._pickWithRayInverseMatrix, ee._cachedRayForTransform), ee._cachedRayForTransform)), je, le)
    }

    function Be(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        le = arguments.length > 3 ? arguments[3] : void 0,
        ae = arguments.length > 4 ? arguments[4] : void 0;
      le || (le = ee.getWorldMatrix()), Qe.length = je, ae ? Qe.origin.fC(ae) : Qe.origin.fC(ee.position);
      const Re = Me.m.Qf[2];
      Re.set(0, 0, ee._scene.useRightHandedSystem ? -1 : 1);
      const ne = Me.m.Qf[3];
      return Me.q.TransformNormalToRef(Re, le, ne), Me.q.NormalizeToRef(ne, Qe.direction), Qe
    }

    function ze(ee, Qe) {
      Qe && (Qe.prototype.getForwardRay = function() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        return Be(this, new Ke(Me.q.Zero(), Me.q.Zero(), ee), ee, Qe, je)
      }, Qe.prototype.getForwardRayToRef = function(ee) {
        return Be(this, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ee && (re.d._IsPickingAvailable = !0, ee.prototype.createPickingRay = function(ee, Qe, je, le) {
        return ie(this, ee, Qe, je, le, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Ke._TmpVector3 = (0, ae.b)(6, Me.q.Zero), Ke._RayDistant = Ke.Zero(), Ke._Smallnum = 1e-8, Ke._Rayl = 1e9
  },
  57383: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae.B
    });
    var le = je(44513),
      Me = je(44635),
      ae = je(57391);
    let Re = !1;
    Re || (Re = !0, (0, ae.e)(le.i, Me.b), le.i.prototype.createPickingRayToRef = function(ee, Qe, je, le, Me) {
      let Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, ae.m)(this, ee, Qe, je, le, Me, Re, ne)
    }, le.i.prototype.createPickingRayInCameraSpace = function(ee, Qe, je) {
      return (0, ae.k)(this, ee, Qe, je)
    }, le.i.prototype.createPickingRayInCameraSpaceToRef = function(ee, Qe, je, le) {
      return (0, ae.g)(this, ee, Qe, je, le)
    }, le.i.prototype.pickWithBoundingInfo = function(ee, Qe, je, le, Me) {
      return (0, ae.u)(this, ee, Qe, je, le, Me)
    }, le.i.prototype.UA = function(ee, Qe, je, le, Me, Re) {
      let ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, ae.x)(this, ee, Qe, je, le, Me, Re, ne)
    }, le.i.prototype.pickWithRay = function(ee, Qe, je, le) {
      return (0, ae.w)(this, ee, Qe, je, le)
    }, le.i.prototype.multiPick = function(ee, Qe, je, le, Me) {
      return (0, ae.s)(this, ee, Qe, je, le, Me)
    }, le.i.prototype.multiPickWithRay = function(ee, Qe, je) {
      return (0, ae.o)(this, ee, Qe, je)
    })
  },
  57399: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(40916),
      Re = je(44679),
      ne = je(57406),
      Ye = je(44643),
      re = je(40959);
    let oe = (() => {
        var ee;
        let Qe, je, Ye, re, oe, Ke, ie, Ae, we = ne.b,
          fe = [],
          Ne = [],
          Pe = [],
          me = [],
          pe = [],
          ce = [],
          ve = [],
          Se = [],
          he = [],
          Ge = [],
          Fe = [],
          ge = [],
          te = [];
        return ee = class extends we {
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
          constructor(ee, Qe, je, Me) {
            super(ee, je, Me), this._shadowFrustumSize = ((0, le.k)(this, fe), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, le.k)(this, Ne, !0), this.autoCalcShadowZBounds = ((0, le.k)(this, Pe), (0, le.k)(this, me, !1)), this._orthoLeft = ((0, le.k)(this, pe), (0, le.k)(this, ce, Number.MAX_VALUE)), this._orthoRight = ((0, le.k)(this, ve), (0, le.k)(this, Se, Number.MIN_VALUE)), this._orthoTop = ((0, le.k)(this, he), (0, le.k)(this, Ge, Number.MIN_VALUE)), this._orthoBottom = ((0, le.k)(this, Fe), (0, le.k)(this, ge, Number.MAX_VALUE)), (0, le.k)(this, te), this.position = Qe.scale(-1), this.direction = Qe
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Re.b.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ee, Qe, je) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ee) : this._setDefaultAutoExtendShadowProjectionMatrix(ee, Qe, je)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ee) {
            const Qe = this.yE().activeCamera;
            ae.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Qe ? Qe.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Qe ? Qe.maxZ : 1e4, ee, this.yE().Dw().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ee, Qe, je) {
            const le = this.yE().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ee = ae.q.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let le = Number.MAX_VALUE,
                Me = -Number.MAX_VALUE;
              for (let Re = 0; Re < je.length; Re++) {
                const ne = je[Re];
                if (!ne) continue;
                const Ye = ne.wZ().boundingBox;
                for (let je = 0; je < Ye.vectorsWorld.length; je++) ae.q.TransformCoordinatesToRef(Ye.vectorsWorld[je], Qe, ee), ee.x < this._orthoLeft && (this._orthoLeft = ee.x), ee.y < this._orthoBottom && (this._orthoBottom = ee.y), ee.x > this._orthoRight && (this._orthoRight = ee.x), ee.y > this._orthoTop && (this._orthoTop = ee.y), this.autoCalcShadowZBounds && (ee.z < le && (le = ee.z), ee.z > Me && (Me = ee.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = le, this._shadowMaxZ = Me)
            }
            const Me = this._orthoRight - this._orthoLeft,
              Re = this._orthoTop - this._orthoBottom,
              ne = void 0 !== this.shadowMinZ ? this.shadowMinZ : le?.minZ || 0,
              Ye = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : le?.maxZ || 1e4,
              re = this.yE().Dw().kRe;
            ae.b.OrthoOffCenterLHToRef(this._orthoLeft - Me * this.shadowOrthoScale, this._orthoRight + Me * this.shadowOrthoScale, this._orthoBottom - Re * this.shadowOrthoScale, this._orthoTop + Re * this.shadowOrthoScale, re ? Ye : ne, re ? ne : Ye, ee, this.yE().Dw().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ee, Qe) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Qe), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Qe), this)
          }
          transferToNodeMaterialEffect(ee, Qe) {
            return this.computeTransformedInformation() ? (ee.setFloat3(Qe, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ee.setFloat3(Qe, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ee) {
            const Qe = this._scene.Dw();
            return !Qe.kRe && Qe.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ee) {
            const Qe = this._scene.Dw();
            return Qe.kRe && Qe.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ee, Qe) {
            ee["DIRLIGHT" + Qe] = !0
          }
        }, (() => {
          const ae = "function" === typeof Symbol && Symbol.metadata ? Object.create(we[Symbol.metadata] ?? null) : void 0;
          Qe = [(0, Me.J)()], je = [(0, Me.J)()], Ye = [(0, Me.J)()], re = [(0, Me.J)()], oe = [(0, Me.J)("orthoLeft")], Ke = [(0, Me.J)("orthoRight")], ie = [(0, Me.J)("orthoTop")], Ae = [(0, Me.J)("orthoBottom")], (0, le.h)(ee, null, Qe, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ee => "shadowFrustumSize" in ee,
              get: ee => ee.shadowFrustumSize
            },
            metadata: ae
          }, null, fe), (0, le.h)(ee, null, je, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "shadowOrthoScale" in ee,
              get: ee => ee.shadowOrthoScale
            },
            metadata: ae
          }, null, fe), (0, le.h)(null, null, Ye, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoUpdateExtends" in ee,
              get: ee => ee.autoUpdateExtends,
              set: (ee, Qe) => {
                ee.autoUpdateExtends = Qe
              }
            },
            metadata: ae
          }, Ne, Pe), (0, le.h)(null, null, re, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ee => "autoCalcShadowZBounds" in ee,
              get: ee => ee.autoCalcShadowZBounds,
              set: (ee, Qe) => {
                ee.autoCalcShadowZBounds = Qe
              }
            },
            metadata: ae
          }, me, pe), (0, le.h)(null, null, oe, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoLeft" in ee,
              get: ee => ee._orthoLeft,
              set: (ee, Qe) => {
                ee._orthoLeft = Qe
              }
            },
            metadata: ae
          }, ce, ve), (0, le.h)(null, null, Ke, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoRight" in ee,
              get: ee => ee._orthoRight,
              set: (ee, Qe) => {
                ee._orthoRight = Qe
              }
            },
            metadata: ae
          }, Se, he), (0, le.h)(null, null, ie, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoTop" in ee,
              get: ee => ee._orthoTop,
              set: (ee, Qe) => {
                ee._orthoTop = Qe
              }
            },
            metadata: ae
          }, Ge, Fe), (0, le.h)(null, null, Ae, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ee => "_orthoBottom" in ee,
              get: ee => ee._orthoBottom,
              set: (ee, Qe) => {
                ee._orthoBottom = Qe
              }
            },
            metadata: ae
          }, ge, te), ae && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ae
          })
        })(), ee
      })(),
      Ke = !1;
    Ke || (Ke = !0, Ye.b.AddNodeConstructor("Light_Type_1", ((ee, Qe) => () => new oe(ee, ae.q.Zero(), Qe))), (0, re.e)("BABYLON.DirectionalLight", oe))
  },
  42697: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      c: () => ae,
      e: () => Re,
      h: () => ne
    });
    var le = je(41046);
    class Me {
      constructor(ee, Qe, je) {
        this.gradient = ee, this.color1 = Qe, this.color2 = je
      }
      getColorToRef(ee) {
        this.color2 ? le.h.LerpToRef(this.color1, this.color2, Math.random(), ee) : ee.fC(this.color1)
      }
    }
    class ae {
      constructor(ee, Qe) {
        this.gradient = ee, this.color = Qe
      }
    }
    class Re {
      constructor(ee, Qe, je) {
        this.gradient = ee, this.factor1 = Qe, this.factor2 = je
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class ne {
      static GetCurrentGradient(ee, Qe, je) {
        if (Qe[0].gradient > ee) return void je(Qe[0], Qe[0], 1);
        for (let Me = 0; Me < Qe.length - 1; Me++) {
          const le = Qe[Me],
            ae = Qe[Me + 1];
          if (ee >= le.gradient && ee <= ae.gradient) {
            return void je(le, ae, (ee - le.gradient) / (ae.gradient - le.gradient))
          }
        }
        const le = Qe.length - 1;
        je(Qe[le], Qe[le], 1)
      }
    }
  },
  42705: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(40916),
      Me = je(40951),
      ae = je(42664);
    class Re {
      constructor() {
        this.direction1 = new le.q(0, 1, 0), this.direction2 = new le.q(0, 1, 0), this.minEmitBox = new le.q(-.5, -.5, -.5), this.maxEmitBox = new le.q(.5, .5, .5)
      }
      startDirectionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(this.direction1.x, this.direction2.x),
          ne = (0, Me.RandomRange)(this.direction1.y, this.direction2.y),
          Ye = (0, Me.RandomRange)(this.direction1.z, this.direction2.z);
        if (ae) return Qe.x = Re, Qe.y = ne, void(Qe.z = Ye);
        le.q.TransformNormalFromFloatsToRef(Re, ne, Ye, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          ne = (0, Me.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Ye = (0, Me.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (ae) return Qe.x = Re, Qe.y = ne, void(Qe.z = Ye);
        le.q.TransformCoordinatesFromFloatsToRef(Re, ne, Ye, ee, Qe)
      }
      clone() {
        const ee = new Re;
        return ae.c.DeepCopy(this, ee), ee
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
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee.minEmitBox = this.minEmitBox.XRe(), ee.maxEmitBox = this.maxEmitBox.XRe(), ee
      }
      parse(ee) {
        le.q.FromArrayToRef(ee.direction1, 0, this.direction1), le.q.FromArrayToRef(ee.direction2, 0, this.direction2), le.q.FromArrayToRef(ee.minEmitBox, 0, this.minEmitBox), le.q.FromArrayToRef(ee.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42659: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne,
      c: () => Re
    });
    var le = je(40916),
      Me = je(40951),
      ae = je(42664);
    class Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ee, this.height = Qe, this.radiusRange = je, this.directionRandomizer = Me, this._tempVector = le.q.Zero()
      }
      startDirectionFunction(ee, Qe, je, ae, Re) {
        je.position.subtractToRef(ee.getTranslation(), this._tempVector), this._tempVector.normalize(), le.q.TransformNormalToRef(this._tempVector, Re, this._tempVector);
        const ne = (0, Me.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Ye = Math.atan2(this._tempVector.x, this._tempVector.z);
        Ye += (0, Me.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = ne, this._tempVector.x = Math.sin(Ye), this._tempVector.z = Math.cos(Ye), this._tempVector.normalize(), ae ? Qe.fC(this._tempVector) : le.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(-this.height / 2, this.height / 2),
          ne = (0, Me.RandomRange)(0, 2 * Math.PI),
          Ye = (0, Me.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          re = Math.sqrt(Ye) * this.radius,
          oe = re * Math.cos(ne),
          Ke = re * Math.sin(ne);
        ae ? Qe.fle(oe, Re, Ke) : le.q.TransformCoordinatesFromFloatsToRef(oe, Re, Ke, ee, Qe)
      }
      clone() {
        const ee = new Re(this.radius, this.directionRandomizer);
        return ae.c.DeepCopy(this, ee), ee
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
    class ne extends Re {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new le.q(0, 1, 0),
          ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new le.q(0, 1, 0);
        super(ee, Qe, je), this.direction1 = Me, this.direction2 = ae
      }
      startDirectionFunction(ee, Qe, je, ae) {
        const Re = (0, Me.RandomRange)(this.direction1.x, this.direction2.x),
          ne = (0, Me.RandomRange)(this.direction1.y, this.direction2.y),
          Ye = (0, Me.RandomRange)(this.direction1.z, this.direction2.z);
        ae ? Qe.fle(Re, ne, Ye) : le.q.TransformNormalFromFloatsToRef(Re, ne, Ye, ee, Qe)
      }
      clone() {
        const ee = new ne(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return ae.c.DeepCopy(this, ee), ee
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
        return ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee
      }
      parse(ee) {
        super.parse(ee), le.q.FromArrayToRef(ee.direction1, 0, this.direction1), le.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
  },
  57416: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => OQ
    });
    var le = je(42697),
      Me = je(40942),
      ae = je(40916),
      Re = je(44558),
      ne = je(57418),
      Ye = je(40933),
      re = je(44697),
      oe = je(41046),
      Ke = je(42705),
      ie = je(42664),
      Ae = je(40951);
    class we {
      constructor() {
        this.direction1 = new ae.q(0, 1, 0), this.direction2 = new ae.q(0, 1, 0)
      }
      startDirectionFunction(ee, Qe, je, le) {
        const Me = (0, Ae.RandomRange)(this.direction1.x, this.direction2.x),
          Re = (0, Ae.RandomRange)(this.direction1.y, this.direction2.y),
          ne = (0, Ae.RandomRange)(this.direction1.z, this.direction2.z);
        le ? Qe.fle(Me, Re, ne) : ae.q.TransformNormalFromFloatsToRef(Me, Re, ne, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, le) {
        le ? Qe.fle(0, 0, 0) : ae.q.TransformCoordinatesFromFloatsToRef(0, 0, 0, ee, Qe)
      }
      clone() {
        const ee = new we;
        return ie.c.DeepCopy(this, ee), ee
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
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee
      }
      parse(ee) {
        ae.q.FromArrayToRef(ee.direction1, 0, this.direction1), ae.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class fe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ee, this.radiusRange = Qe, this.directionRandomizer = je
      }
      startDirectionFunction(ee, Qe, je, le) {
        const Me = je.position.subtract(ee.getTranslation()).normalize(),
          Re = (0, Ae.RandomRange)(0, this.directionRandomizer),
          ne = (0, Ae.RandomRange)(0, this.directionRandomizer),
          Ye = (0, Ae.RandomRange)(0, this.directionRandomizer);
        Me.x += Re, Me.y += ne, Me.z += Ye, Me.normalize(), le ? Qe.fC(Me) : ae.q.TransformNormalFromFloatsToRef(Me.x, Me.y, Me.z, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, le) {
        const Me = this.radius - (0, Ae.RandomRange)(0, this.radius * this.radiusRange),
          Re = (0, Ae.RandomRange)(0, 1),
          ne = (0, Ae.RandomRange)(0, 2 * Math.PI),
          Ye = Math.acos(2 * Re - 1),
          re = Me * Math.cos(ne) * Math.sin(Ye),
          oe = Me * Math.cos(Ye),
          Ke = Me * Math.sin(ne) * Math.sin(Ye);
        le ? Qe.fle(re, Math.abs(oe), Ke) : ae.q.TransformCoordinatesFromFloatsToRef(re, Math.abs(oe), Ke, ee, Qe)
      }
      clone() {
        const ee = new fe(this.radius, this.directionRandomizer);
        return ie.c.DeepCopy(this, ee), ee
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
    class Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ee, this.radiusRange = Qe, this.directionRandomizer = je
      }
      startDirectionFunction(ee, Qe, je, le) {
        const Me = je.position.subtract(ee.getTranslation()).normalize(),
          Re = (0, Ae.RandomRange)(0, this.directionRandomizer),
          ne = (0, Ae.RandomRange)(0, this.directionRandomizer),
          Ye = (0, Ae.RandomRange)(0, this.directionRandomizer);
        Me.x += Re, Me.y += ne, Me.z += Ye, Me.normalize(), le ? Qe.fC(Me) : ae.q.TransformNormalFromFloatsToRef(Me.x, Me.y, Me.z, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, le) {
        const Me = this.radius - (0, Ae.RandomRange)(0, this.radius * this.radiusRange),
          Re = (0, Ae.RandomRange)(0, 1),
          ne = (0, Ae.RandomRange)(0, 2 * Math.PI),
          Ye = Math.acos(2 * Re - 1),
          re = Me * Math.cos(ne) * Math.sin(Ye),
          oe = Me * Math.cos(Ye),
          Ke = Me * Math.sin(ne) * Math.sin(Ye);
        le ? Qe.fle(re, oe, Ke) : ae.q.TransformCoordinatesFromFloatsToRef(re, oe, Ke, ee, Qe)
      }
      clone() {
        const ee = new Ne(this.radius, this.directionRandomizer);
        return ie.c.DeepCopy(this, ee), ee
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
    class Pe extends Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ae.q(0, 1, 0),
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ae.q(0, 1, 0);
        super(ee), this.direction1 = Qe, this.direction2 = je
      }
      startDirectionFunction(ee, Qe, je, le) {
        const Me = (0, Ae.RandomRange)(this.direction1.x, this.direction2.x),
          Re = (0, Ae.RandomRange)(this.direction1.y, this.direction2.y),
          ne = (0, Ae.RandomRange)(this.direction1.z, this.direction2.z);
        le ? Qe.fle(Me, Re, ne) : ae.q.TransformNormalFromFloatsToRef(Me, Re, ne, ee, Qe)
      }
      clone() {
        const ee = new Pe(this.radius, this.direction1, this.direction2);
        return ie.c.DeepCopy(this, ee), ee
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
        return ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee
      }
      parse(ee) {
        super.parse(ee), ae.q.FromArrayToRef(ee.direction1, 0, this.direction1), ae.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    var me = je(42659);
    class pe {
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
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = je, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Qe, this.radius = ee
      }
      startDirectionFunction(ee, Qe, je, le) {
        const Me = je.position.subtract(ee.getTranslation()).normalize(),
          Re = (0, Ae.RandomRange)(0, this.directionRandomizer),
          ne = (0, Ae.RandomRange)(0, this.directionRandomizer),
          Ye = (0, Ae.RandomRange)(0, this.directionRandomizer);
        Me.x += Re, Me.y += ne, Me.z += Ye, Me.normalize(), le ? Qe.fC(Me) : ae.q.TransformNormalFromFloatsToRef(Me.x, Me.y, Me.z, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, le) {
        const Me = (0, Ae.RandomRange)(0, 2 * Math.PI);
        let Re;
        this.emitFromSpawnPointOnly ? Re = 1e-4 : (Re = (0, Ae.RandomRange)(0, this.heightRange), Re = 1 - Re * Re);
        let ne = this._radius - (0, Ae.RandomRange)(0, this._radius * this.radiusRange);
        ne *= Re;
        const Ye = ne * Math.sin(Me),
          re = ne * Math.cos(Me),
          oe = Re * this._height;
        if (le) return Qe.x = Ye, Qe.y = oe, void(Qe.z = re);
        ae.q.TransformCoordinatesFromFloatsToRef(Ye, oe, re, ee, Qe)
      }
      clone() {
        const ee = new pe(this._radius, this._angle, this.directionRandomizer);
        return ie.c.DeepCopy(this, ee), ee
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
    class ce extends pe {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ae.q(0, 1, 0),
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ae.q(0, 1, 0);
        super(ee, Qe), this.direction1 = je, this.direction2 = le
      }
      startDirectionFunction(ee, Qe, je, le) {
        const Me = (0, Ae.RandomRange)(this.direction1.x, this.direction2.x),
          Re = (0, Ae.RandomRange)(this.direction1.y, this.direction2.y),
          ne = (0, Ae.RandomRange)(this.direction1.z, this.direction2.z);
        le ? Qe.fle(Me, Re, ne) : ae.q.TransformNormalFromFloatsToRef(Me, Re, ne, ee, Qe)
      }
      clone() {
        const ee = new ce(this.radius, this.angle, this.direction1, this.direction2);
        return ie.c.DeepCopy(this, ee), ee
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
        return ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee
      }
      parse(ee) {
        super.parse(ee), ae.q.FromArrayToRef(ee.direction1, 0, this.direction1), ae.q.FromArrayToRef(ee.direction2, 0, this.direction2)
      }
    }
    class ve {
      get mesh() {
        return this._mesh
      }
      set mesh(ee) {
        this._mesh !== ee && (this._mesh = ee, ee ? (this._indices = ee.xRe(), this._positions = ee.getVerticesData(Re.m.PositionKind), this._normals = ee.getVerticesData(Re.m.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = ae.q.Zero(), this._mesh = null, this.direction1 = new ae.q(0, 1, 0), this.direction2 = new ae.q(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ee
      }
      startDirectionFunction(ee, Qe, je, le) {
        if (this.useMeshNormalsForDirection && this._normals) return void ae.q.TransformNormalToRef(this._storedNormal, ee, Qe);
        const Me = (0, Ae.RandomRange)(this.direction1.x, this.direction2.x),
          Re = (0, Ae.RandomRange)(this.direction1.y, this.direction2.y),
          ne = (0, Ae.RandomRange)(this.direction1.z, this.direction2.z);
        le ? Qe.fle(Me, Re, ne) : ae.q.TransformNormalFromFloatsToRef(Me, Re, ne, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, le) {
        if (!this._indices || !this._positions) return;
        const Me = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Re = Math.random(),
          ne = Math.random() * (1 - Re),
          Ye = 1 - Re - ne,
          re = this._indices[Me],
          oe = this._indices[Me + 1],
          Ke = this._indices[Me + 2],
          ie = ae.m.Qf[0],
          Ae = ae.m.Qf[1],
          we = ae.m.Qf[2],
          fe = ae.m.Qf[3];
        ae.q.FromArrayToRef(this._positions, 3 * re, ie), ae.q.FromArrayToRef(this._positions, 3 * oe, Ae), ae.q.FromArrayToRef(this._positions, 3 * Ke, we), fe.x = Re * ie.x + ne * Ae.x + Ye * we.x, fe.y = Re * ie.y + ne * Ae.y + Ye * we.y, fe.z = Re * ie.z + ne * Ae.z + Ye * we.z, le ? Qe.fle(fe.x, fe.y, fe.z) : ae.q.TransformCoordinatesFromFloatsToRef(fe.x, fe.y, fe.z, ee, Qe), this.useMeshNormalsForDirection && this._normals && (ae.q.FromArrayToRef(this._normals, 3 * re, ie), ae.q.FromArrayToRef(this._normals, 3 * oe, Ae), ae.q.FromArrayToRef(this._normals, 3 * Ke, we), this._storedNormal.x = Re * ie.x + ne * Ae.x + Ye * we.x, this._storedNormal.y = Re * ie.y + ne * Ae.y + Ye * we.y, this._storedNormal.z = Re * ie.z + ne * Ae.z + Ye * we.z)
      }
      clone() {
        const ee = new ve(this.mesh);
        return ie.c.DeepCopy(this, ee), ee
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
        return ee.type = this.getClassName(), ee.direction1 = this.direction1.XRe(), ee.direction2 = this.direction2.XRe(), ee.meshId = this.mesh?.id, ee.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ee
      }
      parse(ee, Qe) {
        ae.q.FromArrayToRef(ee.direction1, 0, this.direction1), ae.q.FromArrayToRef(ee.direction2, 0, this.direction2), ee.meshId && Qe && (this.mesh = Qe.getLastMeshById(ee.meshId)), this.useMeshNormalsForDirection = ee.useMeshNormalsForDirection
      }
    }
    class Se {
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
        const Qe = this._attractors.indexOf(ee); - 1 !== Qe && this._attractors.splice(Qe, 1)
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
        this._useLogarithmicDepth = ee && this.yE().Dw().getCaps().fragmentDepthSupported
      }
      yE() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ee) {
        switch (ee) {
          case Se.BLENDMODE_MULTIPLYADD:
            return;
          case Se.BLENDMODE_ADD:
            ee = 1;
            break;
          case Se.BLENDMODE_ONEONE:
            ee = 6;
            break;
          case Se.BLENDMODE_STANDARD:
            ee = 2;
            break;
          case Se.BLENDMODE_MULTIPLY:
            ee = 4;
            break;
          case Se.BLENDMODE_SUBTRACT:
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
      addEmitRateGradient(ee, Qe, je) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ee, Qe, je), this
      }
      removeEmitRateGradient(ee) {
        return this._removeFactorGradient(this._emitRateGradients, ee), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : ae.q.Zero()
      }
      set direction1(ee) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ee)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : ae.q.Zero()
      }
      set direction2(ee) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ee)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : ae.q.Zero()
      }
      set minEmitBox(ee) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ee)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : ae.q.Zero()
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
      _addFactorGradient(ee, Qe, je, Me) {
        const ae = new le.e(Qe, je, Me);
        ee.push(ae), ee.sort(((ee, Qe) => ee.gradient < Qe.gradient ? -1 : ee.gradient > Qe.gradient ? 1 : 0))
      }
      _removeFactorGradient(ee, Qe) {
        if (!ee) return;
        let je = 0;
        for (const le of ee) {
          if (le.gradient === Qe) {
            ee.splice(je, 1);
            break
          }
          je++
        }
      }
      _removeGradientAndTexture(ee, Qe, je) {
        if (!Qe) return this;
        let le = 0;
        for (const Me of Qe) {
          if (Me.gradient === ee) {
            Qe.splice(le, 1);
            break
          }
          le++
        }
        return je && je.dispose(), this
      }
      constructor(ee) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = ae.q.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new ae.q(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = Se.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new ae.o(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new ae.q(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = ae.q.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new oe.h(1, 1, 1, 1), this.color2 = new oe.h(1, 1, 1, 1), this.colorDead = new oe.h(0, 0, 0, 1), this.textureMask = new oe.h(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new re.c, this.id = ee, this.name = ee
      }
      createPointEmitter(ee, Qe) {
        const je = function(ee, Qe) {
          const je = new we;
          return je.direction1 = ee, je.direction2 = Qe, je
        }(ee, Qe);
        return this.particleEmitterType = je, je
      }
      createHemisphericEmitter() {
        const ee = function() {
          return new fe(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ee, ee
      }
      createSphereEmitter() {
        const ee = function() {
          return new Ne(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ee, ee
      }
      createDirectedSphereEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ae.q(0, 1, 0),
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ae.q(0, 1, 0);
          return new Pe(ee, Qe, je)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ae.q(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ae.q(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createCylinderEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new me.c(ee, Qe, je, le)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ee, ee
      }
      createDirectedCylinderEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ae.q(0, 1, 0),
            Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ae.q(0, 1, 0);
          return new me.b(ee, Qe, je, le, Me)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ae.q(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ae.q(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createConeEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new pe(ee, Qe)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ee, ee
      }
      createDirectedConeEmitter() {
        const ee = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ae.q(0, 1, 0),
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ae.q(0, 1, 0);
          return new ce(ee, Qe, je, le)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ae.q(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ae.q(0, 1, 0));
        return this.particleEmitterType = ee, ee
      }
      createBoxEmitter(ee, Qe, je, le) {
        const Me = new Ke.e;
        return this.particleEmitterType = Me, this.direction1 = ee, this.direction2 = Qe, this.minEmitBox = je, this.maxEmitBox = le, Me
      }
      createMeshEmitter() {
        const ee = function() {
          return new ve(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ee, ee
      }
    }
    Se.BLENDMODE_ONEONE = 0, Se.BLENDMODE_STANDARD = 1, Se.BLENDMODE_ADD = 2, Se.BLENDMODE_MULTIPLY = 3, Se.BLENDMODE_MULTIPLYADD = 4, Se.BLENDMODE_SUBTRACT = -1;
    class he {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new oe.h(0, 0, 0, 0), this.currentColor2 = new oe.h(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = ae.q.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Ge {
      constructor(ee) {
        this.particleSystem = ee, this.position = ae.q.Zero(), this.direction = ae.q.Zero(), this.color = new oe.h(0, 0, 0, 0), this.colorStep = new oe.h(0, 0, 0, 0), this.initialColor = new oe.h(0, 0, 0, 0), this.colorDead = new oe.h(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new ae.o(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new he, this.id = Ge._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ee = this.age,
          Qe = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Qe ? (Qe = 1, ee = this._properties.randomCellOffset) : ee += this._properties.randomCellOffset);
        const je = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let le;
        le = this._properties.initialSpriteCellLoop ? (0, Ae.Clamp)(ee * Qe % this.lifeTime / this.lifeTime) : (0, Ae.Clamp)(ee * Qe / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + le * je | 0
      }
      _inheritParticleInfoToSubEmitter(ee) {
        if (ee.particleSystem.emitter.position) {
          const Qe = ee.particleSystem.emitter;
          if (Qe.position.fC(this.position), ee.inheritDirection) {
            const ee = ae.m.Qf[0];
            this.direction.normalizeToRef(ee), Qe.setDirection(ee, 0, Math.PI / 2)
          }
        } else {
          ee.particleSystem.emitter.fC(this.position)
        }
        this.direction.scaleToRef(ee.inheritedVelocityAmount / 2, ae.m.Qf[0]), ee.particleSystem._inheritedVelocityOffset.fC(ae.m.Qf[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ee of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ee)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Ge._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ee) {
        ee.position.fC(this.position), this._properties.initialDirection ? ee._properties.initialDirection ? ee._properties.initialDirection.fC(this._properties.initialDirection) : ee._properties.initialDirection = this._properties.initialDirection.clone() : ee._properties.initialDirection = null, ee.direction.fC(this.direction), this._properties.localPosition && (ee._properties.localPosition ? ee._properties.localPosition.fC(this._properties.localPosition) : ee._properties.localPosition = this._properties.localPosition.clone()), ee.color.fC(this.color), ee.colorStep.fC(this.colorStep), ee.initialColor.fC(this.initialColor), ee.colorDead.fC(this.colorDead), ee.lifeTime = this.lifeTime, ee.age = this.age, ee._properties.randomCellOffset = this._properties.randomCellOffset, ee.size = this.size, ee.scale.fC(this.scale), ee.angle = this.angle, ee.angularSpeed = this.angularSpeed, ee.particleSystem = this.particleSystem, ee.cellIndex = this.cellIndex, ee.id = this.id, ee._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ee._properties.currentColorGradient = this._properties.currentColorGradient, ee._properties.currentColor1.fC(this._properties.currentColor1), ee._properties.currentColor2.fC(this._properties.currentColor2)), this._properties.currentSizeGradient && (ee._properties.currentSizeGradient = this._properties.currentSizeGradient, ee._properties.currentSize1 = this._properties.currentSize1, ee._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ee._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ee._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ee._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ee._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ee._properties.currentVelocity1 = this._properties.currentVelocity1, ee._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ee._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ee._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ee._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ee._properties.currentDragGradient = this._properties.currentDragGradient, ee._properties.currentDrag1 = this._properties.currentDrag1, ee._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ee._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ee._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ee._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ee.remapData && this.remapData ? ee.remapData.fC(this.remapData) : ee.remapData = new ae.u(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2 ? (ee._properties.randomNoiseCoordinates1.fC(this._properties.randomNoiseCoordinates1), ee._properties.randomNoiseCoordinates2.fC(this._properties.randomNoiseCoordinates2)) : (ee._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ee._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ee.metadata = this.metadata
      }
    }
    Ge._Count = 0;
    var Fe = je(45513);
    class ge {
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
      constructor(ee, Qe, je, le) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Qe, this.HK = ee, this._scene = je, this._host = le, this._activeTargets = [], Qe._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            ge: this._getCorrectLoopMode()
          }, this._animation.dataType === Fe.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = ae.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ee = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ee)
        }
        if (this.HK instanceof Array) {
          let ee = 0;
          for (const Qe of this.HK) this._preparePath(Qe, ee), this._getOriginalValues(ee), ee++;
          this._targetIsArray = !0
        } else this._preparePath(this.HK), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Me = Qe.getEvents();
        if (Me && Me.length > 0)
          for (const ae of Me) this._events.push(ae._clone());
        this._enableBlending = ee && ee.animationPropertiesOverride ? ee.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = this._animation.targetPropertyPath;
        if (je.length > 1) {
          let le = ee;
          for (let ee = 0; ee < je.length - 1; ee++) {
            const Qe = je[ee];
            if (le = le[Qe], void 0 === le) throw new Error(`Invalid property (${Qe}) in property path (${je.join(".")})`)
          }
          this._targetPath = je[je.length - 1], this._activeTargets[Qe] = le
        } else this._targetPath = je[0], this._activeTargets[Qe] = ee;
        if (void 0 === this._activeTargets[Qe][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${je.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.HK instanceof Array) {
            let ee = 0;
            for (const Qe of this.HK) void 0 !== this._originalValue[ee] && this._setValue(Qe, this._activeTargets[ee], this._originalValue[ee], -1, ee), ee++
          } else void 0 !== this._originalValue[0] && this._setValue(this.HK, this._directTarget, this._originalValue[0], -1, 0);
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
      setValue(ee, Qe) {
        if (this._targetIsArray)
          for (let je = 0; je < this.HK.length; je++) {
            const le = this.HK[je];
            this._setValue(le, this._activeTargets[je], ee, Qe, je)
          } else this._setValue(this.HK, this._directTarget, ee, Qe, 0)
      }
      _getOriginalValues() {
        let ee, Qe = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const je = this._activeTargets[Qe];
        if (Fe.c.InheritOriginalValueFromActiveAnimations) {
          const ee = this._scene._activeAnimatables;
          for (let le = 0; le < ee.length; le++) {
            const Me = ee[le]._runtimeAnimations;
            for (let ee = 0; ee < Me.length; ee++) {
              const le = Me[ee];
              if (le !== this && le._targetPath === this._targetPath)
                for (let ee = 0; ee < le._activeTargets.length; ee++)
                  if (le._activeTargets[ee] === je && void 0 !== le._originalValue[ee]) return void(le._originalValue[ee] && le._originalValue[ee].clone ? this._originalValue[Qe] = le._originalValue[ee].clone() : this._originalValue[Qe] = le._originalValue[ee])
            }
          }
        }
        ee = je.getLocalMatrix && "_matrix" === this._targetPath ? je.getLocalMatrix() : je[this._targetPath], ee && ee.clone ? this._originalValue[Qe] = ee.clone() : this._originalValue[Qe] = ee
      }
      _registerTargetForLateAnimationBinding(ee, Qe) {
        const je = ee.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(je), je._lateAnimationHolders || (je._lateAnimationHolders = {}), je._lateAnimationHolders[ee.targetPath] || (je._lateAnimationHolders[ee.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Qe
        }), ee.isAdditive ? (je._lateAnimationHolders[ee.targetPath].additiveAnimations.push(ee), je._lateAnimationHolders[ee.targetPath].totalAdditiveWeight += ee.weight) : (je._lateAnimationHolders[ee.targetPath].animations.push(ee), je._lateAnimationHolders[ee.targetPath].totalWeight += ee.weight)
      }
      _setValue(ee, Qe, je, le, Me) {
        const Re = this._scene._animationWrites,
          ne = this._scene._animationWriteCount++;
        let Ye = Re[ne];
        if (Ye || (Ye = Re[ne] = {
            runtimeAnimation: this,
            target: ee,
            weight: le,
            additive: !1,
            blendingFactor: 1,
            UN: !1
          }), Ye.runtimeAnimation = this, Ye.target = ee, Ye.weight = le, Ye.additive = this.isAdditive, Ye.UN = !1, this._currentActiveTarget = Qe, this._weight = le, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ee = Qe[this._targetPath];
            ee.clone ? this._originalBlendValue = ee.clone() : this._originalBlendValue = ee
          }
          this._originalBlendValue.m ? Fe.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? ae.b.DecomposeLerpToRef(this._originalBlendValue, je, this._blendingFactor, this._currentValue) : this._currentValue = ae.b.DecomposeLerp(this._originalBlendValue, je, this._blendingFactor) : this._currentValue ? ae.b.LerpToRef(this._originalBlendValue, je, this._blendingFactor, this._currentValue) : this._currentValue = ae.b.Lerp(this._originalBlendValue, je, this._blendingFactor) : this._currentValue = Fe.c._UniversalLerp(this._originalBlendValue, je, this._blendingFactor);
          const le = ee && ee.animationPropertiesOverride ? ee.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          Ye.blendingFactor = this._blendingFactor, this._blendingFactor += le
        } else Ye.blendingFactor = 1, this._currentValue ? this._currentValue.fC ? this._currentValue.fC(je) : this._currentValue = je : this._currentValue = je?.clone ? je.clone() : je; - 1 !== le ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Me]) : this._animationState.ge === Fe.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Me], Qe[this._targetPath]) : Qe[this._targetPath] = this._originalValue[Me] + this._currentValue : Qe[this._targetPath] = this._currentValue, ee.Yae && ee.Yae(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.HK && this.HK.animationPropertiesOverride) {
          return "MorphTarget" === this.HK.getClassName?.() && null == this.HK._animationPropertiesOverride ? this._animation.ge : this.HK.animationPropertiesOverride.ge
        }
        return this._animation.ge
      }
      goToFrame(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const je = this._animation.getKeys();
        ee < je[0].frame ? ee = je[0].frame : ee > je[je.length - 1].frame && (ee = je[je.length - 1].frame);
        const le = this._events;
        if (le.length)
          for (let ae = 0; ae < le.length; ae++) le[ae].onlyOnce || (le[ae].isDone = le[ae].frame < ee);
        this._currentFrame = ee;
        const Me = this._animation._interpolate(ee, this._animationState);
        this.setValue(Me, Qe)
      }
      _prepareForSpeedRatioChange(ee) {
        const Qe = this._previousElapsedTime * (this._animation.framePerSecond * ee) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Qe
      }
      animate(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Re = this._animation,
          ne = Re.targetPropertyPath;
        if (!ne || ne.length < 1) return this._stopped = !0, !1;
        let Ye, re = !0;
        const oe = this._events;
        let Ke;
        if (this._coreRuntimeAnimation) Ke = je - Qe, Ye = this._coreRuntimeAnimation.currentFrame, this._currentFrame = Ye, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let ae;
          (Qe < this._minFrame || Qe > this._maxFrame) && (Qe = this._minFrame), (je < this._minFrame || je > this._maxFrame) && (je = this._maxFrame), Ke = je - Qe;
          let ne = ee * (Re.framePerSecond * Me) / 1e3 + this._absoluteFrameOffset,
            ie = 0,
            Ae = !1;
          const we = le && this._animationState.ge === Fe.c.ANIMATIONLOOPMODE_YOYO;
          if (we) {
            const ee = (ne - Qe) / Ke,
              je = Math.sin(ee * Math.PI);
            ne = Math.abs(je) * Ke + Qe;
            const le = je >= 0 ? 1 : -1;
            this._yoyoDirection !== le && (Ae = !0), this._yoyoDirection = le
          }
          if (this._previousElapsedTime = ee, this._previousAbsoluteFrame = ne, !le && je >= Qe && (ne >= Ke && Me > 0 || ne <= 0 && Me < 0)) re = !1, ie = Re.evaluate(je);
          else if (!le && Qe >= je && (ne <= Ke && Me < 0 || ne >= 0 && Me > 0)) re = !1, ie = Re.evaluate(Qe);
          else if (this._animationState.ge !== Fe.c.ANIMATIONLOOPMODE_CYCLE) {
            const ee = je.toString() + Qe.toString();
            if (!this._offsetsCache[ee]) {
              this._animationState.repeatCount = 0, this._animationState.ge = Fe.c.ANIMATIONLOOPMODE_CYCLE;
              const le = Re._interpolate(Qe, this._animationState),
                Me = Re._interpolate(je, this._animationState);
              switch (this._animationState.ge = this._getCorrectLoopMode(), Re.dataType) {
                case Fe.c.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ee] = Me - le;
                  break;
                case Fe.c.ANIMATIONTYPE_QUATERNION:
                case Fe.c.ANIMATIONTYPE_VECTOR3:
                case Fe.c.ANIMATIONTYPE_VECTOR2:
                case Fe.c.ANIMATIONTYPE_SIZE:
                case Fe.c.ANIMATIONTYPE_COLOR3:
                case Fe.c.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ee] = Me.subtract(le)
              }
              this._highLimitsCache[ee] = Me
            }
            ie = this._highLimitsCache[ee], ae = this._offsetsCache[ee]
          }
          if (void 0 === ae) switch (Re.dataType) {
            case Fe.c.ANIMATIONTYPE_FLOAT:
              ae = 0;
              break;
            case Fe.c.ANIMATIONTYPE_QUATERNION:
              ae = Fe.m;
              break;
            case Fe.c.ANIMATIONTYPE_VECTOR3:
              ae = Fe.s;
              break;
            case Fe.c.ANIMATIONTYPE_VECTOR2:
              ae = Fe.p;
              break;
            case Fe.c.ANIMATIONTYPE_SIZE:
              ae = Fe.n;
              break;
            case Fe.c.ANIMATIONTYPE_COLOR3:
              ae = Fe.f;
              break;
            case Fe.c.ANIMATIONTYPE_COLOR4:
              ae = Fe.j
          }
          const fe = this._host ? this._host.syncRoot : null;
          let Ne, Pe = this._playbackFrames,
            me = !1;
          if (fe) {
            const ee = fe.toFrame - fe.fromFrame,
              je = fe.masterFrame,
              le = (je - fe.fromFrame) / ee;
            Ye = Qe + Ke * le;
            const Me = fe.getAnimations()[0];
            if (Me && 0 !== ee) {
              const ee = Ke * le,
                Qe = Me._playbackTo - Me._playbackFrom;
              if (0 !== Qe && Me._playbackFrom <= fe.fromFrame && Me._playbackTo >= fe.toFrame) {
                Pe = Ke * Math.round((Me._playbackFrames - (Me._currentFrame - Me._playbackFrom)) / Qe) + ee
              } else me = (je - this._playbackSyncMasterFrame) * (Me._playbackFrames - this._playbackSyncMasterPlayed) < 0, Pe = ee;
              me = me || Me._playbackJumped, this._playbackSyncMasterPlayed = Me._playbackFrames, this._playbackSyncMasterFrame = je
            }
          } else Ye = ne > 0 && Qe > je || ne < 0 && Qe < je ? re && 0 !== Ke ? je + ne % Ke : Qe : re && 0 !== Ke ? Qe + ne % Ke : je;
          if (!we && (Me > 0 && this.currentFrame > Ye || Me < 0 && this.currentFrame < Ye) || we && Ae) {
            this._onLoop();
            for (let ee = 0; ee < oe.length; ee++) oe[ee].onlyOnce || (oe[ee].isDone = !1);
            this._animationState.key = Me > 0 ? 0 : Re.getKeys().length - 1
          }
          if (this._currentFrame = Ye, this._animationState.repeatCount = 0 === Ke ? 0 : ne / Ke | 0, this._animationState.highLimitValue = ie, this._animationState.offsetValue = ae, this._playbackFrom = Qe, this._playbackTo = je, this._playbackJumped = me, this._playbackSyncRoot = fe, fe) Ne = Pe;
          else if (re) Ne = we ? Ye === Qe && ne === je ? Ke : Ye - Qe : ne;
          else {
            const ee = 0 !== Ke ? Math.floor(this._playbackFrames / Ke) : 0;
            Ne = (Ye === je ? ee + 1 : ee) * Ke
          }
          this._playbackFrames = Ne, this._playbackProgress = this._animationState.ge === Fe.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Ke : Ne
        }
        const ie = Re._interpolate(Ye, this._animationState);
        if (this.setValue(ie, ae), oe.length)
          for (let Ae = 0; Ae < oe.length; Ae++)
            if (Ke >= 0 && Ye >= oe[Ae].frame && oe[Ae].frame >= Qe || Ke < 0 && Ye <= oe[Ae].frame && oe[Ae].frame <= Qe) {
              const ee = oe[Ae];
              ee.isDone || (ee.onlyOnce && (oe.splice(Ae, 1), Ae--), ee.isDone = !0, ee.action(Ye))
            } return re || (this._stopped = !0), re
      }
    }
    var te = je(44334);
    class Be {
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
        for (let Qe = 0; Qe < this._runtimeAnimations.length; Qe++) {
          this._runtimeAnimations[Qe]._prepareForSpeedRatioChange(ee)
        }
        this._speedRatio = ee, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          ne = arguments.length > 6 ? arguments[6] : void 0,
          Ye = arguments.length > 7 ? arguments[7] : void 0,
          re = arguments.length > 8 ? arguments[8] : void 0,
          oe = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Ke = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Qe, this.fromFrame = je, this.toFrame = le, this.loopAnimation = ae, this.onAnimationEnd = ne, this.onAnimationLoop = re, this.isAdditive = oe, this.playOrder = Ke, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.yK = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Me.e, this.onAnimationLoopObservable = new Me.e, this._scene = ee, Ye && this.appendAnimations(Qe, Ye), this._speedRatio = Re, ee._activeAnimatables.push(this)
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
      appendAnimations(ee, Qe) {
        for (let je = 0; je < Qe.length; je++) {
          const le = Qe[je],
            Me = new ge(ee, le, this._scene, this);
          Me._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Me)
        }
      }
      getAnimationByTargetProperty(ee) {
        const Qe = this._runtimeAnimations;
        for (let je = 0; je < Qe.length; je++)
          if (Qe[je].animation.targetProperty === ee) return Qe[je].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ee) {
        const Qe = this._runtimeAnimations;
        for (let je = 0; je < Qe.length; je++)
          if (Qe[je].animation.targetProperty === ee) return Qe[je];
        return null
      }
      reset() {
        const ee = this._runtimeAnimations;
        for (let Qe = 0; Qe < ee.length; Qe++) ee[Qe].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ee) {
        const Qe = this._runtimeAnimations;
        for (let je = 0; je < Qe.length; je++) Qe[je].animation.enableBlending = !0, Qe[je].animation.blendingSpeed = ee
      }
      disableBlending() {
        const ee = this._runtimeAnimations;
        for (let Qe = 0; Qe < ee.length; Qe++) ee[Qe].animation.enableBlending = !1
      }
      goToFrame(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this._runtimeAnimations;
        if (je[0]) {
          const Qe = je[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? je[0].currentFrame;
          const le = 0 === this.speedRatio ? 0 : (ee - this._frameToSyncFromJump) / Qe * 1e3 / this.speedRatio;
          this._manualJumpDelay = -le
        }
        for (let le = 0; le < je.length; le++) je[le].goToFrame(ee, Qe ? this._weight : -1);
        this._goToFrame = ee
      }
      get paused() {
        return this.yK
      }
      pause() {
        this.yK || (this.yK = !0)
      }
      restart() {
        this.yK = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ee || Qe) {
          const Me = this._scene._activeAnimatables.indexOf(this);
          if (Me > -1) {
            const ae = this._runtimeAnimations;
            for (let je = ae.length - 1; je >= 0; je--) {
              const le = ae[je];
              ee && le.animation.name != ee || (Qe && !Qe(le.target) || (le.dispose(), ae.splice(je, 1)))
            }
            0 == ae.length && (je || this._scene._activeAnimatables.splice(Me, 1), le || this._raiseOnAnimationEnd())
          }
        } else {
          const ee = this._scene._activeAnimatables.indexOf(this);
          if (ee > -1) {
            je || this._scene._activeAnimatables.splice(ee, 1);
            const Qe = this._runtimeAnimations;
            for (let ee = 0; ee < Qe.length; ee++) Qe[ee].dispose();
            this._runtimeAnimations.length = 0, le || this._raiseOnAnimationEnd()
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
        if (this.yK) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ee), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ee, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ee - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Be.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Qe = !1;
        const je = this._runtimeAnimations;
        let le;
        for (le = 0; le < je.length; le++) {
          const Me = je[le].animate(ee - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Qe = Qe || Me
        }
        if (this.animationStarted = Qe, !Qe) {
          if (this.disposeOnEnd)
            for (le = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(le, 1), le = 0; le < je.length; le++) je[le].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Qe
      }
    }

    function ze(ee) {
      if (0 === ee.totalWeight && 0 === ee.totalAdditiveWeight) return ee.originalValue;
      let Qe = 1;
      const je = ae.m.Qf[0],
        le = ae.m.Qf[1],
        Me = ae.m.Quaternion[0];
      let Re = 0;
      const ne = ee.animations[0],
        Ye = ee.originalValue;
      let re, oe = !1;
      if (ee.totalWeight < 1) re = 1 - ee.totalWeight, Ye.decompose(le, Me, je);
      else {
        if (Re = 1, Qe = ee.totalWeight, re = ne.weight / Qe, 1 == re) {
          if (!ee.totalAdditiveWeight) return ne.currentValue;
          oe = !0
        }
        ne.currentValue.decompose(le, Me, je)
      }
      if (!oe) {
        le.scaleInPlace(re), je.scaleInPlace(re), Me.scaleInPlace(re);
        for (let ne = Re; ne < ee.animations.length; ne++) {
          const Re = ee.animations[ne];
          if (0 === Re.weight) continue;
          re = Re.weight / Qe;
          const Ye = ae.m.Qf[2],
            oe = ae.m.Qf[3],
            Ke = ae.m.Quaternion[1];
          Re.currentValue.decompose(oe, Ke, Ye), oe.scaleAndAddToRef(re, le), Ke.scaleAndAddToRef(ae.f.Dot(Me, Ke) > 0 ? re : -re, Me), Ye.scaleAndAddToRef(re, je)
        }
        Me.normalize()
      }
      for (let ie = 0; ie < ee.additiveAnimations.length; ie++) {
        const Qe = ee.additiveAnimations[ie];
        if (0 === Qe.weight) continue;
        const Re = ae.m.Qf[2],
          ne = ae.m.Qf[3],
          Ye = ae.m.Quaternion[1];
        Qe.currentValue.decompose(ne, Ye, Re), ne.multiplyToRef(le, ne), ae.q.LerpToRef(le, ne, Qe.weight, le), Me.multiplyToRef(Ye, Ye), ae.f.SlerpToRef(Me, Ye, Qe.weight, Me), Re.scaleAndAddToRef(Qe.weight, je)
      }
      const Ke = ne ? ne._animationState.workValue : ae.m.Matrix[0].clone();
      return ae.b.ComposeToRef(le, Me, je, Ke), Ke
    }

    function Le(ee, Qe) {
      if (0 === ee.totalWeight && 0 === ee.totalAdditiveWeight) return Qe;
      const je = ee.animations[0],
        le = ee.originalValue;
      let Me = Qe;
      if (0 === ee.totalWeight && ee.totalAdditiveWeight > 0) Me.fC(le);
      else if (1 === ee.animations.length) {
        if (ae.f.SlerpToRef(le, je.currentValue, Math.min(1, ee.totalWeight), Me), 0 === ee.totalAdditiveWeight) return Me
      } else if (ee.animations.length > 1) {
        let je, Re, ne = 1;
        if (ee.totalWeight < 1) {
          const Qe = 1 - ee.totalWeight;
          je = [], Re = [], je.push(le), Re.push(Qe)
        } else {
          if (2 === ee.animations.length && (ae.f.SlerpToRef(ee.animations[0].currentValue, ee.animations[1].currentValue, ee.animations[1].weight / ee.totalWeight, Qe), 0 === ee.totalAdditiveWeight)) return Qe;
          je = [], Re = [], ne = ee.totalWeight
        }
        for (let Qe = 0; Qe < ee.animations.length; Qe++) {
          const le = ee.animations[Qe];
          je.push(le.currentValue), Re.push(le.weight / ne)
        }
        let Ye = 0;
        for (let ee = 0; ee < je.length;) ee ? (Ye += Re[ee], ae.f.SlerpToRef(Me, je[ee], Re[ee] / Ye, Me), ee++) : (ae.f.SlerpToRef(je[ee], je[ee + 1], Re[ee + 1] / (Re[ee] + Re[ee + 1]), Qe), Me = Qe, Ye = Re[ee] + Re[ee + 1], ee += 2)
      }
      for (let Re = 0; Re < ee.additiveAnimations.length; Re++) {
        const Qe = ee.additiveAnimations[Re];
        0 !== Qe.weight && (Me.multiplyToRef(Qe.currentValue, ae.m.Quaternion[0]), ae.f.SlerpToRef(Me, ae.m.Quaternion[0], Qe.weight, Me))
      }
      return Me
    }

    function Te(ee, Qe) {
      Qe && (Qe.prototype.copyAnimationRange = function(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Fe.c(this.name, "_matrix", ee.animations[0].framePerSecond, Fe.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const ae = ee.animations[0].getRange(Qe);
        if (!ae) return !1;
        const Re = ae.from,
          ne = ae.to,
          Ye = ee.animations[0].getKeys(),
          re = ee.length,
          oe = ee.getParent(),
          Ke = this.getParent(),
          ie = le && oe && re && this.length && re !== this.length,
          Ae = ie && Ke && oe ? Ke.length / oe.length : 1,
          we = le && !Ke && Me && (1 !== Me.x || 1 !== Me.y || 1 !== Me.z),
          fe = this.animations[0].getKeys();
        let Ne, Pe, me;
        for (let pe = 0, ce = Ye.length; pe < ce; pe++) Ne = Ye[pe], Ne.frame >= Re && Ne.frame <= ne && (le ? (me = Ne.value.clone(), ie ? (Pe = me.getTranslation(), me.setTranslation(Pe.scaleInPlace(Ae))) : we && Me ? (Pe = me.getTranslation(), me.setTranslation(Pe.multiplyInPlace(Me))) : me = Ne.value) : me = Ne.value, fe.push({
          frame: Ne.frame + je,
          value: me
        }));
        return this.animations[0].createRange(Qe, Re + je, ne + je), !0
      }), ee && (ee.prototype._animate = function(ee) {
        const Qe = this._animationWrites,
          je = this._animationWriteCount;
        let le = 0;
        for (let ae = this._animationStepWriteCount; ae < je; ae++) {
          const ee = Qe[ae];
          ee.UN && -1 === ee.weight || (ee.UN = !0, Qe[ae] = Qe[le], Qe[le] = ee, le++)
        }
        for (let ae = le; ae < je; ae++) {
          const ee = Qe[ae];
          ee.runtimeAnimation = null, ee.target = null
        }
        if (this._animationWriteCount = le, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Me = te.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Me
        }
        this.deltaTime = void 0 !== ee ? ee : this.useConstantAnimationDeltaTime ? 16 : (Me - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Me;
        const Re = this._activeAnimatables;
        if (0 === Re.length) return;
        this._animationTime += this.deltaTime;
        const ne = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let ae = 0; ae < Re.length; ae++) {
          const ee = Re[ae];
          !ee._animate(ne) && ee.disposeOnEnd && ae--
        }! function(ee) {
          if (ee._registeredForLateAnimationBindings.length) {
            for (let Qe = 0; Qe < ee._registeredForLateAnimationBindings.length; Qe++) {
              const je = ee._registeredForLateAnimationBindings.data[Qe];
              for (const ee in je._lateAnimationHolders) {
                const Qe = je._lateAnimationHolders[ee],
                  le = Qe.animations[0],
                  Me = Qe.originalValue;
                if (void 0 === Me || null === Me) continue;
                const Re = Fe.c.AllowMatrixDecomposeForInterpolation && Me.m;
                let ne = je[ee];
                if (Re) ne = ze(Qe);
                else if (void 0 !== Me.w) ne = Le(Qe, ne || ae.f.Identity());
                else {
                  let ee = 0,
                    je = 1;
                  const ae = le && le._animationState.ge === Fe.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Qe.totalWeight < 1) ne = ae ? Me.clone ? Me.clone() : Me : le && Me.scale ? Me.scale(1 - Qe.totalWeight) : le ? Me * (1 - Qe.totalWeight) : Me.clone ? Me.clone() : Me;
                  else if (le) {
                    je = Qe.totalWeight;
                    const Re = le.weight / je;
                    ne = 1 !== Re ? le.currentValue.scale ? le.currentValue.scale(Re) : le.currentValue * Re : (Qe.animations.length > 1 || Qe.additiveAnimations.length > 0) && le.currentValue.clone ? le.currentValue.clone() : le.currentValue, ae && (ne.addToRef ? ne.addToRef(Me, ne) : ne += Me), ee = 1
                  }
                  for (let le = ee; le < Qe.animations.length; le++) {
                    const ee = Qe.animations[le],
                      Me = ee.weight / je;
                    Me && (ee.currentValue.scaleAndAddToRef ? ee.currentValue.scaleAndAddToRef(Me, ne) : ne += ee.currentValue * Me)
                  }
                  for (let le = 0; le < Qe.additiveAnimations.length; le++) {
                    const ee = Qe.additiveAnimations[le],
                      je = ee.weight;
                    je && (ee.currentValue.scaleAndAddToRef ? ee.currentValue.scaleAndAddToRef(je, ne) : ne += ee.currentValue * je)
                  }
                }
                je[ee] = ne
              }
              je._lateAnimationHolders = {}
            }
            ee._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ee.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ee, Qe) => ee.playOrder - Qe.playOrder))
      }, ee.prototype.beginWeightedAnimation = function(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Me = arguments.length > 4 ? arguments[4] : void 0,
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 ? arguments[7] : void 0,
          Ye = arguments.length > 8 ? arguments[8] : void 0,
          re = arguments.length > 9 ? arguments[9] : void 0,
          oe = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ke = this.beginAnimation(ee, Qe, je, Me, ae, Re, ne, !1, Ye, re, oe);
        return Ke.weight = le, Ke
      }, ee.prototype.beginAnimation = function(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          ae = arguments.length > 5 ? arguments[5] : void 0,
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Ye = arguments.length > 8 ? arguments[8] : void 0,
          re = arguments.length > 9 ? arguments[9] : void 0,
          oe = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Me < 0) {
          const ee = Qe;
          Qe = je, je = ee, Me = -Me
        }
        Qe > je && (Me = -Me), ne && this.stopAnimation(ee, void 0, Ye), Re || (Re = new Be(this, ee, Qe, je, le, Me, ae, void 0, re, oe));
        const Ke = !Ye || Ye(ee);
        if (ee.animations && Ke && Re.appendAnimations(ee, ee.animations), ee.getAnimatables) {
          const oe = ee.getAnimatables();
          for (let ee = 0; ee < oe.length; ee++) this.beginAnimation(oe[ee], Qe, je, le, Me, ae, Re, ne, Ye, re)
        }
        return Re.reset(), Re
      }, ee.prototype.beginHierarchyAnimation = function(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Re = arguments.length > 6 ? arguments[6] : void 0,
          ne = arguments.length > 7 ? arguments[7] : void 0,
          Ye = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          re = arguments.length > 9 ? arguments[9] : void 0,
          oe = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Ke = ee.getDescendants(Qe),
          ie = [];
        ie.push(this.beginAnimation(ee, je, le, Me, ae, Re, ne, Ye, re, void 0, oe));
        for (const Ae of Ke) ie.push(this.beginAnimation(Ae, je, le, Me, ae, Re, ne, Ye, re, void 0, oe));
        return ie
      }, ee.prototype.beginDirectAnimation = function(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (ae < 0) {
          const ee = je;
          je = le, le = ee, ae = -ae
        }
        je > le && (ae = -ae);
        return new Be(this, ee, je, le, Me, ae, arguments.length > 6 ? arguments[6] : void 0, Qe, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ee.prototype.beginDirectHierarchyAnimation = function(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        let re = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const oe = ee.getDescendants(Qe),
          Ke = [];
        Ke.push(this.beginDirectAnimation(ee, je, le, Me, ae, Re, ne, Ye, re));
        for (const ie of oe) Ke.push(this.beginDirectAnimation(ie, je, le, Me, ae, Re, ne, Ye, re));
        return Ke
      }, ee.prototype.getAnimatableByTarget = function(ee) {
        for (let Qe = 0; Qe < this._activeAnimatables.length; Qe++)
          if (this._activeAnimatables[Qe].target === ee) return this._activeAnimatables[Qe];
        return null
      }, ee.prototype.getAllAnimatablesByTarget = function(ee) {
        const Qe = [];
        for (let je = 0; je < this._activeAnimatables.length; je++) this._activeAnimatables[je].target === ee && Qe.push(this._activeAnimatables[je]);
        return Qe
      }, ee.prototype.stopAnimation = function(ee, Qe, je) {
        const le = this.getAllAnimatablesByTarget(ee);
        for (const Me of le) Me.stop(Qe, je)
      }, ee.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ee = 0; ee < this._activeAnimatables.length; ee++) this._activeAnimatables[ee].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ee of this.animationGroups) ee.stop()
      })
    }
    Be.ProcessPausedAnimatables = !1;
    var Ue, qe = je(40924),
      Je = je(44643),
      We = je(44307);
    class Ce extends Je.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ee) {
        (ee.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.fC(ee), this._markAsDirtyAndDecompose())
      }
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ee, Qe.yE(), !1), this.name = ee, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Qe, this._localMatrix = le?.clone() ?? ae.b.Identity(), this._restMatrix = Me ?? this._localMatrix.clone(), this._bindMatrix = Re ?? this._localMatrix.clone(), this._index = ne, this._absoluteMatrix = new ae.b, this._absoluteBindMatrix = new ae.b, this._absoluteInverseBindMatrix = new ae.b, this._finalMatrix = new ae.b, Qe.bones.push(this), this.setParent(je, !1), this._updateAbsoluteBindMatrices()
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
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ee) {
          if (this.parent) {
            const ee = this.parent.children.indexOf(this); - 1 !== ee && this.parent.children.splice(ee, 1)
          }
          this._parentNode = ee, this.parent && this.parent.children.push(this), Qe && this._updateAbsoluteBindMatrices(), this.Yae()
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
        this._restMatrix.fC(ee)
      }
      setRestPose(ee) {
        this.setRestMatrix(ee)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ee) {
        this.Zje(ee)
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
          const ee = ae.m.Qf[0],
            Qe = ae.m.Quaternion[0],
            je = ae.m.Qf[1];
          this.getRestMatrix().decompose(ee, Qe, je), this._linkedTransformNode.position.fC(je), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? ae.f.Identity(), this._linkedTransformNode.rotationQuaternion.fC(Qe), this._linkedTransformNode.JK.fC(ee)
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
        return this._decompose(), this.pMe
      }
      set position(ee) {
        this._decompose(), this.pMe.fC(ee), this._markAsDirtyAndCompose()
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
      get JK() {
        return this.getScale()
      }
      set JK(ee) {
        this.setScale(ee)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = ae.q.Zero(), this._localRotation = ae.f.Zero(), this.pMe = ae.q.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.pMe))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, ae.b.ComposeToRef(this._localScaling, this._localRotation, this.pMe, this._localMatrix)) : this._needToCompose = !1)
      }
      Zje(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.fC(ee), Qe && this._updateAbsoluteBindMatrices(), je ? this._matrix = ee : this.Yae()
      }
      _updateAbsoluteBindMatrices(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ee || (ee = this._bindMatrix), this.parent ? ee.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.fC(ee), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Qe)
          for (let je = 0; je < this.children.length; je++) this.children[je]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      Yae() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.Yae(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.Yae(), this._needToDecompose = !0
      }
      _updatePosition(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Me = this.getLocalMatrix();
        if (0 == Qe) le ? (Me.addAtIndex(12, ee.x), Me.addAtIndex(13, ee.y), Me.addAtIndex(14, ee.z)) : Me.setTranslationFromFloats(ee.x, ee.y, ee.z);
        else {
          const Qe = Ce._TmpMats[0],
            Re = Ce._TmpVecs[0];
          this.parent ? (Qe.fC(this.parent.getAbsoluteMatrix()), je && Qe.multiplyToRef(je.getWorldMatrix(), Qe)) : ae.b.IdentityToRef(Qe), le && Qe.setTranslationFromFloats(0, 0, 0), Qe.invert(), ae.q.TransformCoordinatesToRef(ee, Qe, Re), le ? (Me.addAtIndex(12, Re.x), Me.addAtIndex(13, Re.y), Me.addAtIndex(14, Re.z)) : Me.setTranslationFromFloats(Re.x, Re.y, Re.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ee, Qe, je, !0)
      }
      setPosition(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ee, Qe, je, !1)
      }
      setAbsolutePosition(ee, Qe) {
        this.setPosition(ee, 1, Qe)
      }
      scale(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Me = this.getLocalMatrix(),
          Re = Ce._TmpMats[0];
        ae.b.ScalingToRef(ee, Qe, je, Re), Re.multiplyToRef(Me, Me), Re.invert();
        for (const ae of this.children) {
          const le = ae.getLocalMatrix();
          le.multiplyToRef(Re, le), le.multiplyAtIndex(12, ee), le.multiplyAtIndex(13, Qe), le.multiplyAtIndex(14, je), ae._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), le)
          for (const ae of this.children) ae.scale(ee, Qe, je, le)
      }
      setScale(ee) {
        this._decompose(), this._localScaling.fC(ee), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ee) {
        this._decompose(), ee.fC(this._localScaling)
      }
      setYawPitchRoll(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Me = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === le) {
          const Re = Ce._TmpQuat;
          return ae.f.RotationYawPitchRollToRef(ee, Qe, je, Re), void this.setRotationQuaternion(Re, le, Me)
        }
        const Re = Ce._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Re, Me)) return;
        const ne = Ce._TmpMats[1];
        ae.b.RotationYawPitchRollToRef(ee, Qe, je, ne), Re.multiplyToRef(ne, ne), this._rotateWithMatrix(ne, le, Me)
      }
      rotate(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        const Me = Ce._TmpMats[0];
        Me.setTranslationFromFloats(0, 0, 0), ae.b.RotationAxisToRef(ee, Qe, Me), this._rotateWithMatrix(Me, je, le)
      }
      setAxisAngle(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === je) {
          const Me = Ce._TmpQuat;
          return ae.f.RotationAxisToRef(ee, Qe, Me), void this.setRotationQuaternion(Me, je, le)
        }
        const Me = Ce._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Me, le)) return;
        const Re = Ce._TmpMats[1];
        ae.b.RotationAxisToRef(ee, Qe, Re), Me.multiplyToRef(Re, Re), this._rotateWithMatrix(Re, je, le)
      }
      setRotation(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ee.y, ee.x, ee.z, Qe, je)
      }
      setRotationQuaternion(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Qe) return this._decompose(), this._localRotation.fC(ee), void this._markAsDirtyAndCompose();
        const le = Ce._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(le, je)) return;
        const Me = Ce._TmpMats[1];
        ae.b.FromQuaternionToRef(ee, Me), le.multiplyToRef(Me, Me), this._rotateWithMatrix(Me, Qe, je)
      }
      setRotationMatrix(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Qe) {
          const le = Ce._TmpQuat;
          return ae.f.FromRotationMatrixToRef(ee, le), void this.setRotationQuaternion(le, Qe, je)
        }
        const le = Ce._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(le, je)) return;
        const Me = Ce._TmpMats[1];
        Me.fC(ee), le.multiplyToRef(ee, Me), this._rotateWithMatrix(Me, Qe, je)
      }
      _rotateWithMatrix(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = this.getLocalMatrix(),
          Me = le.m[12],
          ae = le.m[13],
          Re = le.m[14],
          ne = this.getParent(),
          Ye = Ce._TmpMats[3],
          re = Ce._TmpMats[4];
        ne && 1 == Qe ? (je ? (Ye.fC(je.getWorldMatrix()), ne.getAbsoluteMatrix().multiplyToRef(Ye, Ye)) : Ye.fC(ne.getAbsoluteMatrix()), re.fC(Ye), re.invert(), le.multiplyToRef(Ye, le), le.multiplyToRef(ee, le), le.multiplyToRef(re, le)) : 1 == Qe && je ? (Ye.fC(je.getWorldMatrix()), re.fC(Ye), re.invert(), le.multiplyToRef(Ye, le), le.multiplyToRef(ee, le), le.multiplyToRef(re, le)) : le.multiplyToRef(ee, le), le.setTranslationFromFloats(Me, ae, Re), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ee, Qe) {
        const je = Ce._TmpMats[2];
        return ee.fC(this.getAbsoluteMatrix()), Qe ? (ee.multiplyToRef(Qe.getWorldMatrix(), ee), ae.b.ScalingToRef(Qe.JK.x, Qe.JK.y, Qe.JK.z, je)) : ae.b.IdentityToRef(je), ee.invert(), !isNaN(ee.m[0]) && (je.multiplyAtIndex(0, this._scalingDeterminant), ee.multiplyToRef(je, ee), !0)
      }
      nG() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = ae.q.Zero();
        return this.getPositionToRef(ee, Qe, je), je
      }
      getPositionToRef() {
        let ee = arguments.length > 1 ? arguments[1] : void 0,
          Qe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ee = this.getLocalMatrix();
          Qe.x = ee.m[12], Qe.y = ee.m[13], Qe.z = ee.m[14]
        } else {
          const je = Ce._TmpMats[0].fC(this.getAbsoluteMatrix());
          ee && je.multiplyToRef(ee.getWorldMatrix(), je), Qe.x = je.m[12], Qe.y = je.m[13], Qe.z = je.m[14]
        }
      }
      getAbsolutePosition() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Qe = ae.q.Zero();
        return this.getPositionToRef(1, ee, Qe), Qe
      }
      getAbsolutePositionToRef(ee, Qe) {
        this.getPositionToRef(1, ee, Qe)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.fC(this._localMatrix);
          const ee = this._skeleton.getPoseMatrix();
          ee && this._absoluteMatrix.multiplyToRef(ee, this._absoluteMatrix)
        }
        const ee = this.children,
          Qe = ee.length;
        for (let je = 0; je < Qe; je++) ee[je].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      cQe(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = ae.q.Zero();
        return this.getDirectionToRef(ee, Qe, je), je
      }
      getDirectionToRef(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = Ce._TmpMats[0].fC(this.getAbsoluteMatrix());
        Qe && le.multiplyToRef(Qe.getWorldMatrix(), le), ae.q.TransformNormalToRef(ee, le, je), je.normalize()
      }
      getRotation() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = ae.q.Zero();
        return this.getRotationToRef(ee, Qe, je), je
      }
      getRotationToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = Ce._TmpQuat;
        this.getRotationQuaternionToRef(ee, Qe, le), le.toEulerAnglesToRef(je)
      }
      getRotationQuaternion() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = ae.f.Identity();
        return this.getRotationQuaternionToRef(ee, Qe, je), je
      }
      getRotationQuaternionToRef() {
        let ee = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Qe.fC(this._localRotation);
        else {
          const je = Ce._TmpMats[0],
            le = this.getAbsoluteMatrix();
          ee ? le.multiplyToRef(ee.getWorldMatrix(), je) : je.fC(le), je.multiplyAtIndex(0, this._scalingDeterminant), je.multiplyAtIndex(1, this._scalingDeterminant), je.multiplyAtIndex(2, this._scalingDeterminant), je.decompose(void 0, Qe, void 0)
        }
      }
      getRotationMatrix() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 ? arguments[1] : void 0;
        const je = ae.b.Identity();
        return this.getRotationMatrixToRef(ee, Qe, je), je
      }
      getRotationMatrixToRef() {
        let ee = arguments.length > 1 ? arguments[1] : void 0,
          Qe = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Qe);
        else {
          const je = Ce._TmpMats[0],
            le = this.getAbsoluteMatrix();
          ee ? le.multiplyToRef(ee.getWorldMatrix(), je) : je.fC(le), je.multiplyAtIndex(0, this._scalingDeterminant), je.multiplyAtIndex(1, this._scalingDeterminant), je.multiplyAtIndex(2, this._scalingDeterminant), je.getRotationMatrixToRef(Qe)
        }
      }
      getAbsolutePositionFromLocal(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = ae.q.Zero();
        return this.getAbsolutePositionFromLocalToRef(ee, Qe, je), je
      }
      getAbsolutePositionFromLocalToRef(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = Ce._TmpMats[0].fC(this.getAbsoluteMatrix());
        Qe && le.multiplyToRef(Qe.getWorldMatrix(), le), ae.q.TransformCoordinatesToRef(ee, le, je)
      }
      getLocalPositionFromAbsolute(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const je = ae.q.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ee, Qe, je), je
      }
      getLocalPositionFromAbsoluteToRef(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const le = Ce._TmpMats[0].fC(this.getAbsoluteMatrix());
        Qe && le.multiplyToRef(Qe.getWorldMatrix(), le), le.invert(), ae.q.TransformCoordinatesToRef(ee, le, je)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ee = this._skeleton.bones.indexOf(this);
        if (-1 !== ee && this._skeleton.bones.splice(ee, 1), this._parentNode && this._parentNode.children) {
          const ee = this._parentNode.children,
            Qe = ee.indexOf(this); - 1 !== Qe && ee.splice(Qe, 1)
        }
        super.dispose()
      }
    }
    Ce._TmpVecs = (0, qe.b)(2, ae.q.Zero), Ce._TmpQuat = ae.f.Identity(), Ce._TmpMats = (0, qe.b)(5, ae.b.Identity), (Ue = Ce.prototype).copyAnimationRange ?? (Ue.copyAnimationRange = (0, We.k)("Bone", "copyAnimationRange"));
    var ye = je(44513);
    let Ie = !1;
    var He = je(44382),
      se = je(44746),
      be = je(44756),
      de = je(44748),
      ke = je(44548);

    function Oe(ee, Qe) {
      const je = (0, Ae.RandomRange)(0, 1);
      oe.h.LerpToRef(Qe.color1, Qe.color2, je, ee.color)
    }

    function Xe(ee, Qe) {
      Qe.colorDead.subtractToRef(ee.color, Qe._colorDiff), Qe._colorDiff.scaleToRef(1 / ee.lifeTime, ee.colorStep)
    }

    function xe(ee, Qe) {
      ee._properties.currentColorGradient = Qe._colorGradients[0], ee._properties.currentColorGradient.getColorToRef(ee.color), ee._properties.currentColor1.fC(ee.color), Qe._colorGradients.length > 1 ? Qe._colorGradients[1].getColorToRef(ee._properties.currentColor2) : ee._properties.currentColor2.fC(ee.color)
    }

    function Ee(ee, Qe) {
      const je = Qe._colorGradients;
      le.h.GetCurrentGradient(Qe._ratio, je, ((Qe, je, le) => {
        Qe !== ee._properties.currentColorGradient && (ee._properties.currentColor1.fC(ee._properties.currentColor2), je.getColorToRef(ee._properties.currentColor2), ee._properties.currentColorGradient = Qe), oe.h.LerpToRef(ee._properties.currentColor1, ee._properties.currentColor2, le, ee.color), ee.color.a < 0 && (ee.color.a = 0)
      }))
    }

    function Ve(ee, Qe) {
      ee.colorStep.scaleToRef(Qe._scaledUpdateSpeed, Qe._scaledColorStep), ee.color.addInPlace(Qe._scaledColorStep), ee.color.a < 0 && (ee.color.a = 0)
    }

    function ue(ee, Qe) {
      le.h.GetCurrentGradient(Qe._ratio, Qe._angularSpeedGradients, ((Qe, je, le) => {
        Qe !== ee._properties.currentAngularSpeedGradient && (ee._properties.currentAngularSpeed1 = ee._properties.currentAngularSpeed2, ee._properties.currentAngularSpeed2 = je.getFactor(), ee._properties.currentAngularSpeedGradient = Qe), ee.angularSpeed = (0, Ae.Lerp)(ee._properties.currentAngularSpeed1, ee._properties.currentAngularSpeed2, le)
      }))
    }

    function Ze(ee, Qe) {
      ee.angle += ee.angularSpeed * Qe._scaledUpdateSpeed
    }

    function De(ee, Qe) {
      Qe.particleEmitterType.startDirectionFunction(Qe._emitterWorldMatrix, ee.direction, ee, Qe.isLocal, Qe._emitterInverseWorldMatrix)
    }

    function eQ(ee, Qe) {
      Qe.startDirectionFunction(Qe._emitterWorldMatrix, ee.direction, ee, Qe.isLocal)
    }

    function QQ(ee, Qe) {
      ee._properties.currentVelocityGradient = Qe._velocityGradients[0], ee._properties.currentVelocity1 = ee._properties.currentVelocityGradient.getFactor(), Qe._velocityGradients.length > 1 ? ee._properties.currentVelocity2 = Qe._velocityGradients[1].getFactor() : ee._properties.currentVelocity2 = ee._properties.currentVelocity1
    }

    function jQ(ee, Qe) {
      ee._properties.currentLimitVelocityGradient = Qe._limitVelocityGradients[0], ee._properties.currentLimitVelocity1 = ee._properties.currentLimitVelocityGradient.getFactor(), Qe._limitVelocityGradients.length > 1 ? ee._properties.currentLimitVelocity2 = Qe._limitVelocityGradients[1].getFactor() : ee._properties.currentLimitVelocity2 = ee._properties.currentLimitVelocity1
    }

    function lQ(ee, Qe) {
      le.h.GetCurrentGradient(Qe._ratio, Qe._velocityGradients, ((Qe, je, le) => {
        Qe !== ee._properties.currentVelocityGradient && (ee._properties.currentVelocity1 = ee._properties.currentVelocity2, ee._properties.currentVelocity2 = je.getFactor(), ee._properties.currentVelocityGradient = Qe), ee._properties.directionScale *= (0, Ae.Lerp)(ee._properties.currentVelocity1, ee._properties.currentVelocity2, le)
      }))
    }

    function MQ(ee, Qe) {
      le.h.GetCurrentGradient(Qe._ratio, Qe._limitVelocityGradients, ((je, le, Me) => {
        je !== ee._properties.currentLimitVelocityGradient && (ee._properties.currentLimitVelocity1 = ee._properties.currentLimitVelocity2, ee._properties.currentLimitVelocity2 = le.getFactor(), ee._properties.currentLimitVelocityGradient = je);
        const ae = (0, Ae.Lerp)(ee._properties.currentLimitVelocity1, ee._properties.currentLimitVelocity2, Me);
        ee.direction.length() > ae && ee.direction.scaleInPlace(Qe.limitVelocityDamping)
      }))
    }

    function aQ(ee) {
      ee.direction.scaleToRef(ee._properties.directionScale, ee._properties.scaledDirection)
    }

    function RQ(ee, Qe) {
      Qe.particleEmitterType.startPositionFunction(Qe._emitterWorldMatrix, ee.position, ee, Qe.isLocal)
    }

    function nQ(ee, Qe) {
      Qe.startPositionFunction(Qe._emitterWorldMatrix, ee.position, ee, Qe.isLocal)
    }

    function YQ(ee, Qe) {
      ee._properties.localPosition ? ee._properties.localPosition.fC(ee.position) : ee._properties.localPosition = ee.position.clone(), ae.q.TransformCoordinatesToRef(ee._properties.localPosition, Qe._emitterWorldMatrix, ee.position)
    }

    function rQ(ee, Qe) {
      Qe.isLocal && ee._properties.localPosition ? (ee._properties.localPosition.addInPlace(ee._properties.scaledDirection), ae.q.TransformCoordinatesToRef(ee._properties.localPosition, Qe._emitterWorldMatrix, ee.position)) : ee.position.addInPlace(ee._properties.scaledDirection)
    }

    function oQ(ee, Qe) {
      ee._properties.currentDragGradient = Qe._dragGradients[0], ee._properties.currentDrag1 = ee._properties.currentDragGradient.getFactor(), Qe._dragGradients.length > 1 ? ee._properties.currentDrag2 = Qe._dragGradients[1].getFactor() : ee._properties.currentDrag2 = ee._properties.currentDrag1
    }

    function KQ(ee, Qe) {
      le.h.GetCurrentGradient(Qe._ratio, Qe._dragGradients, ((Qe, je, le) => {
        Qe !== ee._properties.currentDragGradient && (ee._properties.currentDrag1 = ee._properties.currentDrag2, ee._properties.currentDrag2 = je.getFactor(), ee._properties.currentDragGradient = Qe);
        const Me = (0, Ae.Lerp)(ee._properties.currentDrag1, ee._properties.currentDrag2, le);
        ee._properties.scaledDirection.scaleInPlace(1 - Me)
      }))
    }

    function iQ(ee, Qe) {
      ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2 ? (ee._properties.randomNoiseCoordinates1.fle(Math.random(), Math.random(), Math.random()), ee._properties.randomNoiseCoordinates2.fle(Math.random(), Math.random(), Math.random())) : (ee._properties.randomNoiseCoordinates1 = new ae.q(Math.random(), Math.random(), Math.random()), ee._properties.randomNoiseCoordinates2 = new ae.q(Math.random(), Math.random(), Math.random()))
    }

    function AQ(ee, Qe) {
      const je = Qe._noiseTextureData,
        le = Qe._noiseTextureSize;
      if (je && le && ee._properties.randomNoiseCoordinates1 && ee._properties.randomNoiseCoordinates2) {
        const Me = Qe._fetchR(ee._properties.randomNoiseCoordinates1.x, ee._properties.randomNoiseCoordinates1.y, le.width, le.height, je),
          Re = Qe._fetchR(ee._properties.randomNoiseCoordinates1.z, ee._properties.randomNoiseCoordinates2.x, le.width, le.height, je),
          ne = Qe._fetchR(ee._properties.randomNoiseCoordinates2.y, ee._properties.randomNoiseCoordinates2.z, le.width, le.height, je),
          Ye = ae.m.Qf[0],
          re = ae.m.Qf[1];
        Ye.fle((2 * Me - 1) * Qe.noiseStrength.x, (2 * Re - 1) * Qe.noiseStrength.y, (2 * ne - 1) * Qe.noiseStrength.z), Ye.scaleToRef(Qe._tempScaledUpdateSpeed, re), ee.direction.addInPlace(re)
      }
    }

    function wQ(ee, Qe) {
      Qe.gravity.scaleToRef(Qe._tempScaledUpdateSpeed, Qe._scaledGravity), ee.direction.addInPlace(Qe._scaledGravity)
    }

    function fQ(ee, Qe) {
      ee.size = (0, Ae.RandomRange)(Qe.minSize, Qe.maxSize), ee.scale.fle((0, Ae.RandomRange)(Qe.minScaleX, Qe.maxScaleX), (0, Ae.RandomRange)(Qe.minScaleY, Qe.maxScaleY))
    }

    function NQ(ee, Qe) {
      ee._properties.currentSizeGradient = Qe._sizeGradients[0], ee._properties.currentSize1 = ee._properties.currentSizeGradient.getFactor(), ee.size = ee._properties.currentSize1, Qe._sizeGradients.length > 1 ? ee._properties.currentSize2 = Qe._sizeGradients[1].getFactor() : ee._properties.currentSize2 = ee._properties.currentSize1, ee.scale.fle((0, Ae.RandomRange)(Qe.minScaleX, Qe.maxScaleX), (0, Ae.RandomRange)(Qe.minScaleY, Qe.maxScaleY))
    }

    function PQ(ee, Qe) {
      const je = Qe._actualFrame / Qe.targetStopDuration;
      le.h.GetCurrentGradient(je, Qe._startSizeGradients, ((je, le, Me) => {
        je !== Qe._currentStartSizeGradient && (Qe._currentStartSize1 = Qe._currentStartSize2, Qe._currentStartSize2 = le.getFactor(), Qe._currentStartSizeGradient = je);
        const ae = (0, Ae.Lerp)(Qe._currentStartSize1, Qe._currentStartSize2, Me);
        ee.scale.scaleInPlace(ae)
      }))
    }

    function mQ(ee, Qe) {
      le.h.GetCurrentGradient(Qe._ratio, Qe._sizeGradients, ((Qe, je, le) => {
        Qe !== ee._properties.currentSizeGradient && (ee._properties.currentSize1 = ee._properties.currentSize2, ee._properties.currentSize2 = je.getFactor(), ee._properties.currentSizeGradient = Qe), ee.size = (0, Ae.Lerp)(ee._properties.currentSize1, ee._properties.currentSize2, le)
      }))
    }

    function pQ(ee, Qe) {
      ee.remapData = new ae.u(0, 1, 0, 1)
    }

    function cQ(ee, Qe) {
      Qe._colorRemapGradients && Qe._colorRemapGradients.length > 0 && le.h.GetCurrentGradient(Qe._ratio, Qe._colorRemapGradients, ((Qe, je, le) => {
        const Me = (0, Ae.Lerp)(Qe.factor1, je.factor1, le),
          ae = (0, Ae.Lerp)(Qe.factor2, je.factor2, le);
        ee.remapData.x = Me, ee.remapData.y = ae - Me
      })), Qe._alphaRemapGradients && Qe._alphaRemapGradients.length > 0 && le.h.GetCurrentGradient(Qe._ratio, Qe._alphaRemapGradients, ((Qe, je, le) => {
        const Me = (0, Ae.Lerp)(Qe.factor1, je.factor1, le),
          ae = (0, Ae.Lerp)(Qe.factor2, je.factor2, le);
        ee.remapData.z = Me, ee.remapData.w = ae - Me
      }))
    }

    function vQ(ee, Qe) {
      const je = (0, Ae.Clamp)(Qe._actualFrame / Qe.targetStopDuration);
      le.h.GetCurrentGradient(je, Qe._lifeTimeGradients, ((Qe, le) => {
        const Me = Qe,
          ae = le,
          Re = Me.getFactor(),
          ne = ae.getFactor(),
          Ye = (je - Me.gradient) / (ae.gradient - Me.gradient);
        ee.lifeTime = (0, Ae.Lerp)(Re, ne, Ye)
      })), Qe._emitPower = (0, Ae.RandomRange)(Qe.minEmitPower, Qe.maxEmitPower)
    }

    function SQ(ee, Qe) {
      ee.lifeTime = (0, Ae.RandomRange)(Qe.minLifeTime, Qe.maxLifeTime), Qe._emitPower = (0, Ae.RandomRange)(Qe.minEmitPower, Qe.maxEmitPower)
    }

    function hQ(ee, Qe) {
      0 === Qe._emitPower ? (ee._properties.initialDirection ? ee._properties.initialDirection.fC(ee.direction) : ee._properties.initialDirection = ee.direction.clone(), ee.direction.set(0, 0, 0)) : (ee._properties.initialDirection = null, ee.direction.scaleInPlace(Qe._emitPower)), ee.direction.addInPlace(Qe._inheritedVelocityOffset)
    }

    function GQ(ee, Qe) {
      ee.angularSpeed = (0, Ae.RandomRange)(Qe.minAngularSpeed, Qe.maxAngularSpeed), ee.angle = (0, Ae.RandomRange)(Qe.minInitialRotation, Qe.maxInitialRotation)
    }

    function FQ(ee, Qe) {
      ee._properties.currentAngularSpeedGradient = Qe._angularSpeedGradients[0], ee.angularSpeed = ee._properties.currentAngularSpeedGradient.getFactor(), ee._properties.currentAngularSpeed1 = ee.angularSpeed, Qe._angularSpeedGradients.length > 1 ? ee._properties.currentAngularSpeed2 = Qe._angularSpeedGradients[1].getFactor() : ee._properties.currentAngularSpeed2 = ee._properties.currentAngularSpeed1, ee.angle = (0, Ae.RandomRange)(Qe.minInitialRotation, Qe.maxInitialRotation)
    }

    function gQ(ee, Qe) {
      ee._properties.initialStartSpriteCellId = Qe.startSpriteCellID, ee._properties.initialEndSpriteCellId = Qe.endSpriteCellID, ee._properties.initialSpriteCellLoop = Qe.spriteCellLoop
    }

    function tQ(ee, Qe) {
      ee.previousItem = Qe.previousItem, ee.nextItem = Qe, Qe.previousItem && (Qe.previousItem.nextItem = ee), Qe.previousItem = ee
    }

    function BQ(ee, Qe) {
      ee.previousItem = Qe, ee.nextItem = Qe.nextItem, Qe.nextItem && (Qe.nextItem.previousItem = ee), Qe.nextItem = ee
    }

    function zQ(ee) {
      ee.previousItem && (ee.previousItem.nextItem = ee.nextItem), ee.nextItem && (ee.nextItem.previousItem = ee.previousItem)
    }
    var LQ = je(44801);
    class TQ extends Se {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ee) {
        this._startDirectionFunction !== ee && (this._startDirectionFunction = ee, this._directionCreation.process = ee ? eQ : De)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ee) {
        this._startPositionFunction !== ee && (this._startPositionFunction = ee, this._positionCreation.process = ee ? nQ : RQ)
      }
      set onDispose(ee) {
        this._onDisposeObserver && this.sE.remove(this._onDisposeObserver), this._onDisposeObserver = this.sE.add(ee)
      }
      get mq() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ee) {
        this._useRampGradients !== ee && (this._useRampGradients = ee, this._resetEffect(), ee ? (this._rampCreation = {
          process: pQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: cQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._remapGradientProcessing, this._gravityProcessing))) : (zQ(this._rampCreation), zQ(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ee) {
        this._isLocal !== ee && (this._isLocal = ee, ee ? (this._isLocalCreation = {
          process: YQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._isLocalCreation, this._positionCreation)) : zQ(this._isLocalCreation))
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
          process: gQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._sheetCreation, this._colorDeadCreation)) : zQ(this._sheetCreation), this._reset())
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Qe] = new se.d(this._engine), this._customWrappers[Qe].effect = ee, this._customWrappers[Qe].drawContext && (this._customWrappers[Qe].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Me.e), this._onBeforeDrawParticlesObservable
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
          if (this._noiseTexture = ee, !ee) return zQ(this._noiseCreation), void zQ(this._noiseProcessing);
          this._noiseCreation = {
            process: iQ,
            previousItem: null,
            nextItem: null
          }, BQ(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: AQ,
            previousItem: null,
            nextItem: null
          }, BQ(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Ie || (Ie = !0, Te(ye.i, Ce)), (0, He.c)(), super(ee), this._emitterInverseWorldMatrix = ae.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new ae.q, this.sE = new Me.e, this.onStoppedObservable = new Me.e, this.onStartedObservable = new Me.e, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new oe.h(0, 0, 0, 0), this._colorDiff = new oe.h(0, 0, 0, 0), this._scaledGravity = ae.q.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ee => {}, this.recycleParticle = ee => {
          const Qe = this._particles.pop();
          Qe !== ee && Qe.copyTo(ee), Qe.metadata = null, this._stockParticles.push(Qe)
        }, this._createParticle = () => {
          let ee;
          return 0 !== this._stockParticles.length ? (ee = this._stockParticles.pop(), ee._reset()) : ee = new Ge(this), this._prepareParticle(ee), ee
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Qe, this._epsilon = ne, je && "Scene" !== je.getClassName() ? (this._engine = je, this.defaultProjectionMatrix = ae.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = je || Ye.b.LastCreatedScene, this._engine = this._scene.Dw(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.pT.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: SQ,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: RQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: De,
          previousItem: null,
          nextItem: null
        }, BQ(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: hQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: fQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: GQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Oe,
          previousItem: null,
          nextItem: null
        }, BQ(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Xe,
          previousItem: null,
          nextItem: null
        }, BQ(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, re || (this._colorProcessing = {
          process: Ve,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: Ze,
          previousItem: null,
          nextItem: null
        }, BQ(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: aQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: rQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: wQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Re, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new se.d(this._engine)
        }, this._customWrappers[0].effect = le, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Ke.e, this.updateFunction = ee => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ee => {
            this._noiseTextureData = ee
          })));
          const Qe = ee === this._particles;
          for (let je = 0; je < ee.length; je++) {
            const le = ee[je];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Me = le.age;
            if (le.age += this._tempScaledUpdateSpeed, le.age > le.lifeTime) {
              const ee = le.age - Me,
                Qe = le.lifeTime - Me;
              this._tempScaledUpdateSpeed = Qe * this._tempScaledUpdateSpeed / ee, le.age = le.lifeTime
            }
            this._ratio = le.age / le.lifeTime, le._properties.directionScale = this._tempScaledUpdateSpeed;
            let ae = this._updateQueueStart;
            for (; ae;) ae.process(le, this), ae = ae.nextItem;
            if (this._isAnimationSheetEnabled && !re && le.updateCellIndex(), le._inheritParticleInfoToSubEmitters(), le.age >= le.lifeTime) {
              if (this._emitFromParticle(le), le._properties.attachedSubEmitters) {
                for (const ee of le._properties.attachedSubEmitters) ee.particleSystem.disposeOnStop = !0, ee.particleSystem.stop();
                le._properties.attachedSubEmitters = null
              }
              this.recycleParticle(le), Qe && je--
            } else;
          }
        }
      }
      serialize(ee) {
        throw new Error("Method not implemented.")
      }
      clone(ee, Qe) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = vQ : this._lifeTimeCreation.process = SQ
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: PQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (zQ(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ee) {
        this.targetStopDuration !== ee && (this._targetStopDuration = ee, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ee, Qe, je) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ee, Qe, je), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ee) {
        return this._removeFactorGradient(this._lifeTimeGradients, ee), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ee, Qe, je) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = NQ, this._sizeGradientProcessing = {
          process: mQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ee, Qe, je), this
      }
      removeSizeGradient(ee) {
        return this._removeFactorGradient(this._sizeGradients, ee), 0 === this._sizeGradients?.length && (zQ(this._sizeGradientProcessing), this._sizeCreation.process = fQ), this
      }
      addColorRemapGradient(ee, Qe, je) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ee, Qe, je), this
      }
      removeColorRemapGradient(ee) {
        return this._removeFactorGradient(this._colorRemapGradients, ee), this
      }
      addAlphaRemapGradient(ee, Qe, je) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ee, Qe, je), this
      }
      removeAlphaRemapGradient(ee) {
        return this._removeFactorGradient(this._alphaRemapGradients, ee), this
      }
      addAngularSpeedGradient(ee, Qe, je) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = FQ, this._angularSpeedGradientProcessing = {
          process: ue,
          previousItem: null,
          nextItem: null
        }, tQ(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ee, Qe, je), this
      }
      removeAngularSpeedGradient(ee) {
        return this._removeFactorGradient(this._angularSpeedGradients, ee), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = GQ, zQ(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ee, Qe, je) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: QQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: lQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ee, Qe, je), this
      }
      removeVelocityGradient(ee) {
        return this._removeFactorGradient(this._velocityGradients, ee), 0 === this._velocityGradients?.length && (zQ(this._velocityCreation), zQ(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ee, Qe, je) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: jQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: MQ,
          previousItem: null,
          nextItem: null
        }, BQ(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ee, Qe, je), this
      }
      removeLimitVelocityGradient(ee) {
        return this._removeFactorGradient(this._limitVelocityGradients, ee), 0 === this._limitVelocityGradients?.length && (zQ(this._limitVelocityCreation), zQ(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ee, Qe, je) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: oQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: KQ,
          previousItem: null,
          nextItem: null
        }, tQ(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ee, Qe, je), this
      }
      removeDragGradient(ee) {
        return this._removeFactorGradient(this._dragGradients, ee), 0 === this._dragGradients?.length && (zQ(this._dragCreation), zQ(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ee, Qe, je) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ee, Qe, je), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ee) {
        return this._removeFactorGradient(this._startSizeGradients, ee), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ee = new Uint8Array(4 * this._rawTextureWidth),
          Qe = oe.m.Color3[0];
        for (let je = 0; je < this._rawTextureWidth; je++) {
          const Me = je / this._rawTextureWidth;
          le.h.GetCurrentGradient(Me, this._rampGradients, ((le, Me, ae) => {
            oe.d.LerpToRef(le.color, Me.color, ae, Qe), ee[4 * je] = 255 * Qe.r, ee[4 * je + 1] = 255 * Qe.g, ee[4 * je + 2] = 255 * Qe.b, ee[4 * je + 3] = 255
          }))
        }
        this._rampGradientsTexture = ne.e.CreateRGBATexture(ee, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ee, Qe) => ee.gradient < Qe.gradient ? -1 : ee.gradient > Qe.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ee, Qe) {
        this._rampGradients || (this._rampGradients = []);
        const je = new le.c(ee, Qe);
        return this._rampGradients.push(je), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ee) {
        return this._removeGradientAndTexture(ee, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ee, Qe, je) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = xe, this._colorProcessing.process = Ee);
        const Me = new le.b(ee, Qe, je);
        return this._colorGradients.push(Me), this._colorGradients.sort(((ee, Qe) => ee.gradient < Qe.gradient ? -1 : ee.gradient > Qe.gradient ? 1 : 0)), this
      }
      removeColorGradient(ee) {
        if (!this._colorGradients) return this;
        let Qe = 0;
        for (const je of this._colorGradients) {
          if (je.gradient === ee) {
            this._colorGradients.splice(Qe, 1);
            break
          }
          Qe++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Oe, this._colorProcessing.process = Ve), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ee of this._drawWrappers)
            if (ee)
              for (const Qe of ee) Qe?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ee, Qe, je, le, Me) {
        return Me[4 * (((ee = .5 * Math.abs(ee) + .5) * je % je | 0) + ((Qe = .5 * Math.abs(Qe) + .5) * le % le | 0) * je)] / 255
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
          Qe = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Qe), this._vertexBuffer = new Re.e(ee, this._vertexData, !0, Qe);
        let je = 0;
        const le = this._vertexBuffer.createVertexBuffer(Re.m.PositionKind, je, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Re.m.PositionKind] = le, je += 3;
        const Me = this._vertexBuffer.createVertexBuffer(Re.m.ColorKind, je, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Re.m.ColorKind] = Me, je += 4;
        const ae = this._vertexBuffer.createVertexBuffer("angle", je, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = ae, je += 1;
        const ne = this._vertexBuffer.createVertexBuffer("size", je, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = ne, je += 2, this._isAnimationSheetEnabled) {
          const ee = this._vertexBuffer.createVertexBuffer("cellIndex", je, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ee, je += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ee = this._vertexBuffer.createVertexBuffer("direction", je, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ee, je += 3
        }
        if (this._useRampGradients) {
          const ee = this._vertexBuffer.createVertexBuffer("remapData", je, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ee, je += 4
        }
        let Ye;
        if (this._useInstancing) {
          const Qe = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Re.e(ee, Qe, !1, 2), Ye = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else Ye = this._vertexBuffer.createVertexBuffer("offset", je, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = Ye, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ee = [],
          Qe = [];
        let je = 0;
        for (let le = 0; le < this._capacity; le++) ee.push(je), ee.push(je + 1), ee.push(je + 2), ee.push(je), ee.push(je + 2), ee.push(je + 3), Qe.push(je, je + 1, je + 1, je + 2, je + 2, je + 3, je + 3, je, je, je + 3), je += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ee), this._linesIndexBuffer = this._engine.createIndexBuffer(Qe)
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
              for (let Qe = 0; Qe < this.preWarmCycles; Qe++) this.animate(!0), ee.render()
            }))
          }));
          else
            for (let Qe = 0; Qe < this.preWarmCycles; Qe++) this.animate(!0)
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
      _appendParticleVertex(ee, Qe, je, le) {
        let Me = ee * this._vertexBufferSize;
        const Re = ae.m.Qf[0].fC(this._scene?.floatingOriginOffset || ae.q.ZeroReadOnly);
        if (this._vertexData[Me++] = Qe.position.x + this.worldOffset.x - Re.x, this._vertexData[Me++] = Qe.position.y + this.worldOffset.y - Re.y, this._vertexData[Me++] = Qe.position.z + this.worldOffset.z - Re.z, this._vertexData[Me++] = Qe.color.r, this._vertexData[Me++] = Qe.color.g, this._vertexData[Me++] = Qe.color.b, this._vertexData[Me++] = Qe.color.a, this._vertexData[Me++] = Qe.angle, this._vertexData[Me++] = Qe.scale.x * Qe.size, this._vertexData[Me++] = Qe.scale.y * Qe.size, this._isAnimationSheetEnabled && (this._vertexData[Me++] = Qe.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Me++] = Qe.direction.x, this._vertexData[Me++] = Qe.direction.y, this._vertexData[Me++] = Qe.direction.z);
        else if (Qe._properties.initialDirection) {
          let ee = Qe._properties.initialDirection;
          this.isLocal && (ae.q.TransformNormalToRef(ee, this._emitterWorldMatrix, ae.m.Qf[0]), ee = ae.m.Qf[0]), 0 === ee.x && 0 === ee.z && (ee.x = .001), this._vertexData[Me++] = ee.x, this._vertexData[Me++] = ee.y, this._vertexData[Me++] = ee.z
        } else {
          let ee = Qe.direction;
          this.isLocal && (ae.q.TransformNormalToRef(ee, this._emitterWorldMatrix, ae.m.Qf[0]), ee = ae.m.Qf[0]), 0 === ee.x && 0 === ee.z && (ee.x = .001), this._vertexData[Me++] = ee.x, this._vertexData[Me++] = ee.y, this._vertexData[Me++] = ee.z
        }
        this._useRampGradients && Qe.remapData && (this._vertexData[Me++] = Qe.remapData.x, this._vertexData[Me++] = Qe.remapData.y, this._vertexData[Me++] = Qe.remapData.z, this._vertexData[Me++] = Qe.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === je ? je = this._epsilon : 1 === je && (je = 1 - this._epsilon), 0 === le ? le = this._epsilon : 1 === le && (le = 1 - this._epsilon)), this._vertexData[Me++] = je, this._vertexData[Me] = le)
      }
      _prepareParticle(ee) {}
      _createNewOnes(ee) {
        let Qe;
        for (let je = 0; je < ee && this._particles.length !== this._capacity; je++) {
          Qe = this._createParticle(), this._particles.push(Qe);
          let ee = this._createQueueStart;
          for (; ee;) ee.process(Qe, this), ee = ee.nextItem;
          Qe._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ee) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ee = this.emitter;
          this._emitterWorldMatrix = ee.getWorldMatrix()
        } else {
          const ee = this.emitter;
          this._emitterWorldMatrix = ae.b.Translation(ee.x, ee.y, ee.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ee)
      }
      static _GetAttributeNamesOrOptions() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = [Re.m.PositionKind, Re.m.ColorKind, "angle", "offset", "size"];
        return ee && le.push("cellIndex"), Qe || le.push("direction"), je && le.push("remapData"), le
      }
      static _GetEffectCreationOptions() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, be.d)(le), ee && le.push("particlesInfos"), Qe && le.push("logarithmicDepthConstant"), je && (le.push("vFogInfos"), le.push("vFogColor")), le
      }
      fillDefines(ee, Qe) {
        let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, be.j)(this, this._scene, ee), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ee.push("#define FOG")), this._isAnimationSheetEnabled && ee.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ee.push("#define LOGARITHMICDEPTH"), Qe === Se.BLENDMODE_MULTIPLY && ee.push("#define BLENDMULTIPLYMODE"), this.isLocal && ee.push("#define LOCAL"), this._useRampGradients && ee.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ee.push("#define BILLBOARD"), this.billboardMode) {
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
        je && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ee.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ee, Qe, je) {
        Qe.push(...TQ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ee.push(...TQ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), je.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, ke.d)(ee, this._imageProcessingConfigurationDefines), (0, ke.b)(je, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ee) {
        var Qe;
        const je = this._getCustomDrawWrapper(ee);
        if (je?.effect) return je;
        const le = [];
        this.fillDefines(le, ee);
        const ae = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Re = LQ.b._PrepareStringDefines(ae, le),
          ne = Re ? LQ.b.GetConfiguration(ae) : void 0;
        let Ye = this._drawWrappers[ae];
        Ye || (Ye = this._drawWrappers[ae] = [], 0 === ae || this._renderPassObserver || (this._renderPassObserver = ((Qe = this._engine)._onReleaseRenderPassObservable ?? (Qe._onReleaseRenderPassObservable = new Me.e)).add((ee => {
          const Qe = this._drawWrappers[ee];
          if (Qe) {
            for (const ee of Qe) ee?.dispose();
            delete this._drawWrappers[ee]
          }
        }))));
        let re = Ye[ee];
        re || (re = new se.d(this._engine), re.drawContext && (re.drawContext.useInstancing = this._useInstancing), Ye[ee] = re);
        const oe = le.join("\n");
        if (re.defines !== oe) {
          const ee = [],
            Qe = [],
            je = [];
          this.fillUniformsAttributesAndSamplerNames(Qe, ee, je), Re && (Qe.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== ne?.defines.PREPASS_LOCAL_POSITION_INDEX && Qe.push("inverseEmitterWM", "geometryWorldOffset")), re.setEffect(this._engine.createEffect("particles", {
            attributes: ee,
            uniformsNames: Qe,
            samplers: je,
            defines: oe,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Re,
            indexParameters: Re ? {
              buffersCount: ne?._mrtCount ?? 0
            } : void 0
          }, this._engine), oe)
        }
        return re
      }
      _bindGeometryRendering(ee) {
        const Qe = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          je = LQ.b.GetConfiguration(Qe);
        if (!je?._defines) return;
        ee.setFloat("objectId", 0), ee.setInt("meshBlendTag", 0);
        const le = this._scene?.activeCamera;
        if (ee.setFloat2("cameraInfo", le?.minZ ?? 0, le?.maxZ ?? 1), this.isLocal && void 0 !== je.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ee.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Qe = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || ae.q.ZeroReadOnly, ae.m.Qf[0]);
          ee.setVector3("geometryWorldOffset", Qe)
        }
      }
      animate() {
        let ee, Qe = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Qe && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Qe ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ee = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Qe = this._calculateEmitRate();
            ee = Qe * this._scaledUpdateSpeed | 0, this._newPartsExcess += Qe * this._scaledUpdateSpeed - ee
          }
          if (this._newPartsExcess > 1 && (ee += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ee = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ee), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Qe) {
            let ee = 0;
            for (let Qe = 0; Qe < this._particles.length; Qe++) {
              const je = this._particles[Qe];
              this._appendParticleVertices(ee, je), ee += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ee = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Qe = this._particles.length;
                Qe < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Qe * ee, this._fixedCapacityHighWaterMark * ee), this._fixedCapacityHighWaterMark = Qe, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
          const Qe = this._actualFrame / this.targetStopDuration;
          le.h.GetCurrentGradient(Qe, this._emitRateGradients, ((Qe, je, le) => {
            Qe !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = je.getFactor(), this._currentEmitRateGradient = Qe), ee = (0, Ae.Lerp)(this._currentEmitRate1, this._currentEmitRate2, le)
          }))
        }
        return ee
      }
      _appendParticleVertices(ee, Qe) {
        this._appendParticleVertex(ee++, Qe, 0, 0), this._useInstancing || (this._appendParticleVertex(ee++, Qe, 1, 0), this._appendParticleVertex(ee++, Qe, 1, 1), this._appendParticleVertex(ee, Qe, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !TQ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([je.e(708).then((() => je(68217))), je.e(702).then((() => je(68226)))])) : await Promise.all([je.e(691).then((() => je(68231))), Promise.all([je.e(684), je.e(718)]).then((() => je(68236)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== Se.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(Se.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(Se.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ee) {
        const Qe = this._getWrapper(ee),
          je = Qe.effect,
          le = this._engine;
        le.enableEffect(Qe);
        const Me = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        je.setTexture("diffuseSampler", this.particleTexture), je.setMatrix("view", Me);
        const Re = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (je.setMatrix("projection", Re), this._isAnimationSheetEnabled && this.particleTexture) {
          const ee = this.particleTexture.getBaseSize();
          je.setFloat3("particlesInfos", this.spriteCellWidth / ee.width, this.spriteCellHeight / ee.height, this.spriteCellWidth / ee.width)
        }
        if (je.setVector2("translationPivot", this.translationPivot), je.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ee = this._scene.activeCamera;
          je.setVector3("eyePosition", ee.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), je.setTexture("rampSampler", this._rampGradientsTexture));
        const ne = je.defines;
        this._scene && ((0, be.h)(je, this, this._scene), this.applyFog && (0, de.f)(this._scene, void 0, je)), ne.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Me.invertToRef(ae.m.Matrix[0]), je.setMatrix("invView", ae.m.Matrix[0])), je._multiTarget && this._bindGeometryRendering(je), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? le.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, je) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, je)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? le.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, je) : le.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, je), this.useLogarithmicDepth && this._scene && (0, de.m)(ne, je, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(je), this._setEngineBasedOnBlendMode(ee), je._multiTarget && LQ.b._BindZeroAlphaDiscard(le, je);
        let Ye = !1;
        try {
          LQ.b._BindAttachmentsForEffect(le, je) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(je), this._useInstancing ? this._scene?.forceWireframe ? le.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : le.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? le.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : le.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), Ye = !0)
        } finally {
          LQ.b._RestoreAttachments(le)
        }
        return Ye ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ee = this._engine;
        let Qe;
        return ee.setState && (ee.setState(!1), this.forceDepthWrite && ee.setDepthWrite(!0)), Qe = this.blendMode === Se.BLENDMODE_MULTIPLYADD ? this._render(Se.BLENDMODE_MULTIPLY) + this._render(Se.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Qe
      }
      _onDispose() {}
      dispose() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ee && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ee && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Qe, je), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ee = this._scene.pT.indexOf(this);
          ee > -1 && this._scene.pT.splice(ee, 1), this._scene._activeParticleSystems.dispose()
        }
        this.sE.notifyObservers(this), this.sE.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    TQ.ForceGLSL = !1;
    var UQ, qQ = je(40959);
    ! function(ee) {
      ee[ee.ATTACHED = 0] = "ATTACHED", ee[ee.END = 1] = "END"
    }(UQ || (UQ = {}));
    class JQ {
      constructor(ee) {
        if (this.particleSystem = ee, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ee.emitter || !ee.emitter.dispose) {
          const Qe = (0, qQ.c)("BABYLON.AbstractMesh");
          ee.emitter = new Qe("SubemitterSystemEmitter", ee.yE()), ee._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ee = this.particleSystem.emitter;
        if (ee) {
          if (ee instanceof ae.q) ee = ee.clone();
          else if (-1 !== ee.getClassName().indexOf("Mesh")) {
            ee = new((0, qQ.c)("BABYLON.Mesh"))("", ee.yE()), ee.isVisible = !1
          }
        } else ee = new ae.q;
        const Qe = new JQ(this.particleSystem.clone(this.particleSystem.name, ee));
        return Qe.particleSystem.name += "Clone", Qe.type = this.type, Qe.inheritDirection = this.inheritDirection, Qe.inheritedVelocityAmount = this.inheritedVelocityAmount, Qe.particleSystem._disposeEmitterOnDispose = !0, Qe.particleSystem.disposeOnStop = !0, Qe
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = {};
        return Qe.type = this.type, Qe.inheritDirection = this.inheritDirection, Qe.inheritedVelocityAmount = this.inheritedVelocityAmount, Qe.particleSystem = this.particleSystem.serialize(ee), Qe
      }
      static _ParseParticleSystem(ee, Qe, je) {
        throw (0, We.m)("ParseParticle")
      }
      static Parse(ee, Qe, je) {
        const le = ee.particleSystem,
          Me = new JQ(JQ._ParseParticleSystem(le, Qe, je, !0));
        return Me.type = ee.type, Me.inheritDirection = ee.inheritDirection, Me.inheritedVelocityAmount = ee.inheritedVelocityAmount, Me.particleSystem._isSubEmitter = !0, Me
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var WQ = je(44325),
      CQ = je(44441);
    const yQ = () => {};
    class IQ {
      constructor() {
        this.particlePositionGenerator = yQ, this.particleDestinationGenerator = yQ, this.particleDirectionGenerator = yQ
      }
      startDirectionFunction(ee, Qe, je, le) {
        const Me = ae.m.Qf[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== yQ) this.particleDirectionGenerator(-1, je, Me);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== yQ) {
          this.particleDestinationGenerator(-1, je, Me);
          const ee = ae.m.Qf[1];
          Me.subtractToRef(je.position, ee), ee.scaleToRef(1 / je.lifeTime, Me)
        } else Me.set(0, 0, 0);
        le ? Qe.fC(Me) : ae.q.TransformNormalToRef(Me, ee, Qe)
      }
      startPositionFunction(ee, Qe, je, le) {
        const Me = ae.m.Qf[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== yQ ? this.particlePositionGenerator(-1, je, Me) : Me.set(0, 0, 0), le ? Qe.fC(Me) : ae.q.TransformCoordinatesToRef(Me, ee, Qe)
      }
      clone() {
        const ee = new IQ;
        return ie.c.DeepCopy(this, ee), ee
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
    const HQ = ae.q.Zero(),
      sQ = ae.q.Zero(),
      bQ = ae.q.Zero();
    class dQ {
      constructor() {
        this.strength = 0, this.position = ae.q.Zero()
      }
      _processParticle(ee, Qe) {
        this.position.subtractToRef(ee.position, HQ);
        const je = HQ.lengthSquared() + 1;
        HQ.normalize().scaleToRef(this.strength / je, sQ), sQ.scaleToRef(Qe._tempScaledUpdateSpeed, bQ), ee.direction.addInPlace(bQ)
      }
      serialize() {
        return {
          position: this.position.XRe(),
          strength: this.strength
        }
      }
    }
    const kQ = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class OQ extends TQ {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ee => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Qe = Math.floor(Math.random() * this._subEmitters.length);
          for (const je of this._subEmitters[Qe])
            if (1 === je.type) {
              const Qe = je.clone();
              ee._inheritParticleInfoToSubEmitter(Qe), Qe.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Qe.particleSystem), Qe.particleSystem.start()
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
        this._flowMap !== ee && (this._flowMap = ee, this._flowMapUpdate && (zQ(this._flowMapUpdate), this._flowMapUpdate = null), ee && (this._flowMapUpdate = {
          process: ee => {
            const Qe = this.yE()?.getTransformMatrix();
            this._flowMap._processParticle(ee, this.flowMapStrength * this._tempScaledUpdateSpeed, Qe)
          },
          previousItem: null,
          nextItem: null
        }, BQ(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ee) {
        super.addAttractor(ee), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ee => {
            for (const Qe of this._attractors) Qe._processParticle(ee, this)
          },
          previousItem: null,
          nextItem: null
        }, BQ(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ee) {
        super.removeAttractor(ee), 0 === this._attractors.length && this._attractorUpdate && zQ(this._attractorUpdate)
      }
      start() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ee)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ee of this.subEmitters) ee instanceof OQ ? this._subEmitters.push([new JQ(ee)]) : ee instanceof JQ ? this._subEmitters.push([ee]) : ee instanceof Array && this._subEmitters.push(ee)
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
          const Qe = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ee._properties.attachedSubEmitters = [];
          for (const je of Qe)
            if (0 === je.type) {
              const Qe = je.clone();
              ee._properties.attachedSubEmitters.push(Qe), Qe.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ee && this.particles)
          for (const je of this.particles)
            if (je._properties.attachedSubEmitters)
              for (let ee = je._properties.attachedSubEmitters.length - 1; ee >= 0; ee -= 1) je._properties.attachedSubEmitters[ee].dispose();
        if (Qe && this.activeSubSystems)
          for (let je = this.activeSubSystems.length - 1; je >= 0; je -= 1) this.activeSubSystems[je].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ee = 0; ee < this._subEmitters.length; ee++)
            for (const Qe of this._subEmitters[ee]) Qe.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ee, Qe, je, le) {
        let Me;
        Me = je instanceof WQ.c ? null : je;
        const Re = (0, qQ.c)("BABYLON.Texture");
        if (Re && Me)
          if (ee.texture) Qe.particleTexture = Re.Parse(ee.texture, Me, le);
          else if (ee.textureName) {
          const je = ee.textureSettings;
          if (Qe.particleTexture = new Re(le + ee.textureName, Me, !1, void 0 === ee.invertY || ee.invertY, je ? je.samplingMode : void 0), Qe.particleTexture.name = ee.textureName, je) {
            const ee = Qe.particleTexture;
            for (const Qe of kQ) void 0 !== je[Qe] && (ee[Qe] = je[Qe])
          }
        }
        if (ee.emitterId || 0 === ee.emitterId || void 0 !== ee.emitter ? (ee.emitterId || 0 === ee.emitterId) && Me ? (Qe.emitter = Me.getLastMeshById(ee.emitterId), Qe.emitter || (Qe.emitter = ae.q.Zero())) : Qe.emitter = ae.q.FromArray(ee.emitter) : Qe.emitter = ae.q.Zero(), Qe.isLocal = !!ee.isLocal, void 0 !== ee.renderingGroupId && (Qe.renderingGroupId = ee.renderingGroupId), void 0 !== ee.isBillboardBased && (Qe.isBillboardBased = ee.isBillboardBased), void 0 !== ee.billboardMode && (Qe.billboardMode = ee.billboardMode), void 0 !== ee.useLogarithmicDepth && (Qe.useLogarithmicDepth = ee.useLogarithmicDepth), ee.animations) {
          for (let je = 0; je < ee.animations.length; je++) {
            const le = ee.animations[je],
              Me = (0, qQ.c)("BABYLON.Animation");
            Me && Qe.animations.push(Me.Parse(le))
          }
          Qe.beginAnimationOnStart = ee.beginAnimationOnStart, Qe.beginAnimationFrom = ee.beginAnimationFrom, Qe.beginAnimationTo = ee.beginAnimationTo, Qe.beginAnimationLoop = ee.beginAnimationLoop
        }
        if (ee.autoAnimate && Me && Me.beginAnimation(Qe, ee.autoAnimateFrom, ee.autoAnimateTo, ee.autoAnimateLoop, ee.autoAnimateSpeed || 1), Qe.startDelay = 0 | ee.startDelay, Qe.minAngularSpeed = ee.minAngularSpeed, Qe.maxAngularSpeed = ee.maxAngularSpeed, Qe.minSize = ee.minSize, Qe.maxSize = ee.maxSize, ee.minScaleX && (Qe.minScaleX = ee.minScaleX, Qe.maxScaleX = ee.maxScaleX, Qe.minScaleY = ee.minScaleY, Qe.maxScaleY = ee.maxScaleY), void 0 !== ee.preWarmCycles && (Qe.preWarmCycles = ee.preWarmCycles, Qe.preWarmStepOffset = ee.preWarmStepOffset), void 0 !== ee.minInitialRotation && (Qe.minInitialRotation = ee.minInitialRotation, Qe.maxInitialRotation = ee.maxInitialRotation), Qe.minLifeTime = ee.minLifeTime, Qe.maxLifeTime = ee.maxLifeTime, Qe.minEmitPower = ee.minEmitPower, Qe.maxEmitPower = ee.maxEmitPower, Qe.emitRate = ee.emitRate, Qe.gravity = ae.q.FromArray(ee.gravity), ee.noiseStrength && (Qe.noiseStrength = ae.q.FromArray(ee.noiseStrength)), Qe.color1 = oe.h.FromArray(ee.color1), Qe.color2 = oe.h.FromArray(ee.color2), Qe.colorDead = oe.h.FromArray(ee.colorDead), Qe.updateSpeed = ee.updateSpeed, Qe.targetStopDuration = ee.targetStopDuration, Qe.blendMode = ee.blendMode, ee.colorGradients)
          for (const ae of ee.colorGradients) Qe.addColorGradient(ae.gradient, oe.h.FromArray(ae.color1), ae.color2 ? oe.h.FromArray(ae.color2) : void 0);
        if (ee.rampGradients) {
          for (const je of ee.rampGradients) Qe.addRampGradient(je.gradient, oe.d.FromArray(je.color));
          Qe.useRampGradients = ee.useRampGradients
        }
        if (ee.colorRemapGradients)
          for (const ae of ee.colorRemapGradients) Qe.addColorRemapGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.alphaRemapGradients)
          for (const ae of ee.alphaRemapGradients) Qe.addAlphaRemapGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.sizeGradients)
          for (const ae of ee.sizeGradients) Qe.addSizeGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.angularSpeedGradients)
          for (const ae of ee.angularSpeedGradients) Qe.addAngularSpeedGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.velocityGradients)
          for (const ae of ee.velocityGradients) Qe.addVelocityGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.dragGradients)
          for (const ae of ee.dragGradients) Qe.addDragGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.emitRateGradients)
          for (const ae of ee.emitRateGradients) Qe.addEmitRateGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.startSizeGradients)
          for (const ae of ee.startSizeGradients) Qe.addStartSizeGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.lifeTimeGradients)
          for (const ae of ee.lifeTimeGradients) Qe.addLifeTimeGradient(ae.gradient, void 0 !== ae.factor1 ? ae.factor1 : ae.factor, ae.factor2);
        if (ee.limitVelocityGradients) {
          for (const je of ee.limitVelocityGradients) Qe.addLimitVelocityGradient(je.gradient, void 0 !== je.factor1 ? je.factor1 : je.factor, je.factor2);
          Qe.limitVelocityDamping = ee.limitVelocityDamping
        }
        if (ee.noiseTexture && Me) {
          const je = (0, qQ.c)("BABYLON.ProceduralTexture");
          Qe.noiseTexture = je.Parse(ee.noiseTexture, Me, le)
        }
        let ne;
        if (ee.particleEmitterType) {
          switch (ee.particleEmitterType.type) {
            case "SphereParticleEmitter":
              ne = new Ne;
              break;
            case "SphereDirectedParticleEmitter":
              ne = new Pe;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              ne = new pe;
              break;
            case "ConeDirectedParticleEmitter":
              ne = new ce;
              break;
            case "CylinderParticleEmitter":
              ne = new me.c;
              break;
            case "CylinderDirectedParticleEmitter":
              ne = new me.b;
              break;
            case "HemisphericParticleEmitter":
              ne = new fe;
              break;
            case "PointParticleEmitter":
              ne = new we;
              break;
            case "MeshParticleEmitter":
              ne = new ve;
              break;
            case "CustomParticleEmitter":
              ne = new IQ;
              break;
            default:
              ne = new Ke.e
          }
          ne.parse(ee.particleEmitterType, Me)
        } else ne = new Ke.e, ne.parse(ee, Me);
        Qe.particleEmitterType = ne, Qe.startSpriteCellID = ee.startSpriteCellID, Qe.endSpriteCellID = ee.endSpriteCellID, Qe.spriteCellLoop = ee.spriteCellLoop ?? !0, Qe.spriteCellWidth = ee.spriteCellWidth, Qe.spriteCellHeight = ee.spriteCellHeight, Qe.spriteCellChangeSpeed = ee.spriteCellChangeSpeed, Qe.spriteRandomStartCell = ee.spriteRandomStartCell, Qe.disposeOnStop = ee.disposeOnStop ?? !1, Qe.manualEmitCount = ee.manualEmitCount ?? -1
      }
      static Parse(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Me = arguments.length > 4 ? arguments[4] : void 0;
        const Re = ee.name;
        let ne, Ye, re = null,
          Ke = null;
        if (Qe instanceof WQ.c ? ne = Qe : (Ye = Qe, ne = Ye.Dw()), ee.customShader && (0, We.d)(ne.createEffectForParticles)) {
          Ke = ee.customShader;
          const Qe = Ke.shaderOptions.defines.length > 0 ? Ke.shaderOptions.defines.join("\n") : "";
          re = ne.createEffectForParticles(Ke.shaderPath.fragmentElement, Ke.shaderOptions.uniforms, Ke.shaderOptions.samplers, Qe)
        }
        const ie = new OQ(Re, Me || ee.capacity, Qe, re, ee.isAnimationSheetEnabled);
        if (ie.customShader = Ke, ie._rootUrl = je, ee.id && (ie.id = ee.id), ee.subEmitters) {
          ie.subEmitters = [];
          for (const le of ee.subEmitters) {
            const ee = [];
            for (const Me of le) ee.push(JQ.Parse(Me, Qe, je));
            ie.subEmitters.push(ee)
          }
        }
        if (ee.attractors)
          for (const oe of ee.attractors) {
            const ee = new dQ;
            ee.position = ae.q.FromArray(oe.position), ee.strength = oe.strength, ie.addAttractor(ee)
          }
        return OQ._Parse(ee, ie, Qe, je), ee.textureMask && (ie.textureMask = oe.h.FromArray(ee.textureMask)), ee.worldOffset && (ie.worldOffset = ae.q.FromArray(ee.worldOffset)), ee.preventAutoStart && (ie.preventAutoStart = ee.preventAutoStart), ee.metadata && (ie.metadata = ee.metadata), le || ie.preventAutoStart || ie.start(), ie
      }
      serialize() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = {};
        if (OQ._Serialize(Qe, this, ee), Qe.textureMask = this.textureMask.XRe(), Qe.customShader = this.customShader, Qe.preventAutoStart = this.preventAutoStart, Qe.worldOffset = this.worldOffset.XRe(), this.metadata && (Qe.metadata = this.metadata), this.subEmitters) {
          Qe.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const je of this._subEmitters) {
            const le = [];
            for (const Qe of je) Qe.particleSystem.doNotSerialize || le.push(Qe.serialize(ee));
            Qe.subEmitters.push(le)
          }
        }
        if (this._attractors && this._attractors.length) {
          Qe.attractors = [];
          for (const ee of this._attractors) Qe.attractors.push(ee.serialize())
        }
        return Qe
      }
      static _Serialize(ee, Qe, je) {
        if (ee.name = Qe.name, ee.id = Qe.id, ee.capacity = Qe.getCapacity(), ee.disposeOnStop = Qe.disposeOnStop, ee.manualEmitCount = Qe.manualEmitCount, Qe.emitter.position) {
          const je = Qe.emitter;
          ee.emitterId = je.id
        } else {
          const je = Qe.emitter;
          ee.emitter = je.XRe()
        }
        if (Qe.particleEmitterType && (ee.particleEmitterType = Qe.particleEmitterType.serialize()), Qe.particleTexture)
          if (je) ee.texture = Qe.particleTexture.serialize();
          else {
            const je = Qe.particleTexture;
            ee.textureName = Qe.particleTexture.name, ee.invertY = !!je._invertY;
            const le = {};
            for (const ee of kQ) le[ee] = je[ee];
            le.samplingMode = je.samplingMode, ee.textureSettings = le
          } ee.isLocal = Qe.isLocal, CQ.c.AppendSerializedAnimations(Qe, ee), ee.beginAnimationOnStart = Qe.beginAnimationOnStart, ee.beginAnimationFrom = Qe.beginAnimationFrom, ee.beginAnimationTo = Qe.beginAnimationTo, ee.beginAnimationLoop = Qe.beginAnimationLoop, ee.startDelay = Qe.startDelay, ee.renderingGroupId = Qe.renderingGroupId, ee.isBillboardBased = Qe.isBillboardBased, ee.billboardMode = Qe.billboardMode, ee.minAngularSpeed = Qe.minAngularSpeed, ee.maxAngularSpeed = Qe.maxAngularSpeed, ee.minSize = Qe.minSize, ee.maxSize = Qe.maxSize, ee.minScaleX = Qe.minScaleX, ee.maxScaleX = Qe.maxScaleX, ee.minScaleY = Qe.minScaleY, ee.maxScaleY = Qe.maxScaleY, ee.minEmitPower = Qe.minEmitPower, ee.maxEmitPower = Qe.maxEmitPower, ee.minLifeTime = Qe.minLifeTime, ee.maxLifeTime = Qe.maxLifeTime, ee.emitRate = Qe.emitRate, ee.gravity = Qe.gravity.XRe(), ee.noiseStrength = Qe.noiseStrength.XRe(), ee.color1 = Qe.color1.XRe(), ee.color2 = Qe.color2.XRe(), ee.colorDead = Qe.colorDead.XRe(), ee.updateSpeed = Qe.updateSpeed, ee.targetStopDuration = Qe.targetStopDuration, ee.blendMode = Qe.blendMode, ee.preWarmCycles = Qe.preWarmCycles, ee.preWarmStepOffset = Qe.preWarmStepOffset, ee.minInitialRotation = Qe.minInitialRotation, ee.maxInitialRotation = Qe.maxInitialRotation, ee.startSpriteCellID = Qe.startSpriteCellID, ee.spriteCellLoop = Qe.spriteCellLoop, ee.endSpriteCellID = Qe.endSpriteCellID, ee.spriteCellChangeSpeed = Qe.spriteCellChangeSpeed, ee.spriteCellWidth = Qe.spriteCellWidth, ee.spriteCellHeight = Qe.spriteCellHeight, ee.spriteRandomStartCell = Qe.spriteRandomStartCell, ee.isAnimationSheetEnabled = Qe.isAnimationSheetEnabled, ee.useLogarithmicDepth = Qe.useLogarithmicDepth;
        const le = Qe.getColorGradients();
        if (le) {
          ee.colorGradients = [];
          for (const Qe of le) {
            const je = {
              gradient: Qe.gradient,
              color1: Qe.color1.XRe()
            };
            Qe.color2 ? je.color2 = Qe.color2.XRe() : je.color2 = Qe.color1.XRe(), ee.colorGradients.push(je)
          }
        }
        const Me = Qe.getRampGradients();
        if (Me) {
          ee.rampGradients = [];
          for (const Qe of Me) {
            const je = {
              gradient: Qe.gradient,
              color: Qe.color.XRe()
            };
            ee.rampGradients.push(je)
          }
          ee.useRampGradients = Qe.useRampGradients
        }
        const ae = Qe.getColorRemapGradients();
        if (ae) {
          ee.colorRemapGradients = [];
          for (const Qe of ae) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.colorRemapGradients.push(je)
          }
        }
        const Re = Qe.getAlphaRemapGradients();
        if (Re) {
          ee.alphaRemapGradients = [];
          for (const Qe of Re) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.alphaRemapGradients.push(je)
          }
        }
        const ne = Qe.getSizeGradients();
        if (ne) {
          ee.sizeGradients = [];
          for (const Qe of ne) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.sizeGradients.push(je)
          }
        }
        const Ye = Qe.getAngularSpeedGradients();
        if (Ye) {
          ee.angularSpeedGradients = [];
          for (const Qe of Ye) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.angularSpeedGradients.push(je)
          }
        }
        const re = Qe.getVelocityGradients();
        if (re) {
          ee.velocityGradients = [];
          for (const Qe of re) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.velocityGradients.push(je)
          }
        }
        const oe = Qe.getDragGradients();
        if (oe) {
          ee.dragGradients = [];
          for (const Qe of oe) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.dragGradients.push(je)
          }
        }
        const Ke = Qe.getEmitRateGradients();
        if (Ke) {
          ee.emitRateGradients = [];
          for (const Qe of Ke) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.emitRateGradients.push(je)
          }
        }
        const ie = Qe.getStartSizeGradients();
        if (ie) {
          ee.startSizeGradients = [];
          for (const Qe of ie) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.startSizeGradients.push(je)
          }
        }
        const Ae = Qe.getLifeTimeGradients();
        if (Ae) {
          ee.lifeTimeGradients = [];
          for (const Qe of Ae) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.lifeTimeGradients.push(je)
          }
        }
        const we = Qe.getLimitVelocityGradients();
        if (we) {
          ee.limitVelocityGradients = [];
          for (const Qe of we) {
            const je = {
              gradient: Qe.gradient,
              factor1: Qe.factor1
            };
            void 0 !== Qe.factor2 ? je.factor2 = Qe.factor2 : je.factor2 = Qe.factor1, ee.limitVelocityGradients.push(je)
          }
          ee.limitVelocityDamping = Qe.limitVelocityDamping
        }
        Qe.noiseTexture && (ee.noiseTexture = Qe.noiseTexture.serialize())
      }
      clone(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = {
          ...this._customWrappers
        };
        let Me = null;
        const ae = this._engine;
        if ((0, We.d)(ae.createEffectForParticles) && null != this.customShader) {
          Me = this.customShader;
          const ee = Me.shaderOptions.defines.length > 0 ? Me.shaderOptions.defines.join("\n") : "",
            Qe = ae.createEffectForParticles(Me.shaderPath.fragmentElement, Me.shaderOptions.uniforms, Me.shaderOptions.samplers, ee);
          le[0] ? le[0].effect = Qe : this.setCustomEffect(Qe, 0)
        }
        const Re = this.serialize(je),
          ne = !1 === je && this.particleTexture ? this.particleTexture.clone() : null;
        ne && (Re.textureName = void 0);
        const Ye = OQ.Parse(Re, this._scene || this._engine, this._rootUrl);
        return Ye.name = ee, Ye.customShader = Me, Ye._customWrappers = le, ne && (Ye.particleTexture = ne), void 0 === Qe && (Qe = this.emitter), this.noiseTexture && (Ye.noiseTexture = this.noiseTexture.clone()), Ye.emitter = Qe, this.preventAutoStart || Ye.start(), Ye
      }
    }
    OQ.BILLBOARDMODE_Y = 2, OQ.BILLBOARDMODE_ALL = 7, OQ.BILLBOARDMODE_STRETCHED = 8, OQ.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let XQ = !1;
    XQ || (XQ = !0, JQ._ParseParticleSystem = OQ.Parse)
  },
  57471: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      SkyMaterial: () => pe,
      _MaxColorValueForRenderTarget: () => me
    });
    var le = je(44416),
      Me = je(44419),
      ae = je(44441),
      Re = je(40907),
      ne = je(44701),
      Ye = je(44764),
      re = je(57424),
      oe = je(45576),
      Ke = je(44504),
      ie = je(40959),
      Ae = je(44794),
      we = je(44770),
      fe = je(44756),
      Ne = je(44748);
    class Pe extends ne.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function me(ee) {
      switch (ee) {
        case re.c.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case re.c.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let pe = (() => {
      var ee;
      let Qe, ne, re, ie, pe, ce, ve, Se, he, Ge, Fe, ge, te, Be, ze, Le = Ye.e,
        Te = [],
        Ue = [],
        qe = [],
        Je = [],
        We = [],
        Ce = [],
        ye = [],
        Ie = [],
        He = [],
        se = [],
        be = [],
        de = [],
        ke = [],
        Oe = [],
        Xe = [],
        xe = [],
        Ee = [],
        Ve = [],
        ue = [],
        Ze = [],
        De = [],
        eQ = [],
        QQ = [],
        jQ = [],
        lQ = [],
        MQ = [],
        aQ = [],
        RQ = [],
        nQ = [],
        YQ = [];
      return ee = class extends Le {
        constructor(ee, Qe) {
          super(ee, Qe, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, le.k)(this, Te, 1), this.turbidity = ((0, le.k)(this, Ue), (0, le.k)(this, qe, 10)), this.rayleigh = ((0, le.k)(this, Je), (0, le.k)(this, We, 2)), this.mieCoefficient = ((0, le.k)(this, Ce), (0, le.k)(this, ye, .005)), this.mieDirectionalG = ((0, le.k)(this, Ie), (0, le.k)(this, He, .8)), this.distance = ((0, le.k)(this, se), (0, le.k)(this, be, 500)), this.inclination = ((0, le.k)(this, de), (0, le.k)(this, ke, .49)), this.azimuth = ((0, le.k)(this, Oe), (0, le.k)(this, Xe, .25)), this.sunPosition = ((0, le.k)(this, xe), (0, le.k)(this, Ee, new Re.Qf(0, 100, 0))), this.useSunPosition = ((0, le.k)(this, Ve), (0, le.k)(this, ue, !1)), this.cameraOffset = ((0, le.k)(this, Ze), (0, le.k)(this, De, Re.Qf.Zero())), this.up = ((0, le.k)(this, eQ), (0, le.k)(this, QQ, Re.Qf.Up())), this.dithering = ((0, le.k)(this, jQ), (0, le.k)(this, lQ, !1)), this.rawHdrOutput = ((0, le.k)(this, MQ), (0, le.k)(this, aQ, !1)), this.cloudiness = ((0, le.k)(this, RQ), (0, le.k)(this, nQ, 0)), this._cameraPosition = ((0, le.k)(this, YQ), Re.Qf.Zero()), this._skyOrientation = new Re.Quaternion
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
        isReadyForSubMesh(Qe, je) {
          const le = je._drawWrapper;
          if (this.isFrozen && le.effect && le._wasPreviouslyReady) return !0;
          je.materialDefines || (je.materialDefines = new Pe);
          const Me = je.materialDefines,
            ae = this.yE();
          if (this._isReadyForSubMesh(je)) return !0;
          if ((0, Ne.V)(Qe, ae, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Me, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Ne.L)(Qe, Me, !0, !1), Me.IMAGEPROCESSINGPOSTPROCESS !== ae.imageProcessingConfiguration.applyByPostProcess && Me.markAsMiscDirty(), Me.DITHER !== this.dithering && Me.markAsMiscDirty(), Me.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Me.markAsMiscDirty(), Me.isDirty) {
            Me.markAsProcessed(), ae.resetCachedMaterial();
            const Qe = new we.c;
            Me.FOG && Qe.addFallback(1, "FOG"), Me.IMAGEPROCESSINGPOSTPROCESS = ae.imageProcessingConfiguration.applyByPostProcess, Me.DITHER = this.dithering, Me.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const le = [oe.d.PositionKind];
            Me.VERTEXCOLOR && le.push(oe.d.ColorKind);
            const Re = "sky",
              ne = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, fe.d)(ne);
            const Ye = Me.toString();
            je.setEffect(ae.Dw().createEffect(Re, {
              attributes: le,
              uniformsNames: ne,
              uniformBuffersNames: [],
              samplers: [],
              defines: Ye,
              fallbacks: Qe,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, ae.Dw()), Me, this._materialContext)
          }
          return !(!je.effect || !je.effect.isReady()) && (Me._renderId = ae.getRenderId(), le._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ee, Qe, je) {
          const le = this.yE(),
            Me = je.materialDefines;
          if (!Me) return;
          const ae = je.effect;
          if (!ae) return;
          this._activeEffect = ae, this.bindOnlyWorldMatrix(ee), this._activeEffect.setMatrix("viewProjection", le.getTransformMatrix()), this._mustRebind(le, ae, je) && ((0, fe.h)(ae, this, le), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Ne.m)(Me, ae, le)), le.fogEnabled && Qe.applyFog && le.fogMode !== Ke.e.FOGMODE_NONE && this._activeEffect.setMatrix("view", le.getViewMatrix()), (0, Ne.f)(le, Qe, this._activeEffect, this.rawHdrOutput);
          const ne = le.activeCamera;
          if (ne) {
            const ee = ne.getWorldMatrix();
            this._cameraPosition.x = ee.m[12], this._cameraPosition.y = ee.m[13], this._cameraPosition.z = ee.m[14], this._activeEffect.setVector3("cameraPosition", Re.TmpVectors.Qf[0].fC(this._cameraPosition).Zre(le.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ee = le.Dw()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", me(ee?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ee = Math.PI * (this.inclination - .5),
              Qe = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Qe) * Math.cos(ee), this.sunPosition.y = this.distance * Math.sin(-ee), this.sunPosition.z = this.distance * Math.sin(Qe) * Math.cos(ee), Re.Quaternion.FromUnitVectorsToRef(Re.Qf.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Qe, this._activeEffect, je)
        }
        getAnimatables() {
          return []
        }
        dispose(ee) {
          super.dispose(ee)
        }
        clone(Qe) {
          return ae.c.Clone((() => new ee(Qe, this.yE())), this)
        }
        serialize() {
          const ee = super.serialize();
          return ee.customType = "BABYLON.SkyMaterial", ee
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Qe, je, le) {
          return ae.c.Parse((() => new ee(Qe.name, je)), Qe, je, le)
        }
      }, (() => {
        const je = "function" === typeof Symbol && Symbol.metadata ? Object.create(Le[Symbol.metadata] ?? null) : void 0;
        Qe = [(0, Me.J)()], ne = [(0, Me.J)()], re = [(0, Me.J)()], ie = [(0, Me.J)()], pe = [(0, Me.J)()], ce = [(0, Me.J)()], ve = [(0, Me.J)()], Se = [(0, Me.J)()], he = [(0, Me.G)()], Ge = [(0, Me.J)()], Fe = [(0, Me.G)()], ge = [(0, Me.G)()], te = [(0, Me.J)()], Be = [(0, Me.J)()], ze = [(0, Me.J)()], (0, le.h)(null, null, Qe, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ee => "luminance" in ee,
            get: ee => ee.luminance,
            set: (ee, Qe) => {
              ee.luminance = Qe
            }
          },
          metadata: je
        }, Te, Ue), (0, le.h)(null, null, ne, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ee => "turbidity" in ee,
            get: ee => ee.turbidity,
            set: (ee, Qe) => {
              ee.turbidity = Qe
            }
          },
          metadata: je
        }, qe, Je), (0, le.h)(null, null, re, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ee => "rayleigh" in ee,
            get: ee => ee.rayleigh,
            set: (ee, Qe) => {
              ee.rayleigh = Qe
            }
          },
          metadata: je
        }, We, Ce), (0, le.h)(null, null, ie, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ee => "mieCoefficient" in ee,
            get: ee => ee.mieCoefficient,
            set: (ee, Qe) => {
              ee.mieCoefficient = Qe
            }
          },
          metadata: je
        }, ye, Ie), (0, le.h)(null, null, pe, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ee => "mieDirectionalG" in ee,
            get: ee => ee.mieDirectionalG,
            set: (ee, Qe) => {
              ee.mieDirectionalG = Qe
            }
          },
          metadata: je
        }, He, se), (0, le.h)(null, null, ce, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ee => "distance" in ee,
            get: ee => ee.distance,
            set: (ee, Qe) => {
              ee.distance = Qe
            }
          },
          metadata: je
        }, be, de), (0, le.h)(null, null, ve, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ee => "inclination" in ee,
            get: ee => ee.inclination,
            set: (ee, Qe) => {
              ee.inclination = Qe
            }
          },
          metadata: je
        }, ke, Oe), (0, le.h)(null, null, Se, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ee => "azimuth" in ee,
            get: ee => ee.azimuth,
            set: (ee, Qe) => {
              ee.azimuth = Qe
            }
          },
          metadata: je
        }, Xe, xe), (0, le.h)(null, null, he, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ee => "sunPosition" in ee,
            get: ee => ee.sunPosition,
            set: (ee, Qe) => {
              ee.sunPosition = Qe
            }
          },
          metadata: je
        }, Ee, Ve), (0, le.h)(null, null, Ge, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSunPosition" in ee,
            get: ee => ee.useSunPosition,
            set: (ee, Qe) => {
              ee.useSunPosition = Qe
            }
          },
          metadata: je
        }, ue, Ze), (0, le.h)(null, null, Fe, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ee => "cameraOffset" in ee,
            get: ee => ee.cameraOffset,
            set: (ee, Qe) => {
              ee.cameraOffset = Qe
            }
          },
          metadata: je
        }, De, eQ), (0, le.h)(null, null, ge, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ee => "up" in ee,
            get: ee => ee.up,
            set: (ee, Qe) => {
              ee.up = Qe
            }
          },
          metadata: je
        }, QQ, jQ), (0, le.h)(null, null, te, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ee => "dithering" in ee,
            get: ee => ee.dithering,
            set: (ee, Qe) => {
              ee.dithering = Qe
            }
          },
          metadata: je
        }, lQ, MQ), (0, le.h)(null, null, Be, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ee => "rawHdrOutput" in ee,
            get: ee => ee.rawHdrOutput,
            set: (ee, Qe) => {
              ee.rawHdrOutput = Qe
            }
          },
          metadata: je
        }, aQ, RQ), (0, le.h)(null, null, ze, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ee => "cloudiness" in ee,
            get: ee => ee.cloudiness,
            set: (ee, Qe) => {
              ee.cloudiness = Qe
            }
          },
          metadata: je
        }, nQ, YQ), je && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: je
        })
      })(), ee._ShaderLoader = new Ae.e((() => [je.e(692).then((() => je(68243))), je.e(685).then((() => je(68248)))]), (() => [je.e(709).then((() => je(68256))), je.e(703).then((() => je(68258)))])), ee
    })();
    (0, ie.e)("BABYLON.SkyMaterial", pe)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);