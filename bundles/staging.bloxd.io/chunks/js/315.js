export const id = 315;
export const ids = [315];
export const modules = {
  57493: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(44614),
      ns = Gs(57497);
    class cs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.maxDepth = Gs, this.qbs = [], this._maxBlockCapacity = ws || 64, this._selectionContent = new us.c(1024), this._creationFunc = ss
      }
      update(ss, ws, Gs) {
        ns.e._CreateBlocks(ss, ws, Gs, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
      }
      xJs(ss) {
        for (let ws = 0; ws < this.blocks.length; ws++) {
          this.blocks[ws].addEntry(ss)
        }
      }
      vN(ss) {
        for (let ws = 0; ws < this.blocks.length; ws++) {
          this.blocks[ws].removeEntry(ss)
        }
      }
      select(ss, ws) {
        this._selectionContent.reset();
        for (let Gs = 0; Gs < this.blocks.length; Gs++) {
          this.blocks[Gs].select(ss, this._selectionContent, ws)
        }
        return ws ? this._selectionContent.concat(this.qbs) : this._selectionContent.concatWithNoDuplicate(this.qbs), this._selectionContent
      }
      intersects(ss, ws, Gs) {
        this._selectionContent.reset();
        for (let us = 0; us < this.blocks.length; us++) {
          this.blocks[us].intersects(ss, ws, this._selectionContent, Gs)
        }
        return Gs ? this._selectionContent.concat(this.qbs) : this._selectionContent.concatWithNoDuplicate(this.qbs), this._selectionContent
      }
      intersectsRay(ss) {
        this._selectionContent.reset();
        for (let ws = 0; ws < this.blocks.length; ws++) {
          this.blocks[ws].intersectsRay(ss, this._selectionContent)
        }
        return this._selectionContent.concatWithNoDuplicate(this.qbs), this._selectionContent
      }
    }
    cs.CreationFuncForMeshes = (ss, ws) => {
      const Gs = ss.P_();
      !ss.isBlocked && Gs.boundingBox.intersectsMinMax(ws.Jbs, ws.Ebs) && ws.entries.push(ss)
    }, cs.CreationFuncForSubMeshes = (ss, ws) => {
      ss.P_().boundingBox.intersectsMinMax(ws.Jbs, ws.Ebs) && ws.entries.push(ss)
    }
  },
  57497: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(41092),
      ns = Gs(44816);
    class cs {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.entries = [], this.kbs = new Array, this._capacity = Gs, this._depth = us, this._maxDepth = ns, this._creationFunc = cs, this._minPoint = ss, this._maxPoint = ws, this.kbs.push(ss.clone()), this.kbs.push(ws.clone()), this.kbs.push(ss.clone()), this.kbs[2].x = ws.x, this.kbs.push(ss.clone()), this.kbs[3].y = ws.y, this.kbs.push(ss.clone()), this.kbs[4].z = ws.z, this.kbs.push(ws.clone()), this.kbs[5].z = ss.z, this.kbs.push(ws.clone()), this.kbs[6].x = ss.x, this.kbs.push(ws.clone()), this.kbs[7].y = ss.y
      }
      get capacity() {
        return this._capacity
      }
      get Jbs() {
        return this._minPoint
      }
      get Ebs() {
        return this._maxPoint
      }
      addEntry(ss) {
        if (this.blocks)
          for (let ws = 0; ws < this.blocks.length; ws++) {
            this.blocks[ws].addEntry(ss)
          } else this._creationFunc(ss, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
      }
      removeEntry(ss) {
        if (this.blocks) {
          for (let ws = 0; ws < this.blocks.length; ws++) {
            this.blocks[ws].removeEntry(ss)
          }
          return
        }
        const ws = this.entries.indexOf(ss);
        ws > -1 && this.entries.splice(ws, 1)
      }
      addEntries(ss) {
        for (let ws = 0; ws < ss.length; ws++) {
          const Gs = ss[ws];
          this.addEntry(Gs)
        }
      }
      select(ss, ws, Gs) {
        if (ns.e.IsInFrustum(this.kbs, ss)) {
          if (this.blocks) {
            for (let us = 0; us < this.blocks.length; us++) {
              this.blocks[us].select(ss, ws, Gs)
            }
            return
          }
          Gs ? ws.concat(this.entries) : ws.concatWithNoDuplicate(this.entries)
        }
      }
      intersects(ss, ws, Gs, us) {
        if (ns.e.IntersectsSphere(this._minPoint, this._maxPoint, ss, ws)) {
          if (this.blocks) {
            for (let ns = 0; ns < this.blocks.length; ns++) {
              this.blocks[ns].intersects(ss, ws, Gs, us)
            }
            return
          }
          us ? Gs.concat(this.entries) : Gs.concatWithNoDuplicate(this.entries)
        }
      }
      intersectsRay(ss, ws) {
        if (ss.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
          if (this.blocks) {
            for (let Gs = 0; Gs < this.blocks.length; Gs++) {
              this.blocks[Gs].intersectsRay(ss, ws)
            }
            return
          }
          ws.concatWithNoDuplicate(this.entries)
        }
      }
      createInnerBlocks() {
        cs._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
      }
      static _CreateBlocks(ss, ws, Gs, ns, Es, Ks, bs, os) {
        bs.blocks = new Array;
        const Zs = new us.o((ws.x - ss.x) / 2, (ws.y - ss.y) / 2, (ws.z - ss.z) / 2);
        for (let us = 0; us < 2; us++)
          for (let ws = 0; ws < 2; ws++)
            for (let Us = 0; Us < 2; Us++) {
              const Ps = ss.add(Zs.multiplyByFloats(us, ws, Us)),
                xs = ss.add(Zs.multiplyByFloats(us + 1, ws + 1, Us + 1)),
                qs = new cs(Ps, xs, ns, Es + 1, Ks, os);
              qs.addEntries(Gs), bs.blocks.push(qs)
            }
      }
    }
  },
  57501: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs
    });
    var us = Gs(44595),
      ns = Gs(41092),
      cs = Gs(44937),
      Es = Gs(57440),
      Ks = Gs(44680),
      bs = Gs(41116),
      os = Gs(57493);
    class Zs {
      constructor(ss) {
        this.name = Ks.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new Es.x(ns.o.Zero(), new ns.o(1, 1, 1)), (ss = ss || bs.c.LastCreatedScene) && (this.Zq = ss, this.Zq.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Zq.getActiveSubMeshCandidates = ss => this.getActiveSubMeshCandidates(ss), this.Zq.getCollidingSubMeshCandidates = (ss, ws) => this.getCollidingSubMeshCandidates(ss, ws), this.Zq.getIntersectingSubMeshCandidates = (ss, ws) => this.getIntersectingSubMeshCandidates(ss, ws))
      }
      register() {
        this.Zq.onMeshRemovedObservable.add((ss => {
          const ws = this.Zq.selectionOctree;
          if (void 0 !== ws && null !== ws) {
            const Gs = ws.qbs.indexOf(ss); - 1 !== Gs && ws.qbs.splice(Gs, 1)
          }
        })), this.Zq.onMeshImportedObservable.add((ss => {
          const ws = this.Zq.selectionOctree;
          void 0 !== ws && null !== ws && ws.xJs(ss)
        }))
      }
      getActiveMeshCandidates() {
        return this.Zq.gbs?.select(this.Zq.frustumPlanes) || this.Zq._getDefaultMeshCandidates()
      }
      getActiveSubMeshCandidates(ss) {
        if (ss._submeshesOctree && ss.useOctreeForRenderingSelection) {
          return ss._submeshesOctree.select(this.Zq.frustumPlanes)
        }
        return this.Zq._getDefaultSubMeshCandidates(ss)
      }
      getIntersectingSubMeshCandidates(ss, ws) {
        if (ss._submeshesOctree && ss.useOctreeForPicking) {
          Es.x.TransformToRef(ws, ss.getWorldMatrix(), this._tempRay);
          return ss._submeshesOctree.intersectsRay(this._tempRay)
        }
        return this.Zq._getDefaultSubMeshCandidates(ss)
      }
      getCollidingSubMeshCandidates(ss, ws) {
        if (ss._submeshesOctree && ss.useOctreeForCollisions) {
          const Gs = ws._velocityWorldLength + Math.max(ws._radius.x, ws._radius.y, ws._radius.z);
          return ss._submeshesOctree.intersects(ws._basePointWorld, Gs)
        }
        return this.Zq._getDefaultSubMeshCandidates(ss)
      }
      rebuild() {}
      dispose() {}
    }
    let Us = !1;
    Us || (Us = !0, us.c.prototype.createOrUpdateSelectionOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
        Gs = this._getComponent(Ks.d.NAME_OCTREE);
      Gs || (Gs = new Zs(this), this.YEs(Gs)), this.gbs || (this.gbs = new os.b(os.b.CreationFuncForMeshes, ss, ws));
      const us = this.getWorldExtends();
      return this.gbs.update(us.min, us.max, this.meshes), this.gbs
    }, Object.defineProperty(us.c.prototype, "selectionOctree", {
      get: function() {
        return this.gbs
      },
      enumerable: !0,
      configurable: !0
    }), cs.e.prototype.createOrUpdateSubmeshesOctree = function() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
        ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
      const Gs = this.RY();
      let us = Gs._getComponent(Ks.d.NAME_OCTREE);
      us || (us = new Zs(Gs), Gs.YEs(us)), this._submeshesOctree || (this._submeshesOctree = new os.b(os.b.CreationFuncForSubMeshes, ss, ws)), this.computeWorldMatrix(!0);
      const ns = this.P_().boundingBox;
      return this._submeshesOctree.update(ns.minimumWorld, ns.maximumWorld, this.JI), this._submeshesOctree
    })
  },
  57440: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => es,
      f: () => ks,
      h: () => qs,
      i: () => xs,
      m: () => Os,
      o: () => zs,
      s: () => Ds,
      t: () => Fs,
      w: () => ys,
      x: () => Us
    });
    var us = Gs(41096),
      ns = Gs(41092),
      cs = Gs(41101),
      Es = Gs(44810),
      Ks = Gs(44652),
      bs = Gs(41116),
      os = Gs(44706);
    const Zs = {
      internalPickerForMesh: void 0
    };
    class Us {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : us.d;
        this.origin = ss, this.direction = ws, this.length = Gs, this.epsilon = ns
      }
      clone() {
        return new Us(this.origin.clone(), this.direction.clone(), this.length)
      }
      intersectsBoxMinMax(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        const us = Us._TmpVector3[0].Hus(ss.x - Gs, ss.y - Gs, ss.z - Gs),
          ns = Us._TmpVector3[1].Hus(ws.x + Gs, ws.y + Gs, ws.z + Gs);
        let cs, Es, Ks, bs, os = 0,
          Zs = Number.MAX_VALUE;
        if (Math.abs(this.direction.x) < 1e-7) {
          if (this.origin.x < us.x || this.origin.x > ns.x) return !1
        } else if (cs = 1 / this.direction.x, Es = (us.x - this.origin.x) * cs, Ks = (ns.x - this.origin.x) * cs, Ks === -1 / 0 && (Ks = 1 / 0), Es > Ks && (bs = Es, Es = Ks, Ks = bs), os = Math.max(Es, os), Zs = Math.min(Ks, Zs), os > Zs) return !1;
        if (Math.abs(this.direction.y) < 1e-7) {
          if (this.origin.y < us.y || this.origin.y > ns.y) return !1
        } else if (cs = 1 / this.direction.y, Es = (us.y - this.origin.y) * cs, Ks = (ns.y - this.origin.y) * cs, Ks === -1 / 0 && (Ks = 1 / 0), Es > Ks && (bs = Es, Es = Ks, Ks = bs), os = Math.max(Es, os), Zs = Math.min(Ks, Zs), os > Zs) return !1;
        if (Math.abs(this.direction.z) < 1e-7) {
          if (this.origin.z < us.z || this.origin.z > ns.z) return !1
        } else if (cs = 1 / this.direction.z, Es = (us.z - this.origin.z) * cs, Ks = (ns.z - this.origin.z) * cs, Ks === -1 / 0 && (Ks = 1 / 0), Es > Ks && (bs = Es, Es = Ks, Ks = bs), os = Math.max(Es, os), Zs = Math.min(Ks, Zs), os > Zs) return !1;
        return !0
      }
      intersectsBox(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.intersectsBoxMinMax(ss.minimum, ss.maximum, ws)
      }
      intersectsSphere(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = ss.center.x - this.origin.x,
          us = ss.center.y - this.origin.y,
          ns = ss.center.z - this.origin.z,
          cs = Gs * Gs + us * us + ns * ns,
          Es = ss.radius + ws,
          Ks = Es * Es;
        if (cs <= Ks) return !0;
        const bs = Gs * this.direction.x + us * this.direction.y + ns * this.direction.z;
        if (bs < 0) return !1;
        return cs - bs * bs <= Ks
      }
      intersectsTriangle(ss, ws, Gs) {
        const us = Us._TmpVector3[0],
          cs = Us._TmpVector3[1],
          Ks = Us._TmpVector3[2],
          bs = Us._TmpVector3[3],
          os = Us._TmpVector3[4];
        ws.subtractToRef(ss, us), Gs.subtractToRef(ss, cs), ns.o.CrossToRef(this.direction, cs, Ks);
        const Zs = ns.o.Dot(us, Ks);
        if (0 === Zs) return null;
        const Ps = 1 / Zs;
        this.origin.subtractToRef(ss, bs);
        const xs = ns.o.Dot(bs, Ks) * Ps;
        if (xs < -this.epsilon || xs > 1 + this.epsilon) return null;
        ns.o.CrossToRef(bs, us, os);
        const qs = ns.o.Dot(this.direction, os) * Ps;
        if (qs < -this.epsilon || xs + qs > 1 + this.epsilon) return null;
        const ks = ns.o.Dot(cs, os) * Ps;
        return ks > this.length || ks < 0 ? null : new Es.c(1 - xs - qs, xs, ks)
      }
      intersectsPlane(ss) {
        let ws;
        const Gs = ns.o.Dot(ss.normal, this.direction);
        if (Math.abs(Gs) < 9.99999997475243e-7) return null;
        {
          const us = ns.o.Dot(ss.normal, this.origin);
          return ws = (-ss.d - us) / Gs, ws < 0 ? ws < -9.99999997475243e-7 ? null : 0 : ws
        }
      }
      intersectsAxis(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        switch (ss) {
          case "y": {
            const ss = (this.origin.y - ws) / this.direction.y;
            return ss > 0 ? null : new ns.o(this.origin.x + this.direction.x * -ss, ws, this.origin.z + this.direction.z * -ss)
          }
          case "x": {
            const ss = (this.origin.x - ws) / this.direction.x;
            return ss > 0 ? null : new ns.o(ws, this.origin.y + this.direction.y * -ss, this.origin.z + this.direction.z * -ss)
          }
          case "z": {
            const ss = (this.origin.z - ws) / this.direction.z;
            return ss > 0 ? null : new ns.o(this.origin.x + this.direction.x * -ss, this.origin.y + this.direction.y * -ss, ws)
          }
          default:
            return null
        }
      }
      Ybs(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          cs = arguments.length > 4 ? arguments[4] : void 0,
          Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ks = ns.l.Matrix[0];
        return ss.getWorldMatrix().invertToRef(Ks), this._tmpRay ? Us.TransformToRef(this, Ks, this._tmpRay) : this._tmpRay = Us.Transform(this, Ks), ss.intersects(this._tmpRay, ws, Gs, us, cs, Es)
      }
      intersectsMeshes(ss, ws, Gs) {
        Gs ? Gs.length = 0 : Gs = [];
        for (let us = 0; us < ss.length; us++) {
          const ns = this.Ybs(ss[us], ws);
          ns.hit && Gs.push(ns)
        }
        return Gs.sort(this._comparePickingInfo), Gs
      }
      _comparePickingInfo(ss, ws) {
        return ss.oU < ws.oU ? -1 : ss.oU > ws.oU ? 1 : 0
      }
      intersectionSegment(ss, ws, Gs) {
        const us = this.origin,
          cs = ns.l.AP[0],
          Es = ns.l.AP[1],
          Ks = ns.l.AP[2],
          bs = ns.l.AP[3];
        ws.subtractToRef(ss, cs), this.direction.scaleToRef(Us._Rayl, Ks), us.addToRef(Ks, Es), ss.subtractToRef(us, bs);
        const os = ns.o.Dot(cs, cs),
          Zs = ns.o.Dot(cs, Ks),
          Ps = ns.o.Dot(Ks, Ks),
          xs = ns.o.Dot(cs, bs),
          qs = ns.o.Dot(Ks, bs),
          ks = os * Ps - Zs * Zs;
        let Qs, Ms, ls = ks,
          Cs = ks;
        ks < Us._Smallnum ? (Qs = 0, ls = 1, Ms = qs, Cs = Ps) : (Qs = Zs * qs - Ps * xs, Ms = os * qs - Zs * xs, Qs < 0 ? (Qs = 0, Ms = qs, Cs = Ps) : Qs > ls && (Qs = ls, Ms = qs + Zs, Cs = Ps)), Ms < 0 ? (Ms = 0, -xs < 0 ? Qs = 0 : -xs > os ? Qs = ls : (Qs = -xs, ls = os)) : Ms > Cs && (Ms = Cs, -xs + Zs < 0 ? Qs = 0 : -xs + Zs > os ? Qs = ls : (Qs = -xs + Zs, ls = os));
        const ms = Math.abs(Qs) < Us._Smallnum ? 0 : Qs / ls,
          gs = Math.abs(Ms) < Us._Smallnum ? 0 : Ms / Cs,
          rs = ns.l.AP[4];
        Ks.scaleToRef(gs, rs);
        const Ds = ns.l.AP[5];
        cs.scaleToRef(ms, Ds), Ds.addInPlace(bs);
        const ys = ns.l.AP[6];
        Ds.subtractToRef(rs, ys);
        return gs > 0 && gs <= this.length && ys.lengthSquared() < Gs * Gs ? Ds.length() : -1
      }
      update(ss, ws, Gs, us, cs, Es, Ks) {
        if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
          Us._RayDistant || (Us._RayDistant = Us.Zero()), Us._RayDistant.unprojectRayToRef(ss, ws, Gs, us, ns.d.IdentityReadOnly, Es, Ks);
          const bs = ns.l.Matrix[0];
          cs.invertToRef(bs), Us.TransformToRef(Us._RayDistant, bs, this)
        } else this.unprojectRayToRef(ss, ws, Gs, us, cs, Es, Ks);
        return this
      }
      static Zero() {
        return new Us(ns.o.Zero(), ns.o.Zero())
      }
      static CreateNew(ss, ws, Gs, us, ns, cs, Es) {
        return Us.Zero().update(ss, ws, Gs, us, ns, cs, Es)
      }
      static CreateNewFromTo(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns.d.IdentityReadOnly;
        const us = new Us(new ns.o(0, 0, 0), new ns.o(0, 0, 0));
        return Us.CreateFromToToRef(ss, ws, us, Gs)
      }
      static CreateFromToToRef(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ns.d.IdentityReadOnly;
        Gs.origin.iW(ss);
        const cs = ws.subtractToRef(ss, Gs.direction),
          Es = Math.sqrt(cs.x * cs.x + cs.y * cs.y + cs.z * cs.z);
        return Gs.length = Es, Gs.direction.normalize(), Us.TransformToRef(Gs, us, Gs)
      }
      static Transform(ss, ws) {
        const Gs = new Us(new ns.o(0, 0, 0), new ns.o(0, 0, 0));
        return Us.TransformToRef(ss, ws, Gs), Gs
      }
      static TransformToRef(ss, ws, Gs) {
        ns.o.TransformCoordinatesToRef(ss.origin, ws, Gs.origin), ns.o.TransformNormalToRef(ss.direction, ws, Gs.direction), Gs.length = ss.length, Gs.epsilon = ss.epsilon;
        const us = Gs.direction,
          cs = us.length();
        if (0 !== cs && 1 !== cs) {
          const ss = 1 / cs;
          us.x *= ss, us.y *= ss, us.z *= ss, Gs.length *= cs
        }
        return Gs
      }
      unprojectRayToRef(ss, ws, Gs, us, cs, Es, Ks) {
        const os = ns.l.Matrix[0];
        cs.multiplyToRef(Es, os), os.multiplyToRef(Ks, os), os.invert();
        const Zs = bs.c.LastCreatedEngine,
          Us = ns.l.AP[0];
        Us.x = ss / Gs * 2 - 1, Us.y = -(ws / us * 2 - 1), Us.z = Zs?.qJs ? 1 : Zs?.isNDCHalfZRange ? 0 : -1;
        const Ps = ns.l.AP[1].Hus(Us.x, Us.y, 1 - 1e-8),
          xs = ns.l.AP[2],
          qs = ns.l.AP[3];
        ns.o.TransformCoordinatesToRef(Us, os, xs), ns.o.TransformCoordinatesToRef(Ps, os, qs), this.origin.iW(xs), qs.subtractToRef(xs, this.direction), this.direction.normalize()
      }
    }

    function Ps(ss, ws, Gs, us, ns) {
      let cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      const Es = Us.Zero();
      return xs(ss, ws, Gs, us, Es, ns, cs), Es
    }

    function xs(ss, ws, Gs, us, cs, Es) {
      let Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
        bs = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      const os = ss.NP();
      if (!Es && !(Es = ss.activeCamera) && !(Es = ss.cameraToUseForPointers)) return ss;
      const Zs = Es.viewport,
        Us = os.getRenderHeight(),
        {
          x: Ps,
          y: xs,
          width: qs,
          height: ks
        } = Zs.toGlobal(os.getRenderWidth(), Us),
        Qs = 1 / os.getHardwareScalingLevel();
      return ws = ws * Qs - Ps, Gs = Gs * Qs - (Us - xs - ks), cs.update(ws, Gs, qs, ks, us || ns.d.IdentityReadOnly, Ks ? ns.d.IdentityReadOnly : Es.getViewMatrix(), Es.getProjectionMatrix(), bs), ss
    }

    function qs(ss, ws, Gs, us) {
      const ns = Us.Zero();
      return ks(ss, ws, Gs, ns, us), ns
    }

    function ks(ss, ws, Gs, us, cs) {
      if (!Ks.b) return ss;
      const Es = ss.NP();
      if (!cs && !(cs = ss.activeCamera) && !(cs = ss.cameraToUseForPointers)) throw new Error("Active camera not set");
      const bs = cs.viewport,
        os = Es.getRenderHeight(),
        {
          x: Zs,
          y: Us,
          width: Ps,
          height: xs
        } = bs.toGlobal(Es.getRenderWidth(), os),
        qs = ns.d.Identity(),
        ks = 1 / Es.getHardwareScalingLevel();
      return ws = ws * ks - Zs, Gs = Gs * ks - (os - Us - xs), us.update(ws, Gs, Ps, xs, qs, qs, cs.getProjectionMatrix()), ss
    }

    function Qs(ss, ws, Gs, us, ns, cs, Es, Ks) {
      return Ms(ss, Gs, us, ws(us, Gs.enableDistantPicking), ns, cs, Es, Ks)
    }

    function Ms(ss, ws, Gs, us, ns, cs, Es, Ks) {
      const bs = ws.intersects(us, ns, Es, cs, Gs, Ks);
      return bs && bs.hit ? !ns && null != ss && bs.oU >= ss.oU ? null : bs : null
    }

    function ls(ss, ws) {
      return "InstancedLinesMesh" === ss || "LinesMesh" === ss ? ws.intersectionThreshold : 0
    }

    function Cs(ss) {
      const ws = ss.getClassName();
      if ("GreasedLineMesh" === ws) return {
        rawBoundingInfo: null,
        intersectionThreshold: 0
      };
      const Gs = ss.rawBoundingInfo;
      return {
        rawBoundingInfo: Gs,
        intersectionThreshold: Gs ? ls(ws, ss) : 0
      }
    }

    function ms(ss, ws, Gs, us, ns) {
      const cs = ss(Gs, ws.enableDistantPicking);
      return cs.intersectsSphere(us.ybs, ns) && cs.intersectsBox(us.boundingBox, ns) ? cs : null
    }

    function gs(ss, ws, Gs, us, cs, Es) {
      let bs = null;
      const os = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        Us = ss.cameraToUseForPointers || ss.activeCamera,
        Ps = Zs.internalPickerForMesh || Qs,
        xs = Ps === Qs;
      for (let Ks = 0; Ks < ss.meshes.length; Ks++) {
        const Zs = ss.meshes[Ks];
        if (Gs) {
          if (!Gs(Zs, -1)) continue
        } else if (!Zs.isEnabled() || !Zs.isVisible || !Zs.Pq) continue;
        const qs = os && Zs.isWorldMatrixCameraDependent(),
          ks = Zs.computeWorldMatrix(qs, Us);
        if (Zs.hasThinInstances && Zs.mcs) {
          const ss = Ps(bs, ws, Zs, ks, !0, !0, Es);
          if (ss) {
            if (cs) return ss;
            const {
              rawBoundingInfo: Ks,
              intersectionThreshold: os
            } = Cs(Zs), Us = Zs._thinInstanceDataStorage.matrixData;
            if (Us) {
              const ss = ns.l.Matrix[0],
                qs = ns.l.Matrix[1],
                Qs = Math.min(Zs.Kus, Us.length >> 4);
              for (let ls = 0; ls < Qs; ls++) {
                if (Gs && !Gs(Zs, ls)) continue;
                ns.d.FromArrayToRef(Us, ls << 4, ss), ss.multiplyToRef(ks, qs);
                const Qs = xs && Ks ? ms(ws, Zs, qs, Ks, os) : null;
                if (xs && Ks && !Qs) continue;
                const Cs = xs && Qs ? Ms(bs, Zs, qs, Qs, us, cs, Es, !0) : Ps(bs, ws, Zs, qs, us, cs, Es, !0);
                if (Cs && (bs = Cs, bs.thinInstanceIndex = ls, us)) return bs
              }
            }
          }
        } else {
          const ss = Ps(bs, ws, Zs, ks, us, cs, Es);
          if (ss && (bs = ss, us)) return bs
        }
      }
      return bs || new Ks.b
    }

    function rs(ss, ws, Gs, us) {
      if (!Ks.b) return null;
      const cs = [],
        Es = !!(ss.activeCameras && ss.activeCameras.length > 1 && ss.cameraToUseForPointers !== ss.activeCamera),
        bs = ss.cameraToUseForPointers || ss.activeCamera,
        os = Zs.internalPickerForMesh || Qs,
        Us = os === Qs;
      for (let Ks = 0; Ks < ss.meshes.length; Ks++) {
        const Zs = ss.meshes[Ks];
        if (Gs) {
          if (!Gs(Zs, -1)) continue
        } else if (!Zs.isEnabled() || !Zs.isVisible || !Zs.Pq) continue;
        const Ps = Es && Zs.isWorldMatrixCameraDependent(),
          xs = Zs.computeWorldMatrix(Ps, bs);
        if (Zs.hasThinInstances && Zs.mcs) {
          if (os(null, ws, Zs, xs, !0, !0, us)) {
            const {
              rawBoundingInfo: ss,
              intersectionThreshold: Es
            } = Cs(Zs), Ks = Zs._thinInstanceDataStorage.matrixData;
            if (Ks) {
              const bs = ns.l.Matrix[0],
                Ps = ns.l.Matrix[1],
                qs = Math.min(Zs.Kus, Ks.length >> 4);
              for (let ks = 0; ks < qs; ks++) {
                if (Gs && !Gs(Zs, ks)) continue;
                ns.d.FromArrayToRef(Ks, ks << 4, bs), bs.multiplyToRef(xs, Ps);
                const qs = Us && ss ? ms(ws, Zs, Ps, ss, Es) : null;
                if (Us && ss && !qs) continue;
                const Qs = Us && qs ? Ms(null, Zs, Ps, qs, !1, !1, us, !0) : os(null, ws, Zs, Ps, !1, !1, us, !0);
                Qs && (Qs.thinInstanceIndex = ks, cs.push(Qs))
              }
            }
          }
        } else {
          const ss = os(null, ws, Zs, xs, !1, !1, us);
          ss && cs.push(ss)
        }
      }
      return cs
    }

    function Ds(ss, ws, Gs, us, cs, Es) {
      if (!Ks.b) return null;
      const bs = gs(ss, (us => (ss._tempPickingRay || (ss._tempPickingRay = Us.Zero()), xs(ss, ws, Gs, us, ss._tempPickingRay, Es || null), ss._tempPickingRay)), us, cs, !0);
      return bs && (bs.ray = Ps(ss, ws, Gs, ns.d.Identity(), Es || null)), bs
    }

    function ys(ss, ws, Gs, us, cs, Es, Ks) {
      const bs = gs(ss, ((us, ns) => (ss._tempPickingRay || (ss._tempPickingRay = Us.Zero()), xs(ss, ws, Gs, us, ss._tempPickingRay, Es || null, !1, ns), ss._tempPickingRay)), us, cs, !1, Ks);
      return bs && (bs.ray = Ps(ss, ws, Gs, ns.d.Identity(), Es || null)), bs
    }

    function Fs(ss, ws, Gs, us, cs) {
      const Es = gs(ss, (Gs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = ns.d.Identity()), Gs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Us.Zero()), Us.TransformToRef(ws, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), Gs, us, !1, cs);
      return Es && (Es.ray = ws), Es
    }

    function zs(ss, ws, Gs, us, ns, cs) {
      return rs(ss, (us => Ps(ss, ws, Gs, us, ns || null)), us, cs)
    }

    function Os(ss, ws, Gs, us) {
      return rs(ss, (Gs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = ns.d.Identity()), Gs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Us.Zero()), Us.TransformToRef(ws, ss._pickWithRayInverseMatrix, ss._cachedRayForTransform), ss._cachedRayForTransform)), Gs, us)
    }

    function Is(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        us = arguments.length > 3 ? arguments[3] : void 0,
        cs = arguments.length > 4 ? arguments[4] : void 0;
      us || (us = ss.getWorldMatrix()), ws.length = Gs, cs ? ws.origin.iW(cs) : ws.origin.iW(ss.position);
      const Es = ns.l.AP[2];
      Es.set(0, 0, ss._scene.useRightHandedSystem ? -1 : 1);
      const Ks = ns.l.AP[3];
      return ns.o.TransformNormalToRef(Es, us, Ks), ns.o.NormalizeToRef(Ks, ws.direction), ws
    }

    function es(ss, ws) {
      ws && (ws.prototype.getForwardRay = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        return Is(this, new Us(ns.o.Zero(), ns.o.Zero(), ss), ss, ws, Gs)
      }, ws.prototype.getForwardRayToRef = function(ss) {
        return Is(this, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100, arguments.length > 2 ? arguments[2] : void 0, arguments.length > 3 ? arguments[3] : void 0)
      }), ss && (os.b._IsPickingAvailable = !0, ss.prototype.createPickingRay = function(ss, ws, Gs, us) {
        return Ps(this, ss, ws, Gs, us, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
      })
    }
    Us._TmpVector3 = (0, cs.b)(6, ns.o.Zero), Us._RayDistant = Us.Zero(), Us._Smallnum = 1e-8, Us._Rayl = 1e9
  },
  57436: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs.x
    });
    var us = Gs(44595),
      ns = Gs(44732),
      cs = Gs(57440);
    let Es = !1;
    Es || (Es = !0, (0, cs.c)(us.c, ns.e), us.c.prototype.createPickingRayToRef = function(ss, ws, Gs, us, ns) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, cs.i)(this, ss, ws, Gs, us, ns, Es, Ks)
    }, us.c.prototype.createPickingRayInCameraSpace = function(ss, ws, Gs) {
      return (0, cs.h)(this, ss, ws, Gs)
    }, us.c.prototype.createPickingRayInCameraSpaceToRef = function(ss, ws, Gs, us) {
      return (0, cs.f)(this, ss, ws, Gs, us)
    }, us.c.prototype.pickWithBoundingInfo = function(ss, ws, Gs, us, ns) {
      return (0, cs.s)(this, ss, ws, Gs, us, ns)
    }, us.c.prototype.IU = function(ss, ws, Gs, us, ns, Es) {
      let Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      return (0, cs.w)(this, ss, ws, Gs, us, ns, Es, Ks)
    }, us.c.prototype.pickWithRay = function(ss, ws, Gs, us) {
      return (0, cs.t)(this, ss, ws, Gs, us)
    }, us.c.prototype.multiPick = function(ss, ws, Gs, us, ns) {
      return (0, cs.o)(this, ss, ws, Gs, us, ns)
    }, us.c.prototype.multiPickWithRay = function(ss, ws, Gs) {
      return (0, cs.m)(this, ss, ws, Gs)
    })
  },
  57446: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(41092),
      Es = Gs(44772),
      Ks = Gs(57455),
      bs = Gs(44736),
      os = Gs(41135);
    let Zs = (() => {
        var ss;
        let ws, Gs, bs, os, Zs, Us, Ps, xs, qs = Ks.d,
          ks = [],
          Qs = [],
          Ms = [],
          ls = [],
          Cs = [],
          ms = [],
          gs = [],
          rs = [],
          Ds = [],
          ys = [],
          Fs = [],
          zs = [],
          Os = [];
        return ss = class extends qs {
          get shadowFrustumSize() {
            return this._shadowFrustumSize
          }
          set shadowFrustumSize(ss) {
            this._shadowFrustumSize = ss, this.forceProjectionMatrixCompute()
          }
          get shadowOrthoScale() {
            return this._shadowOrthoScale
          }
          set shadowOrthoScale(ss) {
            this._shadowOrthoScale = ss, this.forceProjectionMatrixCompute()
          }
          get orthoLeft() {
            return this._orthoLeft
          }
          set orthoLeft(ss) {
            this._orthoLeft = ss
          }
          get orthoRight() {
            return this._orthoRight
          }
          set orthoRight(ss) {
            this._orthoRight = ss
          }
          get orthoTop() {
            return this._orthoTop
          }
          set orthoTop(ss) {
            this._orthoTop = ss
          }
          get orthoBottom() {
            return this._orthoBottom
          }
          set orthoBottom(ss) {
            this._orthoBottom = ss
          }
          constructor(ss, ws, Gs, ns) {
            super(ss, Gs, ns), this._shadowFrustumSize = ((0, us.g)(this, ks), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, us.g)(this, Qs, !0), this.autoCalcShadowZBounds = ((0, us.g)(this, Ms), (0, us.g)(this, ls, !1)), this._orthoLeft = ((0, us.g)(this, Cs), (0, us.g)(this, ms, Number.MAX_VALUE)), this._orthoRight = ((0, us.g)(this, gs), (0, us.g)(this, rs, Number.MIN_VALUE)), this._orthoTop = ((0, us.g)(this, Ds), (0, us.g)(this, ys, Number.MIN_VALUE)), this._orthoBottom = ((0, us.g)(this, Fs), (0, us.g)(this, zs, Number.MAX_VALUE)), (0, us.g)(this, Os), this.position = ws.scale(-1), this.direction = ws
          }
          getClassName() {
            return "DirectionalLight"
          }
          getTypeID() {
            return Es.e.LIGHTTYPEID_DIRECTIONALLIGHT
          }
          _setDefaultShadowProjectionMatrix(ss, ws, Gs) {
            this.shadowFrustumSize > 0 ? this._setDefaultFixedFrustumShadowProjectionMatrix(ss) : this._setDefaultAutoExtendShadowProjectionMatrix(ss, ws, Gs)
          }
          _setDefaultFixedFrustumShadowProjectionMatrix(ss) {
            const ws = this.RY().activeCamera;
            cs.d.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : ws ? ws.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ws ? ws.maxZ : 1e4, ss, this.RY().NP().isNDCHalfZRange)
          }
          _setDefaultAutoExtendShadowProjectionMatrix(ss, ws, Gs) {
            const us = this.RY().activeCamera;
            if (this.autoUpdateExtends || this._orthoLeft === Number.MAX_VALUE) {
              const ss = cs.o.Zero();
              this._orthoLeft = Number.MAX_VALUE, this._orthoRight = -Number.MAX_VALUE, this._orthoTop = -Number.MAX_VALUE, this._orthoBottom = Number.MAX_VALUE;
              let us = Number.MAX_VALUE,
                ns = -Number.MAX_VALUE;
              for (let Es = 0; Es < Gs.length; Es++) {
                const Ks = Gs[Es];
                if (!Ks) continue;
                const bs = Ks.P_().boundingBox;
                for (let Gs = 0; Gs < bs.vectorsWorld.length; Gs++) cs.o.TransformCoordinatesToRef(bs.vectorsWorld[Gs], ws, ss), ss.x < this._orthoLeft && (this._orthoLeft = ss.x), ss.y < this._orthoBottom && (this._orthoBottom = ss.y), ss.x > this._orthoRight && (this._orthoRight = ss.x), ss.y > this._orthoTop && (this._orthoTop = ss.y), this.autoCalcShadowZBounds && (ss.z < us && (us = ss.z), ss.z > ns && (ns = ss.z))
              }
              this.autoCalcShadowZBounds && (this._shadowMinZ = us, this._shadowMaxZ = ns)
            }
            const ns = this._orthoRight - this._orthoLeft,
              Es = this._orthoTop - this._orthoBottom,
              Ks = void 0 !== this.shadowMinZ ? this.shadowMinZ : us?.minZ || 0,
              bs = void 0 !== this.shadowMaxZ ? this.shadowMaxZ : us?.maxZ || 1e4,
              os = this.RY().NP().qJs;
            cs.d.OrthoOffCenterLHToRef(this._orthoLeft - ns * this.shadowOrthoScale, this._orthoRight + ns * this.shadowOrthoScale, this._orthoBottom - Es * this.shadowOrthoScale, this._orthoTop + Es * this.shadowOrthoScale, os ? bs : Ks, os ? Ks : bs, ss, this.RY().NP().isNDCHalfZRange)
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          transferToEffect(ss, ws) {
            return this.computeTransformedInformation() ? (this._uniformBuffer.updateFloat4("vLightData", this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z, 1, ws), this) : (this._uniformBuffer.updateFloat4("vLightData", this.direction.x, this.direction.y, this.direction.z, 1, ws), this)
          }
          transferToNodeMaterialEffect(ss, ws) {
            return this.computeTransformedInformation() ? (ss.setFloat3(ws, this.transformedDirection.x, this.transformedDirection.y, this.transformedDirection.z), this) : (ss.setFloat3(ws, this.direction.x, this.direction.y, this.direction.z), this)
          }
          getDepthMinZ(ss) {
            const ws = this._scene.NP();
            return !ws.qJs && ws.isNDCHalfZRange ? 0 : 1
          }
          getDepthMaxZ(ss) {
            const ws = this._scene.NP();
            return ws.qJs && ws.isNDCHalfZRange ? 0 : 1
          }
          prepareLightSpecificDefines(ss, ws) {
            ss["DIRLIGHT" + ws] = !0
          }
        }, (() => {
          const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
          ws = [(0, ns.P)()], Gs = [(0, ns.P)()], bs = [(0, ns.P)()], os = [(0, ns.P)()], Zs = [(0, ns.P)("orthoLeft")], Us = [(0, ns.P)("orthoRight")], Ps = [(0, ns.P)("orthoTop")], xs = [(0, ns.P)("orthoBottom")], (0, us.f)(ss, null, ws, {
            kind: "getter",
            name: "shadowFrustumSize",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowFrustumSize" in ss,
              get: ss => ss.shadowFrustumSize
            },
            metadata: cs
          }, null, ks), (0, us.f)(ss, null, Gs, {
            kind: "getter",
            name: "shadowOrthoScale",
            static: !1,
            private: !1,
            access: {
              has: ss => "shadowOrthoScale" in ss,
              get: ss => ss.shadowOrthoScale
            },
            metadata: cs
          }, null, ks), (0, us.f)(null, null, bs, {
            kind: "field",
            name: "autoUpdateExtends",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoUpdateExtends" in ss,
              get: ss => ss.autoUpdateExtends,
              set: (ss, ws) => {
                ss.autoUpdateExtends = ws
              }
            },
            metadata: cs
          }, Qs, Ms), (0, us.f)(null, null, os, {
            kind: "field",
            name: "autoCalcShadowZBounds",
            static: !1,
            private: !1,
            access: {
              has: ss => "autoCalcShadowZBounds" in ss,
              get: ss => ss.autoCalcShadowZBounds,
              set: (ss, ws) => {
                ss.autoCalcShadowZBounds = ws
              }
            },
            metadata: cs
          }, ls, Cs), (0, us.f)(null, null, Zs, {
            kind: "field",
            name: "_orthoLeft",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoLeft" in ss,
              get: ss => ss._orthoLeft,
              set: (ss, ws) => {
                ss._orthoLeft = ws
              }
            },
            metadata: cs
          }, ms, gs), (0, us.f)(null, null, Us, {
            kind: "field",
            name: "_orthoRight",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoRight" in ss,
              get: ss => ss._orthoRight,
              set: (ss, ws) => {
                ss._orthoRight = ws
              }
            },
            metadata: cs
          }, rs, Ds), (0, us.f)(null, null, Ps, {
            kind: "field",
            name: "_orthoTop",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoTop" in ss,
              get: ss => ss._orthoTop,
              set: (ss, ws) => {
                ss._orthoTop = ws
              }
            },
            metadata: cs
          }, ys, Fs), (0, us.f)(null, null, xs, {
            kind: "field",
            name: "_orthoBottom",
            static: !1,
            private: !1,
            access: {
              has: ss => "_orthoBottom" in ss,
              get: ss => ss._orthoBottom,
              set: (ss, ws) => {
                ss._orthoBottom = ws
              }
            },
            metadata: cs
          }, zs, Os), cs && Object.defineProperty(ss, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: cs
          })
        })(), ss
      })(),
      Us = !1;
    Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_1", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.DirectionalLight", Zs))
  },
  42765: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      f: () => cs,
      j: () => Es,
      n: () => Ks
    });
    var us = Gs(41193);
    class ns {
      constructor(ss, ws, Gs) {
        this.gradient = ss, this.color1 = ws, this.color2 = Gs
      }
      getColorToRef(ss) {
        this.color2 ? us.e.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.iW(this.color1)
      }
    }
    class cs {
      constructor(ss, ws) {
        this.gradient = ss, this.color = ws
      }
    }
    class Es {
      constructor(ss, ws, Gs) {
        this.gradient = ss, this.factor1 = ws, this.factor2 = Gs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Ks {
      static GetCurrentGradient(ss, ws, Gs) {
        if (ws[0].gradient > ss) return void Gs(ws[0], ws[0], 1);
        for (let ns = 0; ns < ws.length - 1; ns++) {
          const us = ws[ns],
            cs = ws[ns + 1];
          if (ss >= us.gradient && ss <= cs.gradient) {
            return void Gs(us, cs, (ss - us.gradient) / (cs.gradient - us.gradient))
          }
        }
        const us = ws.length - 1;
        Gs(ws[us], ws[us], 1)
      }
    }
  },
  42767: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    var us = Gs(41092),
      ns = Gs(41124),
      cs = Gs(42718);
    class Es {
      constructor() {
        this.direction1 = new us.o(0, 1, 0), this.direction2 = new us.o(0, 1, 0), this.minEmitBox = new us.o(-.5, -.5, -.5), this.maxEmitBox = new us.o(.5, .5, .5)
      }
      startDirectionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, ns.RandomRange)(this.direction1.y, this.direction2.y),
          bs = (0, ns.RandomRange)(this.direction1.z, this.direction2.z);
        if (cs) return ws.x = Es, ws.y = Ks, void(ws.z = bs);
        us.o.TransformNormalFromFloatsToRef(Es, Ks, bs, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Ks = (0, ns.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          bs = (0, ns.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (cs) return ws.x = Es, ws.y = Ks, void(ws.z = bs);
        us.o.TransformCoordinatesFromFloatsToRef(Es, Ks, bs, ss, ws)
      }
      clone() {
        const ss = new Es;
        return cs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2), ss.setVector3("minEmitBox", this.minEmitBox), ss.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3), ss.addUniform("minEmitBox", 3), ss.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss.minEmitBox = this.minEmitBox.MJs(), ss.maxEmitBox = this.maxEmitBox.MJs(), ss
      }
      parse(ss) {
        us.o.FromArrayToRef(ss.direction1, 0, this.direction1), us.o.FromArrayToRef(ss.direction2, 0, this.direction2), us.o.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), us.o.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42715: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ks,
      i: () => Es
    });
    var us = Gs(41092),
      ns = Gs(41124),
      cs = Gs(42718);
    class Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = ws, this.radiusRange = Gs, this.directionRandomizer = ns, this._tempVector = us.o.Zero()
      }
      startDirectionFunction(ss, ws, Gs, cs, Es) {
        Gs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), us.o.TransformNormalToRef(this._tempVector, Es, this._tempVector);
        const Ks = (0, ns.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let bs = Math.atan2(this._tempVector.x, this._tempVector.z);
        bs += (0, ns.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Ks, this._tempVector.x = Math.sin(bs), this._tempVector.z = Math.cos(bs), this._tempVector.normalize(), cs ? ws.iW(this._tempVector) : us.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(-this.height / 2, this.height / 2),
          Ks = (0, ns.RandomRange)(0, 2 * Math.PI),
          bs = (0, ns.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          os = Math.sqrt(bs) * this.radius,
          Zs = os * Math.cos(Ks),
          Us = os * Math.sin(Ks);
        cs ? ws.Hus(Zs, Es, Us) : us.o.TransformCoordinatesFromFloatsToRef(Zs, Es, Us, ss, ws)
      }
      clone() {
        const ss = new Es(this.radius, this.directionRandomizer);
        return cs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.height = this.height, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.height = ss.height, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class Ks extends Es {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new us.o(0, 1, 0),
          cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new us.o(0, 1, 0);
        super(ss, ws, Gs), this.direction1 = ns, this.direction2 = cs
      }
      startDirectionFunction(ss, ws, Gs, cs) {
        const Es = (0, ns.RandomRange)(this.direction1.x, this.direction2.x),
          Ks = (0, ns.RandomRange)(this.direction1.y, this.direction2.y),
          bs = (0, ns.RandomRange)(this.direction1.z, this.direction2.z);
        cs ? ws.Hus(Es, Ks, bs) : us.o.TransformNormalFromFloatsToRef(Es, Ks, bs, ss, ws)
      }
      clone() {
        const ss = new Ks(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return cs.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss
      }
      parse(ss) {
        super.parse(ss), us.o.FromArrayToRef(ss.direction1, 0, this.direction1), us.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  57467: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Nw
    });
    var us = Gs(42765),
      ns = Gs(41119),
      cs = Gs(41092),
      Es = Gs(44657),
      Ks = Gs(57473),
      bs = Gs(41116),
      os = Gs(44786),
      Zs = Gs(41193),
      Us = Gs(42767),
      Ps = Gs(42718),
      xs = Gs(41124);
    class qs {
      constructor() {
        this.direction1 = new cs.o(0, 1, 0), this.direction2 = new cs.o(0, 1, 0)
      }
      startDirectionFunction(ss, ws, Gs, us) {
        const ns = (0, xs.RandomRange)(this.direction1.x, this.direction2.x),
          Es = (0, xs.RandomRange)(this.direction1.y, this.direction2.y),
          Ks = (0, xs.RandomRange)(this.direction1.z, this.direction2.z);
        us ? ws.Hus(ns, Es, Ks) : cs.o.TransformNormalFromFloatsToRef(ns, Es, Ks, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, us) {
        us ? ws.Hus(0, 0, 0) : cs.o.TransformCoordinatesFromFloatsToRef(0, 0, 0, ss, ws)
      }
      clone() {
        const ss = new qs;
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define POINTEMITTER"
      }
      getClassName() {
        return "PointParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss
      }
      parse(ss) {
        cs.o.FromArrayToRef(ss.direction1, 0, this.direction1), cs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = ws, this.directionRandomizer = Gs
      }
      startDirectionFunction(ss, ws, Gs, us) {
        const ns = Gs.position.subtract(ss.getTranslation()).normalize(),
          Es = (0, xs.RandomRange)(0, this.directionRandomizer),
          Ks = (0, xs.RandomRange)(0, this.directionRandomizer),
          bs = (0, xs.RandomRange)(0, this.directionRandomizer);
        ns.x += Es, ns.y += Ks, ns.z += bs, ns.normalize(), us ? ws.iW(ns) : cs.o.TransformNormalFromFloatsToRef(ns.x, ns.y, ns.z, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, us) {
        const ns = this.radius - (0, xs.RandomRange)(0, this.radius * this.radiusRange),
          Es = (0, xs.RandomRange)(0, 1),
          Ks = (0, xs.RandomRange)(0, 2 * Math.PI),
          bs = Math.acos(2 * Es - 1),
          os = ns * Math.cos(Ks) * Math.sin(bs),
          Zs = ns * Math.cos(bs),
          Us = ns * Math.sin(Ks) * Math.sin(bs);
        us ? ws.Hus(os, Math.abs(Zs), Us) : cs.o.TransformCoordinatesFromFloatsToRef(os, Math.abs(Zs), Us, ss, ws)
      }
      clone() {
        const ss = new ks(this.radius, this.directionRandomizer);
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define HEMISPHERICEMITTER"
      }
      getClassName() {
        return "HemisphericParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class Qs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.radius = ss, this.radiusRange = ws, this.directionRandomizer = Gs
      }
      startDirectionFunction(ss, ws, Gs, us) {
        const ns = Gs.position.subtract(ss.getTranslation()).normalize(),
          Es = (0, xs.RandomRange)(0, this.directionRandomizer),
          Ks = (0, xs.RandomRange)(0, this.directionRandomizer),
          bs = (0, xs.RandomRange)(0, this.directionRandomizer);
        ns.x += Es, ns.y += Ks, ns.z += bs, ns.normalize(), us ? ws.iW(ns) : cs.o.TransformNormalFromFloatsToRef(ns.x, ns.y, ns.z, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, us) {
        const ns = this.radius - (0, xs.RandomRange)(0, this.radius * this.radiusRange),
          Es = (0, xs.RandomRange)(0, 1),
          Ks = (0, xs.RandomRange)(0, 2 * Math.PI),
          bs = Math.acos(2 * Es - 1),
          os = ns * Math.cos(Ks) * Math.sin(bs),
          Zs = ns * Math.cos(bs),
          Us = ns * Math.sin(Ks) * Math.sin(bs);
        us ? ws.Hus(os, Zs, Us) : cs.o.TransformCoordinatesFromFloatsToRef(os, Zs, Us, ss, ws)
      }
      clone() {
        const ss = new Qs(this.radius, this.directionRandomizer);
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER"
      }
      getClassName() {
        return "SphereParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class Ms extends Qs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new cs.o(0, 1, 0),
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cs.o(0, 1, 0);
        super(ss), this.direction1 = ws, this.direction2 = Gs
      }
      startDirectionFunction(ss, ws, Gs, us) {
        const ns = (0, xs.RandomRange)(this.direction1.x, this.direction2.x),
          Es = (0, xs.RandomRange)(this.direction1.y, this.direction2.y),
          Ks = (0, xs.RandomRange)(this.direction1.z, this.direction2.z);
        us ? ws.Hus(ns, Es, Ks) : cs.o.TransformNormalFromFloatsToRef(ns, Es, Ks, ss, ws)
      }
      clone() {
        const ss = new Ms(this.radius, this.direction1, this.direction2);
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("radiusRange", this.radiusRange), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("radiusRange", 1), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define SPHEREEMITTER\n#define DIRECTEDSPHEREEMITTER"
      }
      getClassName() {
        return "SphereDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss
      }
      parse(ss) {
        super.parse(ss), cs.o.FromArrayToRef(ss.direction1, 0, this.direction1), cs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    var ls = Gs(42715);
    class Cs {
      get radius() {
        return this._radius
      }
      set radius(ss) {
        this._radius = ss, this._buildHeight()
      }
      get angle() {
        return this._angle
      }
      set angle(ss) {
        this._angle = ss, this._buildHeight()
      }
      _buildHeight() {
        0 !== this._angle ? this._height = this._radius / Math.tan(this._angle / 2) : this._height = 1
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.directionRandomizer = Gs, this.radiusRange = 1, this.heightRange = 1, this.emitFromSpawnPointOnly = !1, this.angle = ws, this.radius = ss
      }
      startDirectionFunction(ss, ws, Gs, us) {
        const ns = Gs.position.subtract(ss.getTranslation()).normalize(),
          Es = (0, xs.RandomRange)(0, this.directionRandomizer),
          Ks = (0, xs.RandomRange)(0, this.directionRandomizer),
          bs = (0, xs.RandomRange)(0, this.directionRandomizer);
        ns.x += Es, ns.y += Ks, ns.z += bs, ns.normalize(), us ? ws.iW(ns) : cs.o.TransformNormalFromFloatsToRef(ns.x, ns.y, ns.z, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, us) {
        const ns = (0, xs.RandomRange)(0, 2 * Math.PI);
        let Es;
        this.emitFromSpawnPointOnly ? Es = 1e-4 : (Es = (0, xs.RandomRange)(0, this.heightRange), Es = 1 - Es * Es);
        let Ks = this._radius - (0, xs.RandomRange)(0, this._radius * this.radiusRange);
        Ks *= Es;
        const bs = Ks * Math.sin(ns),
          os = Ks * Math.cos(ns),
          Zs = Es * this._height;
        if (us) return ws.x = bs, ws.y = Zs, void(ws.z = os);
        cs.o.TransformCoordinatesFromFloatsToRef(bs, Zs, os, ss, ws)
      }
      clone() {
        const ss = new Cs(this._radius, this._angle, this.directionRandomizer);
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat2("radius", this._radius, this.radiusRange), ss.setFloat("coneAngle", this._angle), ss.setFloat2("height", this._height, this.heightRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 2), ss.addUniform("coneAngle", 1), ss.addUniform("height", 2), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        let ss = "#define CONEEMITTER";
        return this.emitFromSpawnPointOnly && (ss += "\n#define CONEEMITTERSPAWNPOINT"), ss
      }
      getClassName() {
        return "ConeParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this._radius, ss.angle = this._angle, ss.directionRandomizer = this.directionRandomizer, ss.radiusRange = this.radiusRange, ss.heightRange = this.heightRange, ss.emitFromSpawnPointOnly = this.emitFromSpawnPointOnly, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.angle = ss.angle, this.directionRandomizer = ss.directionRandomizer, this.radiusRange = void 0 !== ss.radiusRange ? ss.radiusRange : 1, this.heightRange = void 0 !== ss.heightRange ? ss.heightRange : 1, this.emitFromSpawnPointOnly = void 0 !== ss.emitFromSpawnPointOnly && ss.emitFromSpawnPointOnly
      }
    }
    class ms extends Cs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cs.o(0, 1, 0),
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new cs.o(0, 1, 0);
        super(ss, ws), this.direction1 = Gs, this.direction2 = us
      }
      startDirectionFunction(ss, ws, Gs, us) {
        const ns = (0, xs.RandomRange)(this.direction1.x, this.direction2.x),
          Es = (0, xs.RandomRange)(this.direction1.y, this.direction2.y),
          Ks = (0, xs.RandomRange)(this.direction1.z, this.direction2.z);
        us ? ws.Hus(ns, Es, Ks) : cs.o.TransformNormalFromFloatsToRef(ns, Es, Ks, ss, ws)
      }
      clone() {
        const ss = new ms(this.radius, this.angle, this.direction1, this.direction2);
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        super.applyToShader(ss), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        super.buildUniformLayout(ss), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CONEEMITTER\n#define DIRECTEDCONEEMITTER"
      }
      getClassName() {
        return "ConeDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss
      }
      parse(ss) {
        super.parse(ss), cs.o.FromArrayToRef(ss.direction1, 0, this.direction1), cs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
    class gs {
      get mesh() {
        return this._mesh
      }
      set mesh(ss) {
        this._mesh !== ss && (this._mesh = ss, ss ? (this._indices = ss.lJs(), this._positions = ss.getVerticesData(Es.h.PositionKind), this._normals = ss.getVerticesData(Es.h.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
      }
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this._indices = null, this._positions = null, this._normals = null, this._storedNormal = cs.o.Zero(), this._mesh = null, this.direction1 = new cs.o(0, 1, 0), this.direction2 = new cs.o(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ss
      }
      startDirectionFunction(ss, ws, Gs, us) {
        if (this.useMeshNormalsForDirection && this._normals) return void cs.o.TransformNormalToRef(this._storedNormal, ss, ws);
        const ns = (0, xs.RandomRange)(this.direction1.x, this.direction2.x),
          Es = (0, xs.RandomRange)(this.direction1.y, this.direction2.y),
          Ks = (0, xs.RandomRange)(this.direction1.z, this.direction2.z);
        us ? ws.Hus(ns, Es, Ks) : cs.o.TransformNormalFromFloatsToRef(ns, Es, Ks, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, us) {
        if (!this._indices || !this._positions) return;
        const ns = 3 * (Math.random() * (this._indices.length / 3) | 0),
          Es = Math.random(),
          Ks = Math.random() * (1 - Es),
          bs = 1 - Es - Ks,
          os = this._indices[ns],
          Zs = this._indices[ns + 1],
          Us = this._indices[ns + 2],
          Ps = cs.l.AP[0],
          xs = cs.l.AP[1],
          qs = cs.l.AP[2],
          ks = cs.l.AP[3];
        cs.o.FromArrayToRef(this._positions, 3 * os, Ps), cs.o.FromArrayToRef(this._positions, 3 * Zs, xs), cs.o.FromArrayToRef(this._positions, 3 * Us, qs), ks.x = Es * Ps.x + Ks * xs.x + bs * qs.x, ks.y = Es * Ps.y + Ks * xs.y + bs * qs.y, ks.z = Es * Ps.z + Ks * xs.z + bs * qs.z, us ? ws.Hus(ks.x, ks.y, ks.z) : cs.o.TransformCoordinatesFromFloatsToRef(ks.x, ks.y, ks.z, ss, ws), this.useMeshNormalsForDirection && this._normals && (cs.o.FromArrayToRef(this._normals, 3 * os, Ps), cs.o.FromArrayToRef(this._normals, 3 * Zs, xs), cs.o.FromArrayToRef(this._normals, 3 * Us, qs), this._storedNormal.x = Es * Ps.x + Ks * xs.x + bs * qs.x, this._storedNormal.y = Es * Ps.y + Ks * xs.y + bs * qs.y, this._storedNormal.z = Es * Ps.z + Ks * xs.z + bs * qs.z)
      }
      clone() {
        const ss = new gs(this.mesh);
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return ""
      }
      getClassName() {
        return "MeshParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.MJs(), ss.direction2 = this.direction2.MJs(), ss.meshId = this.mesh?.id, ss.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ss
      }
      parse(ss, ws) {
        cs.o.FromArrayToRef(ss.direction1, 0, this.direction1), cs.o.FromArrayToRef(ss.direction2, 0, this.direction2), ss.meshId && ws && (this.mesh = ws.getLastMeshById(ss.meshId)), this.useMeshNormalsForDirection = ss.useMeshNormalsForDirection
      }
    }
    class rs {
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ss) {
        this._targetStopDuration !== ss && (this._targetStopDuration = ss)
      }
      get isNodeGenerated() {
        return !1
      }
      get noiseTexture() {
        return this._noiseTexture
      }
      set noiseTexture(ss) {
        this._noiseTexture !== ss && (this._noiseTexture = ss, this._reset())
      }
      get attractors() {
        return this._attractors.slice(0)
      }
      addAttractor(ss) {
        this._attractors.push(ss)
      }
      removeAttractor(ss) {
        const ws = this._attractors.indexOf(ss); - 1 !== ws && this._attractors.splice(ws, 1)
      }
      get _isAnimationSheetEnabled() {
        return this._animationSheetEnabled
      }
      set _isAnimationSheetEnabled(ss) {
        this._animationSheetEnabled !== ss && (this._animationSheetEnabled = ss)
      }
      get isAnimationSheetEnabled() {
        return this._isAnimationSheetEnabled
      }
      set isAnimationSheetEnabled(ss) {
        this._isAnimationSheetEnabled != ss && (this._isAnimationSheetEnabled = ss, this._reset())
      }
      get useLogarithmicDepth() {
        return this._useLogarithmicDepth
      }
      set useLogarithmicDepth(ss) {
        this._useLogarithmicDepth = ss && this.RY().NP().getCaps().fragmentDepthSupported
      }
      RY() {
        return this._scene
      }
      _hasTargetStopDurationDependantGradient() {
        return this._startSizeGradients && this._startSizeGradients.length > 0 || this._emitRateGradients && this._emitRateGradients.length > 0 || this._lifeTimeGradients && this._lifeTimeGradients.length > 0
      }
      _setEngineBasedOnBlendMode(ss) {
        switch (ss) {
          case rs.BLENDMODE_MULTIPLYADD:
            return;
          case rs.BLENDMODE_ADD:
            ss = 1;
            break;
          case rs.BLENDMODE_ONEONE:
            ss = 6;
            break;
          case rs.BLENDMODE_STANDARD:
            ss = 2;
            break;
          case rs.BLENDMODE_MULTIPLY:
            ss = 4;
            break;
          case rs.BLENDMODE_SUBTRACT:
            ss = 3
        }
        this._engine.setAlphaMode(ss)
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
      addEmitRateGradient(ss, ws, Gs) {
        return this._emitRateGradients || (this._emitRateGradients = []), this._addFactorGradient(this._emitRateGradients, ss, ws, Gs), this
      }
      removeEmitRateGradient(ss) {
        return this._removeFactorGradient(this._emitRateGradients, ss), this
      }
      get direction1() {
        return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : cs.o.Zero()
      }
      set direction1(ss) {
        this.particleEmitterType.direction1 && (this.particleEmitterType.direction1 = ss)
      }
      get direction2() {
        return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : cs.o.Zero()
      }
      set direction2(ss) {
        this.particleEmitterType.direction2 && (this.particleEmitterType.direction2 = ss)
      }
      get minEmitBox() {
        return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : cs.o.Zero()
      }
      set minEmitBox(ss) {
        this.particleEmitterType.minEmitBox && (this.particleEmitterType.minEmitBox = ss)
      }
      get maxEmitBox() {
        return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : cs.o.Zero()
      }
      set maxEmitBox(ss) {
        this.particleEmitterType.maxEmitBox && (this.particleEmitterType.maxEmitBox = ss)
      }
      get billboardMode() {
        return this._billboardMode
      }
      set billboardMode(ss) {
        this._billboardMode !== ss && (this._billboardMode = ss, this._reset())
      }
      get isBillboardBased() {
        return this._isBillboardBased
      }
      set isBillboardBased(ss) {
        this._isBillboardBased !== ss && (this._isBillboardBased = ss, this._reset())
      }
      get imageProcessingConfiguration() {
        return this._imageProcessingConfiguration
      }
      set imageProcessingConfiguration(ss) {
        this._attachImageProcessingConfiguration(ss)
      }
      _attachImageProcessingConfiguration(ss) {
        ss !== this._imageProcessingConfiguration && (!ss && this._scene ? this._imageProcessingConfiguration = this._scene.imageProcessingConfiguration : this._imageProcessingConfiguration = ss)
      }
      _reset() {}
      _addFactorGradient(ss, ws, Gs, ns) {
        const cs = new us.j(ws, Gs, ns);
        ss.push(cs), ss.sort(((ss, ws) => ss.gradient < ws.gradient ? -1 : ss.gradient > ws.gradient ? 1 : 0))
      }
      _removeFactorGradient(ss, ws) {
        if (!ss) return;
        let Gs = 0;
        for (const us of ss) {
          if (us.gradient === ws) {
            ss.splice(Gs, 1);
            break
          }
          Gs++
        }
      }
      _removeGradientAndTexture(ss, ws, Gs) {
        if (!ws) return this;
        let us = 0;
        for (const ns of ws) {
          if (ns.gradient === ss) {
            ws.splice(us, 1);
            break
          }
          us++
        }
        return Gs && Gs.dispose(), this
      }
      constructor(ss) {
        this.animations = [], this.renderingGroupId = 0, this.emitter = cs.o.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minSize = 1, this.maxSize = 1, this.minScaleX = 1, this.maxScaleX = 1, this.minScaleY = 1, this.maxScaleY = 1, this.minInitialRotation = 0, this.maxInitialRotation = 0, this.minAngularSpeed = 0, this.maxAngularSpeed = 0, this.layerMask = 268435455, this.customShader = null, this.preventAutoStart = !1, this.applyFog = !1, this._wasDispatched = !1, this._rootUrl = "", this.noiseStrength = new cs.o(10, 10, 10), this._attractors = [], this.onAnimationEnd = null, this.blendMode = rs.BLENDMODE_ONEONE, this.forceDepthWrite = !1, this.preWarmCycles = 0, this.preWarmStepOffset = 1, this.spriteCellChangeSpeed = 1, this.startSpriteCellID = 0, this.endSpriteCellID = 0, this.spriteCellWidth = 0, this.spriteCellHeight = 0, this.spriteCellLoop = !0, this.spriteRandomStartCell = !1, this.translationPivot = new cs.m(0, 0), this._animationSheetEnabled = !1, this.beginAnimationOnStart = !1, this.beginAnimationFrom = 0, this.beginAnimationTo = 60, this.beginAnimationLoop = !1, this.worldOffset = new cs.o(0, 0, 0), this._useLogarithmicDepth = !1, this.gravity = cs.o.Zero(), this._colorGradients = null, this._sizeGradients = null, this._lifeTimeGradients = null, this._angularSpeedGradients = null, this._velocityGradients = null, this._limitVelocityGradients = null, this._dragGradients = null, this._emitRateGradients = null, this._startSizeGradients = null, this._rampGradients = null, this._colorRemapGradients = null, this._alphaRemapGradients = null, this.startDelay = 0, this.limitVelocityDamping = .4, this.color1 = new Zs.e(1, 1, 1, 1), this.color2 = new Zs.e(1, 1, 1, 1), this.colorDead = new Zs.e(0, 0, 0, 1), this.textureMask = new Zs.e(1, 1, 1, 1), this._isSubEmitter = !1, this._billboardMode = 7, this._isBillboardBased = !0, this._imageProcessingConfigurationDefines = new os.e, this.id = ss, this.name = ss
      }
      createPointEmitter(ss, ws) {
        const Gs = function(ss, ws) {
          const Gs = new qs;
          return Gs.direction1 = ss, Gs.direction2 = ws, Gs
        }(ss, ws);
        return this.particleEmitterType = Gs, Gs
      }
      createHemisphericEmitter() {
        const ss = function() {
          return new ks(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createSphereEmitter() {
        const ss = function() {
          return new Qs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1);
        return this.particleEmitterType = ss, ss
      }
      createDirectedSphereEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new cs.o(0, 1, 0),
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cs.o(0, 1, 0);
          return new Ms(ss, ws, Gs)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new cs.o(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cs.o(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
          return new ls.i(ss, ws, Gs, us)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return this.particleEmitterType = ss, ss
      }
      createDirectedCylinderEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new cs.o(0, 1, 0),
            ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new cs.o(0, 1, 0);
          return new ls.e(ss, ws, Gs, us, ns)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new cs.o(0, 1, 0), arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new cs.o(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4;
          return new Cs(ss, ws)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4);
        return this.particleEmitterType = ss, ss
      }
      createDirectedConeEmitter() {
        const ss = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4,
            Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cs.o(0, 1, 0),
            us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new cs.o(0, 1, 0);
          return new ms(ss, ws, Gs, us)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cs.o(0, 1, 0), arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new cs.o(0, 1, 0));
        return this.particleEmitterType = ss, ss
      }
      createBoxEmitter(ss, ws, Gs, us) {
        const ns = new Us.b;
        return this.particleEmitterType = ns, this.direction1 = ss, this.direction2 = ws, this.minEmitBox = Gs, this.maxEmitBox = us, ns
      }
      createMeshEmitter() {
        const ss = function() {
          return new gs(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null)
        }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null);
        return this.particleEmitterType = ss, ss
      }
    }
    rs.BLENDMODE_ONEONE = 0, rs.BLENDMODE_STANDARD = 1, rs.BLENDMODE_ADD = 2, rs.BLENDMODE_MULTIPLY = 3, rs.BLENDMODE_MULTIPLYADD = 4, rs.BLENDMODE_SUBTRACT = -1;
    class Ds {
      constructor() {
        this.attachedSubEmitters = null, this.currentColor1 = new Zs.e(0, 0, 0, 0), this.currentColor2 = new Zs.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVelocity2 = 0, this.scaledDirection = cs.o.Zero(), this.currentLimitVelocity1 = 0, this.currentLimitVelocity2 = 0, this.currentDrag1 = 0, this.currentDrag2 = 0
      }
      reset() {
        this.currentColorGradient = null, this.currentSizeGradient = null, this.currentAngularSpeedGradient = null, this.currentVelocityGradient = null, this.currentLimitVelocityGradient = null, this.currentDragGradient = null, this.randomCellOffset = void 0, this.randomNoiseCoordinates1 = null, this.randomNoiseCoordinates2 = null
      }
    }
    class ys {
      constructor(ss) {
        this.particleSystem = ss, this.position = cs.o.Zero(), this.direction = cs.o.Zero(), this.color = new Zs.e(0, 0, 0, 0), this.colorStep = new Zs.e(0, 0, 0, 0), this.initialColor = new Zs.e(0, 0, 0, 0), this.colorDead = new Zs.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, this.size = 0, this.scale = new cs.m(1, 1), this.angle = 0, this.angularSpeed = 0, this.cellIndex = 0, this.metadata = null, this._properties = new Ds, this.id = ys._Count++, this.particleSystem.isAnimationSheetEnabled && this._updateCellInfoFromSystem()
      }
      _updateCellInfoFromSystem() {
        this.cellIndex = this.particleSystem.startSpriteCellID
      }
      updateCellIndex() {
        let ss = this.age,
          ws = this.particleSystem.spriteCellChangeSpeed;
        this.particleSystem.spriteRandomStartCell && (void 0 === this._properties.randomCellOffset && (this._properties.randomCellOffset = Math.random() * this.lifeTime), 0 === ws ? (ws = 1, ss = this._properties.randomCellOffset) : ss += this._properties.randomCellOffset);
        const Gs = this._properties.initialEndSpriteCellId - this._properties.initialStartSpriteCellId + 1;
        let us;
        us = this._properties.initialSpriteCellLoop ? (0, xs.Clamp)(ss * ws % this.lifeTime / this.lifeTime) : (0, xs.Clamp)(ss * ws / this.lifeTime), this.cellIndex = this._properties.initialStartSpriteCellId + us * Gs | 0
      }
      _inheritParticleInfoToSubEmitter(ss) {
        if (ss.particleSystem.emitter.position) {
          const ws = ss.particleSystem.emitter;
          if (ws.position.iW(this.position), ss.inheritDirection) {
            const ss = cs.l.AP[0];
            this.direction.normalizeToRef(ss), ws.setDirection(ss, 0, Math.PI / 2)
          }
        } else {
          ss.particleSystem.emitter.iW(this.position)
        }
        this.direction.scaleToRef(ss.inheritedVelocityAmount / 2, cs.l.AP[0]), ss.particleSystem._inheritedVelocityOffset.iW(cs.l.AP[0])
      }
      _inheritParticleInfoToSubEmitters() {
        if (this._properties.attachedSubEmitters && this._properties.attachedSubEmitters.length > 0)
          for (const ss of this._properties.attachedSubEmitters) this._inheritParticleInfoToSubEmitter(ss)
      }
      _reset() {
        this._properties.onReset && this._properties.onReset(), this.age = 0, this.id = ys._Count++, this._properties.reset(), this.metadata = null, this.cellIndex = this.particleSystem.startSpriteCellID
      }
      copyTo(ss) {
        ss.position.iW(this.position), this._properties.initialDirection ? ss._properties.initialDirection ? ss._properties.initialDirection.iW(this._properties.initialDirection) : ss._properties.initialDirection = this._properties.initialDirection.clone() : ss._properties.initialDirection = null, ss.direction.iW(this.direction), this._properties.localPosition && (ss._properties.localPosition ? ss._properties.localPosition.iW(this._properties.localPosition) : ss._properties.localPosition = this._properties.localPosition.clone()), ss.color.iW(this.color), ss.colorStep.iW(this.colorStep), ss.initialColor.iW(this.initialColor), ss.colorDead.iW(this.colorDead), ss.lifeTime = this.lifeTime, ss.age = this.age, ss._properties.randomCellOffset = this._properties.randomCellOffset, ss.size = this.size, ss.scale.iW(this.scale), ss.angle = this.angle, ss.angularSpeed = this.angularSpeed, ss.particleSystem = this.particleSystem, ss.cellIndex = this.cellIndex, ss.id = this.id, ss._properties.attachedSubEmitters = this._properties.attachedSubEmitters, this._properties.currentColorGradient && (ss._properties.currentColorGradient = this._properties.currentColorGradient, ss._properties.currentColor1.iW(this._properties.currentColor1), ss._properties.currentColor2.iW(this._properties.currentColor2)), this._properties.currentSizeGradient && (ss._properties.currentSizeGradient = this._properties.currentSizeGradient, ss._properties.currentSize1 = this._properties.currentSize1, ss._properties.currentSize2 = this._properties.currentSize2), this._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeedGradient = this._properties.currentAngularSpeedGradient, ss._properties.currentAngularSpeed1 = this._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2 = this._properties.currentAngularSpeed2), this._properties.currentVelocityGradient && (ss._properties.currentVelocityGradient = this._properties.currentVelocityGradient, ss._properties.currentVelocity1 = this._properties.currentVelocity1, ss._properties.currentVelocity2 = this._properties.currentVelocity2), this._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocityGradient = this._properties.currentLimitVelocityGradient, ss._properties.currentLimitVelocity1 = this._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2 = this._properties.currentLimitVelocity2), this._properties.currentDragGradient && (ss._properties.currentDragGradient = this._properties.currentDragGradient, ss._properties.currentDrag1 = this._properties.currentDrag1, ss._properties.currentDrag2 = this._properties.currentDrag2), this.particleSystem.isAnimationSheetEnabled && (ss._properties.initialStartSpriteCellId = this._properties.initialStartSpriteCellId, ss._properties.initialEndSpriteCellId = this._properties.initialEndSpriteCellId, ss._properties.initialSpriteCellLoop = this._properties.initialSpriteCellLoop), this.particleSystem.useRampGradients && (ss.remapData && this.remapData ? ss.remapData.iW(this.remapData) : ss.remapData = new cs.s(0, 0, 0, 0)), this._properties.randomNoiseCoordinates1 && this._properties.randomNoiseCoordinates2 && (ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.iW(this._properties.randomNoiseCoordinates1), ss._properties.randomNoiseCoordinates2.iW(this._properties.randomNoiseCoordinates2)) : (ss._properties.randomNoiseCoordinates1 = this._properties.randomNoiseCoordinates1.clone(), ss._properties.randomNoiseCoordinates2 = this._properties.randomNoiseCoordinates2.clone())), ss.metadata = this.metadata
      }
    }
    ys._Count = 0;
    var Fs = Gs(45536);
    class zs {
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
      constructor(ss, ws, Gs, us) {
        if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget = null, this._directTarget = null, this._targetPath = "", this._weight = 1, this._absoluteFrameOffset = 0, this._previousElapsedTime = 0, this._yoyoDirection = 1, this._previousAbsoluteFrame = 0, this._playbackFrom = 0, this._playbackTo = 0, this._playbackFrames = 0, this._playbackProgress = 0, this._playbackSyncRoot = null, this._playbackJumped = !1, this._playbackSyncMasterPlayed = 0, this._playbackSyncMasterFrame = 0, this._targetIsArray = !1, this._coreRuntimeAnimation = null, this._animation = ws, this.Yo = ss, this._scene = Gs, this._host = us, this._activeTargets = [], ws._runtimeAnimations.push(this), this._animationState = {
            key: 0,
            repeatCount: 0,
            su: this._getCorrectLoopMode()
          }, this._animation.dataType === Fs.d.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = cs.d.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
          const ss = {
            frame: 0,
            value: this._keys[0].value
          };
          this._keys.splice(0, 0, ss)
        }
        if (this.Yo instanceof Array) {
          let ss = 0;
          for (const ws of this.Yo) this._preparePath(ws, ss), this._getOriginalValues(ss), ss++;
          this._targetIsArray = !0
        } else this._preparePath(this.Yo), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
        const ns = ws.getEvents();
        if (ns && ns.length > 0)
          for (const cs of ns) this._events.push(cs._clone());
        this._enableBlending = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.enableBlending : this._animation.enableBlending
      }
      _preparePath(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Gs = this._animation.targetPropertyPath;
        if (Gs.length > 1) {
          let us = ss;
          for (let ss = 0; ss < Gs.length - 1; ss++) {
            const ws = Gs[ss];
            if (us = us[ws], void 0 === us) throw new Error(`Invalid property (${ws}) in property path (${Gs.join(".")})`)
          }
          this._targetPath = Gs[Gs.length - 1], this._activeTargets[ws] = us
        } else this._targetPath = Gs[0], this._activeTargets[ws] = ss;
        if (void 0 === this._activeTargets[ws][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Gs.join(".")})`)
      }
      get animation() {
        return this._animation
      }
      reset() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
          if (this.Yo instanceof Array) {
            let ss = 0;
            for (const ws of this.Yo) void 0 !== this._originalValue[ss] && this._setValue(ws, this._activeTargets[ss], this._originalValue[ss], -1, ss), ss++
          } else void 0 !== this._originalValue[0] && this._setValue(this.Yo, this._directTarget, this._originalValue[0], -1, 0);
        this._offsetsCache = {}, this._highLimitsCache = {}, this._currentFrame = 0, this._blendingFactor = 0;
        for (let ss = 0; ss < this._events.length; ss++) this._events[ss].isDone = !1
      }
      isStopped() {
        return this._stopped
      }
      dispose() {
        const ss = this._animation.runtimeAnimations.indexOf(this);
        ss > -1 && this._animation.runtimeAnimations.splice(ss, 1)
      }
      setValue(ss, ws) {
        if (this._targetIsArray)
          for (let Gs = 0; Gs < this.Yo.length; Gs++) {
            const us = this.Yo[Gs];
            this._setValue(us, this._activeTargets[Gs], ss, ws, Gs)
          } else this._setValue(this.Yo, this._directTarget, ss, ws, 0)
      }
      _getOriginalValues() {
        let ss, ws = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const Gs = this._activeTargets[ws];
        if (Fs.d.InheritOriginalValueFromActiveAnimations) {
          const ss = this._scene._activeAnimatables;
          for (let us = 0; us < ss.length; us++) {
            const ns = ss[us]._runtimeAnimations;
            for (let ss = 0; ss < ns.length; ss++) {
              const us = ns[ss];
              if (us !== this && us._targetPath === this._targetPath)
                for (let ss = 0; ss < us._activeTargets.length; ss++)
                  if (us._activeTargets[ss] === Gs && void 0 !== us._originalValue[ss]) return void(us._originalValue[ss] && us._originalValue[ss].clone ? this._originalValue[ws] = us._originalValue[ss].clone() : this._originalValue[ws] = us._originalValue[ss])
            }
          }
        }
        ss = Gs.getLocalMatrix && "_matrix" === this._targetPath ? Gs.getLocalMatrix() : Gs[this._targetPath], ss && ss.clone ? this._originalValue[ws] = ss.clone() : this._originalValue[ws] = ss
      }
      _registerTargetForLateAnimationBinding(ss, ws) {
        const Gs = ss.target;
        this._scene._registeredForLateAnimationBindings.pushNoDuplicate(Gs), Gs._lateAnimationHolders || (Gs._lateAnimationHolders = {}), Gs._lateAnimationHolders[ss.targetPath] || (Gs._lateAnimationHolders[ss.targetPath] = {
          totalWeight: 0,
          totalAdditiveWeight: 0,
          animations: [],
          additiveAnimations: [],
          originalValue: ws
        }), ss.isAdditive ? (Gs._lateAnimationHolders[ss.targetPath].additiveAnimations.push(ss), Gs._lateAnimationHolders[ss.targetPath].totalAdditiveWeight += ss.weight) : (Gs._lateAnimationHolders[ss.targetPath].animations.push(ss), Gs._lateAnimationHolders[ss.targetPath].totalWeight += ss.weight)
      }
      _setValue(ss, ws, Gs, us, ns) {
        const Es = this._scene._animationWrites,
          Ks = this._scene._animationWriteCount++;
        let bs = Es[Ks];
        if (bs || (bs = Es[Ks] = {
            runtimeAnimation: this,
            target: ss,
            weight: us,
            additive: !1,
            blendingFactor: 1,
            Lq: !1
          }), bs.runtimeAnimation = this, bs.target = ss, bs.weight = us, bs.additive = this.isAdditive, bs.Lq = !1, this._currentActiveTarget = ws, this._weight = us, this._enableBlending && this._blendingFactor <= 1) {
          if (!this._originalBlendValue) {
            const ss = ws[this._targetPath];
            ss.clone ? this._originalBlendValue = ss.clone() : this._originalBlendValue = ss
          }
          this._originalBlendValue.m ? Fs.d.AllowMatrixDecomposeForInterpolation ? this._currentValue ? cs.d.DecomposeLerpToRef(this._originalBlendValue, Gs, this._blendingFactor, this._currentValue) : this._currentValue = cs.d.DecomposeLerp(this._originalBlendValue, Gs, this._blendingFactor) : this._currentValue ? cs.d.LerpToRef(this._originalBlendValue, Gs, this._blendingFactor, this._currentValue) : this._currentValue = cs.d.Lerp(this._originalBlendValue, Gs, this._blendingFactor) : this._currentValue = Fs.d._UniversalLerp(this._originalBlendValue, Gs, this._blendingFactor);
          const us = ss && ss.animationPropertiesOverride ? ss.animationPropertiesOverride.blendingSpeed : this._animation.blendingSpeed;
          bs.blendingFactor = this._blendingFactor, this._blendingFactor += us
        } else bs.blendingFactor = 1, this._currentValue ? this._currentValue.iW ? this._currentValue.iW(Gs) : this._currentValue = Gs : this._currentValue = Gs?.clone ? Gs.clone() : Gs; - 1 !== us ? this._registerTargetForLateAnimationBinding(this, this._originalValue[ns]) : this._animationState.su === Fs.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT ? this._currentValue.addToRef ? this._currentValue.addToRef(this._originalValue[ns], ws[this._targetPath]) : ws[this._targetPath] = this._originalValue[ns] + this._currentValue : ws[this._targetPath] = this._currentValue, ss.hcs && ss.hcs(this._animation.targetProperty)
      }
      _getCorrectLoopMode() {
        if (this.Yo && this.Yo.animationPropertiesOverride) {
          return "MorphTarget" === this.Yo.getClassName?.() && null == this.Yo._animationPropertiesOverride ? this._animation.su : this.Yo.animationPropertiesOverride.su
        }
        return this._animation.su
      }
      goToFrame(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        const Gs = this._animation.getKeys();
        ss < Gs[0].frame ? ss = Gs[0].frame : ss > Gs[Gs.length - 1].frame && (ss = Gs[Gs.length - 1].frame);
        const us = this._events;
        if (us.length)
          for (let cs = 0; cs < us.length; cs++) us[cs].onlyOnce || (us[cs].isDone = us[cs].frame < ss);
        this._currentFrame = ss;
        const ns = this._animation._interpolate(ss, this._animationState);
        this.setValue(ns, ws)
      }
      _prepareForSpeedRatioChange(ss) {
        const ws = this._previousElapsedTime * (this._animation.framePerSecond * ss) / 1e3;
        this._absoluteFrameOffset = this._previousAbsoluteFrame - ws
      }
      animate(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : -1;
        const Es = this._animation,
          Ks = Es.targetPropertyPath;
        if (!Ks || Ks.length < 1) return this._stopped = !0, !1;
        let bs, os = !0;
        const Zs = this._events;
        let Us;
        if (this._coreRuntimeAnimation) Us = Gs - ws, bs = this._coreRuntimeAnimation.currentFrame, this._currentFrame = bs, this._animationState.repeatCount = this._coreRuntimeAnimation._animationState.repeatCount, this._animationState.highLimitValue = this._coreRuntimeAnimation._animationState.highLimitValue, this._animationState.offsetValue = this._coreRuntimeAnimation._animationState.offsetValue, this._playbackFrom = this._coreRuntimeAnimation._playbackFrom, this._playbackTo = this._coreRuntimeAnimation._playbackTo, this._playbackFrames = this._coreRuntimeAnimation._playbackFrames, this._playbackProgress = this._coreRuntimeAnimation._playbackProgress, this._playbackJumped = this._coreRuntimeAnimation._playbackJumped, this._playbackSyncRoot = this._coreRuntimeAnimation._playbackSyncRoot;
        else {
          let cs;
          (ws < this._minFrame || ws > this._maxFrame) && (ws = this._minFrame), (Gs < this._minFrame || Gs > this._maxFrame) && (Gs = this._maxFrame), Us = Gs - ws;
          let Ks = ss * (Es.framePerSecond * ns) / 1e3 + this._absoluteFrameOffset,
            Ps = 0,
            xs = !1;
          const qs = us && this._animationState.su === Fs.d.ANIMATIONLOOPMODE_YOYO;
          if (qs) {
            const ss = (Ks - ws) / Us,
              Gs = Math.sin(ss * Math.PI);
            Ks = Math.abs(Gs) * Us + ws;
            const us = Gs >= 0 ? 1 : -1;
            this._yoyoDirection !== us && (xs = !0), this._yoyoDirection = us
          }
          if (this._previousElapsedTime = ss, this._previousAbsoluteFrame = Ks, !us && Gs >= ws && (Ks >= Us && ns > 0 || Ks <= 0 && ns < 0)) os = !1, Ps = Es.evaluate(Gs);
          else if (!us && ws >= Gs && (Ks <= Us && ns < 0 || Ks >= 0 && ns > 0)) os = !1, Ps = Es.evaluate(ws);
          else if (this._animationState.su !== Fs.d.ANIMATIONLOOPMODE_CYCLE) {
            const ss = Gs.toString() + ws.toString();
            if (!this._offsetsCache[ss]) {
              this._animationState.repeatCount = 0, this._animationState.su = Fs.d.ANIMATIONLOOPMODE_CYCLE;
              const us = Es._interpolate(ws, this._animationState),
                ns = Es._interpolate(Gs, this._animationState);
              switch (this._animationState.su = this._getCorrectLoopMode(), Es.dataType) {
                case Fs.d.ANIMATIONTYPE_FLOAT:
                  this._offsetsCache[ss] = ns - us;
                  break;
                case Fs.d.ANIMATIONTYPE_QUATERNION:
                case Fs.d.ANIMATIONTYPE_VECTOR3:
                case Fs.d.ANIMATIONTYPE_VECTOR2:
                case Fs.d.ANIMATIONTYPE_SIZE:
                case Fs.d.ANIMATIONTYPE_COLOR3:
                case Fs.d.ANIMATIONTYPE_COLOR4:
                  this._offsetsCache[ss] = ns.subtract(us)
              }
              this._highLimitsCache[ss] = ns
            }
            Ps = this._highLimitsCache[ss], cs = this._offsetsCache[ss]
          }
          if (void 0 === cs) switch (Es.dataType) {
            case Fs.d.ANIMATIONTYPE_FLOAT:
              cs = 0;
              break;
            case Fs.d.ANIMATIONTYPE_QUATERNION:
              cs = Fs.q;
              break;
            case Fs.d.ANIMATIONTYPE_VECTOR3:
              cs = Fs.x;
              break;
            case Fs.d.ANIMATIONTYPE_VECTOR2:
              cs = Fs.w;
              break;
            case Fs.d.ANIMATIONTYPE_SIZE:
              cs = Fs.u;
              break;
            case Fs.d.ANIMATIONTYPE_COLOR3:
              cs = Fs.l;
              break;
            case Fs.d.ANIMATIONTYPE_COLOR4:
              cs = Fs.m
          }
          const ks = this._host ? this._host.syncRoot : null;
          let Qs, Ms = this._playbackFrames,
            ls = !1;
          if (ks) {
            const ss = ks.toFrame - ks.fromFrame,
              Gs = ks.masterFrame,
              us = (Gs - ks.fromFrame) / ss;
            bs = ws + Us * us;
            const ns = ks.getAnimations()[0];
            if (ns && 0 !== ss) {
              const ss = Us * us,
                ws = ns._playbackTo - ns._playbackFrom;
              if (0 !== ws && ns._playbackFrom <= ks.fromFrame && ns._playbackTo >= ks.toFrame) {
                Ms = Us * Math.round((ns._playbackFrames - (ns._currentFrame - ns._playbackFrom)) / ws) + ss
              } else ls = (Gs - this._playbackSyncMasterFrame) * (ns._playbackFrames - this._playbackSyncMasterPlayed) < 0, Ms = ss;
              ls = ls || ns._playbackJumped, this._playbackSyncMasterPlayed = ns._playbackFrames, this._playbackSyncMasterFrame = Gs
            }
          } else bs = Ks > 0 && ws > Gs || Ks < 0 && ws < Gs ? os && 0 !== Us ? Gs + Ks % Us : ws : os && 0 !== Us ? ws + Ks % Us : Gs;
          if (!qs && (ns > 0 && this.currentFrame > bs || ns < 0 && this.currentFrame < bs) || qs && xs) {
            this._onLoop();
            for (let ss = 0; ss < Zs.length; ss++) Zs[ss].onlyOnce || (Zs[ss].isDone = !1);
            this._animationState.key = ns > 0 ? 0 : Es.getKeys().length - 1
          }
          if (this._currentFrame = bs, this._animationState.repeatCount = 0 === Us ? 0 : Ks / Us | 0, this._animationState.highLimitValue = Ps, this._animationState.offsetValue = cs, this._playbackFrom = ws, this._playbackTo = Gs, this._playbackJumped = ls, this._playbackSyncRoot = ks, ks) Qs = Ms;
          else if (os) Qs = qs ? bs === ws && Ks === Gs ? Us : bs - ws : Ks;
          else {
            const ss = 0 !== Us ? Math.floor(this._playbackFrames / Us) : 0;
            Qs = (bs === Gs ? ss + 1 : ss) * Us
          }
          this._playbackFrames = Qs, this._playbackProgress = this._animationState.su === Fs.d.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Us : Qs
        }
        const Ps = Es._interpolate(bs, this._animationState);
        if (this.setValue(Ps, cs), Zs.length)
          for (let xs = 0; xs < Zs.length; xs++)
            if (Us >= 0 && bs >= Zs[xs].frame && Zs[xs].frame >= ws || Us < 0 && bs <= Zs[xs].frame && Zs[xs].frame <= ws) {
              const ss = Zs[xs];
              ss.isDone || (ss.onlyOnce && (Zs.splice(xs, 1), xs--), ss.isDone = !0, ss.action(bs))
            } return os || (this._stopped = !0), os
      }
    }
    var Os = Gs(44411);
    class Is {
      get syncRoot() {
        return this._syncRoot
      }
      get masterFrame() {
        return 0 === this._runtimeAnimations.length ? 0 : this._runtimeAnimations[0].currentFrame
      }
      get weight() {
        return this._weight
      }
      set weight(ss) {
        this._weight = -1 !== ss ? Math.min(Math.max(ss, 0), 1) : -1
      }
      get speedRatio() {
        return this._speedRatio
      }
      set speedRatio(ss) {
        for (let ws = 0; ws < this._runtimeAnimations.length; ws++) {
          this._runtimeAnimations[ws]._prepareForSpeedRatioChange(ss)
        }
        this._speedRatio = ss, null !== this._goToFrame && this.goToFrame(this._goToFrame)
      }
      get elapsedTime() {
        return null === this._localDelayOffset ? 0 : this._scene._animationTime - this._localDelayOffset
      }
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 100,
          cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Ks = arguments.length > 6 ? arguments[6] : void 0,
          bs = arguments.length > 7 ? arguments[7] : void 0,
          os = arguments.length > 8 ? arguments[8] : void 0,
          Zs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
          Us = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0;
        this.target = ws, this.fromFrame = Gs, this.toFrame = us, this.loopAnimation = cs, this.onAnimationEnd = Ks, this.onAnimationLoop = os, this.isAdditive = Zs, this.playOrder = Us, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._runtimeAnimations = new Array, this.po = !1, this._speedRatio = 1, this._weight = -1, this._previousWeight = -1, this._syncRoot = null, this._frameToSyncFromJump = null, this._goToFrame = null, this.disposeOnEnd = !0, this.animationStarted = !1, this.onAnimationEndObservable = new ns.b, this.onAnimationLoopObservable = new ns.b, this._scene = ss, bs && this.appendAnimations(ws, bs), this._speedRatio = Es, ss._activeAnimatables.push(this)
      }
      syncWith(ss) {
        if (this._syncRoot = ss, ss) {
          const ss = this._scene._activeAnimatables.indexOf(this);
          ss > -1 && (this._scene._activeAnimatables.splice(ss, 1), this._scene._activeAnimatables.push(this))
        }
        return this
      }
      getAnimations() {
        return this._runtimeAnimations
      }
      appendAnimations(ss, ws) {
        for (let Gs = 0; Gs < ws.length; Gs++) {
          const us = ws[Gs],
            ns = new zs(ss, us, this._scene, this);
          ns._onLoop = () => {
            this.onAnimationLoopObservable.notifyObservers(this), this.onAnimationLoop && this.onAnimationLoop()
          }, this._runtimeAnimations.push(ns)
        }
      }
      getAnimationByTargetProperty(ss) {
        const ws = this._runtimeAnimations;
        for (let Gs = 0; Gs < ws.length; Gs++)
          if (ws[Gs].animation.targetProperty === ss) return ws[Gs].animation;
        return null
      }
      getRuntimeAnimationByTargetProperty(ss) {
        const ws = this._runtimeAnimations;
        for (let Gs = 0; Gs < ws.length; Gs++)
          if (ws[Gs].animation.targetProperty === ss) return ws[Gs];
        return null
      }
      reset() {
        const ss = this._runtimeAnimations;
        for (let ws = 0; ws < ss.length; ws++) ss[ws].reset(!0);
        this._localDelayOffset = null, this._pausedDelay = null
      }
      enableBlending(ss) {
        const ws = this._runtimeAnimations;
        for (let Gs = 0; Gs < ws.length; Gs++) ws[Gs].animation.enableBlending = !0, ws[Gs].animation.blendingSpeed = ss
      }
      disableBlending() {
        const ss = this._runtimeAnimations;
        for (let ws = 0; ws < ss.length; ws++) ss[ws].animation.enableBlending = !1
      }
      goToFrame(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = this._runtimeAnimations;
        if (Gs[0]) {
          const ws = Gs[0].animation.framePerSecond;
          this._frameToSyncFromJump = this._frameToSyncFromJump ?? Gs[0].currentFrame;
          const us = 0 === this.speedRatio ? 0 : (ss - this._frameToSyncFromJump) / ws * 1e3 / this.speedRatio;
          this._manualJumpDelay = -us
        }
        for (let us = 0; us < Gs.length; us++) Gs[us].goToFrame(ss, ws ? this._weight : -1);
        this._goToFrame = ss
      }
      get paused() {
        return this.po
      }
      pause() {
        this.po || (this.po = !0)
      }
      restart() {
        this.po = !1
      }
      _raiseOnAnimationEnd() {
        this.onAnimationEnd && this.onAnimationEnd(), this.onAnimationEndObservable.notifyObservers(this)
      }
      stop(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (ss || ws) {
          const ns = this._scene._activeAnimatables.indexOf(this);
          if (ns > -1) {
            const cs = this._runtimeAnimations;
            for (let Gs = cs.length - 1; Gs >= 0; Gs--) {
              const us = cs[Gs];
              ss && us.animation.name != ss || (ws && !ws(us.target) || (us.dispose(), cs.splice(Gs, 1)))
            }
            0 == cs.length && (Gs || this._scene._activeAnimatables.splice(ns, 1), us || this._raiseOnAnimationEnd())
          }
        } else {
          const ss = this._scene._activeAnimatables.indexOf(this);
          if (ss > -1) {
            Gs || this._scene._activeAnimatables.splice(ss, 1);
            const ws = this._runtimeAnimations;
            for (let ss = 0; ss < ws.length; ss++) ws[ss].dispose();
            this._runtimeAnimations.length = 0, us || this._raiseOnAnimationEnd()
          }
        }
      }
      async waitAsync() {
        return await new Promise((ss => {
          this.onAnimationEndObservable.add((() => {
            ss(this)
          }), void 0, void 0, this, !0)
        }))
      }
      _animate(ss) {
        if (this.po) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ss), !0;
        if (null === this._localDelayOffset ? (this._localDelayOffset = ss, this._pausedDelay = null) : null !== this._pausedDelay && (this._localDelayOffset += ss - this._pausedDelay, this._pausedDelay = null), null !== this._manualJumpDelay && (this._localDelayOffset += this.speedRatio < 0 ? -this._manualJumpDelay : this._manualJumpDelay, this._manualJumpDelay = null, this._frameToSyncFromJump = null), this._goToFrame = null, !Is.ProcessPausedAnimatables && 0 === this._weight && 0 === this._previousWeight) return !0;
        this._previousWeight = this._weight;
        let ws = !1;
        const Gs = this._runtimeAnimations;
        let us;
        for (us = 0; us < Gs.length; us++) {
          const ns = Gs[us].animate(ss - this._localDelayOffset, this.fromFrame, this.toFrame, this.loopAnimation, this._speedRatio, this._weight);
          ws = ws || ns
        }
        if (this.animationStarted = ws, !ws) {
          if (this.disposeOnEnd)
            for (us = this._scene._activeAnimatables.indexOf(this), this._scene._activeAnimatables.splice(us, 1), us = 0; us < Gs.length; us++) Gs[us].dispose();
          this._raiseOnAnimationEnd(), this.disposeOnEnd && (this.onAnimationEnd = null, this.onAnimationLoop = null, this.onAnimationLoopObservable.clear(), this.onAnimationEndObservable.clear())
        }
        return ws
      }
    }

    function es(ss) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return ss.originalValue;
      let ws = 1;
      const Gs = cs.l.AP[0],
        us = cs.l.AP[1],
        ns = cs.l.Quaternion[0];
      let Es = 0;
      const Ks = ss.animations[0],
        bs = ss.originalValue;
      let os, Zs = !1;
      if (ss.totalWeight < 1) os = 1 - ss.totalWeight, bs.decompose(us, ns, Gs);
      else {
        if (Es = 1, ws = ss.totalWeight, os = Ks.weight / ws, 1 == os) {
          if (!ss.totalAdditiveWeight) return Ks.currentValue;
          Zs = !0
        }
        Ks.currentValue.decompose(us, ns, Gs)
      }
      if (!Zs) {
        us.scaleInPlace(os), Gs.scaleInPlace(os), ns.scaleInPlace(os);
        for (let Ks = Es; Ks < ss.animations.length; Ks++) {
          const Es = ss.animations[Ks];
          if (0 === Es.weight) continue;
          os = Es.weight / ws;
          const bs = cs.l.AP[2],
            Zs = cs.l.AP[3],
            Us = cs.l.Quaternion[1];
          Es.currentValue.decompose(Zs, Us, bs), Zs.scaleAndAddToRef(os, us), Us.scaleAndAddToRef(cs.g.Dot(ns, Us) > 0 ? os : -os, ns), bs.scaleAndAddToRef(os, Gs)
        }
        ns.normalize()
      }
      for (let Ps = 0; Ps < ss.additiveAnimations.length; Ps++) {
        const ws = ss.additiveAnimations[Ps];
        if (0 === ws.weight) continue;
        const Es = cs.l.AP[2],
          Ks = cs.l.AP[3],
          bs = cs.l.Quaternion[1];
        ws.currentValue.decompose(Ks, bs, Es), Ks.multiplyToRef(us, Ks), cs.o.LerpToRef(us, Ks, ws.weight, us), ns.multiplyToRef(bs, bs), cs.g.SlerpToRef(ns, bs, ws.weight, ns), Es.scaleAndAddToRef(ws.weight, Gs)
      }
      const Us = Ks ? Ks._animationState.workValue : cs.l.Matrix[0].clone();
      return cs.d.ComposeToRef(us, ns, Gs, Us), Us
    }

    function Bs(ss, ws) {
      if (0 === ss.totalWeight && 0 === ss.totalAdditiveWeight) return ws;
      const Gs = ss.animations[0],
        us = ss.originalValue;
      let ns = ws;
      if (0 === ss.totalWeight && ss.totalAdditiveWeight > 0) ns.iW(us);
      else if (1 === ss.animations.length) {
        if (cs.g.SlerpToRef(us, Gs.currentValue, Math.min(1, ss.totalWeight), ns), 0 === ss.totalAdditiveWeight) return ns
      } else if (ss.animations.length > 1) {
        let Gs, Es, Ks = 1;
        if (ss.totalWeight < 1) {
          const ws = 1 - ss.totalWeight;
          Gs = [], Es = [], Gs.push(us), Es.push(ws)
        } else {
          if (2 === ss.animations.length && (cs.g.SlerpToRef(ss.animations[0].currentValue, ss.animations[1].currentValue, ss.animations[1].weight / ss.totalWeight, ws), 0 === ss.totalAdditiveWeight)) return ws;
          Gs = [], Es = [], Ks = ss.totalWeight
        }
        for (let ws = 0; ws < ss.animations.length; ws++) {
          const us = ss.animations[ws];
          Gs.push(us.currentValue), Es.push(us.weight / Ks)
        }
        let bs = 0;
        for (let ss = 0; ss < Gs.length;) ss ? (bs += Es[ss], cs.g.SlerpToRef(ns, Gs[ss], Es[ss] / bs, ns), ss++) : (cs.g.SlerpToRef(Gs[ss], Gs[ss + 1], Es[ss + 1] / (Es[ss] + Es[ss + 1]), ws), ns = ws, bs = Es[ss] + Es[ss + 1], ss += 2)
      }
      for (let Es = 0; Es < ss.additiveAnimations.length; Es++) {
        const ws = ss.additiveAnimations[Es];
        0 !== ws.weight && (ns.multiplyToRef(ws.currentValue, cs.l.Quaternion[0]), cs.g.SlerpToRef(ns, cs.l.Quaternion[0], ws.weight, ns))
      }
      return ns
    }

    function Hs(ss, ws) {
      ws && (ws.prototype.copyAnimationRange = function(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        0 === this.animations.length && (this.animations.push(new Fs.d(this.name, "_matrix", ss.animations[0].framePerSecond, Fs.d.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
        const cs = ss.animations[0].getRange(ws);
        if (!cs) return !1;
        const Es = cs.from,
          Ks = cs.to,
          bs = ss.animations[0].getKeys(),
          os = ss.length,
          Zs = ss.getParent(),
          Us = this.getParent(),
          Ps = us && Zs && os && this.length && os !== this.length,
          xs = Ps && Us && Zs ? Us.length / Zs.length : 1,
          qs = us && !Us && ns && (1 !== ns.x || 1 !== ns.y || 1 !== ns.z),
          ks = this.animations[0].getKeys();
        let Qs, Ms, ls;
        for (let Cs = 0, ms = bs.length; Cs < ms; Cs++) Qs = bs[Cs], Qs.frame >= Es && Qs.frame <= Ks && (us ? (ls = Qs.value.clone(), Ps ? (Ms = ls.getTranslation(), ls.setTranslation(Ms.scaleInPlace(xs))) : qs && ns ? (Ms = ls.getTranslation(), ls.setTranslation(Ms.multiplyInPlace(ns))) : ls = Qs.value) : ls = Qs.value, ks.push({
          frame: Qs.frame + Gs,
          value: ls
        }));
        return this.animations[0].createRange(ws, Es + Gs, Ks + Gs), !0
      }), ss && (ss.prototype._animate = function(ss) {
        const ws = this._animationWrites,
          Gs = this._animationWriteCount;
        let us = 0;
        for (let cs = this._animationStepWriteCount; cs < Gs; cs++) {
          const ss = ws[cs];
          ss.Lq && -1 === ss.weight || (ss.Lq = !0, ws[cs] = ws[us], ws[us] = ss, us++)
        }
        for (let cs = us; cs < Gs; cs++) {
          const ss = ws[cs];
          ss.runtimeAnimation = null, ss.target = null
        }
        if (this._animationWriteCount = us, this._animationStepWriteCount = 0, this._animationStepEvaluated = !1, !this.animationsEnabled) return;
        const ns = Os.d.Now;
        if (!this._animationTimeLast) {
          if (this._pendingData.length > 0) return;
          this._animationTimeLast = ns
        }
        this.deltaTime = void 0 !== ss ? ss : this.useConstantAnimationDeltaTime ? 16 : (ns - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = ns;
        const Es = this._activeAnimatables;
        if (0 === Es.length) return;
        this._animationTime += this.deltaTime;
        const Ks = this._animationTime;
        this._animationStepEvaluated = !0;
        for (let cs = 0; cs < Es.length; cs++) {
          const ss = Es[cs];
          !ss._animate(Ks) && ss.disposeOnEnd && cs--
        }! function(ss) {
          if (ss._registeredForLateAnimationBindings.length) {
            for (let ws = 0; ws < ss._registeredForLateAnimationBindings.length; ws++) {
              const Gs = ss._registeredForLateAnimationBindings.data[ws];
              for (const ss in Gs._lateAnimationHolders) {
                const ws = Gs._lateAnimationHolders[ss],
                  us = ws.animations[0],
                  ns = ws.originalValue;
                if (void 0 === ns || null === ns) continue;
                const Es = Fs.d.AllowMatrixDecomposeForInterpolation && ns.m;
                let Ks = Gs[ss];
                if (Es) Ks = es(ws);
                else if (void 0 !== ns.w) Ks = Bs(ws, Ks || cs.g.Identity());
                else {
                  let ss = 0,
                    Gs = 1;
                  const cs = us && us._animationState.su === Fs.d.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
                  if (ws.totalWeight < 1) Ks = cs ? ns.clone ? ns.clone() : ns : us && ns.scale ? ns.scale(1 - ws.totalWeight) : us ? ns * (1 - ws.totalWeight) : ns.clone ? ns.clone() : ns;
                  else if (us) {
                    Gs = ws.totalWeight;
                    const Es = us.weight / Gs;
                    Ks = 1 !== Es ? us.currentValue.scale ? us.currentValue.scale(Es) : us.currentValue * Es : (ws.animations.length > 1 || ws.additiveAnimations.length > 0) && us.currentValue.clone ? us.currentValue.clone() : us.currentValue, cs && (Ks.addToRef ? Ks.addToRef(ns, Ks) : Ks += ns), ss = 1
                  }
                  for (let us = ss; us < ws.animations.length; us++) {
                    const ss = ws.animations[us],
                      ns = ss.weight / Gs;
                    ns && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(ns, Ks) : Ks += ss.currentValue * ns)
                  }
                  for (let us = 0; us < ws.additiveAnimations.length; us++) {
                    const ss = ws.additiveAnimations[us],
                      Gs = ss.weight;
                    Gs && (ss.currentValue.scaleAndAddToRef ? ss.currentValue.scaleAndAddToRef(Gs, Ks) : Ks += ss.currentValue * Gs)
                  }
                }
                Gs[ss] = Ks
              }
              Gs._lateAnimationHolders = {}
            }
            ss._registeredForLateAnimationBindings.reset()
          }
        }(this), this._animationStepWriteCount = this._animationWriteCount
      }, ss.prototype.sortActiveAnimatables = function() {
        this._activeAnimatables.sort(((ss, ws) => ss.playOrder - ws.playOrder))
      }, ss.prototype.beginWeightedAnimation = function(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          ns = arguments.length > 4 ? arguments[4] : void 0,
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 ? arguments[7] : void 0,
          bs = arguments.length > 8 ? arguments[8] : void 0,
          os = arguments.length > 9 ? arguments[9] : void 0,
          Zs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Us = this.beginAnimation(ss, ws, Gs, ns, cs, Es, Ks, !1, bs, os, Zs);
        return Us.weight = us, Us
      }, ss.prototype.beginAnimation = function(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
          cs = arguments.length > 5 ? arguments[5] : void 0,
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          bs = arguments.length > 8 ? arguments[8] : void 0,
          os = arguments.length > 9 ? arguments[9] : void 0,
          Zs = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        if (ns < 0) {
          const ss = ws;
          ws = Gs, Gs = ss, ns = -ns
        }
        ws > Gs && (ns = -ns), Ks && this.stopAnimation(ss, void 0, bs), Es || (Es = new Is(this, ss, ws, Gs, us, ns, cs, void 0, os, Zs));
        const Us = !bs || bs(ss);
        if (ss.animations && Us && Es.appendAnimations(ss, ss.animations), ss.getAnimatables) {
          const Zs = ss.getAnimatables();
          for (let ss = 0; ss < Zs.length; ss++) this.beginAnimation(Zs[ss], ws, Gs, us, ns, cs, Es, Ks, bs, os)
        }
        return Es.reset(), Es
      }, ss.prototype.beginHierarchyAnimation = function(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
          Es = arguments.length > 6 ? arguments[6] : void 0,
          Ks = arguments.length > 7 ? arguments[7] : void 0,
          bs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          os = arguments.length > 9 ? arguments[9] : void 0,
          Zs = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
        const Us = ss.getDescendants(ws),
          Ps = [];
        Ps.push(this.beginAnimation(ss, Gs, us, ns, cs, Es, Ks, bs, os, void 0, Zs));
        for (const xs of Us) Ps.push(this.beginAnimation(xs, Gs, us, ns, cs, Es, Ks, bs, os, void 0, Zs));
        return Ps
      }, ss.prototype.beginDirectAnimation = function(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1;
        if (cs < 0) {
          const ss = Gs;
          Gs = us, us = ss, cs = -cs
        }
        Gs > us && (cs = -cs);
        return new Is(this, ss, Gs, us, ns, cs, arguments.length > 6 ? arguments[6] : void 0, ws, arguments.length > 7 ? arguments[7] : void 0, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }, ss.prototype.beginDirectHierarchyAnimation = function(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
        let os = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
        const Zs = ss.getDescendants(ws),
          Us = [];
        Us.push(this.beginDirectAnimation(ss, Gs, us, ns, cs, Es, Ks, bs, os));
        for (const Ps of Zs) Us.push(this.beginDirectAnimation(Ps, Gs, us, ns, cs, Es, Ks, bs, os));
        return Us
      }, ss.prototype.getAnimatableByTarget = function(ss) {
        for (let ws = 0; ws < this._activeAnimatables.length; ws++)
          if (this._activeAnimatables[ws].target === ss) return this._activeAnimatables[ws];
        return null
      }, ss.prototype.getAllAnimatablesByTarget = function(ss) {
        const ws = [];
        for (let Gs = 0; Gs < this._activeAnimatables.length; Gs++) this._activeAnimatables[Gs].target === ss && ws.push(this._activeAnimatables[Gs]);
        return ws
      }, ss.prototype.stopAnimation = function(ss, ws, Gs) {
        const us = this.getAllAnimatablesByTarget(ss);
        for (const ns of us) ns.stop(ws, Gs)
      }, ss.prototype.stopAllAnimations = function() {
        if (this._activeAnimatables) {
          for (let ss = 0; ss < this._activeAnimatables.length; ss++) this._activeAnimatables[ss].stop(void 0, void 0, !0);
          this._activeAnimatables.length = 0
        }
        for (const ss of this.animationGroups) ss.stop()
      })
    }
    Is.ProcessPausedAnimatables = !1;
    var Ts, hs = Gs(41101),
      Ss = Gs(44736),
      ts = Gs(44391);
    class Rs extends Ss.b {
      get _matrix() {
        return this._compose(), this._localMatrix
      }
      set _matrix(ss) {
        (ss.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.iW(ss), this._markAsDirtyAndDecompose())
      }
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        super(ss, ws.RY(), !1), this.name = ss, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTransformNodeUniqueId = null, this._skeleton = ws, this._localMatrix = us?.clone() ?? cs.d.Identity(), this._restMatrix = ns ?? this._localMatrix.clone(), this._bindMatrix = Es ?? this._localMatrix.clone(), this._index = Ks, this._absoluteMatrix = new cs.d, this._absoluteBindMatrix = new cs.d, this._absoluteInverseBindMatrix = new cs.d, this._finalMatrix = new cs.d, ws.bones.push(this), this.setParent(Gs, !1), this._updateAbsoluteBindMatrices()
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
      set parent(ss) {
        this.setParent(ss)
      }
      setParent(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (this.parent !== ss) {
          if (this.parent) {
            const ss = this.parent.children.indexOf(this); - 1 !== ss && this.parent.children.splice(ss, 1)
          }
          this._parentNode = ss, this.parent && this.parent.children.push(this), ws && this._updateAbsoluteBindMatrices(), this.hcs()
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
      setRestMatrix(ss) {
        this._restMatrix.iW(ss)
      }
      setRestPose(ss) {
        this.setRestMatrix(ss)
      }
      getBindPose() {
        return this.getBindMatrix()
      }
      setBindMatrix(ss) {
        this.kus(ss)
      }
      setBindPose(ss) {
        this.setBindMatrix(ss)
      }
      getFinalMatrix() {
        return this._finalMatrix
      }
      getWorldMatrix() {
        return this.getFinalMatrix()
      }
      returnToRest() {
        if (this._linkedTransformNode) {
          const ss = cs.l.AP[0],
            ws = cs.l.Quaternion[0],
            Gs = cs.l.AP[1];
          this.getRestMatrix().decompose(ss, ws, Gs), this._linkedTransformNode.position.iW(Gs), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? cs.g.Identity(), this._linkedTransformNode.rotationQuaternion.iW(ws), this._linkedTransformNode.Ro.iW(ss)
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
      linkTransformNode(ss) {
        this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode--, this._linkedTransformNode = ss, this._linkedTransformNode && this._skeleton._numBonesWithLinkedTransformNode++
      }
      getTransformNode() {
        return this._linkedTransformNode
      }
      get position() {
        return this._decompose(), this.Rns
      }
      set position(ss) {
        this._decompose(), this.Rns.iW(ss), this._markAsDirtyAndCompose()
      }
      get rotation() {
        return this.getRotation()
      }
      set rotation(ss) {
        this.setRotation(ss)
      }
      get rotationQuaternion() {
        return this._decompose(), this._localRotation
      }
      set rotationQuaternion(ss) {
        this.setRotationQuaternion(ss)
      }
      get Ro() {
        return this.getScale()
      }
      set Ro(ss) {
        this.setScale(ss)
      }
      get animationPropertiesOverride() {
        return this._skeleton.animationPropertiesOverride
      }
      _decompose() {
        this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = cs.o.Zero(), this._localRotation = cs.g.Zero(), this.Rns = cs.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.Rns))
      }
      _compose() {
        this._needToCompose && (this._localScaling ? (this._needToCompose = !1, cs.d.ComposeToRef(this._localScaling, this._localRotation, this.Rns, this._localMatrix)) : this._needToCompose = !1)
      }
      kus(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this._bindMatrix.iW(ss), ws && this._updateAbsoluteBindMatrices(), Gs ? this._matrix = ss : this.hcs()
      }
      _updateAbsoluteBindMatrices(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (ss || (ss = this._bindMatrix), this.parent ? ss.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.iW(ss), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), ws)
          for (let Gs = 0; Gs < this.children.length; Gs++) this.children[Gs]._updateAbsoluteBindMatrices();
        this._scalingDeterminant = this._absoluteBindMatrix.determinant() < 0 ? -1 : 1
      }
      hcs() {
        return this._currentRenderId++, this._childUpdateId++, this._skeleton._markAsDirty(), this
      }
      _markAsDirtyAndCompose() {
        this.hcs(), this._needToCompose = !0
      }
      _markAsDirtyAndDecompose() {
        this.hcs(), this._needToDecompose = !0
      }
      _updatePosition(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const ns = this.getLocalMatrix();
        if (0 == ws) us ? (ns.addAtIndex(12, ss.x), ns.addAtIndex(13, ss.y), ns.addAtIndex(14, ss.z)) : ns.setTranslationFromFloats(ss.x, ss.y, ss.z);
        else {
          const ws = Rs._TmpMats[0],
            Es = Rs._TmpVecs[0];
          this.parent ? (ws.iW(this.parent.getAbsoluteMatrix()), Gs && ws.multiplyToRef(Gs.getWorldMatrix(), ws)) : cs.d.IdentityToRef(ws), us && ws.setTranslationFromFloats(0, 0, 0), ws.invert(), cs.o.TransformCoordinatesToRef(ss, ws, Es), us ? (ns.addAtIndex(12, Es.x), ns.addAtIndex(13, Es.y), ns.addAtIndex(14, Es.z)) : ns.setTranslationFromFloats(Es.x, Es.y, Es.z)
        }
        this._markAsDirtyAndDecompose()
      }
      translate(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, ws, Gs, !0)
      }
      setPosition(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        this._updatePosition(ss, ws, Gs, !1)
      }
      setAbsolutePosition(ss, ws) {
        this.setPosition(ss, 1, ws)
      }
      scale(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const ns = this.getLocalMatrix(),
          Es = Rs._TmpMats[0];
        cs.d.ScalingToRef(ss, ws, Gs, Es), Es.multiplyToRef(ns, ns), Es.invert();
        for (const cs of this.children) {
          const us = cs.getLocalMatrix();
          us.multiplyToRef(Es, us), us.multiplyAtIndex(12, ss), us.multiplyAtIndex(13, ws), us.multiplyAtIndex(14, Gs), cs._markAsDirtyAndDecompose()
        }
        if (this._markAsDirtyAndDecompose(), us)
          for (const cs of this.children) cs.scale(ss, ws, Gs, us)
      }
      setScale(ss) {
        this._decompose(), this._localScaling.iW(ss), this._markAsDirtyAndCompose()
      }
      getScale() {
        return this._decompose(), this._localScaling
      }
      getScaleToRef(ss) {
        this._decompose(), ss.iW(this._localScaling)
      }
      setYawPitchRoll(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ns = arguments.length > 4 ? arguments[4] : void 0;
        if (0 === us) {
          const Es = Rs._TmpQuat;
          return cs.g.RotationYawPitchRollToRef(ss, ws, Gs, Es), void this.setRotationQuaternion(Es, us, ns)
        }
        const Es = Rs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(Es, ns)) return;
        const Ks = Rs._TmpMats[1];
        cs.d.RotationYawPitchRollToRef(ss, ws, Gs, Ks), Es.multiplyToRef(Ks, Ks), this._rotateWithMatrix(Ks, us, ns)
      }
      rotate(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        const ns = Rs._TmpMats[0];
        ns.setTranslationFromFloats(0, 0, 0), cs.d.RotationAxisToRef(ss, ws, ns), this._rotateWithMatrix(ns, Gs, us)
      }
      setAxisAngle(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        if (0 === Gs) {
          const ns = Rs._TmpQuat;
          return cs.g.RotationAxisToRef(ss, ws, ns), void this.setRotationQuaternion(ns, Gs, us)
        }
        const ns = Rs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(ns, us)) return;
        const Es = Rs._TmpMats[1];
        cs.d.RotationAxisToRef(ss, ws, Es), ns.multiplyToRef(Es, Es), this._rotateWithMatrix(Es, Gs, us)
      }
      setRotation(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        this.setYawPitchRoll(ss.y, ss.x, ss.z, ws, Gs)
      }
      setRotationQuaternion(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === ws) return this._decompose(), this._localRotation.iW(ss), void this._markAsDirtyAndCompose();
        const us = Rs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(us, Gs)) return;
        const ns = Rs._TmpMats[1];
        cs.d.FromQuaternionToRef(ss, ns), us.multiplyToRef(ns, ns), this._rotateWithMatrix(ns, ws, Gs)
      }
      setRotationMatrix(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (0 === ws) {
          const us = Rs._TmpQuat;
          return cs.g.FromRotationMatrixToRef(ss, us), void this.setRotationQuaternion(us, ws, Gs)
        }
        const us = Rs._TmpMats[0];
        if (!this._getAbsoluteInverseMatrixUnscaledToRef(us, Gs)) return;
        const ns = Rs._TmpMats[1];
        ns.iW(ss), us.multiplyToRef(ss, ns), this._rotateWithMatrix(ns, ws, Gs)
      }
      _rotateWithMatrix(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = this.getLocalMatrix(),
          ns = us.m[12],
          cs = us.m[13],
          Es = us.m[14],
          Ks = this.getParent(),
          bs = Rs._TmpMats[3],
          os = Rs._TmpMats[4];
        Ks && 1 == ws ? (Gs ? (bs.iW(Gs.getWorldMatrix()), Ks.getAbsoluteMatrix().multiplyToRef(bs, bs)) : bs.iW(Ks.getAbsoluteMatrix()), os.iW(bs), os.invert(), us.multiplyToRef(bs, us), us.multiplyToRef(ss, us), us.multiplyToRef(os, us)) : 1 == ws && Gs ? (bs.iW(Gs.getWorldMatrix()), os.iW(bs), os.invert(), us.multiplyToRef(bs, us), us.multiplyToRef(ss, us), us.multiplyToRef(os, us)) : us.multiplyToRef(ss, us), us.setTranslationFromFloats(ns, cs, Es), this._markAsDirtyAndDecompose()
      }
      _getAbsoluteInverseMatrixUnscaledToRef(ss, ws) {
        const Gs = Rs._TmpMats[2];
        return ss.iW(this.getAbsoluteMatrix()), ws ? (ss.multiplyToRef(ws.getWorldMatrix(), ss), cs.d.ScalingToRef(ws.Ro.x, ws.Ro.y, ws.Ro.z, Gs)) : cs.d.IdentityToRef(Gs), ss.invert(), !isNaN(ss.m[0]) && (Gs.multiplyAtIndex(0, this._scalingDeterminant), ss.multiplyToRef(Gs, ss), !0)
      }
      zC() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = cs.o.Zero();
        return this.getPositionToRef(ss, ws, Gs), Gs
      }
      getPositionToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          ws = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) {
          const ss = this.getLocalMatrix();
          ws.x = ss.m[12], ws.y = ss.m[13], ws.z = ss.m[14]
        } else {
          const Gs = Rs._TmpMats[0].iW(this.getAbsoluteMatrix());
          ss && Gs.multiplyToRef(ss.getWorldMatrix(), Gs), ws.x = Gs.m[12], ws.y = Gs.m[13], ws.z = Gs.m[14]
        }
      }
      getAbsolutePosition() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        const ws = cs.o.Zero();
        return this.getPositionToRef(1, ss, ws), ws
      }
      getAbsolutePositionToRef(ss, ws) {
        this.getPositionToRef(1, ss, ws)
      }
      computeAbsoluteMatrices() {
        if (this._compose(), this.parent) this._localMatrix.multiplyToRef(this.parent._absoluteMatrix, this._absoluteMatrix);
        else {
          this._absoluteMatrix.iW(this._localMatrix);
          const ss = this._skeleton.getPoseMatrix();
          ss && this._absoluteMatrix.multiplyToRef(ss, this._absoluteMatrix)
        }
        const ss = this.children,
          ws = ss.length;
        for (let Gs = 0; Gs < ws; Gs++) ss[Gs].computeAbsoluteMatrices()
      }
      computeAbsoluteTransforms() {
        this.computeAbsoluteMatrices()
      }
      Iws(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = cs.o.Zero();
        return this.getDirectionToRef(ss, ws, Gs), Gs
      }
      getDirectionToRef(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = Rs._TmpMats[0].iW(this.getAbsoluteMatrix());
        ws && us.multiplyToRef(ws.getWorldMatrix(), us), cs.o.TransformNormalToRef(ss, us, Gs), Gs.normalize()
      }
      getRotation() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = cs.o.Zero();
        return this.getRotationToRef(ss, ws, Gs), Gs
      }
      getRotationToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = Rs._TmpQuat;
        this.getRotationQuaternionToRef(ss, ws, us), us.toEulerAnglesToRef(Gs)
      }
      getRotationQuaternion() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = cs.g.Identity();
        return this.getRotationQuaternionToRef(ss, ws, Gs), Gs
      }
      getRotationQuaternionToRef() {
        let ss = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ws = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), ws.iW(this._localRotation);
        else {
          const Gs = Rs._TmpMats[0],
            us = this.getAbsoluteMatrix();
          ss ? us.multiplyToRef(ss.getWorldMatrix(), Gs) : Gs.iW(us), Gs.multiplyAtIndex(0, this._scalingDeterminant), Gs.multiplyAtIndex(1, this._scalingDeterminant), Gs.multiplyAtIndex(2, this._scalingDeterminant), Gs.decompose(void 0, ws, void 0)
        }
      }
      getRotationMatrix() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 ? arguments[1] : void 0;
        const Gs = cs.d.Identity();
        return this.getRotationMatrixToRef(ss, ws, Gs), Gs
      }
      getRotationMatrixToRef() {
        let ss = arguments.length > 1 ? arguments[1] : void 0,
          ws = arguments.length > 2 ? arguments[2] : void 0;
        if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this.getLocalMatrix().getRotationMatrixToRef(ws);
        else {
          const Gs = Rs._TmpMats[0],
            us = this.getAbsoluteMatrix();
          ss ? us.multiplyToRef(ss.getWorldMatrix(), Gs) : Gs.iW(us), Gs.multiplyAtIndex(0, this._scalingDeterminant), Gs.multiplyAtIndex(1, this._scalingDeterminant), Gs.multiplyAtIndex(2, this._scalingDeterminant), Gs.getRotationMatrixToRef(ws)
        }
      }
      getAbsolutePositionFromLocal(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = cs.o.Zero();
        return this.getAbsolutePositionFromLocalToRef(ss, ws, Gs), Gs
      }
      getAbsolutePositionFromLocalToRef(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = Rs._TmpMats[0].iW(this.getAbsoluteMatrix());
        ws && us.multiplyToRef(ws.getWorldMatrix(), us), cs.o.TransformCoordinatesToRef(ss, us, Gs)
      }
      getLocalPositionFromAbsolute(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const Gs = cs.o.Zero();
        return this.getLocalPositionFromAbsoluteToRef(ss, ws, Gs), Gs
      }
      getLocalPositionFromAbsoluteToRef(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const us = Rs._TmpMats[0].iW(this.getAbsoluteMatrix());
        ws && us.multiplyToRef(ws.getWorldMatrix(), us), us.invert(), cs.o.TransformCoordinatesToRef(ss, us, Gs)
      }
      setCurrentPoseAsRest() {
        this.setRestMatrix(this.getLocalMatrix())
      }
      dispose() {
        this._linkedTransformNode = null;
        const ss = this._skeleton.bones.indexOf(this);
        if (-1 !== ss && this._skeleton.bones.splice(ss, 1), this._parentNode && this._parentNode.children) {
          const ss = this._parentNode.children,
            ws = ss.indexOf(this); - 1 !== ws && ss.splice(ws, 1)
        }
        super.dispose()
      }
    }
    Rs._TmpVecs = (0, hs.b)(2, cs.o.Zero), Rs._TmpQuat = cs.g.Identity(), Rs._TmpMats = (0, hs.b)(5, cs.d.Identity), (Ts = Rs.prototype).copyAnimationRange ?? (Ts.copyAnimationRange = (0, ts.j)("Bone", "copyAnimationRange"));
    var Ws = Gs(44595);
    let Vs = !1;
    var Ls = Gs(44474),
      ps = Gs(44823),
      vs = Gs(44839),
      Ys = Gs(44832),
      as = Gs(44638);

    function fs(ss, ws) {
      const Gs = (0, xs.RandomRange)(0, 1);
      Zs.e.LerpToRef(ws.color1, ws.color2, Gs, ss.color)
    }

    function Ns(ss, ws) {
      ws.colorDead.subtractToRef(ss.color, ws._colorDiff), ws._colorDiff.scaleToRef(1 / ss.lifeTime, ss.colorStep)
    }

    function Xs(ss, ws) {
      ss._properties.currentColorGradient = ws._colorGradients[0], ss._properties.currentColorGradient.getColorToRef(ss.color), ss._properties.currentColor1.iW(ss.color), ws._colorGradients.length > 1 ? ws._colorGradients[1].getColorToRef(ss._properties.currentColor2) : ss._properties.currentColor2.iW(ss.color)
    }

    function As(ss, ws) {
      const Gs = ws._colorGradients;
      us.n.GetCurrentGradient(ws._ratio, Gs, ((ws, Gs, us) => {
        ws !== ss._properties.currentColorGradient && (ss._properties.currentColor1.iW(ss._properties.currentColor2), Gs.getColorToRef(ss._properties.currentColor2), ss._properties.currentColorGradient = ws), Zs.e.LerpToRef(ss._properties.currentColor1, ss._properties.currentColor2, us, ss.color), ss.color.a < 0 && (ss.color.a = 0)
      }))
    }

    function ds(ss, ws) {
      ss.colorStep.scaleToRef(ws._scaledUpdateSpeed, ws._scaledColorStep), ss.color.addInPlace(ws._scaledColorStep), ss.color.a < 0 && (ss.color.a = 0)
    }

    function is(ss, ws) {
      us.n.GetCurrentGradient(ws._ratio, ws._angularSpeedGradients, ((ws, Gs, us) => {
        ws !== ss._properties.currentAngularSpeedGradient && (ss._properties.currentAngularSpeed1 = ss._properties.currentAngularSpeed2, ss._properties.currentAngularSpeed2 = Gs.getFactor(), ss._properties.currentAngularSpeedGradient = ws), ss.angularSpeed = (0, xs.Lerp)(ss._properties.currentAngularSpeed1, ss._properties.currentAngularSpeed2, us)
      }))
    }

    function sw(ss, ws) {
      ss.angle += ss.angularSpeed * ws._scaledUpdateSpeed
    }

    function ww(ss, ws) {
      ws.particleEmitterType.startDirectionFunction(ws._emitterWorldMatrix, ss.direction, ss, ws.isLocal, ws._emitterInverseWorldMatrix)
    }

    function Gw(ss, ws) {
      ws.startDirectionFunction(ws._emitterWorldMatrix, ss.direction, ss, ws.isLocal)
    }

    function uw(ss, ws) {
      ss._properties.currentVelocityGradient = ws._velocityGradients[0], ss._properties.currentVelocity1 = ss._properties.currentVelocityGradient.getFactor(), ws._velocityGradients.length > 1 ? ss._properties.currentVelocity2 = ws._velocityGradients[1].getFactor() : ss._properties.currentVelocity2 = ss._properties.currentVelocity1
    }

    function nw(ss, ws) {
      ss._properties.currentLimitVelocityGradient = ws._limitVelocityGradients[0], ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocityGradient.getFactor(), ws._limitVelocityGradients.length > 1 ? ss._properties.currentLimitVelocity2 = ws._limitVelocityGradients[1].getFactor() : ss._properties.currentLimitVelocity2 = ss._properties.currentLimitVelocity1
    }

    function Ew(ss, ws) {
      us.n.GetCurrentGradient(ws._ratio, ws._velocityGradients, ((ws, Gs, us) => {
        ws !== ss._properties.currentVelocityGradient && (ss._properties.currentVelocity1 = ss._properties.currentVelocity2, ss._properties.currentVelocity2 = Gs.getFactor(), ss._properties.currentVelocityGradient = ws), ss._properties.directionScale *= (0, xs.Lerp)(ss._properties.currentVelocity1, ss._properties.currentVelocity2, us)
      }))
    }

    function Jw(ss, ws) {
      us.n.GetCurrentGradient(ws._ratio, ws._limitVelocityGradients, ((Gs, us, ns) => {
        Gs !== ss._properties.currentLimitVelocityGradient && (ss._properties.currentLimitVelocity1 = ss._properties.currentLimitVelocity2, ss._properties.currentLimitVelocity2 = us.getFactor(), ss._properties.currentLimitVelocityGradient = Gs);
        const cs = (0, xs.Lerp)(ss._properties.currentLimitVelocity1, ss._properties.currentLimitVelocity2, ns);
        ss.direction.length() > cs && ss.direction.scaleInPlace(ws.limitVelocityDamping)
      }))
    }

    function Kw(ss) {
      ss.direction.scaleToRef(ss._properties.directionScale, ss._properties.scaledDirection)
    }

    function jw(ss, ws) {
      ws.particleEmitterType.startPositionFunction(ws._emitterWorldMatrix, ss.position, ss, ws.isLocal)
    }

    function bw(ss, ws) {
      ws.startPositionFunction(ws._emitterWorldMatrix, ss.position, ss, ws.isLocal)
    }

    function ow(ss, ws) {
      ss._properties.localPosition ? ss._properties.localPosition.iW(ss.position) : ss._properties.localPosition = ss.position.clone(), cs.o.TransformCoordinatesToRef(ss._properties.localPosition, ws._emitterWorldMatrix, ss.position)
    }

    function Zw(ss, ws) {
      ws.isLocal && ss._properties.localPosition ? (ss._properties.localPosition.addInPlace(ss._properties.scaledDirection), cs.o.TransformCoordinatesToRef(ss._properties.localPosition, ws._emitterWorldMatrix, ss.position)) : ss.position.addInPlace(ss._properties.scaledDirection)
    }

    function Uw(ss, ws) {
      ss._properties.currentDragGradient = ws._dragGradients[0], ss._properties.currentDrag1 = ss._properties.currentDragGradient.getFactor(), ws._dragGradients.length > 1 ? ss._properties.currentDrag2 = ws._dragGradients[1].getFactor() : ss._properties.currentDrag2 = ss._properties.currentDrag1
    }

    function Pw(ss, ws) {
      us.n.GetCurrentGradient(ws._ratio, ws._dragGradients, ((ws, Gs, us) => {
        ws !== ss._properties.currentDragGradient && (ss._properties.currentDrag1 = ss._properties.currentDrag2, ss._properties.currentDrag2 = Gs.getFactor(), ss._properties.currentDragGradient = ws);
        const ns = (0, xs.Lerp)(ss._properties.currentDrag1, ss._properties.currentDrag2, us);
        ss._properties.scaledDirection.scaleInPlace(1 - ns)
      }))
    }

    function xw(ss, ws) {
      ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.Hus(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2.Hus(Math.random(), Math.random(), Math.random())) : (ss._properties.randomNoiseCoordinates1 = new cs.o(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2 = new cs.o(Math.random(), Math.random(), Math.random()))
    }

    function qw(ss, ws) {
      const Gs = ws._noiseTextureData,
        us = ws._noiseTextureSize;
      if (Gs && us && ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2) {
        const ns = ws._fetchR(ss._properties.randomNoiseCoordinates1.x, ss._properties.randomNoiseCoordinates1.y, us.width, us.height, Gs),
          Es = ws._fetchR(ss._properties.randomNoiseCoordinates1.z, ss._properties.randomNoiseCoordinates2.x, us.width, us.height, Gs),
          Ks = ws._fetchR(ss._properties.randomNoiseCoordinates2.y, ss._properties.randomNoiseCoordinates2.z, us.width, us.height, Gs),
          bs = cs.l.AP[0],
          os = cs.l.AP[1];
        bs.Hus((2 * ns - 1) * ws.noiseStrength.x, (2 * Es - 1) * ws.noiseStrength.y, (2 * Ks - 1) * ws.noiseStrength.z), bs.scaleToRef(ws._tempScaledUpdateSpeed, os), ss.direction.addInPlace(os)
      }
    }

    function kw(ss, ws) {
      ws.gravity.scaleToRef(ws._tempScaledUpdateSpeed, ws._scaledGravity), ss.direction.addInPlace(ws._scaledGravity)
    }

    function Qw(ss, ws) {
      ss.size = (0, xs.RandomRange)(ws.minSize, ws.maxSize), ss.scale.Hus((0, xs.RandomRange)(ws.minScaleX, ws.maxScaleX), (0, xs.RandomRange)(ws.minScaleY, ws.maxScaleY))
    }

    function Mw(ss, ws) {
      ss._properties.currentSizeGradient = ws._sizeGradients[0], ss._properties.currentSize1 = ss._properties.currentSizeGradient.getFactor(), ss.size = ss._properties.currentSize1, ws._sizeGradients.length > 1 ? ss._properties.currentSize2 = ws._sizeGradients[1].getFactor() : ss._properties.currentSize2 = ss._properties.currentSize1, ss.scale.Hus((0, xs.RandomRange)(ws.minScaleX, ws.maxScaleX), (0, xs.RandomRange)(ws.minScaleY, ws.maxScaleY))
    }

    function lw(ss, ws) {
      const Gs = ws._actualFrame / ws.targetStopDuration;
      us.n.GetCurrentGradient(Gs, ws._startSizeGradients, ((Gs, us, ns) => {
        Gs !== ws._currentStartSizeGradient && (ws._currentStartSize1 = ws._currentStartSize2, ws._currentStartSize2 = us.getFactor(), ws._currentStartSizeGradient = Gs);
        const cs = (0, xs.Lerp)(ws._currentStartSize1, ws._currentStartSize2, ns);
        ss.scale.scaleInPlace(cs)
      }))
    }

    function Cw(ss, ws) {
      us.n.GetCurrentGradient(ws._ratio, ws._sizeGradients, ((ws, Gs, us) => {
        ws !== ss._properties.currentSizeGradient && (ss._properties.currentSize1 = ss._properties.currentSize2, ss._properties.currentSize2 = Gs.getFactor(), ss._properties.currentSizeGradient = ws), ss.size = (0, xs.Lerp)(ss._properties.currentSize1, ss._properties.currentSize2, us)
      }))
    }

    function mw(ss, ws) {
      ss.remapData = new cs.s(0, 1, 0, 1)
    }

    function gw(ss, ws) {
      ws._colorRemapGradients && ws._colorRemapGradients.length > 0 && us.n.GetCurrentGradient(ws._ratio, ws._colorRemapGradients, ((ws, Gs, us) => {
        const ns = (0, xs.Lerp)(ws.factor1, Gs.factor1, us),
          cs = (0, xs.Lerp)(ws.factor2, Gs.factor2, us);
        ss.remapData.x = ns, ss.remapData.y = cs - ns
      })), ws._alphaRemapGradients && ws._alphaRemapGradients.length > 0 && us.n.GetCurrentGradient(ws._ratio, ws._alphaRemapGradients, ((ws, Gs, us) => {
        const ns = (0, xs.Lerp)(ws.factor1, Gs.factor1, us),
          cs = (0, xs.Lerp)(ws.factor2, Gs.factor2, us);
        ss.remapData.z = ns, ss.remapData.w = cs - ns
      }))
    }

    function rw(ss, ws) {
      const Gs = (0, xs.Clamp)(ws._actualFrame / ws.targetStopDuration);
      us.n.GetCurrentGradient(Gs, ws._lifeTimeGradients, ((ws, us) => {
        const ns = ws,
          cs = us,
          Es = ns.getFactor(),
          Ks = cs.getFactor(),
          bs = (Gs - ns.gradient) / (cs.gradient - ns.gradient);
        ss.lifeTime = (0, xs.Lerp)(Es, Ks, bs)
      })), ws._emitPower = (0, xs.RandomRange)(ws.minEmitPower, ws.maxEmitPower)
    }

    function Dw(ss, ws) {
      ss.lifeTime = (0, xs.RandomRange)(ws.minLifeTime, ws.maxLifeTime), ws._emitPower = (0, xs.RandomRange)(ws.minEmitPower, ws.maxEmitPower)
    }

    function yw(ss, ws) {
      0 === ws._emitPower ? (ss._properties.initialDirection ? ss._properties.initialDirection.iW(ss.direction) : ss._properties.initialDirection = ss.direction.clone(), ss.direction.set(0, 0, 0)) : (ss._properties.initialDirection = null, ss.direction.scaleInPlace(ws._emitPower)), ss.direction.addInPlace(ws._inheritedVelocityOffset)
    }

    function Fw(ss, ws) {
      ss.angularSpeed = (0, xs.RandomRange)(ws.minAngularSpeed, ws.maxAngularSpeed), ss.angle = (0, xs.RandomRange)(ws.minInitialRotation, ws.maxInitialRotation)
    }

    function zw(ss, ws) {
      ss._properties.currentAngularSpeedGradient = ws._angularSpeedGradients[0], ss.angularSpeed = ss._properties.currentAngularSpeedGradient.getFactor(), ss._properties.currentAngularSpeed1 = ss.angularSpeed, ws._angularSpeedGradients.length > 1 ? ss._properties.currentAngularSpeed2 = ws._angularSpeedGradients[1].getFactor() : ss._properties.currentAngularSpeed2 = ss._properties.currentAngularSpeed1, ss.angle = (0, xs.RandomRange)(ws.minInitialRotation, ws.maxInitialRotation)
    }

    function Ow(ss, ws) {
      ss._properties.initialStartSpriteCellId = ws.startSpriteCellID, ss._properties.initialEndSpriteCellId = ws.endSpriteCellID, ss._properties.initialSpriteCellLoop = ws.spriteCellLoop
    }

    function Iw(ss, ws) {
      ss.previousItem = ws.previousItem, ss.nextItem = ws, ws.previousItem && (ws.previousItem.nextItem = ss), ws.previousItem = ss
    }

    function ew(ss, ws) {
      ss.previousItem = ws, ss.nextItem = ws.nextItem, ws.nextItem && (ws.nextItem.previousItem = ss), ws.nextItem = ss
    }

    function Bw(ss) {
      ss.previousItem && (ss.previousItem.nextItem = ss.nextItem), ss.nextItem && (ss.nextItem.previousItem = ss.previousItem)
    }
    var Hw = Gs(44882);
    class Tw extends rs {
      get startDirectionFunction() {
        return this._startDirectionFunction
      }
      set startDirectionFunction(ss) {
        this._startDirectionFunction !== ss && (this._startDirectionFunction = ss, this._directionCreation.process = ss ? Gw : ww)
      }
      get startPositionFunction() {
        return this._startPositionFunction
      }
      set startPositionFunction(ss) {
        this._startPositionFunction !== ss && (this._startPositionFunction = ss, this._positionCreation.process = ss ? bw : jw)
      }
      set onDispose(ss) {
        this._onDisposeObserver && this.VY.remove(this._onDisposeObserver), this._onDisposeObserver = this.VY.add(ss)
      }
      get IH() {
        return this._isDisposed
      }
      get useRampGradients() {
        return this._useRampGradients
      }
      set useRampGradients(ss) {
        this._useRampGradients !== ss && (this._useRampGradients = ss, this._resetEffect(), ss ? (this._rampCreation = {
          process: mw,
          previousItem: null,
          nextItem: null
        }, ew(this._rampCreation, this._colorDeadCreation), this._gravityProcessing && (this._remapGradientProcessing = {
          process: gw,
          previousItem: null,
          nextItem: null
        }, ew(this._remapGradientProcessing, this._gravityProcessing))) : (Bw(this._rampCreation), Bw(this._remapGradientProcessing)))
      }
      get isLocal() {
        return this._isLocal
      }
      set isLocal(ss) {
        this._isLocal !== ss && (this._isLocal = ss, ss ? (this._isLocalCreation = {
          process: ow,
          previousItem: null,
          nextItem: null
        }, ew(this._isLocalCreation, this._positionCreation)) : Bw(this._isLocalCreation))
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
      set _isAnimationSheetEnabled(ss) {
        this._animationSheetEnabled !== ss && (this._animationSheetEnabled = ss, ss ? (this._sheetCreation = {
          process: Ow,
          previousItem: null,
          nextItem: null
        }, ew(this._sheetCreation, this._colorDeadCreation)) : Bw(this._sheetCreation), this._reset())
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ss]?.effect ?? this._customWrappers[0].effect
      }
      _getCustomDrawWrapper() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return this._customWrappers[ss] ?? this._customWrappers[0]
      }
      setCustomEffect(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this._customWrappers[ws] = new ps.e(this._engine), this._customWrappers[ws].effect = ss, this._customWrappers[ws].drawContext && (this._customWrappers[ws].drawContext.useInstancing = this._useInstancing)
      }
      get onBeforeDrawParticlesObservable() {
        return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new ns.b), this._onBeforeDrawParticlesObservable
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
      set noiseTexture(ss) {
        if (this.noiseTexture !== ss) {
          if (this._noiseTexture = ss, !ss) return Bw(this._noiseCreation), void Bw(this._noiseProcessing);
          this._noiseCreation = {
            process: xw,
            previousItem: null,
            nextItem: null
          }, ew(this._noiseCreation, this._colorDeadCreation), this._noiseProcessing = {
            process: qw,
            previousItem: null,
            nextItem: null
          }, ew(this._noiseProcessing, this._positionProcessing)
        }
      }
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .01,
          os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        Vs || (Vs = !0, Hs(Ws.c, Rs)), (0, Ls.e)(), super(ss), this._emitterInverseWorldMatrix = cs.d.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new cs.o, this.VY = new ns.b, this.onStoppedObservable = new ns.b, this.onStartedObservable = new ns.b, this._noiseTextureSize = null, this._noiseTextureData = null, this._particles = new Array, this._stockParticles = new Array, this._newPartsExcess = 0, this._vertexBuffers = {}, this._renderPassObserver = null, this._scaledColorStep = new Zs.e(0, 0, 0, 0), this._colorDiff = new Zs.e(0, 0, 0, 0), this._scaledGravity = cs.o.Zero(), this._currentRenderId = -1, this._useInstancing = !1, this._useFixedCapacityForSnapshot = !1, this._fixedCapacityHighWaterMark = 0, this._isDisposed = !1, this._started = !1, this._stopped = !1, this._actualFrame = 0, this._currentEmitRate1 = 0, this._currentEmitRate2 = 0, this._currentStartSize1 = 0, this._currentStartSize2 = 0, this.updateInAnimate = !0, this._rawTextureWidth = 256, this._useRampGradients = !1, this._updateQueueStart = null, this._startSizeCreation = null, this._createQueueStart = null, this._isLocal = !1, this.isGPU = !1, this._shaderLanguage = 0, this._onBeforeDrawParticlesObservable = null, this._emitFromParticle = ss => {}, this.recycleParticle = ss => {
          const ws = this._particles.pop();
          ws !== ss && ws.copyTo(ss), ws.metadata = null, this._stockParticles.push(ws)
        }, this._createParticle = () => {
          let ss;
          return 0 !== this._stockParticles.length ? (ss = this._stockParticles.pop(), ss._reset()) : ss = new ys(this), this._prepareParticle(ss), ss
        }, this.paused = !1, this._shadersLoaded = !1, this._capacity = ws, this._epsilon = Ks, Gs && "Scene" !== Gs.getClassName() ? (this._engine = Gs, this.defaultProjectionMatrix = cs.d.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Gs || bs.c.LastCreatedScene, this._engine = this._scene.NP(), this.uniqueId = this._scene.getUniqueId(), this.layerMask = this._scene.defaultRenderableLayerMask, this._scene.xI.push(this)), this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._initShaderSourceAsync(), this._lifeTimeCreation = {
          process: Dw,
          previousItem: null,
          nextItem: null
        }, this._positionCreation = {
          process: jw,
          previousItem: null,
          nextItem: null
        }, ew(this._positionCreation, this._lifeTimeCreation), this._directionCreation = {
          process: ww,
          previousItem: null,
          nextItem: null
        }, ew(this._directionCreation, this._positionCreation), this._emitPowerCreation = {
          process: yw,
          previousItem: null,
          nextItem: null
        }, ew(this._emitPowerCreation, this._directionCreation), this._sizeCreation = {
          process: Qw,
          previousItem: null,
          nextItem: null
        }, ew(this._sizeCreation, this._emitPowerCreation), this._angleCreation = {
          process: Fw,
          previousItem: null,
          nextItem: null
        }, ew(this._angleCreation, this._sizeCreation), this._colorCreation = {
          process: fs,
          previousItem: null,
          nextItem: null
        }, ew(this._colorCreation, this._angleCreation), this._colorDeadCreation = {
          process: Ns,
          previousItem: null,
          nextItem: null
        }, ew(this._colorDeadCreation, this._colorCreation), this._createQueueStart = this._lifeTimeCreation, os || (this._colorProcessing = {
          process: ds,
          previousItem: null,
          nextItem: null
        }, this._angularSpeedProcessing = {
          process: sw,
          previousItem: null,
          nextItem: null
        }, ew(this._angularSpeedProcessing, this._colorProcessing), this._directionProcessing = {
          process: Kw,
          previousItem: null,
          nextItem: null
        }, ew(this._directionProcessing, this._angularSpeedProcessing), this._positionProcessing = {
          process: Zw,
          previousItem: null,
          nextItem: null
        }, ew(this._positionProcessing, this._directionProcessing), this._gravityProcessing = {
          process: kw,
          previousItem: null,
          nextItem: null
        }, ew(this._gravityProcessing, this._positionProcessing), this._updateQueueStart = this._colorProcessing), this._isAnimationSheetEnabled = Es, this._attachImageProcessingConfiguration(null), this._customWrappers = {
          0: new ps.e(this._engine)
        }, this._customWrappers[0].effect = us, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Us.b, this.updateFunction = ss => {
          this.noiseTexture && (this._noiseTextureSize = this.noiseTexture.getSize(), this.noiseTexture.getContent()?.then((ss => {
            this._noiseTextureData = ss
          })));
          const ws = ss === this._particles;
          for (let Gs = 0; Gs < ss.length; Gs++) {
            const us = ss[Gs];
            this._tempScaledUpdateSpeed = this._scaledUpdateSpeed;
            const ns = us.age;
            if (us.age += this._tempScaledUpdateSpeed, us.age > us.lifeTime) {
              const ss = us.age - ns,
                ws = us.lifeTime - ns;
              this._tempScaledUpdateSpeed = ws * this._tempScaledUpdateSpeed / ss, us.age = us.lifeTime
            }
            this._ratio = us.age / us.lifeTime, us._properties.directionScale = this._tempScaledUpdateSpeed;
            let cs = this._updateQueueStart;
            for (; cs;) cs.process(us, this), cs = cs.nextItem;
            if (this._isAnimationSheetEnabled && !os && us.updateCellIndex(), us._inheritParticleInfoToSubEmitters(), us.age >= us.lifeTime) {
              if (this._emitFromParticle(us), us._properties.attachedSubEmitters) {
                for (const ss of us._properties.attachedSubEmitters) ss.particleSystem.disposeOnStop = !0, ss.particleSystem.stop();
                us._properties.attachedSubEmitters = null
              }
              this.recycleParticle(us), ws && Gs--
            } else;
          }
        }
      }
      serialize(ss) {
        throw new Error("Method not implemented.")
      }
      clone(ss, ws) {
        throw new Error("Method not implemented.")
      }
      _syncLifeTimeCreation() {
        this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = rw : this._lifeTimeCreation.process = Dw
      }
      _syncStartSizeCreation() {
        this._startSizeGradients && this._startSizeGradients[0] && this.targetStopDuration ? this._startSizeCreation || (this._startSizeCreation = {
          process: lw,
          previousItem: null,
          nextItem: null
        }, ew(this._startSizeCreation, this._sizeCreation)) : this._startSizeCreation && (Bw(this._startSizeCreation), this._startSizeCreation = null)
      }
      get targetStopDuration() {
        return this._targetStopDuration
      }
      set targetStopDuration(ss) {
        this.targetStopDuration !== ss && (this._targetStopDuration = ss, this._syncLifeTimeCreation(), this._syncStartSizeCreation())
      }
      addLifeTimeGradient(ss, ws, Gs) {
        return this._lifeTimeGradients || (this._lifeTimeGradients = []), this._addFactorGradient(this._lifeTimeGradients, ss, ws, Gs), this._syncLifeTimeCreation(), this
      }
      removeLifeTimeGradient(ss) {
        return this._removeFactorGradient(this._lifeTimeGradients, ss), this._syncLifeTimeCreation(), this
      }
      addSizeGradient(ss, ws, Gs) {
        return this._sizeGradients || (this._sizeGradients = []), 0 === this._sizeGradients.length && (this._sizeCreation.process = Mw, this._sizeGradientProcessing = {
          process: Cw,
          previousItem: null,
          nextItem: null
        }, Iw(this._sizeGradientProcessing, this._gravityProcessing)), this._addFactorGradient(this._sizeGradients, ss, ws, Gs), this
      }
      removeSizeGradient(ss) {
        return this._removeFactorGradient(this._sizeGradients, ss), 0 === this._sizeGradients?.length && (Bw(this._sizeGradientProcessing), this._sizeCreation.process = Qw), this
      }
      addColorRemapGradient(ss, ws, Gs) {
        return this._colorRemapGradients || (this._colorRemapGradients = []), this._addFactorGradient(this._colorRemapGradients, ss, ws, Gs), this
      }
      removeColorRemapGradient(ss) {
        return this._removeFactorGradient(this._colorRemapGradients, ss), this
      }
      addAlphaRemapGradient(ss, ws, Gs) {
        return this._alphaRemapGradients || (this._alphaRemapGradients = []), this._addFactorGradient(this._alphaRemapGradients, ss, ws, Gs), this
      }
      removeAlphaRemapGradient(ss) {
        return this._removeFactorGradient(this._alphaRemapGradients, ss), this
      }
      addAngularSpeedGradient(ss, ws, Gs) {
        return this._angularSpeedGradients || (this._angularSpeedGradients = []), 0 === this._angularSpeedGradients.length && (this._angleCreation.process = zw, this._angularSpeedGradientProcessing = {
          process: is,
          previousItem: null,
          nextItem: null
        }, Iw(this._angularSpeedGradientProcessing, this._angularSpeedProcessing)), this._addFactorGradient(this._angularSpeedGradients, ss, ws, Gs), this
      }
      removeAngularSpeedGradient(ss) {
        return this._removeFactorGradient(this._angularSpeedGradients, ss), 0 === this._angularSpeedGradients?.length && (this._angleCreation.process = Fw, Bw(this._angularSpeedGradientProcessing)), this
      }
      addVelocityGradient(ss, ws, Gs) {
        return this._velocityGradients || (this._velocityGradients = []), 0 === this._velocityGradients.length && (this._velocityCreation = {
          process: uw,
          previousItem: null,
          nextItem: null
        }, ew(this._velocityCreation, this._angleCreation), this._velocityGradientProcessing = {
          process: Ew,
          previousItem: null,
          nextItem: null
        }, Iw(this._velocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._velocityGradients, ss, ws, Gs), this
      }
      removeVelocityGradient(ss) {
        return this._removeFactorGradient(this._velocityGradients, ss), 0 === this._velocityGradients?.length && (Bw(this._velocityCreation), Bw(this._velocityGradientProcessing)), this
      }
      addLimitVelocityGradient(ss, ws, Gs) {
        return this._limitVelocityGradients || (this._limitVelocityGradients = []), 0 === this._limitVelocityGradients.length && (this._limitVelocityCreation = {
          process: nw,
          previousItem: null,
          nextItem: null
        }, ew(this._limitVelocityCreation, this._angleCreation), this._limitVelocityGradientProcessing = {
          process: Jw,
          previousItem: null,
          nextItem: null
        }, ew(this._limitVelocityGradientProcessing, this._directionProcessing)), this._addFactorGradient(this._limitVelocityGradients, ss, ws, Gs), this
      }
      removeLimitVelocityGradient(ss) {
        return this._removeFactorGradient(this._limitVelocityGradients, ss), 0 === this._limitVelocityGradients?.length && (Bw(this._limitVelocityCreation), Bw(this._limitVelocityGradientProcessing)), this
      }
      addDragGradient(ss, ws, Gs) {
        return this._dragGradients || (this._dragGradients = []), 0 === this._dragGradients.length && (this._dragCreation = {
          process: Uw,
          previousItem: null,
          nextItem: null
        }, Iw(this._dragCreation, this._colorDeadCreation), this._dragGradientProcessing = {
          process: Pw,
          previousItem: null,
          nextItem: null
        }, Iw(this._dragGradientProcessing, this._positionProcessing)), this._addFactorGradient(this._dragGradients, ss, ws, Gs), this
      }
      removeDragGradient(ss) {
        return this._removeFactorGradient(this._dragGradients, ss), 0 === this._dragGradients?.length && (Bw(this._dragCreation), Bw(this._dragGradientProcessing)), this
      }
      addStartSizeGradient(ss, ws, Gs) {
        return this._startSizeGradients || (this._startSizeGradients = []), this._addFactorGradient(this._startSizeGradients, ss, ws, Gs), this._syncStartSizeCreation(), this
      }
      removeStartSizeGradient(ss) {
        return this._removeFactorGradient(this._startSizeGradients, ss), this._syncStartSizeCreation(), this
      }
      _createRampGradientTexture() {
        if (!this._rampGradients || !this._rampGradients.length || this._rampGradientsTexture || !this._scene) return;
        const ss = new Uint8Array(4 * this._rawTextureWidth),
          ws = Zs.m.Color3[0];
        for (let Gs = 0; Gs < this._rawTextureWidth; Gs++) {
          const ns = Gs / this._rawTextureWidth;
          us.n.GetCurrentGradient(ns, this._rampGradients, ((us, ns, cs) => {
            Zs.d.LerpToRef(us.color, ns.color, cs, ws), ss[4 * Gs] = 255 * ws.r, ss[4 * Gs + 1] = 255 * ws.g, ss[4 * Gs + 2] = 255 * ws.b, ss[4 * Gs + 3] = 255
          }))
        }
        this._rampGradientsTexture = Ks.d.CreateRGBATexture(ss, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
      }
      getRampGradients() {
        return this._rampGradients
      }
      forceRefreshGradients() {
        this._syncRampGradientTexture()
      }
      _syncRampGradientTexture() {
        this._rampGradients && (this._rampGradients.sort(((ss, ws) => ss.gradient < ws.gradient ? -1 : ss.gradient > ws.gradient ? 1 : 0)), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._createRampGradientTexture())
      }
      addRampGradient(ss, ws) {
        this._rampGradients || (this._rampGradients = []);
        const Gs = new us.f(ss, ws);
        return this._rampGradients.push(Gs), this._syncRampGradientTexture(), this
      }
      removeRampGradient(ss) {
        return this._removeGradientAndTexture(ss, this._rampGradients, this._rampGradientsTexture), this._rampGradientsTexture = null, this._rampGradients && this._rampGradients.length > 0 && this._createRampGradientTexture(), this
      }
      addColorGradient(ss, ws, Gs) {
        this._colorGradients || (this._colorGradients = []), 0 === this._colorGradients.length && (this._colorCreation.process = Xs, this._colorProcessing.process = As);
        const ns = new us.c(ss, ws, Gs);
        return this._colorGradients.push(ns), this._colorGradients.sort(((ss, ws) => ss.gradient < ws.gradient ? -1 : ss.gradient > ws.gradient ? 1 : 0)), this
      }
      removeColorGradient(ss) {
        if (!this._colorGradients) return this;
        let ws = 0;
        for (const Gs of this._colorGradients) {
          if (Gs.gradient === ss) {
            this._colorGradients.splice(ws, 1);
            break
          }
          ws++
        }
        return 0 === this._colorGradients.length && (this._colorCreation.process = fs, this._colorProcessing.process = ds), this
      }
      resetDrawCache() {
        if (this._drawWrappers) {
          for (const ss of this._drawWrappers)
            if (ss)
              for (const ws of ss) ws?.dispose();
          this._drawWrappers = []
        }
      }
      _fetchR(ss, ws, Gs, us, ns) {
        return ns[4 * (((ss = .5 * Math.abs(ss) + .5) * Gs % Gs | 0) + ((ws = .5 * Math.abs(ws) + .5) * us % us | 0) * Gs)] / 255
      }
      _reset() {
        this._resetEffect()
      }
      _resetEffect() {
        this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), this._createVertexBuffers()
      }
      _createVertexBuffers() {
        this._vertexBufferSize = this._useInstancing ? 10 : 12, this._isAnimationSheetEnabled && (this._vertexBufferSize += 1), this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexBufferSize += 3), this._useRampGradients && (this._vertexBufferSize += 4);
        const ss = this._engine,
          ws = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData = new Float32Array(this._capacity * ws), this._vertexBuffer = new Es.c(ss, this._vertexData, !0, ws);
        let Gs = 0;
        const us = this._vertexBuffer.createVertexBuffer(Es.h.PositionKind, Gs, 3, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Es.h.PositionKind] = us, Gs += 3;
        const ns = this._vertexBuffer.createVertexBuffer(Es.h.ColorKind, Gs, 4, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers[Es.h.ColorKind] = ns, Gs += 4;
        const cs = this._vertexBuffer.createVertexBuffer("angle", Gs, 1, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.angle = cs, Gs += 1;
        const Ks = this._vertexBuffer.createVertexBuffer("size", Gs, 2, this._vertexBufferSize, this._useInstancing);
        if (this._vertexBuffers.size = Ks, Gs += 2, this._isAnimationSheetEnabled) {
          const ss = this._vertexBuffer.createVertexBuffer("cellIndex", Gs, 1, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.cellIndex = ss, Gs += 1
        }
        if (!this._isBillboardBased || 8 === this.billboardMode || 9 === this.billboardMode) {
          const ss = this._vertexBuffer.createVertexBuffer("direction", Gs, 3, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.direction = ss, Gs += 3
        }
        if (this._useRampGradients) {
          const ss = this._vertexBuffer.createVertexBuffer("remapData", Gs, 4, this._vertexBufferSize, this._useInstancing);
          this._vertexBuffers.remapData = ss, Gs += 4
        }
        let bs;
        if (this._useInstancing) {
          const ws = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]);
          this._spriteBuffer = new Es.c(ss, ws, !1, 2), bs = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
        } else bs = this._vertexBuffer.createVertexBuffer("offset", Gs, 2, this._vertexBufferSize, this._useInstancing);
        this._vertexBuffers.offset = bs, this.resetDrawCache()
      }
      _createIndexBuffer() {
        if (this._useInstancing) return void(this._linesIndexBufferUseInstancing = this._engine.createIndexBuffer(new Uint32Array([0, 1, 1, 3, 3, 2, 2, 0, 0, 3])));
        const ss = [],
          ws = [];
        let Gs = 0;
        for (let us = 0; us < this._capacity; us++) ss.push(Gs), ss.push(Gs + 1), ss.push(Gs + 2), ss.push(Gs), ss.push(Gs + 2), ss.push(Gs + 3), ws.push(Gs, Gs + 1, Gs + 1, Gs + 2, Gs + 2, Gs + 3, Gs + 3, Gs, Gs, Gs + 3), Gs += 4;
        this._indexBuffer = this._engine.createIndexBuffer(ss), this._linesIndexBuffer = this._engine.createIndexBuffer(ws)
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
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        if (!this.targetStopDuration && this._hasTargetStopDurationDependantGradient()) throw "Particle system started with a targetStopDuration dependant gradient (eg. startSizeGradients) but no targetStopDuration set";
        if (ss) return this.startDelay = ss, void setTimeout((() => {
          this.start(0)
        }), ss);
        if (this._started = !0, this._stopped = !1, this._actualFrame = 0, this._preStart(), this._emitRateGradients && (this._emitRateGradients.length > 0 && (this._currentEmitRateGradient = this._emitRateGradients[0], this._currentEmitRate1 = this._currentEmitRateGradient.getFactor(), this._currentEmitRate2 = this._currentEmitRate1), this._emitRateGradients.length > 1 && (this._currentEmitRate2 = this._emitRateGradients[1].getFactor())), this._startSizeGradients && (this._startSizeGradients.length > 0 && (this._currentStartSizeGradient = this._startSizeGradients[0], this._currentStartSize1 = this._currentStartSizeGradient.getFactor(), this._currentStartSize2 = this._currentStartSize1), this._startSizeGradients.length > 1 && (this._currentStartSize2 = this._startSizeGradients[1].getFactor())), this.preWarmCycles) {
          -1 !== this.emitter?.getClassName().indexOf("Mesh") && this.emitter.computeWorldMatrix(!0), this._scene?.updateTransformMatrix();
          const ss = this.noiseTexture;
          if (ss && ss.onGeneratedObservable) ss.onGeneratedObservable.addOnce((() => {
            setTimeout((() => {
              for (let ws = 0; ws < this.preWarmCycles; ws++) this.animate(!0), ss.render()
            }))
          }));
          else
            for (let ws = 0; ws < this.preWarmCycles; ws++) this.animate(!0)
        }
        this.beginAnimationOnStart && this.animations && this.animations.length > 0 && this._scene && this._scene.beginAnimation(this, this.beginAnimationFrom, this.beginAnimationTo, this.beginAnimationLoop), this.onStartedObservable.notifyObservers(this)
      }
      stop() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._stopped || (this.onStoppedObservable.notifyObservers(this), this._stopped = !0, this._postStop(ss))
      }
      _postStop(ss) {}
      reset() {
        this._stockParticles.length = 0, this._particles.length = 0
      }
      _appendParticleVertex(ss, ws, Gs, us) {
        let ns = ss * this._vertexBufferSize;
        const Es = cs.l.AP[0].iW(this._scene?.floatingOriginOffset || cs.o.ZeroReadOnly);
        if (this._vertexData[ns++] = ws.position.x + this.worldOffset.x - Es.x, this._vertexData[ns++] = ws.position.y + this.worldOffset.y - Es.y, this._vertexData[ns++] = ws.position.z + this.worldOffset.z - Es.z, this._vertexData[ns++] = ws.color.r, this._vertexData[ns++] = ws.color.g, this._vertexData[ns++] = ws.color.b, this._vertexData[ns++] = ws.color.a, this._vertexData[ns++] = ws.angle, this._vertexData[ns++] = ws.scale.x * ws.size, this._vertexData[ns++] = ws.scale.y * ws.size, this._isAnimationSheetEnabled && (this._vertexData[ns++] = ws.cellIndex), this._isBillboardBased) 8 !== this.billboardMode && 9 !== this.billboardMode || (this._vertexData[ns++] = ws.direction.x, this._vertexData[ns++] = ws.direction.y, this._vertexData[ns++] = ws.direction.z);
        else if (ws._properties.initialDirection) {
          let ss = ws._properties.initialDirection;
          this.isLocal && (cs.o.TransformNormalToRef(ss, this._emitterWorldMatrix, cs.l.AP[0]), ss = cs.l.AP[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[ns++] = ss.x, this._vertexData[ns++] = ss.y, this._vertexData[ns++] = ss.z
        } else {
          let ss = ws.direction;
          this.isLocal && (cs.o.TransformNormalToRef(ss, this._emitterWorldMatrix, cs.l.AP[0]), ss = cs.l.AP[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[ns++] = ss.x, this._vertexData[ns++] = ss.y, this._vertexData[ns++] = ss.z
        }
        this._useRampGradients && ws.remapData && (this._vertexData[ns++] = ws.remapData.x, this._vertexData[ns++] = ws.remapData.y, this._vertexData[ns++] = ws.remapData.z, this._vertexData[ns++] = ws.remapData.w), this._useInstancing || (this._isAnimationSheetEnabled && (0 === Gs ? Gs = this._epsilon : 1 === Gs && (Gs = 1 - this._epsilon), 0 === us ? us = this._epsilon : 1 === us && (us = 1 - this._epsilon)), this._vertexData[ns++] = Gs, this._vertexData[ns] = us)
      }
      _prepareParticle(ss) {}
      _createNewOnes(ss) {
        let ws;
        for (let Gs = 0; Gs < ss && this._particles.length !== this._capacity; Gs++) {
          ws = this._createParticle(), this._particles.push(ws);
          let ss = this._createQueueStart;
          for (; ss;) ss.process(ws, this), ss = ss.nextItem;
          ws._inheritParticleInfoToSubEmitters()
        }
      }
      _update(ss) {
        if (this._alive = this._particles.length > 0, this.emitter.position) {
          const ss = this.emitter;
          this._emitterWorldMatrix = ss.getWorldMatrix()
        } else {
          const ss = this.emitter;
          this._emitterWorldMatrix = cs.d.Translation(ss.x, ss.y, ss.z)
        }
        this._emitterWorldMatrix.invertToRef(this._emitterInverseWorldMatrix), this.updateFunction(this._particles), this._createNewOnes(ss)
      }
      static _GetAttributeNamesOrOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = [Es.h.PositionKind, Es.h.ColorKind, "angle", "offset", "size"];
        return ss && us.push("cellIndex"), ws || us.push("direction"), Gs && us.push("remapData"), us
      }
      static _GetEffectCreationOptions() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = ["invView", "view", "projection", "textureMask", "translationPivot", "eyePosition"];
        return (0, vs.d)(us), ss && us.push("particlesInfos"), ws && us.push("logarithmicDepthConstant"), Gs && (us.push("vFogInfos"), us.push("vFogColor")), us
      }
      fillDefines(ss, ws) {
        let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._scene && ((0, vs.o)(this, this._scene, ss), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ss.push("#define FOG")), this._isAnimationSheetEnabled && ss.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ss.push("#define LOGARITHMICDEPTH"), ws === rs.BLENDMODE_MULTIPLY && ss.push("#define BLENDMULTIPLYMODE"), this.isLocal && ss.push("#define LOCAL"), this._useRampGradients && ss.push("#define RAMPGRADIENT"), this._isBillboardBased) switch (ss.push("#define BILLBOARD"), this.billboardMode) {
          case 2:
            ss.push("#define BILLBOARDY");
            break;
          case 8:
          case 9:
            ss.push("#define BILLBOARDSTRETCHED"), 9 === this.billboardMode && ss.push("#define BILLBOARDSTRETCHED_LOCAL");
            break;
          case 7:
            ss.push("#define BILLBOARDMODE_ALL")
        }
        Gs && this._imageProcessingConfiguration && (this._imageProcessingConfiguration.prepareDefines(this._imageProcessingConfigurationDefines), ss.push(this._imageProcessingConfigurationDefines.toString()))
      }
      fillUniformsAttributesAndSamplerNames(ss, ws, Gs) {
        ws.push(...Tw._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ss.push(...Tw._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDepth, this.applyFog)), Gs.push("diffuseSampler", "rampSampler"), this._imageProcessingConfiguration && ((0, as.e)(ss, this._imageProcessingConfigurationDefines), (0, as.b)(Gs, this._imageProcessingConfigurationDefines))
      }
      _getWrapper(ss) {
        var ws;
        const Gs = this._getCustomDrawWrapper(ss);
        if (Gs?.effect) return Gs;
        const us = [];
        this.fillDefines(us, ss);
        const cs = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Es = Hw.b._PrepareStringDefines(cs, us),
          Ks = Es ? Hw.b.GetConfiguration(cs) : void 0;
        let bs = this._drawWrappers[cs];
        bs || (bs = this._drawWrappers[cs] = [], 0 === cs || this._renderPassObserver || (this._renderPassObserver = ((ws = this._engine)._onReleaseRenderPassObservable ?? (ws._onReleaseRenderPassObservable = new ns.b)).add((ss => {
          const ws = this._drawWrappers[ss];
          if (ws) {
            for (const ss of ws) ss?.dispose();
            delete this._drawWrappers[ss]
          }
        }))));
        let os = bs[ss];
        os || (os = new ps.e(this._engine), os.drawContext && (os.drawContext.useInstancing = this._useInstancing), bs[ss] = os);
        const Zs = us.join("\n");
        if (os.defines !== Zs) {
          const ss = [],
            ws = [],
            Gs = [];
          this.fillUniformsAttributesAndSamplerNames(ws, ss, Gs), Es && (ws.push("cameraInfo", "objectId", "meshBlendTag", "geometryZeroAlphaDiscard"), this.isLocal && void 0 !== Ks?.defines.PREPASS_LOCAL_POSITION_INDEX && ws.push("inverseEmitterWM", "geometryWorldOffset")), os.setEffect(this._engine.createEffect("particles", {
            attributes: ss,
            uniformsNames: ws,
            samplers: Gs,
            defines: Zs,
            shaderLanguage: this._shaderLanguage,
            multiTarget: Es,
            indexParameters: Es ? {
              buffersCount: Ks?._mrtCount ?? 0
            } : void 0
          }, this._engine), Zs)
        }
        return os
      }
      _bindGeometryRendering(ss) {
        const ws = this._engine._features.supportRenderPasses ? this._engine.currentRenderPassId : 0,
          Gs = Hw.b.GetConfiguration(ws);
        if (!Gs?._defines) return;
        ss.setFloat("objectId", 0), ss.setInt("meshBlendTag", 0);
        const us = this._scene?.activeCamera;
        if (ss.setFloat2("cameraInfo", us?.minZ ?? 0, us?.maxZ ?? 1), this.isLocal && void 0 !== Gs.defines.PREPASS_LOCAL_POSITION_INDEX) {
          ss.setMatrix("inverseEmitterWM", this._emitterInverseWorldMatrix);
          const ws = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || cs.o.ZeroReadOnly, cs.l.AP[0]);
          ss.setVector3("geometryWorldOffset", ws)
        }
      }
      animate() {
        let ss, ws = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._started && !this.paused) {
          if (!ws && this._scene) {
            if (!this.isReady()) return;
            if (this._currentRenderId === this._scene.getFrameId()) return;
            this._currentRenderId = this._scene.getFrameId()
          }
          if (this._scaledUpdateSpeed = this.updateSpeed * (ws ? this.preWarmStepOffset : this._scene?.getAnimationRatio() || 1), this.manualEmitCount > -1) ss = this.manualEmitCount, this._newPartsExcess = 0, this.manualEmitCount = 0;
          else {
            const ws = this._calculateEmitRate();
            ss = ws * this._scaledUpdateSpeed | 0, this._newPartsExcess += ws * this._scaledUpdateSpeed - ss
          }
          if (this._newPartsExcess > 1 && (ss += this._newPartsExcess | 0, this._newPartsExcess -= this._newPartsExcess | 0), this._alive = !1, this._stopped ? ss = 0 : (this._actualFrame += this._scaledUpdateSpeed, this.targetStopDuration && this._actualFrame >= this.targetStopDuration && this.stop()), this._update(ss), this._stopped && (this._alive || (this._started = !1, this.onAnimationEnd && this.onAnimationEnd(), this.disposeOnStop && this._scene && this._scene._toBeDisposed.push(this))), !ws) {
            let ss = 0;
            for (let ws = 0; ws < this._particles.length; ws++) {
              const Gs = this._particles[ws];
              this._appendParticleVertices(ss, Gs), ss += this._useInstancing ? 1 : 4
            }
            if (this._vertexBuffer)
              if (this._useFixedCapacityForSnapshot) {
                const ss = this._vertexBufferSize * (this._useInstancing ? 1 : 4),
                  ws = this._particles.length;
                ws < this._fixedCapacityHighWaterMark && this._vertexData.fill(0, ws * ss, this._fixedCapacityHighWaterMark * ss), this._fixedCapacityHighWaterMark = ws, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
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
        const ss = this._vertexBufferSize * (this._useInstancing ? 1 : 4);
        this._vertexData.fill(0, 0, this._fixedCapacityHighWaterMark * ss), this._fixedCapacityHighWaterMark = 0, this._vertexBuffer.updateDirectly(this._vertexData, 0, this._capacity)
      }
      _calculateEmitRate() {
        let ss = this.emitRate;
        if (this._emitRateGradients && this._emitRateGradients.length > 0 && this.targetStopDuration) {
          const ws = this._actualFrame / this.targetStopDuration;
          us.n.GetCurrentGradient(ws, this._emitRateGradients, ((ws, Gs, us) => {
            ws !== this._currentEmitRateGradient && (this._currentEmitRate1 = this._currentEmitRate2, this._currentEmitRate2 = Gs.getFactor(), this._currentEmitRateGradient = ws), ss = (0, xs.Lerp)(this._currentEmitRate1, this._currentEmitRate2, us)
          }))
        }
        return ss
      }
      _appendParticleVertices(ss, ws) {
        this._appendParticleVertex(ss++, ws, 0, 0), this._useInstancing || (this._appendParticleVertex(ss++, ws, 1, 0), this._appendParticleVertex(ss++, ws, 1, 1), this._appendParticleVertex(ss, ws, 0, 1))
      }
      rebuild() {
        this._engine.getCaps().vertexArrayObject && (this._vertexArrayObject = null), this._createIndexBuffer(), this._spriteBuffer?._rebuild(), this._createVertexBuffers(), this.resetDrawCache()
      }
      async _initShaderSourceAsync() {
        this._engine.isWebGPU && !Tw.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Gs.e(712).then((() => Gs(68282))), Gs.e(706).then((() => Gs(68291)))])) : await Promise.all([Gs.e(695).then((() => Gs(68293))), Promise.all([Gs.e(688), Gs.e(722)]).then((() => Gs(68299)))]), this._shadersLoaded = !0
      }
      isReady() {
        if (!this._shadersLoaded) return !1;
        if (!this.emitter || this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady() || !this.particleTexture || !this.particleTexture.isReady()) return !1;
        if (this.blendMode !== rs.BLENDMODE_MULTIPLYADD) {
          if (!this._getWrapper(this.blendMode).effect.isReady()) return !1
        } else {
          if (!this._getWrapper(rs.BLENDMODE_MULTIPLY).effect.isReady()) return !1;
          if (!this._getWrapper(rs.BLENDMODE_ADD).effect.isReady()) return !1
        }
        return !0
      }
      _render(ss) {
        const ws = this._getWrapper(ss),
          Gs = ws.effect,
          us = this._engine;
        us.enableEffect(ws);
        const ns = this.defaultViewMatrix ?? this._scene.getViewMatrix();
        Gs.setTexture("diffuseSampler", this.particleTexture), Gs.setMatrix("view", ns);
        const Es = this.defaultProjectionMatrix ?? this._scene.getProjectionMatrix();
        if (Gs.setMatrix("projection", Es), this._isAnimationSheetEnabled && this.particleTexture) {
          const ss = this.particleTexture.getBaseSize();
          Gs.setFloat3("particlesInfos", this.spriteCellWidth / ss.width, this.spriteCellHeight / ss.height, this.spriteCellWidth / ss.width)
        }
        if (Gs.setVector2("translationPivot", this.translationPivot), Gs.setFloat4("textureMask", this.textureMask.r, this.textureMask.g, this.textureMask.b, this.textureMask.a), this._isBillboardBased && this._scene) {
          const ss = this._scene.activeCamera;
          Gs.setVector3("eyePosition", ss.globalPosition)
        }
        this._rampGradientsTexture && (this._rampGradients && this._rampGradients.length || (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), Gs.setTexture("rampSampler", this._rampGradientsTexture));
        const Ks = Gs.defines;
        this._scene && ((0, vs.h)(Gs, this, this._scene), this.applyFog && (0, Ys.h)(this._scene, void 0, Gs)), Ks.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (ns.invertToRef(cs.l.Matrix[0]), Gs.setMatrix("invView", cs.l.Matrix[0])), Gs._multiTarget && this._bindGeometryRendering(Gs), void 0 !== this._vertexArrayObject ? this._scene?.forceWireframe ? us.bindBuffers(this._vertexBuffers, this._linesIndexBufferUseInstancing, Gs) : (this._vertexArrayObject || (this._vertexArrayObject = this._engine.recordVertexArrayObject(this._vertexBuffers, this._indexBuffer, Gs)), this._engine.bindVertexArrayObject(this._vertexArrayObject, this._indexBuffer)) : this._indexBuffer ? us.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBuffer : this._indexBuffer, Gs) : us.bindBuffers(this._vertexBuffers, this._scene?.forceWireframe ? this._linesIndexBufferUseInstancing : null, Gs), this.useLogarithmicDepth && this._scene && (0, Ys.o)(Ks, Gs, this._scene), this._imageProcessingConfiguration && !this._imageProcessingConfiguration.applyByPostProcess && this._imageProcessingConfiguration.bind(Gs), this._setEngineBasedOnBlendMode(ss), Gs._multiTarget && Hw.b._BindZeroAlphaDiscard(us, Gs);
        let bs = !1;
        try {
          Hw.b._BindAttachmentsForEffect(us, Gs) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Gs), this._useInstancing ? this._scene?.forceWireframe ? us.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : us.drawArraysType(7, 0, 4, this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length) : this._scene?.forceWireframe ? us.drawElementsType(1, 0, 10 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)) : us.drawElementsType(0, 0, 6 * (this._useFixedCapacityForSnapshot ? this._capacity : this._particles.length)), bs = !0)
        } finally {
          Hw.b._RestoreAttachments(us)
        }
        return bs ? this._particles.length : 0
      }
      render() {
        if (!this.isReady() || !this._particles.length && !this._useFixedCapacityForSnapshot) return 0;
        const ss = this._engine;
        let ws;
        return ss.setState && (ss.setState(!1), this.forceDepthWrite && ss.setDepthWrite(!0)), ws = this.blendMode === rs.BLENDMODE_MULTIPLYADD ? this._render(rs.BLENDMODE_MULTIPLY) + this._render(rs.BLENDMODE_ADD) : this._render(this.blendMode), this._engine.unbindInstanceAttributes(), this._engine.setAlphaMode(0), ws
      }
      _onDispose() {}
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this._engine._onReleaseRenderPassObservable?.remove(this._renderPassObserver), this._renderPassObserver = null, this.resetDrawCache(), this._vertexBuffer && (this._vertexBuffer.dispose(), this._vertexBuffer = null), this._spriteBuffer && (this._spriteBuffer.dispose(), this._spriteBuffer = null), this._indexBuffer && (this._engine._releaseBuffer(this._indexBuffer), this._indexBuffer = null), this._linesIndexBuffer && (this._engine._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null), this._linesIndexBufferUseInstancing && (this._engine._releaseBuffer(this._linesIndexBufferUseInstancing), this._linesIndexBufferUseInstancing = null), this._vertexArrayObject && (this._engine.releaseVertexArrayObject(this._vertexArrayObject), this._vertexArrayObject = null), ss && this.particleTexture && (this.particleTexture.dispose(), this.particleTexture = null), ss && this.noiseTexture && (this.noiseTexture.dispose(), this.noiseTexture = null), this._rampGradientsTexture && (this._rampGradientsTexture.dispose(), this._rampGradientsTexture = null), this._onDispose(ws, Gs), this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.clear(), this._scene) {
          const ss = this._scene.xI.indexOf(this);
          ss > -1 && this._scene.xI.splice(ss, 1), this._scene._activeParticleSystems.dispose()
        }
        this.VY.notifyObservers(this), this.VY.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
      }
    }
    Tw.ForceGLSL = !1;
    var hw, Sw = Gs(41135);
    ! function(ss) {
      ss[ss.ATTACHED = 0] = "ATTACHED", ss[ss.END = 1] = "END"
    }(hw || (hw = {}));
    class tw {
      constructor(ss) {
        if (this.particleSystem = ss, this.type = 1, this.inheritDirection = !1, this.inheritedVelocityAmount = 0, !ss.emitter || !ss.emitter.dispose) {
          const ws = (0, Sw.b)("BABYLON.AbstractMesh");
          ss.emitter = new ws("SubemitterSystemEmitter", ss.RY()), ss._disposeEmitterOnDispose = !0
        }
      }
      clone() {
        let ss = this.particleSystem.emitter;
        if (ss) {
          if (ss instanceof cs.o) ss = ss.clone();
          else if (-1 !== ss.getClassName().indexOf("Mesh")) {
            ss = new((0, Sw.b)("BABYLON.Mesh"))("", ss.RY()), ss.isVisible = !1
          }
        } else ss = new cs.o;
        const ws = new tw(this.particleSystem.clone(this.particleSystem.name, ss));
        return ws.particleSystem.name += "Clone", ws.type = this.type, ws.inheritDirection = this.inheritDirection, ws.inheritedVelocityAmount = this.inheritedVelocityAmount, ws.particleSystem._disposeEmitterOnDispose = !0, ws.particleSystem.disposeOnStop = !0, ws
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = {};
        return ws.type = this.type, ws.inheritDirection = this.inheritDirection, ws.inheritedVelocityAmount = this.inheritedVelocityAmount, ws.particleSystem = this.particleSystem.serialize(ss), ws
      }
      static _ParseParticleSystem(ss, ws, Gs) {
        throw (0, ts.n)("ParseParticle")
      }
      static Parse(ss, ws, Gs) {
        const us = ss.particleSystem,
          ns = new tw(tw._ParseParticleSystem(us, ws, Gs, !0));
        return ns.type = ss.type, ns.inheritDirection = ss.inheritDirection, ns.inheritedVelocityAmount = ss.inheritedVelocityAmount, ns.particleSystem._isSubEmitter = !0, ns
      }
      dispose() {
        this.particleSystem.dispose()
      }
    }
    var Rw = Gs(44402),
      Ww = Gs(44535);
    const Vw = () => {};
    class Lw {
      constructor() {
        this.particlePositionGenerator = Vw, this.particleDestinationGenerator = Vw, this.particleDirectionGenerator = Vw
      }
      startDirectionFunction(ss, ws, Gs, us) {
        const ns = cs.l.AP[0];
        if (this.particleDirectionGenerator && this.particleDirectionGenerator !== Vw) this.particleDirectionGenerator(-1, Gs, ns);
        else if (this.particleDestinationGenerator && this.particleDestinationGenerator !== Vw) {
          this.particleDestinationGenerator(-1, Gs, ns);
          const ss = cs.l.AP[1];
          ns.subtractToRef(Gs.position, ss), ss.scaleToRef(1 / Gs.lifeTime, ns)
        } else ns.set(0, 0, 0);
        us ? ws.iW(ns) : cs.o.TransformNormalToRef(ns, ss, ws)
      }
      startPositionFunction(ss, ws, Gs, us) {
        const ns = cs.l.AP[0];
        this.particlePositionGenerator && this.particlePositionGenerator !== Vw ? this.particlePositionGenerator(-1, Gs, ns) : ns.set(0, 0, 0), us ? ws.iW(ns) : cs.o.TransformCoordinatesToRef(ns, ss, ws)
      }
      clone() {
        const ss = new Lw;
        return Ps.b.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {}
      buildUniformLayout(ss) {}
      getEffectDefines() {
        return "#define CUSTOMEMITTER"
      }
      getClassName() {
        return "CustomParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.particlePositionGenerator = this.particlePositionGenerator, ss.particleDestinationGenerator = this.particleDestinationGenerator, ss
      }
      parse(ss) {
        ss.particlePositionGenerator && (this.particlePositionGenerator = ss.particlePositionGenerator), ss.particleDestinationGenerator && (this.particleDestinationGenerator = ss.particleDestinationGenerator)
      }
    }
    const pw = cs.o.Zero(),
      vw = cs.o.Zero(),
      Yw = cs.o.Zero();
    class aw {
      constructor() {
        this.strength = 0, this.position = cs.o.Zero()
      }
      _processParticle(ss, ws) {
        this.position.subtractToRef(ss.position, pw);
        const Gs = pw.lengthSquared() + 1;
        pw.normalize().scaleToRef(this.strength / Gs, vw), vw.scaleToRef(ws._tempScaledUpdateSpeed, Yw), ss.direction.addInPlace(Yw)
      }
      serialize() {
        return {
          position: this.position.MJs(),
          strength: this.strength
        }
      }
    }
    const fw = ["level", "hasAlpha", "getAlphaFromRGB", "gammaSpace", "coordinatesIndex", "coordinatesMode", "wrapU", "wrapV", "wrapR", "anisotropicFilteringLevel", "uOffset", "vOffset", "uScale", "vScale", "uAng", "vAng", "wAng", "uRotationCenter", "vRotationCenter", "wRotationCenter"];
    class Nw extends Tw {
      constructor() {
        super(...arguments), this._disposeEmitterOnDispose = !1, this.doNotSerialize = !1, this.canStart = () => !0, this._flowMap = null, this._flowMapUpdate = null, this._source = null, this._blockReference = 0, this.flowMapStrength = 1, this._attractorUpdate = null, this.metadata = null, this._emitFromParticle = ss => {
          if (!this._subEmitters || 0 === this._subEmitters.length) return;
          const ws = Math.floor(Math.random() * this._subEmitters.length);
          for (const Gs of this._subEmitters[ws])
            if (1 === Gs.type) {
              const ws = Gs.clone();
              ss._inheritParticleInfoToSubEmitter(ws), ws.particleSystem._rootParticleSystem = this, this.activeSubSystems.push(ws.particleSystem), ws.particleSystem.start()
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
      set flowMap(ss) {
        this._flowMap !== ss && (this._flowMap = ss, this._flowMapUpdate && (Bw(this._flowMapUpdate), this._flowMapUpdate = null), ss && (this._flowMapUpdate = {
          process: ss => {
            const ws = this.RY()?.getTransformMatrix();
            this._flowMap._processParticle(ss, this.flowMapStrength * this._tempScaledUpdateSpeed, ws)
          },
          previousItem: null,
          nextItem: null
        }, ew(this._flowMapUpdate, this._directionProcessing)))
      }
      addAttractor(ss) {
        super.addAttractor(ss), 1 === this._attractors.length && (this._attractorUpdate = {
          process: ss => {
            for (const ws of this._attractors) ws._processParticle(ss, this)
          },
          previousItem: null,
          nextItem: null
        }, ew(this._attractorUpdate, this._directionProcessing))
      }
      removeAttractor(ss) {
        super.removeAttractor(ss), 0 === this._attractors.length && this._attractorUpdate && Bw(this._attractorUpdate)
      }
      start() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.startDelay;
        this.canStart() && super.start(ss)
      }
      _prepareSubEmitterInternalArray() {
        if (this._subEmitters = new Array, this.subEmitters)
          for (const ss of this.subEmitters) ss instanceof Nw ? this._subEmitters.push([new tw(ss)]) : ss instanceof tw ? this._subEmitters.push([ss]) : ss instanceof Array && this._subEmitters.push(ss)
      }
      _stopSubEmitters() {
        if (this.activeSubSystems) {
          for (const ss of this.activeSubSystems) ss.stop(!0);
          this.activeSubSystems = []
        }
      }
      _removeFromRoot() {
        if (!this._rootParticleSystem) return;
        const ss = this._rootParticleSystem.activeSubSystems.indexOf(this); - 1 !== ss && this._rootParticleSystem.activeSubSystems.splice(ss, 1), this._rootParticleSystem = null
      }
      _preStart() {
        this._prepareSubEmitterInternalArray(), this._subEmitters && 0 != this._subEmitters.length && (this.activeSubSystems = [])
      }
      _postStop(ss) {
        ss && this._stopSubEmitters()
      }
      _prepareParticle(ss) {
        if (this._subEmitters && this._subEmitters.length > 0) {
          const ws = this._subEmitters[Math.floor(Math.random() * this._subEmitters.length)];
          ss._properties.attachedSubEmitters = [];
          for (const Gs of ws)
            if (0 === Gs.type) {
              const ws = Gs.clone();
              ss._properties.attachedSubEmitters.push(ws), ws.particleSystem.start()
            }
        }
      }
      _onDispose() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._removeFromRoot(), this.subEmitters && !this._subEmitters && this._prepareSubEmitterInternalArray(), ss && this.particles)
          for (const Gs of this.particles)
            if (Gs._properties.attachedSubEmitters)
              for (let ss = Gs._properties.attachedSubEmitters.length - 1; ss >= 0; ss -= 1) Gs._properties.attachedSubEmitters[ss].dispose();
        if (ws && this.activeSubSystems)
          for (let Gs = this.activeSubSystems.length - 1; Gs >= 0; Gs -= 1) this.activeSubSystems[Gs].dispose();
        if (this._subEmitters && this._subEmitters.length) {
          for (let ss = 0; ss < this._subEmitters.length; ss++)
            for (const ws of this._subEmitters[ss]) ws.dispose();
          this._subEmitters = [], this.subEmitters = []
        }
        this._disposeEmitterOnDispose && this.emitter && this.emitter.dispose && this.emitter.dispose(!0)
      }
      static _Parse(ss, ws, Gs, us) {
        let ns;
        ns = Gs instanceof Rw.c ? null : Gs;
        const Es = (0, Sw.b)("BABYLON.Texture");
        if (Es && ns)
          if (ss.texture) ws.particleTexture = Es.Parse(ss.texture, ns, us);
          else if (ss.textureName) {
          const Gs = ss.textureSettings;
          if (ws.particleTexture = new Es(us + ss.textureName, ns, !1, void 0 === ss.invertY || ss.invertY, Gs ? Gs.samplingMode : void 0), ws.particleTexture.name = ss.textureName, Gs) {
            const ss = ws.particleTexture;
            for (const ws of fw) void 0 !== Gs[ws] && (ss[ws] = Gs[ws])
          }
        }
        if (ss.emitterId || 0 === ss.emitterId || void 0 !== ss.emitter ? (ss.emitterId || 0 === ss.emitterId) && ns ? (ws.emitter = ns.getLastMeshById(ss.emitterId), ws.emitter || (ws.emitter = cs.o.Zero())) : ws.emitter = cs.o.FromArray(ss.emitter) : ws.emitter = cs.o.Zero(), ws.isLocal = !!ss.isLocal, void 0 !== ss.renderingGroupId && (ws.renderingGroupId = ss.renderingGroupId), void 0 !== ss.isBillboardBased && (ws.isBillboardBased = ss.isBillboardBased), void 0 !== ss.billboardMode && (ws.billboardMode = ss.billboardMode), void 0 !== ss.useLogarithmicDepth && (ws.useLogarithmicDepth = ss.useLogarithmicDepth), ss.animations) {
          for (let Gs = 0; Gs < ss.animations.length; Gs++) {
            const us = ss.animations[Gs],
              ns = (0, Sw.b)("BABYLON.Animation");
            ns && ws.animations.push(ns.Parse(us))
          }
          ws.beginAnimationOnStart = ss.beginAnimationOnStart, ws.beginAnimationFrom = ss.beginAnimationFrom, ws.beginAnimationTo = ss.beginAnimationTo, ws.beginAnimationLoop = ss.beginAnimationLoop
        }
        if (ss.autoAnimate && ns && ns.beginAnimation(ws, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), ws.startDelay = 0 | ss.startDelay, ws.minAngularSpeed = ss.minAngularSpeed, ws.maxAngularSpeed = ss.maxAngularSpeed, ws.minSize = ss.minSize, ws.maxSize = ss.maxSize, ss.minScaleX && (ws.minScaleX = ss.minScaleX, ws.maxScaleX = ss.maxScaleX, ws.minScaleY = ss.minScaleY, ws.maxScaleY = ss.maxScaleY), void 0 !== ss.preWarmCycles && (ws.preWarmCycles = ss.preWarmCycles, ws.preWarmStepOffset = ss.preWarmStepOffset), void 0 !== ss.minInitialRotation && (ws.minInitialRotation = ss.minInitialRotation, ws.maxInitialRotation = ss.maxInitialRotation), ws.minLifeTime = ss.minLifeTime, ws.maxLifeTime = ss.maxLifeTime, ws.minEmitPower = ss.minEmitPower, ws.maxEmitPower = ss.maxEmitPower, ws.emitRate = ss.emitRate, ws.gravity = cs.o.FromArray(ss.gravity), ss.noiseStrength && (ws.noiseStrength = cs.o.FromArray(ss.noiseStrength)), ws.color1 = Zs.e.FromArray(ss.color1), ws.color2 = Zs.e.FromArray(ss.color2), ws.colorDead = Zs.e.FromArray(ss.colorDead), ws.updateSpeed = ss.updateSpeed, ws.targetStopDuration = ss.targetStopDuration, ws.blendMode = ss.blendMode, ss.colorGradients)
          for (const cs of ss.colorGradients) ws.addColorGradient(cs.gradient, Zs.e.FromArray(cs.color1), cs.color2 ? Zs.e.FromArray(cs.color2) : void 0);
        if (ss.rampGradients) {
          for (const Gs of ss.rampGradients) ws.addRampGradient(Gs.gradient, Zs.d.FromArray(Gs.color));
          ws.useRampGradients = ss.useRampGradients
        }
        if (ss.colorRemapGradients)
          for (const cs of ss.colorRemapGradients) ws.addColorRemapGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.alphaRemapGradients)
          for (const cs of ss.alphaRemapGradients) ws.addAlphaRemapGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.sizeGradients)
          for (const cs of ss.sizeGradients) ws.addSizeGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.angularSpeedGradients)
          for (const cs of ss.angularSpeedGradients) ws.addAngularSpeedGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.velocityGradients)
          for (const cs of ss.velocityGradients) ws.addVelocityGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.dragGradients)
          for (const cs of ss.dragGradients) ws.addDragGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.emitRateGradients)
          for (const cs of ss.emitRateGradients) ws.addEmitRateGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.startSizeGradients)
          for (const cs of ss.startSizeGradients) ws.addStartSizeGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.lifeTimeGradients)
          for (const cs of ss.lifeTimeGradients) ws.addLifeTimeGradient(cs.gradient, void 0 !== cs.factor1 ? cs.factor1 : cs.factor, cs.factor2);
        if (ss.limitVelocityGradients) {
          for (const Gs of ss.limitVelocityGradients) ws.addLimitVelocityGradient(Gs.gradient, void 0 !== Gs.factor1 ? Gs.factor1 : Gs.factor, Gs.factor2);
          ws.limitVelocityDamping = ss.limitVelocityDamping
        }
        if (ss.noiseTexture && ns) {
          const Gs = (0, Sw.b)("BABYLON.ProceduralTexture");
          ws.noiseTexture = Gs.Parse(ss.noiseTexture, ns, us)
        }
        let Ks;
        if (ss.particleEmitterType) {
          switch (ss.particleEmitterType.type) {
            case "SphereParticleEmitter":
              Ks = new Qs;
              break;
            case "SphereDirectedParticleEmitter":
              Ks = new Ms;
              break;
            case "ConeEmitter":
            case "ConeParticleEmitter":
              Ks = new Cs;
              break;
            case "ConeDirectedParticleEmitter":
              Ks = new ms;
              break;
            case "CylinderParticleEmitter":
              Ks = new ls.i;
              break;
            case "CylinderDirectedParticleEmitter":
              Ks = new ls.e;
              break;
            case "HemisphericParticleEmitter":
              Ks = new ks;
              break;
            case "PointParticleEmitter":
              Ks = new qs;
              break;
            case "MeshParticleEmitter":
              Ks = new gs;
              break;
            case "CustomParticleEmitter":
              Ks = new Lw;
              break;
            default:
              Ks = new Us.b
          }
          Ks.parse(ss.particleEmitterType, ns)
        } else Ks = new Us.b, Ks.parse(ss, ns);
        ws.particleEmitterType = Ks, ws.startSpriteCellID = ss.startSpriteCellID, ws.endSpriteCellID = ss.endSpriteCellID, ws.spriteCellLoop = ss.spriteCellLoop ?? !0, ws.spriteCellWidth = ss.spriteCellWidth, ws.spriteCellHeight = ss.spriteCellHeight, ws.spriteCellChangeSpeed = ss.spriteCellChangeSpeed, ws.spriteRandomStartCell = ss.spriteRandomStartCell, ws.disposeOnStop = ss.disposeOnStop ?? !1, ws.manualEmitCount = ss.manualEmitCount ?? -1
      }
      static Parse(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          ns = arguments.length > 4 ? arguments[4] : void 0;
        const Es = ss.name;
        let Ks, bs, os = null,
          Us = null;
        if (ws instanceof Rw.c ? Ks = ws : (bs = ws, Ks = bs.NP()), ss.customShader && (0, ts.c)(Ks.createEffectForParticles)) {
          Us = ss.customShader;
          const ws = Us.shaderOptions.defines.length > 0 ? Us.shaderOptions.defines.join("\n") : "";
          os = Ks.createEffectForParticles(Us.shaderPath.fragmentElement, Us.shaderOptions.uniforms, Us.shaderOptions.samplers, ws)
        }
        const Ps = new Nw(Es, ns || ss.capacity, ws, os, ss.isAnimationSheetEnabled);
        if (Ps.customShader = Us, Ps._rootUrl = Gs, ss.id && (Ps.id = ss.id), ss.subEmitters) {
          Ps.subEmitters = [];
          for (const us of ss.subEmitters) {
            const ss = [];
            for (const ns of us) ss.push(tw.Parse(ns, ws, Gs));
            Ps.subEmitters.push(ss)
          }
        }
        if (ss.attractors)
          for (const Zs of ss.attractors) {
            const ss = new aw;
            ss.position = cs.o.FromArray(Zs.position), ss.strength = Zs.strength, Ps.addAttractor(ss)
          }
        return Nw._Parse(ss, Ps, ws, Gs), ss.textureMask && (Ps.textureMask = Zs.e.FromArray(ss.textureMask)), ss.worldOffset && (Ps.worldOffset = cs.o.FromArray(ss.worldOffset)), ss.preventAutoStart && (Ps.preventAutoStart = ss.preventAutoStart), ss.metadata && (Ps.metadata = ss.metadata), us || Ps.preventAutoStart || Ps.start(), Ps
      }
      serialize() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ws = {};
        if (Nw._Serialize(ws, this, ss), ws.textureMask = this.textureMask.MJs(), ws.customShader = this.customShader, ws.preventAutoStart = this.preventAutoStart, ws.worldOffset = this.worldOffset.MJs(), this.metadata && (ws.metadata = this.metadata), this.subEmitters) {
          ws.subEmitters = [], this._subEmitters || this._prepareSubEmitterInternalArray();
          for (const Gs of this._subEmitters) {
            const us = [];
            for (const ws of Gs) ws.particleSystem.doNotSerialize || us.push(ws.serialize(ss));
            ws.subEmitters.push(us)
          }
        }
        if (this._attractors && this._attractors.length) {
          ws.attractors = [];
          for (const ss of this._attractors) ws.attractors.push(ss.serialize())
        }
        return ws
      }
      static _Serialize(ss, ws, Gs) {
        if (ss.name = ws.name, ss.id = ws.id, ss.capacity = ws.getCapacity(), ss.disposeOnStop = ws.disposeOnStop, ss.manualEmitCount = ws.manualEmitCount, ws.emitter.position) {
          const Gs = ws.emitter;
          ss.emitterId = Gs.id
        } else {
          const Gs = ws.emitter;
          ss.emitter = Gs.MJs()
        }
        if (ws.particleEmitterType && (ss.particleEmitterType = ws.particleEmitterType.serialize()), ws.particleTexture)
          if (Gs) ss.texture = ws.particleTexture.serialize();
          else {
            const Gs = ws.particleTexture;
            ss.textureName = ws.particleTexture.name, ss.invertY = !!Gs._invertY;
            const us = {};
            for (const ss of fw) us[ss] = Gs[ss];
            us.samplingMode = Gs.samplingMode, ss.textureSettings = us
          } ss.isLocal = ws.isLocal, Ww.b.AppendSerializedAnimations(ws, ss), ss.beginAnimationOnStart = ws.beginAnimationOnStart, ss.beginAnimationFrom = ws.beginAnimationFrom, ss.beginAnimationTo = ws.beginAnimationTo, ss.beginAnimationLoop = ws.beginAnimationLoop, ss.startDelay = ws.startDelay, ss.renderingGroupId = ws.renderingGroupId, ss.isBillboardBased = ws.isBillboardBased, ss.billboardMode = ws.billboardMode, ss.minAngularSpeed = ws.minAngularSpeed, ss.maxAngularSpeed = ws.maxAngularSpeed, ss.minSize = ws.minSize, ss.maxSize = ws.maxSize, ss.minScaleX = ws.minScaleX, ss.maxScaleX = ws.maxScaleX, ss.minScaleY = ws.minScaleY, ss.maxScaleY = ws.maxScaleY, ss.minEmitPower = ws.minEmitPower, ss.maxEmitPower = ws.maxEmitPower, ss.minLifeTime = ws.minLifeTime, ss.maxLifeTime = ws.maxLifeTime, ss.emitRate = ws.emitRate, ss.gravity = ws.gravity.MJs(), ss.noiseStrength = ws.noiseStrength.MJs(), ss.color1 = ws.color1.MJs(), ss.color2 = ws.color2.MJs(), ss.colorDead = ws.colorDead.MJs(), ss.updateSpeed = ws.updateSpeed, ss.targetStopDuration = ws.targetStopDuration, ss.blendMode = ws.blendMode, ss.preWarmCycles = ws.preWarmCycles, ss.preWarmStepOffset = ws.preWarmStepOffset, ss.minInitialRotation = ws.minInitialRotation, ss.maxInitialRotation = ws.maxInitialRotation, ss.startSpriteCellID = ws.startSpriteCellID, ss.spriteCellLoop = ws.spriteCellLoop, ss.endSpriteCellID = ws.endSpriteCellID, ss.spriteCellChangeSpeed = ws.spriteCellChangeSpeed, ss.spriteCellWidth = ws.spriteCellWidth, ss.spriteCellHeight = ws.spriteCellHeight, ss.spriteRandomStartCell = ws.spriteRandomStartCell, ss.isAnimationSheetEnabled = ws.isAnimationSheetEnabled, ss.useLogarithmicDepth = ws.useLogarithmicDepth;
        const us = ws.getColorGradients();
        if (us) {
          ss.colorGradients = [];
          for (const ws of us) {
            const Gs = {
              gradient: ws.gradient,
              color1: ws.color1.MJs()
            };
            ws.color2 ? Gs.color2 = ws.color2.MJs() : Gs.color2 = ws.color1.MJs(), ss.colorGradients.push(Gs)
          }
        }
        const ns = ws.getRampGradients();
        if (ns) {
          ss.rampGradients = [];
          for (const ws of ns) {
            const Gs = {
              gradient: ws.gradient,
              color: ws.color.MJs()
            };
            ss.rampGradients.push(Gs)
          }
          ss.useRampGradients = ws.useRampGradients
        }
        const cs = ws.getColorRemapGradients();
        if (cs) {
          ss.colorRemapGradients = [];
          for (const ws of cs) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.colorRemapGradients.push(Gs)
          }
        }
        const Es = ws.getAlphaRemapGradients();
        if (Es) {
          ss.alphaRemapGradients = [];
          for (const ws of Es) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.alphaRemapGradients.push(Gs)
          }
        }
        const Ks = ws.getSizeGradients();
        if (Ks) {
          ss.sizeGradients = [];
          for (const ws of Ks) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.sizeGradients.push(Gs)
          }
        }
        const bs = ws.getAngularSpeedGradients();
        if (bs) {
          ss.angularSpeedGradients = [];
          for (const ws of bs) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.angularSpeedGradients.push(Gs)
          }
        }
        const os = ws.getVelocityGradients();
        if (os) {
          ss.velocityGradients = [];
          for (const ws of os) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.velocityGradients.push(Gs)
          }
        }
        const Zs = ws.getDragGradients();
        if (Zs) {
          ss.dragGradients = [];
          for (const ws of Zs) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.dragGradients.push(Gs)
          }
        }
        const Us = ws.getEmitRateGradients();
        if (Us) {
          ss.emitRateGradients = [];
          for (const ws of Us) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.emitRateGradients.push(Gs)
          }
        }
        const Ps = ws.getStartSizeGradients();
        if (Ps) {
          ss.startSizeGradients = [];
          for (const ws of Ps) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.startSizeGradients.push(Gs)
          }
        }
        const xs = ws.getLifeTimeGradients();
        if (xs) {
          ss.lifeTimeGradients = [];
          for (const ws of xs) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.lifeTimeGradients.push(Gs)
          }
        }
        const qs = ws.getLimitVelocityGradients();
        if (qs) {
          ss.limitVelocityGradients = [];
          for (const ws of qs) {
            const Gs = {
              gradient: ws.gradient,
              factor1: ws.factor1
            };
            void 0 !== ws.factor2 ? Gs.factor2 = ws.factor2 : Gs.factor2 = ws.factor1, ss.limitVelocityGradients.push(Gs)
          }
          ss.limitVelocityDamping = ws.limitVelocityDamping
        }
        ws.noiseTexture && (ss.noiseTexture = ws.noiseTexture.serialize())
      }
      clone(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = {
          ...this._customWrappers
        };
        let ns = null;
        const cs = this._engine;
        if ((0, ts.c)(cs.createEffectForParticles) && null != this.customShader) {
          ns = this.customShader;
          const ss = ns.shaderOptions.defines.length > 0 ? ns.shaderOptions.defines.join("\n") : "",
            ws = cs.createEffectForParticles(ns.shaderPath.fragmentElement, ns.shaderOptions.uniforms, ns.shaderOptions.samplers, ss);
          us[0] ? us[0].effect = ws : this.setCustomEffect(ws, 0)
        }
        const Es = this.serialize(Gs),
          Ks = !1 === Gs && this.particleTexture ? this.particleTexture.clone() : null;
        Ks && (Es.textureName = void 0);
        const bs = Nw.Parse(Es, this._scene || this._engine, this._rootUrl);
        return bs.name = ss, bs.customShader = ns, bs._customWrappers = us, Ks && (bs.particleTexture = Ks), void 0 === ws && (ws = this.emitter), this.noiseTexture && (bs.noiseTexture = this.noiseTexture.clone()), bs.emitter = ws, this.preventAutoStart || bs.start(), bs
      }
    }
    Nw.BILLBOARDMODE_Y = 2, Nw.BILLBOARDMODE_ALL = 7, Nw.BILLBOARDMODE_STRETCHED = 8, Nw.BILLBOARDMODE_STRETCHED_LOCAL = 9;
    let Xw = !1;
    Xw || (Xw = !0, tw._ParseParticleSystem = Nw.Parse)
  },
  57531: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      SkyMaterial: () => Cs,
      _MaxColorValueForRenderTarget: () => ls
    });
    var us = Gs(44511),
      ns = Gs(44513),
      cs = Gs(44535),
      Es = Gs(41090),
      Ks = Gs(44789),
      bs = Gs(44852),
      os = Gs(57476),
      Zs = Gs(45599),
      Us = Gs(44588),
      Ps = Gs(41135),
      xs = Gs(44880),
      qs = Gs(44854),
      ks = Gs(44839),
      Qs = Gs(44832);
    class Ms extends Ks.d {
      constructor() {
        super(), this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.VERTEXCOLOR = !1, this.VERTEXALPHA = !1, this.IMAGEPROCESSINGPOSTPROCESS = !1, this.SKIPFINALCOLORCLAMP = !1, this.DITHER = !1, this.LOGARITHMICDEPTH = !1, this.SKY_RAW_HDR_OUTPUT = !1, this.rebuild()
      }
    }

    function ls(ss) {
      switch (ss) {
        case os.d.TEXTURETYPE_HALF_FLOAT:
          return 65504;
        case os.d.TEXTURETYPE_FLOAT:
          return 3e38;
        default:
          return 1
      }
    }
    let Cs = (() => {
      var ss;
      let ws, Ks, os, Ps, Cs, ms, gs, rs, Ds, ys, Fs, zs, Os, Is, es, Bs = bs.d,
        Hs = [],
        Ts = [],
        hs = [],
        Ss = [],
        ts = [],
        Rs = [],
        Ws = [],
        Vs = [],
        Ls = [],
        ps = [],
        vs = [],
        Ys = [],
        as = [],
        fs = [],
        Ns = [],
        Xs = [],
        As = [],
        ds = [],
        is = [],
        sw = [],
        ww = [],
        Gw = [],
        uw = [],
        nw = [],
        Ew = [],
        Jw = [],
        Kw = [],
        jw = [],
        bw = [],
        ow = [];
      return ss = class extends Bs {
        constructor(ss, ws) {
          super(ss, ws, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, us.g)(this, Hs, 1), this.turbidity = ((0, us.g)(this, Ts), (0, us.g)(this, hs, 10)), this.rayleigh = ((0, us.g)(this, Ss), (0, us.g)(this, ts, 2)), this.mieCoefficient = ((0, us.g)(this, Rs), (0, us.g)(this, Ws, .005)), this.mieDirectionalG = ((0, us.g)(this, Vs), (0, us.g)(this, Ls, .8)), this.oU = ((0, us.g)(this, ps), (0, us.g)(this, vs, 500)), this.inclination = ((0, us.g)(this, Ys), (0, us.g)(this, as, .49)), this.azimuth = ((0, us.g)(this, fs), (0, us.g)(this, Ns, .25)), this.sunPosition = ((0, us.g)(this, Xs), (0, us.g)(this, As, new Es.AP(0, 100, 0))), this.useSunPosition = ((0, us.g)(this, ds), (0, us.g)(this, is, !1)), this.cameraOffset = ((0, us.g)(this, sw), (0, us.g)(this, ww, Es.AP.Zero())), this.up = ((0, us.g)(this, Gw), (0, us.g)(this, uw, Es.AP.Up())), this.dithering = ((0, us.g)(this, nw), (0, us.g)(this, Ew, !1)), this.rawHdrOutput = ((0, us.g)(this, Jw), (0, us.g)(this, Kw, !1)), this.cloudiness = ((0, us.g)(this, jw), (0, us.g)(this, bw, 0)), this._cameraPosition = ((0, us.g)(this, ow), Es.AP.Zero()), this._skyOrientation = new Es.Quaternion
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
        isReadyForSubMesh(ws, Gs) {
          const us = Gs._drawWrapper;
          if (this.isFrozen && us.effect && us._wasPreviouslyReady) return !0;
          Gs.materialDefines || (Gs.materialDefines = new Ms);
          const ns = Gs.materialDefines,
            cs = this.RY();
          if (this._isReadyForSubMesh(Gs)) return !0;
          if ((0, Qs.U)(ws, cs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, ns, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Qs.I)(ws, ns, !0, !1), ns.IMAGEPROCESSINGPOSTPROCESS !== cs.imageProcessingConfiguration.applyByPostProcess && ns.markAsMiscDirty(), ns.DITHER !== this.dithering && ns.markAsMiscDirty(), ns.SKY_RAW_HDR_OUTPUT !== this.rawHdrOutput && ns.markAsMiscDirty(), ns.isDirty) {
            ns.markAsProcessed(), cs.resetCachedMaterial();
            const ws = new qs.b;
            ns.FOG && ws.addFallback(1, "FOG"), ns.IMAGEPROCESSINGPOSTPROCESS = cs.imageProcessingConfiguration.applyByPostProcess, ns.DITHER = this.dithering, ns.SKY_RAW_HDR_OUTPUT = this.rawHdrOutput;
            const us = [Zs.f.PositionKind];
            ns.VERTEXCOLOR && us.push(Zs.f.ColorKind);
            const Es = "sky",
              Ks = ["world", "viewProjection", "view", "vFogInfos", "vFogColor", "logarithmicDepthConstant", "pointSize", "luminance", "turbidity", "rayleigh", "mieCoefficient", "mieDirectionalG", "sunPosition", "cameraPosition", "cameraOffset", "up", "cloudiness", "maxColorValue"];
            (0, ks.d)(Ks);
            const bs = ns.toString();
            Gs.setEffect(cs.NP().createEffect(Es, {
              attributes: us,
              uniformsNames: Ks,
              uniformBuffersNames: [],
              samplers: [],
              defines: bs,
              fallbacks: ws,
              onCompiled: this.onCompiled,
              onError: this.onError,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ss._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, cs.NP()), ns, this._materialContext)
          }
          return !(!Gs.effect || !Gs.effect.isReady()) && (ns._renderId = cs.getRenderId(), us._wasPreviouslyReady = !0, !0)
        }
        bindForSubMesh(ss, ws, Gs) {
          const us = this.RY(),
            ns = Gs.materialDefines;
          if (!ns) return;
          const cs = Gs.effect;
          if (!cs) return;
          this._activeEffect = cs, this.bindOnlyWorldMatrix(ss), this._activeEffect.setMatrix("viewProjection", us.getTransformMatrix()), this._mustRebind(us, cs, Gs) && ((0, ks.h)(cs, this, us), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._useLogarithmicDepth && (0, Qs.o)(ns, cs, us)), us.fogEnabled && ws.applyFog && us.fogMode !== Us.b.FOGMODE_NONE && this._activeEffect.setMatrix("view", us.getViewMatrix()), (0, Qs.h)(us, ws, this._activeEffect, this.rawHdrOutput);
          const Ks = us.activeCamera;
          if (Ks) {
            const ss = Ks.getWorldMatrix();
            this._cameraPosition.x = ss.m[12], this._cameraPosition.y = ss.m[13], this._cameraPosition.z = ss.m[14], this._activeEffect.setVector3("cameraPosition", Es.TmpVectors.AP[0].iW(this._cameraPosition).Cbs(us.floatingOriginOffset))
          }
          if (this._activeEffect.setVector3("cameraOffset", this.cameraOffset), this._activeEffect.setVector3("up", this.up), (this.rawHdrOutput || this.luminance > 0) && this._activeEffect.setFloat("luminance", this.luminance), this._activeEffect.setFloat("turbidity", this.turbidity), this._activeEffect.setFloat("rayleigh", this.rayleigh), this._activeEffect.setFloat("mieCoefficient", this.mieCoefficient), this._activeEffect.setFloat("mieDirectionalG", this.mieDirectionalG), this._activeEffect.setFloat("cloudiness", this.cloudiness), this.rawHdrOutput) {
            const ss = us.NP()._currentRenderTarget;
            this._activeEffect.setFloat("maxColorValue", ls(ss?.texture?.type))
          }
          if (!this.useSunPosition) {
            const ss = Math.PI * (this.inclination - .5),
              ws = 2 * Math.PI * (this.azimuth - .5);
            this.sunPosition.x = this.oU * Math.cos(ws) * Math.cos(ss), this.sunPosition.y = this.oU * Math.sin(-ss), this.sunPosition.z = this.oU * Math.sin(ws) * Math.cos(ss), Es.Quaternion.FromUnitVectorsToRef(Es.AP.UpReadOnly, this.up, this._skyOrientation), this.sunPosition.rotateByQuaternionToRef(this._skyOrientation, this.sunPosition)
          }
          this._activeEffect.setVector3("sunPosition", this.sunPosition), this._afterBind(ws, this._activeEffect, Gs)
        }
        getAnimatables() {
          return []
        }
        dispose(ss) {
          super.dispose(ss)
        }
        clone(ws) {
          return cs.b.Clone((() => new ss(ws, this.RY())), this)
        }
        serialize() {
          const ss = super.serialize();
          return ss.customType = "BABYLON.SkyMaterial", ss
        }
        getClassName() {
          return "SkyMaterial"
        }
        static Parse(ws, Gs, us) {
          return cs.b.Parse((() => new ss(ws.name, Gs)), ws, Gs, us)
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Bs[Symbol.metadata] ?? null) : void 0;
        ws = [(0, ns.P)()], Ks = [(0, ns.P)()], os = [(0, ns.P)()], Ps = [(0, ns.P)()], Cs = [(0, ns.P)()], ms = [(0, ns.P)()], gs = [(0, ns.P)()], rs = [(0, ns.P)()], Ds = [(0, ns.L)()], ys = [(0, ns.P)()], Fs = [(0, ns.L)()], zs = [(0, ns.L)()], Os = [(0, ns.P)()], Is = [(0, ns.P)()], es = [(0, ns.P)()], (0, us.f)(null, null, ws, {
          kind: "field",
          name: "luminance",
          static: !1,
          private: !1,
          access: {
            has: ss => "luminance" in ss,
            get: ss => ss.luminance,
            set: (ss, ws) => {
              ss.luminance = ws
            }
          },
          metadata: Gs
        }, Hs, Ts), (0, us.f)(null, null, Ks, {
          kind: "field",
          name: "turbidity",
          static: !1,
          private: !1,
          access: {
            has: ss => "turbidity" in ss,
            get: ss => ss.turbidity,
            set: (ss, ws) => {
              ss.turbidity = ws
            }
          },
          metadata: Gs
        }, hs, Ss), (0, us.f)(null, null, os, {
          kind: "field",
          name: "rayleigh",
          static: !1,
          private: !1,
          access: {
            has: ss => "rayleigh" in ss,
            get: ss => ss.rayleigh,
            set: (ss, ws) => {
              ss.rayleigh = ws
            }
          },
          metadata: Gs
        }, ts, Rs), (0, us.f)(null, null, Ps, {
          kind: "field",
          name: "mieCoefficient",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieCoefficient" in ss,
            get: ss => ss.mieCoefficient,
            set: (ss, ws) => {
              ss.mieCoefficient = ws
            }
          },
          metadata: Gs
        }, Ws, Vs), (0, us.f)(null, null, Cs, {
          kind: "field",
          name: "mieDirectionalG",
          static: !1,
          private: !1,
          access: {
            has: ss => "mieDirectionalG" in ss,
            get: ss => ss.mieDirectionalG,
            set: (ss, ws) => {
              ss.mieDirectionalG = ws
            }
          },
          metadata: Gs
        }, Ls, ps), (0, us.f)(null, null, ms, {
          kind: "field",
          name: "oU",
          static: !1,
          private: !1,
          access: {
            has: ss => "oU" in ss,
            get: ss => ss.oU,
            set: (ss, ws) => {
              ss.oU = ws
            }
          },
          metadata: Gs
        }, vs, Ys), (0, us.f)(null, null, gs, {
          kind: "field",
          name: "inclination",
          static: !1,
          private: !1,
          access: {
            has: ss => "inclination" in ss,
            get: ss => ss.inclination,
            set: (ss, ws) => {
              ss.inclination = ws
            }
          },
          metadata: Gs
        }, as, fs), (0, us.f)(null, null, rs, {
          kind: "field",
          name: "azimuth",
          static: !1,
          private: !1,
          access: {
            has: ss => "azimuth" in ss,
            get: ss => ss.azimuth,
            set: (ss, ws) => {
              ss.azimuth = ws
            }
          },
          metadata: Gs
        }, Ns, Xs), (0, us.f)(null, null, Ds, {
          kind: "field",
          name: "sunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "sunPosition" in ss,
            get: ss => ss.sunPosition,
            set: (ss, ws) => {
              ss.sunPosition = ws
            }
          },
          metadata: Gs
        }, As, ds), (0, us.f)(null, null, ys, {
          kind: "field",
          name: "useSunPosition",
          static: !1,
          private: !1,
          access: {
            has: ss => "useSunPosition" in ss,
            get: ss => ss.useSunPosition,
            set: (ss, ws) => {
              ss.useSunPosition = ws
            }
          },
          metadata: Gs
        }, is, sw), (0, us.f)(null, null, Fs, {
          kind: "field",
          name: "cameraOffset",
          static: !1,
          private: !1,
          access: {
            has: ss => "cameraOffset" in ss,
            get: ss => ss.cameraOffset,
            set: (ss, ws) => {
              ss.cameraOffset = ws
            }
          },
          metadata: Gs
        }, ww, Gw), (0, us.f)(null, null, zs, {
          kind: "field",
          name: "up",
          static: !1,
          private: !1,
          access: {
            has: ss => "up" in ss,
            get: ss => ss.up,
            set: (ss, ws) => {
              ss.up = ws
            }
          },
          metadata: Gs
        }, uw, nw), (0, us.f)(null, null, Os, {
          kind: "field",
          name: "dithering",
          static: !1,
          private: !1,
          access: {
            has: ss => "dithering" in ss,
            get: ss => ss.dithering,
            set: (ss, ws) => {
              ss.dithering = ws
            }
          },
          metadata: Gs
        }, Ew, Jw), (0, us.f)(null, null, Is, {
          kind: "field",
          name: "rawHdrOutput",
          static: !1,
          private: !1,
          access: {
            has: ss => "rawHdrOutput" in ss,
            get: ss => ss.rawHdrOutput,
            set: (ss, ws) => {
              ss.rawHdrOutput = ws
            }
          },
          metadata: Gs
        }, Kw, jw), (0, us.f)(null, null, es, {
          kind: "field",
          name: "cloudiness",
          static: !1,
          private: !1,
          access: {
            has: ss => "cloudiness" in ss,
            get: ss => ss.cloudiness,
            set: (ss, ws) => {
              ss.cloudiness = ws
            }
          },
          metadata: Gs
        }, bw, ow), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss._ShaderLoader = new xs.e((() => [Gs.e(696).then((() => Gs(68303))), Gs.e(689).then((() => Gs(68306)))]), (() => [Gs.e(713).then((() => Gs(68311))), Gs.e(707).then((() => Gs(68317)))])), ss
    })();
    (0, Ps.c)("BABYLON.SkyMaterial", Cs)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);