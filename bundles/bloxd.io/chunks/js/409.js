export const id = 409;
export const ids = [409];
export const modules = {
  66167: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw
    });
    var Fw = Uw(43224),
      Dw = Uw(66171);
    class uw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = Uw, this.bUw = [], this._maxBlockCapacity = Pw || 64, this._selectionContent = new Fw.c(1024), this._creationFunc = ww
      }
      update(ww, Pw, Uw) {
        Dw.b._CreateBlocks(ww, Pw, Uw, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      YUw(ww) {
        for (let Pw = 0; Pw < this.blocks.length; Pw++) {
          this.blocks[Pw].addEntry(ww)
        }
      }
      jFw(ww) {
        for (let Pw = 0; Pw < this.blocks.length; Pw++) {
          this.blocks[Pw].removeEntry(ww)
        }
      }
      select(ww, Pw) {
        this._selectionContent.reset();
        for (let Uw = 0; Uw < this.blocks.length; Uw++) {
          this.blocks[Uw].select(ww, this._selectionContent, Pw)
        }
        return Pw ? this._selectionContent.concat(this.bUw) : this._selectionContent.concatWithNoDuplicate(this.bUw), this._selectionContent
      }
      intersects(ww, Pw, Uw) {
        this._selectionContent.reset();
        for (let Fw = 0; Fw < this.blocks.length; Fw++) {
          this.blocks[Fw].intersects(ww, Pw, this._selectionContent, Uw)
        }
        return Uw ? this._selectionContent.concat(this.bUw) : this._selectionContent.concatWithNoDuplicate(this.bUw), this._selectionContent
      }
      intersectsRay(ww) {
        this._selectionContent.reset();
        for (let Pw = 0; Pw < this.blocks.length; Pw++) {
          this.blocks[Pw].intersectsRay(ww, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.bUw), this._selectionContent
      }
    }
    uw.CreationFuncForMeshes = (ww, Pw) => {
      const Uw = ww.W4();
      !ww.isBlocked && Uw.boundingBox.intersectsMinMax(Pw.AUw, Pw.aUw) && Pw.entries.push(ww)
    }, uw.CreationFuncForSubMeshes = (ww, Pw) => {
      ww.W4().boundingBox.intersectsMinMax(Pw.AUw, Pw.aUw) && Pw.entries.push(ww)
    }
  },
  66171: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw
    });
    var Fw = Uw(43082),
      Dw = Uw(43424);
    class uw {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.entries = [], this.wFw = new Array, this._capacity = Uw, this._depth = Fw, this._maxDepth = Dw, this._creationFunc = uw, this._minPoint = ww, this._maxPoint = Pw, this.wFw.push(ww.clone()), this.wFw.push(Pw.clone()), this.wFw.push(ww.clone()), this.wFw[2].x = Pw.x, this.wFw.push(ww.clone()), this.wFw[3].y = Pw.y, this.wFw.push(ww.clone()), this.wFw[4].z = Pw.z, this.wFw.push(Pw.clone()), this.wFw[5].z = ww.z, this.wFw.push(Pw.clone()), this.wFw[6].x = ww.x, this.wFw.push(Pw.clone()), this.wFw[7].y = ww.y
      }
      get capacity() {
        return this._capacity
      }
      get AUw() {
        return this._minPoint
      }
      get aUw() {
        return this._maxPoint
      }
      addEntry(ww) {
        if (this.blocks)
          for (let Pw = 0; Pw < this.blocks.length; Pw++) {
            this.blocks[Pw].addEntry(ww)
          } else this._creationFunc(ww, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ww) {
        if (this.blocks) {
          for (let Pw = 0; Pw < this.blocks.length; Pw++) {
            this.blocks[Pw].removeEntry(ww)
          }
          return
        }
        const Pw = this.entries.indexOf(ww);
        Pw > -1 && this.entries.splice(Pw, 1)
      }
      addEntries(ww) {
        for (let Pw = 0; Pw < ww.length; Pw++) {
          const Uw = ww[Pw];
          this.addEntry(Uw)
        }
      }
      select(ww, Pw, Uw) {
        if (Dw.e.IsInFrustum(this.wFw, ww)) {
          if (this.blocks) {
            for (let Fw = 0; Fw < this.blocks.length; Fw++) {
              this.blocks[Fw].select(ww, Pw, Uw)
            }
            return
          }
          Uw ? Pw.concat(this.entries) : Pw.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ww, Pw, Uw, Fw) {
        if (Dw.e.IntersectsSphere(this._minPoint, this._maxPoint, ww, Pw)) {
          if (this.blocks) {
            for (let Dw = 0; Dw < this.blocks.length; Dw++) {
              this.blocks[Dw].intersects(ww, Pw, Uw, Fw)
            }
            return
          }
          Fw ? Uw.concat(this.entries) : Uw.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ww, Pw) {
        if (ww.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let Uw = 0; Uw < this.blocks.length; Uw++) {
              this.blocks[Uw].intersectsRay(ww, Pw)
            }
            return
          }
          Pw.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        uw._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ww, Pw, Uw, Dw, jw, pw, ow, Lw) {
        ow.blocks = new Array;
        const Kw = new Fw.o((Pw.x - ww.x) / 2, (Pw.y - ww.y) / 2, (Pw.z - ww.z) / 2);
        for (let Fw = 0; Fw < 2; Fw++)
          for (let Pw = 0; Pw < 2; Pw++)
            for (let tw = 0; tw < 2; tw++) {
              const ew = ww.add(Kw.multiplyByFloats(Fw, Pw, tw)),
                Qw = ww.add(Kw.multiplyByFloats(Fw + 1, Pw + 1, tw + 1)),
                hw = new uw(ew, Qw, Dw, jw + 1, pw, Lw);
              hw.addEntries(Uw), ow.blocks.push(hw)
            }
      }
    }
  },
  66179: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw
    });
    var Fw = Uw(43197),
      Dw = Uw(43082),
      uw = Uw(43555),
      jw = Uw(66117),
      pw = Uw(43282),
      ow = Uw(42917),
      Lw = Uw(66167);
    class Kw {
      constructor(ww) {
        this.name = pw.c.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new jw.z(Dw.o.Zero(), new Dw.o(1, 1, 1)), (ww = ww || ow.d.LastCreatedScene) && (this.OF = ww, this.OF.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.OF.getActiveSubMeshCandidates = ww => this.getActiveSubMeshCandidates(ww), this.OF.getCollidingSubMeshCandidates = (ww, Pw) => this.getCollidingSubMeshCandidates(ww, Pw), this.OF.getIntersectingSubMeshCandidates = (ww, Pw) => this.getIntersectingSubMeshCandidates(ww, Pw))
      }
      register() {
        this.OF.onMeshRemovedObservable.add((ww => {
          const Pw = this.OF.selectionOctree;
          if (void 0 !== Pw && null !== Pw) {
            const Uw = Pw.bUw.indexOf(ww); - 1 !== Uw && Pw.bUw.splice(Uw, 1)
          }
        })), this.OF.onMeshImportedObservable.add((ww => {
          const Pw = this.OF.selectionOctree;
          void 0 !== Pw && null !== Pw && Pw.YUw(ww)
        }))
      }
      getActiveMeshCandidates() {
        return this.OF.tFw?.select(this.OF.frustumPlanes) || this.OF._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ww) {
        if (ww._submeshesOctree && ww.useOctreeForRenderingSelection) {
          return ww._submeshesOctree.select(this.OF.frustumPlanes)
        }
        return this.OF._getDefaultSubMeshCandidates(ww)
      }
      getIntersectingSubMeshCandidates(ww, Pw) {
        if (ww._submeshesOctree && ww.useOctreeForPicking) {
          jw.z.TransformToRef(Pw, ww.getWorldMatrix(), this._tempRay);
          return ww._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.OF._getDefaultSubMeshCandidates(ww)
      }
      getCollidingSubMeshCandidates(ww, Pw) {
        if (ww._submeshesOctree && ww.useOctreeForCollisions) {
          const Uw = Pw._velocityWorldLength + Math.max(Pw._radius.x, Pw._radius.y, Pw._radius.z);
          return ww._submeshesOctree.intersects(Pw._basePointWorld, Uw)
        }
        return this.OF._getDefaultSubMeshCandidates(ww)
      }
      rebuild() {}
      dispose() {}
    }
    let tw = !1;
    tw || (tw = !0, Fw.f.prototype.createOrUpdateSelectionOctree = function() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        Uw = this._getComponent(pw.c.NAME_OCTREE);
      Uw || (Uw = new Kw(this), this.LO(Uw)), this.tFw || (this.tFw = new Lw.e(Lw.e.CreationFuncForMeshes, ww, Pw));
      const Fw = this.getWorldExtends();
      return this.tFw.update(Fw.min, Fw.max, this.meshes), this.tFw
    }, Object.defineProperty(Fw.f.prototype, "selectionOctree", {
      get: function() {
        return this.tFw
      },
      enumerable: !0,
      configurable: !0
    }), uw.d.prototype.createOrUpdateSubmeshesOctree = function() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Uw = this.K4();
      let Fw = Uw._getComponent(pw.c.NAME_OCTREE);
      Fw || (Fw = new Kw(Uw), Uw.LO(Fw)), this._submeshesOctree || (this._submeshesOctree = new Lw.e(Lw.e.CreationFuncForSubMeshes, ww, Pw)), this.computeWorldMatrix(!0);
      const Dw = this.W4().boundingBox;
      return this._submeshesOctree.update(Dw.minimumWorld, Dw.maximumWorld, this.ZY), this._submeshesOctree
    })
  },
  66117: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => fw,
      d: () => Ew,
      h: () => hw,
      k: () => Qw,
      n: () => Mw,
      q: () => qw,
      t: () => lw,
      v: () => Hw,
      y: () => dw,
      z: () => tw
    });
    var Fw = Uw(43085),
      Dw = Uw(43082),
      uw = Uw(43087),
      jw = Uw(43414),
      pw = Uw(43255),
      ow = Uw(42917),
      Lw = Uw(43300);
    const Kw = {
      internalPickerForMesh: void 0
    };
    class tw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fw.b;
        this.origin = ww, this.direction = Pw, this.length = Uw, this.epsilon = Dw
      }
      clone() {
        return new tw(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const Fw = tw._TmpVector3[0].dUw(ww.x - Uw, ww.y - Uw, ww.z - Uw),
          Dw = tw._TmpVector3[1].dUw(Pw.x + Uw, Pw.y + Uw, Pw.z + Uw);
        let uw, jw, pw, ow, Lw = 0,
          Kw = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < Fw.x || this.origin.x > Dw.x) return !1
        } else if (uw = 1 / this.direction.x, jw = (Fw.x - this.origin.x) * uw, pw = (Dw.x - this.origin.x) * uw, pw === -1 / 0 && (pw = 1 / 0), jw > pw && (ow = jw, jw = pw, pw = ow), Lw = Math.max(jw, Lw), Kw = Math.min(pw, Kw), Lw > Kw) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < Fw.y || this.origin.y > Dw.y) return !1
        } else if (uw = 1 / this.direction.y, jw = (Fw.y - this.origin.y) * uw, pw = (Dw.y - this.origin.y) * uw, pw === -1 / 0 && (pw = 1 / 0), jw > pw && (ow = jw, jw = pw, pw = ow), Lw = Math.max(jw, Lw), Kw = Math.min(pw, Kw), Lw > Kw) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < Fw.z || this.origin.z > Dw.z) return !1
        } else if (uw = 1 / this.direction.z, jw = (Fw.z - this.origin.z) * uw, pw = (Dw.z - this.origin.z) * uw, pw === -1 / 0 && (pw = 1 / 0), jw > pw && (ow = jw, jw = pw, pw = ow), Lw = Math.max(jw, Lw), Kw = Math.min(pw, Kw), Lw > Kw) return !1;
        return !0
      }
      intersectsBox(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ww.minimum, ww.maximum, Pw)
      }
      intersectsSphere(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Uw = ww.center.x - this.origin.x,
          Fw = ww.center.y - this.origin.y,
          Dw = ww.center.z - this.origin.z,
          uw = Uw * Uw + Fw * Fw + Dw * Dw,
          jw = ww.radius + Pw,
          pw = jw * jw;
        if (uw <= pw) return !0;
        const ow = Uw * this.direction.x + Fw * this.direction.y + Dw * this.direction.z;
        if (ow < 0) return !1;
        return uw - ow * ow <= pw
      }
      intersectsTriangle(ww, Pw, Uw) {
        const Fw = tw._TmpVector3[0],
          uw = tw._TmpVector3[1],
          pw = tw._TmpVector3[2],
          ow = tw._TmpVector3[3],
          Lw = tw._TmpVector3[4];
        Pw.subtractToRef(ww, Fw), Uw.subtractToRef(ww, uw), Dw.o.CrossToRef(this.direction, uw, pw);
        const Kw = Dw.o.Dot(Fw, pw);
        if (0 === Kw) return null;
        const ew = 1 / Kw;
        this.origin.subtractToRef(ww, ow);
        const Qw = Dw.o.Dot(ow, pw) * ew;
        if (Qw < -this.epsilon || Qw > 1 + this.epsilon) return null;
        Dw.o.CrossToRef(ow, Fw, Lw);
        const hw = Dw.o.Dot(this.direction, Lw) * ew;
        if (hw < -this.epsilon || Qw + hw > 1 + this.epsilon) return null;
        const Ew = Dw.o.Dot(uw, Lw) * ew;
        return Ew > this.length || Ew < 0 ? null : new jw.c(1 - Qw - hw, Qw, Ew)
      }
      intersectsPlane(ww) {
        let Pw;
        const Uw = Dw.o.Dot(ww.normal, this.direction);
        if (Math.abs(Uw) < 9.99999997475243e-7) return null;
        {
          const Fw = Dw.o.Dot(ww.normal, this.origin);
          return Pw = (-ww.d - Fw) / Uw, Pw < 0 ? Pw < -9.99999997475243e-7 ? null : 0 : Pw
        }
      }
      intersectsAxis(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ww) {
          case "y": {
            const ww = (this.origin.y - Pw) / this.direction.y;
            return ww > 0 ? null : new Dw.o(this.origin.x + this.direction.x * -ww, Pw, this.origin.z + this.direction.z * -ww)
          }
          case "x": {
            const ww = (this.origin.x - Pw) / this.direction.x;
            return ww > 0 ? null : new Dw.o(Pw, this.origin.y + this.direction.y * -ww, this.origin.z + this.direction.z * -ww)
          }
          case "z": {
            const ww = (this.origin.z - Pw) / this.direction.z;
            return ww > 0 ? null : new Dw.o(this.origin.x + this.direction.x * -ww, this.origin.y + this.direction.y * -ww, Pw)
          }
          default:
            return null
        }
      }
      BFw(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          uw = arguments.length > 4 ? arguments[4] : void 0,
          jw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const pw = Dw.m.Matrix[0];
        return ww.getWorldMatrix().invertToRef(pw), this._tmpRay ? tw.TransformToRef(this, pw, this._tmpRay) : this._tmpRay = tw.Transform(this, pw), ww.intersects(this._tmpRay, Pw, Uw, Fw, uw, jw)
      }
      intersectsMeshes(ww, Pw, Uw) {
        Uw ? Uw.length = 0 : Uw = [];
        for (let Fw = 0; Fw < ww.length; Fw++) {
          const Dw = this.BFw(ww[Fw], Pw);
          Dw.hit && Uw.push(Dw)
        }
        return Uw.sort(this._comparePickingInfo), Uw
      }
      _comparePickingInfo(ww, Pw) {
        return ww.distance < Pw.distance ? -1 : ww.distance > Pw.distance ? 1 : 0
      }
      intersectionSegment(ww, Pw, Uw) {
        const Fw = this.origin,
          uw = Dw.m.FY[0],
          jw = Dw.m.FY[1],
          pw = Dw.m.FY[2],
          ow = Dw.m.FY[3];
        Pw.subtractToRef(ww, uw), this.direction.scaleToRef(tw._Rayl, pw), Fw.addToRef(pw, jw), ww.subtractToRef(Fw, ow);
        const Lw = Dw.o.Dot(uw, uw),
          Kw = Dw.o.Dot(uw, pw),
          ew = Dw.o.Dot(pw, pw),
          Qw = Dw.o.Dot(uw, ow),
          hw = Dw.o.Dot(pw, ow),
          Ew = Lw * ew - Kw * Kw;
        let Zw, gw, Ww = Ew,
          nw = Ew;
        Ew < tw._Smallnum ? (Zw = 0, Ww = 1, gw = hw, nw = ew) : (Zw = Kw * hw - ew * Qw, gw = Lw * hw - Kw * Qw, Zw < 0 ? (Zw = 0, gw = hw, nw = ew) : Zw > Ww && (Zw = Ww, gw = hw + Kw, nw = ew)), gw < 0 ? (gw = 0, -Qw < 0 ? Zw = 0 : -Qw > Lw ? Zw = Ww : (Zw = -Qw, Ww = Lw)) : gw > nw && (gw = nw, -Qw + Kw < 0 ? Zw = 0 : -Qw + Kw > Lw ? Zw = Ww : (Zw = -Qw + Kw, Ww = Lw));
        const sw = Math.abs(Zw) < tw._Smallnum ? 0 : Zw / Ww,
          aw = Math.abs(gw) < tw._Smallnum ? 0 : gw / nw,
          Aw = Dw.m.FY[4];
        pw.scaleToRef(aw, Aw);
        const lw = Dw.m.FY[5];
        uw.scaleToRef(sw, lw), lw.addInPlace(ow);
        const dw = Dw.m.FY[6];
        lw.subtractToRef(Aw, dw);
        return aw > 0 && aw <= this.length && dw.lengthSquared() < Uw * Uw ? lw.length() : -1
      }
      update(ww, Pw, Uw, Fw, uw, jw, pw) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          tw._RayDistant || (tw._RayDistant = tw.Zero()), tw._RayDistant.unprojectRayToRef(ww, Pw, Uw, Fw, Dw.d.IdentityReadOnly, jw, pw);
          const ow = Dw.m.Matrix[0];
          uw.invertToRef(ow), tw.TransformToRef(tw._RayDistant, ow, this)
        } else this.unprojectRayToRef(ww, Pw, Uw, Fw, uw, jw, pw);
        return this
      }
      static Zero() {
        return new tw(Dw.o.Zero(), Dw.o.Zero())
      }
      static CreateNew(ww, Pw, Uw, Fw, Dw, uw, jw) {
        return tw.Zero().update(ww, Pw, Uw, Fw, Dw, uw, jw)
      }
      static CreateNewFromTo(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dw.d.IdentityReadOnly;
        const Fw = new tw(new Dw.o(0, 0, 0), new Dw.o(0, 0, 0));
        return tw.CreateFromToToRef(ww, Pw, Fw, Uw)
      }
      static CreateFromToToRef(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Dw.d.IdentityReadOnly;
        Uw.origin.cV(ww);
        const uw = Pw.subtractToRef(ww, Uw.direction),
          jw = Math.sqrt(uw.x * uw.x + uw.y * uw.y + uw.z * uw.z);
        return Uw.length = jw, Uw.direction.normalize(), tw.TransformToRef(Uw, Fw, Uw)
      }
      static Transform(ww, Pw) {
        const Uw = new tw(new Dw.o(0, 0, 0), new Dw.o(0, 0, 0));
        return tw.TransformToRef(ww, Pw, Uw), Uw
      }
      static TransformToRef(ww, Pw, Uw) {
        Dw.o.TransformCoordinatesToRef(ww.origin, Pw, Uw.origin), Dw.o.TransformNormalToRef(ww.direction, Pw, Uw.direction), Uw.length = ww.length, Uw.epsilon = ww.epsilon;
        const Fw = Uw.direction,
          uw = Fw.length();
        if (0 !== uw && 1 !== uw) {
          const ww = 1 / uw;
          Fw.x *= ww, Fw.y *= ww, Fw.z *= ww, Uw.length *= uw
        }
        return Uw
      }
      unprojectRayToRef(ww, Pw, Uw, Fw, uw, jw, pw) {
        const Lw = Dw.m.Matrix[0];
        uw.multiplyToRef(jw, Lw), Lw.multiplyToRef(pw, Lw), Lw.invert();
        const Kw = ow.d.LastCreatedEngine,
          tw = Dw.m.FY[0];
        tw.x = ww / Uw * 2 - 1, tw.y = -(Pw / Fw * 2 - 1), tw.z = Kw?.RV ? 1 : Kw?.isNDCHalfZRange ? 0 : -1;
        const ew = Dw.m.FY[1].dUw(tw.x, tw.y, 1 - 1e-8),
          Qw = Dw.m.FY[2],
          hw = Dw.m.FY[3];
        Dw.o.TransformCoordinatesToRef(tw, Lw, Qw), Dw.o.TransformCoordinatesToRef(ew, Lw, hw), this.origin.cV(Qw), hw.subtractToRef(Qw, this.direction), this.direction.normalize()
      }
    }

    function ew(ww, Pw, Uw, Fw, Dw) {
      let uw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const jw = tw.Zero();
      return Qw(ww, Pw, Uw, Fw, jw, Dw, uw), jw
    }

    function Qw(ww, Pw, Uw, Fw, uw, jw) {
      let pw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        ow = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const Lw = ww.jW();
      if (!jw && !(jw = ww.activeCamera) && !(jw = ww.cameraToUseForPointers)) return ww;
      const Kw = jw.viewport,
        tw = Lw.getRenderHeight(),
        {
          x: ew,
          y: Qw,
          width: hw,
          height: Ew
        } = Kw.toGlobal(Lw.getRenderWidth(), tw),
        Zw = 1 / Lw.getHardwareScalingLevel();
      return Pw = Pw * Zw - ew, Uw = Uw * Zw - (tw - Qw - Ew), uw.update(Pw, Uw, hw, Ew, Fw || Dw.d.IdentityReadOnly, pw ? Dw.d.IdentityReadOnly : jw.getViewMatrix(), jw.getProjectionMatrix(), ow), ww
    }

    function hw(ww, Pw, Uw, Fw) {
      const Dw = tw.Zero();
      return Ew(ww, Pw, Uw, Dw, Fw), Dw
    }

    function Ew(ww, Pw, Uw, Fw, uw) {
      if (!pw.e) return ww;
      const jw = ww.jW();
      if (!uw && !(uw = ww.activeCamera) && !(uw = ww.cameraToUseForPointers)) throw new Error("Active camera not set");
      const ow = uw.viewport,
        Lw = jw.getRenderHeight(),
        {
          x: Kw,
          y: tw,
          width: ew,
          height: Qw
        } = ow.toGlobal(jw.getRenderWidth(), Lw),
        hw = Dw.d.Identity(),
        Ew = 1 / jw.getHardwareScalingLevel();
      return Pw = Pw * Ew - Kw, Uw = Uw * Ew - (Lw - tw - Qw), Fw.update(Pw, Uw, ew, Qw, hw, hw, uw.getProjectionMatrix()), ww
    }

    function Zw(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
      return gw(ww, Uw, Fw, Pw(Fw, Uw.enableDistantPicking), Dw, uw, jw, pw)
    }

    function gw(ww, Pw, Uw, Fw, Dw, uw, jw, pw) {
      const ow = Pw.intersects(Fw, Dw, jw, uw, Uw, pw);
      return ow && ow.hit ? !Dw && null != ww && ow.distance >= ww.distance ? null : ow : null
    }

    function Ww(ww, Pw) {
      return "InstancedLinesMesh" === ww || "LinesMesh" === ww ? Pw.intersectionThreshold : 0
    }

    function nw(ww) {
      const Pw = ww.getClassName();
      if ("GreasedLineMesh" === Pw) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const Uw = ww.rawBoundingInfo;
      return {
        rawBoundingInfo: Uw,
        intersectionThreshold: Uw ? Ww(Pw, ww) : 0
      }
    }

    function sw(ww, Pw, Uw, Fw, Dw) {
      const uw = ww(Uw, Pw.enableDistantPicking);
      return uw.intersectsSphere(Fw.hFw, Dw) && uw.intersectsBox(Fw.boundingBox, Dw) ? uw : null
    }

    function aw(ww, Pw, Uw, Fw, uw, jw) {
      let ow = null;
      const Lw = !!(ww.activeCameras && ww.activeCameras.length > 1 && ww.cameraToUseForPointers !== ww.activeCamera),
        tw = ww.cameraToUseForPointers || ww.activeCamera,
        ew = Kw.internalPickerForMesh || Zw,
        Qw = ew === Zw;
      for (let pw = 0; pw < ww.meshes.length; pw++) {
        const Kw = ww.meshes[pw];
        if (Uw) {
          if (!Uw(Kw, -1)) continue
        } else if (!Kw.isEnabled() || !Kw.isVisible || !Kw.Sy) continue;
        const hw = Lw && Kw.isWorldMatrixCameraDependent(),
          Ew = Kw.computeWorldMatrix(hw, tw);
        if (Kw.hasThinInstances && Kw.DDw) {
          const ww = ew(ow, Pw, Kw, Ew, !0, !0, jw);
          if (ww) {
            if (uw) return ww;
            const {
              rawBoundingInfo: pw,
              intersectionThreshold: Lw
            } = nw(Kw), tw = Kw._thinInstanceDataStorage.matrixData;
            if (tw) {
              const ww = Dw.m.Matrix[0],
                hw = Dw.m.Matrix[1],
                Zw = Math.min(Kw.jDw, tw.length >> 4);
              for (let Ww = 0; Ww < Zw; Ww++) {
                if (Uw && !Uw(Kw, Ww)) continue;
                Dw.d.FromArrayToRef(tw, Ww << 4, ww), ww.multiplyToRef(Ew, hw);
                const Zw = Qw && pw ? sw(Pw, Kw, hw, pw, Lw) : null;
                if (Qw && pw && !Zw) continue;
                const nw = Qw && Zw ? gw(ow, Kw, hw, Zw, Fw, uw, jw, !0) : ew(ow, Pw, Kw, hw, Fw, uw, jw, !0);
                if (nw && (ow = nw, ow.thinInstanceIndex = Ww, Fw)) return ow
              }
            }
          }
        } else {
          const ww = ew(ow, Pw, Kw, Ew, Fw, uw, jw);
          if (ww && (ow = ww, Fw)) return ow
        }
      }
      return ow || new pw.e
    }

    function Aw(ww, Pw, Uw, Fw) {
      if (!pw.e) return null;
      const uw = [],
        jw = !!(ww.activeCameras && ww.activeCameras.length > 1 && ww.cameraToUseForPointers !== ww.activeCamera),
        ow = ww.cameraToUseForPointers || ww.activeCamera,
        Lw = Kw.internalPickerForMesh || Zw,
        tw = Lw === Zw;
      for (let pw = 0; pw < ww.meshes.length; pw++) {
        const Kw = ww.meshes[pw];
        if (Uw) {
          if (!Uw(Kw, -1)) continue
        } else if (!Kw.isEnabled() || !Kw.isVisible || !Kw.Sy) continue;
        const ew = jw && Kw.isWorldMatrixCameraDependent(),
          Qw = Kw.computeWorldMatrix(ew, ow);
        if (Kw.hasThinInstances && Kw.DDw) {
          if (Lw(null, Pw, Kw, Qw, !0, !0, Fw)) {
            const {
              rawBoundingInfo: ww,
              intersectionThreshold: jw
            } = nw(Kw), pw = Kw._thinInstanceDataStorage.matrixData;
            if (pw) {
              const ow = Dw.m.Matrix[0],
                ew = Dw.m.Matrix[1],
                hw = Math.min(Kw.jDw, pw.length >> 4);
              for (let Ew = 0; Ew < hw; Ew++) {
                if (Uw && !Uw(Kw, Ew)) continue;
                Dw.d.FromArrayToRef(pw, Ew << 4, ow), ow.multiplyToRef(Qw, ew);
                const hw = tw && ww ? sw(Pw, Kw, ew, ww, jw) : null;
                if (tw && ww && !hw) continue;
                const Zw = tw && hw ? gw(null, Kw, ew, hw, !1, !1, Fw, !0) : Lw(null, Pw, Kw, ew, !1, !1, Fw, !0);
                Zw && (Zw.thinInstanceIndex = Ew, uw.push(Zw))
              }
            }
          }
        } else {
          const ww = Lw(null, Pw, Kw, Qw, !1, !1, Fw);
          ww && uw.push(ww)
        }
      }
      return uw
    }

    function lw(ww, Pw, Uw, Fw, uw, jw) {
      if (!pw.e) return null;
      const ow = aw(ww, (Fw => (ww._tempPickingRay || (ww._tempPickingRay = tw.Zero()), Qw(ww, Pw, Uw, Fw, ww._tempPickingRay, jw || null), ww._tempPickingRay)), Fw, uw, !0);
      return ow && (ow.ray = ew(ww, Pw, Uw, Dw.d.Identity(), jw || null)), ow
    }

    function dw(ww, Pw, Uw, Fw, uw, jw, pw) {
      const ow = aw(ww, ((Fw, Dw) => (ww._tempPickingRay || (ww._tempPickingRay = tw.Zero()), Qw(ww, Pw, Uw, Fw, ww._tempPickingRay, jw || null, !1, Dw), ww._tempPickingRay)), Fw, uw, !1, pw);
      return ow && (ow.ray = ew(ww, Pw, Uw, Dw.d.Identity(), jw || null)), ow
    }

    function Hw(ww, Pw, Uw, Fw, uw) {
      const jw = aw(ww, (Uw => (ww._pickWithRayInverseMatrix || (ww._pickWithRayInverseMatrix = Dw.d.Identity()), Uw.invertToRef(ww._pickWithRayInverseMatrix), ww._cachedRayForTransform || (ww._cachedRayForTransform = tw.Zero()), tw.TransformToRef(Pw, ww._pickWithRayInverseMatrix, ww._cachedRayForTransform), ww._cachedRayForTransform)), Uw, Fw, !1, uw);
      return jw && (jw.ray = Pw), jw
    }

    function qw(ww, Pw, Uw, Fw, Dw, uw) {
      return Aw(ww, (Fw => ew(ww, Pw, Uw, Fw, Dw || null)), Fw, uw)
    }

    function Mw(ww, Pw, Uw, Fw) {
      return Aw(ww, (Uw => (ww._pickWithRayInverseMatrix || (ww._pickWithRayInverseMatrix = Dw.d.Identity()), Uw.invertToRef(ww._pickWithRayInverseMatrix), ww._cachedRayForTransform || (ww._cachedRayForTransform = tw.Zero()), tw.TransformToRef(Pw, ww._pickWithRayInverseMatrix, ww._cachedRayForTransform), ww._cachedRayForTransform)), Uw, Fw)
    }

    function mw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        Fw = arguments.length > 3 ? arguments[3] : void 0,
        uw = arguments.length > 4 ? arguments[4] : void 0;
      Fw || (Fw = ww.getWorldMatrix()), Pw.length = Uw, uw ? Pw.origin.cV(uw) : Pw.origin.cV(ww.position);
      const jw = Dw.m.FY[2];
      jw.set(0, 0, ww._scene.useRightHandedSystem ? -1 : 1);
      const pw = Dw.m.FY[3];
      return Dw.o.TransformNormalToRef(jw, Fw, pw), Dw.o.NormalizeToRef(pw, Pw.direction), Pw
    }

    function fw(ww, Pw) {
      Pw && (Pw.prototype.getForwardRay = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Pw = arguments.length > 1 ? arguments[1] : void 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        return mw(this, new tw(Dw.o.Zero(), Dw.o.Zero(), ww), ww, Pw, Uw)
      }, Pw.prototype.getForwardRayToRef = function(ww) {
        return mw(this, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ww && (Lw.d._IsPickingAvailable = !0, ww.prototype.createPickingRay = function(ww, Pw, Uw, Fw) {
        return ew(this, ww, Pw, Uw, Fw, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    tw._TmpVector3 = (0, uw.e)(6, Dw.o.Zero), tw._RayDistant = tw.Zero(), tw._Smallnum = 1e-8, tw._Rayl = 1e9
  },
  66109: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw.z
    });
    var Fw = Uw(43197),
      Dw = Uw(43340),
      uw = Uw(66117);
    let jw = !1;
    jw || (jw = !0, (0, uw.c)(Fw.f, Dw.c), Fw.f.prototype.createPickingRayToRef = function(ww, Pw, Uw, Fw, Dw) {
      let jw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, uw.k)(this, ww, Pw, Uw, Fw, Dw, jw, pw)
    }, Fw.f.prototype.createPickingRayInCameraSpace = function(ww, Pw, Uw) {
      return (0, uw.h)(this, ww, Pw, Uw)
    }, Fw.f.prototype.createPickingRayInCameraSpaceToRef = function(ww, Pw, Uw, Fw) {
      return (0, uw.d)(this, ww, Pw, Uw, Fw)
    }, Fw.f.prototype.pickWithBoundingInfo = function(ww, Pw, Uw, Fw, Dw) {
      return (0, uw.t)(this, ww, Pw, Uw, Fw, Dw)
    }, Fw.f.prototype.LQ = function(ww, Pw, Uw, Fw, Dw, jw) {
      let pw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, uw.y)(this, ww, Pw, Uw, Fw, Dw, jw, pw)
    }, Fw.f.prototype.pickWithRay = function(ww, Pw, Uw, Fw) {
      return (0, uw.v)(this, ww, Pw, Uw, Fw)
    }, Fw.f.prototype.multiPick = function(ww, Pw, Uw, Fw, Dw) {
      return (0, uw.q)(this, ww, Pw, Uw, Fw, Dw)
    }, Fw.f.prototype.multiPickWithRay = function(ww, Pw, Uw) {
      return (0, uw.n)(this, ww, Pw, Uw)
    })
  },
  66165: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    class Fw {}
    Fw.AUTOSAMPLERSUFFIX = "Sampler", Fw.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Fw.ALPHA_DISABLE = 0, Fw.ALPHA_ADD = 1, Fw.ALPHA_COMBINE = 2, Fw.ALPHA_SUBTRACT = 3, Fw.ALPHA_MULTIPLY = 4, Fw.ALPHA_MAXIMIZED = 5, Fw.ALPHA_ONEONE = 6, Fw.ALPHA_PREMULTIPLIED = 7, Fw.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Fw.ALPHA_INTERPOLATE = 9, Fw.ALPHA_SCREENMODE = 10, Fw.ALPHA_ONEONE_ONEONE = 11, Fw.ALPHA_ALPHATOCOLOR = 12, Fw.ALPHA_REVERSEONEMINUS = 13, Fw.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Fw.ALPHA_ONEONE_ONEZERO = 15, Fw.ALPHA_EXCLUSION = 16, Fw.ALPHA_LAYER_ACCUMULATE = 17, Fw.ALPHA_MIN = 18, Fw.ALPHA_MAX = 19, Fw.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Fw.ALPHA_REPLACE_COLOR = 21, Fw.ALPHA_EQUATION_ADD = 0, Fw.ALPHA_EQUATION_SUBSTRACT = 1, Fw.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Fw.ALPHA_EQUATION_MAX = 3, Fw.ALPHA_EQUATION_MIN = 4, Fw.ALPHA_EQUATION_DARKEN = 5, Fw.DELAYLOADSTATE_NONE = 0, Fw.DELAYLOADSTATE_LOADED = 1, Fw.DELAYLOADSTATE_LOADING = 2, Fw.DELAYLOADSTATE_NOTLOADED = 4, Fw.NEVER = 512, Fw.ALWAYS = 519, Fw.LESS = 513, Fw.EQUAL = 514, Fw.LEQUAL = 515, Fw.GREATER = 516, Fw.GEQUAL = 518, Fw.NOTEQUAL = 517, Fw.KEEP = 7680, Fw.ZERO = 0, Fw.REPLACE = 7681, Fw.INCR = 7682, Fw.DECR = 7683, Fw.INVERT = 5386, Fw.INCR_WRAP = 34055, Fw.DECR_WRAP = 34056, Fw.TEXTURE_CLAMP_ADDRESSMODE = 0, Fw.TEXTURE_WRAP_ADDRESSMODE = 1, Fw.TEXTURE_MIRROR_ADDRESSMODE = 2, Fw.TEXTURE_REPETITION_NONE = 0, Fw.TEXTURE_REPETITION_NOISE_BLEND = 1, Fw.TEXTURE_REPETITION_HEX_TILING = 2, Fw.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Fw.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Fw.TEXTURE_CREATIONFLAG_STORAGE = 1, Fw.TEXTUREFORMAT_ALPHA = 0, Fw.TEXTUREFORMAT_LUMINANCE = 1, Fw.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Fw.TEXTUREFORMAT_RGB = 4, Fw.TEXTUREFORMAT_RGBA = 5, Fw.TEXTUREFORMAT_RED = 6, Fw.TEXTUREFORMAT_R = 6, Fw.TEXTUREFORMAT_R16_UNORM = 33322, Fw.TEXTUREFORMAT_RG16_UNORM = 33324, Fw.TEXTUREFORMAT_RGB16_UNORM = 32852, Fw.TEXTUREFORMAT_RGBA16_UNORM = 32859, Fw.TEXTUREFORMAT_R16_SNORM = 36760, Fw.TEXTUREFORMAT_RG16_SNORM = 36761, Fw.TEXTUREFORMAT_RGB16_SNORM = 36762, Fw.TEXTUREFORMAT_RGBA16_SNORM = 36763, Fw.TEXTUREFORMAT_RG = 7, Fw.TEXTUREFORMAT_RED_INTEGER = 8, Fw.TEXTUREFORMAT_R_INTEGER = 8, Fw.TEXTUREFORMAT_RG_INTEGER = 9, Fw.TEXTUREFORMAT_RGB_INTEGER = 10, Fw.TEXTUREFORMAT_RGBA_INTEGER = 11, Fw.TEXTUREFORMAT_BGRA = 12, Fw.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Fw.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Fw.TEXTUREFORMAT_DEPTH16 = 15, Fw.TEXTUREFORMAT_DEPTH24 = 16, Fw.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Fw.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Fw.TEXTUREFORMAT_STENCIL8 = 19, Fw.TEXTUREFORMAT_UNDEFINED = 4294967295, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Fw.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Fw.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Fw.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Fw.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Fw.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Fw.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Fw.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Fw.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Fw.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Fw.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Fw.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Fw.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Fw.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Fw.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Fw.TEXTURETYPE_UNSIGNED_BYTE = 0, Fw.TEXTURETYPE_UNSIGNED_INT = 0, Fw.TEXTURETYPE_FLOAT = 1, Fw.TEXTURETYPE_HALF_FLOAT = 2, Fw.TEXTURETYPE_BYTE = 3, Fw.TEXTURETYPE_SHORT = 4, Fw.TEXTURETYPE_UNSIGNED_SHORT = 5, Fw.TEXTURETYPE_INT = 6, Fw.TEXTURETYPE_UNSIGNED_INTEGER = 7, Fw.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Fw.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Fw.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Fw.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Fw.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Fw.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Fw.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Fw.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Fw.TEXTURETYPE_UNDEFINED = 16, Fw.TEXTURE_2D = 3553, Fw.TEXTURE_2D_ARRAY = 35866, Fw.TEXTURE_CUBE_MAP = 34067, Fw.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Fw.TEXTURE_3D = 32879, Fw.TEXTURE_NEAREST_SAMPLINGMODE = 1, Fw.TEXTURE_NEAREST_NEAREST = 1, Fw.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Fw.TEXTURE_LINEAR_LINEAR = 2, Fw.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Fw.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Fw.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Fw.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Fw.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Fw.TEXTURE_NEAREST_LINEAR = 7, Fw.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Fw.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Fw.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Fw.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Fw.TEXTURE_LINEAR_NEAREST = 12, Fw.TEXTURE_EXPLICIT_MODE = 0, Fw.TEXTURE_SPHERICAL_MODE = 1, Fw.TEXTURE_PLANAR_MODE = 2, Fw.TEXTURE_CUBIC_MODE = 3, Fw.TEXTURE_PROJECTION_MODE = 4, Fw.TEXTURE_SKYBOX_MODE = 5, Fw.TEXTURE_INVCUBIC_MODE = 6, Fw.TEXTURE_EQUIRECTANGULAR_MODE = 7, Fw.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Fw.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Fw.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Fw.TEXTURE_FILTERING_QUALITY_HIGH = 64, Fw.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Fw.TEXTURE_FILTERING_QUALITY_LOW = 8, Fw.SCALEMODE_FLOOR = 1, Fw.SCALEMODE_NEAREST = 2, Fw.SCALEMODE_CEILING = 3, Fw.MATERIAL_TextureDirtyFlag = 1, Fw.MATERIAL_LightDirtyFlag = 2, Fw.MATERIAL_FresnelDirtyFlag = 4, Fw.MATERIAL_AttributesDirtyFlag = 8, Fw.MATERIAL_MiscDirtyFlag = 16, Fw.MATERIAL_PrePassDirtyFlag = 32, Fw.MATERIAL_ImageProcessingDirtyFlag = 64, Fw.MATERIAL_AllDirtyFlag = 127, Fw.MATERIAL_TriangleFillMode = 0, Fw.MATERIAL_WireFrameFillMode = 1, Fw.MATERIAL_PointFillMode = 2, Fw.MATERIAL_PointListDrawMode = 3, Fw.MATERIAL_LineListDrawMode = 4, Fw.MATERIAL_LineLoopDrawMode = 5, Fw.MATERIAL_LineStripDrawMode = 6, Fw.MATERIAL_TriangleStripDrawMode = 7, Fw.MATERIAL_TriangleFanDrawMode = 8, Fw.MATERIAL_ClockWiseSideOrientation = 0, Fw.MATERIAL_CounterClockWiseSideOrientation = 1, Fw.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Fw.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Fw.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Fw.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Fw.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Fw.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Fw.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Fw.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Fw.ACTION_NothingTrigger = 0, Fw.ACTION_OnPickTrigger = 1, Fw.ACTION_OnLeftPickTrigger = 2, Fw.ACTION_OnRightPickTrigger = 3, Fw.ACTION_OnCenterPickTrigger = 4, Fw.ACTION_OnPickDownTrigger = 5, Fw.ACTION_OnDoublePickTrigger = 6, Fw.ACTION_OnPickUpTrigger = 7, Fw.ACTION_OnPickOutTrigger = 16, Fw.ACTION_OnLongPressTrigger = 8, Fw.ACTION_OnPointerOverTrigger = 9, Fw.ACTION_OnPointerOutTrigger = 10, Fw.ACTION_OnEveryFrameTrigger = 11, Fw.ACTION_OnIntersectionEnterTrigger = 12, Fw.ACTION_OnIntersectionExitTrigger = 13, Fw.ACTION_OnKeyDownTrigger = 14, Fw.ACTION_OnKeyUpTrigger = 15, Fw.PARTICLES_BILLBOARDMODE_Y = 2, Fw.PARTICLES_BILLBOARDMODE_ALL = 7, Fw.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Fw.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Fw.MESHES_CULLINGSTRATEGY_STANDARD = 0, Fw.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Fw.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Fw.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Fw.SCENELOADER_NO_LOGGING = 0, Fw.SCENELOADER_MINIMAL_LOGGING = 1, Fw.SCENELOADER_SUMMARY_LOGGING = 2, Fw.SCENELOADER_DETAILED_LOGGING = 3, Fw.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Fw.PREPASS_POSITION_TEXTURE_TYPE = 1, Fw.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Fw.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Fw.PREPASS_COLOR_TEXTURE_TYPE = 4, Fw.PREPASS_DEPTH_TEXTURE_TYPE = 5, Fw.PREPASS_NORMAL_TEXTURE_TYPE = 6, Fw.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Fw.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Fw.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Fw.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Fw.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Fw.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Fw.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Fw.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Fw.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Fw.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Fw.BUFFER_CREATIONFLAG_READ = 1, Fw.BUFFER_CREATIONFLAG_WRITE = 2, Fw.BUFFER_CREATIONFLAG_READWRITE = 3, Fw.BUFFER_CREATIONFLAG_UNIFORM = 4, Fw.BUFFER_CREATIONFLAG_VERTEX = 8, Fw.BUFFER_CREATIONFLAG_INDEX = 16, Fw.BUFFER_CREATIONFLAG_STORAGE = 32, Fw.BUFFER_CREATIONFLAG_INDIRECT = 64, Fw.RENDERPASS_MAIN = 0, Fw.INPUT_ALT_KEY = 18, Fw.INPUT_CTRL_KEY = 17, Fw.INPUT_META_KEY1 = 91, Fw.INPUT_META_KEY2 = 92, Fw.INPUT_META_KEY3 = 93, Fw.INPUT_SHIFT_KEY = 16, Fw.SNAPSHOTRENDERING_STANDARD = 0, Fw.SNAPSHOTRENDERING_FAST = 1, Fw.PERSPECTIVE_CAMERA = 0, Fw.ORTHOGRAPHIC_CAMERA = 1, Fw.FOVMODE_VERTICAL_FIXED = 0, Fw.FOVMODE_HORIZONTAL_FIXED = 1, Fw.RIG_MODE_NONE = 0, Fw.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Fw.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Fw.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Fw.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Fw.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Fw.RIG_MODE_VR = 20, Fw.RIG_MODE_CUSTOM = 22, Fw.MAX_SUPPORTED_UV_SETS = 6, Fw.GL_ALPHA_EQUATION_ADD = 32774, Fw.GL_ALPHA_EQUATION_MIN = 32775, Fw.GL_ALPHA_EQUATION_MAX = 32776, Fw.GL_ALPHA_EQUATION_SUBTRACT = 32778, Fw.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Fw.GL_ALPHA_FUNCTION_SRC = 768, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Fw.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Fw.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Fw.GL_ALPHA_FUNCTION_DST_COLOR = 774, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Fw.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Fw.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Fw.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Fw.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Fw.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Fw.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Fw.SnippetUrl = "https://snippet.babylonjs.com", Fw.FOGMODE_NONE = 0, Fw.FOGMODE_EXP = 1, Fw.FOGMODE_EXP2 = 2, Fw.FOGMODE_LINEAR = 3, Fw.BYTE = 5120, Fw.UNSIGNED_BYTE = 5121, Fw.SHORT = 5122, Fw.UNSIGNED_SHORT = 5123, Fw.INT = 5124, Fw.UNSIGNED_INT = 5125, Fw.FLOAT = 5126, Fw.HALF_FLOAT = 5131, Fw.PositionKind = "position", Fw.NormalKind = "normal", Fw.TangentKind = "tangent", Fw.UVKind = "uv", Fw.UV2Kind = "uv2", Fw.UV3Kind = "uv3", Fw.UV4Kind = "uv4", Fw.UV5Kind = "uv5", Fw.UV6Kind = "uv6", Fw.ColorKind = "color", Fw.ColorInstanceKind = "instanceColor", Fw.MatricesIndicesKind = "matricesIndices", Fw.MatricesWeightsKind = "matricesWeights", Fw.MatricesIndicesExtraKind = "matricesIndicesExtra", Fw.MatricesWeightsExtraKind = "matricesWeightsExtra", Fw.ANIMATIONTYPE_FLOAT = 0, Fw.ANIMATIONTYPE_VECTOR3 = 1, Fw.ANIMATIONTYPE_QUATERNION = 2, Fw.ANIMATIONTYPE_MATRIX = 3, Fw.ANIMATIONTYPE_COLOR3 = 4, Fw.ANIMATIONTYPE_COLOR4 = 7, Fw.ANIMATIONTYPE_VECTOR2 = 5, Fw.ANIMATIONTYPE_SIZE = 6, Fw.ShadowMinZ = 0, Fw.ShadowMaxZ = 1e4, Fw.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Fw.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  66120: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => tw
    });
    var Fw = Uw(43112),
      Dw = Uw(43117),
      uw = Uw(43082),
      jw = Uw(43392),
      pw = Uw(43364);
    let ow = (() => {
      var ww;
      let Pw, Uw, ow, Lw, Kw = jw.c,
        tw = [];
      return ww = class extends Kw {
        constructor() {
          super(...arguments), this._position = (0, Fw.h)(this, tw), this._needProjectionMatrixCompute = !0, this._viewMatrix = uw.d.Identity(), this._projectionMatrix = uw.d.Identity()
        }
        _setPosition(ww) {
          this._position = ww
        }
        get position() {
          return this._position
        }
        set position(ww) {
          this._setPosition(ww)
        }
        _setDirection(ww) {
          this._direction = ww
        }
        get direction() {
          return this._direction
        }
        set direction(ww) {
          this._setDirection(ww)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(ww) {
          this._shadowMinZ = ww, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(ww) {
          this._shadowMaxZ = ww, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = uw.o.Zero()), uw.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = uw.o.Zero()), uw.o.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(ww) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(ww) {
          return this.direction = uw.o.Normalize(ww.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const ww = uw.o.Cross(this.direction, pw.d.Y),
            Pw = uw.o.Cross(ww, this.direction);
          return uw.o.RotationFromAxis(ww, Pw, this.direction)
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
          super._initCache(), this._cache.position = uw.o.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(ww) {
          return !ww && this.isSynchronized() ? (this._currentRenderId = this.K4().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.cV(this.position), this._worldMatrix || (this._worldMatrix = uw.d.Identity()), uw.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(ww) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : ww?.minZ || 0
        }
        getDepthMaxZ(ww) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ww?.maxZ || 1e4
        }
        setShadowProjectionMatrix(ww, Pw, Uw) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Pw, Uw, ww) : this._setDefaultShadowProjectionMatrix(ww, Pw, Uw), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(ww) {
          const Pw = uw.m.FY[0];
          let Uw = this.position;
          this.computeTransformedInformation() && (Uw = this.transformedPosition), uw.o.NormalizeToRef(this.getShadowDirection(ww), Pw), 1 === Math.abs(uw.o.Dot(Pw, uw.o.Up())) && (Pw.z = 1e-13);
          const Fw = uw.m.FY[1];
          return Uw.addToRef(Pw, Fw), uw.d.LookAtLHToRef(Uw, Fw, uw.o.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(ww, Pw) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, ww ?? this._viewMatrix, Pw ?? []), this._projectionMatrix
        }
      }, (() => {
        const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Kw[Symbol.metadata] ?? null) : void 0;
        Pw = [(0, Dw.A)()], Uw = [(0, Dw.A)()], ow = [(0, Dw.D)()], Lw = [(0, Dw.D)()], (0, Fw.g)(ww, null, Pw, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: ww => "position" in ww,
            get: ww => ww.position
          },
          metadata: uw
        }, null, tw), (0, Fw.g)(ww, null, Uw, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ww => "direction" in ww,
            get: ww => ww.direction
          },
          metadata: uw
        }, null, tw), (0, Fw.g)(ww, null, ow, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: ww => "shadowMinZ" in ww,
            get: ww => ww.shadowMinZ
          },
          metadata: uw
        }, null, tw), (0, Fw.g)(ww, null, Lw, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ww => "shadowMaxZ" in ww,
            get: ww => ww.shadowMaxZ
          },
          metadata: uw
        }, null, tw), uw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: uw
        })
      })(), ww
    })();
    var Lw = Uw(43349),
      Kw = Uw(43099);
    let tw = (() => {
        var ww;
        let Pw, Uw, pw, Lw, Kw, tw, ew, Qw, hw = ow,
          Ew = [],
          Zw = [],
          gw = [],
          Ww = [],
          nw = [],
          sw = [],
          aw = [],
          Aw = [],
          lw = [],
          dw = [],
          Hw = [],
          qw = [],
          Mw = [];
        return ww = class extends hw {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(ww) {
            this._shadowFrustumSize = ww, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(ww) {
            this._shadowOrthoScale = ww, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(ww) {
            this._orthoLeft = ww
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(ww) {
            this._orthoRight = ww
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(ww) {
            this._orthoTop = ww
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(ww) {
            this._orthoBottom = ww
          }
          constructor(ww, Pw, Uw, Dw) {
            super(ww, Uw, Dw), this._shadowFrustumSize = ((0, Fw.h)(this, Ew), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Fw.h)(this, Zw, !0), this.autoCalcShadowZBounds = ((0, Fw.h)(this, gw), (0, Fw.h)(this, Ww, !1)), this._orthoLeft = ((0, Fw.h)(this, nw), (0, Fw.h)(this, sw, Number.MAX_VALUE)), this._orthoRight = ((0, Fw.h)(this, aw), (0, Fw.h)(this, Aw, Number.MIN_VALUE)), this._orthoTop = ((0, Fw.h)(this, lw), (0, Fw.h)(this, dw, Number.MIN_VALUE)), this._orthoBottom = ((0, Fw.h)(this, Hw), (0, Fw.h)(this, qw, Number.MAX_VALUE)), (0, Fw.h)(this, Mw), this.position = Pw.scale(-1), this.direction = Pw
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return jw.c.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ww, Pw, Uw) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ww) : this._setDefaultAutoExtendShadowProjectionMatrix(ww, Pw, Uw)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ww) {
            const Pw = this.K4().activeCamera;
            uw.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Pw ? Pw.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Pw ? Pw.maxZ : 1e4, ww, this.K4().jW().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ww, Pw, Uw) {
            const Fw = this.K4().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ww = uw.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let Fw = Number.MAX_VALUE,
                Dw = -Number.MAX_VALUE;
              for (let jw = 0; jw < Uw.length; jw++) {
                const pw = Uw[jw];
                if (!pw) continue;
                const ow = pw.W4().boundingBox;
                for (let Uw = 0; Uw < ow.vectorsWorld.length; Uw++) uw.o.TransformCoordinatesToRef(ow.vectorsWorld[Uw], Pw, ww), ww.x < this._orthoLeft && (this._orthoLeft = ww.x), ww.y < this._orthoBottom && (this._orthoBottom = ww.y), ww.x > this._orthoRight && (this._orthoRight = ww.x), ww.y > this._orthoTop && (this._orthoTop = ww.y), this.autoCalcShadowZBounds && (ww.z < Fw && (Fw = ww.z), ww.z > Dw && (Dw = ww.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = Fw, this._shadowMaxZ = Dw)
            }
            const Dw = this._orthoRight - this._orthoLeft,
              jw = this._orthoTop - this._orthoBottom,
              pw = void 0 !== this.shadowMinZ ? this.shadowMinZ : Fw?.minZ || 0,
              ow = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Fw?.maxZ || 1e4,
              Lw = this.K4().jW().RV;
            uw.d.OrthoOffCenterLHToRef(this._orthoLeft - Dw * this.shadowOrthoScale, this._orthoRight + Dw * this.shadowOrthoScale, this._orthoBottom - jw * this.shadowOrthoScale, this._orthoTop + jw * this.shadowOrthoScale, Lw ? ow : pw, Lw ? pw : ow, ww, this.K4().jW().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ww, Pw) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Pw), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Pw), this)
          }
          transferToNodeMaterialEffect(ww, Pw) {
            return this.computeTransformedInformation() ? (ww.setFloat3(Pw, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ww.setFloat3(Pw, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ww) {
            const Pw = this._scene.jW();
            return !Pw.RV && Pw.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ww) {
            const Pw = this._scene.jW();
            return Pw.RV && Pw.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ww, Pw) {
            ww["DIRLIGHT" + Pw] = !0
          }
        }, (() => {
          const uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(hw[Symbol.metadata] ?? null) : void 0;
          Pw = [(0, Dw.D)()], Uw = [(0, Dw.D)()], pw = [(0, Dw.D)()], Lw = [(0, Dw.D)()], Kw = [(0, Dw.D)("orthoLeft")], tw = [(0, Dw.D)("orthoRight")], ew = [(0, Dw.D)("orthoTop")], Qw = [(0, Dw.D)("orthoBottom")], (0, Fw.g)(ww, null, Pw, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ww => "shadowFrustumSize" in ww,
              get: ww => ww.shadowFrustumSize
            },
            metadata: uw
          }, null, Ew), (0, Fw.g)(ww, null, Uw, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ww => "shadowOrthoScale" in ww,
              get: ww => ww.shadowOrthoScale
            },
            metadata: uw
          }, null, Ew), (0, Fw.g)(null, null, pw, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ww => "autoUpdateExtends" in ww,
              get: ww => ww.autoUpdateExtends,
              set: (ww, Pw) => {
                ww.autoUpdateExtends = Pw
              }
            },
            metadata: uw
          }, Zw, gw), (0, Fw.g)(null, null, Lw, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ww => "autoCalcShadowZBounds" in ww,
              get: ww => ww.autoCalcShadowZBounds,
              set: (ww, Pw) => {
                ww.autoCalcShadowZBounds = Pw
              }
            },
            metadata: uw
          }, Ww, nw), (0, Fw.g)(null, null, Kw, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ww => "_orthoLeft" in ww,
              get: ww => ww._orthoLeft,
              set: (ww, Pw) => {
                ww._orthoLeft = Pw
              }
            },
            metadata: uw
          }, sw, aw), (0, Fw.g)(null, null, tw, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ww => "_orthoRight" in ww,
              get: ww => ww._orthoRight,
              set: (ww, Pw) => {
                ww._orthoRight = Pw
              }
            },
            metadata: uw
          }, Aw, lw), (0, Fw.g)(null, null, ew, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ww => "_orthoTop" in ww,
              get: ww => ww._orthoTop,
              set: (ww, Pw) => {
                ww._orthoTop = Pw
              }
            },
            metadata: uw
          }, dw, Hw), (0, Fw.g)(null, null, Qw, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ww => "_orthoBottom" in ww,
              get: ww => ww._orthoBottom,
              set: (ww, Pw) => {
                ww._orthoBottom = Pw
              }
            },
            metadata: uw
          }, qw, Mw), uw && Object.defineProperty(ww, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: uw
          })
        })(), ww
      })(),
      ew = !1;
    ew || (ew = !0, Lw.d.AddNodeConstructor("Light_Type_1", ((ww, Pw) => () => new tw(ww, uw.o.Zero(), Pw))), (0, Kw.e)("BABYLON.DirectionalLight", tw))
  },
  66151: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(45610);
    class Dw extends Fw.f {
      constructor(ww, Pw, Uw, Dw, uw) {
        let jw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          pw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          ow = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          Lw = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Kw = arguments.length > 9 ? arguments[9] : void 0,
          tw = arguments.length > 10 ? arguments[10] : void 0,
          ew = arguments.length > 11 ? arguments[11] : void 0,
          Qw = arguments.length > 12 ? arguments[12] : void 0;
        super(null, uw, !jw, pw, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Kw), this.format = Dw, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== Lw || (ow = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== Lw || (ow = 1), this._texture = this._engine.createRawTexture(ww, Pw, Uw, Dw, jw, pw, ow, null, Lw, Kw ?? 0, tw ?? !1, Qw), this.wrapU = Fw.f.CLAMP_ADDRESSMODE, this.wrapV = Fw.f.CLAMP_ADDRESSMODE, this._waitingForData = !!ew && !ww)
      }
      update(ww) {
        this.updateMipLevel(ww, 0)
      }
      updateMipLevel(ww, Pw) {
        this._getEngine().updateRawTexture(this._texture, ww, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Pw), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const ww = new Dw(null, this.getSize().width, this.getSize().height, this.format, this.K4(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return ww._texture = this._texture, this._texture.incrementReferences(), ww
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(ww, Pw, Uw, Fw) {
        return new Dw(ww, Pw, Uw, 1, Fw, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(ww, Pw, Uw, Fw) {
        return new Dw(ww, Pw, Uw, 2, Fw, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(ww, Pw, Uw, Fw) {
        return new Dw(ww, Pw, Uw, 0, Fw, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(ww, Pw, Uw, Fw) {
        return new Dw(ww, Pw, Uw, 4, Fw, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(ww, Pw, Uw, Fw) {
        return new Dw(ww, Pw, Uw, 5, Fw, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(ww, Pw, Uw, Fw) {
        return new Dw(ww, Pw, Uw, 5, Fw, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(ww, Pw, Uw, uw) {
        let jw = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ow = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Fw.f.TRILINEAR_SAMPLINGMODE;
        return new Dw(ww, Pw, Uw, 6, uw, jw, pw, ow, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(ww, Pw, Uw, uw) {
        let jw = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ow = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Fw.f.TRILINEAR_SAMPLINGMODE;
        return new Dw(ww, Pw, Uw, 6, uw, jw, pw, ow, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  66186: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw.d
    });
    var Fw = Uw(43555);
    (0, Fw.h)()
  },
  66129: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw.d
    });
    var Fw = Uw(43568);
    (0, Fw.e)()
  },
  66145: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      e: () => uw,
      i: () => jw,
      l: () => pw
    });
    var Fw = Uw(43146);
    class Dw {
      constructor(ww, Pw, Uw) {
        this.gradient = ww, this.color1 = Pw, this.color2 = Uw
      }
      getColorToRef(ww) {
        this.color2 ? Fw.h.LerpToRef(this.color1, this.color2, Math.random(), ww) : ww.cV(this.color1)
      }
    }
    class uw {
      constructor(ww, Pw) {
        this.gradient = ww, this.color = Pw
      }
    }
    class jw {
      constructor(ww, Pw, Uw) {
        this.gradient = ww, this.factor1 = Pw, this.factor2 = Uw
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class pw {
      static GetCurrentGradient(ww, Pw, Uw) {
        if (Pw[0].gradient > ww) return void Uw(Pw[0], Pw[0], 1);
        for (let Dw = 0; Dw < Pw.length - 1; Dw++) {
          const Fw = Pw[Dw],
            uw = Pw[Dw + 1];
          if (ww >= Fw.gradient && ww <= uw.gradient) {
            return void Uw(Fw, uw, (ww - Fw.gradient) / (uw.gradient - Fw.gradient))
          }
        }
        const Fw = Pw.length - 1;
        Uw(Pw[Fw], Pw[Fw], 1)
      }
    }
  },
  66158: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(43082),
      Dw = Uw(43094),
      uw = Uw(43212);
    class jw {
      constructor() {
        this.direction1 = new Fw.o(0, 1, 0), this.direction2 = new Fw.o(0, 1, 0), this.minEmitBox = new Fw.o(-.5, -.5, -.5), this.maxEmitBox = new Fw.o(.5, .5, .5)
      }
      startDirectionFunction(ww, Pw, Uw, uw) {
        const jw = (0, Dw.x)(this.direction1.x, this.direction2.x),
          pw = (0, Dw.x)(this.direction1.y, this.direction2.y),
          ow = (0, Dw.x)(this.direction1.z, this.direction2.z);
        if (uw) return Pw.x = jw, Pw.y = pw, void(Pw.z = ow);
        Fw.o.TransformNormalFromFloatsToRef(jw, pw, ow, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, uw) {
        const jw = (0, Dw.x)(this.minEmitBox.x, this.maxEmitBox.x),
          pw = (0, Dw.x)(this.minEmitBox.y, this.maxEmitBox.y),
          ow = (0, Dw.x)(this.minEmitBox.z, this.maxEmitBox.z);
        if (uw) return Pw.x = jw, Pw.y = pw, void(Pw.z = ow);
        Fw.o.TransformCoordinatesFromFloatsToRef(jw, pw, ow, ww, Pw)
      }
      clone() {
        const ww = new jw;
        return uw.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setVector3("direction1", this.direction1), ww.setVector3("direction2", this.direction2), ww.setVector3("minEmitBox", this.minEmitBox), ww.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ww) {
        ww.addUniform("direction1", 3), ww.addUniform("direction2", 3), ww.addUniform("minEmitBox", 3), ww.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.direction1 = this.direction1.sUw(), ww.direction2 = this.direction2.sUw(), ww.minEmitBox = this.minEmitBox.sUw(), ww.maxEmitBox = this.maxEmitBox.sUw(), ww
      }
      parse(ww) {
        Fw.o.FromArrayToRef(ww.direction1, 0, this.direction1), Fw.o.FromArrayToRef(ww.direction2, 0, this.direction2), Fw.o.FromArrayToRef(ww.minEmitBox, 0, this.minEmitBox), Fw.o.FromArrayToRef(ww.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  66136: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => VP
    });
    var Fw = Uw(66145),
      Dw = Uw(42913),
      uw = Uw(43082),
      jw = Uw(43259),
      pw = Uw(66151),
      ow = Uw(42917),
      Lw = Uw(43400),
      Kw = Uw(43146),
      tw = Uw(66158),
      ew = Uw(43212),
      Qw = Uw(43094);
    class hw {
      constructor() {
        this.direction1 = new uw.o(0, 1, 0), this.direction2 = new uw.o(0, 1, 0)
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = (0, Qw.x)(this.direction1.x, this.direction2.x),
          jw = (0, Qw.x)(this.direction1.y, this.direction2.y),
          pw = (0, Qw.x)(this.direction1.z, this.direction2.z);
        Fw ? Pw.dUw(Dw, jw, pw) : uw.o.TransformNormalFromFloatsToRef(Dw, jw, pw, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, Fw) {
        Fw ? Pw.dUw(0, 0, 0) : uw.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, ww, Pw)
      }
      clone() {
        const ww = new hw;
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setVector3("direction1", this.direction1), ww.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ww) {
        ww.addUniform("direction1", 3), ww.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.direction1 = this.direction1.sUw(), ww.direction2 = this.direction2.sUw(), ww
      }
      parse(ww) {
        uw.o.FromArrayToRef(ww.direction1, 0, this.direction1), uw.o.FromArrayToRef(ww.direction2, 0, this.direction2)
      }
    }
    class Ew {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ww, this.radiusRange = Pw, this.directionRandomizer = Uw
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = Uw.position.subtract(ww.getTranslation()).normalize(),
          jw = (0, Qw.x)(0, this.directionRandomizer),
          pw = (0, Qw.x)(0, this.directionRandomizer),
          ow = (0, Qw.x)(0, this.directionRandomizer);
        Dw.x += jw, Dw.y += pw, Dw.z += ow, Dw.normalize(), Fw ? Pw.cV(Dw) : uw.o.TransformNormalFromFloatsToRef(Dw.x, Dw.y, Dw.z, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, Fw) {
        const Dw = this.radius - (0, Qw.x)(0, this.radius * this.radiusRange),
          jw = (0, Qw.x)(0, 1),
          pw = (0, Qw.x)(0, 2 * Math.PI),
          ow = Math.acos(2 * jw - 1),
          Lw = Dw * Math.cos(pw) * Math.sin(ow),
          Kw = Dw * Math.cos(ow),
          tw = Dw * Math.sin(pw) * Math.sin(ow);
        Fw ? Pw.dUw(Lw, Math.abs(Kw), tw) : uw.o.TransformCoordinatesFromFloatsToRef(Lw, Math.abs(Kw), tw, ww, Pw)
      }
      clone() {
        const ww = new Ew(this.radius, this.directionRandomizer);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setFloat("radius", this.radius), ww.setFloat("radiusRange", this.radiusRange), ww.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ww) {
        ww.addUniform("radius", 1), ww.addUniform("radiusRange", 1), ww.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.radius = this.radius, ww.radiusRange = this.radiusRange, ww.directionRandomizer = this.directionRandomizer, ww
      }
      parse(ww) {
        this.radius = ww.radius, this.radiusRange = ww.radiusRange, this.directionRandomizer = ww.directionRandomizer
      }
    }
    class Zw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ww, this.radiusRange = Pw, this.directionRandomizer = Uw
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = Uw.position.subtract(ww.getTranslation()).normalize(),
          jw = (0, Qw.x)(0, this.directionRandomizer),
          pw = (0, Qw.x)(0, this.directionRandomizer),
          ow = (0, Qw.x)(0, this.directionRandomizer);
        Dw.x += jw, Dw.y += pw, Dw.z += ow, Dw.normalize(), Fw ? Pw.cV(Dw) : uw.o.TransformNormalFromFloatsToRef(Dw.x, Dw.y, Dw.z, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, Fw) {
        const Dw = this.radius - (0, Qw.x)(0, this.radius * this.radiusRange),
          jw = (0, Qw.x)(0, 1),
          pw = (0, Qw.x)(0, 2 * Math.PI),
          ow = Math.acos(2 * jw - 1),
          Lw = Dw * Math.cos(pw) * Math.sin(ow),
          Kw = Dw * Math.cos(ow),
          tw = Dw * Math.sin(pw) * Math.sin(ow);
        Fw ? Pw.dUw(Lw, Kw, tw) : uw.o.TransformCoordinatesFromFloatsToRef(Lw, Kw, tw, ww, Pw)
      }
      clone() {
        const ww = new Zw(this.radius, this.directionRandomizer);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setFloat("radius", this.radius), ww.setFloat("radiusRange", this.radiusRange), ww.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ww) {
        ww.addUniform("radius", 1), ww.addUniform("radiusRange", 1), ww.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.radius = this.radius, ww.radiusRange = this.radiusRange, ww.directionRandomizer = this.directionRandomizer, ww
      }
      parse(ww) {
        this.radius = ww.radius, this.radiusRange = ww.radiusRange, this.directionRandomizer = ww.directionRandomizer
      }
    }
    class gw extends Zw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new uw.o(0, 1, 0),
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uw.o(0, 1, 0);
        super(ww), this.direction1 = Pw, this.direction2 = Uw
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = (0, Qw.x)(this.direction1.x, this.direction2.x),
          jw = (0, Qw.x)(this.direction1.y, this.direction2.y),
          pw = (0, Qw.x)(this.direction1.z, this.direction2.z);
        Fw ? Pw.dUw(Dw, jw, pw) : uw.o.TransformNormalFromFloatsToRef(Dw, jw, pw, ww, Pw)
      }
      clone() {
        const ww = new gw(this.radius, this.direction1, this.direction2);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setFloat("radius", this.radius), ww.setFloat("radiusRange", this.radiusRange), ww.setVector3("direction1", this.direction1), ww.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ww) {
        ww.addUniform("radius", 1), ww.addUniform("radiusRange", 1), ww.addUniform("direction1", 3), ww.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const ww = super.serialize();
        return ww.direction1 = this.direction1.sUw(), ww.direction2 = this.direction2.sUw(), ww
      }
      parse(ww) {
        super.parse(ww), uw.o.FromArrayToRef(ww.direction1, 0, this.direction1), uw.o.FromArrayToRef(ww.direction2, 0, this.direction2)
      }
    }
    class Ww {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ww, this.height = Pw, this.radiusRange = Uw, this.directionRandomizer = Fw, this._tempVector = uw.o.Zero()
      }
      startDirectionFunction(ww, Pw, Uw, Fw, Dw) {
        Uw.position.subtractToRef(ww.getTranslation(), this._tempVector), this._tempVector.normalize(), uw.o.TransformNormalToRef(this._tempVector, Dw, this._tempVector);
        const jw = (0, Qw.x)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let pw = Math.atan2(this._tempVector.x, this._tempVector.z);
        pw += (0, Qw.x)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = jw, this._tempVector.x = Math.sin(pw), this._tempVector.z = Math.cos(pw), this._tempVector.normalize(), Fw ? Pw.cV(this._tempVector) : uw.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, Fw) {
        const Dw = (0, Qw.x)(-this.height / 2, this.height / 2),
          jw = (0, Qw.x)(0, 2 * Math.PI),
          pw = (0, Qw.x)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          ow = Math.sqrt(pw) * this.radius,
          Lw = ow * Math.cos(jw),
          Kw = ow * Math.sin(jw);
        Fw ? Pw.dUw(Lw, Dw, Kw) : uw.o.TransformCoordinatesFromFloatsToRef(Lw, Dw, Kw, ww, Pw)
      }
      clone() {
        const ww = new Ww(this.radius, this.directionRandomizer);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setFloat("radius", this.radius), ww.setFloat("height", this.height), ww.setFloat("radiusRange", this.radiusRange), ww.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ww) {
        ww.addUniform("radius", 1), ww.addUniform("height", 1), ww.addUniform("radiusRange", 1), ww.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.radius = this.radius, ww.height = this.height, ww.radiusRange = this.radiusRange, ww.directionRandomizer = this.directionRandomizer, ww
      }
      parse(ww) {
        this.radius = ww.radius, this.height = ww.height, this.radiusRange = ww.radiusRange, this.directionRandomizer = ww.directionRandomizer
      }
    }
    class nw extends Ww {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uw.o(0, 1, 0),
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new uw.o(0, 1, 0);
        super(ww, Pw, Uw), this.direction1 = Fw, this.direction2 = Dw
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = (0, Qw.x)(this.direction1.x, this.direction2.x),
          jw = (0, Qw.x)(this.direction1.y, this.direction2.y),
          pw = (0, Qw.x)(this.direction1.z, this.direction2.z);
        Fw ? Pw.dUw(Dw, jw, pw) : uw.o.TransformNormalFromFloatsToRef(Dw, jw, pw, ww, Pw)
      }
      clone() {
        const ww = new nw(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setFloat("radius", this.radius), ww.setFloat("height", this.height), ww.setFloat("radiusRange", this.radiusRange), ww.setVector3("direction1", this.direction1), ww.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ww) {
        ww.addUniform("radius", 1), ww.addUniform("height", 1), ww.addUniform("radiusRange", 1), ww.addUniform("direction1", 3), ww.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ww = super.serialize();
        return ww.direction1 = this.direction1.sUw(), ww.direction2 = this.direction2.sUw(), ww
      }
      parse(ww) {
        super.parse(ww), uw.o.FromArrayToRef(ww.direction1, 0, this.direction1), uw.o.FromArrayToRef(ww.direction2, 0, this.direction2)
      }
    }
    class sw {
      get radius() {
        return this._radius
      }
      set radius(ww) {
        this._radius = ww, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(ww) {
        this._angle = ww, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = Uw, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Pw, this.radius = ww
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = Uw.position.subtract(ww.getTranslation()).normalize(),
          jw = (0, Qw.x)(0, this.directionRandomizer),
          pw = (0, Qw.x)(0, this.directionRandomizer),
          ow = (0, Qw.x)(0, this.directionRandomizer);
        Dw.x += jw, Dw.y += pw, Dw.z += ow, Dw.normalize(), Fw ? Pw.cV(Dw) : uw.o.TransformNormalFromFloatsToRef(Dw.x, Dw.y, Dw.z, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, Fw) {
        const Dw = (0, Qw.x)(0, 2 * Math.PI);
        let jw;
        this.emitFromSpawnPointOnly ? jw = 1e-4 : (jw = (0, Qw.x)(0, this.heightRange), jw = 1 - jw * jw);
        let pw = this._radius - (0, Qw.x)(0, this._radius * this.radiusRange);
        pw *= jw;
        const ow = pw * Math.sin(Dw),
          Lw = pw * Math.cos(Dw),
          Kw = jw * this._height;
        if (Fw) return Pw.x = ow, Pw.y = Kw, void(Pw.z = Lw);
        uw.o.TransformCoordinatesFromFloatsToRef(ow, Kw, Lw, ww, Pw)
      }
      clone() {
        const ww = new sw(this._radius, this._angle, this.directionRandomizer);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setFloat2("radius", this._radius, this.radiusRange), ww.setFloat("coneAngle", this._angle), ww.setFloat2("height", this._height, this.heightRange), ww.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ww) {
        ww.addUniform("radius", 2), ww.addUniform("coneAngle", 1), ww.addUniform("height", 2), ww.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let ww = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (ww += "\n#define CONEEMITTERSPAWNPOINT"), ww
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.radius = this._radius, ww.angle = this._angle, ww.directionRandomizer = this.directionRandomizer, ww.radiusRange = this.radiusRange, ww.heightRange = this.heightRange, ww.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, ww
      }
      parse(ww) {
        this.radius = ww.radius, this.angle = ww.angle, this.directionRandomizer = ww.directionRandomizer, this.radiusRange = void 0 !== ww.radiusRange ? ww.radiusRange : 1, this.heightRange = void 0 !== ww.heightRange ? ww.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== ww.emitFromSpawnPointOnly && ww.emitFromSpawnPointOnly
      }
    }
    class aw extends sw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uw.o(0, 1, 0),
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uw.o(0, 1, 0);
        super(ww, Pw), this.direction1 = Uw, this.direction2 = Fw
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = (0, Qw.x)(this.direction1.x, this.direction2.x),
          jw = (0, Qw.x)(this.direction1.y, this.direction2.y),
          pw = (0, Qw.x)(this.direction1.z, this.direction2.z);
        Fw ? Pw.dUw(Dw, jw, pw) : uw.o.TransformNormalFromFloatsToRef(Dw, jw, pw, ww, Pw)
      }
      clone() {
        const ww = new aw(this.radius, this.angle, this.direction1, this.direction2);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        super.applyToShader(ww), ww.setVector3("direction1", this.direction1), ww.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ww) {
        super.buildUniformLayout(ww), ww.addUniform("direction1", 3), ww.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const ww = super.serialize();
        return ww.direction1 = this.direction1.sUw(), ww.direction2 = this.direction2.sUw(), ww
      }
      parse(ww) {
        super.parse(ww), uw.o.FromArrayToRef(ww.direction1, 0, this.direction1), uw.o.FromArrayToRef(ww.direction2, 0, this.direction2)
      }
    }
    class Aw {
      get mesh() {
        return this._mesh
      }
      set mesh(ww) {
        this._mesh !== ww && (this._mesh = ww, ww ? (this._indices = ww.OFw(), this._positions = ww.getVerticesData(jw.l.PositionKind), this._normals = ww.getVerticesData(jw.l.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = uw.o.Zero(), this._mesh = null, this.direction1 = new uw.o(0, 1, 0), this.direction2 = new uw.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ww
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        if (this.useMeshNormalsForDirection && this._normals) return void uw.o.TransformNormalToRef(this._storedNormal, ww, Pw);
        const Dw = (0, Qw.x)(this.direction1.x, this.direction2.x),
          jw = (0, Qw.x)(this.direction1.y, this.direction2.y),
          pw = (0, Qw.x)(this.direction1.z, this.direction2.z);
        Fw ? Pw.dUw(Dw, jw, pw) : uw.o.TransformNormalFromFloatsToRef(Dw, jw, pw, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, Fw) {
        if (!this._indices || !this._positions) return;
        const Dw = 3 * (Math.random() * (this._indices.length / 3) | 0),
          jw = Math.random(),
          pw = Math.random() * (1 - jw),
          ow = 1 - jw - pw,
          Lw = this._indices[Dw],
          Kw = this._indices[Dw + 1],
          tw = this._indices[Dw + 2],
          ew = uw.m.FY[0],
          Qw = uw.m.FY[1],
          hw = uw.m.FY[2],
          Ew = uw.m.FY[3];
        uw.o.FromArrayToRef(this._positions, 3 * Lw, ew), uw.o.FromArrayToRef(this._positions, 3 * Kw, Qw), uw.o.FromArrayToRef(this._positions, 3 * tw, hw), Ew.x = jw * ew.x + pw * Qw.x + ow * hw.x, Ew.y = jw * ew.y + pw * Qw.y + ow * hw.y, Ew.z = jw * ew.z + pw * Qw.z + ow * hw.z, Fw ? Pw.dUw(Ew.x, Ew.y, Ew.z) : uw.o.TransformCoordinatesFromFloatsToRef(Ew.x, Ew.y, Ew.z, ww, Pw), this.useMeshNormalsForDirection && this._normals && (uw.o.FromArrayToRef(this._normals, 3 * Lw, ew), uw.o.FromArrayToRef(this._normals, 3 * Kw, Qw), uw.o.FromArrayToRef(this._normals, 3 * tw, hw), this._storedNormal.x = jw * ew.x + pw * Qw.x + ow * hw.x, this._storedNormal.y = jw * ew.y + pw * Qw.y + ow * hw.y, this._storedNormal.z = jw * ew.z + pw * Qw.z + ow * hw.z)
      }
      clone() {
        const ww = new Aw(this.mesh);
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {
        ww.setVector3("direction1", this.direction1), ww.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ww) {
        ww.addUniform("direction1", 3), ww.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.direction1 = this.direction1.sUw(), ww.direction2 = this.direction2.sUw(), ww.meshId = this.mesh?.id, ww.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ww
      }
      parse(ww, Pw) {
        uw.o.FromArrayToRef(ww.direction1, 0, this.direction1), uw.o.FromArrayToRef(ww.direction2, 0, this.direction2), ww.meshId && Pw && (this.mesh = Pw.getLastMeshById(ww.meshId)), this.useMeshNormalsForDirection = ww.useMeshNormalsForDirection
      }
    }
    class lw {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ww) {
        this._targetStopDuration !== ww && (this._targetStopDuration = ww)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ww) {
        this._noiseTexture !== ww && (this._noiseTexture = ww, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(ww) {
        this._attractors.push(ww)
      }
      removeAttractor(ww) {
        const Pw = this._attractors.indexOf(ww); - 1 !== Pw && this._attractors.splice(Pw, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ww) {
        this._animationSheetEnabled !== ww && (this._animationSheetEnabled = ww)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(ww) {
        this._isAnimationSheetEnabled != ww && (this._isAnimationSheetEnabled = ww, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(ww) {
        this._useLogarithmicDepth = ww && this.K4().jW().getCaps().fragmentDepthSupported
      }
      K4() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ww) {
        switch (ww) {
          case lw.BLENDMODE_MULTIPLYADD:
            return;
          case lw.BLENDMODE_ADD:
            ww = 1;
            break;
          case lw.BLENDMODE_ONEONE:
            ww = 6;
            break;
          case lw.BLENDMODE_STANDARD:
            ww = 2;
            break;
          case lw.BLENDMODE_MULTIPLY:
            ww = 4;
            break;
          case lw.BLENDMODE_SUBTRACT:
            ww = 3
        }
        this._engine.setAlphaMode(ww)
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
      addEmitRateGradient(ww, Pw, Uw) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ww, Pw, Uw), this
      }
      removeEmitRateGradient(ww) {
        return this._removeFactorGradient(this._emitRateGradients, ww), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : uw.o.Zero()
      }
      set direction1(ww) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ww)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : uw.o.Zero()
      }
      set direction2(ww) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ww)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : uw.o.Zero()
      }
      set minEmitBox(ww) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ww)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : uw.o.Zero()
      }
      set maxEmitBox(ww) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = ww)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(ww) {
        this._billboardMode !== ww && (this._billboardMode = ww, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(ww) {
        this._isBillboardBased !== ww && (this._isBillboardBased = ww, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(ww) {
        this._attachImageProcessingConfiguration(ww)
      }
      _attachImageProcessingConfiguration(ww) {
        ww !== this._imageProcessingConfiguration && (!ww && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = ww)
      }
      _reset() {}
      _addFactorGradient(ww, Pw, Uw, Dw) {
        const uw = new Fw.i(Pw, Uw, Dw);
        ww.push(uw), ww.sort(((ww, Pw) => ww.gradient < Pw.gradient ? -1 : ww.gradient > Pw.gradient ? 1 : 0))
      }
      _removeFactorGradient(ww, Pw) {
        if (!ww) return;
        let Uw = 0;
        for (const Fw of ww) {
          if (Fw.gradient === Pw) {
            ww.splice(Uw, 1);
            break
          }
          Uw++
        }
      }
      _removeGradientAndTexture(ww, Pw, Uw) {
        if (!Pw) return this;
        let Fw = 0;
        for (const Dw of Pw) {
          if (Dw.gradient === ww) {
            Pw.splice(Fw, 1);
            break
          }
          Fw++
        }
        return Uw && Uw.dispose(), this
      }
      constructor(ww) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = uw.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new uw.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = lw.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new uw.n(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new uw.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = uw.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Kw.h(1, 1, 1, 1), this.color2 = new Kw.h(1, 1, 1, 1), this.colorDead = new Kw.h(0, 0, 0, 1), this.textureMask = new Kw.h(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new Lw.d, this.id = ww, this.name = ww
      }
      createPointEmitter(ww, Pw) {
        const Uw = function(ww, Pw) {
          const Uw = new hw;
          return Uw.direction1 = ww, Uw.direction2 = Pw, Uw
        }(ww, Pw);
        return this.particleEmitterType = Uw, Uw
      }
      createHemisphericEmitter() {
        const ww = function() {
          return new Ew(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ww, ww
      }
      createSphereEmitter() {
        const ww = function() {
          return new Zw(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ww, ww
      }
      createDirectedSphereEmitter() {
        const ww = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new uw.o(0, 1, 0),
            Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uw.o(0, 1, 0);
          return new gw(ww, Pw, Uw)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new uw.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uw.o(0, 1, 0));
        return this.particleEmitterType = ww, ww
      }
      createCylinderEmitter() {
        const ww = function() {
          return new Ww(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ww, ww
      }
      createDirectedCylinderEmitter() {
        const ww = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uw.o(0, 1, 0),
            Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new uw.o(0, 1, 0);
          return new nw(ww, Pw, Uw, Fw, Dw)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uw.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new uw.o(0, 1, 0));
        return this.particleEmitterType = ww, ww
      }
      createConeEmitter() {
        const ww = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new sw(ww, Pw)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ww, ww
      }
      createDirectedConeEmitter() {
        const ww = function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uw.o(0, 1, 0),
            Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uw.o(0, 1, 0);
          return new aw(ww, Pw, Uw, Fw)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uw.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new uw.o(0, 1, 0));
        return this.particleEmitterType = ww, ww
      }
      createBoxEmitter(ww, Pw, Uw, Fw) {
        const Dw = new tw.d;
        return this.particleEmitterType = Dw, this.direction1 = ww, this.direction2 = Pw, this.minEmitBox = Uw, this.maxEmitBox = Fw, Dw
      }
      createMeshEmitter() {
        const ww = function() {
          return new Aw(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ww, ww
      }
    }
    lw.BLENDMODE_ONEONE = 0, lw.BLENDMODE_STANDARD = 1, lw.BLENDMODE_ADD = 2, lw.BLENDMODE_MULTIPLY = 3, lw.BLENDMODE_MULTIPLYADD = 4, lw.BLENDMODE_SUBTRACT = -1;
    class dw {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Kw.h(0, 0, 0, 0), this.currentColor2 = new Kw.h(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = uw.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Hw {
      constructor(ww) {
        this.particleSystem = ww, this.position = uw.o.Zero(), this.direction = uw.o.Zero(), this.color = new Kw.h(0, 0, 0, 0), this.colorStep = new Kw.h(0, 0, 0, 0), this.initialColor = new Kw.h(0, 0, 0, 0), this.colorDead = new Kw.h(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new uw.n(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new dw, this.id = Hw._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ww = this.age,
          Pw = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Pw ? (Pw = 1, ww = this._properties.randomCellOffset) : ww += this._properties.randomCellOffset);
        const Uw = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let Fw;
        Fw = this._properties.initialSpriteCellLoop ? (0, Qw.e)(ww * Pw % this.lifeTime / this.lifeTime) : (0, Qw.e)(ww * Pw / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + Fw * Uw | 0
      }
      _inheritParticleInfoToSubEmitter(ww) {
        if (ww.particleSystem.emitter.position) {
          const Pw = ww.particleSystem.emitter;
          if (Pw.position.cV(this.position), ww.inheritDirection) {
            const ww = uw.m.FY[0];
            this.direction.normalizeToRef(ww), Pw.setDirection(ww, 0, Math.PI / 2)
          }
        } else {
          ww.particleSystem.emitter.cV(this.position)
        }
        this.direction.scaleToRef(ww.inheritedVelocityAmount / 2, uw.m.FY[0]), ww.particleSystem._inheritedVelocityOffset.cV(uw.m.FY[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ww of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ww)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Hw._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ww) {
        ww.position.cV(this.position), this._properties.initialDirection ? ww._properties.initialDirection ? ww._properties.initialDirection.cV(this._properties.initialDirection) : ww._properties.initialDirection = this._properties.initialDirection.clone() : ww._properties.initialDirection = null, ww.direction.cV(this.direction), this._properties.localPosition && (ww._properties.localPosition ? ww._properties.localPosition.cV(this._properties.localPosition) : ww._properties.localPosition = this._properties.localPosition.clone()), ww.color.cV(this.color), ww.colorStep.cV(this.colorStep), ww.initialColor.cV(this.initialColor), ww.colorDead.cV(this.colorDead), ww.lifeTime = this.lifeTime, ww.age = this.age, ww._properties.randomCellOffset = this._properties.randomCellOffset, ww.size = this.size, ww.scale.cV(this.scale), ww.angle = this.angle, ww.angularSpeed = this.angularSpeed, ww.particleSystem = this.particleSystem, ww.cellIndex = this.cellIndex, ww.id = this.id, ww._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ww._properties.currentColorGradient = this._properties.currentColorGradient, ww._properties.currentColor1.cV(this._properties.currentColor1), ww._properties.currentColor2.cV(this._properties.currentColor2)), this._properties.currentSizeGradient && (ww._properties.currentSizeGradient = this._properties.currentSizeGradient, ww._properties.currentSize1 = this._properties.currentSize1, ww._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ww._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ww._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ww._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ww._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ww._properties.currentVelocity1 = this._properties.currentVelocity1, ww._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ww._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ww._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ww._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ww._properties.currentDragGradient = this._properties.currentDragGradient, ww._properties.currentDrag1 = this._properties.currentDrag1, ww._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ww._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ww._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ww._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ww.remapData && this.remapData ? ww.remapData.cV(this.remapData) : ww.remapData = new uw.s(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ww._properties.randomNoiseCoordinates1 && ww._properties.randomNoiseCoordinates2 ? (ww._properties.randomNoiseCoordinates1.cV(this._properties.randomNoiseCoordinates1), ww._properties.randomNoiseCoordinates2.cV(this._properties.randomNoiseCoordinates2)) : (ww._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ww._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ww.metadata = this.metadata
      }
    }
    Hw._Count = 0;
    var qw = Uw(44689);
    class Mw {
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
      constructor(ww, Pw, Uw, Fw) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Pw, this.Rt = ww, this._scene = Uw, this._host = Fw, this._activeTargets = [], Pw._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            aU: this._getCorrectLoopMode()
          }, this._animation.dataType === qw.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = uw.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ww = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ww)
        }
        if (this.Rt instanceof Array) {
          let ww = 0;
          for (const Pw of this.Rt) this._preparePath(Pw, ww), this._getOriginalValues(ww), ww++;
          this._targetIsArray = !0
        } else this._preparePath(this.Rt), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Dw = Pw.getEvents();
        if (Dw && Dw.length > 0)
          for (const uw of Dw) this._events.push(uw._clone());
        this._enableBlending = ww && ww.animationPropertiesOverride ? ww.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Uw = this._animation.targetPropertyPath;
        if (Uw.length > 1) {
          let Fw = ww;
          for (let ww = 0; ww < Uw.length - 1; ww++) {
            const Pw = Uw[ww];
            if (Fw = Fw[Pw], void 0 === Fw) throw new Error(`Invalid property (${Pw}) in property path (${Uw.join(".")})`)
          }
          this._targetPath = Uw[Uw.length - 1], this._activeTargets[Pw] = Fw
        } else this._targetPath = Uw[0], this._activeTargets[Pw] = ww;
        if (void 0 === this._activeTargets[Pw][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Uw.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Rt instanceof Array) {
            let ww = 0;
            for (const Pw of this.Rt) void 0 !== this._originalValue[ww] && this._setValue(Pw, this._activeTargets[ww], this._originalValue[ww], -1, ww), ww++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Rt, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let ww = 0; ww < this._events.length; ww++) this._events[ww].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const ww = this._animation.runtimeAnimations.indexOf(this);
        ww > -1 && this._animation.runtimeAnimations.splice(ww, 1)
      }
      setValue(ww, Pw) {
        if (this._targetIsArray)
          for (let Uw = 0; Uw < this.Rt.length; Uw++) {
            const Fw = this.Rt[Uw];
            this._setValue(Fw, this._activeTargets[Uw], ww, Pw, Uw)
          } else this._setValue(this.Rt, this._directTarget, ww, Pw, 0)
      }
      _getOriginalValues() {
        let ww, Pw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Uw = this._activeTargets[Pw];
        if (qw.e.InheritOriginalValueFromActiveAnimations) {
          const ww = this._scene._activeAnimatables;
          for (let Fw = 0; Fw < ww.length; Fw++) {
            const Dw = ww[Fw]._runtimeAnimations;
            for (let ww = 0; ww < Dw.length; ww++) {
              const Fw = Dw[ww];
              if (Fw !== this && Fw._targetPath === this._targetPath)
                for (let ww = 0; ww < Fw._activeTargets.length; ww++)
                  if (Fw._activeTargets[ww] === Uw && void 0 !== Fw._originalValue[ww]) return void(Fw._originalValue[ww] && Fw._originalValue[ww].clone ? this._originalValue[Pw] = Fw._originalValue[ww].clone() : this._originalValue[Pw] = Fw._originalValue[ww])
            }
          }
        }
        ww = Uw.getLocalMatrix && "_matrix" === this._targetPath ? Uw.getLocalMatrix() : Uw[this._targetPath], ww && ww.clone ? this._originalValue[Pw] = ww.clone() : this._originalValue[Pw] = ww
      }
      _registerTargetForLateAnimationBinding(ww, Pw) {
        const Uw = ww.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(Uw), Uw._lateAnimationHolders || (Uw._lateAnimationHolders = {}), Uw._lateAnimationHolders[ww.targetPath] || (Uw._lateAnimationHolders[ww.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Pw
        }), ww.isAdditive ? (Uw._lateAnimationHolders[ww.targetPath].additiveAnimations.push(ww), Uw._lateAnimationHolders[ww.targetPath].totalAdditiveWeight += ww.weight) : (Uw._lateAnimationHolders[ww.targetPath].animations.push(ww), Uw._lateAnimationHolders[ww.targetPath].totalWeight += ww.weight)
      }
      _setValue(ww, Pw, Uw, Fw, Dw) {
        const jw = this._scene._animationWrites,
          pw = this._scene._animationWriteCount++;
        let ow = jw[pw];
        if (ow || (ow = jw[pw] = {
            runtimeAnimation: this,
            target: ww,
            weight: Fw,
            additive: !1,
            blendingFactor: 1,
            PQ: !1
          }), ow.runtimeAnimation = this, ow.target = ww, ow.weight = Fw, ow.additive = this.isAdditive, ow.PQ = !1, this._currentActiveTarget = Pw, this._weight = Fw, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ww = Pw[this._targetPath];
            ww.clone ? this._originalBlendValue = ww.clone() : this._originalBlendValue = ww
          }
          this._originalBlendValue.m ? qw.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? uw.d.DecomposeLerpToRef(this._originalBlendValue, Uw, this._blendingFactor, this._currentValue) : this._currentValue = uw.d.DecomposeLerp(this._originalBlendValue, Uw, this._blendingFactor) : this._currentValue ? uw.d.LerpToRef(this._originalBlendValue, Uw, this._blendingFactor, this._currentValue) : this._currentValue = uw.d.Lerp(this._originalBlendValue, Uw, this._blendingFactor) : this._currentValue = qw.e._UniversalLerp(this._originalBlendValue, Uw, this._blendingFactor);
          const Fw = ww && ww.animationPropertiesOverride ? ww.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          ow.blendingFactor = this._blendingFactor, this._blendingFactor += Fw
        } else ow.blendingFactor = 1, this._currentValue ? this._currentValue.cV ? this._currentValue.cV(Uw) : this._currentValue = Uw : this._currentValue = Uw?.clone ? Uw.clone() : Uw; - 1 !== Fw ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Dw]) : this._animationState.aU === qw.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Dw], Pw[this._targetPath]) : Pw[this._targetPath] = this._originalValue[Dw] + this._currentValue : Pw[this._targetPath] = this._currentValue, ww.GFw && ww.GFw(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Rt && this.Rt.animationPropertiesOverride) {
          return "MorphTarget" === this.Rt.getClassName?.() && null == this.Rt._animationPropertiesOverride ? this._animation.aU : this.Rt.animationPropertiesOverride.aU
        }
        return this._animation.aU
      }
      goToFrame(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const Uw = this._animation.getKeys();
        ww < Uw[0].frame ? ww = Uw[0].frame : ww > Uw[Uw.length - 1].frame && (ww = Uw[Uw.length - 1].frame);
        const Fw = this._events;
        if (Fw.length)
          for (let uw = 0; uw < Fw.length; uw++) Fw[uw].onlyOnce || (Fw[uw].isDone = Fw[uw].frame < ww);
        this._currentFrame = ww;
        const Dw = this._animation._interpolate(ww, this._animationState);
        this.setValue(Dw, Pw)
      }
      _prepareForSpeedRatioChange(ww) {
        const Pw = this._previousElapsedTime * (this._animation.framePerSecond * ww) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Pw
      }
      animate(ww, Pw, Uw, Fw, Dw) {
        let uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const jw = this._animation,
          pw = jw.targetPropertyPath;
        if (!pw || pw.length < 1) return this._stopped = !0, !1;
        let ow, Lw = !0;
        const Kw = this._events;
        let tw;
        if (this._coreRuntimeAnimation) tw = Uw - Pw, ow = this._coreRuntimeAnimation.currentFrame, this._currentFrame = ow, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let uw;
          (Pw < this._minFrame || Pw > this._maxFrame) && (Pw = this._minFrame), (Uw < this._minFrame || Uw > this._maxFrame) && (Uw = this._maxFrame), tw = Uw - Pw;
          let pw = ww * (jw.framePerSecond * Dw) / 1e3 + this._absoluteFrameOffset,
            ew = 0,
            Qw = !1;
          const hw = Fw && this._animationState.aU === qw.e.ANIMATIONLOOPMODE_YOYO;
          if (hw) {
            const ww = (pw - Pw) / tw,
              Uw = Math.sin(ww * Math.PI);
            pw = Math.abs(Uw) * tw + Pw;
            const Fw = Uw >= 0 ? 1 : -1;
            this._yoyoDirection !== Fw && (Qw = !0), this._yoyoDirection = Fw
          }
          if (this._previousElapsedTime = ww, this._previousAbsoluteFrame = pw, !Fw && Uw >= Pw && (pw >= tw && Dw > 0 || pw <= 0 && Dw < 0)) Lw = !1, ew = jw.evaluate(Uw);
          else if (!Fw && Pw >= Uw && (pw <= tw && Dw < 0 || pw >= 0 && Dw > 0)) Lw = !1, ew = jw.evaluate(Pw);
          else if (this._animationState.aU !== qw.e.ANIMATIONLOOPMODE_CYCLE) {
            const ww = Uw.toString() + Pw.toString();
            if (!this._offsetsCache[ww]) {
              this._animationState.repeatCount = 0, this._animationState.aU = qw.e.ANIMATIONLOOPMODE_CYCLE;
              const Fw = jw._interpolate(Pw, this._animationState),
                Dw = jw._interpolate(Uw, this._animationState);
              switch (this._animationState.aU = this._getCorrectLoopMode(), jw.dataType) {
                case qw.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ww] = Dw - Fw;
                  break;
                case qw.e.ANIMATIONTYPE_QUATERNION:
                case qw.e.ANIMATIONTYPE_VECTOR3:
                case qw.e.ANIMATIONTYPE_VECTOR2:
                case qw.e.ANIMATIONTYPE_SIZE:
                case qw.e.ANIMATIONTYPE_COLOR3:
                case qw.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ww] = Dw.subtract(Fw)
              }
              this._highLimitsCache[ww] = Dw
            }
            ew = this._highLimitsCache[ww], uw = this._offsetsCache[ww]
          }
          if (void 0 === uw) switch (jw.dataType) {
            case qw.e.ANIMATIONTYPE_FLOAT:
              uw = 0;
              break;
            case qw.e.ANIMATIONTYPE_QUATERNION:
              uw = qw.o;
              break;
            case qw.e.ANIMATIONTYPE_VECTOR3:
              uw = qw.u;
              break;
            case qw.e.ANIMATIONTYPE_VECTOR2:
              uw = qw.q;
              break;
            case qw.e.ANIMATIONTYPE_SIZE:
              uw = qw.p;
              break;
            case qw.e.ANIMATIONTYPE_COLOR3:
              uw = qw.i;
              break;
            case qw.e.ANIMATIONTYPE_COLOR4:
              uw = qw.m
          }
          const Ew = this._host ? this._host.syncRoot : null;
          let Zw, gw = this._playbackFrames,
            Ww = !1;
          if (Ew) {
            const ww = Ew.toFrame - Ew.fromFrame,
              Uw = Ew.masterFrame,
              Fw = (Uw - Ew.fromFrame) / ww;
            ow = Pw + tw * Fw;
            const Dw = Ew.getAnimations()[0];
            if (Dw && 0 !== ww) {
              const ww = tw * Fw,
                Pw = Dw._playbackTo - Dw._playbackFrom;
              if (0 !== Pw && Dw._playbackFrom <= Ew.fromFrame && Dw._playbackTo >= Ew.toFrame) {
                gw = tw * Math.round((Dw._playbackFrames - (Dw._currentFrame - Dw._playbackFrom)) / Pw) + ww
              } else Ww = (Uw - this._playbackSyncMasterFrame) * (Dw._playbackFrames - this._playbackSyncMasterPlayed) < 0, gw = ww;
              Ww = Ww || Dw._playbackJumped, this._playbackSyncMasterPlayed = Dw._playbackFrames, this._playbackSyncMasterFrame = Uw
            }
          } else ow = pw > 0 && Pw > Uw || pw < 0 && Pw < Uw ? Lw && 0 !== tw ? Uw + pw % tw : Pw : Lw && 0 !== tw ? Pw + pw % tw : Uw;
          if (!hw && (Dw > 0 && this.currentFrame > ow || Dw < 0 && this.currentFrame < ow) || hw && Qw) {
            this._onLoop();
            for (let ww = 0; ww < Kw.length; ww++) Kw[ww].onlyOnce || (Kw[ww].isDone = !1);
            this._animationState.key = Dw > 0 ? 0 : jw.getKeys().length - 1
          }
          if (this._currentFrame = ow, this._animationState.repeatCount = 0 === tw ? 0 : pw / tw | 0, this._animationState.highLimitValue = ew, this._animationState.offsetValue = uw, this._playbackFrom = Pw, this._playbackTo = Uw, this._playbackJumped = Ww, this._playbackSyncRoot = Ew, Ew) Zw = gw;
          else if (Lw) Zw = hw ? ow === Pw && pw === Uw ? tw : ow - Pw : pw;
          else {
            const ww = 0 !== tw ? Math.floor(this._playbackFrames / tw) : 0;
            Zw = (ow === Uw ? ww + 1 : ww) * tw
          }
          this._playbackFrames = Zw, this._playbackProgress = this._animationState.aU === qw.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? tw : Zw
        }
        const ew = jw._interpolate(ow, this._animationState);
        if (this.setValue(ew, uw), Kw.length)
          for (let Qw = 0; Qw < Kw.length; Qw++)
            if (tw >= 0 && ow >= Kw[Qw].frame && Kw[Qw].frame >= Pw || tw < 0 && ow <= Kw[Qw].frame && Kw[Qw].frame <= Pw) {
              const ww = Kw[Qw];
              ww.isDone || (ww.onlyOnce && (Kw.splice(Qw, 1), Qw--), ww.isDone = !0, ww.action(ow))
            } return Lw || (this._stopped = !0), Lw
      }
    }
    var mw = Uw(42997);
    class fw {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(ww) {
        this._weight = -1 !== ww ? Math.min(Math.max(ww, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(ww) {
        for (let Pw = 0; Pw < this._runtimeAnimations.length; Pw++) {
          this._runtimeAnimations[Pw]._prepareForSpeedRatioChange(ww)
        }
        this._speedRatio = ww, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          uw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          pw = arguments.length > 6 ? arguments[6] : void 0,
          ow = arguments.length > 7 ? arguments[7] : void 0,
          Lw = arguments.length > 8 ? arguments[8] : void 0,
          Kw = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          tw = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Pw, this.fromFrame = Uw, this.toFrame = Fw, this.loopAnimation = uw, this.onAnimationEnd = pw, this.onAnimationLoop = Lw, this.isAdditive = Kw, this.playOrder = tw, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.Ct = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Dw.c, this.onAnimationLoopObservable = new Dw.c, this._scene = ww, ow && this.appendAnimations(Pw, ow), this._speedRatio = jw, ww._activeAnimatables.push(this)
      }
      syncWith(ww) {
        if (this._syncRoot = ww, ww) {
          const ww = this._scene._activeAnimatables.indexOf(this);
          ww > -1 && (this._scene._activeAnimatables.splice(ww, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(ww, Pw) {
        for (let Uw = 0; Uw < Pw.length; Uw++) {
          const Fw = Pw[Uw],
            Dw = new Mw(ww, Fw, this._scene, this);
          Dw._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Dw)
        }
      }
      getAnimationByTargetProperty(ww) {
        const Pw = this._runtimeAnimations;
        for (let Uw = 0; Uw < Pw.length; Uw++)
          if (Pw[Uw].animation.targetProperty === ww) return Pw[Uw].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ww) {
        const Pw = this._runtimeAnimations;
        for (let Uw = 0; Uw < Pw.length; Uw++)
          if (Pw[Uw].animation.targetProperty === ww) return Pw[Uw];
        return null
      }
      reset() {
        const ww = this._runtimeAnimations;
        for (let Pw = 0; Pw < ww.length; Pw++) ww[Pw].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ww) {
        const Pw = this._runtimeAnimations;
        for (let Uw = 0; Uw < Pw.length; Uw++) Pw[Uw].animation.enableBlending = !0, Pw[Uw].animation.blendingSpeed = ww
      }
      disableBlending() {
        const ww = this._runtimeAnimations;
        for (let Pw = 0; Pw < ww.length; Pw++) ww[Pw].animation.enableBlending = !1
      }
      goToFrame(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = this._runtimeAnimations;
        if (Uw[0]) {
          const Pw = Uw[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? Uw[0].currentFrame;
          const Fw = 0 === this.speedRatio ? 0 : (ww - this._frameToSyncFromJump) / Pw * 1e3 / this.speedRatio;
          this._manualJumpDelay = -Fw
        }
        for (let Fw = 0; Fw < Uw.length; Fw++) Uw[Fw].goToFrame(ww, Pw ? this._weight : -1);
        this._goToFrame = ww
      }
      get paused() {
        return this.Ct
      }
      pause() {
        this.Ct || (this.Ct = !0)
      }
      restart() {
        this.Ct = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ww || Pw) {
          const Dw = this._scene._activeAnimatables.indexOf(this);
          if (Dw > -1) {
            const uw = this._runtimeAnimations;
            for (let Uw = uw.length - 1; Uw >= 0; Uw--) {
              const Fw = uw[Uw];
              ww && Fw.animation.name != ww || (Pw && !Pw(Fw.target) || (Fw.dispose(), uw.splice(Uw, 1)))
            }
            0 == uw.length && (Uw || this._scene._activeAnimatables.splice(Dw, 1), Fw || this._raiseOnAnimationEnd())
          }
        } else {
          const ww = this._scene._activeAnimatables.indexOf(this);
          if (ww > -1) {
            Uw || this._scene._activeAnimatables.splice(ww, 1);
            const Pw = this._runtimeAnimations;
            for (let ww = 0; ww < Pw.length; ww++) Pw[ww].dispose();
            this._runtimeAnimations.length = 0, Fw || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((ww => {
          this.onAnimationEndObservable.add((() => {
            ww(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(ww) {
        if (this.Ct) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ww), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ww, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ww - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !fw.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Pw = !1;
        const Uw = this._runtimeAnimations;
        let Fw;
        for (Fw = 0; Fw < Uw.length; Fw++) {
          const Dw = Uw[Fw].animate(ww - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Pw = Pw || Dw
        }
        if (this.animationStarted = Pw, !Pw) {
          if (this.disposeOnEnd)
            for (Fw = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(Fw, 1), Fw = 0; Fw < Uw.length; Fw++) Uw[Fw].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Pw
      }
    }

    function Bw(ww) {
      if (0 === ww.totalWeight && 0 === ww.totalAdditiveWeight) return ww.originalValue;
      let Pw = 1;
      const Uw = uw.m.FY[0],
        Fw = uw.m.FY[1],
        Dw = uw.m.Quaternion[0];
      let jw = 0;
      const pw = ww.animations[0],
        ow = ww.originalValue;
      let Lw, Kw = !1;
      if (ww.totalWeight < 1) Lw = 1 - ww.totalWeight, ow.decompose(Fw, Dw, Uw);
      else {
        if (jw = 1, Pw = ww.totalWeight, Lw = pw.weight / Pw, 1 == Lw) {
          if (!ww.totalAdditiveWeight) return pw.currentValue;
          Kw = !0
        }
        pw.currentValue.decompose(Fw, Dw, Uw)
      }
      if (!Kw) {
        Fw.scaleInPlace(Lw), Uw.scaleInPlace(Lw), Dw.scaleInPlace(Lw);
        for (let pw = jw; pw < ww.animations.length; pw++) {
          const jw = ww.animations[pw];
          if (0 === jw.weight) continue;
          Lw = jw.weight / Pw;
          const ow = uw.m.FY[2],
            Kw = uw.m.FY[3],
            tw = uw.m.Quaternion[1];
          jw.currentValue.decompose(Kw, tw, ow), Kw.scaleAndAddToRef(Lw, Fw), tw.scaleAndAddToRef(uw.f.Dot(Dw, tw) > 0 ? Lw : -Lw, Dw), ow.scaleAndAddToRef(Lw, Uw)
        }
        Dw.normalize()
      }
      for (let ew = 0; ew < ww.additiveAnimations.length; ew++) {
        const Pw = ww.additiveAnimations[ew];
        if (0 === Pw.weight) continue;
        const jw = uw.m.FY[2],
          pw = uw.m.FY[3],
          ow = uw.m.Quaternion[1];
        Pw.currentValue.decompose(pw, ow, jw), pw.multiplyToRef(Fw, pw), uw.o.LerpToRef(Fw, pw, Pw.weight, Fw), Dw.multiplyToRef(ow, ow), uw.f.SlerpToRef(Dw, ow, Pw.weight, Dw), jw.scaleAndAddToRef(Pw.weight, Uw)
      }
      const tw = pw ? pw._animationState.workValue : uw.m.Matrix[0].clone();
      return uw.d.ComposeToRef(Fw, Dw, Uw, tw), tw
    }

    function zw(ww, Pw) {
      if (0 === ww.totalWeight && 0 === ww.totalAdditiveWeight) return Pw;
      const Uw = ww.animations[0],
        Fw = ww.originalValue;
      let Dw = Pw;
      if (0 === ww.totalWeight && ww.totalAdditiveWeight > 0) Dw.cV(Fw);
      else if (1 === ww.animations.length) {
        if (uw.f.SlerpToRef(Fw, Uw.currentValue, Math.min(1, ww.totalWeight), Dw), 0 === ww.totalAdditiveWeight) return Dw
      } else if (ww.animations.length > 1) {
        let Uw, jw, pw = 1;
        if (ww.totalWeight < 1) {
          const Pw = 1 - ww.totalWeight;
          Uw = [], jw = [], Uw.push(Fw), jw.push(Pw)
        } else {
          if (2 === ww.animations.length && (uw.f.SlerpToRef(ww.animations[0].currentValue, ww.animations[1].currentValue, ww.animations[1].weight / ww.totalWeight, Pw), 0 === ww.totalAdditiveWeight)) return Pw;
          Uw = [], jw = [], pw = ww.totalWeight
        }
        for (let Pw = 0; Pw < ww.animations.length; Pw++) {
          const Fw = ww.animations[Pw];
          Uw.push(Fw.currentValue), jw.push(Fw.weight / pw)
        }
        let ow = 0;
        for (let ww = 0; ww < Uw.length;) ww ? (ow += jw[ww], uw.f.SlerpToRef(Dw, Uw[ww], jw[ww] / ow, Dw), ww++) : (uw.f.SlerpToRef(Uw[ww], Uw[ww + 1], jw[ww + 1] / (jw[ww] + jw[ww + 1]), Pw), Dw = Pw, ow = jw[ww] + jw[ww + 1], ww += 2)
      }
      for (let jw = 0; jw < ww.additiveAnimations.length; jw++) {
        const Pw = ww.additiveAnimations[jw];
        0 !== Pw.weight && (Dw.multiplyToRef(Pw.currentValue, uw.m.Quaternion[0]), uw.f.SlerpToRef(Dw, uw.m.Quaternion[0], Pw.weight, Dw))
      }
      return Dw
    }

    function Yw(ww, Pw) {
      Pw && (Pw.prototype.copyAnimationRange = function(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new qw.e(this.name, "_matrix", ww.animations[0].framePerSecond, qw.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const uw = ww.animations[0].getRange(Pw);
        if (!uw) return !1;
        const jw = uw.from,
          pw = uw.to,
          ow = ww.animations[0].getKeys(),
          Lw = ww.length,
          Kw = ww.getParent(),
          tw = this.getParent(),
          ew = Fw && Kw && Lw && this.length && Lw !== this.length,
          Qw = ew && tw && Kw ? tw.length / Kw.length : 1,
          hw = Fw && !tw && Dw && (1 !== Dw.x || 1 !== Dw.y || 1 !== Dw.z),
          Ew = this.animations[0].getKeys();
        let Zw, gw, Ww;
        for (let nw = 0, sw = ow.length; nw < sw; nw++) Zw = ow[nw], Zw.frame >= jw && Zw.frame <= pw && (Fw ? (Ww = Zw.value.clone(), ew ? (gw = Ww.getTranslation(), Ww.setTranslation(gw.scaleInPlace(Qw))) : hw && Dw ? (gw = Ww.getTranslation(), Ww.setTranslation(gw.multiplyInPlace(Dw))) : Ww = Zw.value) : Ww = Zw.value, Ew.push({
          frame: Zw.frame + Uw,
          value: Ww
        }));
        return this.animations[0].createRange(Pw, jw + Uw, pw + Uw), !0
      }), ww && (ww.prototype._animate = function(ww) {
        const Pw = this._animationWrites,
          Uw = this._animationWriteCount;
        let Fw = 0;
        for (let uw = this._animationStepWriteCount; uw < Uw; uw++) {
          const ww = Pw[uw];
          ww.PQ && -1 === ww.weight || (ww.PQ = !0, Pw[uw] = Pw[Fw], Pw[Fw] = ww, Fw++)
        }
        for (let uw = Fw; uw < Uw; uw++) {
          const ww = Pw[uw];
          ww.runtimeAnimation = null, ww.target = null
        }
        if (this._animationWriteCount = Fw, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Dw = mw.c.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Dw
        }
        this.deltaTime = void 0 !== ww ? ww : this.useConstantAnimationDeltaTime ? 16 : (Dw - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Dw;
        const jw = this._activeAnimatables;
        if (0 === jw.length) return;
        this._animationTime += this.deltaTime;
        const pw = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let uw = 0; uw < jw.length; uw++) {
          const ww = jw[uw];
          !ww._animate(pw) && ww.disposeOnEnd && uw--
        }! function(ww) {
          if (ww._registeredForLateAnimationBindings.length) {
            for (let Pw = 0; Pw < ww._registeredForLateAnimationBindings.length; Pw++) {
              const Uw = ww._registeredForLateAnimationBindings.data[Pw];
              for (const ww in Uw._lateAnimationHolders) {
                const Pw = Uw._lateAnimationHolders[ww],
                  Fw = Pw.animations[0],
                  Dw = Pw.originalValue;
                if (void 0 === Dw || null === Dw) continue;
                const jw = qw.e.AllowMatrixDecomposeForInterpolation && Dw.m;
                let pw = Uw[ww];
                if (jw) pw = Bw(Pw);
                else if (void 0 !== Dw.w) pw = zw(Pw, pw || uw.f.Identity());
                else {
                  let ww = 0,
                    Uw = 1;
                  const uw = Fw && Fw._animationState.aU === qw.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Pw.totalWeight < 1) pw = uw ? Dw.clone ? Dw.clone() : Dw : Fw && Dw.scale ? Dw.scale(1 - Pw.totalWeight) : Fw ? Dw * (1 - Pw.totalWeight) : Dw.clone ? Dw.clone() : Dw;
                  else if (Fw) {
                    Uw = Pw.totalWeight;
                    const jw = Fw.weight / Uw;
                    pw = 1 !== jw ? Fw.currentValue.scale ? Fw.currentValue.scale(jw) : Fw.currentValue * jw : (Pw.animations.length > 1 || Pw.additiveAnimations.length > 0) && Fw.currentValue.clone ? Fw.currentValue.clone() : Fw.currentValue, uw && (pw.addToRef ? pw.addToRef(Dw, pw) : pw += Dw), ww = 1
                  }
                  for (let Fw = ww; Fw < Pw.animations.length; Fw++) {
                    const ww = Pw.animations[Fw],
                      Dw = ww.weight / Uw;
                    Dw && (ww.currentValue.scaleAndAddToRef ? ww.currentValue.scaleAndAddToRef(Dw, pw) : pw += ww.currentValue * Dw)
                  }
                  for (let Fw = 0; Fw < Pw.additiveAnimations.length; Fw++) {
                    const ww = Pw.additiveAnimations[Fw],
                      Uw = ww.weight;
                    Uw && (ww.currentValue.scaleAndAddToRef ? ww.currentValue.scaleAndAddToRef(Uw, pw) : pw += ww.currentValue * Uw)
                  }
                }
                Uw[ww] = pw
              }
              Uw._lateAnimationHolders = {}
            }
            ww._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ww.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ww, Pw) => ww.playOrder - Pw.playOrder))
      }, ww.prototype.beginWeightedAnimation = function(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Dw = arguments.length > 4 ? arguments[4] : void 0,
          uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          jw = arguments.length > 6 ? arguments[6] : void 0,
          pw = arguments.length > 7 ? arguments[7] : void 0,
          ow = arguments.length > 8 ? arguments[8] : void 0,
          Lw = arguments.length > 9 ? arguments[9] : void 0,
          Kw = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const tw = this.beginAnimation(ww, Pw, Uw, Dw, uw, jw, pw, !1, ow, Lw, Kw);
        return tw.weight = Fw, tw
      }, ww.prototype.beginAnimation = function(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          uw = arguments.length > 5 ? arguments[5] : void 0,
          jw = arguments.length > 6 ? arguments[6] : void 0,
          pw = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          ow = arguments.length > 8 ? arguments[8] : void 0,
          Lw = arguments.length > 9 ? arguments[9] : void 0,
          Kw = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Dw < 0) {
          const ww = Pw;
          Pw = Uw, Uw = ww, Dw = -Dw
        }
        Pw > Uw && (Dw = -Dw), pw && this.stopAnimation(ww, void 0, ow), jw || (jw = new fw(this, ww, Pw, Uw, Fw, Dw, uw, void 0, Lw, Kw));
        const tw = !ow || ow(ww);
        if (ww.animations && tw && jw.appendAnimations(ww, ww.animations), ww.getAnimatables) {
          const Kw = ww.getAnimatables();
          for (let ww = 0; ww < Kw.length; ww++) this.beginAnimation(Kw[ww], Pw, Uw, Fw, Dw, uw, jw, pw, ow, Lw)
        }
        return jw.reset(), jw
      }, ww.prototype.beginHierarchyAnimation = function(ww, Pw, Uw, Fw, Dw) {
        let uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          jw = arguments.length > 6 ? arguments[6] : void 0,
          pw = arguments.length > 7 ? arguments[7] : void 0,
          ow = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Lw = arguments.length > 9 ? arguments[9] : void 0,
          Kw = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const tw = ww.getDescendants(Pw),
          ew = [];
        ew.push(this.beginAnimation(ww, Uw, Fw, Dw, uw, jw, pw, ow, Lw, void 0, Kw));
        for (const Qw of tw) ew.push(this.beginAnimation(Qw, Uw, Fw, Dw, uw, jw, pw, ow, Lw, void 0, Kw));
        return ew
      }, ww.prototype.beginDirectAnimation = function(ww, Pw, Uw, Fw, Dw) {
        let uw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (uw < 0) {
          const ww = Uw;
          Uw = Fw, Fw = ww, uw = -uw
        }
        Uw > Fw && (uw = -uw);
        return new fw(this, ww, Uw, Fw, Dw, uw, arguments.length > 6 ? arguments[6] : void 0, Pw, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ww.prototype.beginDirectHierarchyAnimation = function(ww, Pw, Uw, Fw, Dw, uw, jw, pw, ow) {
        let Lw = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Kw = ww.getDescendants(Pw),
          tw = [];
        tw.push(this.beginDirectAnimation(ww, Uw, Fw, Dw, uw, jw, pw, ow, Lw));
        for (const ew of Kw) tw.push(this.beginDirectAnimation(ew, Uw, Fw, Dw, uw, jw, pw, ow, Lw));
        return tw
      }, ww.prototype.getAnimatableByTarget = function(ww) {
        for (let Pw = 0; Pw < this._activeAnimatables.length; Pw++)
          if (this._activeAnimatables[Pw].target === ww) return this._activeAnimatables[Pw];
        return null
      }, ww.prototype.getAllAnimatablesByTarget = function(ww) {
        const Pw = [];
        for (let Uw = 0; Uw < this._activeAnimatables.length; Uw++) this._activeAnimatables[Uw].target === ww && Pw.push(this._activeAnimatables[Uw]);
        return Pw
      }, ww.prototype.stopAnimation = function(ww, Pw, Uw) {
        const Fw = this.getAllAnimatablesByTarget(ww);
        for (const Dw of Fw) Dw.stop(Pw, Uw)
      }, ww.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ww = 0; ww < this._activeAnimatables.length; ww++) this._activeAnimatables[ww].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ww of this.animationGroups) ww.stop()
      })
    }
    fw.ProcessPausedAnimatables = !1;
    var Sw, iw = Uw(43087),
      kw = Uw(43349),
      xw = Uw(42965);
    class Gw extends kw.d {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ww) {
        (ww.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.cV(ww), this._markAsDirtyAndDecompose())
      }
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          jw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          pw = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ww, Pw.K4(), !1), this.name = ww, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Pw, this._localMatrix = Fw?.clone() ?? uw.d.Identity(), this._restMatrix = Dw ?? this._localMatrix.clone(), this._bindMatrix = jw ?? this._localMatrix.clone(), this._index = pw, this._absoluteMatrix = new uw.d, this._absoluteBindMatrix = new uw.d, this._absoluteInverseBindMatrix = new uw.d, this._finalMatrix = new uw.d, Pw.bones.push(this), this.setParent(Uw, !1), this._updateAbsoluteBindMatrices()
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
      set parent(ww) {
        this.setParent(ww)
      }
      setParent(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ww) {
          if (this.parent) {
            const ww = this.parent.children.indexOf(this); - 1 !== ww && this.parent.children.splice(ww, 1)
          }
          this._parentNode = ww, this.parent && this.parent.children.push(this), Pw && this._updateAbsoluteBindMatrices(), this.GFw()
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
      setRestMatrix(ww) {
        this._restMatrix.cV(ww)
      }
      setRestPose(ww) {
        this.setRestMatrix(ww)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ww) {
        this.TFw(ww)
      }
      setBindPose(ww) {
        this.setBindMatrix(ww)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const ww = uw.m.FY[0],
            Pw = uw.m.Quaternion[0],
            Uw = uw.m.FY[1];
          this.getRestMatrix().decompose(ww, Pw, Uw), this._linkedTransformNode.position.cV(Uw), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? uw.f.Identity(), this._linkedTransformNode.rotationQuaternion.cV(Pw), this._linkedTransformNode.xt.cV(ww)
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
      linkTransformNode(ww) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = ww, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.nDw
      }
      set position(ww) {
        this._decompose(), this.nDw.cV(ww), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(ww) {
        this.setRotation(ww)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(ww) {
        this.setRotationQuaternion(ww)
      }
      get xt() {
        return this.getScale()
      }
      set xt(ww) {
        this.setScale(ww)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = uw.o.Zero(), this._localRotation = uw.f.Zero(), this.nDw = uw.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.nDw))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, uw.d.ComposeToRef(this._localScaling, this._localRotation, this.nDw, this._localMatrix)) : this._needToCompose = !1)
      }
      TFw(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.cV(ww), Pw && this._updateAbsoluteBindMatrices(), Uw ? this._matrix = ww : this.GFw()
      }
      _updateAbsoluteBindMatrices(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ww || (ww = this._bindMatrix), this.parent ? ww.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.cV(ww), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Pw)
          for (let Uw = 0; Uw < this.children.length; Uw++) this.children[Uw]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      GFw() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.GFw(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.GFw(), this._needToDecompose = !0
      }
      _updatePosition(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0,
          Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Dw = this.getLocalMatrix();
        if (0 == Pw) Fw ? (Dw.addAtIndex(12, ww.x), Dw.addAtIndex(13, ww.y), Dw.addAtIndex(14, ww.z)) : Dw.setTranslationFromFloats(ww.x, ww.y, ww.z);
        else {
          const Pw = Gw._TmpMats[0],
            jw = Gw._TmpVecs[0];
          this.parent ? (Pw.cV(this.parent.getAbsoluteMatrix()), Uw && Pw.multiplyToRef(Uw.getWorldMatrix(), Pw)) : uw.d.IdentityToRef(Pw), Fw && Pw.setTranslationFromFloats(0, 0, 0), Pw.invert(), uw.o.TransformCoordinatesToRef(ww, Pw, jw), Fw ? (Dw.addAtIndex(12, jw.x), Dw.addAtIndex(13, jw.y), Dw.addAtIndex(14, jw.z)) : Dw.setTranslationFromFloats(jw.x, jw.y, jw.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ww, Pw, Uw, !0)
      }
      setPosition(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ww, Pw, Uw, !1)
      }
      setAbsolutePosition(ww, Pw) {
        this.setPosition(ww, 1, Pw)
      }
      scale(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Dw = this.getLocalMatrix(),
          jw = Gw._TmpMats[0];
        uw.d.ScalingToRef(ww, Pw, Uw, jw), jw.multiplyToRef(Dw, Dw), jw.invert();
        for (const uw of this.children) {
          const Fw = uw.getLocalMatrix();
          Fw.multiplyToRef(jw, Fw), Fw.multiplyAtIndex(12, ww), Fw.multiplyAtIndex(13, Pw), Fw.multiplyAtIndex(14, Uw), uw._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), Fw)
          for (const uw of this.children) uw.scale(ww, Pw, Uw, Fw)
      }
      setScale(ww) {
        this._decompose(), this._localScaling.cV(ww), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ww) {
        this._decompose(), ww.cV(this._localScaling)
      }
      setYawPitchRoll(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Dw = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === Fw) {
          const jw = Gw._TmpQuat;
          return uw.f.RotationYawPitchRollToRef(ww, Pw, Uw, jw), void this.setRotationQuaternion(jw, Fw, Dw)
        }
        const jw = Gw._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(jw, Dw)) return;
        const pw = Gw._TmpMats[1];
        uw.d.RotationYawPitchRollToRef(ww, Pw, Uw, pw), jw.multiplyToRef(pw, pw), this._rotateWithMatrix(pw, Fw, Dw)
      }
      rotate(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 ? arguments[3] : void 0;
        const Dw = Gw._TmpMats[0];
        Dw.setTranslationFromFloats(0, 0, 0), uw.d.RotationAxisToRef(ww, Pw, Dw), this._rotateWithMatrix(Dw, Uw, Fw)
      }
      setAxisAngle(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === Uw) {
          const Dw = Gw._TmpQuat;
          return uw.f.RotationAxisToRef(ww, Pw, Dw), void this.setRotationQuaternion(Dw, Uw, Fw)
        }
        const Dw = Gw._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Dw, Fw)) return;
        const jw = Gw._TmpMats[1];
        uw.d.RotationAxisToRef(ww, Pw, jw), Dw.multiplyToRef(jw, jw), this._rotateWithMatrix(jw, Uw, Fw)
      }
      setRotation(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ww.y, ww.x, ww.z, Pw, Uw)
      }
      setRotationQuaternion(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Pw) return this._decompose(), this._localRotation.cV(ww), void this._markAsDirtyAndCompose();
        const Fw = Gw._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Fw, Uw)) return;
        const Dw = Gw._TmpMats[1];
        uw.d.FromQuaternionToRef(ww, Dw), Fw.multiplyToRef(Dw, Dw), this._rotateWithMatrix(Dw, Pw, Uw)
      }
      setRotationMatrix(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Pw) {
          const Fw = Gw._TmpQuat;
          return uw.f.FromRotationMatrixToRef(ww, Fw), void this.setRotationQuaternion(Fw, Pw, Uw)
        }
        const Fw = Gw._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Fw, Uw)) return;
        const Dw = Gw._TmpMats[1];
        Dw.cV(ww), Fw.multiplyToRef(ww, Dw), this._rotateWithMatrix(Dw, Pw, Uw)
      }
      _rotateWithMatrix(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        const Fw = this.getLocalMatrix(),
          Dw = Fw.m[12],
          uw = Fw.m[13],
          jw = Fw.m[14],
          pw = this.getParent(),
          ow = Gw._TmpMats[3],
          Lw = Gw._TmpMats[4];
        pw && 1 == Pw ? (Uw ? (ow.cV(Uw.getWorldMatrix()), pw.getAbsoluteMatrix().multiplyToRef(ow, ow)) : ow.cV(pw.getAbsoluteMatrix()), Lw.cV(ow), Lw.invert(), Fw.multiplyToRef(ow, Fw), Fw.multiplyToRef(ww, Fw), Fw.multiplyToRef(Lw, Fw)) : 1 == Pw && Uw ? (ow.cV(Uw.getWorldMatrix()), Lw.cV(ow), Lw.invert(), Fw.multiplyToRef(ow, Fw), Fw.multiplyToRef(ww, Fw), Fw.multiplyToRef(Lw, Fw)) : Fw.multiplyToRef(ww, Fw), Fw.setTranslationFromFloats(Dw, uw, jw), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ww, Pw) {
        const Uw = Gw._TmpMats[2];
        return ww.cV(this.getAbsoluteMatrix()), Pw ? (ww.multiplyToRef(Pw.getWorldMatrix(), ww), uw.d.ScalingToRef(Pw.xt.x, Pw.xt.y, Pw.xt.z, Uw)) : uw.d.IdentityToRef(Uw), ww.invert(), !isNaN(ww.m[0]) && (Uw.multiplyAtIndex(0, this._scalingDeterminant), ww.multiplyToRef(Uw, ww), !0)
      }
      pH() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Uw = uw.o.Zero();
        return this.getPositionToRef(ww, Pw, Uw), Uw
      }
      getPositionToRef() {
        let ww = arguments.length > 1 ? arguments[1] : void 0,
          Pw = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ww = this.getLocalMatrix();
          Pw.x = ww.m[12], Pw.y = ww.m[13], Pw.z = ww.m[14]
        } else {
          const Uw = Gw._TmpMats[0].cV(this.getAbsoluteMatrix());
          ww && Uw.multiplyToRef(ww.getWorldMatrix(), Uw), Pw.x = Uw.m[12], Pw.y = Uw.m[13], Pw.z = Uw.m[14]
        }
      }
      getAbsolutePosition() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Pw = uw.o.Zero();
        return this.getPositionToRef(1, ww, Pw), Pw
      }
      getAbsolutePositionToRef(ww, Pw) {
        this.getPositionToRef(1, ww, Pw)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.cV(this._localMatrix);
          const ww = this._skeleton.getPoseMatrix();
          ww && this._absoluteMatrix.multiplyToRef(ww, this._absoluteMatrix)
        }
        const ww = this.children,
          Pw = ww.length;
        for (let Uw = 0; Uw < Pw; Uw++) ww[Uw].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      yFw(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Uw = uw.o.Zero();
        return this.getDirectionToRef(ww, Pw, Uw), Uw
      }
      getDirectionToRef(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        const Fw = Gw._TmpMats[0].cV(this.getAbsoluteMatrix());
        Pw && Fw.multiplyToRef(Pw.getWorldMatrix(), Fw), uw.o.TransformNormalToRef(ww, Fw, Uw), Uw.normalize()
      }
      getRotation() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Uw = uw.o.Zero();
        return this.getRotationToRef(ww, Pw, Uw), Uw
      }
      getRotationToRef() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        const Fw = Gw._TmpQuat;
        this.getRotationQuaternionToRef(ww, Pw, Fw), Fw.toEulerAnglesToRef(Uw)
      }
      getRotationQuaternion() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Uw = uw.f.Identity();
        return this.getRotationQuaternionToRef(ww, Pw, Uw), Uw
      }
      getRotationQuaternionToRef() {
        let ww = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pw = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Pw.cV(this._localRotation);
        else {
          const Uw = Gw._TmpMats[0],
            Fw = this.getAbsoluteMatrix();
          ww ? Fw.multiplyToRef(ww.getWorldMatrix(), Uw) : Uw.cV(Fw), Uw.multiplyAtIndex(0, this._scalingDeterminant), Uw.multiplyAtIndex(1, this._scalingDeterminant), Uw.multiplyAtIndex(2, this._scalingDeterminant), Uw.decompose(void 0, Pw, void 0)
        }
      }
      getRotationMatrix() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 ? arguments[1] : void 0;
        const Uw = uw.d.Identity();
        return this.getRotationMatrixToRef(ww, Pw, Uw), Uw
      }
      getRotationMatrixToRef() {
        let ww = arguments.length > 1 ? arguments[1] : void 0,
          Pw = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Pw);
        else {
          const Uw = Gw._TmpMats[0],
            Fw = this.getAbsoluteMatrix();
          ww ? Fw.multiplyToRef(ww.getWorldMatrix(), Uw) : Uw.cV(Fw), Uw.multiplyAtIndex(0, this._scalingDeterminant), Uw.multiplyAtIndex(1, this._scalingDeterminant), Uw.multiplyAtIndex(2, this._scalingDeterminant), Uw.getRotationMatrixToRef(Pw)
        }
      }
      getAbsolutePositionFromLocal(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Uw = uw.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(ww, Pw, Uw), Uw
      }
      getAbsolutePositionFromLocalToRef(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        const Fw = Gw._TmpMats[0].cV(this.getAbsoluteMatrix());
        Pw && Fw.multiplyToRef(Pw.getWorldMatrix(), Fw), uw.o.TransformCoordinatesToRef(ww, Fw, Uw)
      }
      getLocalPositionFromAbsolute(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Uw = uw.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ww, Pw, Uw), Uw
      }
      getLocalPositionFromAbsoluteToRef(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        const Fw = Gw._TmpMats[0].cV(this.getAbsoluteMatrix());
        Pw && Fw.multiplyToRef(Pw.getWorldMatrix(), Fw), Fw.invert(), uw.o.TransformCoordinatesToRef(ww, Fw, Uw)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ww = this._skeleton.bones.indexOf(this);
        if (-1 !== ww && this._skeleton.bones.splice(ww, 1), this._parentNode && this._parentNode.children) {
          const ww = this._parentNode.children,
            Pw = ww.indexOf(this); - 1 !== Pw && ww.splice(Pw, 1)
        }
        super.dispose()
      }
    }
    Gw._TmpVecs = (0, iw.e)(2, uw.o.Zero), Gw._TmpQuat = uw.f.Identity(), Gw._TmpMats = (0, iw.e)(5, uw.d.Identity), (Sw = Gw.prototype).copyAnimationRange ?? (Sw.copyAnimationRange = (0, xw.g)("Bone", "copyAnimationRange"));
    var vw = Uw(43197);
    let Cw = !1;
    var yw = Uw(43060),
      Rw = Uw(43436),
      Ow = Uw(43447),
      Tw = Uw(43442),
      Jw = Uw(43241);

    function Vw(ww, Pw) {
      const Uw = (0, Qw.x)(0, 1);
      Kw.h.LerpToRef(Pw.color1, Pw.color2, Uw, ww.color)
    }

    function rw(ww, Pw) {
      Pw.colorDead.subtractToRef(ww.color, Pw._colorDiff), Pw._colorDiff.scaleToRef(1 / ww.lifeTime, ww.colorStep)
    }

    function Iw(ww, Pw) {
      ww._properties.currentColorGradient = Pw._colorGradients[0], ww._properties.currentColorGradient.getColorToRef(ww.color), ww._properties.currentColor1.cV(ww.color), Pw._colorGradients.length > 1 ? Pw._colorGradients[1].getColorToRef(ww._properties.currentColor2) : ww._properties.currentColor2.cV(ww.color)
    }

    function Xw(ww, Pw) {
      const Uw = Pw._colorGradients;
      Fw.l.GetCurrentGradient(Pw._ratio, Uw, ((Pw, Uw, Fw) => {
        Pw !== ww._properties.currentColorGradient && (ww._properties.currentColor1.cV(ww._properties.currentColor2), Uw.getColorToRef(ww._properties.currentColor2), ww._properties.currentColorGradient = Pw), Kw.h.LerpToRef(ww._properties.currentColor1, ww._properties.currentColor2, Fw, ww.color), ww.color.a < 0 && (ww.color.a = 0)
      }))
    }

    function Nw(ww, Pw) {
      ww.colorStep.scaleToRef(Pw._scaledUpdateSpeed, Pw._scaledColorStep), ww.color.addInPlace(Pw._scaledColorStep), ww.color.a < 0 && (ww.color.a = 0)
    }

    function bw(ww, Pw) {
      Fw.l.GetCurrentGradient(Pw._ratio, Pw._angularSpeedGradients, ((Pw, Uw, Fw) => {
        Pw !== ww._properties.currentAngularSpeedGradient && (ww._properties.currentAngularSpeed1 = ww._properties.currentAngularSpeed2, ww._properties.currentAngularSpeed2 = Uw.getFactor(), ww._properties.currentAngularSpeedGradient = Pw), ww.angularSpeed = (0, Qw.p)(ww._properties.currentAngularSpeed1, ww._properties.currentAngularSpeed2, Fw)
      }))
    }

    function wP(ww, Pw) {
      ww.angle += ww.angularSpeed * Pw._scaledUpdateSpeed
    }

    function PP(ww, Pw) {
      Pw.particleEmitterType.startDirectionFunction(Pw._emitterWorldMatrix, ww.direction, ww, Pw.isLocal, Pw._emitterInverseWorldMatrix)
    }

    function UP(ww, Pw) {
      Pw.startDirectionFunction(Pw._emitterWorldMatrix, ww.direction, ww, Pw.isLocal)
    }

    function FP(ww, Pw) {
      ww._properties.currentVelocityGradient = Pw._velocityGradients[0], ww._properties.currentVelocity1 = ww._properties.currentVelocityGradient.getFactor(), Pw._velocityGradients.length > 1 ? ww._properties.currentVelocity2 = Pw._velocityGradients[1].getFactor() : ww._properties.currentVelocity2 = ww._properties.currentVelocity1
    }

    function DP(ww, Pw) {
      ww._properties.currentLimitVelocityGradient = Pw._limitVelocityGradients[0], ww._properties.currentLimitVelocity1 = ww._properties.currentLimitVelocityGradient.getFactor(), Pw._limitVelocityGradients.length > 1 ? ww._properties.currentLimitVelocity2 = Pw._limitVelocityGradients[1].getFactor() : ww._properties.currentLimitVelocity2 = ww._properties.currentLimitVelocity1
    }

    function uP(ww, Pw) {
      Fw.l.GetCurrentGradient(Pw._ratio, Pw._velocityGradients, ((Pw, Uw, Fw) => {
        Pw !== ww._properties.currentVelocityGradient && (ww._properties.currentVelocity1 = ww._properties.currentVelocity2, ww._properties.currentVelocity2 = Uw.getFactor(), ww._properties.currentVelocityGradient = Pw), ww._properties.directionScale *= (0, Qw.p)(ww._properties.currentVelocity1, ww._properties.currentVelocity2, Fw)
      }))
    }

    function jP(ww, Pw) {
      Fw.l.GetCurrentGradient(Pw._ratio, Pw._limitVelocityGradients, ((Uw, Fw, Dw) => {
        Uw !== ww._properties.currentLimitVelocityGradient && (ww._properties.currentLimitVelocity1 = ww._properties.currentLimitVelocity2, ww._properties.currentLimitVelocity2 = Fw.getFactor(), ww._properties.currentLimitVelocityGradient = Uw);
        const uw = (0, Qw.p)(ww._properties.currentLimitVelocity1, ww._properties.currentLimitVelocity2, Dw);
        ww.direction.length() > uw && ww.direction.scaleInPlace(Pw.limitVelocityDamping)
      }))
    }

    function pP(ww) {
      ww.direction.scaleToRef(ww._properties.directionScale, ww._properties.scaledDirection)
    }

    function oP(ww, Pw) {
      Pw.particleEmitterType.startPositionFunction(Pw._emitterWorldMatrix, ww.position, ww, Pw.isLocal)
    }

    function LP(ww, Pw) {
      Pw.startPositionFunction(Pw._emitterWorldMatrix, ww.position, ww, Pw.isLocal)
    }

    function KP(ww, Pw) {
      ww._properties.localPosition ? ww._properties.localPosition.cV(ww.position) : ww._properties.localPosition = ww.position.clone(), uw.o.TransformCoordinatesToRef(ww._properties.localPosition, Pw._emitterWorldMatrix, ww.position)
    }

    function tP(ww, Pw) {
      Pw.isLocal && ww._properties.localPosition ? (ww._properties.localPosition.addInPlace(ww._properties.scaledDirection), uw.o.TransformCoordinatesToRef(ww._properties.localPosition, Pw._emitterWorldMatrix, ww.position)) : ww.position.addInPlace(ww._properties.scaledDirection)
    }

    function eP(ww, Pw) {
      ww._properties.currentDragGradient = Pw._dragGradients[0], ww._properties.currentDrag1 = ww._properties.currentDragGradient.getFactor(), Pw._dragGradients.length > 1 ? ww._properties.currentDrag2 = Pw._dragGradients[1].getFactor() : ww._properties.currentDrag2 = ww._properties.currentDrag1
    }

    function QP(ww, Pw) {
      Fw.l.GetCurrentGradient(Pw._ratio, Pw._dragGradients, ((Pw, Uw, Fw) => {
        Pw !== ww._properties.currentDragGradient && (ww._properties.currentDrag1 = ww._properties.currentDrag2, ww._properties.currentDrag2 = Uw.getFactor(), ww._properties.currentDragGradient = Pw);
        const Dw = (0, Qw.p)(ww._properties.currentDrag1, ww._properties.currentDrag2, Fw);
        ww._properties.scaledDirection.scaleInPlace(1 - Dw)
      }))
    }

    function hP(ww, Pw) {
      ww._properties.randomNoiseCoordinates1 && ww._properties.randomNoiseCoordinates2 ? (ww._properties.randomNoiseCoordinates1.dUw(Math.random(), Math.random(), Math.random()), ww._properties.randomNoiseCoordinates2.dUw(Math.random(), Math.random(), Math.random())) : (ww._properties.randomNoiseCoordinates1 = new uw.o(Math.random(), Math.random(), Math.random()), ww._properties.randomNoiseCoordinates2 = new uw.o(Math.random(), Math.random(), Math.random()))
    }

    function EP(ww, Pw) {
      const Uw = Pw._noiseTextureData,
        Fw = Pw._noiseTextureSize;
      if (Uw && Fw && ww._properties.randomNoiseCoordinates1 && ww._properties.randomNoiseCoordinates2) {
        const Dw = Pw._fetchR(ww._properties.randomNoiseCoordinates1.x, ww._properties.randomNoiseCoordinates1.y, Fw.width, Fw.height, Uw),
          jw = Pw._fetchR(ww._properties.randomNoiseCoordinates1.z, ww._properties.randomNoiseCoordinates2.x, Fw.width, Fw.height, Uw),
          pw = Pw._fetchR(ww._properties.randomNoiseCoordinates2.y, ww._properties.randomNoiseCoordinates2.z, Fw.width, Fw.height, Uw),
          ow = uw.m.FY[0],
          Lw = uw.m.FY[1];
        ow.dUw((2 * Dw - 1) * Pw.noiseStrength.x, (2 * jw - 1) * Pw.noiseStrength.y, (2 * pw - 1) * Pw.noiseStrength.z), ow.scaleToRef(Pw._tempScaledUpdateSpeed, Lw), ww.direction.addInPlace(Lw)
      }
    }

    function ZP(ww, Pw) {
      Pw.gravity.scaleToRef(Pw._tempScaledUpdateSpeed, Pw._scaledGravity), ww.direction.addInPlace(Pw._scaledGravity)
    }

    function gP(ww, Pw) {
      ww.size = (0, Qw.x)(Pw.minSize, Pw.maxSize), ww.scale.dUw((0, Qw.x)(Pw.minScaleX, Pw.maxScaleX), (0, Qw.x)(Pw.minScaleY, Pw.maxScaleY))
    }

    function WP(ww, Pw) {
      ww._properties.currentSizeGradient = Pw._sizeGradients[0], ww._properties.currentSize1 = ww._properties.currentSizeGradient.getFactor(), ww.size = ww._properties.currentSize1, Pw._sizeGradients.length > 1 ? ww._properties.currentSize2 = Pw._sizeGradients[1].getFactor() : ww._properties.currentSize2 = ww._properties.currentSize1, ww.scale.dUw((0, Qw.x)(Pw.minScaleX, Pw.maxScaleX), (0, Qw.x)(Pw.minScaleY, Pw.maxScaleY))
    }

    function nP(ww, Pw) {
      const Uw = Pw._actualFrame / Pw.targetStopDuration;
      Fw.l.GetCurrentGradient(Uw, Pw._startSizeGradients, ((Uw, Fw, Dw) => {
        Uw !== Pw._currentStartSizeGradient && (Pw._currentStartSize1 = Pw._currentStartSize2, Pw._currentStartSize2 = Fw.getFactor(), Pw._currentStartSizeGradient = Uw);
        const uw = (0, Qw.p)(Pw._currentStartSize1, Pw._currentStartSize2, Dw);
        ww.scale.scaleInPlace(uw)
      }))
    }

    function sP(ww, Pw) {
      Fw.l.GetCurrentGradient(Pw._ratio, Pw._sizeGradients, ((Pw, Uw, Fw) => {
        Pw !== ww._properties.currentSizeGradient && (ww._properties.currentSize1 = ww._properties.currentSize2, ww._properties.currentSize2 = Uw.getFactor(), ww._properties.currentSizeGradient = Pw), ww.size = (0, Qw.p)(ww._properties.currentSize1, ww._properties.currentSize2, Fw)
      }))
    }

    function aP(ww, Pw) {
      ww.remapData = new uw.s(0, 1, 0, 1)
    }

    function AP(ww, Pw) {
      Pw._colorRemapGradients && Pw._colorRemapGradients.length > 0 && Fw.l.GetCurrentGradient(Pw._ratio, Pw._colorRemapGradients, ((Pw, Uw, Fw) => {
        const Dw = (0, Qw.p)(Pw.factor1, Uw.factor1, Fw),
          uw = (0, Qw.p)(Pw.factor2, Uw.factor2, Fw);
        ww.remapData.x = Dw, ww.remapData.y = uw - Dw
      })), Pw._alphaRemapGradients && Pw._alphaRemapGradients.length > 0 && Fw.l.GetCurrentGradient(Pw._ratio, Pw._alphaRemapGradients, ((Pw, Uw, Fw) => {
        const Dw = (0, Qw.p)(Pw.factor1, Uw.factor1, Fw),
          uw = (0, Qw.p)(Pw.factor2, Uw.factor2, Fw);
        ww.remapData.z = Dw, ww.remapData.w = uw - Dw
      }))
    }

    function lP(ww, Pw) {
      const Uw = (0, Qw.e)(Pw._actualFrame / Pw.targetStopDuration);
      Fw.l.GetCurrentGradient(Uw, Pw._lifeTimeGradients, ((Pw, Fw) => {
        const Dw = Pw,
          uw = Fw,
          jw = Dw.getFactor(),
          pw = uw.getFactor(),
          ow = (Uw - Dw.gradient) / (uw.gradient - Dw.gradient);
        ww.lifeTime = (0, Qw.p)(jw, pw, ow)
      })), Pw._emitPower = (0, Qw.x)(Pw.minEmitPower, Pw.maxEmitPower)
    }

    function dP(ww, Pw) {
      ww.lifeTime = (0, Qw.x)(Pw.minLifeTime, Pw.maxLifeTime), Pw._emitPower = (0, Qw.x)(Pw.minEmitPower, Pw.maxEmitPower)
    }

    function HP(ww, Pw) {
      0 === Pw._emitPower ? (ww._properties.initialDirection ? ww._properties.initialDirection.cV(ww.direction) : ww._properties.initialDirection = ww.direction.clone(), ww.direction.set(0, 0, 0)) : (ww._properties.initialDirection = null, ww.direction.scaleInPlace(Pw._emitPower)), ww.direction.addInPlace(Pw._inheritedVelocityOffset)
    }

    function qP(ww, Pw) {
      ww.angularSpeed = (0, Qw.x)(Pw.minAngularSpeed, Pw.maxAngularSpeed), ww.angle = (0, Qw.x)(Pw.minInitialRotation, Pw.maxInitialRotation)
    }

    function MP(ww, Pw) {
      ww._properties.currentAngularSpeedGradient = Pw._angularSpeedGradients[0], ww.angularSpeed = ww._properties.currentAngularSpeedGradient.getFactor(), ww._properties.currentAngularSpeed1 = ww.angularSpeed, Pw._angularSpeedGradients.length > 1 ? ww._properties.currentAngularSpeed2 = Pw._angularSpeedGradients[1].getFactor() : ww._properties.currentAngularSpeed2 = ww._properties.currentAngularSpeed1, ww.angle = (0, Qw.x)(Pw.minInitialRotation, Pw.maxInitialRotation)
    }

    function mP(ww, Pw) {
      ww._properties.initialStartSpriteCellId = Pw.startSpriteCellID, ww._properties.initialEndSpriteCellId = Pw.endSpriteCellID, ww._properties.initialSpriteCellLoop = Pw.spriteCellLoop
    }

    function fP(ww, Pw) {
      ww.previousItem = Pw.previousItem, ww.nextItem = Pw, Pw.previousItem && (Pw.previousItem.nextItem = ww), Pw.previousItem = ww
    }

    function BP(ww, Pw) {
      ww.previousItem = Pw, ww.nextItem = Pw.nextItem, Pw.nextItem && (Pw.nextItem.previousItem = ww), Pw.nextItem = ww
    }

    function zP(ww) {
      ww.previousItem && (ww.previousItem.nextItem = ww.nextItem), ww.nextItem && (ww.nextItem.previousItem = ww.previousItem)
    }
    var YP = Uw(43498);
    class SP extends lw {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ww) {
        this._startDirectionFunction !== ww && (this._startDirectionFunction = ww, this._directionCreation.process = ww ? UP : PP)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ww) {
        this._startPositionFunction !== ww && (this._startPositionFunction = ww, this._positionCreation.process = ww ? LP : oP)
      }
      set onDispose(ww) {
        this._onDisposeObserver && this.u6.remove(this._onDisposeObserver), this._onDisposeObserver = this.u6.add(ww)
      }
      get xI() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ww) {
        this._useRampGradients !== ww && (this._useRampGradients = ww, this._resetEffect(), ww ? (this._rampCreation = {
          process: aP,
          previousItem: null,
          nextItem: null
        }, BP(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: AP,
          previousItem: null,
          nextItem: null
        }, BP(this._remapGradientProcessing, this._gravityProcessing))) : (zP(this._rampCreation), zP(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ww) {
        this._isLocal !== ww && (this._isLocal = ww, ww ? (this._isLocalCreation = {
          process: KP,
          previousItem: null,
          nextItem: null
        }, BP(this._isLocalCreation, this._positionCreation)) : zP(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(ww) {
        this._animationSheetEnabled !== ww && (this._animationSheetEnabled = ww, ww ? (this._sheetCreation = {
          process: mP,
          previousItem: null,
          nextItem: null
        }, BP(this._sheetCreation, this._colorDeadCreation)) : zP(this._sheetCreation), this._reset())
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
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ww]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ww] ?? this._customWrappers[0]
      }
      setCustomEffect(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Pw] = new Rw.e(this._engine), this._customWrappers[Pw].effect = ww, this._customWrappers[Pw].drawContext && (this._customWrappers[Pw].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Dw.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(ww) {
        if (this.noiseTexture !== ww) {
          if (this._noiseTexture = ww, !ww) return zP(this._noiseCreation), void zP(this._noiseProcessing);
          this._noiseCreation = {
            process: hP,
            previousItem: null,
            nextItem: null
          }, BP(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: EP,
            previousItem: null,
            nextItem: null
          }, BP(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          jw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          Lw = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Cw || (Cw = !0, Yw(vw.f, Gw)), (0, yw.d)(), super(ww), this._emitterInverseWorldMatrix = uw.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new uw.o, this.u6 = new Dw.c, this.onStoppedObservable = new Dw.c, this.onStartedObservable = new Dw.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Kw.h(0, 0, 0, 0), this._colorDiff = new Kw.h(0, 0, 0, 0), this._scaledGravity = uw.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ww => {}, this.recycleParticle = ww => {
          const Pw = this._particles.pop();
          Pw !== ww && Pw.copyTo(ww), Pw.metadata = null, this._stockParticles.push(Pw)
        }, this._createParticle = () => {
          let ww;
          return 0 !== this._stockParticles.length ? (ww = this._stockParticles.pop(), ww._reset()) : ww = new Hw(this), this._prepareParticle(ww), ww
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Pw, this._epsilon = pw, Uw && "Scene" !== Uw.getClassName() ? (this._engine = Uw, this.defaultProjectionMatrix = uw.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Uw || ow.d.LastCreatedScene, this._engine = this._scene.jW(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.aY.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: dP,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: oP,
          previousItem: null,
          nextItem: null
        }, BP(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: PP,
          previousItem: null,
          nextItem: null
        }, BP(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: HP,
          previousItem: null,
          nextItem: null
        }, BP(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: gP,
          previousItem: null,
          nextItem: null
        }, BP(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: qP,
          previousItem: null,
          nextItem: null
        }, BP(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: Vw,
          previousItem: null,
          nextItem: null
        }, BP(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: rw,
          previousItem: null,
          nextItem: null
        }, BP(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, Lw || (this._colorProcessing = {
          process: Nw,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: wP,
          previousItem: null,
          nextItem: null
        }, BP(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: pP,
          previousItem: null,
          nextItem: null
        }, BP(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: tP,
          previousItem: null,
          nextItem: null
        }, BP(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: ZP,
          previousItem: null,
          nextItem: null
        }, BP(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = jw, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Rw.e(this._engine)
        }, this._customWrappers[0].effect = Fw, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new tw.d, this.updateFunction = ww => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ww => {
            this._noiseTextureData = ww
          })));
          const Pw = ww === this._particles;
          for (let Uw = 0; Uw < ww.length; Uw++) {
            const Fw = ww[Uw];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Dw = Fw.age;
            if (Fw.age += this._tempScaledUpdateSpeed, Fw.age > Fw.lifeTime) {
              const ww = Fw.age - Dw,
                Pw = Fw.lifeTime - Dw;
              this._tempScaledUpdateSpeed = Pw * this._tempScaledUpdateSpeed / ww, Fw.age = Fw.lifeTime
            }
            this._ratio = Fw.age / Fw.lifeTime, Fw._properties.directionScale = this._tempScaledUpdateSpeed;
            let uw = this._updateQueueStart;
            for (; uw;) uw.process(Fw, this), uw = uw.nextItem;
            if (this._isAnimationSheetEnabled && !Lw && Fw.updateCellIndex(), Fw._inheritParticleInfoToSubEmitters(), Fw.age >= Fw.lifeTime) {
              if (this._emitFromParticle(Fw), Fw._properties.attachedSubEmitters) {
                for (const ww of Fw._properties.attachedSubEmitters) ww.particleSystem.disposeOnStop = !0, ww.particleSystem.stop();
                Fw._properties.attachedSubEmitters = null
              }
              this.recycleParticle(Fw), Pw && Uw--
            } else;
          }
        }
      }
      serialize(ww) {
        throw new Error("Method not implemented.")
      }
      clone(ww, Pw) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = lP : this._lifeTimeCreation.process = dP
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: nP,
          previousItem: null,
          nextItem: null
        }, BP(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (zP(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ww) {
        this.targetStopDuration !== ww && (this._targetStopDuration = ww, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ww, Pw, Uw) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ww, Pw, Uw), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ww) {
        return this._removeFactorGradient(this._lifeTimeGradients, ww), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ww, Pw, Uw) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = WP, this._sizeGradientProcessing = {
          process: sP,
          previousItem: null,
          nextItem: null
        }, fP(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ww, Pw, Uw), this
      }
      removeSizeGradient(ww) {
        return this._removeFactorGradient(this._sizeGradients, ww), 0 === this._sizeGradients?.length && (zP(this._sizeGradientProcessing), this._sizeCreation.process = gP), this
      }
      addColorRemapGradient(ww, Pw, Uw) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ww, Pw, Uw), this
      }
      removeColorRemapGradient(ww) {
        return this._removeFactorGradient(this._colorRemapGradients, ww), this
      }
      addAlphaRemapGradient(ww, Pw, Uw) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ww, Pw, Uw), this
      }
      removeAlphaRemapGradient(ww) {
        return this._removeFactorGradient(this._alphaRemapGradients, ww), this
      }
      addAngularSpeedGradient(ww, Pw, Uw) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = MP, this._angularSpeedGradientProcessing = {
          process: bw,
          previousItem: null,
          nextItem: null
        }, fP(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ww, Pw, Uw), this
      }
      removeAngularSpeedGradient(ww) {
        return this._removeFactorGradient(this._angularSpeedGradients, ww), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = qP, zP(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ww, Pw, Uw) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: FP,
          previousItem: null,
          nextItem: null
        }, BP(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: uP,
          previousItem: null,
          nextItem: null
        }, fP(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ww, Pw, Uw), this
      }
      removeVelocityGradient(ww) {
        return this._removeFactorGradient(this._velocityGradients, ww), 0 === this._velocityGradients?.length && (zP(this._velocityCreation), zP(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ww, Pw, Uw) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: DP,
          previousItem: null,
          nextItem: null
        }, BP(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: jP,
          previousItem: null,
          nextItem: null
        }, BP(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ww, Pw, Uw), this
      }
      removeLimitVelocityGradient(ww) {
        return this._removeFactorGradient(this._limitVelocityGradients, ww), 0 === this._limitVelocityGradients?.length && (zP(this._limitVelocityCreation), zP(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ww, Pw, Uw) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: eP,
          previousItem: null,
          nextItem: null
        }, fP(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: QP,
          previousItem: null,
          nextItem: null
        }, fP(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ww, Pw, Uw), this
      }
      removeDragGradient(ww) {
        return this._removeFactorGradient(this._dragGradients, ww), 0 === this._dragGradients?.length && (zP(this._dragCreation), zP(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ww, Pw, Uw) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ww, Pw, Uw), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ww) {
        return this._removeFactorGradient(this._startSizeGradients, ww), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ww = new Uint8Array(4 * this._rawTextureWidth),
          Pw = Kw.k.Color3[0];
        for (let Uw = 0; Uw < this._rawTextureWidth; Uw++) {
          const Dw = Uw / this._rawTextureWidth;
          Fw.l.GetCurrentGradient(Dw, this._rampGradients, ((Fw, Dw, uw) => {
            Kw.e.LerpToRef(Fw.color, Dw.color, uw, Pw), ww[4 * Uw] = 255 * Pw.r, ww[4 * Uw + 1] = 255 * Pw.g, ww[4 * Uw + 2] = 255 * Pw.b, ww[4 * Uw + 3] = 255
          }))
        }
        this._rampGradientsTexture = pw.d.CreateRGBATexture(ww, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ww, Pw) => ww.gradient < Pw.gradient ? -1 : ww.gradient > Pw.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ww, Pw) {
        this._rampGradients || (this._rampGradients = []);
        const Uw = new Fw.e(ww, Pw);
        return this._rampGradients.push(Uw), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ww) {
        return this._removeGradientAndTexture(ww, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ww, Pw, Uw) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Iw, this._colorProcessing.process = Xw);
        const Dw = new Fw.b(ww, Pw, Uw);
        return this._colorGradients.push(Dw), this._colorGradients.sort(((ww, Pw) => ww.gradient < Pw.gradient ? -1 : ww.gradient > Pw.gradient ? 1 : 0)), this
      }
      removeColorGradient(ww) {
        if (!this._colorGradients) return this;
        let Pw = 0;
        for (const Uw of this._colorGradients) {
          if (Uw.gradient === ww) {
            this._colorGradients.splice(Pw, 1);
            break
          }
          Pw++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = Vw, this._colorProcessing.process = Nw), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ww of this._drawWrappers)
            if (ww)
              for (const Pw of ww) Pw?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ww, Pw, Uw, Fw, Dw) {
        return Dw[4 * (((ww = .5 * Math.abs(ww) + .5) * Uw % Uw | 0) + ((Pw = .5 * Math.abs(Pw) + .5) * Fw % Fw | 0) * Uw)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const ww = this._engine,
          Pw = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Pw), this._vertexBuffer = new jw.d(ww, this._vertexData, !0, Pw);
        let Uw = 0;
        const Fw = this._vertexBuffer.createVertexBuffer(jw.l.PositionKind, Uw, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[jw.l.PositionKind] = Fw, Uw += 3;
        const Dw = this._vertexBuffer.createVertexBuffer(jw.l.ColorKind, Uw, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[jw.l.ColorKind] = Dw, Uw += 4;
        const uw = this._vertexBuffer.createVertexBuffer("angle", Uw, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = uw, Uw += 1;
        const pw = this._vertexBuffer.createVertexBuffer("size", Uw, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = pw, Uw += 2, this._isAnimationSheetEnabled) {
          const ww = this._vertexBuffer.createVertexBuffer("cellIndex", Uw, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ww, Uw += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ww = this._vertexBuffer.createVertexBuffer("direction", Uw, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ww, Uw += 3
        }
        if (this._useRampGradients) {
          const ww = this._vertexBuffer.createVertexBuffer("remapData", Uw, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ww, Uw += 4
        }
        let ow;
        if (this._useInstancing) {
          const Pw = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new jw.d(ww, Pw, !1, 2), ow = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else ow = this._vertexBuffer.createVertexBuffer("offset", Uw, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = ow, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ww = [],
          Pw = [];
        let Uw = 0;
        for (let Fw = 0; Fw < this._capacity; Fw++) ww.push(Uw), ww.push(Uw + 1), ww.push(Uw + 2), ww.push(Uw), ww.push(Uw + 2), ww.push(Uw + 3), Pw.push(Uw, Uw + 1, Uw + 1, Uw + 2, Uw + 2, Uw + 3, Uw + 3, Uw, Uw, Uw + 3), Uw += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ww), this._linesIndexBuffer = this._engine.createIndexBuffer(Pw)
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
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (ww) return this.startDelay = ww, void setTimeout((() => {
          this.start(0)
        }), ww);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const ww = this.noiseTexture;
          if (ww && ww.onGeneratedObservable) ww.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let Pw = 0; Pw < this.preWarmCycles; Pw++) this.animate(!0), ww.render()
            }))
          }));
          else
            for (let Pw = 0; Pw < this.preWarmCycles; Pw++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(ww))
      }
      _postStop(ww) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(ww, Pw, Uw, Fw) {
        let Dw = ww * this._vertexBufferSize;
        const jw = uw.m.FY[0].cV(this._scene?.floatingOriginOffset || uw.o.ZeroReadOnly);
        if (this._vertexData[Dw++] = Pw.position.x + this.worldOffset.x - jw.x, this._vertexData[Dw++] = Pw.position.y + this.worldOffset.y - jw.y, this._vertexData[Dw++] = Pw.position.z + this.worldOffset.z - jw.z, this._vertexData[Dw++] = Pw.color.r, this._vertexData[Dw++] = Pw.color.g, this._vertexData[Dw++] = Pw.color.b, this._vertexData[Dw++] = Pw.color.a, this._vertexData[Dw++] = Pw.angle, this._vertexData[Dw++] = Pw.scale.x * Pw.size, this._vertexData[Dw++] = Pw.scale.y * Pw.size, this._isAnimationSheetEnabled && (this._vertexData[Dw++] = Pw.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Dw++] = Pw.direction.x, this._vertexData[Dw++] = Pw.direction.y, this._vertexData[Dw++] = Pw.direction.z);
        else if (Pw._properties.initialDirection) {
          let ww = Pw._properties.initialDirection;
          this.isLocal && (uw.o.TransformNormalToRef(ww, this._emitterWorldMatrix, uw.m.FY[0]), ww = uw.m.FY[0]), 0 === ww.x && 0 === ww.z && (ww.x = .001), this._vertexData[Dw++] = ww.x, this._vertexData[Dw++] = ww.y, this._vertexData[Dw++] = ww.z
        } else {
          let ww = Pw.direction;
          this.isLocal && (uw.o.TransformNormalToRef(ww, this._emitterWorldMatrix, uw.m.FY[0]), ww = uw.m.FY[0]), 0 === ww.x && 0 === ww.z && (ww.x = .001), this._vertexData[Dw++] = ww.x, this._vertexData[Dw++] = ww.y, this._vertexData[Dw++] = ww.z
        }
        this._useRampGradients && Pw.remapData && (this._vertexData[Dw++] = Pw.remapData.x, this._vertexData[Dw++] = Pw.remapData.y, this._vertexData[Dw++] = Pw.remapData.z, this._vertexData[Dw++] = Pw.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === Uw ? Uw = this._epsilon : 1 === Uw && (Uw = 1 - this._epsilon), 0 === Fw ? Fw = this._epsilon : 1 === Fw && (Fw = 1 - this._epsilon)), this._vertexData[Dw++] = Uw, this._vertexData[Dw] = Fw)
      }
      _prepareParticle(ww) {}
      _createNewOnes(ww) {
        let Pw;
        for (let Uw = 0; Uw < ww && this._particles.length !== this._capacity; Uw++) {
          Pw = this._createParticle(), this._particles.push(Pw);
          let ww = this._createQueueStart;
          for (; ww;) ww.process(Pw, this), ww = ww.nextItem;
          Pw._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ww) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ww = this.emitter;
          this._emitterWorldMatrix = ww.getWorldMatrix()
        } else {
          const ww = this.emitter;
          this._emitterWorldMatrix = uw.d.Translation(ww.x, ww.y, ww.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ww)
      }
      static _GetAttributeNamesOrOptions() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = [jw.l.PositionKind, jw.l.ColorKind, "angle", "offset", "size"];
        return ww && Fw.push("cellIndex"), Pw || Fw.push("direction"), Uw && Fw.push("remapData"), Fw
      }
      static _GetEffectCreationOptions() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, Ow.e)(Fw), ww && Fw.push("particlesInfos"), Pw && Fw.push("logarithmicDepthConstant"), Uw && (Fw.push("vFogInfos"), Fw.push("vFogColor")), Fw
      }
      fillDefines(ww, Pw) {
        let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, Ow.m)(this, this._scene, ww), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ww.push("#define FOG")), this._isAnimationSheetEnabled && ww.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ww.push("#define LOGARITHMICDEPTH"), Pw === lw.BLENDMODE_MULTIPLY && ww.push("#define BLENDMULTIPLYMODE"), this.isLocal && ww.push("#define LOCAL"), this._useRampGradients && ww.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ww.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            ww.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            ww.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && ww.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            ww.push("#define BILLBOARDMODE_ALL")
        }
        Uw && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ww.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ww, Pw, Uw) {
        Pw.push(...SP._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ww.push(...SP._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), Uw.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Jw.f)(ww, this._imageProcessingConfigurationDefines), (0, Jw.d)(Uw, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ww) {
        var Pw;
        const Uw = this._getCustomDrawWrapper(ww);
        if (Uw?.effect) return Uw;
        const Fw = [];
        this.fillDefines(Fw, ww);
        const uw = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          jw = YP.d._PrepareStringDefines(uw, Fw),
          pw = jw ? YP.d.GetConfiguration(uw) : void 0;
        let ow = this._drawWrappers[uw];
        ow || (ow = this._drawWrappers[uw] = [], 0 === uw || this._renderPassObserver || (this._renderPassObserver = ((Pw = this._engine)._onReleaseRenderPassObservable ?? (Pw._onReleaseRenderPassObservable = new Dw.c)).add((ww => {
          const Pw = this._drawWrappers[ww];
          if (Pw) {
            for (const ww of Pw) ww?.dispose();
            delete this._drawWrappers[ww]
          }
        }))));
        let Lw = ow[ww];
        Lw || (Lw = new Rw.e(this._engine), Lw.drawContext && (Lw.drawContext.useInstancing = this._useInstancing), ow[ww] = Lw);
        const Kw = Fw.join("\n");
        if (Lw.defines !== Kw) {
          const ww = [],
            Pw = [],
            Uw = [];
          this.fillUniformsAttributesAndSamplerNames(Pw, ww, Uw), jw && (Pw.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== pw?.defines.PREPASS_LOCAL_POSITION_INDEX && Pw.push("inverseEmitterWM", "geometryWorldOffset")), Lw.setEffect(this._engine.createEffect("particles", {
            attributes: ww,
            uniformsNames: Pw,
            samplers: Uw,
            defines: Kw,
            shaderLanguage: this._shaderLanguage,
            multiTarget: jw,
            indexParameters: jw ? {
              buffersCount: pw?._mrtCount ?? 0
            } : void 0
          }, this._engine), Kw)
        }
        return Lw
      }
      _bindGeometryRendering(ww) {
        const Pw = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Uw = YP.d.GetConfiguration(Pw);
        if (!Uw?._defines) return;
        ww.setFloat("objectId", 0), ww.setInt("meshBlendTag", 0);
        const Fw = this._scene?.activeCamera;
        if (ww.setFloat2("cameraInfo", Fw?.minZ ?? 0, Fw?.maxZ ?? 1), this.isLocal && void 0 !== Uw.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ww.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Pw = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || uw.o.ZeroReadOnly, uw.m.FY[0]);
          ww.setVector3("geometryWorldOffset", Pw)
        }
      }
      animate() {
        let ww, Pw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Pw && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Pw ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ww = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Pw = this._calculateEmitRate();
            ww = Pw * this._scaledUpdateSpeed | 0, this._newPartsExcess += Pw * this._scaledUpdateSpeed - ww
          }
          if (this._newPartsExcess > 1 && (ww += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ww = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ww), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Pw) {
            let ww = 0;
            for (let Pw = 0; Pw < this._particles.length; Pw++) {
              const Uw = this._particles[Pw];
              this._appendParticleVertices(ww, Uw), ww += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ww = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Pw = this._particles.length;
                Pw < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Pw * ww, this._fixedCapacityHighWaterMark * ww), this._fixedCapacityHighWaterMark = Pw, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const ww = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * ww), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let ww = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const Pw = this._actualFrame / this.targetStopDuration;
          Fw.l.GetCurrentGradient(Pw, this._emitRateGradients, ((Pw, Uw, Fw) => {
            Pw !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Uw.getFactor(), this._currentEmitRateGradient = Pw), ww = (0, Qw.p)(this._currentEmitRate1, this._currentEmitRate2, Fw)
          }))
        }
        return ww
      }
      _appendParticleVertices(ww, Pw) {
        this._appendParticleVertex(ww++, Pw, 0, 0), this._useInstancing || (this._appendParticleVertex(ww++, Pw, 1, 0), this._appendParticleVertex(ww++, Pw, 1, 1), this._appendParticleVertex(ww, Pw, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !SP.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Uw.e(405).then((() => Uw(68810))), Uw.e(400).then((() => Uw(68817)))])) : await Promise.all([Uw.e(395).then((() => Uw(68825))), Promise.all([Uw.e(390), Uw.e(727)]).then((() => Uw(68830)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== lw.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(lw.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(lw.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ww) {
        const Pw = this._getWrapper(ww),
          Uw = Pw.effect,
          Fw = this._engine;
        Fw.enableEffect(Pw);
        const Dw = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        Uw.setTexture("diffuseSampler", this.particleTexture), Uw.setMatrix("view", Dw);
        const jw = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (Uw.setMatrix("projection", jw), this._isAnimationSheetEnabled && this.particleTexture) {
          const ww = this.particleTexture.getBaseSize();
          Uw.setFloat3("particlesInfos", this.spriteCellWidth / ww.width, this.spriteCellHeight / ww.height, this.spriteCellWidth / ww.width)
        }
        if (Uw.setVector2("translationPivot", this.translationPivot), Uw.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ww = this._scene.activeCamera;
          Uw.setVector3("eyePosition", ww.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), Uw.setTexture("rampSampler", this._rampGradientsTexture));
        const pw = Uw.defines;
        this._scene && ((0, Ow.i)(Uw, this, this._scene), this.applyFog && (0, Tw.g)(this._scene, void 0, Uw)), pw.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Dw.invertToRef(uw.m.Matrix[0]), Uw.setMatrix("invView", uw.m.Matrix[0])), Uw._multiTarget && this._bindGeometryRendering(Uw), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? Fw.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, Uw) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, Uw)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? Fw.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, Uw) : Fw.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, Uw), this.useLogarithmicDepth && this._scene && (0, Tw.p)(pw, Uw, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(Uw), this._setEngineBasedOnBlendMode(ww), Uw._multiTarget && YP.d._BindZeroAlphaDiscard(Fw, Uw);
        let ow = !1;
        try {
          YP.d._BindAttachmentsForEffect(Fw, Uw) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Uw), this._useInstancing ? this._scene?.forceWireframe ? Fw.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : Fw.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? Fw.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : Fw.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), ow = !0)
        } finally {
          YP.d._RestoreAttachments(Fw)
        }
        return ow ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ww = this._engine;
        let Pw;
        return ww.setState && (ww.setState(!1), this.forceDepthWrite && ww.setDepthWrite(!0)), Pw = this.blendMode === lw.BLENDMODE_MULTIPLYADD ? this._render(lw.BLENDMODE_MULTIPLY) + this._render(lw.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Pw
      }
      _onDispose() {}
      dispose() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ww && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ww && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Pw, Uw), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ww = this._scene.aY.indexOf(this);
          ww > -1 && this._scene.aY.splice(ww, 1), this._scene._activeParticleSystems.dispose()
        }
        this.u6.notifyObservers(this), this.u6.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    SP.ForceGLSL = !1;
    var iP, kP = Uw(43099);
    ! function(ww) {
      ww[ww.ATTACHED = 0] = "ATTACHED", ww[ww.END = 1] = "END"
    }(iP || (iP = {}));
    class xP {
      constructor(ww) {
        if (this.particleSystem = ww, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ww.emitter || !ww.emitter.dispose) {
          const Pw = (0, kP.b)("BABYLON.AbstractMesh");
          ww.emitter = new Pw("SubemitterSystemEmitter", ww.K4()), ww._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ww = this.particleSystem.emitter;
        if (ww) {
          if (ww instanceof uw.o) ww = ww.clone();
          else if (-1 !== ww.getClassName().indexOf("Mesh")) {
            ww = new((0, kP.b)("BABYLON.Mesh"))("", ww.K4()), ww.isVisible = !1
          }
        } else ww = new uw.o;
        const Pw = new xP(this.particleSystem.clone(this.particleSystem.name, ww));
        return Pw.particleSystem.name += "Clone", Pw.type = this.type, Pw.inheritDirection = this.inheritDirection, Pw.inheritedVelocityAmount = this.inheritedVelocityAmount, Pw.particleSystem._disposeEmitterOnDispose = !0, Pw.particleSystem.disposeOnStop = !0, Pw
      }
      serialize() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = {};
        return Pw.type = this.type, Pw.inheritDirection = this.inheritDirection, Pw.inheritedVelocityAmount = this.inheritedVelocityAmount, Pw.particleSystem = this.particleSystem.serialize(ww), Pw
      }
      static _ParseParticleSystem(ww, Pw, Uw) {
        throw (0, xw.k)("ParseParticle")
      }
      static Parse(ww, Pw, Uw) {
        const Fw = ww.particleSystem,
          Dw = new xP(xP._ParseParticleSystem(Fw, Pw, Uw, !0));
        return Dw.type = ww.type, Dw.inheritDirection = ww.inheritDirection, Dw.inheritedVelocityAmount = ww.inheritedVelocityAmount, Dw.particleSystem._isSubEmitter = !0, Dw
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var GP = Uw(42981),
      vP = Uw(43140);
    const CP = () => {};
    class yP {
      constructor() {
        this.particlePositionGenerator = CP, this.particleDestinationGenerator = CP, this.particleDirectionGenerator = CP
      }
      startDirectionFunction(ww, Pw, Uw, Fw) {
        const Dw = uw.m.FY[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== CP) this.particleDirectionGenerator(-1, Uw, Dw);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== CP) {
          this.particleDestinationGenerator(-1, Uw, Dw);
          const ww = uw.m.FY[1];
          Dw.subtractToRef(Uw.position, ww), ww.scaleToRef(1 / Uw.lifeTime, Dw)
        } else Dw.set(0, 0, 0);
        Fw ? Pw.cV(Dw) : uw.o.TransformNormalToRef(Dw, ww, Pw)
      }
      startPositionFunction(ww, Pw, Uw, Fw) {
        const Dw = uw.m.FY[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== CP ? this.particlePositionGenerator(-1, Uw, Dw) : Dw.set(0, 0, 0), Fw ? Pw.cV(Dw) : uw.o.TransformCoordinatesToRef(Dw, ww, Pw)
      }
      clone() {
        const ww = new yP;
        return ew.d.DeepCopy(this, ww), ww
      }
      applyToShader(ww) {}
      buildUniformLayout(ww) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const ww = {};
        return ww.type = this.getClassName(), ww.particlePositionGenerator = this.particlePositionGenerator, ww.particleDestinationGenerator = this.particleDestinationGenerator, ww
      }
      parse(ww) {
        ww.particlePositionGenerator && (this.particlePositionGenerator = ww.particlePositionGenerator), ww.particleDestinationGenerator && (this.particleDestinationGenerator = ww.particleDestinationGenerator)
      }
    }
    const RP = uw.o.Zero(),
      OP = uw.o.Zero(),
      cP = uw.o.Zero();
    class TP {
      constructor() {
        this.strength = 0, this.position = uw.o.Zero()
      }
      _processParticle(ww, Pw) {
        this.position.subtractToRef(ww.position, RP);
        const Uw = RP.lengthSquared() + 1;
        RP.normalize().scaleToRef(this.strength / Uw, OP), OP.scaleToRef(Pw._tempScaledUpdateSpeed, cP), ww.direction.addInPlace(cP)
      }
      serialize() {
        return {
          position: this.position.sUw(),
          strength: this.strength
        }
      }
    }
    const JP = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class VP extends SP {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ww => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Pw = Math.floor(Math.random() * this._subEmitters.length);
          for (const Uw of this._subEmitters[Pw])
            if (1 === Uw.type) {
              const Pw = Uw.clone();
              ww._inheritParticleInfoToSubEmitter(Pw), Pw.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Pw.particleSystem), Pw.particleSystem.start()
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
      set flowMap(ww) {
        this._flowMap !== ww && (this._flowMap = ww, this._flowMapUpdate && (zP(this._flowMapUpdate), this._flowMapUpdate = null), ww && (this._flowMapUpdate = {
          process: ww => {
            const Pw = this.K4()?.getTransformMatrix();
            this._flowMap._processParticle(ww, this.flowMapStrength * this._tempScaledUpdateSpeed, Pw)
          },
          previousItem: null,
          nextItem: null
        }, BP(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ww) {
        super.addAttractor(ww), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ww => {
            for (const Pw of this._attractors) Pw._processParticle(ww, this)
          },
          previousItem: null,
          nextItem: null
        }, BP(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ww) {
        super.removeAttractor(ww), 0 === this._attractors.length && this._attractorUpdate && zP(this._attractorUpdate)
      }
      start() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ww)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ww of this.subEmitters) ww instanceof VP ? this._subEmitters.push([new xP(ww)]) : ww instanceof xP ? this._subEmitters.push([ww]) : ww instanceof Array && this._subEmitters.push(ww)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const ww of this.activeSubSystems) ww.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const ww = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== ww && this._rootParticleSystem.activeSubSystems.splice(ww, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(ww) {
        ww && this._stopSubEmitters()
      }
      _prepareParticle(ww) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const Pw = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ww._properties.attachedSubEmitters = [];
          for (const Uw of Pw)
            if (0 === Uw.type) {
              const Pw = Uw.clone();
              ww._properties.attachedSubEmitters.push(Pw), Pw.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ww && this.particles)
          for (const Uw of this.particles)
            if (Uw._properties.attachedSubEmitters)
              for (let ww = Uw._properties.attachedSubEmitters.length - 1; ww >= 0; ww -= 1) Uw._properties.attachedSubEmitters[ww].dispose();
        if (Pw && this.activeSubSystems)
          for (let Uw = this.activeSubSystems.length - 1; Uw >= 0; Uw -= 1) this.activeSubSystems[Uw].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ww = 0; ww < this._subEmitters.length; ww++)
            for (const Pw of this._subEmitters[ww]) Pw.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ww, Pw, Uw, Fw) {
        let Dw;
        Dw = Uw instanceof GP.c ? null : Uw;
        const jw = (0, kP.b)("BABYLON.Texture");
        if (jw && Dw)
          if (ww.texture) Pw.particleTexture = jw.Parse(ww.texture, Dw, Fw);
          else if (ww.textureName) {
          const Uw = ww.textureSettings;
          if (Pw.particleTexture = new jw(Fw + ww.textureName, Dw, !1, void 0 === ww.invertY || ww.invertY, Uw ? Uw.samplingMode : void 0), Pw.particleTexture.name = ww.textureName, Uw) {
            const ww = Pw.particleTexture;
            for (const Pw of JP) void 0 !== Uw[Pw] && (ww[Pw] = Uw[Pw])
          }
        }
        if (ww.emitterId || 0 === ww.emitterId || void 0 !== ww.emitter ? (ww.emitterId || 0 === ww.emitterId) && Dw ? (Pw.emitter = Dw.getLastMeshById(ww.emitterId), Pw.emitter || (Pw.emitter = uw.o.Zero())) : Pw.emitter = uw.o.FromArray(ww.emitter) : Pw.emitter = uw.o.Zero(), Pw.isLocal = !!ww.isLocal, void 0 !== ww.renderingGroupId && (Pw.renderingGroupId = ww.renderingGroupId), void 0 !== ww.isBillboardBased && (Pw.isBillboardBased = ww.isBillboardBased), void 0 !== ww.billboardMode && (Pw.billboardMode = ww.billboardMode), void 0 !== ww.useLogarithmicDepth && (Pw.useLogarithmicDepth = ww.useLogarithmicDepth), ww.animations) {
          for (let Uw = 0; Uw < ww.animations.length; Uw++) {
            const Fw = ww.animations[Uw],
              Dw = (0, kP.b)("BABYLON.Animation");
            Dw && Pw.animations.push(Dw.Parse(Fw))
          }
          Pw.beginAnimationOnStart = ww.beginAnimationOnStart, Pw.beginAnimationFrom = ww.beginAnimationFrom, Pw.beginAnimationTo = ww.beginAnimationTo, Pw.beginAnimationLoop = ww.beginAnimationLoop
        }
        if (ww.autoAnimate && Dw && Dw.beginAnimation(Pw, ww.autoAnimateFrom, ww.autoAnimateTo, ww.autoAnimateLoop, ww.autoAnimateSpeed || 1), Pw.startDelay = 0 | ww.startDelay, Pw.minAngularSpeed = ww.minAngularSpeed, Pw.maxAngularSpeed = ww.maxAngularSpeed, Pw.minSize = ww.minSize, Pw.maxSize = ww.maxSize, ww.minScaleX && (Pw.minScaleX = ww.minScaleX, Pw.maxScaleX = ww.maxScaleX, Pw.minScaleY = ww.minScaleY, Pw.maxScaleY = ww.maxScaleY), void 0 !== ww.preWarmCycles && (Pw.preWarmCycles = ww.preWarmCycles, Pw.preWarmStepOffset = ww.preWarmStepOffset), void 0 !== ww.minInitialRotation && (Pw.minInitialRotation = ww.minInitialRotation, Pw.maxInitialRotation = ww.maxInitialRotation), Pw.minLifeTime = ww.minLifeTime, Pw.maxLifeTime = ww.maxLifeTime, Pw.minEmitPower = ww.minEmitPower, Pw.maxEmitPower = ww.maxEmitPower, Pw.emitRate = ww.emitRate, Pw.gravity = uw.o.FromArray(ww.gravity), ww.noiseStrength && (Pw.noiseStrength = uw.o.FromArray(ww.noiseStrength)), Pw.color1 = Kw.h.FromArray(ww.color1), Pw.color2 = Kw.h.FromArray(ww.color2), Pw.colorDead = Kw.h.FromArray(ww.colorDead), Pw.updateSpeed = ww.updateSpeed, Pw.targetStopDuration = ww.targetStopDuration, Pw.blendMode = ww.blendMode, ww.colorGradients)
          for (const uw of ww.colorGradients) Pw.addColorGradient(uw.gradient, Kw.h.FromArray(uw.color1), uw.color2 ? Kw.h.FromArray(uw.color2) : void 0);
        if (ww.rampGradients) {
          for (const Uw of ww.rampGradients) Pw.addRampGradient(Uw.gradient, Kw.e.FromArray(Uw.color));
          Pw.useRampGradients = ww.useRampGradients
        }
        if (ww.colorRemapGradients)
          for (const uw of ww.colorRemapGradients) Pw.addColorRemapGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.alphaRemapGradients)
          for (const uw of ww.alphaRemapGradients) Pw.addAlphaRemapGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.sizeGradients)
          for (const uw of ww.sizeGradients) Pw.addSizeGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.angularSpeedGradients)
          for (const uw of ww.angularSpeedGradients) Pw.addAngularSpeedGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.velocityGradients)
          for (const uw of ww.velocityGradients) Pw.addVelocityGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.dragGradients)
          for (const uw of ww.dragGradients) Pw.addDragGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.emitRateGradients)
          for (const uw of ww.emitRateGradients) Pw.addEmitRateGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.startSizeGradients)
          for (const uw of ww.startSizeGradients) Pw.addStartSizeGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.lifeTimeGradients)
          for (const uw of ww.lifeTimeGradients) Pw.addLifeTimeGradient(uw.gradient, void 0 !== uw.factor1 ? uw.factor1 : uw.factor, uw.factor2);
        if (ww.limitVelocityGradients) {
          for (const Uw of ww.limitVelocityGradients) Pw.addLimitVelocityGradient(Uw.gradient, void 0 !== Uw.factor1 ? Uw.factor1 : Uw.factor, Uw.factor2);
          Pw.limitVelocityDamping = ww.limitVelocityDamping
        }
        if (ww.noiseTexture && Dw) {
          const Uw = (0, kP.b)("BABYLON.ProceduralTexture");
          Pw.noiseTexture = Uw.Parse(ww.noiseTexture, Dw, Fw)
        }
        let pw;
        if (ww.particleEmitterType) {
          switch (ww.particleEmitterType.type) {
            case "SphereParticleEmitter":
              pw = new Zw;
              break;
            case "SphereDirectedParticleEmitter":
              pw = new gw;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              pw = new sw;
              break;
            case "ConeDirectedParticleEmitter":
              pw = new aw;
              break;
            case "CylinderParticleEmitter":
              pw = new Ww;
              break;
            case "CylinderDirectedParticleEmitter":
              pw = new nw;
              break;
            case "HemisphericParticleEmitter":
              pw = new Ew;
              break;
            case "PointParticleEmitter":
              pw = new hw;
              break;
            case "MeshParticleEmitter":
              pw = new Aw;
              break;
            case "CustomParticleEmitter":
              pw = new yP;
              break;
            default:
              pw = new tw.d
          }
          pw.parse(ww.particleEmitterType, Dw)
        } else pw = new tw.d, pw.parse(ww, Dw);
        Pw.particleEmitterType = pw, Pw.startSpriteCellID = ww.startSpriteCellID, Pw.endSpriteCellID = ww.endSpriteCellID, Pw.spriteCellLoop = ww.spriteCellLoop ?? !0, Pw.spriteCellWidth = ww.spriteCellWidth, Pw.spriteCellHeight = ww.spriteCellHeight, Pw.spriteCellChangeSpeed = ww.spriteCellChangeSpeed, Pw.spriteRandomStartCell = ww.spriteRandomStartCell, Pw.disposeOnStop = ww.disposeOnStop ?? !1, Pw.manualEmitCount = ww.manualEmitCount ?? -1
      }
      static Parse(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Dw = arguments.length > 4 ? arguments[4] : void 0;
        const jw = ww.name;
        let pw, ow, Lw = null,
          tw = null;
        if (Pw instanceof GP.c ? pw = Pw : (ow = Pw, pw = ow.jW()), ww.customShader && (0, xw.c)(pw.createEffectForParticles)) {
          tw = ww.customShader;
          const Pw = tw.shaderOptions.defines.length > 0 ? tw.shaderOptions.defines.join("\n") : "";
          Lw = pw.createEffectForParticles(tw.shaderPath.fragmentElement, tw.shaderOptions.uniforms, tw.shaderOptions.samplers, Pw)
        }
        const ew = new VP(jw, Dw || ww.capacity, Pw, Lw, ww.isAnimationSheetEnabled);
        if (ew.customShader = tw, ew._rootUrl = Uw, ww.id && (ew.id = ww.id), ww.subEmitters) {
          ew.subEmitters = [];
          for (const Fw of ww.subEmitters) {
            const ww = [];
            for (const Dw of Fw) ww.push(xP.Parse(Dw, Pw, Uw));
            ew.subEmitters.push(ww)
          }
        }
        if (ww.attractors)
          for (const Kw of ww.attractors) {
            const ww = new TP;
            ww.position = uw.o.FromArray(Kw.position), ww.strength = Kw.strength, ew.addAttractor(ww)
          }
        return VP._Parse(ww, ew, Pw, Uw), ww.textureMask && (ew.textureMask = Kw.h.FromArray(ww.textureMask)), ww.worldOffset && (ew.worldOffset = uw.o.FromArray(ww.worldOffset)), ww.preventAutoStart && (ew.preventAutoStart = ww.preventAutoStart), ww.metadata && (ew.metadata = ww.metadata), Fw || ew.preventAutoStart || ew.start(), ew
      }
      serialize() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = {};
        if (VP._Serialize(Pw, this, ww), Pw.textureMask = this.textureMask.sUw(), Pw.customShader = this.customShader, Pw.preventAutoStart = this.preventAutoStart, Pw.worldOffset = this.worldOffset.sUw(), this.metadata && (Pw.metadata = this.metadata), this.subEmitters) {
          Pw.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const Uw of this._subEmitters) {
            const Fw = [];
            for (const Pw of Uw) Pw.particleSystem.doNotSerialize || Fw.push(Pw.serialize(ww));
            Pw.subEmitters.push(Fw)
          }
        }
        if (this._attractors && this._attractors.length) {
          Pw.attractors = [];
          for (const ww of this._attractors) Pw.attractors.push(ww.serialize())
        }
        return Pw
      }
      static _Serialize(ww, Pw, Uw) {
        if (ww.name = Pw.name, ww.id = Pw.id, ww.capacity = Pw.getCapacity(), ww.disposeOnStop = Pw.disposeOnStop, ww.manualEmitCount = Pw.manualEmitCount, Pw.emitter.position) {
          const Uw = Pw.emitter;
          ww.emitterId = Uw.id
        } else {
          const Uw = Pw.emitter;
          ww.emitter = Uw.sUw()
        }
        if (Pw.particleEmitterType && (ww.particleEmitterType = Pw.particleEmitterType.serialize()), Pw.particleTexture)
          if (Uw) ww.texture = Pw.particleTexture.serialize();
          else {
            const Uw = Pw.particleTexture;
            ww.textureName = Pw.particleTexture.name, ww.invertY = !!Uw._invertY;
            const Fw = {};
            for (const ww of JP) Fw[ww] = Uw[ww];
            Fw.samplingMode = Uw.samplingMode, ww.textureSettings = Fw
          } ww.isLocal = Pw.isLocal, vP.c.AppendSerializedAnimations(Pw, ww), ww.beginAnimationOnStart = Pw.beginAnimationOnStart, ww.beginAnimationFrom = Pw.beginAnimationFrom, ww.beginAnimationTo = Pw.beginAnimationTo, ww.beginAnimationLoop = Pw.beginAnimationLoop, ww.startDelay = Pw.startDelay, ww.renderingGroupId = Pw.renderingGroupId, ww.isBillboardBased = Pw.isBillboardBased, ww.billboardMode = Pw.billboardMode, ww.minAngularSpeed = Pw.minAngularSpeed, ww.maxAngularSpeed = Pw.maxAngularSpeed, ww.minSize = Pw.minSize, ww.maxSize = Pw.maxSize, ww.minScaleX = Pw.minScaleX, ww.maxScaleX = Pw.maxScaleX, ww.minScaleY = Pw.minScaleY, ww.maxScaleY = Pw.maxScaleY, ww.minEmitPower = Pw.minEmitPower, ww.maxEmitPower = Pw.maxEmitPower, ww.minLifeTime = Pw.minLifeTime, ww.maxLifeTime = Pw.maxLifeTime, ww.emitRate = Pw.emitRate, ww.gravity = Pw.gravity.sUw(), ww.noiseStrength = Pw.noiseStrength.sUw(), ww.color1 = Pw.color1.sUw(), ww.color2 = Pw.color2.sUw(), ww.colorDead = Pw.colorDead.sUw(), ww.updateSpeed = Pw.updateSpeed, ww.targetStopDuration = Pw.targetStopDuration, ww.blendMode = Pw.blendMode, ww.preWarmCycles = Pw.preWarmCycles, ww.preWarmStepOffset = Pw.preWarmStepOffset, ww.minInitialRotation = Pw.minInitialRotation, ww.maxInitialRotation = Pw.maxInitialRotation, ww.startSpriteCellID = Pw.startSpriteCellID, ww.spriteCellLoop = Pw.spriteCellLoop, ww.endSpriteCellID = Pw.endSpriteCellID, ww.spriteCellChangeSpeed = Pw.spriteCellChangeSpeed, ww.spriteCellWidth = Pw.spriteCellWidth, ww.spriteCellHeight = Pw.spriteCellHeight, ww.spriteRandomStartCell = Pw.spriteRandomStartCell, ww.isAnimationSheetEnabled = Pw.isAnimationSheetEnabled, ww.useLogarithmicDepth = Pw.useLogarithmicDepth;
        const Fw = Pw.getColorGradients();
        if (Fw) {
          ww.colorGradients = [];
          for (const Pw of Fw) {
            const Uw = {
              gradient: Pw.gradient,
              color1: Pw.color1.sUw()
            };
            Pw.color2 ? Uw.color2 = Pw.color2.sUw() : Uw.color2 = Pw.color1.sUw(), ww.colorGradients.push(Uw)
          }
        }
        const Dw = Pw.getRampGradients();
        if (Dw) {
          ww.rampGradients = [];
          for (const Pw of Dw) {
            const Uw = {
              gradient: Pw.gradient,
              color: Pw.color.sUw()
            };
            ww.rampGradients.push(Uw)
          }
          ww.useRampGradients = Pw.useRampGradients
        }
        const uw = Pw.getColorRemapGradients();
        if (uw) {
          ww.colorRemapGradients = [];
          for (const Pw of uw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.colorRemapGradients.push(Uw)
          }
        }
        const jw = Pw.getAlphaRemapGradients();
        if (jw) {
          ww.alphaRemapGradients = [];
          for (const Pw of jw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.alphaRemapGradients.push(Uw)
          }
        }
        const pw = Pw.getSizeGradients();
        if (pw) {
          ww.sizeGradients = [];
          for (const Pw of pw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.sizeGradients.push(Uw)
          }
        }
        const ow = Pw.getAngularSpeedGradients();
        if (ow) {
          ww.angularSpeedGradients = [];
          for (const Pw of ow) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.angularSpeedGradients.push(Uw)
          }
        }
        const Lw = Pw.getVelocityGradients();
        if (Lw) {
          ww.velocityGradients = [];
          for (const Pw of Lw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.velocityGradients.push(Uw)
          }
        }
        const Kw = Pw.getDragGradients();
        if (Kw) {
          ww.dragGradients = [];
          for (const Pw of Kw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.dragGradients.push(Uw)
          }
        }
        const tw = Pw.getEmitRateGradients();
        if (tw) {
          ww.emitRateGradients = [];
          for (const Pw of tw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.emitRateGradients.push(Uw)
          }
        }
        const ew = Pw.getStartSizeGradients();
        if (ew) {
          ww.startSizeGradients = [];
          for (const Pw of ew) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.startSizeGradients.push(Uw)
          }
        }
        const Qw = Pw.getLifeTimeGradients();
        if (Qw) {
          ww.lifeTimeGradients = [];
          for (const Pw of Qw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.lifeTimeGradients.push(Uw)
          }
        }
        const hw = Pw.getLimitVelocityGradients();
        if (hw) {
          ww.limitVelocityGradients = [];
          for (const Pw of hw) {
            const Uw = {
              gradient: Pw.gradient,
              factor1: Pw.factor1
            };
            void 0 !== Pw.factor2 ? Uw.factor2 = Pw.factor2 : Uw.factor2 = Pw.factor1, ww.limitVelocityGradients.push(Uw)
          }
          ww.limitVelocityDamping = Pw.limitVelocityDamping
        }
        Pw.noiseTexture && (ww.noiseTexture = Pw.noiseTexture.serialize())
      }
      clone(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = {
          ...this._customWrappers
        };
        let Dw = null;
        const uw = this._engine;
        if ((0, xw.c)(uw.createEffectForParticles) && null != this.customShader) {
          Dw = this.customShader;
          const ww = Dw.shaderOptions.defines.length > 0 ? Dw.shaderOptions.defines.join("\n") : "",
            Pw = uw.createEffectForParticles(Dw.shaderPath.fragmentElement, Dw.shaderOptions.uniforms, Dw.shaderOptions.samplers, ww);
          Fw[0] ? Fw[0].effect = Pw : this.setCustomEffect(Pw, 0)
        }
        const jw = this.serialize(Uw),
          pw = !1 === Uw && this.particleTexture ? this.particleTexture.clone() : null;
        pw && (jw.textureName = void 0);
        const ow = VP.Parse(jw, this._scene || this._engine, this._rootUrl);
        return ow.name = ww, ow.customShader = Dw, ow._customWrappers = Fw, pw && (ow.particleTexture = pw), void 0 === Pw && (Pw = this.emitter), this.noiseTexture && (ow.noiseTexture = this.noiseTexture.clone()), ow.emitter = Pw, this.preventAutoStart || ow.start(), ow
      }
    }
    VP.BILLBOARDMODE_Y = 2, VP.BILLBOARDMODE_ALL = 7, VP.BILLBOARDMODE_STRETCHED = 8, VP.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let rP = !1;
    rP || (rP = !0, xP._ParseParticleSystem = VP.Parse)
  },
  66203: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      SkyMaterial: () => nw,
      _MaxColorValueForRenderTarget: () => Ww
    });
    var Fw = Uw(43112),
      Dw = Uw(43117),
      uw = Uw(43140),
      jw = Uw(43508),
      pw = Uw(43402),
      ow = Uw(43462),
      Lw = Uw(66165),
      Kw = Uw(45638),
      tw = Uw(43190),
      ew = Uw(43099),
      Qw = Uw(43489),
      hw = Uw(43467),
      Ew = Uw(43447),
      Zw = Uw(43442);
    class gw extends pw.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function Ww(ww) {
      switch (ww) {
        case Lw.b.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case Lw.b.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let nw = (() => {
      var ww;
      let Pw, pw, Lw, ew, nw, sw, aw, Aw, lw, dw, Hw, qw, Mw, mw, fw, Bw = ow.e,
        zw = [],
        Yw = [],
        Sw = [],
        iw = [],
        kw = [],
        xw = [],
        Gw = [],
        vw = [],
        Cw = [],
        yw = [],
        Rw = [],
        Ow = [],
        Tw = [],
        Jw = [],
        Vw = [],
        rw = [],
        Iw = [],
        Xw = [],
        Nw = [],
        bw = [],
        wP = [],
        PP = [],
        UP = [],
        FP = [],
        DP = [],
        uP = [],
        jP = [],
        pP = [],
        oP = [],
        LP = [];
      return ww = class extends Bw {
        constructor(ww, Pw) {
          super(ww, Pw, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Fw.h)(this, zw, 1), this.turbidity = ((0, Fw.h)(this, Yw), (0, Fw.h)(this, Sw, 10)), this.rayleigh = ((0, Fw.h)(this, iw), (0, Fw.h)(this, kw, 2)), this.mieCoefficient = ((0, Fw.h)(this, xw), (0, Fw.h)(this, Gw, .005)), this.mieDirectionalG = ((0, Fw.h)(this, vw), (0, Fw.h)(this, Cw, .8)), this.distance = ((0, Fw.h)(this, yw), (0, Fw.h)(this, Rw, 500)), this.inclination = ((0, Fw.h)(this, Ow), (0, Fw.h)(this, Tw, .49)), this.azimuth = ((0, Fw.h)(this, Jw), (0, Fw.h)(this, Vw, .25)), this.sunPosition = ((0, Fw.h)(this, rw), (0, Fw.h)(this, Iw, new jw.m(0, 100, 0))), this.useSunPosition = ((0, Fw.h)(this, Xw), (0, Fw.h)(this, Nw, !1)), this.cameraOffset = ((0, Fw.h)(this, bw), (0, Fw.h)(this, wP, jw.m.Zero())), this.up = ((0, Fw.h)(this, PP), (0, Fw.h)(this, UP, jw.m.Up())), this.dithering = ((0, Fw.h)(this, FP), (0, Fw.h)(this, DP, !1)), this.rawHdrOutput = ((0, Fw.h)(this, uP), (0, Fw.h)(this, jP, !1)), this.cloudiness = ((0, Fw.h)(this, pP), (0, Fw.h)(this, oP, 0)), this._cameraPosition = ((0, Fw.h)(this, LP), jw.m.Zero()), this._skyOrientation = new jw.f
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
        isReadyForSubMesh(Pw, Uw) {
          const Fw = Uw._drawWrapper;
          if (this.isFrozen && Fw.effect && Fw._wasPreviouslyReady) return !0;
          Uw.materialDefines || (Uw.materialDefines = new gw);
          const Dw = Uw.materialDefines,
            uw = this.K4();
          if (this._isReadyForSubMesh(Uw)) return !0;
          if ((0, Zw.bb)(Pw, uw, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Dw, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Zw.R)(Pw, Dw, !0, !1), Dw.IMAGEPROCESSINGPOSTPROCESS !== uw.imageProcessingConfiguration.applyByPostProcess && Dw.markAsMiscDirty(), Dw.DITHER !== this.dithering && Dw.markAsMiscDirty(), Dw.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Dw.markAsMiscDirty(), Dw.isDirty) {
            Dw.markAsProcessed(), uw.resetCachedMaterial();
            const Pw = new hw.b;
            Dw.FOG && Pw.addFallback(1, "FOG"), Dw.IMAGEPROCESSINGPOSTPROCESS = uw.imageProcessingConfiguration.applyByPostProcess, Dw.DITHER = this.dithering, Dw.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const Fw = [Kw.c.PositionKind];
            Dw.VERTEXCOLOR && Fw.push(Kw.c.ColorKind);
            const jw = "sky",
              pw = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, Ew.e)(pw);
            const ow = Dw.toString();
            Uw.setEffect(uw.jW().createEffect(jw, {
              attributes: Fw,
              uniformsNames: pw,
              uniformBuffersNames: [],
              samplers: [],
              defines: ow,
              fallbacks: Pw,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ww._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, uw.jW()), Dw, this._materialContext)
          }
          return !(!Uw.effect || !Uw.effect.isReady()) && (Dw._renderId = uw.getRenderId(), Fw._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ww, Pw, Uw) {
          const Fw = this.K4(),
            Dw = Uw.materialDefines;
          if (!Dw) return;
          const uw = Uw.effect;
          if (!uw) return;
          this._activeEffect = uw, this.bindOnlyWorldMatrix(ww), this._activeEffect.setMatrix("viewProjection", Fw.getTransformMatrix()), this._mustRebind(Fw, uw, Uw) && ((0, Ew.i)(uw, this, Fw), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Zw.p)(Dw, uw, Fw)), Fw.fogEnabled && Pw.applyFog && Fw.fogMode !== tw.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", Fw.getViewMatrix()), (0, Zw.g)(Fw, Pw, this._activeEffect, this.rawHdrOutput);
          const pw = Fw.activeCamera;
          if (pw) {
            const ww = pw.getWorldMatrix();
            this._cameraPosition.x = ww.m[12], this._cameraPosition.y = ww.m[13], this._cameraPosition.z = ww.m[14], this._activeEffect.setVector3("cameraPosition", jw.j.FY[0].cV(this._cameraPosition).oFw(Fw.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ww = Fw.jW()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", Ww(ww?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ww = Math.PI * (this.inclination - .5),
              Pw = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Pw) * Math.cos(ww), this.sunPosition.y = this.distance * Math.sin(-ww), this.sunPosition.z = this.distance * Math.sin(Pw) * Math.cos(ww), jw.f.FromUnitVectorsToRef(jw.m.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Pw, this._activeEffect, Uw)
        }
        getAnimatables() {
          return []
        }
        dispose(ww) {
          super.dispose(ww)
        }
        clone(Pw) {
          return uw.c.Clone((() => new ww(Pw, this.K4())), this)
        }
        serialize() {
          const ww = super.serialize();
          return ww.customType = "BABYLON.SkyMaterial", ww
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Pw, Uw, Fw) {
          return uw.c.Parse((() => new ww(Pw.name, Uw)), Pw, Uw, Fw)
        }
      }, (() => {
        const Uw = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bw[Symbol.metadata] ?? null) : void 0;
        Pw = [(0, Dw.D)()], pw = [(0, Dw.D)()], Lw = [(0, Dw.D)()], ew = [(0, Dw.D)()], nw = [(0, Dw.D)()], sw = [(0, Dw.D)()], aw = [(0, Dw.D)()], Aw = [(0, Dw.D)()], lw = [(0, Dw.A)()], dw = [(0, Dw.D)()], Hw = [(0, Dw.A)()], qw = [(0, Dw.A)()], Mw = [(0, Dw.D)()], mw = [(0, Dw.D)()], fw = [(0, Dw.D)()], (0, Fw.g)(null, null, Pw, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ww => "luminance" in ww,
            get: ww => ww.luminance,
            set: (ww, Pw) => {
              ww.luminance = Pw
            }
          },
          metadata: Uw
        }, zw, Yw), (0, Fw.g)(null, null, pw, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ww => "turbidity" in ww,
            get: ww => ww.turbidity,
            set: (ww, Pw) => {
              ww.turbidity = Pw
            }
          },
          metadata: Uw
        }, Sw, iw), (0, Fw.g)(null, null, Lw, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ww => "rayleigh" in ww,
            get: ww => ww.rayleigh,
            set: (ww, Pw) => {
              ww.rayleigh = Pw
            }
          },
          metadata: Uw
        }, kw, xw), (0, Fw.g)(null, null, ew, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ww => "mieCoefficient" in ww,
            get: ww => ww.mieCoefficient,
            set: (ww, Pw) => {
              ww.mieCoefficient = Pw
            }
          },
          metadata: Uw
        }, Gw, vw), (0, Fw.g)(null, null, nw, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ww => "mieDirectionalG" in ww,
            get: ww => ww.mieDirectionalG,
            set: (ww, Pw) => {
              ww.mieDirectionalG = Pw
            }
          },
          metadata: Uw
        }, Cw, yw), (0, Fw.g)(null, null, sw, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: ww => "distance" in ww,
            get: ww => ww.distance,
            set: (ww, Pw) => {
              ww.distance = Pw
            }
          },
          metadata: Uw
        }, Rw, Ow), (0, Fw.g)(null, null, aw, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ww => "inclination" in ww,
            get: ww => ww.inclination,
            set: (ww, Pw) => {
              ww.inclination = Pw
            }
          },
          metadata: Uw
        }, Tw, Jw), (0, Fw.g)(null, null, Aw, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ww => "azimuth" in ww,
            get: ww => ww.azimuth,
            set: (ww, Pw) => {
              ww.azimuth = Pw
            }
          },
          metadata: Uw
        }, Vw, rw), (0, Fw.g)(null, null, lw, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ww => "sunPosition" in ww,
            get: ww => ww.sunPosition,
            set: (ww, Pw) => {
              ww.sunPosition = Pw
            }
          },
          metadata: Uw
        }, Iw, Xw), (0, Fw.g)(null, null, dw, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ww => "useSunPosition" in ww,
            get: ww => ww.useSunPosition,
            set: (ww, Pw) => {
              ww.useSunPosition = Pw
            }
          },
          metadata: Uw
        }, Nw, bw), (0, Fw.g)(null, null, Hw, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ww => "cameraOffset" in ww,
            get: ww => ww.cameraOffset,
            set: (ww, Pw) => {
              ww.cameraOffset = Pw
            }
          },
          metadata: Uw
        }, wP, PP), (0, Fw.g)(null, null, qw, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ww => "up" in ww,
            get: ww => ww.up,
            set: (ww, Pw) => {
              ww.up = Pw
            }
          },
          metadata: Uw
        }, UP, FP), (0, Fw.g)(null, null, Mw, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ww => "dithering" in ww,
            get: ww => ww.dithering,
            set: (ww, Pw) => {
              ww.dithering = Pw
            }
          },
          metadata: Uw
        }, DP, uP), (0, Fw.g)(null, null, mw, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ww => "rawHdrOutput" in ww,
            get: ww => ww.rawHdrOutput,
            set: (ww, Pw) => {
              ww.rawHdrOutput = Pw
            }
          },
          metadata: Uw
        }, jP, pP), (0, Fw.g)(null, null, fw, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ww => "cloudiness" in ww,
            get: ww => ww.cloudiness,
            set: (ww, Pw) => {
              ww.cloudiness = Pw
            }
          },
          metadata: Uw
        }, oP, LP), Uw && Object.defineProperty(ww, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Uw
        })
      })(), ww._ShaderLoader = new Qw.d((() => [Uw.e(396).then((() => Uw(68839))), Uw.e(391).then((() => Uw(68847)))]), (() => [Uw.e(406).then((() => Uw(68850))), Uw.e(401).then((() => Uw(68856)))])), ww
    })();
    (0, ew.e)("BABYLON.SkyMaterial", nw)
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);