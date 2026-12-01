export const id = 276;
export const ids = [276, 282, 286];
export const modules = {
  43019: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      g: () => br
    });
    var pr = tr(41029),
      sr = tr(42797),
      Kr = tr(42982),
      Cr = {};
    class br {
      constructor(rr) {
        this.attachedToElement = !1, this.attached = {}, this.camera = rr, this.checkInputs = () => {}
      }
      add(rr) {
        const Lr = rr.getSimpleName();
        this.attached[Lr] ? pr.b.Warn("camera input of type " + Lr + " already exists on camera") : (this.attached[Lr] = rr, rr.camera = this.camera, rr.checkInputs && (this.checkInputs = this._addCheckInputs(rr.checkInputs.bind(rr))), this.attachedToElement && rr.attachControl(this.noPreventDefault))
      }
      remove(rr) {
        for (const Lr in this.attached) {
          const tr = this.attached[Lr];
          if (tr === rr) return tr.detachControl(), tr.camera = null, delete this.attached[Lr], void this.rebuildInputCheck()
        }
      }
      removeByType(rr) {
        for (const Lr in this.attached) {
          const tr = this.attached[Lr];
          tr.getClassName() === rr && (tr.detachControl(), tr.camera = null, delete this.attached[Lr], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(rr) {
        const Lr = this.checkInputs;
        return () => {
          Lr(), rr()
        }
      }
      attachInput(rr) {
        this.attachedToElement && rr.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          rr = !Kr.d.ForceAttachControlToAlwaysPreventDefault && rr, this.attachedToElement = !0, this.noPreventDefault = rr;
          for (const Lr in this.attached) this.attached[Lr].attachControl(rr)
        }
      }
      detachElement() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const Lr in this.attached) this.attached[Lr].detachControl(), rr && (this.attached[Lr].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const rr in this.attached) {
          const Lr = this.attached[rr];
          Lr.checkInputs && (this.checkInputs = this._addCheckInputs(Lr.checkInputs.bind(Lr)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(rr) {
        const Lr = {};
        for (const tr in this.attached) {
          const rr = this.attached[tr],
            pr = sr.e.Serialize(rr);
          Lr[rr.getClassName()] = pr
        }
        rr.inputsmgr = Lr
      }
      parse(rr) {
        const Lr = rr.inputsmgr;
        if (Lr) {
          this.clear();
          for (const rr in Lr) {
            const tr = Cr[rr];
            if (tr) {
              const pr = Lr[rr],
                Kr = sr.e.Parse((() => new tr), pr, null);
              this.add(Kr)
            }
          }
        } else
          for (const tr in this.attached) {
            const Lr = Cr[this.attached[tr].getClassName()];
            if (Lr) {
              const pr = sr.e.Parse((() => new Lr), rr, null);
              this.remove(this.attached[tr]), this.add(pr)
            }
          }
      }
    }
  },
  43027: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr.c
    });
    var pr = tr(43036);
    (0, pr.f)()
  },
  43036: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Rr,
      f: () => yr
    });
    var pr = tr(42778),
      sr = tr(42784),
      Kr = tr(39282),
      Cr = tr(39406),
      br = tr(43042),
      kr = tr(42988),
      Sr = tr(39332);
    let Rr = (() => {
        var rr;
        let Lr, tr, kr = br.e,
          Sr = [],
          Rr = [],
          Nr = [],
          yr = [];
        return rr = class extends kr {
          constructor(rr, Lr, tr, sr) {
            super(rr, tr, sr), this.groundColor = (0, pr.j)(this, Sr, new Cr.d(0, 0, 0)), this.direction = ((0, pr.j)(this, Rr), (0, pr.j)(this, Nr, void 0)), (0, pr.j)(this, yr), this.direction = Lr || Kr.r.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(rr) {
            return this.direction = Kr.r.Normalize(rr.subtract(Kr.r.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(rr, Lr) {
            const tr = Kr.r.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", tr.x, tr.y, tr.z, 0, Lr), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), Lr), this
          }
          transferToNodeMaterialEffect(rr, Lr) {
            const tr = Kr.r.Normalize(this.direction);
            return rr.setFloat3(Lr, tr.x, tr.y, tr.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = Kr.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return br.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(rr, Lr) {
            rr["HEMILIGHT" + Lr] = !0
          }
        }, (() => {
          const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(kr[Symbol.metadata] ?? null) : void 0;
          Lr = [(0, sr.o)()], tr = [(0, sr.P)()], (0, pr.h)(null, null, Lr, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: rr => "groundColor" in rr,
              get: rr => rr.groundColor,
              set: (rr, Lr) => {
                rr.groundColor = Lr
              }
            },
            metadata: Kr
          }, Sr, Rr), (0, pr.h)(null, null, tr, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: rr => "direction" in rr,
              get: rr => rr.direction,
              set: (rr, Lr) => {
                rr.direction = Lr
              }
            },
            metadata: Kr
          }, Nr, yr), Kr && Object.defineProperty(rr, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Kr
          })
        })(), rr
      })(),
      Nr = !1;

    function yr() {
      Nr || (Nr = !0, kr.d.AddNodeConstructor("Light_Type_3", ((rr, Lr) => () => new Rr(rr, Kr.r.Zero(), Lr))), (0, Sr.h)("BABYLON.HemisphericLight", Rr))
    }
  },
  39402: (rr, Lr, tr) => {
    tr.d(Lr, {
      Color3: () => pr.d,
      d: () => pr.f
    });
    var pr = tr(39406);
    (0, pr.j)()
  },
  39991: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(39997);
    class sr {
      static GetPlanes(rr) {
        const Lr = [];
        for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
        return sr.GetPlanesToRef(rr, Lr), Lr
      }
      static GetNearPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
      }
      static GetFarPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[2], Lr.normal.y = tr[7] - tr[6], Lr.normal.z = tr[11] - tr[10], Lr.d = tr[15] - tr[14], Lr.normalize()
      }
      static GetLeftPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[0], Lr.normal.y = tr[7] + tr[4], Lr.normal.z = tr[11] + tr[8], Lr.d = tr[15] + tr[12], Lr.normalize()
      }
      static GetRightPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[0], Lr.normal.y = tr[7] - tr[4], Lr.normal.z = tr[11] - tr[8], Lr.d = tr[15] - tr[12], Lr.normalize()
      }
      static GetTopPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[1], Lr.normal.y = tr[7] - tr[5], Lr.normal.z = tr[11] - tr[9], Lr.d = tr[15] - tr[13], Lr.normalize()
      }
      static GetBottomPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[1], Lr.normal.y = tr[7] + tr[5], Lr.normal.z = tr[11] + tr[9], Lr.d = tr[15] + tr[13], Lr.normalize()
      }
      static GetPlanesToRef(rr, Lr) {
        sr.GetNearPlaneToRef(rr, Lr[0]), sr.GetFarPlaneToRef(rr, Lr[1]), sr.GetLeftPlaneToRef(rr, Lr[2]), sr.GetRightPlaneToRef(rr, Lr[3]), sr.GetTopPlaneToRef(rr, Lr[4]), sr.GetBottomPlaneToRef(rr, Lr[5])
      }
      static IsPointInFrustum(rr, Lr) {
        for (let tr = 0; tr < 6; tr++)
          if (Lr[tr].dotCoordinate(rr) < 0) return !1;
        return !0
      }
    }
  },
  39997: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(39282);
    class sr {
      constructor(rr, Lr, tr, sr) {
        this.normal = new pr.r(rr, Lr, tr), this.d = sr
      }
      VKr() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let rr = this.normal.getHashCode();
        return rr = 397 * rr ^ this.d, rr
      }
      normalize() {
        const rr = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lr = 0;
        return 0 !== rr && (Lr = 1 / rr), this.normal.x *= Lr, this.normal.y *= Lr, this.normal.z *= Lr, this.d *= Lr, this
      }
      transform(rr) {
        const Lr = sr._TmpMatrix;
        rr.invertToRef(Lr);
        const tr = Lr.m,
          pr = this.normal.x,
          Kr = this.normal.y,
          Cr = this.normal.z,
          br = this.d,
          kr = pr * tr[0] + Kr * tr[1] + Cr * tr[2] + br * tr[3],
          Sr = pr * tr[4] + Kr * tr[5] + Cr * tr[6] + br * tr[7],
          Rr = pr * tr[8] + Kr * tr[9] + Cr * tr[10] + br * tr[11],
          Nr = pr * tr[12] + Kr * tr[13] + Cr * tr[14] + br * tr[15];
        return new sr(kr, Sr, Rr, Nr)
      }
      dotCoordinate(rr) {
        return this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z + this.d
      }
      copyFromPoints(rr, Lr, tr) {
        const pr = Lr.x - rr.x,
          sr = Lr.y - rr.y,
          Kr = Lr.z - rr.z,
          Cr = tr.x - rr.x,
          br = tr.y - rr.y,
          kr = tr.z - rr.z,
          Sr = sr * kr - Kr * br,
          Rr = Kr * Cr - pr * kr,
          Nr = pr * br - sr * Cr,
          yr = Math.sqrt(Sr * Sr + Rr * Rr + Nr * Nr);
        let qr;
        return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
      }
      isFrontFacingTo(rr, Lr) {
        return pr.r.Dot(this.normal, rr) <= Lr
      }
      signedDistanceTo(rr) {
        return pr.r.Dot(rr, this.normal) + this.d
      }
      static FromArray(rr) {
        return new sr(rr[0], rr[1], rr[2], rr[3])
      }
      static FromPoints(rr, Lr, tr) {
        const pr = new sr(0, 0, 0, 0);
        return pr.copyFromPoints(rr, Lr, tr), pr
      }
      static FromPositionAndNormal(rr, Lr) {
        const tr = new sr(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(rr, Lr, tr)
      }
      static FromPositionAndNormalToRef(rr, Lr, tr) {
        return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
      }
      static SignedDistanceToPlaneFromPositionAndNormal(rr, Lr, tr) {
        const sr = -(Lr.x * rr.x + Lr.y * rr.y + Lr.z * rr.z);
        return pr.r.Dot(tr, Lr) + sr
      }
    }
    sr._TmpMatrix = pr.c.Identity()
  },
  39277: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Matrix: () => pr.c,
      Quaternion: () => pr.e,
      RegisterMathVector: () => pr.h,
      TmpVectors: () => pr.k,
      Vector2: () => pr.n,
      ra: () => pr.r,
      Vector4: () => pr.u
    });
    var pr = tr(39282);
    (0, pr.h)()
  },
  40320: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      constructor(rr, Lr, tr, pr) {
        this.x = rr, this.y = Lr, this.width = tr, this.height = pr
      }
      toGlobal(rr, Lr) {
        return new pr(this.x * rr, this.y * Lr, this.width * rr, this.height * Lr)
      }
      toGlobalToRef(rr, Lr, tr) {
        return tr.x = this.x * rr, tr.y = this.y * Lr, tr.width = this.width * rr, tr.height = this.height * Lr, this
      }
      clone() {
        return new pr(this.x, this.y, this.width, this.height)
      }
    }
  },
  43183: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr
    });
    var pr = tr(39282),
      sr = tr(39406),
      Kr = tr(43186),
      Cr = tr(43195),
      br = tr(43212);

    function kr(rr) {
      let Lr = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const tr = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Kr = [],
        kr = rr.width || rr.size || 1,
        Sr = rr.height || rr.size || 1,
        Rr = rr.depth || rr.size || 1,
        Nr = rr.wrap || !1;
      let yr = void 0 === rr.topBaseAt ? 1 : rr.topBaseAt,
        qr = void 0 === rr.bottomBaseAt ? 0 : rr.bottomBaseAt;
      yr = (yr + 4) % 4, qr = (qr + 4) % 4;
      let Br = [2, 0, 3, 1][yr],
        ar = [2, 0, 1, 3][qr],
        er = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (Nr) {
        Lr = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], er = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let rr = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          tr = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const pr = [17, 18, 19, 16],
          sr = [22, 23, 20, 21];
        for (; Br > 0;) rr.unshift(rr.pop()), pr.unshift(pr.pop()), Br--;
        for (; ar > 0;) tr.unshift(tr.pop()), sr.unshift(sr.pop()), ar--;
        rr = rr.flat(), tr = tr.flat(), er = er.concat(rr).concat(tr), Lr.push(pr[0], pr[2], pr[3], pr[0], pr[1], pr[2]), Lr.push(sr[0], sr[2], sr[3], sr[0], sr[1], sr[2])
      }
      const Zr = [kr / 2, Sr / 2, Rr / 2],
        vr = er.reduce(((rr, Lr, tr) => rr.concat(Lr * Zr[tr % 3])), []),
        wr = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || Cr.b.DEFAULTSIDE,
        xr = rr.faceUV || new Array(6),
        jr = rr.faceColors,
        gr = [];
      for (let Cr = 0; Cr < 6; Cr++) void 0 === xr[Cr] && (xr[Cr] = new pr.u(0, 0, 1, 1)), jr && void 0 === jr[Cr] && (jr[Cr] = new sr.f(1, 1, 1, 1));
      for (let pr = 0; pr < 6; pr++)
        if (Kr.push(xr[pr].z, br.b ? 1 - xr[pr].w : xr[pr].w), Kr.push(xr[pr].x, br.b ? 1 - xr[pr].w : xr[pr].w), Kr.push(xr[pr].x, br.b ? 1 - xr[pr].y : xr[pr].y), Kr.push(xr[pr].z, br.b ? 1 - xr[pr].y : xr[pr].y), jr)
          for (let rr = 0; rr < 4; rr++) gr.push(jr[pr].r, jr[pr].g, jr[pr].b, jr[pr].a);
      Cr.b._ComputeSides(wr, vr, Lr, tr, Kr, rr.frontUVs, rr.backUVs);
      const cr = new Cr.b;
      if (cr.indices = Lr, cr.positions = vr, cr.normals = tr, cr.uvs = Kr, jr) {
        const rr = wr === Cr.b.DOUBLESIDE ? gr.concat(gr) : gr;
        cr.colors = rr
      }
      return cr
    }

    function Sr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pr = new Kr.c(rr, tr);
      Lr.sideOrientation = Kr.c._GetDefaultSideOrientation(Lr.sideOrientation), pr._originalBuilderSideOrientation = Lr.sideOrientation;
      return kr(Lr).applyToMesh(pr, Lr.updatable), pr
    }
    let Rr = !1;
    Rr || (Rr = !0, Cr.b.CreateBox = kr, Kr.c.CreateBox = function(rr, Lr) {
      return Sr(rr, {
        size: Lr,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  43233: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Nr
    });
    var pr = tr(39282),
      sr = tr(43186),
      Kr = tr(43195),
      Cr = tr(43239),
      br = tr(42911),
      kr = tr(41029);

    function Sr(rr) {
      const Lr = [],
        tr = [],
        pr = rr.lines,
        sr = rr.colors,
        Cr = [];
      let br = 0;
      for (let Kr = 0; Kr < pr.length; Kr++) {
        const rr = pr[Kr];
        for (let pr = 0; pr < rr.length; pr++) {
          const {
            x: kr,
            y: Sr,
            z: Rr
          } = rr[pr];
          if (tr.push(kr, Sr, Rr), sr) {
            const rr = sr[Kr],
              {
                r: Lr,
                g: tr,
                b: br,
                a: kr
              } = rr[pr];
            Cr.push(Lr, tr, br, kr)
          }
          pr > 0 && (Lr.push(br - 1), Lr.push(br)), br++
        }
      }
      const kr = new Kr.b;
      return kr.indices = Lr, kr.positions = tr, sr && (kr.colors = Cr), kr
    }

    function Rr(rr) {
      const Lr = rr.dashSize || 3,
        tr = rr.gapSize || 1,
        sr = rr.dashNb || 200,
        Cr = rr.points,
        br = [],
        kr = [],
        Sr = pr.r.Zero();
      let Rr, Nr, yr, qr = 0,
        Br = 0;
      for (yr = 0; yr < Cr.length - 1; yr++) Cr[yr + 1].subtractToRef(Cr[yr], Sr), qr += Sr.length();
      const ar = qr / sr,
        er = Lr * ar / (Lr + tr);
      for (yr = 0; yr < Cr.length - 1; yr++) {
        Cr[yr + 1].subtractToRef(Cr[yr], Sr), Rr = Math.floor(Sr.length() / ar), Sr.normalize();
        for (let rr = 0; rr < Rr; rr++) Nr = ar * rr, br.push(Cr[yr].x + Nr * Sr.x, Cr[yr].y + Nr * Sr.y, Cr[yr].z + Nr * Sr.z), br.push(Cr[yr].x + (Nr + er) * Sr.x, Cr[yr].y + (Nr + er) * Sr.y, Cr[yr].z + (Nr + er) * Sr.z), kr.push(Br, Br + 1), Br += 2
      }
      const Zr = new Kr.b;
      return Zr.positions = br, Zr.indices = kr, Zr
    }

    function Nr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pr = Lr.instance,
        sr = Lr.lines,
        Kr = Lr.colors;
      if (pr) {
        const rr = pr.getVerticesData(br.m.PositionKind);
        let Lr, tr;
        Kr && (Lr = pr.getVerticesData(br.m.ColorKind));
        let Cr = 0,
          kr = 0;
        for (let pr = 0; pr < sr.length; pr++) {
          const br = sr[pr];
          for (let sr = 0; sr < br.length; sr++) rr[Cr] = br[sr].x, rr[Cr + 1] = br[sr].y, rr[Cr + 2] = br[sr].z, Kr && Lr && (tr = Kr[pr], Lr[kr] = tr[sr].r, Lr[kr + 1] = tr[sr].g, Lr[kr + 2] = tr[sr].b, Lr[kr + 3] = tr[sr].a, kr += 4), Cr += 3
        }
        return pr.updateVerticesData(br.m.PositionKind, rr, !1, !1), Kr && Lr && pr.updateVerticesData(br.m.ColorKind, Lr, !1, !1), pr.refreshBoundingInfo(), pr
      }
      const kr = !!Kr,
        Rr = new Cr.b(rr, tr, null, void 0, void 0, kr, Lr.useVertexAlpha, Lr.material);
      return Sr(Lr).applyToMesh(Rr, Lr.updatable), Rr
    }

    function yr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const pr = Lr.colors ? [Lr.colors] : null;
      return Nr(rr, {
        lines: [Lr.points],
        updatable: Lr.updatable,
        instance: Lr.instance,
        colors: pr,
        useVertexAlpha: Lr.useVertexAlpha,
        material: Lr.material
      }, tr)
    }

    function qr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Kr = Lr.points,
        br = Lr.instance,
        Sr = Lr.gapSize || 1,
        Nr = Lr.dashSize || 3;
      if (br) {
        const rr = rr => {
          const Lr = pr.r.Zero(),
            tr = rr.length / 6;
          let sr, Cr, kr, Sr, Rr = 0,
            Nr = 0;
          for (kr = 0; kr < Kr.length - 1; kr++) Kr[kr + 1].subtractToRef(Kr[kr], Lr), Rr += Lr.length();
          const yr = Rr / tr,
            qr = br._creationDataStorage.dashSize,
            Br = qr * yr / (qr + br._creationDataStorage.gapSize);
          for (kr = 0; kr < Kr.length - 1; kr++)
            for (Kr[kr + 1].subtractToRef(Kr[kr], Lr), sr = Math.floor(Lr.length() / yr), Lr.normalize(), Sr = 0; Sr < sr && Nr < rr.length;) Cr = yr * Sr, rr[Nr] = Kr[kr].x + Cr * Lr.x, rr[Nr + 1] = Kr[kr].y + Cr * Lr.y, rr[Nr + 2] = Kr[kr].z + Cr * Lr.z, rr[Nr + 3] = Kr[kr].x + (Cr + Br) * Lr.x, rr[Nr + 4] = Kr[kr].y + (Cr + Br) * Lr.y, rr[Nr + 5] = Kr[kr].z + (Cr + Br) * Lr.z, Nr += 6, Sr++;
          for (; Nr < rr.length;) rr[Nr] = Kr[kr].x, rr[Nr + 1] = Kr[kr].y, rr[Nr + 2] = Kr[kr].z, Nr += 3
        };
        return (Lr.dashNb || Lr.dashSize || Lr.gapSize || Lr.useVertexAlpha || Lr.material) && kr.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), br.updateMeshPositions(rr, !1), br
      }
      const yr = new Cr.b(rr, tr, null, void 0, void 0, void 0, Lr.useVertexAlpha, Lr.material);
      return Rr(Lr).applyToMesh(yr, Lr.updatable), yr._creationDataStorage = new sr.f, yr._creationDataStorage.dashSize = Nr, yr._creationDataStorage.gapSize = Sr, yr
    }
    let Br = !1;
    Br || (Br = !0, Kr.b.CreateLineSystem = Sr, Kr.b.CreateDashedLines = Rr, sr.c.CreateLines = function(rr, Lr) {
      return yr(rr, {
        points: Lr,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, sr.c.CreateDashedLines = function(rr, Lr, tr, pr, sr) {
      return qr(rr, {
        points: Lr,
        dashSize: tr,
        gapSize: pr,
        dashNb: sr,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  43239: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr,
      f: () => ar
    });
    var pr, sr, Kr = tr(39406),
      Cr = tr(42911),
      br = tr(43186),
      kr = tr(43242),
      Sr = tr(43077),
      Rr = tr(43248),
      Nr = tr(42666);
    class yr extends br.c {
      _isShaderMaterial(rr) {
        return !!rr && "ShaderMaterial" === rr.getClassName()
      }
      constructor(rr) {
        let Lr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          pr = arguments.length > 5 ? arguments[5] : void 0,
          sr = arguments.length > 6 ? arguments[6] : void 0,
          br = arguments.length > 7 ? arguments[7] : void 0;
        super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Lr, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = pr, this.useVertexAlpha = sr, this.color = new Kr.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Lr && (this.color = Lr.color.clone(), this.alpha = Lr.alpha, this.useVertexColor = Lr.useVertexColor, this.useVertexAlpha = Lr.useVertexAlpha), this.intersectionThreshold = .1;
        const kr = {
          attributes: [Cr.m.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? kr.defines.push("#define VERTEXALPHA") : kr.needAlphaBlending = !1, this.useVertexColor ? (kr.defines.push("#define VERTEXCOLOR"), kr.attributes.push(Cr.m.ColorKind)) : (kr.uniforms.push("color"), this._color4 = new Kr.f), br) this.material = br;
        else {
          this.rM().zB().isWebGPU && !yr.ForceGLSL && (this._shaderLanguage = 1), kr.shaderLanguage = this._shaderLanguage, kr.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([tr.e(678).then((() => tr(55816))), tr.e(684).then((() => tr(55819)))]) : await Promise.all([tr.e(660).then((() => tr(55823))), tr.e(666).then((() => tr(55826)))])
          };
          const rr = new Rr.s("colorShader", this.rM(), "color", kr, !1);
          rr.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(rr)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(rr) {
        const Lr = this.material;
        if (Lr === rr) return;
        const tr = Lr && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(rr), tr && Lr?.dispose()
      }
      _setInternalMaterial(rr) {
        this._setMaterial(rr), this.material && (this.material.fillMode = Sr.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(rr) {}
      _bind(rr, Lr) {
        if (!this._geometry) return this;
        const tr = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lr, tr) : this._geometry._bind(Lr, tr, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: rr,
            g: Lr,
            b: tr
          } = this.color;
          this._color4.set(rr, Lr, tr, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(rr, Lr, tr) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const pr = this.rM().zB();
        return this._unIndexed ? pr.drawArraysType(Sr.c.LineListDrawMode, rr.verticesStart, rr.verticesCount, tr) : pr.drawElementsType(Sr.c.LineListDrawMode, rr.indexStart, rr.indexCount, tr), this
      }
      dispose(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lr) && this.material?.dispose(!1, !1, !0), super.dispose(rr)
      }
      clone(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (Lr && void 0 === Lr._addToSceneRootNodes) {
          const tr = Lr;
          return tr.source = this, new yr(rr, this.rM(), tr.parent, tr.source, tr.doNotCloneChildren)
        }
        return new yr(rr, this.rM(), Lr, this, tr)
      }
      createInstance(rr) {
        const Lr = new qr(rr, this);
        if (this.xG) {
          Lr.xG = {};
          for (const rr in this.xG) Lr.xG[rr] = this.xG[rr]
        }
        return Lr
      }
      serialize(rr) {
        super.serialize(rr), rr.color = this.color.VKr(), rr.alpha = this.alpha
      }
      static Parse(rr, Lr) {
        const tr = new yr(rr.name, Lr);
        return tr.color = Kr.d.FromArray(rr.color), tr.alpha = rr.alpha, tr
      }
    }
    yr.ForceGLSL = !1;
    class qr extends kr.c {
      constructor(rr, Lr) {
        super(rr, Lr), this.intersectionThreshold = Lr.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Br = !1;

    function ar() {
      Br || (Br = !0, br.c._LinesMeshParser = (rr, Lr) => yr.Parse(rr, Lr))
    }(pr = yr.prototype).enableEdgesRendering ?? (pr.enableEdgesRendering = (0, Nr.h)("LinesMesh", "enableEdgesRendering")), (sr = qr.prototype).enableEdgesRendering ?? (sr.enableEdgesRendering = (0, Nr.h)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41024: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(41029);
    const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
      ...rr
    } : null : rr.clone(Lr) : null;
    class Kr {
      static DeepCopy(rr, Lr, tr, Kr) {
        let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const br = function(rr) {
          const Lr = [];
          do {
            const tr = Object.getOwnPropertyNames(rr);
            for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
          } while (rr = Object.getPrototypeOf(rr));
          return Lr
        }(rr);
        for (const Sr of br) {
          if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
          if (Sr.endsWith("Observable")) continue;
          if (tr && -1 !== tr.indexOf(Sr)) continue;
          const br = rr[Sr],
            Rr = typeof br;
          if ("function" !== Rr) try {
            if ("object" === Rr)
              if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
              else if (br instanceof Array) {
              if (Lr[Sr] = [], br.length > 0)
                if ("object" == typeof br[0])
                  for (let rr = 0; rr < br.length; rr++) {
                    const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
                  } else Lr[Sr] = br.slice(0)
            } else Lr[Sr] = sr(br, Lr, Cr);
            else Lr[Sr] = br
          } catch (kr) {
            pr.b.Warn(kr.message)
          }
        }
      }
    }
  },
  40150: (rr, Lr, tr) => {
    function pr() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
        const Lr = 16 * Math.random() | 0;
        return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  41029: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static _CheckLimit(rr, Lr) {
        let tr = pr._LogLimitOutputs[rr];
        return tr ? tr.current++ : (tr = {
          limit: Lr,
          current: 1
        }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
      }
      static _GenerateLimitMessage(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const tr = pr._LogLimitOutputs[rr];
        if (!tr || !pr.MessageLimitReached) return;
        const sr = this._Levels[Lr];
        tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
      }
      static _AddLogEntry(rr) {
        pr._LogCache = rr + pr._LogCache, pr.OnNewCacheEntry && pr.OnNewCacheEntry(rr)
      }
      static _FormatMessage(rr) {
        const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
          tr = new Date;
        return "[" + Lr(tr.getHours()) + ":" + Lr(tr.getMinutes()) + ":" + Lr(tr.getSeconds()) + "]: " + rr
      }
      static _LogDisabled(rr, Lr) {}
      static _LogEnabled() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const sr = Array.isArray(Lr) ? Lr[0] : Lr;
        if (void 0 !== tr && !pr._CheckLimit(sr, tr)) return;
        const Kr = pr._FormatMessage(sr),
          Cr = this._Levels[rr],
          br = Array.isArray(Lr) ? Lr.slice(1) : [];
        Cr.logFunc && Cr.logFunc("BJS - " + Kr, ...br);
        const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
        pr._AddLogEntry(kr), pr._GenerateLimitMessage(sr, rr)
      }
      static get LogCache() {
        return pr._LogCache
      }
      static ClearLogCache() {
        pr._LogCache = "", pr._LogLimitOutputs = {}, pr.errorsCount = 0
      }
      static set LogLevels(rr) {
        pr.Log = pr._LogDisabled, pr.Warn = pr._LogDisabled, pr.Error = pr._LogDisabled;
        const Lr = [pr.MessageLogLevel, pr.WarningLogLevel, pr.ErrorLogLevel];
        for (const tr of Lr)
          if ((rr & tr) === tr) {
            const rr = this._Levels[tr];
            pr[rr.name] = pr._LogEnabled.bind(pr, tr)
          }
      }
    }
    pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
  },
  42860: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr.f
    });
    var pr = tr(42863);
    (0, pr.e)()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);