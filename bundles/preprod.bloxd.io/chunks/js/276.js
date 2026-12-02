export const id = 276;
export const ids = [276, 282, 286];
export const modules = {
  43565: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV,
      h: () => SV
    });
    var tV = PV(41666),
      pV = PV(43358),
      fV = PV(43544),
      IV = {};
    class SV {
      constructor(VV) {
        this.attachedToElement = !1, this.attached = {}, this.camera = VV, this.checkInputs = () => {}
      }
      add(VV) {
        const XV = VV.getSimpleName();
        this.attached[XV] ? tV.d.Warn("camera input of type " + XV + " already exists on camera") : (this.attached[XV] = VV, VV.camera = this.camera, VV.checkInputs && (this.checkInputs = this._addCheckInputs(VV.checkInputs.bind(VV))), this.attachedToElement && VV.attachControl(this.noPreventDefault))
      }
      remove(VV) {
        for (const XV in this.attached) {
          const PV = this.attached[XV];
          if (PV === VV) return PV.detachControl(), PV.camera = null, delete this.attached[XV], void this.rebuildInputCheck()
        }
      }
      removeByType(VV) {
        for (const XV in this.attached) {
          const PV = this.attached[XV];
          PV.getClassName() === VV && (PV.detachControl(), PV.camera = null, delete this.attached[XV], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(VV) {
        const XV = this.checkInputs;
        return () => {
          XV(), VV()
        }
      }
      attachInput(VV) {
        this.attachedToElement && VV.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          VV = !fV.e.ForceAttachControlToAlwaysPreventDefault && VV, this.attachedToElement = !0, this.noPreventDefault = VV;
          for (const XV in this.attached) this.attached[XV].attachControl(VV)
        }
      }
      detachElement() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const XV in this.attached) this.attached[XV].detachControl(), VV && (this.attached[XV].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const VV in this.attached) {
          const XV = this.attached[VV];
          XV.checkInputs && (this.checkInputs = this._addCheckInputs(XV.checkInputs.bind(XV)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(VV) {
        const XV = {};
        for (const PV in this.attached) {
          const VV = this.attached[PV],
            tV = pV.b.Serialize(VV);
          XV[VV.getClassName()] = tV
        }
        VV.inputsmgr = XV
      }
      parse(VV) {
        const XV = VV.inputsmgr;
        if (XV) {
          this.clear();
          for (const VV in XV) {
            const PV = IV[VV];
            if (PV) {
              const tV = XV[VV],
                fV = pV.b.Parse((() => new PV), tV, null);
              this.add(fV)
            }
          }
        } else
          for (const PV in this.attached) {
            const XV = IV[this.attached[PV].getClassName()];
            if (XV) {
              const tV = pV.b.Parse((() => new XV), VV, null);
              this.remove(this.attached[PV]), this.add(tV)
            }
          }
      }
    }
  },
  43570: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.e
    });
    var tV = PV(43573);
    (0, tV.f)()
  },
  43573: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      f: () => bV
    });
    var tV = PV(43335),
      pV = PV(43343),
      fV = PV(39969),
      IV = PV(40089),
      SV = PV(43582),
      gV = PV(43549),
      jV = PV(40011);
    let ZV = (() => {
        var VV;
        let XV, PV, gV = SV.e,
          jV = [],
          ZV = [],
          cV = [],
          bV = [];
        return VV = class extends gV {
          constructor(VV, XV, PV, pV) {
            super(VV, PV, pV), this.groundColor = (0, tV.k)(this, jV, new IV.d(0, 0, 0)), this.direction = ((0, tV.k)(this, ZV), (0, tV.k)(this, cV, void 0)), (0, tV.k)(this, bV), this.direction = XV || fV.o.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(VV) {
            return this.direction = fV.o.Normalize(VV.subtract(fV.o.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(VV, XV) {
            const PV = fV.o.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", PV.x, PV.y, PV.z, 0, XV), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), XV), this
          }
          transferToNodeMaterialEffect(VV, XV) {
            const PV = fV.o.Normalize(this.direction);
            return VV.setFloat3(XV, PV.x, PV.y, PV.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = fV.b.Identity()), this._worldMatrix
          }
          getTypeID() {
            return SV.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(VV, XV) {
            VV["HEMILIGHT" + XV] = !0
          }
        }, (() => {
          const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(gV[Symbol.metadata] ?? null) : void 0;
          XV = [(0, pV.n)()], PV = [(0, pV.G)()], (0, tV.j)(null, null, XV, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: VV => "groundColor" in VV,
              get: VV => VV.groundColor,
              set: (VV, XV) => {
                VV.groundColor = XV
              }
            },
            metadata: fV
          }, jV, ZV), (0, tV.j)(null, null, PV, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: VV => "direction" in VV,
              get: VV => VV.direction,
              set: (VV, XV) => {
                VV.direction = XV
              }
            },
            metadata: fV
          }, cV, bV), fV && Object.defineProperty(VV, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fV
          })
        })(), VV
      })(),
      cV = !1;

    function bV() {
      cV || (cV = !0, gV.e.AddNodeConstructor("Light_Type_3", ((VV, XV) => () => new ZV(VV, fV.o.Zero(), XV))), (0, jV.g)("BABYLON.HemisphericLight", ZV))
    }
  },
  40082: (VV, XV, PV) => {
    PV.d(XV, {
      Color3: () => tV.d,
      c: () => tV.e
    });
    var tV = PV(40089);
    (0, tV.h)()
  },
  40643: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(40651);
    class pV {
      static GetPlanes(VV) {
        const XV = [];
        for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
        return pV.GetPlanesToRef(VV, XV), XV
      }
      static GetNearPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
      }
      static GetFarPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[2], XV.normal.y = PV[7] - PV[6], XV.normal.z = PV[11] - PV[10], XV.d = PV[15] - PV[14], XV.normalize()
      }
      static GetLeftPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[0], XV.normal.y = PV[7] + PV[4], XV.normal.z = PV[11] + PV[8], XV.d = PV[15] + PV[12], XV.normalize()
      }
      static GetRightPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[0], XV.normal.y = PV[7] - PV[4], XV.normal.z = PV[11] - PV[8], XV.d = PV[15] - PV[12], XV.normalize()
      }
      static GetTopPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[1], XV.normal.y = PV[7] - PV[5], XV.normal.z = PV[11] - PV[9], XV.d = PV[15] - PV[13], XV.normalize()
      }
      static GetBottomPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[1], XV.normal.y = PV[7] + PV[5], XV.normal.z = PV[11] + PV[9], XV.d = PV[15] + PV[13], XV.normalize()
      }
      static GetPlanesToRef(VV, XV) {
        pV.GetNearPlaneToRef(VV, XV[0]), pV.GetFarPlaneToRef(VV, XV[1]), pV.GetLeftPlaneToRef(VV, XV[2]), pV.GetRightPlaneToRef(VV, XV[3]), pV.GetTopPlaneToRef(VV, XV[4]), pV.GetBottomPlaneToRef(VV, XV[5])
      }
      static IsPointInFrustum(VV, XV) {
        for (let PV = 0; PV < 6; PV++)
          if (XV[PV].dotCoordinate(VV) < 0) return !1;
        return !0
      }
    }
  },
  40651: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(39969);
    class pV {
      constructor(VV, XV, PV, pV) {
        this.normal = new tV.o(VV, XV, PV), this.d = pV
      }
      lfV() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let VV = this.normal.getHashCode();
        return VV = 397 * VV ^ this.d, VV
      }
      normalize() {
        const VV = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let XV = 0;
        return 0 !== VV && (XV = 1 / VV), this.normal.x *= XV, this.normal.y *= XV, this.normal.z *= XV, this.d *= XV, this
      }
      transform(VV) {
        const XV = pV._TmpMatrix;
        VV.invertToRef(XV);
        const PV = XV.m,
          tV = this.normal.x,
          fV = this.normal.y,
          IV = this.normal.z,
          SV = this.d,
          gV = tV * PV[0] + fV * PV[1] + IV * PV[2] + SV * PV[3],
          jV = tV * PV[4] + fV * PV[5] + IV * PV[6] + SV * PV[7],
          ZV = tV * PV[8] + fV * PV[9] + IV * PV[10] + SV * PV[11],
          cV = tV * PV[12] + fV * PV[13] + IV * PV[14] + SV * PV[15];
        return new pV(gV, jV, ZV, cV)
      }
      dotCoordinate(VV) {
        return this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z + this.d
      }
      copyFromPoints(VV, XV, PV) {
        const tV = XV.x - VV.x,
          pV = XV.y - VV.y,
          fV = XV.z - VV.z,
          IV = PV.x - VV.x,
          SV = PV.y - VV.y,
          gV = PV.z - VV.z,
          jV = pV * gV - fV * SV,
          ZV = fV * IV - tV * gV,
          cV = tV * SV - pV * IV,
          bV = Math.sqrt(jV * jV + ZV * ZV + cV * cV);
        let kV;
        return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
      }
      isFrontFacingTo(VV, XV) {
        return tV.o.Dot(this.normal, VV) <= XV
      }
      signedDistanceTo(VV) {
        return tV.o.Dot(VV, this.normal) + this.d
      }
      static FromArray(VV) {
        return new pV(VV[0], VV[1], VV[2], VV[3])
      }
      static FromPoints(VV, XV, PV) {
        const tV = new pV(0, 0, 0, 0);
        return tV.copyFromPoints(VV, XV, PV), tV
      }
      static FromPositionAndNormal(VV, XV) {
        const PV = new pV(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(VV, XV, PV)
      }
      static FromPositionAndNormalToRef(VV, XV, PV) {
        return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
      }
      static SignedDistanceToPlaneFromPositionAndNormal(VV, XV, PV) {
        const pV = -(XV.x * VV.x + XV.y * VV.y + XV.z * VV.z);
        return tV.o.Dot(PV, XV) + pV
      }
    }
    pV._TmpMatrix = tV.b.Identity()
  },
  39964: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Matrix: () => tV.b,
      Quaternion: () => tV.f,
      RegisterMathVector: () => tV.i,
      TmpVectors: () => tV.l,
      Vector2: () => tV.n,
      hL: () => tV.o,
      Vector4: () => tV.r
    });
    var tV = PV(39969);
    (0, tV.i)()
  },
  40991: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      constructor(VV, XV, PV, tV) {
        this.x = VV, this.y = XV, this.width = PV, this.height = tV
      }
      toGlobal(VV, XV) {
        return new tV(this.x * VV, this.y * XV, this.width * VV, this.height * XV)
      }
      toGlobalToRef(VV, XV, PV) {
        return PV.x = this.x * VV, PV.y = this.y * XV, PV.width = this.width * VV, PV.height = this.height * XV, this
      }
      clone() {
        return new tV(this.x, this.y, this.width, this.height)
      }
    }
  },
  43713: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV
    });
    var tV = PV(39969),
      pV = PV(40089),
      fV = PV(43717),
      IV = PV(43730),
      SV = PV(43751);

    function gV(VV) {
      let XV = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const PV = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        fV = [],
        gV = VV.width || VV.size || 1,
        jV = VV.height || VV.size || 1,
        ZV = VV.depth || VV.size || 1,
        cV = VV.wrap || !1;
      let bV = void 0 === VV.topBaseAt ? 1 : VV.topBaseAt,
        kV = void 0 === VV.bottomBaseAt ? 0 : VV.bottomBaseAt;
      bV = (bV + 4) % 4, kV = (kV + 4) % 4;
      let LV = [2, 0, 3, 1][bV],
        TV = [2, 0, 1, 3][kV],
        wV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (cV) {
        XV = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], wV = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let VV = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          PV = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const tV = [17, 18, 19, 16],
          pV = [22, 23, 20, 21];
        for (; LV > 0;) VV.unshift(VV.pop()), tV.unshift(tV.pop()), LV--;
        for (; TV > 0;) PV.unshift(PV.pop()), pV.unshift(pV.pop()), TV--;
        VV = VV.flat(), PV = PV.flat(), wV = wV.concat(VV).concat(PV), XV.push(tV[0], tV[2], tV[3], tV[0], tV[1], tV[2]), XV.push(pV[0], pV[2], pV[3], pV[0], pV[1], pV[2])
      }
      const nV = [gV / 2, jV / 2, ZV / 2],
        eV = wV.reduce(((VV, XV, PV) => VV.concat(XV * nV[PV % 3])), []),
        sV = 0 === VV.sideOrientation ? 0 : VV.sideOrientation || IV.c.DEFAULTSIDE,
        YV = VV.faceUV || new Array(6),
        UV = VV.faceColors,
        CV = [];
      for (let IV = 0; IV < 6; IV++) void 0 === YV[IV] && (YV[IV] = new tV.r(0, 0, 1, 1)), UV && void 0 === UV[IV] && (UV[IV] = new pV.e(1, 1, 1, 1));
      for (let tV = 0; tV < 6; tV++)
        if (fV.push(YV[tV].z, SV.c ? 1 - YV[tV].w : YV[tV].w), fV.push(YV[tV].x, SV.c ? 1 - YV[tV].w : YV[tV].w), fV.push(YV[tV].x, SV.c ? 1 - YV[tV].y : YV[tV].y), fV.push(YV[tV].z, SV.c ? 1 - YV[tV].y : YV[tV].y), UV)
          for (let VV = 0; VV < 4; VV++) CV.push(UV[tV].r, UV[tV].g, UV[tV].b, UV[tV].a);
      IV.c._ComputeSides(sV, eV, XV, PV, fV, VV.frontUVs, VV.backUVs);
      const lV = new IV.c;
      if (lV.indices = XV, lV.positions = eV, lV.normals = PV, lV.uvs = fV, UV) {
        const VV = sV === IV.c.DOUBLESIDE ? CV.concat(CV) : CV;
        lV.colors = VV
      }
      return lV
    }

    function jV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tV = new fV.e(VV, PV);
      XV.sideOrientation = fV.e._GetDefaultSideOrientation(XV.sideOrientation), tV._originalBuilderSideOrientation = XV.sideOrientation;
      return gV(XV).applyToMesh(tV, XV.updatable), tV
    }
    let ZV = !1;
    ZV || (ZV = !0, IV.c.CreateBox = gV, fV.e.CreateBox = function(VV, XV) {
      return jV(VV, {
        size: XV,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  43771: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => cV
    });
    var tV = PV(39969),
      pV = PV(43717),
      fV = PV(43730),
      IV = PV(43776),
      SV = PV(43483),
      gV = PV(41666);

    function jV(VV) {
      const XV = [],
        PV = [],
        tV = VV.lines,
        pV = VV.colors,
        IV = [];
      let SV = 0;
      for (let fV = 0; fV < tV.length; fV++) {
        const VV = tV[fV];
        for (let tV = 0; tV < VV.length; tV++) {
          const {
            x: gV,
            y: jV,
            z: ZV
          } = VV[tV];
          if (PV.push(gV, jV, ZV), pV) {
            const VV = pV[fV],
              {
                r: XV,
                g: PV,
                b: SV,
                a: gV
              } = VV[tV];
            IV.push(XV, PV, SV, gV)
          }
          tV > 0 && (XV.push(SV - 1), XV.push(SV)), SV++
        }
      }
      const gV = new fV.c;
      return gV.indices = XV, gV.positions = PV, pV && (gV.colors = IV), gV
    }

    function ZV(VV) {
      const XV = VV.dashSize || 3,
        PV = VV.gapSize || 1,
        pV = VV.dashNb || 200,
        IV = VV.points,
        SV = [],
        gV = [],
        jV = tV.o.Zero();
      let ZV, cV, bV, kV = 0,
        LV = 0;
      for (bV = 0; bV < IV.length - 1; bV++) IV[bV + 1].subtractToRef(IV[bV], jV), kV += jV.length();
      const TV = kV / pV,
        wV = XV * TV / (XV + PV);
      for (bV = 0; bV < IV.length - 1; bV++) {
        IV[bV + 1].subtractToRef(IV[bV], jV), ZV = Math.floor(jV.length() / TV), jV.normalize();
        for (let VV = 0; VV < ZV; VV++) cV = TV * VV, SV.push(IV[bV].x + cV * jV.x, IV[bV].y + cV * jV.y, IV[bV].z + cV * jV.z), SV.push(IV[bV].x + (cV + wV) * jV.x, IV[bV].y + (cV + wV) * jV.y, IV[bV].z + (cV + wV) * jV.z), gV.push(LV, LV + 1), LV += 2
      }
      const nV = new fV.c;
      return nV.positions = SV, nV.indices = gV, nV
    }

    function cV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tV = XV.instance,
        pV = XV.lines,
        fV = XV.colors;
      if (tV) {
        const VV = tV.getVerticesData(SV.k.PositionKind);
        let XV, PV;
        fV && (XV = tV.getVerticesData(SV.k.ColorKind));
        let IV = 0,
          gV = 0;
        for (let tV = 0; tV < pV.length; tV++) {
          const SV = pV[tV];
          for (let pV = 0; pV < SV.length; pV++) VV[IV] = SV[pV].x, VV[IV + 1] = SV[pV].y, VV[IV + 2] = SV[pV].z, fV && XV && (PV = fV[tV], XV[gV] = PV[pV].r, XV[gV + 1] = PV[pV].g, XV[gV + 2] = PV[pV].b, XV[gV + 3] = PV[pV].a, gV += 4), IV += 3
        }
        return tV.updateVerticesData(SV.k.PositionKind, VV, !1, !1), fV && XV && tV.updateVerticesData(SV.k.ColorKind, XV, !1, !1), tV.refreshBoundingInfo(), tV
      }
      const gV = !!fV,
        ZV = new IV.e(VV, PV, null, void 0, void 0, gV, XV.useVertexAlpha, XV.material);
      return jV(XV).applyToMesh(ZV, XV.updatable), ZV
    }

    function bV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tV = XV.colors ? [XV.colors] : null;
      return cV(VV, {
        lines: [XV.points],
        updatable: XV.updatable,
        instance: XV.instance,
        colors: tV,
        useVertexAlpha: XV.useVertexAlpha,
        material: XV.material
      }, PV)
    }

    function kV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const fV = XV.points,
        SV = XV.instance,
        jV = XV.gapSize || 1,
        cV = XV.dashSize || 3;
      if (SV) {
        const VV = VV => {
          const XV = tV.o.Zero(),
            PV = VV.length / 6;
          let pV, IV, gV, jV, ZV = 0,
            cV = 0;
          for (gV = 0; gV < fV.length - 1; gV++) fV[gV + 1].subtractToRef(fV[gV], XV), ZV += XV.length();
          const bV = ZV / PV,
            kV = SV._creationDataStorage.dashSize,
            LV = kV * bV / (kV + SV._creationDataStorage.gapSize);
          for (gV = 0; gV < fV.length - 1; gV++)
            for (fV[gV + 1].subtractToRef(fV[gV], XV), pV = Math.floor(XV.length() / bV), XV.normalize(), jV = 0; jV < pV && cV < VV.length;) IV = bV * jV, VV[cV] = fV[gV].x + IV * XV.x, VV[cV + 1] = fV[gV].y + IV * XV.y, VV[cV + 2] = fV[gV].z + IV * XV.z, VV[cV + 3] = fV[gV].x + (IV + LV) * XV.x, VV[cV + 4] = fV[gV].y + (IV + LV) * XV.y, VV[cV + 5] = fV[gV].z + (IV + LV) * XV.z, cV += 6, jV++;
          for (; cV < VV.length;) VV[cV] = fV[gV].x, VV[cV + 1] = fV[gV].y, VV[cV + 2] = fV[gV].z, cV += 3
        };
        return (XV.dashNb || XV.dashSize || XV.gapSize || XV.useVertexAlpha || XV.material) && gV.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), SV.updateMeshPositions(VV, !1), SV
      }
      const bV = new IV.e(VV, PV, null, void 0, void 0, void 0, XV.useVertexAlpha, XV.material);
      return ZV(XV).applyToMesh(bV, XV.updatable), bV._creationDataStorage = new pV.i, bV._creationDataStorage.dashSize = cV, bV._creationDataStorage.gapSize = jV, bV
    }
    let LV = !1;
    LV || (LV = !0, fV.c.CreateLineSystem = jV, fV.c.CreateDashedLines = ZV, pV.e.CreateLines = function(VV, XV) {
      return bV(VV, {
        points: XV,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, pV.e.CreateDashedLines = function(VV, XV, PV, tV, pV) {
      return kV(VV, {
        points: XV,
        dashSize: PV,
        gapSize: tV,
        dashNb: pV,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  43776: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      f: () => TV
    });
    var tV, pV, fV = PV(40089),
      IV = PV(43483),
      SV = PV(43717),
      gV = PV(43778),
      jV = PV(43615),
      ZV = PV(43787),
      cV = PV(43221);
    class bV extends SV.e {
      _isShaderMaterial(VV) {
        return !!VV && "ShaderMaterial" === VV.getClassName()
      }
      constructor(VV) {
        let XV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          tV = arguments.length > 5 ? arguments[5] : void 0,
          pV = arguments.length > 6 ? arguments[6] : void 0,
          SV = arguments.length > 7 ? arguments[7] : void 0;
        super(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, XV, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = tV, this.useVertexAlpha = pV, this.color = new fV.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, XV && (this.color = XV.color.clone(), this.alpha = XV.alpha, this.useVertexColor = XV.useVertexColor, this.useVertexAlpha = XV.useVertexAlpha), this.intersectionThreshold = .1;
        const gV = {
          attributes: [IV.k.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? gV.defines.push("#define VERTEXALPHA") : gV.needAlphaBlending = !1, this.useVertexColor ? (gV.defines.push("#define VERTEXCOLOR"), gV.attributes.push(IV.k.ColorKind)) : (gV.uniforms.push("color"), this._color4 = new fV.e), SV) this.material = SV;
        else {
          this.xJ().QL().isWebGPU && !bV.ForceGLSL && (this._shaderLanguage = 1), gV.shaderLanguage = this._shaderLanguage, gV.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([PV.e(680).then((() => PV(56303))), PV.e(686).then((() => PV(56310)))]) : await Promise.all([PV.e(662).then((() => PV(56315))), PV.e(668).then((() => PV(56321)))])
          };
          const VV = new ZV.m("colorShader", this.xJ(), "color", gV, !1);
          VV.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(VV)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(VV) {
        const XV = this.material;
        if (XV === VV) return;
        const PV = XV && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(VV), PV && XV?.dispose()
      }
      _setInternalMaterial(VV) {
        this._setMaterial(VV), this.material && (this.material.fillMode = jV.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(VV) {}
      _bind(VV, XV) {
        if (!this._geometry) return this;
        const PV = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(XV, PV) : this._geometry._bind(XV, PV, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: VV,
            g: XV,
            b: PV
          } = this.color;
          this._color4.set(VV, XV, PV, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(VV, XV, PV) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const tV = this.xJ().QL();
        return this._unIndexed ? tV.drawArraysType(jV.e.LineListDrawMode, VV.verticesStart, VV.verticesCount, PV) : tV.drawElementsType(jV.e.LineListDrawMode, VV.indexStart, VV.indexCount, PV), this
      }
      dispose(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || XV) && this.material?.dispose(!1, !1, !0), super.dispose(VV)
      }
      clone(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (XV && void 0 === XV._addToSceneRootNodes) {
          const PV = XV;
          return PV.source = this, new bV(VV, this.xJ(), PV.parent, PV.source, PV.doNotCloneChildren)
        }
        return new bV(VV, this.xJ(), XV, this, PV)
      }
      createInstance(VV) {
        const XV = new kV(VV, this);
        if (this.uR) {
          XV.uR = {};
          for (const VV in this.uR) XV.uR[VV] = this.uR[VV]
        }
        return XV
      }
      serialize(VV) {
        super.serialize(VV), VV.color = this.color.lfV(), VV.alpha = this.alpha
      }
      static Parse(VV, XV) {
        const PV = new bV(VV.name, XV);
        return PV.color = fV.d.FromArray(VV.color), PV.alpha = VV.alpha, PV
      }
    }
    bV.ForceGLSL = !1;
    class kV extends gV.c {
      constructor(VV, XV) {
        super(VV, XV), this.intersectionThreshold = XV.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let LV = !1;

    function TV() {
      LV || (LV = !0, SV.e._LinesMeshParser = (VV, XV) => bV.Parse(VV, XV))
    }(tV = bV.prototype).enableEdgesRendering ?? (tV.enableEdgesRendering = (0, cV.j)("LinesMesh", "enableEdgesRendering")), (pV = kV.prototype).enableEdgesRendering ?? (pV.enableEdgesRendering = (0, cV.j)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41663: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(41666);
    const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
      ...VV
    } : null : VV.clone(XV) : null;
    class fV {
      static DeepCopy(VV, XV, PV, fV) {
        let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const SV = function(VV) {
          const XV = [];
          do {
            const PV = Object.getOwnPropertyNames(VV);
            for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
          } while (VV = Object.getPrototypeOf(VV));
          return XV
        }(VV);
        for (const jV of SV) {
          if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
          if (jV.endsWith("Observable")) continue;
          if (PV && -1 !== PV.indexOf(jV)) continue;
          const SV = VV[jV],
            ZV = typeof SV;
          if ("function" !== ZV) try {
            if ("object" === ZV)
              if (SV instanceof Uint8Array) XV[jV] = Uint8Array.from(SV);
              else if (SV instanceof Array) {
              if (XV[jV] = [], SV.length > 0)
                if ("object" == typeof SV[0])
                  for (let VV = 0; VV < SV.length; VV++) {
                    const PV = pV(SV[VV], XV, IV); - 1 === XV[jV].indexOf(PV) && XV[jV].push(PV)
                  } else XV[jV] = SV.slice(0)
            } else XV[jV] = pV(SV, XV, IV);
            else XV[jV] = SV
          } catch (gV) {
            tV.d.Warn(gV.message)
          }
        }
      }
    }
  },
  40790: (VV, XV, PV) => {
    function tV() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
        const XV = 16 * Math.random() | 0;
        return ("x" === VV ? XV : 3 & XV | 8).toString(16)
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  41666: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static _CheckLimit(VV, XV) {
        let PV = tV._LogLimitOutputs[VV];
        return PV ? PV.current++ : (PV = {
          limit: XV,
          current: 1
        }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
      }
      static _GenerateLimitMessage(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const PV = tV._LogLimitOutputs[VV];
        if (!PV || !tV.MessageLimitReached) return;
        const pV = this._Levels[XV];
        PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
      }
      static _AddLogEntry(VV) {
        tV._LogCache = VV + tV._LogCache, tV.OnNewCacheEntry && tV.OnNewCacheEntry(VV)
      }
      static _FormatMessage(VV) {
        const XV = VV => VV < 10 ? "0" + VV : "" + VV,
          PV = new Date;
        return "[" + XV(PV.getHours()) + ":" + XV(PV.getMinutes()) + ":" + XV(PV.getSeconds()) + "]: " + VV
      }
      static _LogDisabled(VV, XV) {}
      static _LogEnabled() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const pV = Array.isArray(XV) ? XV[0] : XV;
        if (void 0 !== PV && !tV._CheckLimit(pV, PV)) return;
        const fV = tV._FormatMessage(pV),
          IV = this._Levels[VV],
          SV = Array.isArray(XV) ? XV.slice(1) : [];
        IV.logFunc && IV.logFunc("BJS - " + fV, ...SV);
        const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
        tV._AddLogEntry(gV), tV._GenerateLimitMessage(pV, VV)
      }
      static get LogCache() {
        return tV._LogCache
      }
      static ClearLogCache() {
        tV._LogCache = "", tV._LogLimitOutputs = {}, tV.errorsCount = 0
      }
      static set LogLevels(VV) {
        tV.Log = tV._LogDisabled, tV.Warn = tV._LogDisabled, tV.Error = tV._LogDisabled;
        const XV = [tV.MessageLogLevel, tV.WarningLogLevel, tV.ErrorLogLevel];
        for (const PV of XV)
          if ((VV & PV) === PV) {
            const VV = this._Levels[PV];
            tV[VV.name] = tV._LogEnabled.bind(tV, PV)
          }
      }
    }
    tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels = [{}, {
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
    }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
  },
  43428: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV.f
    });
    var tV = PV(43431);
    (0, tV.d)()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);