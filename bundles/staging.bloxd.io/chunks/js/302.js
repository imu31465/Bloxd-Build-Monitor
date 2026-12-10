export const id = 302;
export const ids = [302, 307, 311];
export const modules = {
  45016: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      f: () => KN
    });
    var tN = eN(42991),
      ON = eN(44795),
      VN = eN(44986),
      uN = {};
    class KN {
      constructor(NN) {
        this.attachedToElement = !1, this.attached = {}, this.camera = NN, this.checkInputs = () => {}
      }
      add(NN) {
        const nN = NN.getSimpleName();
        this.attached[nN] ? tN.c.Warn("camera input of type " + nN + " already exists on camera") : (this.attached[nN] = NN, NN.camera = this.camera, NN.checkInputs && (this.checkInputs = this._addCheckInputs(NN.checkInputs.bind(NN))), this.attachedToElement && NN.attachControl(this.noPreventDefault))
      }
      remove(NN) {
        for (const nN in this.attached) {
          const eN = this.attached[nN];
          if (eN === NN) return eN.detachControl(), eN.camera = null, delete this.attached[nN], void this.rebuildInputCheck()
        }
      }
      removeByType(NN) {
        for (const nN in this.attached) {
          const eN = this.attached[nN];
          eN.getClassName() === NN && (eN.detachControl(), eN.camera = null, delete this.attached[nN], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(NN) {
        const nN = this.checkInputs;
        return () => {
          nN(), NN()
        }
      }
      attachInput(NN) {
        this.attachedToElement && NN.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          NN = !VN.d.ForceAttachControlToAlwaysPreventDefault && NN, this.attachedToElement = !0, this.noPreventDefault = NN;
          for (const nN in this.attached) this.attached[nN].attachControl(NN)
        }
      }
      detachElement() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const nN in this.attached) this.attached[nN].detachControl(), NN && (this.attached[nN].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const NN in this.attached) {
          const nN = this.attached[NN];
          nN.checkInputs && (this.checkInputs = this._addCheckInputs(nN.checkInputs.bind(nN)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(NN) {
        const nN = {};
        for (const eN in this.attached) {
          const NN = this.attached[eN],
            tN = ON.b.Serialize(NN);
          nN[NN.getClassName()] = tN
        }
        NN.inputsmgr = nN
      }
      parse(NN) {
        const nN = NN.inputsmgr;
        if (nN) {
          this.clear();
          for (const NN in nN) {
            const eN = uN[NN];
            if (eN) {
              const tN = nN[NN],
                VN = ON.b.Parse((() => new eN), tN, null);
              this.add(VN)
            }
          }
        } else
          for (const eN in this.attached) {
            const nN = uN[this.attached[eN].getClassName()];
            if (nN) {
              const tN = ON.b.Parse((() => new nN), NN, null);
              this.remove(this.attached[eN]), this.add(tN)
            }
          }
      }
    }
  },
  45022: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN.b
    });
    var tN = eN(45025);
    (0, tN.c)()
  },
  45025: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      c: () => dN
    });
    var tN = eN(44781),
      ON = eN(44785),
      VN = eN(41256),
      uN = eN(41365),
      KN = eN(45031),
      HN = eN(44993),
      FN = eN(41304);
    let fN = (() => {
        var NN;
        let nN, eN, HN = KN.e,
          FN = [],
          fN = [],
          rN = [],
          dN = [];
        return NN = class extends HN {
          constructor(NN, nN, eN, ON) {
            super(NN, eN, ON), this.groundColor = (0, tN.m)(this, FN, new uN.d(0, 0, 0)), this.direction = ((0, tN.m)(this, fN), (0, tN.m)(this, rN, void 0)), (0, tN.m)(this, dN), this.direction = nN || VN.q.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(NN) {
            return this.direction = VN.q.Normalize(NN.subtract(VN.q.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(NN, nN) {
            const eN = VN.q.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", eN.x, eN.y, eN.z, 0, nN), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), nN), this
          }
          transferToNodeMaterialEffect(NN, nN) {
            const eN = VN.q.Normalize(this.direction);
            return NN.setFloat3(nN, eN.x, eN.y, eN.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = VN.d.Identity()), this._worldMatrix
          }
          getTypeID() {
            return KN.e.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(NN, nN) {
            NN["HEMILIGHT" + nN] = !0
          }
        }, (() => {
          const VN = "function" === typeof Symbol && Symbol.metadata ? Object.create(HN[Symbol.metadata] ?? null) : void 0;
          nN = [(0, ON.h)()], eN = [(0, ON.w)()], (0, tN.i)(null, null, nN, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: NN => "groundColor" in NN,
              get: NN => NN.groundColor,
              set: (NN, nN) => {
                NN.groundColor = nN
              }
            },
            metadata: VN
          }, FN, fN), (0, tN.i)(null, null, eN, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: NN => "direction" in NN,
              get: NN => NN.direction,
              set: (NN, nN) => {
                NN.direction = nN
              }
            },
            metadata: VN
          }, rN, dN), VN && Object.defineProperty(NN, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: VN
          })
        })(), NN
      })(),
      rN = !1;

    function dN() {
      rN || (rN = !0, HN.e.AddNodeConstructor("Light_Type_3", ((NN, nN) => () => new fN(NN, VN.q.Zero(), nN))), (0, FN.e)("BABYLON.HemisphericLight", fN))
    }
  },
  41361: (NN, nN, eN) => {
    eN.d(nN, {
      Color3: () => tN.d,
      c: () => tN.f
    });
    var tN = eN(41365);
    (0, tN.h)()
  },
  41956: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41965);
    class ON {
      static GetPlanes(NN) {
        const nN = [];
        for (let eN = 0; eN < 6; eN++) nN.push(new tN.e(0, 0, 0, 0));
        return ON.GetPlanesToRef(NN, nN), nN
      }
      static GetNearPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[2], nN.normal.y = eN[7] + eN[6], nN.normal.z = eN[11] + eN[10], nN.d = eN[15] + eN[14], nN.normalize()
      }
      static GetFarPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[2], nN.normal.y = eN[7] - eN[6], nN.normal.z = eN[11] - eN[10], nN.d = eN[15] - eN[14], nN.normalize()
      }
      static GetLeftPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[0], nN.normal.y = eN[7] + eN[4], nN.normal.z = eN[11] + eN[8], nN.d = eN[15] + eN[12], nN.normalize()
      }
      static GetRightPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[0], nN.normal.y = eN[7] - eN[4], nN.normal.z = eN[11] - eN[8], nN.d = eN[15] - eN[12], nN.normalize()
      }
      static GetTopPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[1], nN.normal.y = eN[7] - eN[5], nN.normal.z = eN[11] - eN[9], nN.d = eN[15] - eN[13], nN.normalize()
      }
      static GetBottomPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[1], nN.normal.y = eN[7] + eN[5], nN.normal.z = eN[11] + eN[9], nN.d = eN[15] + eN[13], nN.normalize()
      }
      static GetPlanesToRef(NN, nN) {
        ON.GetNearPlaneToRef(NN, nN[0]), ON.GetFarPlaneToRef(NN, nN[1]), ON.GetLeftPlaneToRef(NN, nN[2]), ON.GetRightPlaneToRef(NN, nN[3]), ON.GetTopPlaneToRef(NN, nN[4]), ON.GetBottomPlaneToRef(NN, nN[5])
      }
      static IsPointInFrustum(NN, nN) {
        for (let eN = 0; eN < 6; eN++)
          if (nN[eN].dotCoordinate(NN) < 0) return !1;
        return !0
      }
    }
  },
  41965: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41256);
    class ON {
      constructor(NN, nN, eN, ON) {
        this.normal = new tN.q(NN, nN, eN), this.d = ON
      }
      muN() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ON(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let NN = this.normal.getHashCode();
        return NN = 397 * NN ^ this.d, NN
      }
      normalize() {
        const NN = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let nN = 0;
        return 0 !== NN && (nN = 1 / NN), this.normal.x *= nN, this.normal.y *= nN, this.normal.z *= nN, this.d *= nN, this
      }
      transform(NN) {
        const nN = ON._TmpMatrix;
        NN.invertToRef(nN);
        const eN = nN.m,
          tN = this.normal.x,
          VN = this.normal.y,
          uN = this.normal.z,
          KN = this.d,
          HN = tN * eN[0] + VN * eN[1] + uN * eN[2] + KN * eN[3],
          FN = tN * eN[4] + VN * eN[5] + uN * eN[6] + KN * eN[7],
          fN = tN * eN[8] + VN * eN[9] + uN * eN[10] + KN * eN[11],
          rN = tN * eN[12] + VN * eN[13] + uN * eN[14] + KN * eN[15];
        return new ON(HN, FN, fN, rN)
      }
      dotCoordinate(NN) {
        return this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z + this.d
      }
      copyFromPoints(NN, nN, eN) {
        const tN = nN.x - NN.x,
          ON = nN.y - NN.y,
          VN = nN.z - NN.z,
          uN = eN.x - NN.x,
          KN = eN.y - NN.y,
          HN = eN.z - NN.z,
          FN = ON * HN - VN * KN,
          fN = VN * uN - tN * HN,
          rN = tN * KN - ON * uN,
          dN = Math.sqrt(FN * FN + fN * fN + rN * rN);
        let LN;
        return LN = 0 !== dN ? 1 / dN : 0, this.normal.x = FN * LN, this.normal.y = fN * LN, this.normal.z = rN * LN, this.d = -(this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z), this
      }
      isFrontFacingTo(NN, nN) {
        return tN.q.Dot(this.normal, NN) <= nN
      }
      signedDistanceTo(NN) {
        return tN.q.Dot(NN, this.normal) + this.d
      }
      static FromArray(NN) {
        return new ON(NN[0], NN[1], NN[2], NN[3])
      }
      static FromPoints(NN, nN, eN) {
        const tN = new ON(0, 0, 0, 0);
        return tN.copyFromPoints(NN, nN, eN), tN
      }
      static FromPositionAndNormal(NN, nN) {
        const eN = new ON(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(NN, nN, eN)
      }
      static FromPositionAndNormalToRef(NN, nN, eN) {
        return eN.normal.bS(nN), eN.normal.normalize(), eN.d = -NN.dot(eN.normal), eN
      }
      static SignedDistanceToPlaneFromPositionAndNormal(NN, nN, eN) {
        const ON = -(nN.x * NN.x + nN.y * NN.y + nN.z * NN.z);
        return tN.q.Dot(eN, nN) + ON
      }
    }
    ON._TmpMatrix = tN.d.Identity()
  },
  41252: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Matrix: () => tN.d,
      Quaternion: () => tN.f,
      RegisterMathVector: () => tN.i,
      TmpVectors: () => tN.m,
      Vector2: () => tN.p,
      AB: () => tN.q,
      Vector4: () => tN.s
    });
    var tN = eN(41256);
    (0, tN.i)()
  },
  42293: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      constructor(NN, nN, eN, tN) {
        this.x = NN, this.y = nN, this.width = eN, this.height = tN
      }
      toGlobal(NN, nN) {
        return new tN(this.x * NN, this.y * nN, this.width * NN, this.height * nN)
      }
      toGlobalToRef(NN, nN, eN) {
        return eN.x = this.x * NN, eN.y = this.y * nN, eN.width = this.width * NN, eN.height = this.height * nN, this
      }
      clone() {
        return new tN(this.x, this.y, this.width, this.height)
      }
    }
  },
  45165: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN
    });
    var tN = eN(41256),
      ON = eN(41365),
      VN = eN(45169),
      uN = eN(45179),
      KN = eN(45198);

    function HN(NN) {
      let nN = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const eN = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        VN = [],
        HN = NN.width || NN.size || 1,
        FN = NN.height || NN.size || 1,
        fN = NN.depth || NN.size || 1,
        rN = NN.wrap || !1;
      let dN = void 0 === NN.topBaseAt ? 1 : NN.topBaseAt,
        LN = void 0 === NN.bottomBaseAt ? 0 : NN.bottomBaseAt;
      dN = (dN + 4) % 4, LN = (LN + 4) % 4;
      let BN = [2, 0, 3, 1][dN],
        jN = [2, 0, 1, 3][LN],
        TN = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (rN) {
        nN = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], TN = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let NN = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          eN = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const tN = [17, 18, 19, 16],
          ON = [22, 23, 20, 21];
        for (; BN > 0;) NN.unshift(NN.pop()), tN.unshift(tN.pop()), BN--;
        for (; jN > 0;) eN.unshift(eN.pop()), ON.unshift(ON.pop()), jN--;
        NN = NN.flat(), eN = eN.flat(), TN = TN.concat(NN).concat(eN), nN.push(tN[0], tN[2], tN[3], tN[0], tN[1], tN[2]), nN.push(ON[0], ON[2], ON[3], ON[0], ON[1], ON[2])
      }
      const hN = [HN / 2, FN / 2, fN / 2],
        RN = TN.reduce(((NN, nN, eN) => NN.concat(nN * hN[eN % 3])), []),
        XN = 0 === NN.sideOrientation ? 0 : NN.sideOrientation || uN.b.DEFAULTSIDE,
        YN = NN.faceUV || new Array(6),
        gN = NN.faceColors,
        JN = [];
      for (let uN = 0; uN < 6; uN++) void 0 === YN[uN] && (YN[uN] = new tN.s(0, 0, 1, 1)), gN && void 0 === gN[uN] && (gN[uN] = new ON.f(1, 1, 1, 1));
      for (let tN = 0; tN < 6; tN++)
        if (VN.push(YN[tN].z, KN.d ? 1 - YN[tN].w : YN[tN].w), VN.push(YN[tN].x, KN.d ? 1 - YN[tN].w : YN[tN].w), VN.push(YN[tN].x, KN.d ? 1 - YN[tN].y : YN[tN].y), VN.push(YN[tN].z, KN.d ? 1 - YN[tN].y : YN[tN].y), gN)
          for (let NN = 0; NN < 4; NN++) JN.push(gN[tN].r, gN[tN].g, gN[tN].b, gN[tN].a);
      uN.b._ComputeSides(XN, RN, nN, eN, VN, NN.frontUVs, NN.backUVs);
      const iN = new uN.b;
      if (iN.indices = nN, iN.positions = RN, iN.normals = eN, iN.uvs = VN, gN) {
        const NN = XN === uN.b.DOUBLESIDE ? JN.concat(JN) : JN;
        iN.colors = NN
      }
      return iN
    }

    function FN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tN = new VN.c(NN, eN);
      nN.sideOrientation = VN.c._GetDefaultSideOrientation(nN.sideOrientation), tN._originalBuilderSideOrientation = nN.sideOrientation;
      return HN(nN).applyToMesh(tN, nN.updatable), tN
    }
    let fN = !1;
    fN || (fN = !0, uN.b.CreateBox = HN, VN.c.CreateBox = function(NN, nN) {
      return FN(NN, {
        size: nN,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  45212: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => rN
    });
    var tN = eN(41256),
      ON = eN(45169),
      VN = eN(45179),
      uN = eN(45214),
      KN = eN(44917),
      HN = eN(42991);

    function FN(NN) {
      const nN = [],
        eN = [],
        tN = NN.lines,
        ON = NN.colors,
        uN = [];
      let KN = 0;
      for (let VN = 0; VN < tN.length; VN++) {
        const NN = tN[VN];
        for (let tN = 0; tN < NN.length; tN++) {
          const {
            x: HN,
            y: FN,
            z: fN
          } = NN[tN];
          if (eN.push(HN, FN, fN), ON) {
            const NN = ON[VN],
              {
                r: nN,
                g: eN,
                b: KN,
                a: HN
              } = NN[tN];
            uN.push(nN, eN, KN, HN)
          }
          tN > 0 && (nN.push(KN - 1), nN.push(KN)), KN++
        }
      }
      const HN = new VN.b;
      return HN.indices = nN, HN.positions = eN, ON && (HN.colors = uN), HN
    }

    function fN(NN) {
      const nN = NN.dashSize || 3,
        eN = NN.gapSize || 1,
        ON = NN.dashNb || 200,
        uN = NN.points,
        KN = [],
        HN = [],
        FN = tN.q.Zero();
      let fN, rN, dN, LN = 0,
        BN = 0;
      for (dN = 0; dN < uN.length - 1; dN++) uN[dN + 1].subtractToRef(uN[dN], FN), LN += FN.length();
      const jN = LN / ON,
        TN = nN * jN / (nN + eN);
      for (dN = 0; dN < uN.length - 1; dN++) {
        uN[dN + 1].subtractToRef(uN[dN], FN), fN = Math.floor(FN.length() / jN), FN.normalize();
        for (let NN = 0; NN < fN; NN++) rN = jN * NN, KN.push(uN[dN].x + rN * FN.x, uN[dN].y + rN * FN.y, uN[dN].z + rN * FN.z), KN.push(uN[dN].x + (rN + TN) * FN.x, uN[dN].y + (rN + TN) * FN.y, uN[dN].z + (rN + TN) * FN.z), HN.push(BN, BN + 1), BN += 2
      }
      const hN = new VN.b;
      return hN.positions = KN, hN.indices = HN, hN
    }

    function rN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tN = nN.instance,
        ON = nN.lines,
        VN = nN.colors;
      if (tN) {
        const NN = tN.getVerticesData(KN.i.PositionKind);
        let nN, eN;
        VN && (nN = tN.getVerticesData(KN.i.ColorKind));
        let uN = 0,
          HN = 0;
        for (let tN = 0; tN < ON.length; tN++) {
          const KN = ON[tN];
          for (let ON = 0; ON < KN.length; ON++) NN[uN] = KN[ON].x, NN[uN + 1] = KN[ON].y, NN[uN + 2] = KN[ON].z, VN && nN && (eN = VN[tN], nN[HN] = eN[ON].r, nN[HN + 1] = eN[ON].g, nN[HN + 2] = eN[ON].b, nN[HN + 3] = eN[ON].a, HN += 4), uN += 3
        }
        return tN.updateVerticesData(KN.i.PositionKind, NN, !1, !1), VN && nN && tN.updateVerticesData(KN.i.ColorKind, nN, !1, !1), tN.refreshBoundingInfo(), tN
      }
      const HN = !!VN,
        fN = new uN.c(NN, eN, null, void 0, void 0, HN, nN.useVertexAlpha, nN.material);
      return FN(nN).applyToMesh(fN, nN.updatable), fN
    }

    function dN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const tN = nN.colors ? [nN.colors] : null;
      return rN(NN, {
        lines: [nN.points],
        updatable: nN.updatable,
        instance: nN.instance,
        colors: tN,
        useVertexAlpha: nN.useVertexAlpha,
        material: nN.material
      }, eN)
    }

    function LN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const VN = nN.points,
        KN = nN.instance,
        FN = nN.gapSize || 1,
        rN = nN.dashSize || 3;
      if (KN) {
        const NN = NN => {
          const nN = tN.q.Zero(),
            eN = NN.length / 6;
          let ON, uN, HN, FN, fN = 0,
            rN = 0;
          for (HN = 0; HN < VN.length - 1; HN++) VN[HN + 1].subtractToRef(VN[HN], nN), fN += nN.length();
          const dN = fN / eN,
            LN = KN._creationDataStorage.dashSize,
            BN = LN * dN / (LN + KN._creationDataStorage.gapSize);
          for (HN = 0; HN < VN.length - 1; HN++)
            for (VN[HN + 1].subtractToRef(VN[HN], nN), ON = Math.floor(nN.length() / dN), nN.normalize(), FN = 0; FN < ON && rN < NN.length;) uN = dN * FN, NN[rN] = VN[HN].x + uN * nN.x, NN[rN + 1] = VN[HN].y + uN * nN.y, NN[rN + 2] = VN[HN].z + uN * nN.z, NN[rN + 3] = VN[HN].x + (uN + BN) * nN.x, NN[rN + 4] = VN[HN].y + (uN + BN) * nN.y, NN[rN + 5] = VN[HN].z + (uN + BN) * nN.z, rN += 6, FN++;
          for (; rN < NN.length;) NN[rN] = VN[HN].x, NN[rN + 1] = VN[HN].y, NN[rN + 2] = VN[HN].z, rN += 3
        };
        return (nN.dashNb || nN.dashSize || nN.gapSize || nN.useVertexAlpha || nN.material) && HN.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), KN.updateMeshPositions(NN, !1), KN
      }
      const dN = new uN.c(NN, eN, null, void 0, void 0, void 0, nN.useVertexAlpha, nN.material);
      return fN(nN).applyToMesh(dN, nN.updatable), dN._creationDataStorage = new ON.j, dN._creationDataStorage.dashSize = rN, dN._creationDataStorage.gapSize = FN, dN
    }
    let BN = !1;
    BN || (BN = !0, VN.b.CreateLineSystem = FN, VN.b.CreateDashedLines = fN, ON.c.CreateLines = function(NN, nN) {
      return dN(NN, {
        points: nN,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, ON.c.CreateDashedLines = function(NN, nN, eN, tN, ON) {
      return LN(NN, {
        points: nN,
        dashSize: eN,
        gapSize: tN,
        dashNb: ON,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  45214: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      e: () => jN
    });
    var tN, ON, VN = eN(41365),
      uN = eN(44917),
      KN = eN(45169),
      HN = eN(45220),
      FN = eN(45063),
      fN = eN(45228),
      rN = eN(44658);
    class dN extends KN.c {
      _isShaderMaterial(NN) {
        return !!NN && "ShaderMaterial" === NN.getClassName()
      }
      constructor(NN) {
        let nN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          tN = arguments.length > 5 ? arguments[5] : void 0,
          ON = arguments.length > 6 ? arguments[6] : void 0,
          KN = arguments.length > 7 ? arguments[7] : void 0;
        super(NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, nN, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = tN, this.useVertexAlpha = ON, this.color = new VN.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, nN && (this.color = nN.color.clone(), this.alpha = nN.alpha, this.useVertexColor = nN.useVertexColor, this.useVertexAlpha = nN.useVertexAlpha), this.intersectionThreshold = .1;
        const HN = {
          attributes: [uN.i.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? HN.defines.push("#define VERTEXALPHA") : HN.needAlphaBlending = !1, this.useVertexColor ? (HN.defines.push("#define VERTEXCOLOR"), HN.attributes.push(uN.i.ColorKind)) : (HN.uniforms.push("color"), this._color4 = new VN.f), KN) this.material = KN;
        else {
          this.UW().zB().isWebGPU && !dN.ForceGLSL && (this._shaderLanguage = 1), HN.shaderLanguage = this._shaderLanguage, HN.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([eN.e(710).then((() => eN(58777))), eN.e(716).then((() => eN(58786)))]) : await Promise.all([eN.e(692).then((() => eN(58795))), eN.e(698).then((() => eN(58800)))])
          };
          const NN = new fN.t("colorShader", this.UW(), "color", HN, !1);
          NN.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(NN)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(NN) {
        const nN = this.material;
        if (nN === NN) return;
        const eN = nN && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(NN), eN && nN?.dispose()
      }
      _setInternalMaterial(NN) {
        this._setMaterial(NN), this.material && (this.material.fillMode = FN.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(NN) {}
      _bind(NN, nN) {
        if (!this._geometry) return this;
        const eN = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(nN, eN) : this._geometry._bind(nN, eN, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: NN,
            g: nN,
            b: eN
          } = this.color;
          this._color4.set(NN, nN, eN, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(NN, nN, eN) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const tN = this.UW().zB();
        return this._unIndexed ? tN.drawArraysType(FN.c.LineListDrawMode, NN.verticesStart, NN.verticesCount, eN) : tN.drawElementsType(FN.c.LineListDrawMode, NN.indexStart, NN.indexCount, eN), this
      }
      dispose(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || nN) && this.material?.dispose(!1, !1, !0), super.dispose(NN)
      }
      clone(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (nN && void 0 === nN._addToSceneRootNodes) {
          const eN = nN;
          return eN.source = this, new dN(NN, this.UW(), eN.parent, eN.source, eN.doNotCloneChildren)
        }
        return new dN(NN, this.UW(), nN, this, eN)
      }
      createInstance(NN) {
        const nN = new LN(NN, this);
        if (this.r_) {
          nN.r_ = {};
          for (const NN in this.r_) nN.r_[NN] = this.r_[NN]
        }
        return nN
      }
      serialize(NN) {
        super.serialize(NN), NN.color = this.color.muN(), NN.alpha = this.alpha
      }
      static Parse(NN, nN) {
        const eN = new dN(NN.name, nN);
        return eN.color = VN.d.FromArray(NN.color), eN.alpha = NN.alpha, eN
      }
    }
    dN.ForceGLSL = !1;
    class LN extends HN.c {
      constructor(NN, nN) {
        super(NN, nN), this.intersectionThreshold = nN.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let BN = !1;

    function jN() {
      BN || (BN = !0, KN.c._LinesMeshParser = (NN, nN) => dN.Parse(NN, nN))
    }(tN = dN.prototype).enableEdgesRendering ?? (tN.enableEdgesRendering = (0, rN.i)("LinesMesh", "enableEdgesRendering")), (ON = LN.prototype).enableEdgesRendering ?? (ON.enableEdgesRendering = (0, rN.i)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  42986: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(42991);
    const ON = (NN, nN, eN) => NN ? NN.getClassName && "Mesh" === NN.getClassName() ? null : !NN.getClassName || "SubMesh" !== NN.getClassName() && "PhysicsBody" !== NN.getClassName() ? NN.clone ? NN.clone() : Array.isArray(NN) ? NN.slice() : eN && "object" === typeof NN ? {
      ...NN
    } : null : NN.clone(nN) : null;
    class VN {
      static DeepCopy(NN, nN, eN, VN) {
        let uN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KN = function(NN) {
          const nN = [];
          do {
            const eN = Object.getOwnPropertyNames(NN);
            for (const NN of eN) - 1 === nN.indexOf(NN) && nN.push(NN)
          } while (NN = Object.getPrototypeOf(NN));
          return nN
        }(NN);
        for (const FN of KN) {
          if ("_" === FN[0] && (!VN || -1 === VN.indexOf(FN))) continue;
          if (FN.endsWith("Observable")) continue;
          if (eN && -1 !== eN.indexOf(FN)) continue;
          const KN = NN[FN],
            fN = typeof KN;
          if ("function" !== fN) try {
            if ("object" === fN)
              if (KN instanceof Uint8Array) nN[FN] = Uint8Array.from(KN);
              else if (KN instanceof Array) {
              if (nN[FN] = [], KN.length > 0)
                if ("object" == typeof KN[0])
                  for (let NN = 0; NN < KN.length; NN++) {
                    const eN = ON(KN[NN], nN, uN); - 1 === nN[FN].indexOf(eN) && nN[FN].push(eN)
                  } else nN[FN] = KN.slice(0)
            } else nN[FN] = ON(KN, nN, uN);
            else nN[FN] = KN
          } catch (HN) {
            tN.c.Warn(HN.message)
          }
        }
      }
    }
  },
  42121: (NN, nN, eN) => {
    function tN() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (NN => {
        const nN = 16 * Math.random() | 0;
        return ("x" === NN ? nN : 3 & nN | 8).toString(16)
      }))
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  42991: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static _CheckLimit(NN, nN) {
        let eN = tN._LogLimitOutputs[NN];
        return eN ? eN.current++ : (eN = {
          limit: nN,
          current: 1
        }, tN._LogLimitOutputs[NN] = eN), eN.current <= eN.limit
      }
      static _GenerateLimitMessage(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = tN._LogLimitOutputs[NN];
        if (!eN || !tN.MessageLimitReached) return;
        const ON = this._Levels[nN];
        eN.current === eN.limit && tN[ON.name](tN.MessageLimitReached.replace(/%LIMIT%/g, "" + eN.limit).replace(/%TYPE%/g, ON.name ?? ""))
      }
      static _AddLogEntry(NN) {
        tN._LogCache = NN + tN._LogCache, tN.OnNewCacheEntry && tN.OnNewCacheEntry(NN)
      }
      static _FormatMessage(NN) {
        const nN = NN => NN < 10 ? "0" + NN : "" + NN,
          eN = new Date;
        return "[" + nN(eN.getHours()) + ":" + nN(eN.getMinutes()) + ":" + nN(eN.getSeconds()) + "]: " + NN
      }
      static _LogDisabled(NN, nN) {}
      static _LogEnabled() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const ON = Array.isArray(nN) ? nN[0] : nN;
        if (void 0 !== eN && !tN._CheckLimit(ON, eN)) return;
        const VN = tN._FormatMessage(ON),
          uN = this._Levels[NN],
          KN = Array.isArray(nN) ? nN.slice(1) : [];
        uN.logFunc && uN.logFunc("BJS - " + VN, ...KN);
        const HN = `<div style='color:${uN.color}'>${VN}</div><br>`;
        tN._AddLogEntry(HN), tN._GenerateLimitMessage(ON, NN)
      }
      static get LogCache() {
        return tN._LogCache
      }
      static ClearLogCache() {
        tN._LogCache = "", tN._LogLimitOutputs = {}, tN.errorsCount = 0
      }
      static set LogLevels(NN) {
        tN.Log = tN._LogDisabled, tN.Warn = tN._LogDisabled, tN.Error = tN._LogDisabled;
        const nN = [tN.MessageLogLevel, tN.WarningLogLevel, tN.ErrorLogLevel];
        for (const eN of nN)
          if ((NN & eN) === eN) {
            const NN = this._Levels[eN];
            tN[NN.name] = tN._LogEnabled.bind(tN, eN)
          }
      }
    }
    tN.NoneLogLevel = 0, tN.MessageLogLevel = 1, tN.WarningLogLevel = 2, tN.ErrorLogLevel = 4, tN.AllLogLevel = 7, tN.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tN._LogCache = "", tN._LogLimitOutputs = {}, tN._Levels = [{}, {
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
    }], tN.errorsCount = 0, tN.Log = tN._LogEnabled.bind(tN, tN.MessageLogLevel), tN.Warn = tN._LogEnabled.bind(tN, tN.WarningLogLevel), tN.Error = tN._LogEnabled.bind(tN, tN.ErrorLogLevel)
  },
  44862: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN.h
    });
    var tN = eN(44867);
    (0, tN.d)()
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);