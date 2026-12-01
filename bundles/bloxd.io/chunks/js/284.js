export const id = 284;
export const ids = [284];
export const modules = {
  54962: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx
    });
    var rx = Ox(42867),
      Kx = Ox(54967);
    class hx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = Ox, this.vJx = [], this._maxBlockCapacity = Hx || 64, this._selectionContent = new rx.e(1024), this._creationFunc = xx
      }
      update(xx, Hx, Ox) {
        Kx.c._CreateBlocks(xx, Hx, Ox, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      Khx(xx) {
        for (let Hx = 0; Hx < this.blocks.length; Hx++) {
          this.blocks[Hx].addEntry(xx)
        }
      }
      JV(xx) {
        for (let Hx = 0; Hx < this.blocks.length; Hx++) {
          this.blocks[Hx].removeEntry(xx)
        }
      }
      select(xx, Hx) {
        this._selectionContent.reset();
        for (let Ox = 0; Ox < this.blocks.length; Ox++) {
          this.blocks[Ox].select(xx, this._selectionContent, Hx)
        }
        return Hx ? this._selectionContent.concat(this.vJx) : this._selectionContent.concatWithNoDuplicate(this.vJx), this._selectionContent
      }
      intersects(xx, Hx, Ox) {
        this._selectionContent.reset();
        for (let rx = 0; rx < this.blocks.length; rx++) {
          this.blocks[rx].intersects(xx, Hx, this._selectionContent, Ox)
        }
        return Ox ? this._selectionContent.concat(this.vJx) : this._selectionContent.concatWithNoDuplicate(this.vJx), this._selectionContent
      }
      intersectsRay(xx) {
        this._selectionContent.reset();
        for (let Hx = 0; Hx < this.blocks.length; Hx++) {
          this.blocks[Hx].intersectsRay(xx, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.vJx), this._selectionContent
      }
    }
    hx.CreationFuncForMeshes = (xx, Hx) => {
      const Ox = xx.Kw();
      !xx.isBlocked && Ox.boundingBox.intersectsMinMax(Hx.wJx, Hx.VJx) && Hx.entries.push(xx)
    }, hx.CreationFuncForSubMeshes = (xx, Hx) => {
      xx.Kw().boundingBox.intersectsMinMax(Hx.wJx, Hx.VJx) && Hx.entries.push(xx)
    }
  },
  54967: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx
    });
    var rx = Ox(39428),
      Kx = Ox(43064);
    class hx {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.entries = [], this.xtx = new Array, this._capacity = Ox, this._depth = rx, this._maxDepth = Kx, this._creationFunc = hx, this._minPoint = xx, this._maxPoint = Hx, this.xtx.push(xx.clone()), this.xtx.push(Hx.clone()), this.xtx.push(xx.clone()), this.xtx[2].x = Hx.x, this.xtx.push(xx.clone()), this.xtx[3].y = Hx.y, this.xtx.push(xx.clone()), this.xtx[4].z = Hx.z, this.xtx.push(Hx.clone()), this.xtx[5].z = xx.z, this.xtx.push(Hx.clone()), this.xtx[6].x = xx.x, this.xtx.push(Hx.clone()), this.xtx[7].y = xx.y
      }
      get ji() {
        return this._capacity
      }
      get wJx() {
        return this._minPoint
      }
      get VJx() {
        return this._maxPoint
      }
      addEntry(xx) {
        if (this.blocks)
          for (let Hx = 0; Hx < this.blocks.length; Hx++) {
            this.blocks[Hx].addEntry(xx)
          } else this._creationFunc(xx, this), this.entries.length > this.ji && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(xx) {
        if (this.blocks) {
          for (let Hx = 0; Hx < this.blocks.length; Hx++) {
            this.blocks[Hx].removeEntry(xx)
          }
          return
        }
        const Hx = this.entries.indexOf(xx);
        Hx > -1 && this.entries.splice(Hx, 1)
      }
      addEntries(xx) {
        for (let Hx = 0; Hx < xx.length; Hx++) {
          const Ox = xx[Hx];
          this.addEntry(Ox)
        }
      }
      select(xx, Hx, Ox) {
        if (Kx.d.IsInFrustum(this.xtx, xx)) {
          if (this.blocks) {
            for (let rx = 0; rx < this.blocks.length; rx++) {
              this.blocks[rx].select(xx, Hx, Ox)
            }
            return
          }
          Ox ? Hx.concat(this.entries) : Hx.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(xx, Hx, Ox, rx) {
        if (Kx.d.IntersectsSphere(this._minPoint, this._maxPoint, xx, Hx)) {
          if (this.blocks) {
            for (let Kx = 0; Kx < this.blocks.length; Kx++) {
              this.blocks[Kx].intersects(xx, Hx, Ox, rx)
            }
            return
          }
          rx ? Ox.concat(this.entries) : Ox.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(xx, Hx) {
        if (xx.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let Ox = 0; Ox < this.blocks.length; Ox++) {
              this.blocks[Ox].intersectsRay(xx, Hx)
            }
            return
          }
          Hx.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        hx._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(xx, Hx, Ox, Kx, cx, Jx, tx, Sx) {
        tx.blocks = new Array;
        const Dx = new rx.n((Hx.x - xx.x) / 2, (Hx.y - xx.y) / 2, (Hx.z - xx.z) / 2);
        for (let rx = 0; rx < 2; rx++)
          for (let Hx = 0; Hx < 2; Hx++)
            for (let ox = 0; ox < 2; ox++) {
              const ix = xx.add(Dx.multiplyByFloats(rx, Hx, ox)),
                Xx = xx.add(Dx.multiplyByFloats(rx + 1, Hx + 1, ox + 1)),
                Ix = new hx(ix, Xx, Kx, cx + 1, Jx, Sx);
              Ix.addEntries(Ox), tx.blocks.push(Ix)
            }
      }
    }
  },
  54974: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx
    });
    var rx = Ox(42849),
      Kx = Ox(39428),
      hx = Ox(43186),
      cx = Ox(54914),
      Jx = Ox(42937),
      tx = Ox(39456),
      Sx = Ox(54962);
    class Dx {
      constructor(xx) {
        this.name = Jx.b.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new cx.D(Kx.n.Zero(), new Kx.n(1, 1, 1)), (xx = xx || tx.c.LastCreatedScene) && (this.oN = xx, this.oN.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.oN.getActiveSubMeshCandidates = xx => this.getActiveSubMeshCandidates(xx), this.oN.getCollidingSubMeshCandidates = (xx, Hx) => this.getCollidingSubMeshCandidates(xx, Hx), this.oN.getIntersectingSubMeshCandidates = (xx, Hx) => this.getIntersectingSubMeshCandidates(xx, Hx))
      }
      register() {
        this.oN.onMeshRemovedObservable.add((xx => {
          const Hx = this.oN.selectionOctree;
          if (void 0 !== Hx && null !== Hx) {
            const Ox = Hx.vJx.indexOf(xx); - 1 !== Ox && Hx.vJx.splice(Ox, 1)
          }
        })), this.oN.onMeshImportedObservable.add((xx => {
          const Hx = this.oN.selectionOctree;
          void 0 !== Hx && null !== Hx && Hx.Khx(xx)
        }))
      }
      getActiveMeshCandidates() {
        return this.oN.ttx?.select(this.oN.frustumPlanes) || this.oN._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(xx) {
        if (xx._submeshesOctree && xx.useOctreeForRenderingSelection) {
          return xx._submeshesOctree.select(this.oN.frustumPlanes)
        }
        return this.oN._getDefaultSubMeshCandidates(xx)
      }
      getIntersectingSubMeshCandidates(xx, Hx) {
        if (xx._submeshesOctree && xx.useOctreeForPicking) {
          cx.D.TransformToRef(Hx, xx.getWorldMatrix(), this._tempRay);
          return xx._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.oN._getDefaultSubMeshCandidates(xx)
      }
      getCollidingSubMeshCandidates(xx, Hx) {
        if (xx._submeshesOctree && xx.useOctreeForCollisions) {
          const Ox = Hx._velocityWorldLength + Math.max(Hx._radius.x, Hx._radius.y, Hx._radius.z);
          return xx._submeshesOctree.intersects(Hx._basePointWorld, Ox)
        }
        return this.oN._getDefaultSubMeshCandidates(xx)
      }
      rebuild() {}
      dispose() {}
    }
    let ox = !1;
    ox || (ox = !0, rx.i.prototype.createOrUpdateSelectionOctree = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        Ox = this._getComponent(Jx.b.NAME_OCTREE);
      Ox || (Ox = new Dx(this), this.gKx(Ox)), this.ttx || (this.ttx = new Sx.b(Sx.b.CreationFuncForMeshes, xx, Hx));
      const rx = this.getWorldExtends();
      return this.ttx.update(rx.min, rx.max, this.meshes), this.ttx
    }, Object.defineProperty(rx.i.prototype, "selectionOctree", {
      get: function() {
        return this.ttx
      },
      enumerable: !0,
      configurable: !0
    }), hx.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Ox = this.qL();
      let rx = Ox._getComponent(Jx.b.NAME_OCTREE);
      rx || (rx = new Dx(Ox), Ox.gKx(rx)), this._submeshesOctree || (this._submeshesOctree = new Sx.b(Sx.b.CreationFuncForSubMeshes, xx, Hx)), this.computeWorldMatrix(!0);
      const Kx = this.Kw().boundingBox;
      return this._submeshesOctree.update(Kx.minimumWorld, Kx.maximumWorld, this.YG), this._submeshesOctree
    })
  },
  54914: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Yx,
      D: () => ox,
      c: () => bx,
      g: () => jx,
      h: () => Ix,
      l: () => Xx,
      n: () => dx,
      r: () => ux,
      v: () => Wx,
      y: () => Fx
    });
    var rx = Ox(39437),
      Kx = Ox(39428),
      hx = Ox(39444),
      cx = Ox(43053),
      Jx = Ox(42906),
      tx = Ox(39456),
      Sx = Ox(42961);
    const Dx = {
      internalPickerForMesh: void 0
    };
    class ox {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rx.c;
        this.origin = xx, this.direction = Hx, this.length = Ox, this.epsilon = Kx
      }
      clone() {
        return new ox(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const rx = ox._TmpVector3[0].BHx(xx.x - Ox, xx.y - Ox, xx.z - Ox),
          Kx = ox._TmpVector3[1].BHx(Hx.x + Ox, Hx.y + Ox, Hx.z + Ox);
        let hx, cx, Jx, tx, Sx = 0,
          Dx = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < rx.x || this.origin.x > Kx.x) return !1
        } else if (hx = 1 / this.direction.x, cx = (rx.x - this.origin.x) * hx, Jx = (Kx.x - this.origin.x) * hx, Jx === -1 / 0 && (Jx = 1 / 0), cx > Jx && (tx = cx, cx = Jx, Jx = tx), Sx = Math.max(cx, Sx), Dx = Math.min(Jx, Dx), Sx > Dx) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < rx.y || this.origin.y > Kx.y) return !1
        } else if (hx = 1 / this.direction.y, cx = (rx.y - this.origin.y) * hx, Jx = (Kx.y - this.origin.y) * hx, Jx === -1 / 0 && (Jx = 1 / 0), cx > Jx && (tx = cx, cx = Jx, Jx = tx), Sx = Math.max(cx, Sx), Dx = Math.min(Jx, Dx), Sx > Dx) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < rx.z || this.origin.z > Kx.z) return !1
        } else if (hx = 1 / this.direction.z, cx = (rx.z - this.origin.z) * hx, Jx = (Kx.z - this.origin.z) * hx, Jx === -1 / 0 && (Jx = 1 / 0), cx > Jx && (tx = cx, cx = Jx, Jx = tx), Sx = Math.max(cx, Sx), Dx = Math.min(Jx, Dx), Sx > Dx) return !1;
        return !0
      }
      intersectsBox(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(xx.minimum, xx.maximum, Hx)
      }
      intersectsSphere(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = xx.center.x - this.origin.x,
          rx = xx.center.y - this.origin.y,
          Kx = xx.center.z - this.origin.z,
          hx = Ox * Ox + rx * rx + Kx * Kx,
          cx = xx.radius + Hx,
          Jx = cx * cx;
        if (hx <= Jx) return !0;
        const tx = Ox * this.direction.x + rx * this.direction.y + Kx * this.direction.z;
        if (tx < 0) return !1;
        return hx - tx * tx <= Jx
      }
      intersectsTriangle(xx, Hx, Ox) {
        const rx = ox._TmpVector3[0],
          hx = ox._TmpVector3[1],
          Jx = ox._TmpVector3[2],
          tx = ox._TmpVector3[3],
          Sx = ox._TmpVector3[4];
        Hx.subtractToRef(xx, rx), Ox.subtractToRef(xx, hx), Kx.n.CrossToRef(this.direction, hx, Jx);
        const Dx = Kx.n.Dot(rx, Jx);
        if (0 === Dx) return null;
        const ix = 1 / Dx;
        this.origin.subtractToRef(xx, tx);
        const Xx = Kx.n.Dot(tx, Jx) * ix;
        if (Xx < -this.epsilon || Xx > 1 + this.epsilon) return null;
        Kx.n.CrossToRef(tx, rx, Sx);
        const Ix = Kx.n.Dot(this.direction, Sx) * ix;
        if (Ix < -this.epsilon || Xx + Ix > 1 + this.epsilon) return null;
        const jx = Kx.n.Dot(hx, Sx) * ix;
        return jx > this.length || jx < 0 ? null : new cx.d(1 - Xx - Ix, Xx, jx)
      }
      intersectsPlane(xx) {
        let Hx;
        const Ox = Kx.n.Dot(xx.normal, this.direction);
        if (Math.abs(Ox) < 9.99999997475243e-7) return null;
        {
          const rx = Kx.n.Dot(xx.normal, this.origin);
          return Hx = (-xx.d - rx) / Ox, Hx < 0 ? Hx < -9.99999997475243e-7 ? null : 0 : Hx
        }
      }
      intersectsAxis(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (xx) {
          case "y": {
            const xx = (this.origin.y - Hx) / this.direction.y;
            return xx > 0 ? null : new Kx.n(this.origin.x + this.direction.x * -xx, Hx, this.origin.z + this.direction.z * -xx)
          }
          case "x": {
            const xx = (this.origin.x - Hx) / this.direction.x;
            return xx > 0 ? null : new Kx.n(Hx, this.origin.y + this.direction.y * -xx, this.origin.z + this.direction.z * -xx)
          }
          case "z": {
            const xx = (this.origin.z - Hx) / this.direction.z;
            return xx > 0 ? null : new Kx.n(this.origin.x + this.direction.x * -xx, this.origin.y + this.direction.y * -xx, Hx)
          }
          default:
            return null
        }
      }
      Ftx(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          hx = arguments.length > 4 ? arguments[4] : void 0,
          cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Jx = Kx.j.Matrix[0];
        return xx.getWorldMatrix().invertToRef(Jx), this._tmpRay ? ox.TransformToRef(this, Jx, this._tmpRay) : this._tmpRay = ox.Transform(this, Jx), xx.intersects(this._tmpRay, Hx, Ox, rx, hx, cx)
      }
      intersectsMeshes(xx, Hx, Ox) {
        Ox ? Ox.length = 0 : Ox = [];
        for (let rx = 0; rx < xx.length; rx++) {
          const Kx = this.Ftx(xx[rx], Hx);
          Kx.hit && Ox.push(Kx)
        }
        return Ox.sort(this._comparePickingInfo), Ox
      }
      _comparePickingInfo(xx, Hx) {
        return xx.distance < Hx.distance ? -1 : xx.distance > Hx.distance ? 1 : 0
      }
      intersectionSegment(xx, Hx, Ox) {
        const rx = this.origin,
          hx = Kx.j.hj[0],
          cx = Kx.j.hj[1],
          Jx = Kx.j.hj[2],
          tx = Kx.j.hj[3];
        Hx.subtractToRef(xx, hx), this.direction.scaleToRef(ox._Rayl, Jx), rx.addToRef(Jx, cx), xx.subtractToRef(rx, tx);
        const Sx = Kx.n.Dot(hx, hx),
          Dx = Kx.n.Dot(hx, Jx),
          ix = Kx.n.Dot(Jx, Jx),
          Xx = Kx.n.Dot(hx, tx),
          Ix = Kx.n.Dot(Jx, tx),
          jx = Sx * ix - Dx * Dx;
        let Nx, Ax, fx = jx,
          Tx = jx;
        jx < ox._Smallnum ? (Nx = 0, fx = 1, Ax = Ix, Tx = ix) : (Nx = Dx * Ix - ix * Xx, Ax = Sx * Ix - Dx * Xx, Nx < 0 ? (Nx = 0, Ax = Ix, Tx = ix) : Nx > fx && (Nx = fx, Ax = Ix + Dx, Tx = ix)), Ax < 0 ? (Ax = 0, -Xx < 0 ? Nx = 0 : -Xx > Sx ? Nx = fx : (Nx = -Xx, fx = Sx)) : Ax > Tx && (Ax = Tx, -Xx + Dx < 0 ? Nx = 0 : -Xx + Dx > Sx ? Nx = fx : (Nx = -Xx + Dx, fx = Sx));
        const ax = Math.abs(Nx) < ox._Smallnum ? 0 : Nx / fx,
          Px = Math.abs(Ax) < ox._Smallnum ? 0 : Ax / Tx,
          zx = Kx.j.hj[4];
        Jx.scaleToRef(Px, zx);
        const Wx = Kx.j.hj[5];
        hx.scaleToRef(ax, Wx), Wx.addInPlace(tx);
        const Yx = Kx.j.hj[6];
        Wx.subtractToRef(zx, Yx);
        return Px > 0 && Px <= this.length && Yx.lengthSquared() < Ox * Ox ? Wx.length() : -1
      }
      update(xx, Hx, Ox, rx, hx, cx, Jx) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          ox._RayDistant || (ox._RayDistant = ox.Zero()), ox._RayDistant.unprojectRayToRef(xx, Hx, Ox, rx, Kx.b.IdentityReadOnly, cx, Jx);
          const tx = Kx.j.Matrix[0];
          hx.invertToRef(tx), ox.TransformToRef(ox._RayDistant, tx, this)
        } else this.unprojectRayToRef(xx, Hx, Ox, rx, hx, cx, Jx);
        return this
      }
      static Zero() {
        return new ox(Kx.n.Zero(), Kx.n.Zero())
      }
      static CreateNew(xx, Hx, Ox, rx, Kx, hx, cx) {
        return ox.Zero().update(xx, Hx, Ox, rx, Kx, hx, cx)
      }
      static CreateNewFromTo(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx.b.IdentityReadOnly;
        const rx = new ox(new Kx.n(0, 0, 0), new Kx.n(0, 0, 0));
        return ox.CreateFromToToRef(xx, Hx, rx, Ox)
      }
      static CreateFromToToRef(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kx.b.IdentityReadOnly;
        Ox.origin.xR(xx);
        const hx = Hx.subtractToRef(xx, Ox.direction),
          cx = Math.sqrt(hx.x * hx.x + hx.y * hx.y + hx.z * hx.z);
        return Ox.length = cx, Ox.direction.normalize(), ox.TransformToRef(Ox, rx, Ox)
      }
      static Transform(xx, Hx) {
        const Ox = new ox(new Kx.n(0, 0, 0), new Kx.n(0, 0, 0));
        return ox.TransformToRef(xx, Hx, Ox), Ox
      }
      static TransformToRef(xx, Hx, Ox) {
        Kx.n.TransformCoordinatesToRef(xx.origin, Hx, Ox.origin), Kx.n.TransformNormalToRef(xx.direction, Hx, Ox.direction), Ox.length = xx.length, Ox.epsilon = xx.epsilon;
        const rx = Ox.direction,
          hx = rx.length();
        if (0 !== hx && 1 !== hx) {
          const xx = 1 / hx;
          rx.x *= xx, rx.y *= xx, rx.z *= xx, Ox.length *= hx
        }
        return Ox
      }
      unprojectRayToRef(xx, Hx, Ox, rx, hx, cx, Jx) {
        const Sx = Kx.j.Matrix[0];
        hx.multiplyToRef(cx, Sx), Sx.multiplyToRef(Jx, Sx), Sx.invert();
        const Dx = tx.c.LastCreatedEngine,
          ox = Kx.j.hj[0];
        ox.x = xx / Ox * 2 - 1, ox.y = -(Hx / rx * 2 - 1), ox.z = Dx?.hhx ? 1 : Dx?.isNDCHalfZRange ? 0 : -1;
        const ix = Kx.j.hj[1].BHx(ox.x, ox.y, 1 - 1e-8),
          Xx = Kx.j.hj[2],
          Ix = Kx.j.hj[3];
        Kx.n.TransformCoordinatesToRef(ox, Sx, Xx), Kx.n.TransformCoordinatesToRef(ix, Sx, Ix), this.origin.xR(Xx), Ix.subtractToRef(Xx, this.direction), this.direction.normalize()
      }
    }

    function ix(xx, Hx, Ox, rx, Kx) {
      let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const cx = ox.Zero();
      return Xx(xx, Hx, Ox, rx, cx, Kx, hx), cx
    }

    function Xx(xx, Hx, Ox, rx, hx, cx) {
      let Jx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        tx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const Sx = xx.rj();
      if (!cx && !(cx = xx.activeCamera) && !(cx = xx.cameraToUseForPointers)) return xx;
      const Dx = cx.viewport,
        ox = Sx.getRenderHeight(),
        {
          x: ix,
          y: Xx,
          width: Ix,
          height: jx
        } = Dx.toGlobal(Sx.getRenderWidth(), ox),
        Nx = 1 / Sx.getHardwareScalingLevel();
      return Hx = Hx * Nx - ix, Ox = Ox * Nx - (ox - Xx - jx), hx.update(Hx, Ox, Ix, jx, rx || Kx.b.IdentityReadOnly, Jx ? Kx.b.IdentityReadOnly : cx.getViewMatrix(), cx.getProjectionMatrix(), tx), xx
    }

    function Ix(xx, Hx, Ox, rx) {
      const Kx = ox.Zero();
      return jx(xx, Hx, Ox, Kx, rx), Kx
    }

    function jx(xx, Hx, Ox, rx, hx) {
      if (!Jx.b) return xx;
      const cx = xx.rj();
      if (!hx && !(hx = xx.activeCamera) && !(hx = xx.cameraToUseForPointers)) throw new Error("Active camera not set");
      const tx = hx.viewport,
        Sx = cx.getRenderHeight(),
        {
          x: Dx,
          y: ox,
          width: ix,
          height: Xx
        } = tx.toGlobal(cx.getRenderWidth(), Sx),
        Ix = Kx.b.Identity(),
        jx = 1 / cx.getHardwareScalingLevel();
      return Hx = Hx * jx - Dx, Ox = Ox * jx - (Sx - ox - Xx), rx.update(Hx, Ox, ix, Xx, Ix, Ix, hx.getProjectionMatrix()), xx
    }

    function Nx(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
      return Ax(xx, Ox, rx, Hx(rx, Ox.enableDistantPicking), Kx, hx, cx, Jx)
    }

    function Ax(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
      const tx = Hx.intersects(rx, Kx, cx, hx, Ox, Jx);
      return tx && tx.hit ? !Kx && null != xx && tx.distance >= xx.distance ? null : tx : null
    }

    function fx(xx, Hx) {
      return "InstancedLinesMesh" === xx || "LinesMesh" === xx ? Hx.intersectionThreshold : 0
    }

    function Tx(xx) {
      const Hx = xx.getClassName();
      if ("GreasedLineMesh" === Hx) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const Ox = xx.rawBoundingInfo;
      return {
        rawBoundingInfo: Ox,
        intersectionThreshold: Ox ? fx(Hx, xx) : 0
      }
    }

    function ax(xx, Hx, Ox, rx, Kx) {
      const hx = xx(Ox, Hx.enableDistantPicking);
      return hx.intersectsSphere(rx.Dtx, Kx) && hx.intersectsBox(rx.boundingBox, Kx) ? hx : null
    }

    function Px(xx, Hx, Ox, rx, hx, cx) {
      let tx = null;
      const Sx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
        ox = xx.cameraToUseForPointers || xx.activeCamera,
        ix = Dx.internalPickerForMesh || Nx,
        Xx = ix === Nx;
      for (let Jx = 0; Jx < xx.meshes.length; Jx++) {
        const Dx = xx.meshes[Jx];
        if (Ox) {
          if (!Ox(Dx, -1)) continue
        } else if (!Dx.isEnabled() || !Dx.isVisible || !Dx.XN) continue;
        const Ix = Sx && Dx.isWorldMatrixCameraDependent(),
          jx = Dx.computeWorldMatrix(Ix, ox);
        if (Dx.hasThinInstances && Dx.Grx) {
          const xx = ix(tx, Hx, Dx, jx, !0, !0, cx);
          if (xx) {
            if (hx) return xx;
            const {
              rawBoundingInfo: Jx,
              intersectionThreshold: Sx
            } = Tx(Dx), ox = Dx._thinInstanceDataStorage.matrixData;
            if (ox) {
              const xx = Kx.j.Matrix[0],
                Ix = Kx.j.Matrix[1],
                Nx = Math.min(Dx.WHx, ox.length >> 4);
              for (let fx = 0; fx < Nx; fx++) {
                if (Ox && !Ox(Dx, fx)) continue;
                Kx.b.FromArrayToRef(ox, fx << 4, xx), xx.multiplyToRef(jx, Ix);
                const Nx = Xx && Jx ? ax(Hx, Dx, Ix, Jx, Sx) : null;
                if (Xx && Jx && !Nx) continue;
                const Tx = Xx && Nx ? Ax(tx, Dx, Ix, Nx, rx, hx, cx, !0) : ix(tx, Hx, Dx, Ix, rx, hx, cx, !0);
                if (Tx && (tx = Tx, tx.thinInstanceIndex = fx, rx)) return tx
              }
            }
          }
        } else {
          const xx = ix(tx, Hx, Dx, jx, rx, hx, cx);
          if (xx && (tx = xx, rx)) return tx
        }
      }
      return tx || new Jx.b
    }

    function zx(xx, Hx, Ox, rx) {
      if (!Jx.b) return null;
      const hx = [],
        cx = !!(xx.activeCameras && xx.activeCameras.length > 1 && xx.cameraToUseForPointers !== xx.activeCamera),
        tx = xx.cameraToUseForPointers || xx.activeCamera,
        Sx = Dx.internalPickerForMesh || Nx,
        ox = Sx === Nx;
      for (let Jx = 0; Jx < xx.meshes.length; Jx++) {
        const Dx = xx.meshes[Jx];
        if (Ox) {
          if (!Ox(Dx, -1)) continue
        } else if (!Dx.isEnabled() || !Dx.isVisible || !Dx.XN) continue;
        const ix = cx && Dx.isWorldMatrixCameraDependent(),
          Xx = Dx.computeWorldMatrix(ix, tx);
        if (Dx.hasThinInstances && Dx.Grx) {
          if (Sx(null, Hx, Dx, Xx, !0, !0, rx)) {
            const {
              rawBoundingInfo: xx,
              intersectionThreshold: cx
            } = Tx(Dx), Jx = Dx._thinInstanceDataStorage.matrixData;
            if (Jx) {
              const tx = Kx.j.Matrix[0],
                ix = Kx.j.Matrix[1],
                Ix = Math.min(Dx.WHx, Jx.length >> 4);
              for (let jx = 0; jx < Ix; jx++) {
                if (Ox && !Ox(Dx, jx)) continue;
                Kx.b.FromArrayToRef(Jx, jx << 4, tx), tx.multiplyToRef(Xx, ix);
                const Ix = ox && xx ? ax(Hx, Dx, ix, xx, cx) : null;
                if (ox && xx && !Ix) continue;
                const Nx = ox && Ix ? Ax(null, Dx, ix, Ix, !1, !1, rx, !0) : Sx(null, Hx, Dx, ix, !1, !1, rx, !0);
                Nx && (Nx.thinInstanceIndex = jx, hx.push(Nx))
              }
            }
          }
        } else {
          const xx = Sx(null, Hx, Dx, Xx, !1, !1, rx);
          xx && hx.push(xx)
        }
      }
      return hx
    }

    function Wx(xx, Hx, Ox, rx, hx, cx) {
      if (!Jx.b) return null;
      const tx = Px(xx, (rx => (xx._tempPickingRay || (xx._tempPickingRay = ox.Zero()), Xx(xx, Hx, Ox, rx, xx._tempPickingRay, cx || null), xx._tempPickingRay)), rx, hx, !0);
      return tx && (tx.ray = ix(xx, Hx, Ox, Kx.b.Identity(), cx || null)), tx
    }

    function Yx(xx, Hx, Ox, rx, hx, cx, Jx) {
      const tx = Px(xx, ((rx, Kx) => (xx._tempPickingRay || (xx._tempPickingRay = ox.Zero()), Xx(xx, Hx, Ox, rx, xx._tempPickingRay, cx || null, !1, Kx), xx._tempPickingRay)), rx, hx, !1, Jx);
      return tx && (tx.ray = ix(xx, Hx, Ox, Kx.b.Identity(), cx || null)), tx
    }

    function Fx(xx, Hx, Ox, rx, hx) {
      const cx = Px(xx, (Ox => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Kx.b.Identity()), Ox.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = ox.Zero()), ox.TransformToRef(Hx, xx._pickWithRayInverseMatrix, xx._cachedRayForTransform), xx._cachedRayForTransform)), Ox, rx, !1, hx);
      return cx && (cx.ray = Hx), cx
    }

    function ux(xx, Hx, Ox, rx, Kx, hx) {
      return zx(xx, (rx => ix(xx, Hx, Ox, rx, Kx || null)), rx, hx)
    }

    function dx(xx, Hx, Ox, rx) {
      return zx(xx, (Ox => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Kx.b.Identity()), Ox.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = ox.Zero()), ox.TransformToRef(Hx, xx._pickWithRayInverseMatrix, xx._cachedRayForTransform), xx._cachedRayForTransform)), Ox, rx)
    }

    function Gx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        rx = arguments.length > 3 ? arguments[3] : void 0,
        hx = arguments.length > 4 ? arguments[4] : void 0;
      rx || (rx = xx.getWorldMatrix()), Hx.length = Ox, hx ? Hx.origin.xR(hx) : Hx.origin.xR(xx.position);
      const cx = Kx.j.hj[2];
      cx.set(0, 0, xx._scene.useRightHandedSystem ? -1 : 1);
      const Jx = Kx.j.hj[3];
      return Kx.n.TransformNormalToRef(cx, rx, Jx), Kx.n.NormalizeToRef(Jx, Hx.direction), Hx
    }

    function bx(xx, Hx) {
      Hx && (Hx.prototype.getForwardRay = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        return Gx(this, new ox(Kx.n.Zero(), Kx.n.Zero(), xx), xx, Hx, Ox)
      }, Hx.prototype.getForwardRayToRef = function(xx) {
        return Gx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), xx && (Sx.b._IsPickingAvailable = !0, xx.prototype.createPickingRay = function(xx, Hx, Ox, rx) {
        return ix(this, xx, Hx, Ox, rx, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    ox._TmpVector3 = (0, hx.b)(6, Kx.n.Zero), ox._RayDistant = ox.Zero(), ox._Smallnum = 1e-8, ox._Rayl = 1e9
  },
  54911: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx.D
    });
    var rx = Ox(42849),
      Kx = Ox(42986),
      hx = Ox(54914);
    let cx = !1;
    cx || (cx = !0, (0, hx.c)(rx.i, Kx.d), rx.i.prototype.createPickingRayToRef = function(xx, Hx, Ox, rx, Kx) {
      let cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Jx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, hx.l)(this, xx, Hx, Ox, rx, Kx, cx, Jx)
    }, rx.i.prototype.createPickingRayInCameraSpace = function(xx, Hx, Ox) {
      return (0, hx.h)(this, xx, Hx, Ox)
    }, rx.i.prototype.createPickingRayInCameraSpaceToRef = function(xx, Hx, Ox, rx) {
      return (0, hx.g)(this, xx, Hx, Ox, rx)
    }, rx.i.prototype.pickWithBoundingInfo = function(xx, Hx, Ox, rx, Kx) {
      return (0, hx.v)(this, xx, Hx, Ox, rx, Kx)
    }, rx.i.prototype.EX = function(xx, Hx, Ox, rx, Kx, cx) {
      let Jx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, hx.A)(this, xx, Hx, Ox, rx, Kx, cx, Jx)
    }, rx.i.prototype.pickWithRay = function(xx, Hx, Ox, rx) {
      return (0, hx.y)(this, xx, Hx, Ox, rx)
    }, rx.i.prototype.multiPick = function(xx, Hx, Ox, rx, Kx) {
      return (0, hx.r)(this, xx, Hx, Ox, rx, Kx)
    }, rx.i.prototype.multiPickWithRay = function(xx, Hx, Ox) {
      return (0, hx.n)(this, xx, Hx, Ox)
    })
  },
  54917: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(39428),
      cx = Ox(43013),
      Jx = Ox(54921),
      tx = Ox(42989),
      Sx = Ox(39478);
    let Dx = (() => {
        var xx;
        let Hx, Ox, tx, Sx, Dx, ox, ix, Xx, Ix = Jx.d,
          jx = [],
          Nx = [],
          Ax = [],
          fx = [],
          Tx = [],
          ax = [],
          Px = [],
          zx = [],
          Wx = [],
          Yx = [],
          Fx = [],
          ux = [],
          dx = [];
        return xx = class extends Ix {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(xx) {
            this._shadowFrustumSize = xx, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(xx) {
            this._shadowOrthoScale = xx, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(xx) {
            this._orthoLeft = xx
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(xx) {
            this._orthoRight = xx
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(xx) {
            this._orthoTop = xx
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(xx) {
            this._orthoBottom = xx
          }
          constructor(xx, Hx, Ox, Kx) {
            super(xx, Ox, Kx), this._shadowFrustumSize = ((0, rx.k)(this, jx), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, rx.k)(this, Nx, !0), this.autoCalcShadowZBounds = ((0, rx.k)(this, Ax), (0, rx.k)(this, fx, !1)), this._orthoLeft = ((0, rx.k)(this, Tx), (0, rx.k)(this, ax, Number.MAX_VALUE)), this._orthoRight = ((0, rx.k)(this, Px), (0, rx.k)(this, zx, Number.MIN_VALUE)), this._orthoTop = ((0, rx.k)(this, Wx), (0, rx.k)(this, Yx, Number.MIN_VALUE)), this._orthoBottom = ((0, rx.k)(this, Fx), (0, rx.k)(this, ux, Number.MAX_VALUE)), (0, rx.k)(this, dx), this.position = Hx.scale(-1), this.direction = Hx
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return cx.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(xx, Hx, Ox) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(xx) : this._setDefaultAutoExtendShadowProjectionMatrix(xx, Hx, Ox)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(xx) {
            const Hx = this.qL().activeCamera;
            hx.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Hx ? Hx.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Hx ? Hx.maxZ : 1e4, xx, this.qL().rj().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(xx, Hx, Ox) {
            const rx = this.qL().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const xx = hx.n.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let rx = Number.MAX_VALUE,
                Kx = -Number.MAX_VALUE;
              for (let cx = 0; cx < Ox.length; cx++) {
                const Jx = Ox[cx];
                if (!Jx) continue;
                const tx = Jx.Kw().boundingBox;
                for (let Ox = 0; Ox < tx.vectorsWorld.length; Ox++) hx.n.TransformCoordinatesToRef(tx.vectorsWorld[Ox], Hx, xx), xx.x < this._orthoLeft && (this._orthoLeft = xx.x), xx.y < this._orthoBottom && (this._orthoBottom = xx.y), xx.x > this._orthoRight && (this._orthoRight = xx.x), xx.y > this._orthoTop && (this._orthoTop = xx.y), this.autoCalcShadowZBounds && (xx.z < rx && (rx = xx.z), xx.z > Kx && (Kx = xx.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = rx, this._shadowMaxZ = Kx)
            }
            const Kx = this._orthoRight - this._orthoLeft,
              cx = this._orthoTop - this._orthoBottom,
              Jx = void 0 !== this.shadowMinZ ? this.shadowMinZ : rx?.minZ || 0,
              tx = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : rx?.maxZ || 1e4,
              Sx = this.qL().rj().hhx;
            hx.b.OrthoOffCenterLHToRef(this._orthoLeft - Kx * this.shadowOrthoScale, this._orthoRight + Kx * this.shadowOrthoScale, this._orthoBottom - cx * this.shadowOrthoScale, this._orthoTop + cx * this.shadowOrthoScale, Sx ? tx : Jx, Sx ? Jx : tx, xx, this.qL().rj().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(xx, Hx) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, Hx), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, Hx), this)
          }
          transferToNodeMaterialEffect(xx, Hx) {
            return this.computeTransformedInformation() ? (xx.setFloat3(Hx, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (xx.setFloat3(Hx, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(xx) {
            const Hx = this._scene.rj();
            return !Hx.hhx && Hx.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(xx) {
            const Hx = this._scene.rj();
            return Hx.hhx && Hx.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(xx, Hx) {
            xx["DIRLIGHT" + Hx] = !0
          }
        }, (() => {
          const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ix[Symbol.metadata] ?? null) : void 0;
          Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)("orthoLeft")], ox = [(0, Kx.L)("orthoRight")], ix = [(0, Kx.L)("orthoTop")], Xx = [(0, Kx.L)("orthoBottom")], (0, rx.h)(xx, null, Hx, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: xx => "shadowFrustumSize" in xx,
              get: xx => xx.shadowFrustumSize
            },
            metadata: hx
          }, null, jx), (0, rx.h)(xx, null, Ox, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: xx => "shadowOrthoScale" in xx,
              get: xx => xx.shadowOrthoScale
            },
            metadata: hx
          }, null, jx), (0, rx.h)(null, null, tx, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoUpdateExtends" in xx,
              get: xx => xx.autoUpdateExtends,
              set: (xx, Hx) => {
                xx.autoUpdateExtends = Hx
              }
            },
            metadata: hx
          }, Nx, Ax), (0, rx.h)(null, null, Sx, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: xx => "autoCalcShadowZBounds" in xx,
              get: xx => xx.autoCalcShadowZBounds,
              set: (xx, Hx) => {
                xx.autoCalcShadowZBounds = Hx
              }
            },
            metadata: hx
          }, fx, Tx), (0, rx.h)(null, null, Dx, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoLeft" in xx,
              get: xx => xx._orthoLeft,
              set: (xx, Hx) => {
                xx._orthoLeft = Hx
              }
            },
            metadata: hx
          }, ax, Px), (0, rx.h)(null, null, ox, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoRight" in xx,
              get: xx => xx._orthoRight,
              set: (xx, Hx) => {
                xx._orthoRight = Hx
              }
            },
            metadata: hx
          }, zx, Wx), (0, rx.h)(null, null, ix, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoTop" in xx,
              get: xx => xx._orthoTop,
              set: (xx, Hx) => {
                xx._orthoTop = Hx
              }
            },
            metadata: hx
          }, Yx, Fx), (0, rx.h)(null, null, Xx, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: xx => "_orthoBottom" in xx,
              get: xx => xx._orthoBottom,
              set: (xx, Hx) => {
                xx._orthoBottom = Hx
              }
            },
            metadata: hx
          }, ux, dx), hx && Object.defineProperty(xx, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: hx
          })
        })(), xx
      })(),
      ox = !1;
    ox || (ox = !0, tx.c.AddNodeConstructor("Light_Type_1", ((xx, Hx) => () => new Dx(xx, hx.n.Zero(), Hx))), (0, Sx.f)("BABYLON.DirectionalLight", Dx))
  },
  41099: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      d: () => hx,
      g: () => cx,
      j: () => Jx
    });
    var rx = Ox(39555);
    class Kx {
      constructor(xx, Hx, Ox) {
        this.gradient = xx, this.color1 = Hx, this.color2 = Ox
      }
      getColorToRef(xx) {
        this.color2 ? rx.g.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.xR(this.color1)
      }
    }
    class hx {
      constructor(xx, Hx) {
        this.gradient = xx, this.color = Hx
      }
    }
    class cx {
      constructor(xx, Hx, Ox) {
        this.gradient = xx, this.factor1 = Hx, this.factor2 = Ox
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Jx {
      static GetCurrentGradient(xx, Hx, Ox) {
        if (Hx[0].gradient > xx) return void Ox(Hx[0], Hx[0], 1);
        for (let Kx = 0; Kx < Hx.length - 1; Kx++) {
          const rx = Hx[Kx],
            hx = Hx[Kx + 1];
          if (xx >= rx.gradient && xx <= hx.gradient) {
            return void Ox(rx, hx, (xx - rx.gradient) / (hx.gradient - rx.gradient))
          }
        }
        const rx = Hx.length - 1;
        Ox(Hx[rx], Hx[rx], 1)
      }
    }
  },
  41106: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(39428),
      Kx = Ox(39472),
      hx = Ox(41062);
    class cx {
      constructor() {
        this.direction1 = new rx.n(0, 1, 0), this.direction2 = new rx.n(0, 1, 0), this.minEmitBox = new rx.n(-.5, -.5, -.5), this.maxEmitBox = new rx.n(.5, .5, .5)
      }
      startDirectionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(this.direction1.x, this.direction2.x),
          Jx = (0, Kx.RandomRange)(this.direction1.y, this.direction2.y),
          tx = (0, Kx.RandomRange)(this.direction1.z, this.direction2.z);
        if (hx) return Hx.x = cx, Hx.y = Jx, void(Hx.z = tx);
        rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Jx = (0, Kx.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          tx = (0, Kx.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (hx) return Hx.x = cx, Hx.y = Jx, void(Hx.z = tx);
        rx.n.TransformCoordinatesFromFloatsToRef(cx, Jx, tx, xx, Hx)
      }
      clone() {
        const xx = new cx;
        return hx.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2), xx.setVector3("minEmitBox", this.minEmitBox), xx.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3), xx.addUniform("minEmitBox", 3), xx.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx.minEmitBox = this.minEmitBox.Jhx(), xx.maxEmitBox = this.maxEmitBox.Jhx(), xx
      }
      parse(xx) {
        rx.n.FromArrayToRef(xx.direction1, 0, this.direction1), rx.n.FromArrayToRef(xx.direction2, 0, this.direction2), rx.n.FromArrayToRef(xx.minEmitBox, 0, this.minEmitBox), rx.n.FromArrayToRef(xx.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41055: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      h: () => cx
    });
    var rx = Ox(39428),
      Kx = Ox(39472),
      hx = Ox(41062);
    class cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = xx, this.height = Hx, this.radiusRange = Ox, this.directionRandomizer = Kx, this._tempVector = rx.n.Zero()
      }
      startDirectionFunction(xx, Hx, Ox, hx, cx) {
        Ox.position.subtractToRef(xx.getTranslation(), this._tempVector), this._tempVector.normalize(), rx.n.TransformNormalToRef(this._tempVector, cx, this._tempVector);
        const Jx = (0, Kx.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let tx = Math.atan2(this._tempVector.x, this._tempVector.z);
        tx += (0, Kx.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Jx, this._tempVector.x = Math.sin(tx), this._tempVector.z = Math.cos(tx), this._tempVector.normalize(), hx ? Hx.xR(this._tempVector) : rx.n.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(-this.height / 2, this.height / 2),
          Jx = (0, Kx.RandomRange)(0, 2 * Math.PI),
          tx = (0, Kx.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Sx = Math.sqrt(tx) * this.radius,
          Dx = Sx * Math.cos(Jx),
          ox = Sx * Math.sin(Jx);
        hx ? Hx.BHx(Dx, cx, ox) : rx.n.TransformCoordinatesFromFloatsToRef(Dx, cx, ox, xx, Hx)
      }
      clone() {
        const xx = new cx(this.radius, this.directionRandomizer);
        return hx.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.height = this.height, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.height = xx.height, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Jx extends cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rx.n(0, 1, 0),
          hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new rx.n(0, 1, 0);
        super(xx, Hx, Ox), this.direction1 = Kx, this.direction2 = hx
      }
      startDirectionFunction(xx, Hx, Ox, hx) {
        const cx = (0, Kx.RandomRange)(this.direction1.x, this.direction2.x),
          Jx = (0, Kx.RandomRange)(this.direction1.y, this.direction2.y),
          tx = (0, Kx.RandomRange)(this.direction1.z, this.direction2.z);
        hx ? Hx.BHx(cx, Jx, tx) : rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
      }
      clone() {
        const xx = new Jx(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return hx.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("height", this.height), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("height", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
      }
      parse(xx) {
        super.parse(xx), rx.n.FromArrayToRef(xx.direction1, 0, this.direction1), rx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
  },
  54932: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => wH
    });
    var rx = Ox(41099),
      Kx = Ox(39463),
      hx = Ox(39428),
      cx = Ox(42912),
      Jx = Ox(54941),
      tx = Ox(39456),
      Sx = Ox(43032),
      Dx = Ox(39555),
      ox = Ox(41106),
      ix = Ox(41062),
      Xx = Ox(39472);
    class Ix {
      constructor() {
        this.direction1 = new hx.n(0, 1, 0), this.direction2 = new hx.n(0, 1, 0)
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        const Kx = (0, Xx.RandomRange)(this.direction1.x, this.direction2.x),
          cx = (0, Xx.RandomRange)(this.direction1.y, this.direction2.y),
          Jx = (0, Xx.RandomRange)(this.direction1.z, this.direction2.z);
        rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, rx) {
        rx ? Hx.BHx(0, 0, 0) : hx.n.TransformCoordinatesFromFloatsToRef(0, 0, 0, xx, Hx)
      }
      clone() {
        const xx = new Ix;
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
      }
      parse(xx) {
        hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class jx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = xx, this.radiusRange = Hx, this.directionRandomizer = Ox
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        const Kx = Ox.position.subtract(xx.getTranslation()).normalize(),
          cx = (0, Xx.RandomRange)(0, this.directionRandomizer),
          Jx = (0, Xx.RandomRange)(0, this.directionRandomizer),
          tx = (0, Xx.RandomRange)(0, this.directionRandomizer);
        Kx.x += cx, Kx.y += Jx, Kx.z += tx, Kx.normalize(), rx ? Hx.xR(Kx) : hx.n.TransformNormalFromFloatsToRef(Kx.x, Kx.y, Kx.z, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, rx) {
        const Kx = this.radius - (0, Xx.RandomRange)(0, this.radius * this.radiusRange),
          cx = (0, Xx.RandomRange)(0, 1),
          Jx = (0, Xx.RandomRange)(0, 2 * Math.PI),
          tx = Math.acos(2 * cx - 1),
          Sx = Kx * Math.cos(Jx) * Math.sin(tx),
          Dx = Kx * Math.cos(tx),
          ox = Kx * Math.sin(Jx) * Math.sin(tx);
        rx ? Hx.BHx(Sx, Math.abs(Dx), ox) : hx.n.TransformCoordinatesFromFloatsToRef(Sx, Math.abs(Dx), ox, xx, Hx)
      }
      clone() {
        const xx = new jx(this.radius, this.directionRandomizer);
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Nx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = xx, this.radiusRange = Hx, this.directionRandomizer = Ox
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        const Kx = Ox.position.subtract(xx.getTranslation()).normalize(),
          cx = (0, Xx.RandomRange)(0, this.directionRandomizer),
          Jx = (0, Xx.RandomRange)(0, this.directionRandomizer),
          tx = (0, Xx.RandomRange)(0, this.directionRandomizer);
        Kx.x += cx, Kx.y += Jx, Kx.z += tx, Kx.normalize(), rx ? Hx.xR(Kx) : hx.n.TransformNormalFromFloatsToRef(Kx.x, Kx.y, Kx.z, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, rx) {
        const Kx = this.radius - (0, Xx.RandomRange)(0, this.radius * this.radiusRange),
          cx = (0, Xx.RandomRange)(0, 1),
          Jx = (0, Xx.RandomRange)(0, 2 * Math.PI),
          tx = Math.acos(2 * cx - 1),
          Sx = Kx * Math.cos(Jx) * Math.sin(tx),
          Dx = Kx * Math.cos(tx),
          ox = Kx * Math.sin(Jx) * Math.sin(tx);
        rx ? Hx.BHx(Sx, Dx, ox) : hx.n.TransformCoordinatesFromFloatsToRef(Sx, Dx, ox, xx, Hx)
      }
      clone() {
        const xx = new Nx(this.radius, this.directionRandomizer);
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this.radius, xx.radiusRange = this.radiusRange, xx.directionRandomizer = this.directionRandomizer, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.radiusRange = xx.radiusRange, this.directionRandomizer = xx.directionRandomizer
      }
    }
    class Ax extends Nx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new hx.n(0, 1, 0),
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0);
        super(xx), this.direction1 = Hx, this.direction2 = Ox
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        const Kx = (0, Xx.RandomRange)(this.direction1.x, this.direction2.x),
          cx = (0, Xx.RandomRange)(this.direction1.y, this.direction2.y),
          Jx = (0, Xx.RandomRange)(this.direction1.z, this.direction2.z);
        rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
      }
      clone() {
        const xx = new Ax(this.radius, this.direction1, this.direction2);
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat("radius", this.radius), xx.setFloat("radiusRange", this.radiusRange), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 1), xx.addUniform("radiusRange", 1), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
      }
      parse(xx) {
        super.parse(xx), hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    var fx = Ox(41055);
    class Tx {
      get radius() {
        return this._radius
      }
      set radius(xx) {
        this._radius = xx, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(xx) {
        this._angle = xx, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = Ox, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = Hx, this.radius = xx
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        const Kx = Ox.position.subtract(xx.getTranslation()).normalize(),
          cx = (0, Xx.RandomRange)(0, this.directionRandomizer),
          Jx = (0, Xx.RandomRange)(0, this.directionRandomizer),
          tx = (0, Xx.RandomRange)(0, this.directionRandomizer);
        Kx.x += cx, Kx.y += Jx, Kx.z += tx, Kx.normalize(), rx ? Hx.xR(Kx) : hx.n.TransformNormalFromFloatsToRef(Kx.x, Kx.y, Kx.z, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, rx) {
        const Kx = (0, Xx.RandomRange)(0, 2 * Math.PI);
        let cx;
        this.emitFromSpawnPointOnly ? cx = 1e-4 : (cx = (0, Xx.RandomRange)(0, this.heightRange), cx = 1 - cx * cx);
        let Jx = this._radius - (0, Xx.RandomRange)(0, this._radius * this.radiusRange);
        Jx *= cx;
        const tx = Jx * Math.sin(Kx),
          Sx = Jx * Math.cos(Kx),
          Dx = cx * this._height;
        if (rx) return Hx.x = tx, Hx.y = Dx, void(Hx.z = Sx);
        hx.n.TransformCoordinatesFromFloatsToRef(tx, Dx, Sx, xx, Hx)
      }
      clone() {
        const xx = new Tx(this._radius, this._angle, this.directionRandomizer);
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setFloat2("radius", this._radius, this.radiusRange), xx.setFloat("coneAngle", this._angle), xx.setFloat2("height", this._height, this.heightRange), xx.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(xx) {
        xx.addUniform("radius", 2), xx.addUniform("coneAngle", 1), xx.addUniform("height", 2), xx.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let xx = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (xx += "\n#define CONEEMITTERSPAWNPOINT"), xx
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.radius = this._radius, xx.angle = this._angle, xx.directionRandomizer = this.directionRandomizer, xx.radiusRange = this.radiusRange, xx.heightRange = this.heightRange, xx.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, xx
      }
      parse(xx) {
        this.radius = xx.radius, this.angle = xx.angle, this.directionRandomizer = xx.directionRandomizer, this.radiusRange = void 0 !== xx.radiusRange ? xx.radiusRange : 1, this.heightRange = void 0 !== xx.heightRange ? xx.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== xx.emitFromSpawnPointOnly && xx.emitFromSpawnPointOnly
      }
    }
    class ax extends Tx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0),
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0);
        super(xx, Hx), this.direction1 = Ox, this.direction2 = rx
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        const Kx = (0, Xx.RandomRange)(this.direction1.x, this.direction2.x),
          cx = (0, Xx.RandomRange)(this.direction1.y, this.direction2.y),
          Jx = (0, Xx.RandomRange)(this.direction1.z, this.direction2.z);
        rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
      }
      clone() {
        const xx = new ax(this.radius, this.angle, this.direction1, this.direction2);
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        super.applyToShader(xx), xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        super.buildUniformLayout(xx), xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const xx = super.serialize();
        return xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
      }
      parse(xx) {
        super.parse(xx), hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
      }
    }
    class Px {
      get mesh() {
        return this._mesh
      }
      set mesh(xx) {
        this._mesh !== xx && (this._mesh = xx, xx ? (this._indices = xx.thx(), this._positions = xx.getVerticesData(cx.k.PositionKind), this._normals = xx.getVerticesData(cx.k.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = hx.n.Zero(), this._mesh = null, this.direction1 = new hx.n(0, 1, 0), this.direction2 = new hx.n(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = xx
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        if (this.useMeshNormalsForDirection && this._normals) return void hx.n.TransformNormalToRef(this._storedNormal, xx, Hx);
        const Kx = (0, Xx.RandomRange)(this.direction1.x, this.direction2.x),
          cx = (0, Xx.RandomRange)(this.direction1.y, this.direction2.y),
          Jx = (0, Xx.RandomRange)(this.direction1.z, this.direction2.z);
        rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, rx) {
        if (!this._indices || !this._positions) return;
        const Kx = 3 * (Math.random() * (this._indices.length / 3) | 0),
          cx = Math.random(),
          Jx = Math.random() * (1 - cx),
          tx = 1 - cx - Jx,
          Sx = this._indices[Kx],
          Dx = this._indices[Kx + 1],
          ox = this._indices[Kx + 2],
          ix = hx.j.hj[0],
          Xx = hx.j.hj[1],
          Ix = hx.j.hj[2],
          jx = hx.j.hj[3];
        hx.n.FromArrayToRef(this._positions, 3 * Sx, ix), hx.n.FromArrayToRef(this._positions, 3 * Dx, Xx), hx.n.FromArrayToRef(this._positions, 3 * ox, Ix), jx.x = cx * ix.x + Jx * Xx.x + tx * Ix.x, jx.y = cx * ix.y + Jx * Xx.y + tx * Ix.y, jx.z = cx * ix.z + Jx * Xx.z + tx * Ix.z, rx ? Hx.BHx(jx.x, jx.y, jx.z) : hx.n.TransformCoordinatesFromFloatsToRef(jx.x, jx.y, jx.z, xx, Hx), this.useMeshNormalsForDirection && this._normals && (hx.n.FromArrayToRef(this._normals, 3 * Sx, ix), hx.n.FromArrayToRef(this._normals, 3 * Dx, Xx), hx.n.FromArrayToRef(this._normals, 3 * ox, Ix), this._storedNormal.x = cx * ix.x + Jx * Xx.x + tx * Ix.x, this._storedNormal.y = cx * ix.y + Jx * Xx.y + tx * Ix.y, this._storedNormal.z = cx * ix.z + Jx * Xx.z + tx * Ix.z)
      }
      clone() {
        const xx = new Px(this.mesh);
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {
        xx.setVector3("direction1", this.direction1), xx.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(xx) {
        xx.addUniform("direction1", 3), xx.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx.meshId = this.mesh?.id, xx.useMeshNormalsForDirection = this.useMeshNormalsForDirection, xx
      }
      parse(xx, Hx) {
        hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2), xx.meshId && Hx && (this.mesh = Hx.getLastMeshById(xx.meshId)), this.useMeshNormalsForDirection = xx.useMeshNormalsForDirection
      }
    }
    class zx {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(xx) {
        this._targetStopDuration !== xx && (this._targetStopDuration = xx)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(xx) {
        this._noiseTexture !== xx && (this._noiseTexture = xx, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(xx) {
        this._attractors.push(xx)
      }
      removeAttractor(xx) {
        const Hx = this._attractors.indexOf(xx); - 1 !== Hx && this._attractors.splice(Hx, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(xx) {
        this._animationSheetEnabled !== xx && (this._animationSheetEnabled = xx)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(xx) {
        this._isAnimationSheetEnabled != xx && (this._isAnimationSheetEnabled = xx, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(xx) {
        this._useLogarithmicDepth = xx && this.qL().rj().getCaps().fragmentDepthSupported
      }
      qL() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(xx) {
        switch (xx) {
          case zx.BLENDMODE_MULTIPLYADD:
            return;
          case zx.BLENDMODE_ADD:
            xx = 1;
            break;
          case zx.BLENDMODE_ONEONE:
            xx = 6;
            break;
          case zx.BLENDMODE_STANDARD:
            xx = 2;
            break;
          case zx.BLENDMODE_MULTIPLY:
            xx = 4;
            break;
          case zx.BLENDMODE_SUBTRACT:
            xx = 3
        }
        this._engine.setAlphaMode(xx)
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
      addEmitRateGradient(xx, Hx, Ox) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, xx, Hx, Ox), this
      }
      removeEmitRateGradient(xx) {
        return this._removeFactorGradient(this._emitRateGradients, xx), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : hx.n.Zero()
      }
      set direction1(xx) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = xx)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : hx.n.Zero()
      }
      set direction2(xx) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = xx)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : hx.n.Zero()
      }
      set minEmitBox(xx) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = xx)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : hx.n.Zero()
      }
      set maxEmitBox(xx) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = xx)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(xx) {
        this._billboardMode !== xx && (this._billboardMode = xx, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(xx) {
        this._isBillboardBased !== xx && (this._isBillboardBased = xx, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(xx) {
        this._attachImageProcessingConfiguration(xx)
      }
      _attachImageProcessingConfiguration(xx) {
        xx !== this._imageProcessingConfiguration && (!xx && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = xx)
      }
      _reset() {}
      _addFactorGradient(xx, Hx, Ox, Kx) {
        const hx = new rx.g(Hx, Ox, Kx);
        xx.push(hx), xx.sort(((xx, Hx) => xx.gradient < Hx.gradient ? -1 : xx.gradient > Hx.gradient ? 1 : 0))
      }
      _removeFactorGradient(xx, Hx) {
        if (!xx) return;
        let Ox = 0;
        for (const rx of xx) {
          if (rx.gradient === Hx) {
            xx.splice(Ox, 1);
            break
          }
          Ox++
        }
      }
      _removeGradientAndTexture(xx, Hx, Ox) {
        if (!Hx) return this;
        let rx = 0;
        for (const Kx of Hx) {
          if (Kx.gradient === xx) {
            Hx.splice(rx, 1);
            break
          }
          rx++
        }
        return Ox && Ox.dispose(), this
      }
      constructor(xx) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = hx.n.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new hx.n(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = zx.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new hx.m(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new hx.n(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = hx.n.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Dx.g(1, 1, 1, 1), this.color2 = new Dx.g(1, 1, 1, 1), this.colorDead = new Dx.g(0, 0, 0, 1), this.textureMask = new Dx.g(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new Sx.b, this.id = xx, this.name = xx
      }
      createPointEmitter(xx, Hx) {
        const Ox = function(xx, Hx) {
          const Ox = new Ix;
          return Ox.direction1 = xx, Ox.direction2 = Hx, Ox
        }(xx, Hx);
        return this.particleEmitterType = Ox, Ox
      }
      createHemisphericEmitter() {
        const xx = function() {
          return new jx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = xx, xx
      }
      createSphereEmitter() {
        const xx = function() {
          return new Nx(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = xx, xx
      }
      createDirectedSphereEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new hx.n(0, 1, 0),
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0);
          return new Ax(xx, Hx, Ox)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new hx.n(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createCylinderEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new fx.h(xx, Hx, Ox, rx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = xx, xx
      }
      createDirectedCylinderEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0),
            Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new hx.n(0, 1, 0);
          return new fx.e(xx, Hx, Ox, rx, Kx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new hx.n(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createConeEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Tx(xx, Hx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = xx, xx
      }
      createDirectedConeEmitter() {
        const xx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0),
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0);
          return new ax(xx, Hx, Ox, rx)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0));
        return this.particleEmitterType = xx, xx
      }
      createBoxEmitter(xx, Hx, Ox, rx) {
        const Kx = new ox.e;
        return this.particleEmitterType = Kx, this.direction1 = xx, this.direction2 = Hx, this.minEmitBox = Ox, this.maxEmitBox = rx, Kx
      }
      createMeshEmitter() {
        const xx = function() {
          return new Px(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = xx, xx
      }
    }
    zx.BLENDMODE_ONEONE = 0, zx.BLENDMODE_STANDARD = 1, zx.BLENDMODE_ADD = 2, zx.BLENDMODE_MULTIPLY = 3, zx.BLENDMODE_MULTIPLYADD = 4, zx.BLENDMODE_SUBTRACT = -1;
    class Wx {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Dx.g(0, 0, 0, 0), this.currentColor2 = new Dx.g(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = hx.n.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class Yx {
      constructor(xx) {
        this.particleSystem = xx, this.position = hx.n.Zero(), this.direction = hx.n.Zero(), this.color = new Dx.g(0, 0, 0, 0), this.colorStep = new Dx.g(0, 0, 0, 0), this.initialColor = new Dx.g(0, 0, 0, 0), this.colorDead = new Dx.g(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new hx.m(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Wx, this.id = Yx._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let xx = this.age,
          Hx = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === Hx ? (Hx = 1, xx = this._properties.randomCellOffset) : xx += this._properties.randomCellOffset);
        const Ox = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let rx;
        rx = this._properties.initialSpriteCellLoop ? (0, Xx.Clamp)(xx * Hx % this.lifeTime / this.lifeTime) : (0, Xx.Clamp)(xx * Hx / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + rx * Ox | 0
      }
      _inheritParticleInfoToSubEmitter(xx) {
        if (xx.particleSystem.emitter.position) {
          const Hx = xx.particleSystem.emitter;
          if (Hx.position.xR(this.position), xx.inheritDirection) {
            const xx = hx.j.hj[0];
            this.direction.normalizeToRef(xx), Hx.setDirection(xx, 0, Math.PI / 2)
          }
        } else {
          xx.particleSystem.emitter.xR(this.position)
        }
        this.direction.scaleToRef(xx.inheritedVelocityAmount / 2, hx.j.hj[0]), xx.particleSystem._inheritedVelocityOffset.xR(hx.j.hj[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const xx of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(xx)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = Yx._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(xx) {
        xx.position.xR(this.position), this._properties.initialDirection ? xx._properties.initialDirection ? xx._properties.initialDirection.xR(this._properties.initialDirection) : xx._properties.initialDirection = this._properties.initialDirection.clone() : xx._properties.initialDirection = null, xx.direction.xR(this.direction), this._properties.localPosition && (xx._properties.localPosition ? xx._properties.localPosition.xR(this._properties.localPosition) : xx._properties.localPosition = this._properties.localPosition.clone()), xx.color.xR(this.color), xx.colorStep.xR(this.colorStep), xx.initialColor.xR(this.initialColor), xx.colorDead.xR(this.colorDead), xx.lifeTime = this.lifeTime, xx.age = this.age, xx._properties.randomCellOffset = this._properties.randomCellOffset, xx.size = this.size, xx.scale.xR(this.scale), xx.angle = this.angle, xx.angularSpeed = this.angularSpeed, xx.particleSystem = this.particleSystem, xx.cellIndex = this.cellIndex, xx.id = this.id, xx._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (xx._properties.currentColorGradient = this._properties.currentColorGradient, xx._properties.currentColor1.xR(this._properties.currentColor1), xx._properties.currentColor2.xR(this._properties.currentColor2)), this._properties.currentSizeGradient && (xx._properties.currentSizeGradient = this._properties.currentSizeGradient, xx._properties.currentSize1 = this._properties.currentSize1, xx._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (xx._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, xx._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, xx._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (xx._properties.currentVelocityGradient = this._properties.currentVelocityGradient, xx._properties.currentVelocity1 = this._properties.currentVelocity1, xx._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (xx._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, xx._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, xx._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (xx._properties.currentDragGradient = this._properties.currentDragGradient, xx._properties.currentDrag1 = this._properties.currentDrag1, xx._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (xx._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, xx._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, xx._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (xx.remapData && this.remapData ? xx.remapData.xR(this.remapData) : xx.remapData = new hx.o(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.xR(this._properties.randomNoiseCoordinates1), xx._properties.randomNoiseCoordinates2.xR(this._properties.randomNoiseCoordinates2)) : (xx._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), xx._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), xx.metadata = this.metadata
      }
    }
    Yx._Count = 0;
    var Fx = Ox(43694);
    class ux {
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
      constructor(xx, Hx, Ox, rx) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = Hx, this.Hi = xx, this._scene = Ox, this._host = rx, this._activeTargets = [], Hx._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            ah: this._getCorrectLoopMode()
          }, this._animation.dataType === Fx.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = hx.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const xx = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, xx)
        }
        if (this.Hi instanceof Array) {
          let xx = 0;
          for (const Hx of this.Hi) this._preparePath(Hx, xx), this._getOriginalValues(xx), xx++;
          this._targetIsArray = !0
        } else this._preparePath(this.Hi), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const Kx = Hx.getEvents();
        if (Kx && Kx.length > 0)
          for (const hx of Kx) this._events.push(hx._clone());
        this._enableBlending = xx && xx.animationPropertiesOverride ? xx.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = this._animation.targetPropertyPath;
        if (Ox.length > 1) {
          let rx = xx;
          for (let xx = 0; xx < Ox.length - 1; xx++) {
            const Hx = Ox[xx];
            if (rx = rx[Hx], void 0 === rx) throw new Error(`Invalid property (${Hx}) in property path (${Ox.join(".")})`)
          }
          this._targetPath = Ox[Ox.length - 1], this._activeTargets[Hx] = rx
        } else this._targetPath = Ox[0], this._activeTargets[Hx] = xx;
        if (void 0 === this._activeTargets[Hx][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Ox.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Hi instanceof Array) {
            let xx = 0;
            for (const Hx of this.Hi) void 0 !== this._originalValue[xx] && this._setValue(Hx, this._activeTargets[xx], this._originalValue[xx], -1, xx), xx++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Hi, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let xx = 0; xx < this._events.length; xx++) this._events[xx].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const xx = this._animation.runtimeAnimations.indexOf(this);
        xx > -1 && this._animation.runtimeAnimations.splice(xx, 1)
      }
      setValue(xx, Hx) {
        if (this._targetIsArray)
          for (let Ox = 0; Ox < this.Hi.length; Ox++) {
            const rx = this.Hi[Ox];
            this._setValue(rx, this._activeTargets[Ox], xx, Hx, Ox)
          } else this._setValue(this.Hi, this._directTarget, xx, Hx, 0)
      }
      _getOriginalValues() {
        let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Ox = this._activeTargets[Hx];
        if (Fx.e.InheritOriginalValueFromActiveAnimations) {
          const xx = this._scene._activeAnimatables;
          for (let rx = 0; rx < xx.length; rx++) {
            const Kx = xx[rx]._runtimeAnimations;
            for (let xx = 0; xx < Kx.length; xx++) {
              const rx = Kx[xx];
              if (rx !== this && rx._targetPath === this._targetPath)
                for (let xx = 0; xx < rx._activeTargets.length; xx++)
                  if (rx._activeTargets[xx] === Ox && void 0 !== rx._originalValue[xx]) return void(rx._originalValue[xx] && rx._originalValue[xx].clone ? this._originalValue[Hx] = rx._originalValue[xx].clone() : this._originalValue[Hx] = rx._originalValue[xx])
            }
          }
        }
        xx = Ox.getLocalMatrix && "_matrix" === this._targetPath ? Ox.getLocalMatrix() : Ox[this._targetPath], xx && xx.clone ? this._originalValue[Hx] = xx.clone() : this._originalValue[Hx] = xx
      }
      _registerTargetForLateAnimationBinding(xx, Hx) {
        const Ox = xx.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(Ox), Ox._lateAnimationHolders || (Ox._lateAnimationHolders = {}), Ox._lateAnimationHolders[xx.targetPath] || (Ox._lateAnimationHolders[xx.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: Hx
        }), xx.isAdditive ? (Ox._lateAnimationHolders[xx.targetPath].additiveAnimations.push(xx), Ox._lateAnimationHolders[xx.targetPath].totalAdditiveWeight += xx.weight) : (Ox._lateAnimationHolders[xx.targetPath].animations.push(xx), Ox._lateAnimationHolders[xx.targetPath].totalWeight += xx.weight)
      }
      _setValue(xx, Hx, Ox, rx, Kx) {
        const cx = this._scene._animationWrites,
          Jx = this._scene._animationWriteCount++;
        let tx = cx[Jx];
        if (tx || (tx = cx[Jx] = {
            runtimeAnimation: this,
            target: xx,
            weight: rx,
            additive: !1,
            blendingFactor: 1,
            nN: !1
          }), tx.runtimeAnimation = this, tx.target = xx, tx.weight = rx, tx.additive = this.isAdditive, tx.nN = !1, this._currentActiveTarget = Hx, this._weight = rx, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const xx = Hx[this._targetPath];
            xx.clone ? this._originalBlendValue = xx.clone() : this._originalBlendValue = xx
          }
          this._originalBlendValue.m ? Fx.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? hx.b.DecomposeLerpToRef(this._originalBlendValue, Ox, this._blendingFactor, this._currentValue) : this._currentValue = hx.b.DecomposeLerp(this._originalBlendValue, Ox, this._blendingFactor) : this._currentValue ? hx.b.LerpToRef(this._originalBlendValue, Ox, this._blendingFactor, this._currentValue) : this._currentValue = hx.b.Lerp(this._originalBlendValue, Ox, this._blendingFactor) : this._currentValue = Fx.e._UniversalLerp(this._originalBlendValue, Ox, this._blendingFactor);
          const rx = xx && xx.animationPropertiesOverride ? xx.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          tx.blendingFactor = this._blendingFactor, this._blendingFactor += rx
        } else tx.blendingFactor = 1, this._currentValue ? this._currentValue.xR ? this._currentValue.xR(Ox) : this._currentValue = Ox : this._currentValue = Ox?.clone ? Ox.clone() : Ox; - 1 !== rx ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Kx]) : this._animationState.ah === Fx.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[Kx], Hx[this._targetPath]) : Hx[this._targetPath] = this._originalValue[Kx] + this._currentValue : Hx[this._targetPath] = this._currentValue, xx.prx && xx.prx(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Hi && this.Hi.animationPropertiesOverride) {
          return "MorphTarget" === this.Hi.getClassName?.() && null == this.Hi._animationPropertiesOverride ? this._animation.ah : this.Hi.animationPropertiesOverride.ah
        }
        return this._animation.ah
      }
      goToFrame(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const Ox = this._animation.getKeys();
        xx < Ox[0].frame ? xx = Ox[0].frame : xx > Ox[Ox.length - 1].frame && (xx = Ox[Ox.length - 1].frame);
        const rx = this._events;
        if (rx.length)
          for (let hx = 0; hx < rx.length; hx++) rx[hx].onlyOnce || (rx[hx].isDone = rx[hx].frame < xx);
        this._currentFrame = xx;
        const Kx = this._animation._interpolate(xx, this._animationState);
        this.setValue(Kx, Hx)
      }
      _prepareForSpeedRatioChange(xx) {
        const Hx = this._previousElapsedTime * (this._animation.framePerSecond * xx) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - Hx
      }
      animate(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const cx = this._animation,
          Jx = cx.targetPropertyPath;
        if (!Jx || Jx.length < 1) return this._stopped = !0, !1;
        let tx, Sx = !0;
        const Dx = this._events;
        let ox;
        if (this._coreRuntimeAnimation) ox = Ox - Hx, tx = this._coreRuntimeAnimation.currentFrame, this._currentFrame = tx, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let hx;
          (Hx < this._minFrame || Hx > this._maxFrame) && (Hx = this._minFrame), (Ox < this._minFrame || Ox > this._maxFrame) && (Ox = this._maxFrame), ox = Ox - Hx;
          let Jx = xx * (cx.framePerSecond * Kx) / 1e3 + this._absoluteFrameOffset,
            ix = 0,
            Xx = !1;
          const Ix = rx && this._animationState.ah === Fx.e.ANIMATIONLOOPMODE_YOYO;
          if (Ix) {
            const xx = (Jx - Hx) / ox,
              Ox = Math.sin(xx * Math.PI);
            Jx = Math.abs(Ox) * ox + Hx;
            const rx = Ox >= 0 ? 1 : -1;
            this._yoyoDirection !== rx && (Xx = !0), this._yoyoDirection = rx
          }
          if (this._previousElapsedTime = xx, this._previousAbsoluteFrame = Jx, !rx && Ox >= Hx && (Jx >= ox && Kx > 0 || Jx <= 0 && Kx < 0)) Sx = !1, ix = cx.evaluate(Ox);
          else if (!rx && Hx >= Ox && (Jx <= ox && Kx < 0 || Jx >= 0 && Kx > 0)) Sx = !1, ix = cx.evaluate(Hx);
          else if (this._animationState.ah !== Fx.e.ANIMATIONLOOPMODE_CYCLE) {
            const xx = Ox.toString() + Hx.toString();
            if (!this._offsetsCache[xx]) {
              this._animationState.repeatCount = 0, this._animationState.ah = Fx.e.ANIMATIONLOOPMODE_CYCLE;
              const rx = cx._interpolate(Hx, this._animationState),
                Kx = cx._interpolate(Ox, this._animationState);
              switch (this._animationState.ah = this._getCorrectLoopMode(), cx.dataType) {
                case Fx.e.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[xx] = Kx - rx;
                  break;
                case Fx.e.ANIMATIONTYPE_QUATERNION:
                case Fx.e.ANIMATIONTYPE_VECTOR3:
                case Fx.e.ANIMATIONTYPE_VECTOR2:
                case Fx.e.ANIMATIONTYPE_SIZE:
                case Fx.e.ANIMATIONTYPE_COLOR3:
                case Fx.e.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[xx] = Kx.subtract(rx)
              }
              this._highLimitsCache[xx] = Kx
            }
            ix = this._highLimitsCache[xx], hx = this._offsetsCache[xx]
          }
          if (void 0 === hx) switch (cx.dataType) {
            case Fx.e.ANIMATIONTYPE_FLOAT:
              hx = 0;
              break;
            case Fx.e.ANIMATIONTYPE_QUATERNION:
              hx = Fx.q;
              break;
            case Fx.e.ANIMATIONTYPE_VECTOR3:
              hx = Fx.A;
              break;
            case Fx.e.ANIMATIONTYPE_VECTOR2:
              hx = Fx.y;
              break;
            case Fx.e.ANIMATIONTYPE_SIZE:
              hx = Fx.u;
              break;
            case Fx.e.ANIMATIONTYPE_COLOR3:
              hx = Fx.k;
              break;
            case Fx.e.ANIMATIONTYPE_COLOR4:
              hx = Fx.n
          }
          const jx = this._host ? this._host.syncRoot : null;
          let Nx, Ax = this._playbackFrames,
            fx = !1;
          if (jx) {
            const xx = jx.toFrame - jx.fromFrame,
              Ox = jx.masterFrame,
              rx = (Ox - jx.fromFrame) / xx;
            tx = Hx + ox * rx;
            const Kx = jx.getAnimations()[0];
            if (Kx && 0 !== xx) {
              const xx = ox * rx,
                Hx = Kx._playbackTo - Kx._playbackFrom;
              if (0 !== Hx && Kx._playbackFrom <= jx.fromFrame && Kx._playbackTo >= jx.toFrame) {
                Ax = ox * Math.round((Kx._playbackFrames - (Kx._currentFrame - Kx._playbackFrom)) / Hx) + xx
              } else fx = (Ox - this._playbackSyncMasterFrame) * (Kx._playbackFrames - this._playbackSyncMasterPlayed) < 0, Ax = xx;
              fx = fx || Kx._playbackJumped, this._playbackSyncMasterPlayed = Kx._playbackFrames, this._playbackSyncMasterFrame = Ox
            }
          } else tx = Jx > 0 && Hx > Ox || Jx < 0 && Hx < Ox ? Sx && 0 !== ox ? Ox + Jx % ox : Hx : Sx && 0 !== ox ? Hx + Jx % ox : Ox;
          if (!Ix && (Kx > 0 && this.currentFrame > tx || Kx < 0 && this.currentFrame < tx) || Ix && Xx) {
            this._onLoop();
            for (let xx = 0; xx < Dx.length; xx++) Dx[xx].onlyOnce || (Dx[xx].isDone = !1);
            this._animationState.key = Kx > 0 ? 0 : cx.getKeys().length - 1
          }
          if (this._currentFrame = tx, this._animationState.repeatCount = 0 === ox ? 0 : Jx / ox | 0, this._animationState.highLimitValue = ix, this._animationState.offsetValue = hx, this._playbackFrom = Hx, this._playbackTo = Ox, this._playbackJumped = fx, this._playbackSyncRoot = jx, jx) Nx = Ax;
          else if (Sx) Nx = Ix ? tx === Hx && Jx === Ox ? ox : tx - Hx : Jx;
          else {
            const xx = 0 !== ox ? Math.floor(this._playbackFrames / ox) : 0;
            Nx = (tx === Ox ? xx + 1 : xx) * ox
          }
          this._playbackFrames = Nx, this._playbackProgress = this._animationState.ah === Fx.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? ox : Nx
        }
        const ix = cx._interpolate(tx, this._animationState);
        if (this.setValue(ix, hx), Dx.length)
          for (let Xx = 0; Xx < Dx.length; Xx++)
            if (ox >= 0 && tx >= Dx[Xx].frame && Dx[Xx].frame >= Hx || ox < 0 && tx <= Dx[Xx].frame && Dx[Xx].frame <= Hx) {
              const xx = Dx[Xx];
              xx.isDone || (xx.onlyOnce && (Dx.splice(Xx, 1), Xx--), xx.isDone = !0, xx.action(tx))
            } return Sx || (this._stopped = !0), Sx
      }
    }
    var dx = Ox(42624);
    class Gx {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(xx) {
        this._weight = -1 !== xx ? Math.min(Math.max(xx, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(xx) {
        for (let Hx = 0; Hx < this._runtimeAnimations.length; Hx++) {
          this._runtimeAnimations[Hx]._prepareForSpeedRatioChange(xx)
        }
        this._speedRatio = xx, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Jx = arguments.length > 6 ? arguments[6] : void 0,
          tx = arguments.length > 7 ? arguments[7] : void 0,
          Sx = arguments.length > 8 ? arguments[8] : void 0,
          Dx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          ox = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = Hx, this.fromFrame = Ox, this.toFrame = rx, this.loopAnimation = hx, this.onAnimationEnd = Jx, this.onAnimationLoop = Sx, this.isAdditive = Dx, this.playOrder = ox, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.vo = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new Kx.c, this.onAnimationLoopObservable = new Kx.c, this._scene = xx, tx && this.appendAnimations(Hx, tx), this._speedRatio = cx, xx._activeAnimatables.push(this)
      }
      syncWith(xx) {
        if (this._syncRoot = xx, xx) {
          const xx = this._scene._activeAnimatables.indexOf(this);
          xx > -1 && (this._scene._activeAnimatables.splice(xx, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(xx, Hx) {
        for (let Ox = 0; Ox < Hx.length; Ox++) {
          const rx = Hx[Ox],
            Kx = new ux(xx, rx, this._scene, this);
          Kx._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(Kx)
        }
      }
      getAnimationByTargetProperty(xx) {
        const Hx = this._runtimeAnimations;
        for (let Ox = 0; Ox < Hx.length; Ox++)
          if (Hx[Ox].animation.targetProperty === xx) return Hx[Ox].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(xx) {
        const Hx = this._runtimeAnimations;
        for (let Ox = 0; Ox < Hx.length; Ox++)
          if (Hx[Ox].animation.targetProperty === xx) return Hx[Ox];
        return null
      }
      reset() {
        const xx = this._runtimeAnimations;
        for (let Hx = 0; Hx < xx.length; Hx++) xx[Hx].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(xx) {
        const Hx = this._runtimeAnimations;
        for (let Ox = 0; Ox < Hx.length; Ox++) Hx[Ox].animation.enableBlending = !0, Hx[Ox].animation.blendingSpeed = xx
      }
      disableBlending() {
        const xx = this._runtimeAnimations;
        for (let Hx = 0; Hx < xx.length; Hx++) xx[Hx].animation.enableBlending = !1
      }
      goToFrame(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = this._runtimeAnimations;
        if (Ox[0]) {
          const Hx = Ox[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? Ox[0].currentFrame;
          const rx = 0 === this.speedRatio ? 0 : (xx - this._frameToSyncFromJump) / Hx * 1e3 / this.speedRatio;
          this._manualJumpDelay = -rx
        }
        for (let rx = 0; rx < Ox.length; rx++) Ox[rx].goToFrame(xx, Hx ? this._weight : -1);
        this._goToFrame = xx
      }
      get paused() {
        return this.vo
      }
      pause() {
        this.vo || (this.vo = !0)
      }
      restart() {
        this.vo = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (xx || Hx) {
          const Kx = this._scene._activeAnimatables.indexOf(this);
          if (Kx > -1) {
            const hx = this._runtimeAnimations;
            for (let Ox = hx.length - 1; Ox >= 0; Ox--) {
              const rx = hx[Ox];
              xx && rx.animation.name != xx || (Hx && !Hx(rx.target) || (rx.dispose(), hx.splice(Ox, 1)))
            }
            0 == hx.length && (Ox || this._scene._activeAnimatables.splice(Kx, 1), rx || this._raiseOnAnimationEnd())
          }
        } else {
          const xx = this._scene._activeAnimatables.indexOf(this);
          if (xx > -1) {
            Ox || this._scene._activeAnimatables.splice(xx, 1);
            const Hx = this._runtimeAnimations;
            for (let xx = 0; xx < Hx.length; xx++) Hx[xx].dispose();
            this._runtimeAnimations.length = 0, rx || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((xx => {
          this.onAnimationEndObservable.add((() => {
            xx(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(xx) {
        if (this.vo) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = xx), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = xx, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += xx - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Gx.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let Hx = !1;
        const Ox = this._runtimeAnimations;
        let rx;
        for (rx = 0; rx < Ox.length; rx++) {
          const Kx = Ox[rx].animate(xx - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          Hx = Hx || Kx
        }
        if (this.animationStarted = Hx, !Hx) {
          if (this.disposeOnEnd)
            for (rx = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(rx, 1), rx = 0; rx < Ox.length; rx++) Ox[rx].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return Hx
      }
    }

    function bx(xx) {
      if (0 === xx.totalWeight && 0 === xx.totalAdditiveWeight) return xx.originalValue;
      let Hx = 1;
      const Ox = hx.j.hj[0],
        rx = hx.j.hj[1],
        Kx = hx.j.Quaternion[0];
      let cx = 0;
      const Jx = xx.animations[0],
        tx = xx.originalValue;
      let Sx, Dx = !1;
      if (xx.totalWeight < 1) Sx = 1 - xx.totalWeight, tx.decompose(rx, Kx, Ox);
      else {
        if (cx = 1, Hx = xx.totalWeight, Sx = Jx.weight / Hx, 1 == Sx) {
          if (!xx.totalAdditiveWeight) return Jx.currentValue;
          Dx = !0
        }
        Jx.currentValue.decompose(rx, Kx, Ox)
      }
      if (!Dx) {
        rx.scaleInPlace(Sx), Ox.scaleInPlace(Sx), Kx.scaleInPlace(Sx);
        for (let Jx = cx; Jx < xx.animations.length; Jx++) {
          const cx = xx.animations[Jx];
          if (0 === cx.weight) continue;
          Sx = cx.weight / Hx;
          const tx = hx.j.hj[2],
            Dx = hx.j.hj[3],
            ox = hx.j.Quaternion[1];
          cx.currentValue.decompose(Dx, ox, tx), Dx.scaleAndAddToRef(Sx, rx), ox.scaleAndAddToRef(hx.f.Dot(Kx, ox) > 0 ? Sx : -Sx, Kx), tx.scaleAndAddToRef(Sx, Ox)
        }
        Kx.normalize()
      }
      for (let ix = 0; ix < xx.additiveAnimations.length; ix++) {
        const Hx = xx.additiveAnimations[ix];
        if (0 === Hx.weight) continue;
        const cx = hx.j.hj[2],
          Jx = hx.j.hj[3],
          tx = hx.j.Quaternion[1];
        Hx.currentValue.decompose(Jx, tx, cx), Jx.multiplyToRef(rx, Jx), hx.n.LerpToRef(rx, Jx, Hx.weight, rx), Kx.multiplyToRef(tx, tx), hx.f.SlerpToRef(Kx, tx, Hx.weight, Kx), cx.scaleAndAddToRef(Hx.weight, Ox)
      }
      const ox = Jx ? Jx._animationState.workValue : hx.j.Matrix[0].clone();
      return hx.b.ComposeToRef(rx, Kx, Ox, ox), ox
    }

    function Mx(xx, Hx) {
      if (0 === xx.totalWeight && 0 === xx.totalAdditiveWeight) return Hx;
      const Ox = xx.animations[0],
        rx = xx.originalValue;
      let Kx = Hx;
      if (0 === xx.totalWeight && xx.totalAdditiveWeight > 0) Kx.xR(rx);
      else if (1 === xx.animations.length) {
        if (hx.f.SlerpToRef(rx, Ox.currentValue, Math.min(1, xx.totalWeight), Kx), 0 === xx.totalAdditiveWeight) return Kx
      } else if (xx.animations.length > 1) {
        let Ox, cx, Jx = 1;
        if (xx.totalWeight < 1) {
          const Hx = 1 - xx.totalWeight;
          Ox = [], cx = [], Ox.push(rx), cx.push(Hx)
        } else {
          if (2 === xx.animations.length && (hx.f.SlerpToRef(xx.animations[0].currentValue, xx.animations[1].currentValue, xx.animations[1].weight / xx.totalWeight, Hx), 0 === xx.totalAdditiveWeight)) return Hx;
          Ox = [], cx = [], Jx = xx.totalWeight
        }
        for (let Hx = 0; Hx < xx.animations.length; Hx++) {
          const rx = xx.animations[Hx];
          Ox.push(rx.currentValue), cx.push(rx.weight / Jx)
        }
        let tx = 0;
        for (let xx = 0; xx < Ox.length;) xx ? (tx += cx[xx], hx.f.SlerpToRef(Kx, Ox[xx], cx[xx] / tx, Kx), xx++) : (hx.f.SlerpToRef(Ox[xx], Ox[xx + 1], cx[xx + 1] / (cx[xx] + cx[xx + 1]), Hx), Kx = Hx, tx = cx[xx] + cx[xx + 1], xx += 2)
      }
      for (let cx = 0; cx < xx.additiveAnimations.length; cx++) {
        const Hx = xx.additiveAnimations[cx];
        0 !== Hx.weight && (Kx.multiplyToRef(Hx.currentValue, hx.j.Quaternion[0]), hx.f.SlerpToRef(Kx, hx.j.Quaternion[0], Hx.weight, Kx))
      }
      return Kx
    }

    function Qx(xx, Hx) {
      Hx && (Hx.prototype.copyAnimationRange = function(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Fx.e(this.name, "_matrix", xx.animations[0].framePerSecond, Fx.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const hx = xx.animations[0].getRange(Hx);
        if (!hx) return !1;
        const cx = hx.from,
          Jx = hx.to,
          tx = xx.animations[0].getKeys(),
          Sx = xx.length,
          Dx = xx.getParent(),
          ox = this.getParent(),
          ix = rx && Dx && Sx && this.length && Sx !== this.length,
          Xx = ix && ox && Dx ? ox.length / Dx.length : 1,
          Ix = rx && !ox && Kx && (1 !== Kx.x || 1 !== Kx.y || 1 !== Kx.z),
          jx = this.animations[0].getKeys();
        let Nx, Ax, fx;
        for (let Tx = 0, ax = tx.length; Tx < ax; Tx++) Nx = tx[Tx], Nx.frame >= cx && Nx.frame <= Jx && (rx ? (fx = Nx.value.clone(), ix ? (Ax = fx.getTranslation(), fx.setTranslation(Ax.scaleInPlace(Xx))) : Ix && Kx ? (Ax = fx.getTranslation(), fx.setTranslation(Ax.multiplyInPlace(Kx))) : fx = Nx.value) : fx = Nx.value, jx.push({
          frame: Nx.frame + Ox,
          value: fx
        }));
        return this.animations[0].createRange(Hx, cx + Ox, Jx + Ox), !0
      }), xx && (xx.prototype._animate = function(xx) {
        const Hx = this._animationWrites,
          Ox = this._animationWriteCount;
        let rx = 0;
        for (let hx = this._animationStepWriteCount; hx < Ox; hx++) {
          const xx = Hx[hx];
          xx.nN && -1 === xx.weight || (xx.nN = !0, Hx[hx] = Hx[rx], Hx[rx] = xx, rx++)
        }
        for (let hx = rx; hx < Ox; hx++) {
          const xx = Hx[hx];
          xx.runtimeAnimation = null, xx.target = null
        }
        if (this._animationWriteCount = rx, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const Kx = dx.e.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = Kx
        }
        this.deltaTime = void 0 !== xx ? xx : this.useConstantAnimationDeltaTime ? 16 : (Kx - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Kx;
        const cx = this._activeAnimatables;
        if (0 === cx.length) return;
        this._animationTime += this.deltaTime;
        const Jx = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let hx = 0; hx < cx.length; hx++) {
          const xx = cx[hx];
          !xx._animate(Jx) && xx.disposeOnEnd && hx--
        }! function(xx) {
          if (xx._registeredForLateAnimationBindings.length) {
            for (let Hx = 0; Hx < xx._registeredForLateAnimationBindings.length; Hx++) {
              const Ox = xx._registeredForLateAnimationBindings.data[Hx];
              for (const xx in Ox._lateAnimationHolders) {
                const Hx = Ox._lateAnimationHolders[xx],
                  rx = Hx.animations[0],
                  Kx = Hx.originalValue;
                if (void 0 === Kx || null === Kx) continue;
                const cx = Fx.e.AllowMatrixDecomposeForInterpolation && Kx.m;
                let Jx = Ox[xx];
                if (cx) Jx = bx(Hx);
                else if (void 0 !== Kx.w) Jx = Mx(Hx, Jx || hx.f.Identity());
                else {
                  let xx = 0,
                    Ox = 1;
                  const hx = rx && rx._animationState.ah === Fx.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (Hx.totalWeight < 1) Jx = hx ? Kx.clone ? Kx.clone() : Kx : rx && Kx.scale ? Kx.scale(1 - Hx.totalWeight) : rx ? Kx * (1 - Hx.totalWeight) : Kx.clone ? Kx.clone() : Kx;
                  else if (rx) {
                    Ox = Hx.totalWeight;
                    const cx = rx.weight / Ox;
                    Jx = 1 !== cx ? rx.currentValue.scale ? rx.currentValue.scale(cx) : rx.currentValue * cx : (Hx.animations.length > 1 || Hx.additiveAnimations.length > 0) && rx.currentValue.clone ? rx.currentValue.clone() : rx.currentValue, hx && (Jx.addToRef ? Jx.addToRef(Kx, Jx) : Jx += Kx), xx = 1
                  }
                  for (let rx = xx; rx < Hx.animations.length; rx++) {
                    const xx = Hx.animations[rx],
                      Kx = xx.weight / Ox;
                    Kx && (xx.currentValue.scaleAndAddToRef ? xx.currentValue.scaleAndAddToRef(Kx, Jx) : Jx += xx.currentValue * Kx)
                  }
                  for (let rx = 0; rx < Hx.additiveAnimations.length; rx++) {
                    const xx = Hx.additiveAnimations[rx],
                      Ox = xx.weight;
                    Ox && (xx.currentValue.scaleAndAddToRef ? xx.currentValue.scaleAndAddToRef(Ox, Jx) : Jx += xx.currentValue * Ox)
                  }
                }
                Ox[xx] = Jx
              }
              Ox._lateAnimationHolders = {}
            }
            xx._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, xx.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((xx, Hx) => xx.playOrder - Hx.playOrder))
      }, xx.prototype.beginWeightedAnimation = function(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 ? arguments[7] : void 0,
          tx = arguments.length > 8 ? arguments[8] : void 0,
          Sx = arguments.length > 9 ? arguments[9] : void 0,
          Dx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const ox = this.beginAnimation(xx, Hx, Ox, Kx, hx, cx, Jx, !1, tx, Sx, Dx);
        return ox.weight = rx, ox
      }, xx.prototype.beginAnimation = function(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          hx = arguments.length > 5 ? arguments[5] : void 0,
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          tx = arguments.length > 8 ? arguments[8] : void 0,
          Sx = arguments.length > 9 ? arguments[9] : void 0,
          Dx = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (Kx < 0) {
          const xx = Hx;
          Hx = Ox, Ox = xx, Kx = -Kx
        }
        Hx > Ox && (Kx = -Kx), Jx && this.stopAnimation(xx, void 0, tx), cx || (cx = new Gx(this, xx, Hx, Ox, rx, Kx, hx, void 0, Sx, Dx));
        const ox = !tx || tx(xx);
        if (xx.animations && ox && cx.appendAnimations(xx, xx.animations), xx.getAnimatables) {
          const Dx = xx.getAnimatables();
          for (let xx = 0; xx < Dx.length; xx++) this.beginAnimation(Dx[xx], Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx)
        }
        return cx.reset(), cx
      }, xx.prototype.beginHierarchyAnimation = function(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 ? arguments[7] : void 0,
          tx = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Sx = arguments.length > 9 ? arguments[9] : void 0,
          Dx = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const ox = xx.getDescendants(Hx),
          ix = [];
        ix.push(this.beginAnimation(xx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, void 0, Dx));
        for (const Xx of ox) ix.push(this.beginAnimation(Xx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, void 0, Dx));
        return ix
      }, xx.prototype.beginDirectAnimation = function(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (hx < 0) {
          const xx = Ox;
          Ox = rx, rx = xx, hx = -hx
        }
        Ox > rx && (hx = -hx);
        return new Gx(this, xx, Ox, rx, Kx, hx, arguments.length > 6 ? arguments[6] : void 0, Hx, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, xx.prototype.beginDirectHierarchyAnimation = function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        let Sx = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Dx = xx.getDescendants(Hx),
          ox = [];
        ox.push(this.beginDirectAnimation(xx, Ox, rx, Kx, hx, cx, Jx, tx, Sx));
        for (const ix of Dx) ox.push(this.beginDirectAnimation(ix, Ox, rx, Kx, hx, cx, Jx, tx, Sx));
        return ox
      }, xx.prototype.getAnimatableByTarget = function(xx) {
        for (let Hx = 0; Hx < this._activeAnimatables.length; Hx++)
          if (this._activeAnimatables[Hx].target === xx) return this._activeAnimatables[Hx];
        return null
      }, xx.prototype.getAllAnimatablesByTarget = function(xx) {
        const Hx = [];
        for (let Ox = 0; Ox < this._activeAnimatables.length; Ox++) this._activeAnimatables[Ox].target === xx && Hx.push(this._activeAnimatables[Ox]);
        return Hx
      }, xx.prototype.stopAnimation = function(xx, Hx, Ox) {
        const rx = this.getAllAnimatablesByTarget(xx);
        for (const Kx of rx) Kx.stop(Hx, Ox)
      }, xx.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let xx = 0; xx < this._activeAnimatables.length; xx++) this._activeAnimatables[xx].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const xx of this.animationGroups) xx.stop()
      })
    }
    Gx.ProcessPausedAnimatables = !1;
    var mx, sx = Ox(39444),
      nx = Ox(42989),
      lx = Ox(42595);
    class ex extends nx.c {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(xx) {
        (xx.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.xR(xx), this._markAsDirtyAndDecompose())
      }
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          cx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Jx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(xx, Hx.qL(), !1), this.name = xx, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = Hx, this._localMatrix = rx?.clone() ?? hx.b.Identity(), this._restMatrix = Kx ?? this._localMatrix.clone(), this._bindMatrix = cx ?? this._localMatrix.clone(), this._index = Jx, this._absoluteMatrix = new hx.b, this._absoluteBindMatrix = new hx.b, this._absoluteInverseBindMatrix = new hx.b, this._finalMatrix = new hx.b, Hx.bones.push(this), this.setParent(Ox, !1), this._updateAbsoluteBindMatrices()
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
      set parent(xx) {
        this.setParent(xx)
      }
      setParent(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== xx) {
          if (this.parent) {
            const xx = this.parent.children.indexOf(this); - 1 !== xx && this.parent.children.splice(xx, 1)
          }
          this._parentNode = xx, this.parent && this.parent.children.push(this), Hx && this._updateAbsoluteBindMatrices(), this.prx()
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
      setRestMatrix(xx) {
        this._restMatrix.xR(xx)
      }
      setRestPose(xx) {
        this.setRestMatrix(xx)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(xx) {
        this.MHx(xx)
      }
      setBindPose(xx) {
        this.setBindMatrix(xx)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const xx = hx.j.hj[0],
            Hx = hx.j.Quaternion[0],
            Ox = hx.j.hj[1];
          this.getRestMatrix().decompose(xx, Hx, Ox), this._linkedTransformNode.position.xR(Ox), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? hx.f.Identity(), this._linkedTransformNode.rotationQuaternion.xR(Hx), this._linkedTransformNode.Co.xR(xx)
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
      linkTransformNode(xx) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = xx, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.vOx
      }
      set position(xx) {
        this._decompose(), this.vOx.xR(xx), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(xx) {
        this.setRotation(xx)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(xx) {
        this.setRotationQuaternion(xx)
      }
      get Co() {
        return this.getScale()
      }
      set Co(xx) {
        this.setScale(xx)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = hx.n.Zero(), this._localRotation = hx.f.Zero(), this.vOx = hx.n.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.vOx))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, hx.b.ComposeToRef(this._localScaling, this._localRotation, this.vOx, this._localMatrix)) : this._needToCompose = !1)
      }
      MHx(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.xR(xx), Hx && this._updateAbsoluteBindMatrices(), Ox ? this._matrix = xx : this.prx()
      }
      _updateAbsoluteBindMatrices(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (xx || (xx = this._bindMatrix), this.parent ? xx.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.xR(xx), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Hx)
          for (let Ox = 0; Ox < this.children.length; Ox++) this.children[Ox]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      prx() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.prx(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.prx(), this._needToDecompose = !0
      }
      _updatePosition(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Kx = this.getLocalMatrix();
        if (0 == Hx) rx ? (Kx.addAtIndex(12, xx.x), Kx.addAtIndex(13, xx.y), Kx.addAtIndex(14, xx.z)) : Kx.setTranslationFromFloats(xx.x, xx.y, xx.z);
        else {
          const Hx = ex._TmpMats[0],
            cx = ex._TmpVecs[0];
          this.parent ? (Hx.xR(this.parent.getAbsoluteMatrix()), Ox && Hx.multiplyToRef(Ox.getWorldMatrix(), Hx)) : hx.b.IdentityToRef(Hx), rx && Hx.setTranslationFromFloats(0, 0, 0), Hx.invert(), hx.n.TransformCoordinatesToRef(xx, Hx, cx), rx ? (Kx.addAtIndex(12, cx.x), Kx.addAtIndex(13, cx.y), Kx.addAtIndex(14, cx.z)) : Kx.setTranslationFromFloats(cx.x, cx.y, cx.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(xx, Hx, Ox, !0)
      }
      setPosition(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(xx, Hx, Ox, !1)
      }
      setAbsolutePosition(xx, Hx) {
        this.setPosition(xx, 1, Hx)
      }
      scale(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Kx = this.getLocalMatrix(),
          cx = ex._TmpMats[0];
        hx.b.ScalingToRef(xx, Hx, Ox, cx), cx.multiplyToRef(Kx, Kx), cx.invert();
        for (const hx of this.children) {
          const rx = hx.getLocalMatrix();
          rx.multiplyToRef(cx, rx), rx.multiplyAtIndex(12, xx), rx.multiplyAtIndex(13, Hx), rx.multiplyAtIndex(14, Ox), hx._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), rx)
          for (const hx of this.children) hx.scale(xx, Hx, Ox, rx)
      }
      setScale(xx) {
        this._decompose(), this._localScaling.xR(xx), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(xx) {
        this._decompose(), xx.xR(this._localScaling)
      }
      setYawPitchRoll(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === rx) {
          const cx = ex._TmpQuat;
          return hx.f.RotationYawPitchRollToRef(xx, Hx, Ox, cx), void this.setRotationQuaternion(cx, rx, Kx)
        }
        const cx = ex._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(cx, Kx)) return;
        const Jx = ex._TmpMats[1];
        hx.b.RotationYawPitchRollToRef(xx, Hx, Ox, Jx), cx.multiplyToRef(Jx, Jx), this._rotateWithMatrix(Jx, rx, Kx)
      }
      rotate(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        const Kx = ex._TmpMats[0];
        Kx.setTranslationFromFloats(0, 0, 0), hx.b.RotationAxisToRef(xx, Hx, Kx), this._rotateWithMatrix(Kx, Ox, rx)
      }
      setAxisAngle(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === Ox) {
          const Kx = ex._TmpQuat;
          return hx.f.RotationAxisToRef(xx, Hx, Kx), void this.setRotationQuaternion(Kx, Ox, rx)
        }
        const Kx = ex._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Kx, rx)) return;
        const cx = ex._TmpMats[1];
        hx.b.RotationAxisToRef(xx, Hx, cx), Kx.multiplyToRef(cx, cx), this._rotateWithMatrix(cx, Ox, rx)
      }
      setRotation(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(xx.y, xx.x, xx.z, Hx, Ox)
      }
      setRotationQuaternion(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Hx) return this._decompose(), this._localRotation.xR(xx), void this._markAsDirtyAndCompose();
        const rx = ex._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(rx, Ox)) return;
        const Kx = ex._TmpMats[1];
        hx.b.FromQuaternionToRef(xx, Kx), rx.multiplyToRef(Kx, Kx), this._rotateWithMatrix(Kx, Hx, Ox)
      }
      setRotationMatrix(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === Hx) {
          const rx = ex._TmpQuat;
          return hx.f.FromRotationMatrixToRef(xx, rx), void this.setRotationQuaternion(rx, Hx, Ox)
        }
        const rx = ex._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(rx, Ox)) return;
        const Kx = ex._TmpMats[1];
        Kx.xR(xx), rx.multiplyToRef(xx, Kx), this._rotateWithMatrix(Kx, Hx, Ox)
      }
      _rotateWithMatrix(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = this.getLocalMatrix(),
          Kx = rx.m[12],
          hx = rx.m[13],
          cx = rx.m[14],
          Jx = this.getParent(),
          tx = ex._TmpMats[3],
          Sx = ex._TmpMats[4];
        Jx && 1 == Hx ? (Ox ? (tx.xR(Ox.getWorldMatrix()), Jx.getAbsoluteMatrix().multiplyToRef(tx, tx)) : tx.xR(Jx.getAbsoluteMatrix()), Sx.xR(tx), Sx.invert(), rx.multiplyToRef(tx, rx), rx.multiplyToRef(xx, rx), rx.multiplyToRef(Sx, rx)) : 1 == Hx && Ox ? (tx.xR(Ox.getWorldMatrix()), Sx.xR(tx), Sx.invert(), rx.multiplyToRef(tx, rx), rx.multiplyToRef(xx, rx), rx.multiplyToRef(Sx, rx)) : rx.multiplyToRef(xx, rx), rx.setTranslationFromFloats(Kx, hx, cx), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(xx, Hx) {
        const Ox = ex._TmpMats[2];
        return xx.xR(this.getAbsoluteMatrix()), Hx ? (xx.multiplyToRef(Hx.getWorldMatrix(), xx), hx.b.ScalingToRef(Hx.Co.x, Hx.Co.y, Hx.Co.z, Ox)) : hx.b.IdentityToRef(Ox), xx.invert(), !isNaN(xx.m[0]) && (Ox.multiplyAtIndex(0, this._scalingDeterminant), xx.multiplyToRef(Ox, xx), !0)
      }
      fW() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = hx.n.Zero();
        return this.getPositionToRef(xx, Hx, Ox), Ox
      }
      getPositionToRef() {
        let xx = arguments.length > 1 ? arguments[1] : void 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const xx = this.getLocalMatrix();
          Hx.x = xx.m[12], Hx.y = xx.m[13], Hx.z = xx.m[14]
        } else {
          const Ox = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
          xx && Ox.multiplyToRef(xx.getWorldMatrix(), Ox), Hx.x = Ox.m[12], Hx.y = Ox.m[13], Hx.z = Ox.m[14]
        }
      }
      getAbsolutePosition() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const Hx = hx.n.Zero();
        return this.getPositionToRef(1, xx, Hx), Hx
      }
      getAbsolutePositionToRef(xx, Hx) {
        this.getPositionToRef(1, xx, Hx)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.xR(this._localMatrix);
          const xx = this._skeleton.getPoseMatrix();
          xx && this._absoluteMatrix.multiplyToRef(xx, this._absoluteMatrix)
        }
        const xx = this.children,
          Hx = xx.length;
        for (let Ox = 0; Ox < Hx; Ox++) xx[Ox].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      Z5(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = hx.n.Zero();
        return this.getDirectionToRef(xx, Hx, Ox), Ox
      }
      getDirectionToRef(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
        Hx && rx.multiplyToRef(Hx.getWorldMatrix(), rx), hx.n.TransformNormalToRef(xx, rx, Ox), Ox.normalize()
      }
      getRotation() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = hx.n.Zero();
        return this.getRotationToRef(xx, Hx, Ox), Ox
      }
      getRotationToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = ex._TmpQuat;
        this.getRotationQuaternionToRef(xx, Hx, rx), rx.toEulerAnglesToRef(Ox)
      }
      getRotationQuaternion() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = hx.f.Identity();
        return this.getRotationQuaternionToRef(xx, Hx, Ox), Ox
      }
      getRotationQuaternionToRef() {
        let xx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Hx.xR(this._localRotation);
        else {
          const Ox = ex._TmpMats[0],
            rx = this.getAbsoluteMatrix();
          xx ? rx.multiplyToRef(xx.getWorldMatrix(), Ox) : Ox.xR(rx), Ox.multiplyAtIndex(0, this._scalingDeterminant), Ox.multiplyAtIndex(1, this._scalingDeterminant), Ox.multiplyAtIndex(2, this._scalingDeterminant), Ox.decompose(void 0, Hx, void 0)
        }
      }
      getRotationMatrix() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 ? arguments[1] : void 0;
        const Ox = hx.b.Identity();
        return this.getRotationMatrixToRef(xx, Hx, Ox), Ox
      }
      getRotationMatrixToRef() {
        let xx = arguments.length > 1 ? arguments[1] : void 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(Hx);
        else {
          const Ox = ex._TmpMats[0],
            rx = this.getAbsoluteMatrix();
          xx ? rx.multiplyToRef(xx.getWorldMatrix(), Ox) : Ox.xR(rx), Ox.multiplyAtIndex(0, this._scalingDeterminant), Ox.multiplyAtIndex(1, this._scalingDeterminant), Ox.multiplyAtIndex(2, this._scalingDeterminant), Ox.getRotationMatrixToRef(Hx)
        }
      }
      getAbsolutePositionFromLocal(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = hx.n.Zero();
        return this.getAbsolutePositionFromLocalToRef(xx, Hx, Ox), Ox
      }
      getAbsolutePositionFromLocalToRef(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
        Hx && rx.multiplyToRef(Hx.getWorldMatrix(), rx), hx.n.TransformCoordinatesToRef(xx, rx, Ox)
      }
      getLocalPositionFromAbsolute(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Ox = hx.n.Zero();
        return this.getLocalPositionFromAbsoluteToRef(xx, Hx, Ox), Ox
      }
      getLocalPositionFromAbsoluteToRef(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
        Hx && rx.multiplyToRef(Hx.getWorldMatrix(), rx), rx.invert(), hx.n.TransformCoordinatesToRef(xx, rx, Ox)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const xx = this._skeleton.bones.indexOf(this);
        if (-1 !== xx && this._skeleton.bones.splice(xx, 1), this._parentNode && this._parentNode.children) {
          const xx = this._parentNode.children,
            Hx = xx.indexOf(this); - 1 !== Hx && xx.splice(Hx, 1)
        }
        super.dispose()
      }
    }
    ex._TmpVecs = (0, sx.b)(2, hx.n.Zero), ex._TmpQuat = hx.f.Identity(), ex._TmpMats = (0, sx.b)(5, hx.b.Identity), (mx = ex.prototype).copyAnimationRange ?? (mx.copyAnimationRange = (0, lx.j)("Bone", "copyAnimationRange"));
    var px = Ox(42849);
    let Ex = !1;
    var Rx = Ox(42690),
      Ux = Ox(43078),
      qx = Ox(43085),
      Lx = Ox(43083),
      Vx = Ox(42889);

    function wx(xx, Hx) {
      const Ox = (0, Xx.RandomRange)(0, 1);
      Dx.g.LerpToRef(Hx.color1, Hx.color2, Ox, xx.color)
    }

    function Bx(xx, Hx) {
      Hx.colorDead.subtractToRef(xx.color, Hx._colorDiff), Hx._colorDiff.scaleToRef(1 / xx.lifeTime, xx.colorStep)
    }

    function Zx(xx, Hx) {
      xx._properties.currentColorGradient = Hx._colorGradients[0], xx._properties.currentColorGradient.getColorToRef(xx.color), xx._properties.currentColor1.xR(xx.color), Hx._colorGradients.length > 1 ? Hx._colorGradients[1].getColorToRef(xx._properties.currentColor2) : xx._properties.currentColor2.xR(xx.color)
    }

    function gx(xx, Hx) {
      const Ox = Hx._colorGradients;
      rx.j.GetCurrentGradient(Hx._ratio, Ox, ((Hx, Ox, rx) => {
        Hx !== xx._properties.currentColorGradient && (xx._properties.currentColor1.xR(xx._properties.currentColor2), Ox.getColorToRef(xx._properties.currentColor2), xx._properties.currentColorGradient = Hx), Dx.g.LerpToRef(xx._properties.currentColor1, xx._properties.currentColor2, rx, xx.color), xx.color.a < 0 && (xx.color.a = 0)
      }))
    }

    function Cx(xx, Hx) {
      xx.colorStep.scaleToRef(Hx._scaledUpdateSpeed, Hx._scaledColorStep), xx.color.addInPlace(Hx._scaledColorStep), xx.color.a < 0 && (xx.color.a = 0)
    }

    function kx(xx, Hx) {
      rx.j.GetCurrentGradient(Hx._ratio, Hx._angularSpeedGradients, ((Hx, Ox, rx) => {
        Hx !== xx._properties.currentAngularSpeedGradient && (xx._properties.currentAngularSpeed1 = xx._properties.currentAngularSpeed2, xx._properties.currentAngularSpeed2 = Ox.getFactor(), xx._properties.currentAngularSpeedGradient = Hx), xx.angularSpeed = (0, Xx.Lerp)(xx._properties.currentAngularSpeed1, xx._properties.currentAngularSpeed2, rx)
      }))
    }

    function yx(xx, Hx) {
      xx.angle += xx.angularSpeed * Hx._scaledUpdateSpeed
    }

    function vx(xx, Hx) {
      Hx.particleEmitterType.startDirectionFunction(Hx._emitterWorldMatrix, xx.direction, xx, Hx.isLocal, Hx._emitterInverseWorldMatrix)
    }

    function xH(xx, Hx) {
      Hx.startDirectionFunction(Hx._emitterWorldMatrix, xx.direction, xx, Hx.isLocal)
    }

    function HH(xx, Hx) {
      xx._properties.currentVelocityGradient = Hx._velocityGradients[0], xx._properties.currentVelocity1 = xx._properties.currentVelocityGradient.getFactor(), Hx._velocityGradients.length > 1 ? xx._properties.currentVelocity2 = Hx._velocityGradients[1].getFactor() : xx._properties.currentVelocity2 = xx._properties.currentVelocity1
    }

    function OH(xx, Hx) {
      xx._properties.currentLimitVelocityGradient = Hx._limitVelocityGradients[0], xx._properties.currentLimitVelocity1 = xx._properties.currentLimitVelocityGradient.getFactor(), Hx._limitVelocityGradients.length > 1 ? xx._properties.currentLimitVelocity2 = Hx._limitVelocityGradients[1].getFactor() : xx._properties.currentLimitVelocity2 = xx._properties.currentLimitVelocity1
    }

    function rH(xx, Hx) {
      rx.j.GetCurrentGradient(Hx._ratio, Hx._velocityGradients, ((Hx, Ox, rx) => {
        Hx !== xx._properties.currentVelocityGradient && (xx._properties.currentVelocity1 = xx._properties.currentVelocity2, xx._properties.currentVelocity2 = Ox.getFactor(), xx._properties.currentVelocityGradient = Hx), xx._properties.directionScale *= (0, Xx.Lerp)(xx._properties.currentVelocity1, xx._properties.currentVelocity2, rx)
      }))
    }

    function KH(xx, Hx) {
      rx.j.GetCurrentGradient(Hx._ratio, Hx._limitVelocityGradients, ((Ox, rx, Kx) => {
        Ox !== xx._properties.currentLimitVelocityGradient && (xx._properties.currentLimitVelocity1 = xx._properties.currentLimitVelocity2, xx._properties.currentLimitVelocity2 = rx.getFactor(), xx._properties.currentLimitVelocityGradient = Ox);
        const hx = (0, Xx.Lerp)(xx._properties.currentLimitVelocity1, xx._properties.currentLimitVelocity2, Kx);
        xx.direction.length() > hx && xx.direction.scaleInPlace(Hx.limitVelocityDamping)
      }))
    }

    function hH(xx) {
      xx.direction.scaleToRef(xx._properties.directionScale, xx._properties.scaledDirection)
    }

    function cH(xx, Hx) {
      Hx.particleEmitterType.startPositionFunction(Hx._emitterWorldMatrix, xx.position, xx, Hx.isLocal)
    }

    function JH(xx, Hx) {
      Hx.startPositionFunction(Hx._emitterWorldMatrix, xx.position, xx, Hx.isLocal)
    }

    function tH(xx, Hx) {
      xx._properties.localPosition ? xx._properties.localPosition.xR(xx.position) : xx._properties.localPosition = xx.position.clone(), hx.n.TransformCoordinatesToRef(xx._properties.localPosition, Hx._emitterWorldMatrix, xx.position)
    }

    function SH(xx, Hx) {
      Hx.isLocal && xx._properties.localPosition ? (xx._properties.localPosition.addInPlace(xx._properties.scaledDirection), hx.n.TransformCoordinatesToRef(xx._properties.localPosition, Hx._emitterWorldMatrix, xx.position)) : xx.position.addInPlace(xx._properties.scaledDirection)
    }

    function DH(xx, Hx) {
      xx._properties.currentDragGradient = Hx._dragGradients[0], xx._properties.currentDrag1 = xx._properties.currentDragGradient.getFactor(), Hx._dragGradients.length > 1 ? xx._properties.currentDrag2 = Hx._dragGradients[1].getFactor() : xx._properties.currentDrag2 = xx._properties.currentDrag1
    }

    function oH(xx, Hx) {
      rx.j.GetCurrentGradient(Hx._ratio, Hx._dragGradients, ((Hx, Ox, rx) => {
        Hx !== xx._properties.currentDragGradient && (xx._properties.currentDrag1 = xx._properties.currentDrag2, xx._properties.currentDrag2 = Ox.getFactor(), xx._properties.currentDragGradient = Hx);
        const Kx = (0, Xx.Lerp)(xx._properties.currentDrag1, xx._properties.currentDrag2, rx);
        xx._properties.scaledDirection.scaleInPlace(1 - Kx)
      }))
    }

    function iH(xx, Hx) {
      xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.BHx(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2.BHx(Math.random(), Math.random(), Math.random())) : (xx._properties.randomNoiseCoordinates1 = new hx.n(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2 = new hx.n(Math.random(), Math.random(), Math.random()))
    }

    function XH(xx, Hx) {
      const Ox = Hx._noiseTextureData,
        rx = Hx._noiseTextureSize;
      if (Ox && rx && xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2) {
        const Kx = Hx._fetchR(xx._properties.randomNoiseCoordinates1.x, xx._properties.randomNoiseCoordinates1.y, rx.width, rx.height, Ox),
          cx = Hx._fetchR(xx._properties.randomNoiseCoordinates1.z, xx._properties.randomNoiseCoordinates2.x, rx.width, rx.height, Ox),
          Jx = Hx._fetchR(xx._properties.randomNoiseCoordinates2.y, xx._properties.randomNoiseCoordinates2.z, rx.width, rx.height, Ox),
          tx = hx.j.hj[0],
          Sx = hx.j.hj[1];
        tx.BHx((2 * Kx - 1) * Hx.noiseStrength.x, (2 * cx - 1) * Hx.noiseStrength.y, (2 * Jx - 1) * Hx.noiseStrength.z), tx.scaleToRef(Hx._tempScaledUpdateSpeed, Sx), xx.direction.addInPlace(Sx)
      }
    }

    function IH(xx, Hx) {
      Hx.gravity.scaleToRef(Hx._tempScaledUpdateSpeed, Hx._scaledGravity), xx.direction.addInPlace(Hx._scaledGravity)
    }

    function jH(xx, Hx) {
      xx.size = (0, Xx.RandomRange)(Hx.minSize, Hx.maxSize), xx.scale.BHx((0, Xx.RandomRange)(Hx.minScaleX, Hx.maxScaleX), (0, Xx.RandomRange)(Hx.minScaleY, Hx.maxScaleY))
    }

    function NH(xx, Hx) {
      xx._properties.currentSizeGradient = Hx._sizeGradients[0], xx._properties.currentSize1 = xx._properties.currentSizeGradient.getFactor(), xx.size = xx._properties.currentSize1, Hx._sizeGradients.length > 1 ? xx._properties.currentSize2 = Hx._sizeGradients[1].getFactor() : xx._properties.currentSize2 = xx._properties.currentSize1, xx.scale.BHx((0, Xx.RandomRange)(Hx.minScaleX, Hx.maxScaleX), (0, Xx.RandomRange)(Hx.minScaleY, Hx.maxScaleY))
    }

    function AH(xx, Hx) {
      const Ox = Hx._actualFrame / Hx.targetStopDuration;
      rx.j.GetCurrentGradient(Ox, Hx._startSizeGradients, ((Ox, rx, Kx) => {
        Ox !== Hx._currentStartSizeGradient && (Hx._currentStartSize1 = Hx._currentStartSize2, Hx._currentStartSize2 = rx.getFactor(), Hx._currentStartSizeGradient = Ox);
        const hx = (0, Xx.Lerp)(Hx._currentStartSize1, Hx._currentStartSize2, Kx);
        xx.scale.scaleInPlace(hx)
      }))
    }

    function fH(xx, Hx) {
      rx.j.GetCurrentGradient(Hx._ratio, Hx._sizeGradients, ((Hx, Ox, rx) => {
        Hx !== xx._properties.currentSizeGradient && (xx._properties.currentSize1 = xx._properties.currentSize2, xx._properties.currentSize2 = Ox.getFactor(), xx._properties.currentSizeGradient = Hx), xx.size = (0, Xx.Lerp)(xx._properties.currentSize1, xx._properties.currentSize2, rx)
      }))
    }

    function TH(xx, Hx) {
      xx.remapData = new hx.o(0, 1, 0, 1)
    }

    function aH(xx, Hx) {
      Hx._colorRemapGradients && Hx._colorRemapGradients.length > 0 && rx.j.GetCurrentGradient(Hx._ratio, Hx._colorRemapGradients, ((Hx, Ox, rx) => {
        const Kx = (0, Xx.Lerp)(Hx.factor1, Ox.factor1, rx),
          hx = (0, Xx.Lerp)(Hx.factor2, Ox.factor2, rx);
        xx.remapData.x = Kx, xx.remapData.y = hx - Kx
      })), Hx._alphaRemapGradients && Hx._alphaRemapGradients.length > 0 && rx.j.GetCurrentGradient(Hx._ratio, Hx._alphaRemapGradients, ((Hx, Ox, rx) => {
        const Kx = (0, Xx.Lerp)(Hx.factor1, Ox.factor1, rx),
          hx = (0, Xx.Lerp)(Hx.factor2, Ox.factor2, rx);
        xx.remapData.z = Kx, xx.remapData.w = hx - Kx
      }))
    }

    function PH(xx, Hx) {
      const Ox = (0, Xx.Clamp)(Hx._actualFrame / Hx.targetStopDuration);
      rx.j.GetCurrentGradient(Ox, Hx._lifeTimeGradients, ((Hx, rx) => {
        const Kx = Hx,
          hx = rx,
          cx = Kx.getFactor(),
          Jx = hx.getFactor(),
          tx = (Ox - Kx.gradient) / (hx.gradient - Kx.gradient);
        xx.lifeTime = (0, Xx.Lerp)(cx, Jx, tx)
      })), Hx._emitPower = (0, Xx.RandomRange)(Hx.minEmitPower, Hx.maxEmitPower)
    }

    function zH(xx, Hx) {
      xx.lifeTime = (0, Xx.RandomRange)(Hx.minLifeTime, Hx.maxLifeTime), Hx._emitPower = (0, Xx.RandomRange)(Hx.minEmitPower, Hx.maxEmitPower)
    }

    function WH(xx, Hx) {
      0 === Hx._emitPower ? (xx._properties.initialDirection ? xx._properties.initialDirection.xR(xx.direction) : xx._properties.initialDirection = xx.direction.clone(), xx.direction.set(0, 0, 0)) : (xx._properties.initialDirection = null, xx.direction.scaleInPlace(Hx._emitPower)), xx.direction.addInPlace(Hx._inheritedVelocityOffset)
    }

    function YH(xx, Hx) {
      xx.angularSpeed = (0, Xx.RandomRange)(Hx.minAngularSpeed, Hx.maxAngularSpeed), xx.angle = (0, Xx.RandomRange)(Hx.minInitialRotation, Hx.maxInitialRotation)
    }

    function FH(xx, Hx) {
      xx._properties.currentAngularSpeedGradient = Hx._angularSpeedGradients[0], xx.angularSpeed = xx._properties.currentAngularSpeedGradient.getFactor(), xx._properties.currentAngularSpeed1 = xx.angularSpeed, Hx._angularSpeedGradients.length > 1 ? xx._properties.currentAngularSpeed2 = Hx._angularSpeedGradients[1].getFactor() : xx._properties.currentAngularSpeed2 = xx._properties.currentAngularSpeed1, xx.angle = (0, Xx.RandomRange)(Hx.minInitialRotation, Hx.maxInitialRotation)
    }

    function uH(xx, Hx) {
      xx._properties.initialStartSpriteCellId = Hx.startSpriteCellID, xx._properties.initialEndSpriteCellId = Hx.endSpriteCellID, xx._properties.initialSpriteCellLoop = Hx.spriteCellLoop
    }

    function dH(xx, Hx) {
      xx.previousItem = Hx.previousItem, xx.nextItem = Hx, Hx.previousItem && (Hx.previousItem.nextItem = xx), Hx.previousItem = xx
    }

    function GH(xx, Hx) {
      xx.previousItem = Hx, xx.nextItem = Hx.nextItem, Hx.nextItem && (Hx.nextItem.previousItem = xx), Hx.nextItem = xx
    }

    function bH(xx) {
      xx.previousItem && (xx.previousItem.nextItem = xx.nextItem), xx.nextItem && (xx.nextItem.previousItem = xx.previousItem)
    }
    var MH = Ox(43124);
    class QH extends zx {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(xx) {
        this._startDirectionFunction !== xx && (this._startDirectionFunction = xx, this._directionCreation.process = xx ? xH : vx)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(xx) {
        this._startPositionFunction !== xx && (this._startPositionFunction = xx, this._positionCreation.process = xx ? JH : cH)
      }
      set onDispose(xx) {
        this._onDisposeObserver && this.gL.remove(this._onDisposeObserver), this._onDisposeObserver = this.gL.add(xx)
      }
      get pM() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(xx) {
        this._useRampGradients !== xx && (this._useRampGradients = xx, this._resetEffect(), xx ? (this._rampCreation = {
          process: TH,
          previousItem: null,
          nextItem: null
        }, GH(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: aH,
          previousItem: null,
          nextItem: null
        }, GH(this._remapGradientProcessing, this._gravityProcessing))) : (bH(this._rampCreation), bH(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(xx) {
        this._isLocal !== xx && (this._isLocal = xx, xx ? (this._isLocalCreation = {
          process: tH,
          previousItem: null,
          nextItem: null
        }, GH(this._isLocalCreation, this._positionCreation)) : bH(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(xx) {
        this._animationSheetEnabled !== xx && (this._animationSheetEnabled = xx, xx ? (this._sheetCreation = {
          process: uH,
          previousItem: null,
          nextItem: null
        }, GH(this._sheetCreation, this._colorDeadCreation)) : bH(this._sheetCreation), this._reset())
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[xx]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[xx] ?? this._customWrappers[0]
      }
      setCustomEffect(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[Hx] = new Ux.b(this._engine), this._customWrappers[Hx].effect = xx, this._customWrappers[Hx].drawContext && (this._customWrappers[Hx].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Kx.c), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(xx) {
        if (this.noiseTexture !== xx) {
          if (this._noiseTexture = xx, !xx) return bH(this._noiseCreation), void bH(this._noiseProcessing);
          this._noiseCreation = {
            process: iH,
            previousItem: null,
            nextItem: null
          }, GH(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: XH,
            previousItem: null,
            nextItem: null
          }, GH(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Jx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          Sx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Ex || (Ex = !0, Qx(px.i, ex)), (0, Rx.d)(), super(xx), this._emitterInverseWorldMatrix = hx.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new hx.n, this.gL = new Kx.c, this.onStoppedObservable = new Kx.c, this.onStartedObservable = new Kx.c, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Dx.g(0, 0, 0, 0), this._colorDiff = new Dx.g(0, 0, 0, 0), this._scaledGravity = hx.n.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = xx => {}, this.recycleParticle = xx => {
          const Hx = this._particles.pop();
          Hx !== xx && Hx.copyTo(xx), Hx.metadata = null, this._stockParticles.push(Hx)
        }, this._createParticle = () => {
          let xx;
          return 0 !== this._stockParticles.length ? (xx = this._stockParticles.pop(), xx._reset()) : xx = new Yx(this), this._prepareParticle(xx), xx
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Hx, this._epsilon = Jx, Ox && "Scene" !== Ox.getClassName() ? (this._engine = Ox, this.defaultProjectionMatrix = hx.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Ox || tx.c.LastCreatedScene, this._engine = this._scene.rj(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.QG.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: zH,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: cH,
          previousItem: null,
          nextItem: null
        }, GH(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: vx,
          previousItem: null,
          nextItem: null
        }, GH(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: WH,
          previousItem: null,
          nextItem: null
        }, GH(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: jH,
          previousItem: null,
          nextItem: null
        }, GH(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: YH,
          previousItem: null,
          nextItem: null
        }, GH(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: wx,
          previousItem: null,
          nextItem: null
        }, GH(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Bx,
          previousItem: null,
          nextItem: null
        }, GH(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, Sx || (this._colorProcessing = {
          process: Cx,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: yx,
          previousItem: null,
          nextItem: null
        }, GH(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: hH,
          previousItem: null,
          nextItem: null
        }, GH(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: SH,
          previousItem: null,
          nextItem: null
        }, GH(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: IH,
          previousItem: null,
          nextItem: null
        }, GH(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = cx, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new Ux.b(this._engine)
        }, this._customWrappers[0].effect = rx, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new ox.e, this.updateFunction = xx => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((xx => {
            this._noiseTextureData = xx
          })));
          const Hx = xx === this._particles;
          for (let Ox = 0; Ox < xx.length; Ox++) {
            const rx = xx[Ox];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const Kx = rx.age;
            if (rx.age += this._tempScaledUpdateSpeed, rx.age > rx.lifeTime) {
              const xx = rx.age - Kx,
                Hx = rx.lifeTime - Kx;
              this._tempScaledUpdateSpeed = Hx * this._tempScaledUpdateSpeed / xx, rx.age = rx.lifeTime
            }
            this._ratio = rx.age / rx.lifeTime, rx._properties.directionScale = this._tempScaledUpdateSpeed;
            let hx = this._updateQueueStart;
            for (; hx;) hx.process(rx, this), hx = hx.nextItem;
            if (this._isAnimationSheetEnabled && !Sx && rx.updateCellIndex(), rx._inheritParticleInfoToSubEmitters(), rx.age >= rx.lifeTime) {
              if (this._emitFromParticle(rx), rx._properties.attachedSubEmitters) {
                for (const xx of rx._properties.attachedSubEmitters) xx.particleSystem.disposeOnStop = !0, xx.particleSystem.stop();
                rx._properties.attachedSubEmitters = null
              }
              this.recycleParticle(rx), Hx && Ox--
            } else;
          }
        }
      }
      serialize(xx) {
        throw new Error("Method not implemented.")
      }
      clone(xx, Hx) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = PH : this._lifeTimeCreation.process = zH
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: AH,
          previousItem: null,
          nextItem: null
        }, GH(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (bH(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(xx) {
        this.targetStopDuration !== xx && (this._targetStopDuration = xx, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(xx, Hx, Ox) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, xx, Hx, Ox), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(xx) {
        return this._removeFactorGradient(this._lifeTimeGradients, xx), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(xx, Hx, Ox) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = NH, this._sizeGradientProcessing = {
          process: fH,
          previousItem: null,
          nextItem: null
        }, dH(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, xx, Hx, Ox), this
      }
      removeSizeGradient(xx) {
        return this._removeFactorGradient(this._sizeGradients, xx), 0 === this._sizeGradients?.length && (bH(this._sizeGradientProcessing), this._sizeCreation.process = jH), this
      }
      addColorRemapGradient(xx, Hx, Ox) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, xx, Hx, Ox), this
      }
      removeColorRemapGradient(xx) {
        return this._removeFactorGradient(this._colorRemapGradients, xx), this
      }
      addAlphaRemapGradient(xx, Hx, Ox) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, xx, Hx, Ox), this
      }
      removeAlphaRemapGradient(xx) {
        return this._removeFactorGradient(this._alphaRemapGradients, xx), this
      }
      addAngularSpeedGradient(xx, Hx, Ox) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = FH, this._angularSpeedGradientProcessing = {
          process: kx,
          previousItem: null,
          nextItem: null
        }, dH(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, xx, Hx, Ox), this
      }
      removeAngularSpeedGradient(xx) {
        return this._removeFactorGradient(this._angularSpeedGradients, xx), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = YH, bH(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(xx, Hx, Ox) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: HH,
          previousItem: null,
          nextItem: null
        }, GH(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: rH,
          previousItem: null,
          nextItem: null
        }, dH(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, xx, Hx, Ox), this
      }
      removeVelocityGradient(xx) {
        return this._removeFactorGradient(this._velocityGradients, xx), 0 === this._velocityGradients?.length && (bH(this._velocityCreation), bH(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(xx, Hx, Ox) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: OH,
          previousItem: null,
          nextItem: null
        }, GH(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: KH,
          previousItem: null,
          nextItem: null
        }, GH(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, xx, Hx, Ox), this
      }
      removeLimitVelocityGradient(xx) {
        return this._removeFactorGradient(this._limitVelocityGradients, xx), 0 === this._limitVelocityGradients?.length && (bH(this._limitVelocityCreation), bH(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(xx, Hx, Ox) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: DH,
          previousItem: null,
          nextItem: null
        }, dH(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: oH,
          previousItem: null,
          nextItem: null
        }, dH(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, xx, Hx, Ox), this
      }
      removeDragGradient(xx) {
        return this._removeFactorGradient(this._dragGradients, xx), 0 === this._dragGradients?.length && (bH(this._dragCreation), bH(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(xx, Hx, Ox) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, xx, Hx, Ox), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(xx) {
        return this._removeFactorGradient(this._startSizeGradients, xx), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const xx = new Uint8Array(4 * this._rawTextureWidth),
          Hx = Dx.j.Color3[0];
        for (let Ox = 0; Ox < this._rawTextureWidth; Ox++) {
          const Kx = Ox / this._rawTextureWidth;
          rx.j.GetCurrentGradient(Kx, this._rampGradients, ((rx, Kx, hx) => {
            Dx.e.LerpToRef(rx.color, Kx.color, hx, Hx), xx[4 * Ox] = 255 * Hx.r, xx[4 * Ox + 1] = 255 * Hx.g, xx[4 * Ox + 2] = 255 * Hx.b, xx[4 * Ox + 3] = 255
          }))
        }
        this._rampGradientsTexture = Jx.d.CreateRGBATexture(xx, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((xx, Hx) => xx.gradient < Hx.gradient ? -1 : xx.gradient > Hx.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(xx, Hx) {
        this._rampGradients || (this._rampGradients = []);
        const Ox = new rx.d(xx, Hx);
        return this._rampGradients.push(Ox), this._syncRampGradientTexture(), this
      }
      removeRampGradient(xx) {
        return this._removeGradientAndTexture(xx, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(xx, Hx, Ox) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Zx, this._colorProcessing.process = gx);
        const Kx = new rx.b(xx, Hx, Ox);
        return this._colorGradients.push(Kx), this._colorGradients.sort(((xx, Hx) => xx.gradient < Hx.gradient ? -1 : xx.gradient > Hx.gradient ? 1 : 0)), this
      }
      removeColorGradient(xx) {
        if (!this._colorGradients) return this;
        let Hx = 0;
        for (const Ox of this._colorGradients) {
          if (Ox.gradient === xx) {
            this._colorGradients.splice(Hx, 1);
            break
          }
          Hx++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = wx, this._colorProcessing.process = Cx), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const xx of this._drawWrappers)
            if (xx)
              for (const Hx of xx) Hx?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(xx, Hx, Ox, rx, Kx) {
        return Kx[4 * (((xx = .5 * Math.abs(xx) + .5) * Ox % Ox | 0) + ((Hx = .5 * Math.abs(Hx) + .5) * rx % rx | 0) * Ox)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const xx = this._engine,
          Hx = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * Hx), this._vertexBuffer = new cx.b(xx, this._vertexData, !0, Hx);
        let Ox = 0;
        const rx = this._vertexBuffer.createVertexBuffer(cx.k.PositionKind, Ox, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[cx.k.PositionKind] = rx, Ox += 3;
        const Kx = this._vertexBuffer.createVertexBuffer(cx.k.ColorKind, Ox, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[cx.k.ColorKind] = Kx, Ox += 4;
        const hx = this._vertexBuffer.createVertexBuffer("angle", Ox, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = hx, Ox += 1;
        const Jx = this._vertexBuffer.createVertexBuffer("size", Ox, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Jx, Ox += 2, this._isAnimationSheetEnabled) {
          const xx = this._vertexBuffer.createVertexBuffer("cellIndex", Ox, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = xx, Ox += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const xx = this._vertexBuffer.createVertexBuffer("direction", Ox, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = xx, Ox += 3
        }
        if (this._useRampGradients) {
          const xx = this._vertexBuffer.createVertexBuffer("remapData", Ox, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = xx, Ox += 4
        }
        let tx;
        if (this._useInstancing) {
          const Hx = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new cx.b(xx, Hx, !1, 2), tx = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else tx = this._vertexBuffer.createVertexBuffer("offset", Ox, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = tx, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const xx = [],
          Hx = [];
        let Ox = 0;
        for (let rx = 0; rx < this._capacity; rx++) xx.push(Ox), xx.push(Ox + 1), xx.push(Ox + 2), xx.push(Ox), xx.push(Ox + 2), xx.push(Ox + 3), Hx.push(Ox, Ox + 1, Ox + 1, Ox + 2, Ox + 2, Ox + 3, Ox + 3, Ox, Ox, Ox + 3), Ox += 4;
        this._indexBuffer = this._engine.createIndexBuffer(xx), this._linesIndexBuffer = this._engine.createIndexBuffer(Hx)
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (xx) return this.startDelay = xx, void setTimeout((() => {
          this.start(0)
        }), xx);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const xx = this.noiseTexture;
          if (xx && xx.onGeneratedObservable) xx.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let Hx = 0; Hx < this.preWarmCycles; Hx++) this.animate(!0), xx.render()
            }))
          }));
          else
            for (let Hx = 0; Hx < this.preWarmCycles; Hx++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(xx))
      }
      _postStop(xx) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(xx, Hx, Ox, rx) {
        let Kx = xx * this._vertexBufferSize;
        const cx = hx.j.hj[0].xR(this._scene?.floatingOriginOffset || hx.n.ZeroReadOnly);
        if (this._vertexData[Kx++] = Hx.position.x + this.worldOffset.x - cx.x, this._vertexData[Kx++] = Hx.position.y + this.worldOffset.y - cx.y, this._vertexData[Kx++] = Hx.position.z + this.worldOffset.z - cx.z, this._vertexData[Kx++] = Hx.color.r, this._vertexData[Kx++] = Hx.color.g, this._vertexData[Kx++] = Hx.color.b, this._vertexData[Kx++] = Hx.color.a, this._vertexData[Kx++] = Hx.angle, this._vertexData[Kx++] = Hx.scale.x * Hx.size, this._vertexData[Kx++] = Hx.scale.y * Hx.size, this._isAnimationSheetEnabled && (this._vertexData[Kx++] = Hx.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[Kx++] = Hx.direction.x, this._vertexData[Kx++] = Hx.direction.y, this._vertexData[Kx++] = Hx.direction.z);
        else if (Hx._properties.initialDirection) {
          let xx = Hx._properties.initialDirection;
          this.isLocal && (hx.n.TransformNormalToRef(xx, this._emitterWorldMatrix, hx.j.hj[0]), xx = hx.j.hj[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Kx++] = xx.x, this._vertexData[Kx++] = xx.y, this._vertexData[Kx++] = xx.z
        } else {
          let xx = Hx.direction;
          this.isLocal && (hx.n.TransformNormalToRef(xx, this._emitterWorldMatrix, hx.j.hj[0]), xx = hx.j.hj[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Kx++] = xx.x, this._vertexData[Kx++] = xx.y, this._vertexData[Kx++] = xx.z
        }
        this._useRampGradients && Hx.remapData && (this._vertexData[Kx++] = Hx.remapData.x, this._vertexData[Kx++] = Hx.remapData.y, this._vertexData[Kx++] = Hx.remapData.z, this._vertexData[Kx++] = Hx.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === Ox ? Ox = this._epsilon : 1 === Ox && (Ox = 1 - this._epsilon), 0 === rx ? rx = this._epsilon : 1 === rx && (rx = 1 - this._epsilon)), this._vertexData[Kx++] = Ox, this._vertexData[Kx] = rx)
      }
      _prepareParticle(xx) {}
      _createNewOnes(xx) {
        let Hx;
        for (let Ox = 0; Ox < xx && this._particles.length !== this._capacity; Ox++) {
          Hx = this._createParticle(), this._particles.push(Hx);
          let xx = this._createQueueStart;
          for (; xx;) xx.process(Hx, this), xx = xx.nextItem;
          Hx._inheritParticleInfoToSubEmitters()
        }
      }
      _update(xx) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const xx = this.emitter;
          this._emitterWorldMatrix = xx.getWorldMatrix()
        } else {
          const xx = this.emitter;
          this._emitterWorldMatrix = hx.b.Translation(xx.x, xx.y, xx.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(xx)
      }
      static _GetAttributeNamesOrOptions() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = [cx.k.PositionKind, cx.k.ColorKind, "angle", "offset", "size"];
        return xx && rx.push("cellIndex"), Hx || rx.push("direction"), Ox && rx.push("remapData"), rx
      }
      static _GetEffectCreationOptions() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, qx.e)(rx), xx && rx.push("particlesInfos"), Hx && rx.push("logarithmicDepthConstant"), Ox && (rx.push("vFogInfos"), rx.push("vFogColor")), rx
      }
      fillDefines(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, qx.k)(this, this._scene, xx), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && xx.push("#define FOG")), this._isAnimationSheetEnabled && xx.push("#define ANIMATESHEET"), this.useLogarithmicDepth && xx.push("#define LOGARITHMICDEPTH"), Hx === zx.BLENDMODE_MULTIPLY && xx.push("#define BLENDMULTIPLYMODE"), this.isLocal && xx.push("#define LOCAL"), this._useRampGradients && xx.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (xx.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            xx.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            xx.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && xx.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            xx.push("#define BILLBOARDMODE_ALL")
        }
        Ox && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), xx.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(xx, Hx, Ox) {
        Hx.push(...QH._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), xx.push(...QH._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), Ox.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, Vx.e)(xx, this._imageProcessingConfigurationDefines), (0, Vx.d)(Ox, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(xx) {
        var Hx;
        const Ox = this._getCustomDrawWrapper(xx);
        if (Ox?.effect) return Ox;
        const rx = [];
        this.fillDefines(rx, xx);
        const hx = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          cx = MH.c._PrepareStringDefines(hx, rx),
          Jx = cx ? MH.c.GetConfiguration(hx) : void 0;
        let tx = this._drawWrappers[hx];
        tx || (tx = this._drawWrappers[hx] = [], 0 === hx || this._renderPassObserver || (this._renderPassObserver = ((Hx = this._engine)._onReleaseRenderPassObservable ?? (Hx._onReleaseRenderPassObservable = new Kx.c)).add((xx => {
          const Hx = this._drawWrappers[xx];
          if (Hx) {
            for (const xx of Hx) xx?.dispose();
            delete this._drawWrappers[xx]
          }
        }))));
        let Sx = tx[xx];
        Sx || (Sx = new Ux.b(this._engine), Sx.drawContext && (Sx.drawContext.useInstancing = this._useInstancing), tx[xx] = Sx);
        const Dx = rx.join("\n");
        if (Sx.defines !== Dx) {
          const xx = [],
            Hx = [],
            Ox = [];
          this.fillUniformsAttributesAndSamplerNames(Hx, xx, Ox), cx && (Hx.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Jx?.defines.PREPASS_LOCAL_POSITION_INDEX && Hx.push("inverseEmitterWM", "geometryWorldOffset")), Sx.setEffect(this._engine.createEffect("particles", {
            attributes: xx,
            uniformsNames: Hx,
            samplers: Ox,
            defines: Dx,
            shaderLanguage: this._shaderLanguage,
            multiTarget: cx,
            indexParameters: cx ? {
              buffersCount: Jx?._mrtCount ?? 0
            } : void 0
          }, this._engine), Dx)
        }
        return Sx
      }
      _bindGeometryRendering(xx) {
        const Hx = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Ox = MH.c.GetConfiguration(Hx);
        if (!Ox?._defines) return;
        xx.setFloat("objectId", 0), xx.setInt("meshBlendTag", 0);
        const rx = this._scene?.activeCamera;
        if (xx.setFloat2("cameraInfo", rx?.minZ ?? 0, rx?.maxZ ?? 1), this.isLocal && void 0 !== Ox.defines.PREPASS_LOCAL_POSITION_INDEX) {
          xx.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const Hx = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || hx.n.ZeroReadOnly, hx.j.hj[0]);
          xx.setVector3("geometryWorldOffset", Hx)
        }
      }
      animate() {
        let xx, Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!Hx && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (Hx ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) xx = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const Hx = this._calculateEmitRate();
            xx = Hx * this._scaledUpdateSpeed | 0, this._newPartsExcess += Hx * this._scaledUpdateSpeed - xx
          }
          if (this._newPartsExcess > 1 && (xx += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? xx = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(xx), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !Hx) {
            let xx = 0;
            for (let Hx = 0; Hx < this._particles.length; Hx++) {
              const Ox = this._particles[Hx];
              this._appendParticleVertices(xx, Ox), xx += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  Hx = this._particles.length;
                Hx < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, Hx * xx, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = Hx, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const xx = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * xx), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let xx = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const Hx = this._actualFrame / this.targetStopDuration;
          rx.j.GetCurrentGradient(Hx, this._emitRateGradients, ((Hx, Ox, rx) => {
            Hx !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Ox.getFactor(), this._currentEmitRateGradient = Hx), xx = (0, Xx.Lerp)(this._currentEmitRate1, this._currentEmitRate2, rx)
          }))
        }
        return xx
      }
      _appendParticleVertices(xx, Hx) {
        this._appendParticleVertex(xx++, Hx, 0, 0), this._useInstancing || (this._appendParticleVertex(xx++, Hx, 1, 0), this._appendParticleVertex(xx++, Hx, 1, 1), this._appendParticleVertex(xx, Hx, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !QH.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Ox.e(670).then((() => Ox(65523))), Ox.e(664).then((() => Ox(65525)))])) : await Promise.all([Ox.e(653).then((() => Ox(65530))), Promise.all([Ox.e(646), Ox.e(679)]).then((() => Ox(65535)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== zx.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(zx.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(zx.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(xx) {
        const Hx = this._getWrapper(xx),
          Ox = Hx.effect,
          rx = this._engine;
        rx.enableEffect(Hx);
        const Kx = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        Ox.setTexture("diffuseSampler", this.particleTexture), Ox.setMatrix("view", Kx);
        const cx = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (Ox.setMatrix("projection", cx), this._isAnimationSheetEnabled && this.particleTexture) {
          const xx = this.particleTexture.getBaseSize();
          Ox.setFloat3("particlesInfos", this.spriteCellWidth / xx.width, this.spriteCellHeight / xx.height, this.spriteCellWidth / xx.width)
        }
        if (Ox.setVector2("translationPivot", this.translationPivot), Ox.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const xx = this._scene.activeCamera;
          Ox.setVector3("eyePosition", xx.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), Ox.setTexture("rampSampler", this._rampGradientsTexture));
        const Jx = Ox.defines;
        this._scene && ((0, qx.h)(Ox, this, this._scene), this.applyFog && (0, Lx.g)(this._scene, void 0, Ox)), Jx.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Kx.invertToRef(hx.j.Matrix[0]), Ox.setMatrix("invView", hx.j.Matrix[0])), Ox._multiTarget && this._bindGeometryRendering(Ox), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? rx.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, Ox) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, Ox)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? rx.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, Ox) : rx.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, Ox), this.useLogarithmicDepth && this._scene && (0, Lx.m)(Jx, Ox, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(Ox), this._setEngineBasedOnBlendMode(xx), Ox._multiTarget && MH.c._BindZeroAlphaDiscard(rx, Ox);
        let tx = !1;
        try {
          MH.c._BindAttachmentsForEffect(rx, Ox) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Ox), this._useInstancing ? this._scene?.forceWireframe ? rx.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : rx.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? rx.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : rx.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), tx = !0)
        } finally {
          MH.c._RestoreAttachments(rx)
        }
        return tx ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const xx = this._engine;
        let Hx;
        return xx.setState && (xx.setState(!1), this.forceDepthWrite && xx.setDepthWrite(!0)), Hx = this.blendMode === zx.BLENDMODE_MULTIPLYADD ? this._render(zx.BLENDMODE_MULTIPLY) + this._render(zx.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), Hx
      }
      _onDispose() {}
      dispose() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), xx && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), xx && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(Hx, Ox), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const xx = this._scene.QG.indexOf(this);
          xx > -1 && this._scene.QG.splice(xx, 1), this._scene._activeParticleSystems.dispose()
        }
        this.gL.notifyObservers(this), this.gL.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    QH.ForceGLSL = !1;
    var mH, sH = Ox(39478);
    ! function(xx) {
      xx[xx.ATTACHED = 0] = "ATTACHED", xx[xx.END = 1] = "END"
    }(mH || (mH = {}));
    class nH {
      constructor(xx) {
        if (this.particleSystem = xx, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !xx.emitter || !xx.emitter.dispose) {
          const Hx = (0, sH.d)("BABYLON.AbstractMesh");
          xx.emitter = new Hx("SubemitterSystemEmitter", xx.qL()), xx._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let xx = this.particleSystem.emitter;
        if (xx) {
          if (xx instanceof hx.n) xx = xx.clone();
          else if (-1 !== xx.getClassName().indexOf("Mesh")) {
            xx = new((0, sH.d)("BABYLON.Mesh"))("", xx.qL()), xx.isVisible = !1
          }
        } else xx = new hx.n;
        const Hx = new nH(this.particleSystem.clone(this.particleSystem.name, xx));
        return Hx.particleSystem.name += "Clone", Hx.type = this.type, Hx.inheritDirection = this.inheritDirection, Hx.inheritedVelocityAmount = this.inheritedVelocityAmount, Hx.particleSystem._disposeEmitterOnDispose = !0, Hx.particleSystem.disposeOnStop = !0, Hx
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = {};
        return Hx.type = this.type, Hx.inheritDirection = this.inheritDirection, Hx.inheritedVelocityAmount = this.inheritedVelocityAmount, Hx.particleSystem = this.particleSystem.serialize(xx), Hx
      }
      static _ParseParticleSystem(xx, Hx, Ox) {
        throw (0, lx.k)("ParseParticle")
      }
      static Parse(xx, Hx, Ox) {
        const rx = xx.particleSystem,
          Kx = new nH(nH._ParseParticleSystem(rx, Hx, Ox, !0));
        return Kx.type = xx.type, Kx.inheritDirection = xx.inheritDirection, Kx.inheritedVelocityAmount = xx.inheritedVelocityAmount, Kx.particleSystem._isSubEmitter = !0, Kx
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var lH = Ox(42617),
      eH = Ox(42758);
    const pH = () => {};
    class EH {
      constructor() {
        this.particlePositionGenerator = pH, this.particleDestinationGenerator = pH, this.particleDirectionGenerator = pH
      }
      startDirectionFunction(xx, Hx, Ox, rx) {
        const Kx = hx.j.hj[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== pH) this.particleDirectionGenerator(-1, Ox, Kx);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== pH) {
          this.particleDestinationGenerator(-1, Ox, Kx);
          const xx = hx.j.hj[1];
          Kx.subtractToRef(Ox.position, xx), xx.scaleToRef(1 / Ox.lifeTime, Kx)
        } else Kx.set(0, 0, 0);
        rx ? Hx.xR(Kx) : hx.n.TransformNormalToRef(Kx, xx, Hx)
      }
      startPositionFunction(xx, Hx, Ox, rx) {
        const Kx = hx.j.hj[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== pH ? this.particlePositionGenerator(-1, Ox, Kx) : Kx.set(0, 0, 0), rx ? Hx.xR(Kx) : hx.n.TransformCoordinatesToRef(Kx, xx, Hx)
      }
      clone() {
        const xx = new EH;
        return ix.d.DeepCopy(this, xx), xx
      }
      applyToShader(xx) {}
      buildUniformLayout(xx) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const xx = {};
        return xx.type = this.getClassName(), xx.particlePositionGenerator = this.particlePositionGenerator, xx.particleDestinationGenerator = this.particleDestinationGenerator, xx
      }
      parse(xx) {
        xx.particlePositionGenerator && (this.particlePositionGenerator = xx.particlePositionGenerator), xx.particleDestinationGenerator && (this.particleDestinationGenerator = xx.particleDestinationGenerator)
      }
    }
    const RH = hx.n.Zero(),
      UH = hx.n.Zero(),
      qH = hx.n.Zero();
    class LH {
      constructor() {
        this.strength = 0, this.position = hx.n.Zero()
      }
      _processParticle(xx, Hx) {
        this.position.subtractToRef(xx.position, RH);
        const Ox = RH.lengthSquared() + 1;
        RH.normalize().scaleToRef(this.strength / Ox, UH), UH.scaleToRef(Hx._tempScaledUpdateSpeed, qH), xx.direction.addInPlace(qH)
      }
      serialize() {
        return {
          position: this.position.Jhx(),
          strength: this.strength
        }
      }
    }
    const VH = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class wH extends QH {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = xx => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const Hx = Math.floor(Math.random() * this._subEmitters.length);
          for (const Ox of this._subEmitters[Hx])
            if (1 === Ox.type) {
              const Hx = Ox.clone();
              xx._inheritParticleInfoToSubEmitter(Hx), Hx.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(Hx.particleSystem), Hx.particleSystem.start()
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
      set flowMap(xx) {
        this._flowMap !== xx && (this._flowMap = xx, this._flowMapUpdate && (bH(this._flowMapUpdate), this._flowMapUpdate = null), xx && (this._flowMapUpdate = {
          process: xx => {
            const Hx = this.qL()?.getTransformMatrix();
            this._flowMap._processParticle(xx, this.flowMapStrength * this._tempScaledUpdateSpeed, Hx)
          },
          previousItem: null,
          nextItem: null
        }, GH(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(xx) {
        super.addAttractor(xx), 1 === this._attractors.length && (this._attractorUpdate = {
          process: xx => {
            for (const Hx of this._attractors) Hx._processParticle(xx, this)
          },
          previousItem: null,
          nextItem: null
        }, GH(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(xx) {
        super.removeAttractor(xx), 0 === this._attractors.length && this._attractorUpdate && bH(this._attractorUpdate)
      }
      start() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(xx)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const xx of this.subEmitters) xx instanceof wH ? this._subEmitters.push([new nH(xx)]) : xx instanceof nH ? this._subEmitters.push([xx]) : xx instanceof Array && this._subEmitters.push(xx)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const xx of this.activeSubSystems) xx.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const xx = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== xx && this._rootParticleSystem.activeSubSystems.splice(xx, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(xx) {
        xx && this._stopSubEmitters()
      }
      _prepareParticle(xx) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const Hx = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          xx._properties.attachedSubEmitters = [];
          for (const Ox of Hx)
            if (0 === Ox.type) {
              const Hx = Ox.clone();
              xx._properties.attachedSubEmitters.push(Hx), Hx.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), xx && this.particles)
          for (const Ox of this.particles)
            if (Ox._properties.attachedSubEmitters)
              for (let xx = Ox._properties.attachedSubEmitters.length - 1; xx >= 0; xx -= 1) Ox._properties.attachedSubEmitters[xx].dispose();
        if (Hx && this.activeSubSystems)
          for (let Ox = this.activeSubSystems.length - 1; Ox >= 0; Ox -= 1) this.activeSubSystems[Ox].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let xx = 0; xx < this._subEmitters.length; xx++)
            for (const Hx of this._subEmitters[xx]) Hx.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(xx, Hx, Ox, rx) {
        let Kx;
        Kx = Ox instanceof lH.d ? null : Ox;
        const cx = (0, sH.d)("BABYLON.Texture");
        if (cx && Kx)
          if (xx.texture) Hx.particleTexture = cx.Parse(xx.texture, Kx, rx);
          else if (xx.textureName) {
          const Ox = xx.textureSettings;
          if (Hx.particleTexture = new cx(rx + xx.textureName, Kx, !1, void 0 === xx.invertY || xx.invertY, Ox ? Ox.samplingMode : void 0), Hx.particleTexture.name = xx.textureName, Ox) {
            const xx = Hx.particleTexture;
            for (const Hx of VH) void 0 !== Ox[Hx] && (xx[Hx] = Ox[Hx])
          }
        }
        if (xx.emitterId || 0 === xx.emitterId || void 0 !== xx.emitter ? (xx.emitterId || 0 === xx.emitterId) && Kx ? (Hx.emitter = Kx.getLastMeshById(xx.emitterId), Hx.emitter || (Hx.emitter = hx.n.Zero())) : Hx.emitter = hx.n.FromArray(xx.emitter) : Hx.emitter = hx.n.Zero(), Hx.isLocal = !!xx.isLocal, void 0 !== xx.renderingGroupId && (Hx.renderingGroupId = xx.renderingGroupId), void 0 !== xx.isBillboardBased && (Hx.isBillboardBased = xx.isBillboardBased), void 0 !== xx.billboardMode && (Hx.billboardMode = xx.billboardMode), void 0 !== xx.useLogarithmicDepth && (Hx.useLogarithmicDepth = xx.useLogarithmicDepth), xx.animations) {
          for (let Ox = 0; Ox < xx.animations.length; Ox++) {
            const rx = xx.animations[Ox],
              Kx = (0, sH.d)("BABYLON.Animation");
            Kx && Hx.animations.push(Kx.Parse(rx))
          }
          Hx.beginAnimationOnStart = xx.beginAnimationOnStart, Hx.beginAnimationFrom = xx.beginAnimationFrom, Hx.beginAnimationTo = xx.beginAnimationTo, Hx.beginAnimationLoop = xx.beginAnimationLoop
        }
        if (xx.autoAnimate && Kx && Kx.beginAnimation(Hx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), Hx.startDelay = 0 | xx.startDelay, Hx.minAngularSpeed = xx.minAngularSpeed, Hx.maxAngularSpeed = xx.maxAngularSpeed, Hx.minSize = xx.minSize, Hx.maxSize = xx.maxSize, xx.minScaleX && (Hx.minScaleX = xx.minScaleX, Hx.maxScaleX = xx.maxScaleX, Hx.minScaleY = xx.minScaleY, Hx.maxScaleY = xx.maxScaleY), void 0 !== xx.preWarmCycles && (Hx.preWarmCycles = xx.preWarmCycles, Hx.preWarmStepOffset = xx.preWarmStepOffset), void 0 !== xx.minInitialRotation && (Hx.minInitialRotation = xx.minInitialRotation, Hx.maxInitialRotation = xx.maxInitialRotation), Hx.minLifeTime = xx.minLifeTime, Hx.maxLifeTime = xx.maxLifeTime, Hx.minEmitPower = xx.minEmitPower, Hx.maxEmitPower = xx.maxEmitPower, Hx.emitRate = xx.emitRate, Hx.gravity = hx.n.FromArray(xx.gravity), xx.noiseStrength && (Hx.noiseStrength = hx.n.FromArray(xx.noiseStrength)), Hx.color1 = Dx.g.FromArray(xx.color1), Hx.color2 = Dx.g.FromArray(xx.color2), Hx.colorDead = Dx.g.FromArray(xx.colorDead), Hx.updateSpeed = xx.updateSpeed, Hx.targetStopDuration = xx.targetStopDuration, Hx.blendMode = xx.blendMode, xx.colorGradients)
          for (const hx of xx.colorGradients) Hx.addColorGradient(hx.gradient, Dx.g.FromArray(hx.color1), hx.color2 ? Dx.g.FromArray(hx.color2) : void 0);
        if (xx.rampGradients) {
          for (const Ox of xx.rampGradients) Hx.addRampGradient(Ox.gradient, Dx.e.FromArray(Ox.color));
          Hx.useRampGradients = xx.useRampGradients
        }
        if (xx.colorRemapGradients)
          for (const hx of xx.colorRemapGradients) Hx.addColorRemapGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.alphaRemapGradients)
          for (const hx of xx.alphaRemapGradients) Hx.addAlphaRemapGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.sizeGradients)
          for (const hx of xx.sizeGradients) Hx.addSizeGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.angularSpeedGradients)
          for (const hx of xx.angularSpeedGradients) Hx.addAngularSpeedGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.velocityGradients)
          for (const hx of xx.velocityGradients) Hx.addVelocityGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.dragGradients)
          for (const hx of xx.dragGradients) Hx.addDragGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.emitRateGradients)
          for (const hx of xx.emitRateGradients) Hx.addEmitRateGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.startSizeGradients)
          for (const hx of xx.startSizeGradients) Hx.addStartSizeGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.lifeTimeGradients)
          for (const hx of xx.lifeTimeGradients) Hx.addLifeTimeGradient(hx.gradient, void 0 !== hx.factor1 ? hx.factor1 : hx.factor, hx.factor2);
        if (xx.limitVelocityGradients) {
          for (const Ox of xx.limitVelocityGradients) Hx.addLimitVelocityGradient(Ox.gradient, void 0 !== Ox.factor1 ? Ox.factor1 : Ox.factor, Ox.factor2);
          Hx.limitVelocityDamping = xx.limitVelocityDamping
        }
        if (xx.noiseTexture && Kx) {
          const Ox = (0, sH.d)("BABYLON.ProceduralTexture");
          Hx.noiseTexture = Ox.Parse(xx.noiseTexture, Kx, rx)
        }
        let Jx;
        if (xx.particleEmitterType) {
          switch (xx.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Jx = new Nx;
              break;
            case "SphereDirectedParticleEmitter":
              Jx = new Ax;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Jx = new Tx;
              break;
            case "ConeDirectedParticleEmitter":
              Jx = new ax;
              break;
            case "CylinderParticleEmitter":
              Jx = new fx.h;
              break;
            case "CylinderDirectedParticleEmitter":
              Jx = new fx.e;
              break;
            case "HemisphericParticleEmitter":
              Jx = new jx;
              break;
            case "PointParticleEmitter":
              Jx = new Ix;
              break;
            case "MeshParticleEmitter":
              Jx = new Px;
              break;
            case "CustomParticleEmitter":
              Jx = new EH;
              break;
            default:
              Jx = new ox.e
          }
          Jx.parse(xx.particleEmitterType, Kx)
        } else Jx = new ox.e, Jx.parse(xx, Kx);
        Hx.particleEmitterType = Jx, Hx.startSpriteCellID = xx.startSpriteCellID, Hx.endSpriteCellID = xx.endSpriteCellID, Hx.spriteCellLoop = xx.spriteCellLoop ?? !0, Hx.spriteCellWidth = xx.spriteCellWidth, Hx.spriteCellHeight = xx.spriteCellHeight, Hx.spriteCellChangeSpeed = xx.spriteCellChangeSpeed, Hx.spriteRandomStartCell = xx.spriteRandomStartCell, Hx.disposeOnStop = xx.disposeOnStop ?? !1, Hx.manualEmitCount = xx.manualEmitCount ?? -1
      }
      static Parse(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Kx = arguments.length > 4 ? arguments[4] : void 0;
        const cx = xx.name;
        let Jx, tx, Sx = null,
          ox = null;
        if (Hx instanceof lH.d ? Jx = Hx : (tx = Hx, Jx = tx.rj()), xx.customShader && (0, lx.c)(Jx.createEffectForParticles)) {
          ox = xx.customShader;
          const Hx = ox.shaderOptions.defines.length > 0 ? ox.shaderOptions.defines.join("\n") : "";
          Sx = Jx.createEffectForParticles(ox.shaderPath.fragmentElement, ox.shaderOptions.uniforms, ox.shaderOptions.samplers, Hx)
        }
        const ix = new wH(cx, Kx || xx.ji, Hx, Sx, xx.isAnimationSheetEnabled);
        if (ix.customShader = ox, ix._rootUrl = Ox, xx.id && (ix.id = xx.id), xx.subEmitters) {
          ix.subEmitters = [];
          for (const rx of xx.subEmitters) {
            const xx = [];
            for (const Kx of rx) xx.push(nH.Parse(Kx, Hx, Ox));
            ix.subEmitters.push(xx)
          }
        }
        if (xx.attractors)
          for (const Dx of xx.attractors) {
            const xx = new LH;
            xx.position = hx.n.FromArray(Dx.position), xx.strength = Dx.strength, ix.addAttractor(xx)
          }
        return wH._Parse(xx, ix, Hx, Ox), xx.textureMask && (ix.textureMask = Dx.g.FromArray(xx.textureMask)), xx.worldOffset && (ix.worldOffset = hx.n.FromArray(xx.worldOffset)), xx.preventAutoStart && (ix.preventAutoStart = xx.preventAutoStart), xx.metadata && (ix.metadata = xx.metadata), rx || ix.preventAutoStart || ix.start(), ix
      }
      serialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = {};
        if (wH._Serialize(Hx, this, xx), Hx.textureMask = this.textureMask.Jhx(), Hx.customShader = this.customShader, Hx.preventAutoStart = this.preventAutoStart, Hx.worldOffset = this.worldOffset.Jhx(), this.metadata && (Hx.metadata = this.metadata), this.subEmitters) {
          Hx.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const Ox of this._subEmitters) {
            const rx = [];
            for (const Hx of Ox) Hx.particleSystem.doNotSerialize || rx.push(Hx.serialize(xx));
            Hx.subEmitters.push(rx)
          }
        }
        if (this._attractors && this._attractors.length) {
          Hx.attractors = [];
          for (const xx of this._attractors) Hx.attractors.push(xx.serialize())
        }
        return Hx
      }
      static _Serialize(xx, Hx, Ox) {
        if (xx.name = Hx.name, xx.id = Hx.id, xx.ji = Hx.getCapacity(), xx.disposeOnStop = Hx.disposeOnStop, xx.manualEmitCount = Hx.manualEmitCount, Hx.emitter.position) {
          const Ox = Hx.emitter;
          xx.emitterId = Ox.id
        } else {
          const Ox = Hx.emitter;
          xx.emitter = Ox.Jhx()
        }
        if (Hx.particleEmitterType && (xx.particleEmitterType = Hx.particleEmitterType.serialize()), Hx.particleTexture)
          if (Ox) xx.texture = Hx.particleTexture.serialize();
          else {
            const Ox = Hx.particleTexture;
            xx.textureName = Hx.particleTexture.name, xx.invertY = !!Ox._invertY;
            const rx = {};
            for (const xx of VH) rx[xx] = Ox[xx];
            rx.samplingMode = Ox.samplingMode, xx.textureSettings = rx
          } xx.isLocal = Hx.isLocal, eH.c.AppendSerializedAnimations(Hx, xx), xx.beginAnimationOnStart = Hx.beginAnimationOnStart, xx.beginAnimationFrom = Hx.beginAnimationFrom, xx.beginAnimationTo = Hx.beginAnimationTo, xx.beginAnimationLoop = Hx.beginAnimationLoop, xx.startDelay = Hx.startDelay, xx.renderingGroupId = Hx.renderingGroupId, xx.isBillboardBased = Hx.isBillboardBased, xx.billboardMode = Hx.billboardMode, xx.minAngularSpeed = Hx.minAngularSpeed, xx.maxAngularSpeed = Hx.maxAngularSpeed, xx.minSize = Hx.minSize, xx.maxSize = Hx.maxSize, xx.minScaleX = Hx.minScaleX, xx.maxScaleX = Hx.maxScaleX, xx.minScaleY = Hx.minScaleY, xx.maxScaleY = Hx.maxScaleY, xx.minEmitPower = Hx.minEmitPower, xx.maxEmitPower = Hx.maxEmitPower, xx.minLifeTime = Hx.minLifeTime, xx.maxLifeTime = Hx.maxLifeTime, xx.emitRate = Hx.emitRate, xx.gravity = Hx.gravity.Jhx(), xx.noiseStrength = Hx.noiseStrength.Jhx(), xx.color1 = Hx.color1.Jhx(), xx.color2 = Hx.color2.Jhx(), xx.colorDead = Hx.colorDead.Jhx(), xx.updateSpeed = Hx.updateSpeed, xx.targetStopDuration = Hx.targetStopDuration, xx.blendMode = Hx.blendMode, xx.preWarmCycles = Hx.preWarmCycles, xx.preWarmStepOffset = Hx.preWarmStepOffset, xx.minInitialRotation = Hx.minInitialRotation, xx.maxInitialRotation = Hx.maxInitialRotation, xx.startSpriteCellID = Hx.startSpriteCellID, xx.spriteCellLoop = Hx.spriteCellLoop, xx.endSpriteCellID = Hx.endSpriteCellID, xx.spriteCellChangeSpeed = Hx.spriteCellChangeSpeed, xx.spriteCellWidth = Hx.spriteCellWidth, xx.spriteCellHeight = Hx.spriteCellHeight, xx.spriteRandomStartCell = Hx.spriteRandomStartCell, xx.isAnimationSheetEnabled = Hx.isAnimationSheetEnabled, xx.useLogarithmicDepth = Hx.useLogarithmicDepth;
        const rx = Hx.getColorGradients();
        if (rx) {
          xx.colorGradients = [];
          for (const Hx of rx) {
            const Ox = {
              gradient: Hx.gradient,
              color1: Hx.color1.Jhx()
            };
            Hx.color2 ? Ox.color2 = Hx.color2.Jhx() : Ox.color2 = Hx.color1.Jhx(), xx.colorGradients.push(Ox)
          }
        }
        const Kx = Hx.getRampGradients();
        if (Kx) {
          xx.rampGradients = [];
          for (const Hx of Kx) {
            const Ox = {
              gradient: Hx.gradient,
              color: Hx.color.Jhx()
            };
            xx.rampGradients.push(Ox)
          }
          xx.useRampGradients = Hx.useRampGradients
        }
        const hx = Hx.getColorRemapGradients();
        if (hx) {
          xx.colorRemapGradients = [];
          for (const Hx of hx) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.colorRemapGradients.push(Ox)
          }
        }
        const cx = Hx.getAlphaRemapGradients();
        if (cx) {
          xx.alphaRemapGradients = [];
          for (const Hx of cx) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.alphaRemapGradients.push(Ox)
          }
        }
        const Jx = Hx.getSizeGradients();
        if (Jx) {
          xx.sizeGradients = [];
          for (const Hx of Jx) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.sizeGradients.push(Ox)
          }
        }
        const tx = Hx.getAngularSpeedGradients();
        if (tx) {
          xx.angularSpeedGradients = [];
          for (const Hx of tx) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.angularSpeedGradients.push(Ox)
          }
        }
        const Sx = Hx.getVelocityGradients();
        if (Sx) {
          xx.velocityGradients = [];
          for (const Hx of Sx) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.velocityGradients.push(Ox)
          }
        }
        const Dx = Hx.getDragGradients();
        if (Dx) {
          xx.dragGradients = [];
          for (const Hx of Dx) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.dragGradients.push(Ox)
          }
        }
        const ox = Hx.getEmitRateGradients();
        if (ox) {
          xx.emitRateGradients = [];
          for (const Hx of ox) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.emitRateGradients.push(Ox)
          }
        }
        const ix = Hx.getStartSizeGradients();
        if (ix) {
          xx.startSizeGradients = [];
          for (const Hx of ix) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.startSizeGradients.push(Ox)
          }
        }
        const Xx = Hx.getLifeTimeGradients();
        if (Xx) {
          xx.lifeTimeGradients = [];
          for (const Hx of Xx) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.lifeTimeGradients.push(Ox)
          }
        }
        const Ix = Hx.getLimitVelocityGradients();
        if (Ix) {
          xx.limitVelocityGradients = [];
          for (const Hx of Ix) {
            const Ox = {
              gradient: Hx.gradient,
              factor1: Hx.factor1
            };
            void 0 !== Hx.factor2 ? Ox.factor2 = Hx.factor2 : Ox.factor2 = Hx.factor1, xx.limitVelocityGradients.push(Ox)
          }
          xx.limitVelocityDamping = Hx.limitVelocityDamping
        }
        Hx.noiseTexture && (xx.noiseTexture = Hx.noiseTexture.serialize())
      }
      clone(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = {
          ...this._customWrappers
        };
        let Kx = null;
        const hx = this._engine;
        if ((0, lx.c)(hx.createEffectForParticles) && null != this.customShader) {
          Kx = this.customShader;
          const xx = Kx.shaderOptions.defines.length > 0 ? Kx.shaderOptions.defines.join("\n") : "",
            Hx = hx.createEffectForParticles(Kx.shaderPath.fragmentElement, Kx.shaderOptions.uniforms, Kx.shaderOptions.samplers, xx);
          rx[0] ? rx[0].effect = Hx : this.setCustomEffect(Hx, 0)
        }
        const cx = this.serialize(Ox),
          Jx = !1 === Ox && this.particleTexture ? this.particleTexture.clone() : null;
        Jx && (cx.textureName = void 0);
        const tx = wH.Parse(cx, this._scene || this._engine, this._rootUrl);
        return tx.name = xx, tx.customShader = Kx, tx._customWrappers = rx, Jx && (tx.particleTexture = Jx), void 0 === Hx && (Hx = this.emitter), this.noiseTexture && (tx.noiseTexture = this.noiseTexture.clone()), tx.emitter = Hx, this.preventAutoStart || tx.start(), tx
      }
    }
    wH.BILLBOARDMODE_Y = 2, wH.BILLBOARDMODE_ALL = 7, wH.BILLBOARDMODE_STRETCHED = 8, wH.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let BH = !1;
    BH || (BH = !0, nH._ParseParticleSystem = wH.Parse)
  },
  55003: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      SkyMaterial: () => Tx,
      _MaxColorValueForRenderTarget: () => fx
    });
    var rx = Ox(42735),
      Kx = Ox(42738),
      hx = Ox(42758),
      cx = Ox(39424),
      Jx = Ox(43036),
      tx = Ox(43093),
      Sx = Ox(54943),
      Dx = Ox(43756),
      ox = Ox(42841),
      ix = Ox(39478),
      Xx = Ox(43117),
      Ix = Ox(43098),
      jx = Ox(43085),
      Nx = Ox(43083);
    class Ax extends Jx.b {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function fx(xx) {
      switch (xx) {
        case Sx.e.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case Sx.e.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Tx = (() => {
      var xx;
      let Hx, Jx, Sx, ix, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx = tx.d,
        Qx = [],
        mx = [],
        sx = [],
        nx = [],
        lx = [],
        ex = [],
        px = [],
        Ex = [],
        Rx = [],
        Ux = [],
        qx = [],
        Lx = [],
        Vx = [],
        wx = [],
        Bx = [],
        Zx = [],
        gx = [],
        Cx = [],
        kx = [],
        yx = [],
        vx = [],
        xH = [],
        HH = [],
        OH = [],
        rH = [],
        KH = [],
        hH = [],
        cH = [],
        JH = [],
        tH = [];
      return xx = class extends Mx {
        constructor(xx, Hx) {
          super(xx, Hx, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, rx.k)(this, Qx, 1), this.turbidity = ((0, rx.k)(this, mx), (0, rx.k)(this, sx, 10)), this.rayleigh = ((0, rx.k)(this, nx), (0, rx.k)(this, lx, 2)), this.mieCoefficient = ((0, rx.k)(this, ex), (0, rx.k)(this, px, .005)), this.mieDirectionalG = ((0, rx.k)(this, Ex), (0, rx.k)(this, Rx, .8)), this.distance = ((0, rx.k)(this, Ux), (0, rx.k)(this, qx, 500)), this.inclination = ((0, rx.k)(this, Lx), (0, rx.k)(this, Vx, .49)), this.azimuth = ((0, rx.k)(this, wx), (0, rx.k)(this, Bx, .25)), this.sunPosition = ((0, rx.k)(this, Zx), (0, rx.k)(this, gx, new cx.hj(0, 100, 0))), this.useSunPosition = ((0, rx.k)(this, Cx), (0, rx.k)(this, kx, !1)), this.cameraOffset = ((0, rx.k)(this, yx), (0, rx.k)(this, vx, cx.hj.Zero())), this.up = ((0, rx.k)(this, xH), (0, rx.k)(this, HH, cx.hj.Up())), this.dithering = ((0, rx.k)(this, OH), (0, rx.k)(this, rH, !1)), this.rawHdrOutput = ((0, rx.k)(this, KH), (0, rx.k)(this, hH, !1)), this.cloudiness = ((0, rx.k)(this, cH), (0, rx.k)(this, JH, 0)), this._cameraPosition = ((0, rx.k)(this, tH), cx.hj.Zero()), this._skyOrientation = new cx.Quaternion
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
        isReadyForSubMesh(Hx, Ox) {
          const rx = Ox._drawWrapper;
          if (this.isFrozen && rx.effect && rx._wasPreviouslyReady) return !0;
          Ox.materialDefines || (Ox.materialDefines = new Ax);
          const Kx = Ox.materialDefines,
            hx = this.qL();
          if (this._isReadyForSubMesh(Ox)) return !0;
          if ((0, Nx.eb)(Hx, hx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Kx, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Nx.U)(Hx, Kx, !0, !1), Kx.IMAGEPROCESSINGPOSTPROCESS !== hx.imageProcessingConfiguration.applyByPostProcess && Kx.markAsMiscDirty(), Kx.DITHER !== this.dithering && Kx.markAsMiscDirty(), Kx.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && Kx.markAsMiscDirty(), Kx.isDirty) {
            Kx.markAsProcessed(), hx.resetCachedMaterial();
            const Hx = new Ix.b;
            Kx.FOG && Hx.addFallback(1, "FOG"), Kx.IMAGEPROCESSINGPOSTPROCESS = hx.imageProcessingConfiguration.applyByPostProcess, Kx.DITHER = this.dithering, Kx.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const rx = [Dx.g.PositionKind];
            Kx.VERTEXCOLOR && rx.push(Dx.g.ColorKind);
            const cx = "sky",
              Jx = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, jx.e)(Jx);
            const tx = Kx.toString();
            Ox.setEffect(hx.rj().createEffect(cx, {
              attributes: rx,
              uniformsNames: Jx,
              uniformBuffersNames: [],
              samplers: [],
              defines: tx,
              fallbacks: Hx,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: xx._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, hx.rj()), Kx, this._materialContext)
          }
          return !(!Ox.effect || !Ox.effect.isReady()) && (Kx._renderId = hx.getRenderId(), rx._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(xx, Hx, Ox) {
          const rx = this.qL(),
            Kx = Ox.materialDefines;
          if (!Kx) return;
          const hx = Ox.effect;
          if (!hx) return;
          this._activeEffect = hx, this.bindOnlyWorldMatrix(xx), this._activeEffect.setMatrix("viewProjection", rx.getTransformMatrix()), this._mustRebind(rx, hx, Ox) && ((0, jx.h)(hx, this, rx), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Nx.m)(Kx, hx, rx)), rx.fogEnabled && Hx.applyFog && rx.fogMode !== ox.c.FOGMODE_NONE && this._activeEffect.setMatrix("view", rx.getViewMatrix()), (0, Nx.g)(rx, Hx, this._activeEffect, this.rawHdrOutput);
          const Jx = rx.activeCamera;
          if (Jx) {
            const xx = Jx.getWorldMatrix();
            this._cameraPosition.x = xx.m[12], this._cameraPosition.y = xx.m[13], this._cameraPosition.z = xx.m[14], this._activeEffect.setVector3("cameraPosition", cx.TmpVectors.hj[0].xR(this._cameraPosition).htx(rx.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const xx = rx.rj()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", fx(xx?.texture?.type))
          }
          if (!this.useSunPosition) {
            const xx = Math.PI * (this.inclination - .5),
              Hx = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.distance * Math.cos(Hx) * Math.cos(xx), this.sunPosition.y = this.distance * Math.sin(-xx), this.sunPosition.z = this.distance * Math.sin(Hx) * Math.cos(xx), cx.Quaternion.FromUnitVectorsToRef(cx.hj.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(Hx, this._activeEffect, Ox)
        }
        getAnimatables() {
          return []
        }
        dispose(xx) {
          super.dispose(xx)
        }
        clone(Hx) {
          return hx.c.Clone((() => new xx(Hx, this.qL())), this)
        }
        serialize() {
          const xx = super.serialize();
          return xx.customType = "BABYLON.SkyMaterial", xx
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(Hx, Ox, rx) {
          return hx.c.Parse((() => new xx(Hx.name, Ox)), Hx, Ox, rx)
        }
      }, (() => {
        const Ox = "function" === typeof Symbol && Symbol.metadata ? Object.create(Mx[Symbol.metadata] ?? null) : void 0;
        Hx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], ix = [(0, Kx.L)()], Tx = [(0, Kx.L)()], ax = [(0, Kx.L)()], Px = [(0, Kx.L)()], zx = [(0, Kx.L)()], Wx = [(0, Kx.J)()], Yx = [(0, Kx.L)()], Fx = [(0, Kx.J)()], ux = [(0, Kx.J)()], dx = [(0, Kx.L)()], Gx = [(0, Kx.L)()], bx = [(0, Kx.L)()], (0, rx.h)(null, null, Hx, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: xx => "luminance" in xx,
            get: xx => xx.luminance,
            set: (xx, Hx) => {
              xx.luminance = Hx
            }
          },
          metadata: Ox
        }, Qx, mx), (0, rx.h)(null, null, Jx, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: xx => "turbidity" in xx,
            get: xx => xx.turbidity,
            set: (xx, Hx) => {
              xx.turbidity = Hx
            }
          },
          metadata: Ox
        }, sx, nx), (0, rx.h)(null, null, Sx, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: xx => "rayleigh" in xx,
            get: xx => xx.rayleigh,
            set: (xx, Hx) => {
              xx.rayleigh = Hx
            }
          },
          metadata: Ox
        }, lx, ex), (0, rx.h)(null, null, ix, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: xx => "mieCoefficient" in xx,
            get: xx => xx.mieCoefficient,
            set: (xx, Hx) => {
              xx.mieCoefficient = Hx
            }
          },
          metadata: Ox
        }, px, Ex), (0, rx.h)(null, null, Tx, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: xx => "mieDirectionalG" in xx,
            get: xx => xx.mieDirectionalG,
            set: (xx, Hx) => {
              xx.mieDirectionalG = Hx
            }
          },
          metadata: Ox
        }, Rx, Ux), (0, rx.h)(null, null, ax, {
          kind: "field",
          name: "distance",
          static: !1,
          private: !1,
          access: {
            has: xx => "distance" in xx,
            get: xx => xx.distance,
            set: (xx, Hx) => {
              xx.distance = Hx
            }
          },
          metadata: Ox
        }, qx, Lx), (0, rx.h)(null, null, Px, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: xx => "inclination" in xx,
            get: xx => xx.inclination,
            set: (xx, Hx) => {
              xx.inclination = Hx
            }
          },
          metadata: Ox
        }, Vx, wx), (0, rx.h)(null, null, zx, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: xx => "azimuth" in xx,
            get: xx => xx.azimuth,
            set: (xx, Hx) => {
              xx.azimuth = Hx
            }
          },
          metadata: Ox
        }, Bx, Zx), (0, rx.h)(null, null, Wx, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: xx => "sunPosition" in xx,
            get: xx => xx.sunPosition,
            set: (xx, Hx) => {
              xx.sunPosition = Hx
            }
          },
          metadata: Ox
        }, gx, Cx), (0, rx.h)(null, null, Yx, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: xx => "useSunPosition" in xx,
            get: xx => xx.useSunPosition,
            set: (xx, Hx) => {
              xx.useSunPosition = Hx
            }
          },
          metadata: Ox
        }, kx, yx), (0, rx.h)(null, null, Fx, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: xx => "cameraOffset" in xx,
            get: xx => xx.cameraOffset,
            set: (xx, Hx) => {
              xx.cameraOffset = Hx
            }
          },
          metadata: Ox
        }, vx, xH), (0, rx.h)(null, null, ux, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: xx => "up" in xx,
            get: xx => xx.up,
            set: (xx, Hx) => {
              xx.up = Hx
            }
          },
          metadata: Ox
        }, HH, OH), (0, rx.h)(null, null, dx, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: xx => "dithering" in xx,
            get: xx => xx.dithering,
            set: (xx, Hx) => {
              xx.dithering = Hx
            }
          },
          metadata: Ox
        }, rH, KH), (0, rx.h)(null, null, Gx, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: xx => "rawHdrOutput" in xx,
            get: xx => xx.rawHdrOutput,
            set: (xx, Hx) => {
              xx.rawHdrOutput = Hx
            }
          },
          metadata: Ox
        }, hH, cH), (0, rx.h)(null, null, bx, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: xx => "cloudiness" in xx,
            get: xx => xx.cloudiness,
            set: (xx, Hx) => {
              xx.cloudiness = Hx
            }
          },
          metadata: Ox
        }, JH, tH), Ox && Object.defineProperty(xx, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ox
        })
      })(), xx._ShaderLoader = new Xx.b((() => [Ox.e(654).then((() => Ox(65543))), Ox.e(647).then((() => Ox(65545)))]), (() => [Ox.e(671).then((() => Ox(65551))), Ox.e(665).then((() => Ox(65559)))])), xx
    })();
    (0, ix.f)("BABYLON.SkyMaterial", Tx)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);