export const id = 289;
export const ids = [289, 295, 299];
export const modules = {
  44008: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      e: () => nU
    });
    var tU = FU(42047),
      aU = FU(43795),
      gU = FU(43972),
      pU = {};
    class nU {
      constructor(UU) {
        this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
      }
      add(UU) {
        const uU = UU.getSimpleName();
        this.attached[uU] ? tU.c.Warn("camera input of type " + uU + " already exists on camera") : (this.attached[uU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(this.noPreventDefault))
      }
      remove(UU) {
        for (const uU in this.attached) {
          const FU = this.attached[uU];
          if (FU === UU) return FU.detachControl(), FU.camera = null, delete this.attached[uU], void this.rebuildInputCheck()
        }
      }
      removeByType(UU) {
        for (const uU in this.attached) {
          const FU = this.attached[uU];
          FU.getClassName() === UU && (FU.detachControl(), FU.camera = null, delete this.attached[uU], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(UU) {
        const uU = this.checkInputs;
        return () => {
          uU(), UU()
        }
      }
      attachInput(UU) {
        this.attachedToElement && UU.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          UU = !gU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
          for (const uU in this.attached) this.attached[uU].attachControl(UU)
        }
      }
      detachElement() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const uU in this.attached) this.attached[uU].detachControl(), UU && (this.attached[uU].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const UU in this.attached) {
          const uU = this.attached[UU];
          uU.checkInputs && (this.checkInputs = this._addCheckInputs(uU.checkInputs.bind(uU)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(UU) {
        const uU = {};
        for (const FU in this.attached) {
          const UU = this.attached[FU],
            tU = aU.b.Serialize(UU);
          uU[UU.getClassName()] = tU
        }
        UU.inputsmgr = uU
      }
      parse(UU) {
        const uU = UU.inputsmgr;
        if (uU) {
          this.clear();
          for (const UU in uU) {
            const FU = pU[UU];
            if (FU) {
              const tU = uU[UU],
                gU = aU.b.Parse((() => new FU), tU, null);
              this.add(gU)
            }
          }
        } else
          for (const FU in this.attached) {
            const uU = pU[this.attached[FU].getClassName()];
            if (uU) {
              const tU = aU.b.Parse((() => new uU), UU, null);
              this.remove(this.attached[FU]), this.add(tU)
            }
          }
      }
    }
  },
  44014: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU.c
    });
    var tU = FU(44019);
    (0, tU.e)()
  },
  44019: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      e: () => WU
    });
    var tU = FU(43768),
      aU = FU(43775),
      gU = FU(40401),
      pU = FU(40516),
      nU = FU(44027),
      NU = FU(43979),
      dU = FU(40440);
    let AU = (() => {
        var UU;
        let uU, FU, NU = nU.c,
          dU = [],
          AU = [],
          oU = [],
          WU = [];
        return UU = class extends NU {
          constructor(UU, uU, FU, aU) {
            super(UU, FU, aU), this.groundColor = (0, tU.l)(this, dU, new pU.c(0, 0, 0)), this.direction = ((0, tU.l)(this, AU), (0, tU.l)(this, oU, void 0)), (0, tU.l)(this, WU), this.direction = uU || gU.p.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(UU) {
            return this.direction = gU.p.Normalize(UU.subtract(gU.p.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(UU, uU) {
            const FU = gU.p.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", FU.x, FU.y, FU.z, 0, uU), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), uU), this
          }
          transferToNodeMaterialEffect(UU, uU) {
            const FU = gU.p.Normalize(this.direction);
            return UU.setFloat3(uU, FU.x, FU.y, FU.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = gU.e.Identity()), this._worldMatrix
          }
          getTypeID() {
            return nU.c.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(UU, uU) {
            UU["HEMILIGHT" + uU] = !0
          }
        }, (() => {
          const gU = "function" === typeof Symbol && Symbol.metadata ? Object.create(NU[Symbol.metadata] ?? null) : void 0;
          uU = [(0, aU.m)()], FU = [(0, aU.I)()], (0, tU.j)(null, null, uU, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: UU => "groundColor" in UU,
              get: UU => UU.groundColor,
              set: (UU, uU) => {
                UU.groundColor = uU
              }
            },
            metadata: gU
          }, dU, AU), (0, tU.j)(null, null, FU, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: UU => "direction" in UU,
              get: UU => UU.direction,
              set: (UU, uU) => {
                UU.direction = uU
              }
            },
            metadata: gU
          }, oU, WU), gU && Object.defineProperty(UU, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: gU
          })
        })(), UU
      })(),
      oU = !1;

    function WU() {
      oU || (oU = !0, NU.b.AddNodeConstructor("Light_Type_3", ((UU, uU) => () => new AU(UU, gU.p.Zero(), uU))), (0, dU.f)("BABYLON.HemisphericLight", AU))
    }
  },
  40512: (UU, uU, FU) => {
    FU.d(uU, {
      Color3: () => tU.c,
      d: () => tU.e
    });
    var tU = FU(40516);
    (0, tU.f)()
  },
  41077: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(41083);
    class aU {
      static GetPlanes(UU) {
        const uU = [];
        for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
        return aU.GetPlanesToRef(UU, uU), uU
      }
      static GetNearPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
      }
      static GetFarPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
      }
      static GetLeftPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
      }
      static GetRightPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
      }
      static GetTopPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
      }
      static GetBottomPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
      }
      static GetPlanesToRef(UU, uU) {
        aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
      }
      static IsPointInFrustum(UU, uU) {
        for (let FU = 0; FU < 6; FU++)
          if (uU[FU].dotCoordinate(UU) < 0) return !1;
        return !0
      }
    }
  },
  41083: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(40401);
    class aU {
      constructor(UU, uU, FU, aU) {
        this.normal = new tU.p(UU, uU, FU), this.d = aU
      }
      opU() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let UU = this.normal.getHashCode();
        return UU = 397 * UU ^ this.d, UU
      }
      normalize() {
        const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let uU = 0;
        return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
      }
      transform(UU) {
        const uU = aU._TmpMatrix;
        UU.invertToRef(uU);
        const FU = uU.m,
          tU = this.normal.x,
          gU = this.normal.y,
          pU = this.normal.z,
          nU = this.d,
          NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
          dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
          AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
          oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
        return new aU(NU, dU, AU, oU)
      }
      dotCoordinate(UU) {
        return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
      }
      copyFromPoints(UU, uU, FU) {
        const tU = uU.x - UU.x,
          aU = uU.y - UU.y,
          gU = uU.z - UU.z,
          pU = FU.x - UU.x,
          nU = FU.y - UU.y,
          NU = FU.z - UU.z,
          dU = aU * NU - gU * nU,
          AU = gU * pU - tU * NU,
          oU = tU * nU - aU * pU,
          WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
        let KU;
        return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
      }
      isFrontFacingTo(UU, uU) {
        return tU.p.Dot(this.normal, UU) <= uU
      }
      signedDistanceTo(UU) {
        return tU.p.Dot(UU, this.normal) + this.d
      }
      static FromArray(UU) {
        return new aU(UU[0], UU[1], UU[2], UU[3])
      }
      static FromPoints(UU, uU, FU) {
        const tU = new aU(0, 0, 0, 0);
        return tU.copyFromPoints(UU, uU, FU), tU
      }
      static FromPositionAndNormal(UU, uU) {
        const FU = new aU(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(UU, uU, FU)
      }
      static FromPositionAndNormalToRef(UU, uU, FU) {
        return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
      }
      static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
        const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
        return tU.p.Dot(FU, uU) + aU
      }
    }
    aU._TmpMatrix = tU.e.Identity()
  },
  40392: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Matrix: () => tU.e,
      Quaternion: () => tU.h,
      RegisterMathVector: () => tU.j,
      TmpVectors: () => tU.m,
      Vector2: () => tU.n,
      tL: () => tU.p,
      Vector4: () => tU.s
    });
    var tU = FU(40401);
    (0, tU.j)()
  },
  41436: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor(UU, uU, FU, tU) {
        this.x = UU, this.y = uU, this.width = FU, this.height = tU
      }
      toGlobal(UU, uU) {
        return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
      }
      toGlobalToRef(UU, uU, FU) {
        return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
      }
      clone() {
        return new tU(this.x, this.y, this.width, this.height)
      }
    }
  },
  44174: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(40401),
      aU = FU(40516),
      gU = FU(44183),
      pU = FU(44188),
      nU = FU(44207);

    function NU(UU) {
      let uU = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const FU = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        gU = [],
        NU = UU.width || UU.size || 1,
        dU = UU.height || UU.size || 1,
        AU = UU.depth || UU.size || 1,
        oU = UU.wrap || !1;
      let WU = void 0 === UU.topBaseAt ? 1 : UU.topBaseAt,
        KU = void 0 === UU.bottomBaseAt ? 0 : UU.bottomBaseAt;
      WU = (WU + 4) % 4, KU = (KU + 4) % 4;
      let xU = [2, 0, 3, 1][WU],
        LU = [2, 0, 1, 3][KU],
        eU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (oU) {
        uU = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], eU = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let UU = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          FU = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const tU = [17, 18, 19, 16],
          aU = [22, 23, 20, 21];
        for (; xU > 0;) UU.unshift(UU.pop()), tU.unshift(tU.pop()), xU--;
        for (; LU > 0;) FU.unshift(FU.pop()), aU.unshift(aU.pop()), LU--;
        UU = UU.flat(), FU = FU.flat(), eU = eU.concat(UU).concat(FU), uU.push(tU[0], tU[2], tU[3], tU[0], tU[1], tU[2]), uU.push(aU[0], aU[2], aU[3], aU[0], aU[1], aU[2])
      }
      const bU = [NU / 2, dU / 2, AU / 2],
        qU = eU.reduce(((UU, uU, FU) => UU.concat(uU * bU[FU % 3])), []),
        CU = 0 === UU.sideOrientation ? 0 : UU.sideOrientation || pU.e.DEFAULTSIDE,
        vU = UU.faceUV || new Array(6),
        iU = UU.faceColors,
        sU = [];
      for (let pU = 0; pU < 6; pU++) void 0 === vU[pU] && (vU[pU] = new tU.s(0, 0, 1, 1)), iU && void 0 === iU[pU] && (iU[pU] = new aU.e(1, 1, 1, 1));
      for (let tU = 0; tU < 6; tU++)
        if (gU.push(vU[tU].z, nU.d ? 1 - vU[tU].w : vU[tU].w), gU.push(vU[tU].x, nU.d ? 1 - vU[tU].w : vU[tU].w), gU.push(vU[tU].x, nU.d ? 1 - vU[tU].y : vU[tU].y), gU.push(vU[tU].z, nU.d ? 1 - vU[tU].y : vU[tU].y), iU)
          for (let UU = 0; UU < 4; UU++) sU.push(iU[tU].r, iU[tU].g, iU[tU].b, iU[tU].a);
      pU.e._ComputeSides(CU, qU, uU, FU, gU, UU.frontUVs, UU.backUVs);
      const GU = new pU.e;
      if (GU.indices = uU, GU.positions = qU, GU.normals = FU, GU.uvs = gU, iU) {
        const UU = CU === pU.e.DOUBLESIDE ? sU.concat(sU) : sU;
        GU.colors = UU
      }
      return GU
    }

    function dU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tU = new gU.e(UU, FU);
      uU.sideOrientation = gU.e._GetDefaultSideOrientation(uU.sideOrientation), tU._originalBuilderSideOrientation = uU.sideOrientation;
      return NU(uU).applyToMesh(tU, uU.updatable), tU
    }
    let AU = !1;
    AU || (AU = !0, pU.e.CreateBox = NU, gU.e.CreateBox = function(UU, uU) {
      return dU(UU, {
        size: uU,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44235: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => oU
    });
    var tU = FU(40401),
      aU = FU(44183),
      gU = FU(44188),
      pU = FU(44242),
      nU = FU(43903),
      NU = FU(42047);

    function dU(UU) {
      const uU = [],
        FU = [],
        tU = UU.lines,
        aU = UU.colors,
        pU = [];
      let nU = 0;
      for (let gU = 0; gU < tU.length; gU++) {
        const UU = tU[gU];
        for (let tU = 0; tU < UU.length; tU++) {
          const {
            x: NU,
            y: dU,
            z: AU
          } = UU[tU];
          if (FU.push(NU, dU, AU), aU) {
            const UU = aU[gU],
              {
                r: uU,
                g: FU,
                b: nU,
                a: NU
              } = UU[tU];
            pU.push(uU, FU, nU, NU)
          }
          tU > 0 && (uU.push(nU - 1), uU.push(nU)), nU++
        }
      }
      const NU = new gU.e;
      return NU.indices = uU, NU.positions = FU, aU && (NU.colors = pU), NU
    }

    function AU(UU) {
      const uU = UU.dashSize || 3,
        FU = UU.gapSize || 1,
        aU = UU.dashNb || 200,
        pU = UU.points,
        nU = [],
        NU = [],
        dU = tU.p.Zero();
      let AU, oU, WU, KU = 0,
        xU = 0;
      for (WU = 0; WU < pU.length - 1; WU++) pU[WU + 1].subtractToRef(pU[WU], dU), KU += dU.length();
      const LU = KU / aU,
        eU = uU * LU / (uU + FU);
      for (WU = 0; WU < pU.length - 1; WU++) {
        pU[WU + 1].subtractToRef(pU[WU], dU), AU = Math.floor(dU.length() / LU), dU.normalize();
        for (let UU = 0; UU < AU; UU++) oU = LU * UU, nU.push(pU[WU].x + oU * dU.x, pU[WU].y + oU * dU.y, pU[WU].z + oU * dU.z), nU.push(pU[WU].x + (oU + eU) * dU.x, pU[WU].y + (oU + eU) * dU.y, pU[WU].z + (oU + eU) * dU.z), NU.push(xU, xU + 1), xU += 2
      }
      const bU = new gU.e;
      return bU.positions = nU, bU.indices = NU, bU
    }

    function oU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tU = uU.instance,
        aU = uU.lines,
        gU = uU.colors;
      if (tU) {
        const UU = tU.getVerticesData(nU.n.PositionKind);
        let uU, FU;
        gU && (uU = tU.getVerticesData(nU.n.ColorKind));
        let pU = 0,
          NU = 0;
        for (let tU = 0; tU < aU.length; tU++) {
          const nU = aU[tU];
          for (let aU = 0; aU < nU.length; aU++) UU[pU] = nU[aU].x, UU[pU + 1] = nU[aU].y, UU[pU + 2] = nU[aU].z, gU && uU && (FU = gU[tU], uU[NU] = FU[aU].r, uU[NU + 1] = FU[aU].g, uU[NU + 2] = FU[aU].b, uU[NU + 3] = FU[aU].a, NU += 4), pU += 3
        }
        return tU.updateVerticesData(nU.n.PositionKind, UU, !1, !1), gU && uU && tU.updateVerticesData(nU.n.ColorKind, uU, !1, !1), tU.refreshBoundingInfo(), tU
      }
      const NU = !!gU,
        AU = new pU.d(UU, FU, null, void 0, void 0, NU, uU.useVertexAlpha, uU.material);
      return dU(uU).applyToMesh(AU, uU.updatable), AU
    }

    function WU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tU = uU.colors ? [uU.colors] : null;
      return oU(UU, {
        lines: [uU.points],
        updatable: uU.updatable,
        instance: uU.instance,
        colors: tU,
        useVertexAlpha: uU.useVertexAlpha,
        material: uU.material
      }, FU)
    }

    function KU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const gU = uU.points,
        nU = uU.instance,
        dU = uU.gapSize || 1,
        oU = uU.dashSize || 3;
      if (nU) {
        const UU = UU => {
          const uU = tU.p.Zero(),
            FU = UU.length / 6;
          let aU, pU, NU, dU, AU = 0,
            oU = 0;
          for (NU = 0; NU < gU.length - 1; NU++) gU[NU + 1].subtractToRef(gU[NU], uU), AU += uU.length();
          const WU = AU / FU,
            KU = nU._creationDataStorage.dashSize,
            xU = KU * WU / (KU + nU._creationDataStorage.gapSize);
          for (NU = 0; NU < gU.length - 1; NU++)
            for (gU[NU + 1].subtractToRef(gU[NU], uU), aU = Math.floor(uU.length() / WU), uU.normalize(), dU = 0; dU < aU && oU < UU.length;) pU = WU * dU, UU[oU] = gU[NU].x + pU * uU.x, UU[oU + 1] = gU[NU].y + pU * uU.y, UU[oU + 2] = gU[NU].z + pU * uU.z, UU[oU + 3] = gU[NU].x + (pU + xU) * uU.x, UU[oU + 4] = gU[NU].y + (pU + xU) * uU.y, UU[oU + 5] = gU[NU].z + (pU + xU) * uU.z, oU += 6, dU++;
          for (; oU < UU.length;) UU[oU] = gU[NU].x, UU[oU + 1] = gU[NU].y, UU[oU + 2] = gU[NU].z, oU += 3
        };
        return (uU.dashNb || uU.dashSize || uU.gapSize || uU.useVertexAlpha || uU.material) && NU.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), nU.updateMeshPositions(UU, !1), nU
      }
      const WU = new pU.d(UU, FU, null, void 0, void 0, void 0, uU.useVertexAlpha, uU.material);
      return AU(uU).applyToMesh(WU, uU.updatable), WU._creationDataStorage = new aU.i, WU._creationDataStorage.dashSize = oU, WU._creationDataStorage.gapSize = dU, WU
    }
    let xU = !1;
    xU || (xU = !0, gU.e.CreateLineSystem = dU, gU.e.CreateDashedLines = AU, aU.e.CreateLines = function(UU, uU) {
      return WU(UU, {
        points: uU,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, aU.e.CreateDashedLines = function(UU, uU, FU, tU, aU) {
      return KU(UU, {
        points: uU,
        dashSize: FU,
        gapSize: tU,
        dashNb: aU,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44242: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => WU,
      h: () => LU
    });
    var tU, aU, gU = FU(40516),
      pU = FU(43903),
      nU = FU(44183),
      NU = FU(44247),
      dU = FU(44063),
      AU = FU(44256),
      oU = FU(43658);
    class WU extends nU.e {
      _isShaderMaterial(UU) {
        return !!UU && "ShaderMaterial" === UU.getClassName()
      }
      constructor(UU) {
        let uU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          tU = arguments.length > 5 ? arguments[5] : void 0,
          aU = arguments.length > 6 ? arguments[6] : void 0,
          nU = arguments.length > 7 ? arguments[7] : void 0;
        super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, uU, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = tU, this.useVertexAlpha = aU, this.color = new gU.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, uU && (this.color = uU.color.clone(), this.alpha = uU.alpha, this.useVertexColor = uU.useVertexColor, this.useVertexAlpha = uU.useVertexAlpha), this.intersectionThreshold = .1;
        const NU = {
          attributes: [pU.n.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? NU.defines.push("#define VERTEXALPHA") : NU.needAlphaBlending = !1, this.useVertexColor ? (NU.defines.push("#define VERTEXCOLOR"), NU.attributes.push(pU.n.ColorKind)) : (NU.uniforms.push("color"), this._color4 = new gU.e), nU) this.material = nU;
        else {
          this.vY().uL().isWebGPU && !WU.ForceGLSL && (this._shaderLanguage = 1), NU.shaderLanguage = this._shaderLanguage, NU.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([FU.e(697).then((() => FU(57632))), FU.e(703).then((() => FU(57638)))]) : await Promise.all([FU.e(679).then((() => FU(57640))), FU.e(685).then((() => FU(57642)))])
          };
          const UU = new AU.q("colorShader", this.vY(), "color", NU, !1);
          UU.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(UU)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(UU) {
        const uU = this.material;
        if (uU === UU) return;
        const FU = uU && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(UU), FU && uU?.dispose()
      }
      _setInternalMaterial(UU) {
        this._setMaterial(UU), this.material && (this.material.fillMode = dU.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(UU) {}
      _bind(UU, uU) {
        if (!this._geometry) return this;
        const FU = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(uU, FU) : this._geometry._bind(uU, FU, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: UU,
            g: uU,
            b: FU
          } = this.color;
          this._color4.set(UU, uU, FU, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(UU, uU, FU) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const tU = this.vY().uL();
        return this._unIndexed ? tU.drawArraysType(dU.c.LineListDrawMode, UU.verticesStart, UU.verticesCount, FU) : tU.drawElementsType(dU.c.LineListDrawMode, UU.indexStart, UU.indexCount, FU), this
      }
      dispose(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || uU) && this.material?.dispose(!1, !1, !0), super.dispose(UU)
      }
      clone(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (uU && void 0 === uU._addToSceneRootNodes) {
          const FU = uU;
          return FU.source = this, new WU(UU, this.vY(), FU.parent, FU.source, FU.doNotCloneChildren)
        }
        return new WU(UU, this.vY(), uU, this, FU)
      }
      createInstance(UU) {
        const uU = new KU(UU, this);
        if (this.pD) {
          uU.pD = {};
          for (const UU in this.pD) uU.pD[UU] = this.pD[UU]
        }
        return uU
      }
      serialize(UU) {
        super.serialize(UU), UU.color = this.color.opU(), UU.alpha = this.alpha
      }
      static Parse(UU, uU) {
        const FU = new WU(UU.name, uU);
        return FU.color = gU.c.FromArray(UU.color), FU.alpha = UU.alpha, FU
      }
    }
    WU.ForceGLSL = !1;
    class KU extends NU.e {
      constructor(UU, uU) {
        super(UU, uU), this.intersectionThreshold = uU.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let xU = !1;

    function LU() {
      xU || (xU = !0, nU.e._LinesMeshParser = (UU, uU) => WU.Parse(UU, uU))
    }(tU = WU.prototype).enableEdgesRendering ?? (tU.enableEdgesRendering = (0, oU.g)("LinesMesh", "enableEdgesRendering")), (aU = KU.prototype).enableEdgesRendering ?? (aU.enableEdgesRendering = (0, oU.g)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42042: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(42047);
    const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
      ...UU
    } : null : UU.clone(uU) : null;
    class gU {
      static DeepCopy(UU, uU, FU, gU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nU = function(UU) {
          const uU = [];
          do {
            const FU = Object.getOwnPropertyNames(UU);
            for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
          } while (UU = Object.getPrototypeOf(UU));
          return uU
        }(UU);
        for (const dU of nU) {
          if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
          if (dU.endsWith("Observable")) continue;
          if (FU && -1 !== FU.indexOf(dU)) continue;
          const nU = UU[dU],
            AU = typeof nU;
          if ("function" !== AU) try {
            if ("object" === AU)
              if (nU instanceof Uint8Array) uU[dU] = Uint8Array.from(nU);
              else if (nU instanceof Array) {
              if (uU[dU] = [], nU.length > 0)
                if ("object" == typeof nU[0])
                  for (let UU = 0; UU < nU.length; UU++) {
                    const FU = aU(nU[UU], uU, pU); - 1 === uU[dU].indexOf(FU) && uU[dU].push(FU)
                  } else uU[dU] = nU.slice(0)
            } else uU[dU] = aU(nU, uU, pU);
            else uU[dU] = nU
          } catch (NU) {
            tU.c.Warn(NU.message)
          }
        }
      }
    }
  },
  41232: (UU, uU, FU) => {
    function tU() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
        const uU = 16 * Math.random() | 0;
        return ("x" === UU ? uU : 3 & uU | 8).toString(16)
      }))
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  42047: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      static _CheckLimit(UU, uU) {
        let FU = tU._LogLimitOutputs[UU];
        return FU ? FU.current++ : (FU = {
          limit: uU,
          current: 1
        }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
      }
      static _GenerateLimitMessage(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FU = tU._LogLimitOutputs[UU];
        if (!FU || !tU.MessageLimitReached) return;
        const aU = this._Levels[uU];
        FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
      }
      static _AddLogEntry(UU) {
        tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
      }
      static _FormatMessage(UU) {
        const uU = UU => UU < 10 ? "0" + UU : "" + UU,
          FU = new Date;
        return "[" + uU(FU.getHours()) + ":" + uU(FU.getMinutes()) + ":" + uU(FU.getSeconds()) + "]: " + UU
      }
      static _LogDisabled(UU, uU) {}
      static _LogEnabled() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const aU = Array.isArray(uU) ? uU[0] : uU;
        if (void 0 !== FU && !tU._CheckLimit(aU, FU)) return;
        const gU = tU._FormatMessage(aU),
          pU = this._Levels[UU],
          nU = Array.isArray(uU) ? uU.slice(1) : [];
        pU.logFunc && pU.logFunc("BJS - " + gU, ...nU);
        const NU = `<div style='color:${pU.color}'>${gU}</div><br>`;
        tU._AddLogEntry(NU), tU._GenerateLimitMessage(aU, UU)
      }
      static get LogCache() {
        return tU._LogCache
      }
      static ClearLogCache() {
        tU._LogCache = "", tU._LogLimitOutputs = {}, tU.errorsCount = 0
      }
      static set LogLevels(UU) {
        tU.Log = tU._LogDisabled, tU.Warn = tU._LogDisabled, tU.Error = tU._LogDisabled;
        const uU = [tU.MessageLogLevel, tU.WarningLogLevel, tU.ErrorLogLevel];
        for (const FU of uU)
          if ((UU & FU) === FU) {
            const UU = this._Levels[FU];
            tU[UU.name] = tU._LogEnabled.bind(tU, FU)
          }
      }
    }
    tU.NoneLogLevel = 0, tU.MessageLogLevel = 1, tU.WarningLogLevel = 2, tU.ErrorLogLevel = 4, tU.AllLogLevel = 7, tU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tU._LogCache = "", tU._LogLimitOutputs = {}, tU._Levels = [{}, {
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
    }], tU.errorsCount = 0, tU.Log = tU._LogEnabled.bind(tU, tU.MessageLogLevel), tU.Warn = tU._LogEnabled.bind(tU, tU.WarningLogLevel), tU.Error = tU._LogEnabled.bind(tU, tU.ErrorLogLevel)
  },
  43845: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU.g
    });
    var tU = FU(43850);
    (0, tU.e)()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);