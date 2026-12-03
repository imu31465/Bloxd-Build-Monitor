export const id = 289;
export const ids = [289, 295, 299];
export const modules = {
  43881: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      c: () => gI
    });
    var WI = sI(41907),
      QI = sI(43645),
      TI = sI(43853),
      eI = {};
    class gI {
      constructor(II) {
        this.attachedToElement = !1, this.attached = {}, this.camera = II, this.checkInputs = () => {}
      }
      add(II) {
        const RI = II.getSimpleName();
        this.attached[RI] ? WI.c.Warn("camera input of type " + RI + " already exists on camera") : (this.attached[RI] = II, II.camera = this.camera, II.checkInputs && (this.checkInputs = this._addCheckInputs(II.checkInputs.bind(II))), this.attachedToElement && II.attachControl(this.noPreventDefault))
      }
      remove(II) {
        for (const RI in this.attached) {
          const sI = this.attached[RI];
          if (sI === II) return sI.detachControl(), sI.camera = null, delete this.attached[RI], void this.rebuildInputCheck()
        }
      }
      removeByType(II) {
        for (const RI in this.attached) {
          const sI = this.attached[RI];
          sI.getClassName() === II && (sI.detachControl(), sI.camera = null, delete this.attached[RI], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(II) {
        const RI = this.checkInputs;
        return () => {
          RI(), II()
        }
      }
      attachInput(II) {
        this.attachedToElement && II.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          II = !TI.d.ForceAttachControlToAlwaysPreventDefault && II, this.attachedToElement = !0, this.noPreventDefault = II;
          for (const RI in this.attached) this.attached[RI].attachControl(II)
        }
      }
      detachElement() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const RI in this.attached) this.attached[RI].detachControl(), II && (this.attached[RI].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const II in this.attached) {
          const RI = this.attached[II];
          RI.checkInputs && (this.checkInputs = this._addCheckInputs(RI.checkInputs.bind(RI)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(II) {
        const RI = {};
        for (const sI in this.attached) {
          const II = this.attached[sI],
            WI = QI.c.Serialize(II);
          RI[II.getClassName()] = WI
        }
        II.inputsmgr = RI
      }
      parse(II) {
        const RI = II.inputsmgr;
        if (RI) {
          this.clear();
          for (const II in RI) {
            const sI = eI[II];
            if (sI) {
              const WI = RI[II],
                TI = QI.c.Parse((() => new sI), WI, null);
              this.add(TI)
            }
          }
        } else
          for (const sI in this.attached) {
            const RI = eI[this.attached[sI].getClassName()];
            if (RI) {
              const WI = QI.c.Parse((() => new RI), II, null);
              this.remove(this.attached[sI]), this.add(WI)
            }
          }
      }
    }
  },
  43887: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI.c
    });
    var WI = sI(43892);
    (0, WI.g)()
  },
  43892: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI,
      g: () => cI
    });
    var WI = sI(43623),
      QI = sI(43626),
      TI = sI(40244),
      eI = sI(40354),
      gI = sI(43897),
      MI = sI(43859),
      OI = sI(40277);
    let lI = (() => {
        var II;
        let RI, sI, MI = gI.d,
          OI = [],
          lI = [],
          AI = [],
          cI = [];
        return II = class extends MI {
          constructor(II, RI, sI, QI) {
            super(II, sI, QI), this.groundColor = (0, WI.l)(this, OI, new eI.e(0, 0, 0)), this.direction = ((0, WI.l)(this, lI), (0, WI.l)(this, AI, void 0)), (0, WI.l)(this, cI), this.direction = RI || TI.n.Up()
          }
          _buildUniformLayout() {
            this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniformBuffer.addUniform("depthValues", 2), this._uniformBuffer.create()
          }
          getClassName() {
            return "HemisphericLight"
          }
          setDirectionToTarget(II) {
            return this.direction = TI.n.Normalize(II.subtract(TI.n.Zero())), this.direction
          }
          getShadowGenerator() {
            return null
          }
          transferToEffect(II, RI) {
            const sI = TI.n.Normalize(this.direction);
            return this._uniformBuffer.updateFloat4("vLightData", sI.x, sI.y, sI.z, 0, RI), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), RI), this
          }
          transferToNodeMaterialEffect(II, RI) {
            const sI = TI.n.Normalize(this.direction);
            return II.setFloat3(RI, sI.x, sI.y, sI.z), this
          }
          computeWorldMatrix() {
            return this._worldMatrix || (this._worldMatrix = TI.c.Identity()), this._worldMatrix
          }
          getTypeID() {
            return gI.d.LIGHTTYPEID_HEMISPHERICLIGHT
          }
          prepareLightSpecificDefines(II, RI) {
            II["HEMILIGHT" + RI] = !0
          }
        }, (() => {
          const TI = "function" === typeof Symbol && Symbol.metadata ? Object.create(MI[Symbol.metadata] ?? null) : void 0;
          RI = [(0, QI.h)()], sI = [(0, QI.z)()], (0, WI.k)(null, null, RI, {
            kind: "field",
            name: "groundColor",
            static: !1,
            private: !1,
            access: {
              has: II => "groundColor" in II,
              get: II => II.groundColor,
              set: (II, RI) => {
                II.groundColor = RI
              }
            },
            metadata: TI
          }, OI, lI), (0, WI.k)(null, null, sI, {
            kind: "field",
            name: "direction",
            static: !1,
            private: !1,
            access: {
              has: II => "direction" in II,
              get: II => II.direction,
              set: (II, RI) => {
                II.direction = RI
              }
            },
            metadata: TI
          }, AI, cI), TI && Object.defineProperty(II, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: TI
          })
        })(), II
      })(),
      AI = !1;

    function cI() {
      AI || (AI = !0, MI.d.AddNodeConstructor("Light_Type_3", ((II, RI) => () => new lI(II, TI.n.Zero(), RI))), (0, OI.e)("BABYLON.HemisphericLight", lI))
    }
  },
  40346: (II, RI, sI) => {
    sI.d(RI, {
      Color3: () => WI.e,
      e: () => WI.f
    });
    var WI = sI(40354);
    (0, WI.i)()
  },
  40930: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = sI(40938);
    class QI {
      static GetPlanes(II) {
        const RI = [];
        for (let sI = 0; sI < 6; sI++) RI.push(new WI.c(0, 0, 0, 0));
        return QI.GetPlanesToRef(II, RI), RI
      }
      static GetNearPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[2], RI.normal.y = sI[7] + sI[6], RI.normal.z = sI[11] + sI[10], RI.d = sI[15] + sI[14], RI.normalize()
      }
      static GetFarPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[2], RI.normal.y = sI[7] - sI[6], RI.normal.z = sI[11] - sI[10], RI.d = sI[15] - sI[14], RI.normalize()
      }
      static GetLeftPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[0], RI.normal.y = sI[7] + sI[4], RI.normal.z = sI[11] + sI[8], RI.d = sI[15] + sI[12], RI.normalize()
      }
      static GetRightPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[0], RI.normal.y = sI[7] - sI[4], RI.normal.z = sI[11] - sI[8], RI.d = sI[15] - sI[12], RI.normalize()
      }
      static GetTopPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[1], RI.normal.y = sI[7] - sI[5], RI.normal.z = sI[11] - sI[9], RI.d = sI[15] - sI[13], RI.normalize()
      }
      static GetBottomPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[1], RI.normal.y = sI[7] + sI[5], RI.normal.z = sI[11] + sI[9], RI.d = sI[15] + sI[13], RI.normalize()
      }
      static GetPlanesToRef(II, RI) {
        QI.GetNearPlaneToRef(II, RI[0]), QI.GetFarPlaneToRef(II, RI[1]), QI.GetLeftPlaneToRef(II, RI[2]), QI.GetRightPlaneToRef(II, RI[3]), QI.GetTopPlaneToRef(II, RI[4]), QI.GetBottomPlaneToRef(II, RI[5])
      }
      static IsPointInFrustum(II, RI) {
        for (let sI = 0; sI < 6; sI++)
          if (RI[sI].dotCoordinate(II) < 0) return !1;
        return !0
      }
    }
  },
  40938: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(40244);
    class QI {
      constructor(II, RI, sI, QI) {
        this.normal = new WI.n(II, RI, sI), this.d = QI
      }
      AeI() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new QI(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let II = this.normal.getHashCode();
        return II = 397 * II ^ this.d, II
      }
      normalize() {
        const II = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RI = 0;
        return 0 !== II && (RI = 1 / II), this.normal.x *= RI, this.normal.y *= RI, this.normal.z *= RI, this.d *= RI, this
      }
      transform(II) {
        const RI = QI._TmpMatrix;
        II.invertToRef(RI);
        const sI = RI.m,
          WI = this.normal.x,
          TI = this.normal.y,
          eI = this.normal.z,
          gI = this.d,
          MI = WI * sI[0] + TI * sI[1] + eI * sI[2] + gI * sI[3],
          OI = WI * sI[4] + TI * sI[5] + eI * sI[6] + gI * sI[7],
          lI = WI * sI[8] + TI * sI[9] + eI * sI[10] + gI * sI[11],
          AI = WI * sI[12] + TI * sI[13] + eI * sI[14] + gI * sI[15];
        return new QI(MI, OI, lI, AI)
      }
      dotCoordinate(II) {
        return this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z + this.d
      }
      copyFromPoints(II, RI, sI) {
        const WI = RI.x - II.x,
          QI = RI.y - II.y,
          TI = RI.z - II.z,
          eI = sI.x - II.x,
          gI = sI.y - II.y,
          MI = sI.z - II.z,
          OI = QI * MI - TI * gI,
          lI = TI * eI - WI * MI,
          AI = WI * gI - QI * eI,
          cI = Math.sqrt(OI * OI + lI * lI + AI * AI);
        let zI;
        return zI = 0 !== cI ? 1 / cI : 0, this.normal.x = OI * zI, this.normal.y = lI * zI, this.normal.z = AI * zI, this.d = -(this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z), this
      }
      isFrontFacingTo(II, RI) {
        return WI.n.Dot(this.normal, II) <= RI
      }
      signedDistanceTo(II) {
        return WI.n.Dot(II, this.normal) + this.d
      }
      static FromArray(II) {
        return new QI(II[0], II[1], II[2], II[3])
      }
      static FromPoints(II, RI, sI) {
        const WI = new QI(0, 0, 0, 0);
        return WI.copyFromPoints(II, RI, sI), WI
      }
      static FromPositionAndNormal(II, RI) {
        const sI = new QI(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(II, RI, sI)
      }
      static FromPositionAndNormalToRef(II, RI, sI) {
        return sI.normal.VV(RI), sI.normal.normalize(), sI.d = -II.dot(sI.normal), sI
      }
      static SignedDistanceToPlaneFromPositionAndNormal(II, RI, sI) {
        const QI = -(RI.x * II.x + RI.y * II.y + RI.z * II.z);
        return WI.n.Dot(sI, RI) + QI
      }
    }
    QI._TmpMatrix = WI.c.Identity()
  },
  40238: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Matrix: () => WI.c,
      Quaternion: () => WI.d,
      RegisterMathVector: () => WI.g,
      TmpVectors: () => WI.i,
      Vector2: () => WI.j,
      VJ: () => WI.n,
      Vector4: () => WI.r
    });
    var WI = sI(40244);
    (0, WI.g)()
  },
  41269: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI
    });
    class WI {
      constructor(II, RI, sI, WI) {
        this.x = II, this.y = RI, this.width = sI, this.height = WI
      }
      toGlobal(II, RI) {
        return new WI(this.x * II, this.y * RI, this.width * II, this.height * RI)
      }
      toGlobalToRef(II, RI, sI) {
        return sI.x = this.x * II, sI.y = this.y * RI, sI.width = this.width * II, sI.height = this.height * RI, this
      }
      clone() {
        return new WI(this.x, this.y, this.width, this.height)
      }
    }
  },
  44041: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI
    });
    var WI = sI(40244),
      QI = sI(40354),
      TI = sI(44045),
      eI = sI(44057),
      gI = sI(44076);

    function MI(II) {
      let RI = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const sI = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        TI = [],
        MI = II.width || II.size || 1,
        OI = II.height || II.size || 1,
        lI = II.depth || II.size || 1,
        AI = II.wrap || !1;
      let cI = void 0 === II.topBaseAt ? 1 : II.topBaseAt,
        zI = void 0 === II.bottomBaseAt ? 0 : II.bottomBaseAt;
      cI = (cI + 4) % 4, zI = (zI + 4) % 4;
      let JI = [2, 0, 3, 1][cI],
        qI = [2, 0, 1, 3][zI],
        XI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (AI) {
        RI = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], XI = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let II = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          sI = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const WI = [17, 18, 19, 16],
          QI = [22, 23, 20, 21];
        for (; JI > 0;) II.unshift(II.pop()), WI.unshift(WI.pop()), JI--;
        for (; qI > 0;) sI.unshift(sI.pop()), QI.unshift(QI.pop()), qI--;
        II = II.flat(), sI = sI.flat(), XI = XI.concat(II).concat(sI), RI.push(WI[0], WI[2], WI[3], WI[0], WI[1], WI[2]), RI.push(QI[0], QI[2], QI[3], QI[0], QI[1], QI[2])
      }
      const wI = [MI / 2, OI / 2, lI / 2],
        EI = XI.reduce(((II, RI, sI) => II.concat(RI * wI[sI % 3])), []),
        kI = 0 === II.sideOrientation ? 0 : II.sideOrientation || eI.e.DEFAULTSIDE,
        bI = II.faceUV || new Array(6),
        xI = II.faceColors,
        SI = [];
      for (let eI = 0; eI < 6; eI++) void 0 === bI[eI] && (bI[eI] = new WI.r(0, 0, 1, 1)), xI && void 0 === xI[eI] && (xI[eI] = new QI.f(1, 1, 1, 1));
      for (let WI = 0; WI < 6; WI++)
        if (TI.push(bI[WI].z, gI.e ? 1 - bI[WI].w : bI[WI].w), TI.push(bI[WI].x, gI.e ? 1 - bI[WI].w : bI[WI].w), TI.push(bI[WI].x, gI.e ? 1 - bI[WI].y : bI[WI].y), TI.push(bI[WI].z, gI.e ? 1 - bI[WI].y : bI[WI].y), xI)
          for (let II = 0; II < 4; II++) SI.push(xI[WI].r, xI[WI].g, xI[WI].b, xI[WI].a);
      eI.e._ComputeSides(kI, EI, RI, sI, TI, II.frontUVs, II.backUVs);
      const HI = new eI.e;
      if (HI.indices = RI, HI.positions = EI, HI.normals = sI, HI.uvs = TI, xI) {
        const II = kI === eI.e.DOUBLESIDE ? SI.concat(SI) : SI;
        HI.colors = II
      }
      return HI
    }

    function OI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const WI = new TI.d(II, sI);
      RI.sideOrientation = TI.d._GetDefaultSideOrientation(RI.sideOrientation), WI._originalBuilderSideOrientation = RI.sideOrientation;
      return MI(RI).applyToMesh(WI, RI.updatable), WI
    }
    let lI = !1;
    lI || (lI = !0, eI.e.CreateBox = MI, TI.d.CreateBox = function(II, RI) {
      return OI(II, {
        size: RI,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    })
  },
  44100: (II, RI, sI) => {
    sI.d(RI, {
      d: () => AI
    });
    var WI = sI(40244),
      QI = sI(44045),
      TI = sI(44057),
      eI = sI(44109),
      gI = sI(43774),
      MI = sI(41907);

    function OI(II) {
      const RI = [],
        sI = [],
        WI = II.lines,
        QI = II.colors,
        eI = [];
      let gI = 0;
      for (let TI = 0; TI < WI.length; TI++) {
        const II = WI[TI];
        for (let WI = 0; WI < II.length; WI++) {
          const {
            x: MI,
            y: OI,
            z: lI
          } = II[WI];
          if (sI.push(MI, OI, lI), QI) {
            const II = QI[TI],
              {
                r: RI,
                g: sI,
                b: gI,
                a: MI
              } = II[WI];
            eI.push(RI, sI, gI, MI)
          }
          WI > 0 && (RI.push(gI - 1), RI.push(gI)), gI++
        }
      }
      const MI = new TI.e;
      return MI.indices = RI, MI.positions = sI, QI && (MI.colors = eI), MI
    }

    function lI(II) {
      const RI = II.dashSize || 3,
        sI = II.gapSize || 1,
        QI = II.dashNb || 200,
        eI = II.points,
        gI = [],
        MI = [],
        OI = WI.n.Zero();
      let lI, AI, cI, zI = 0,
        JI = 0;
      for (cI = 0; cI < eI.length - 1; cI++) eI[cI + 1].subtractToRef(eI[cI], OI), zI += OI.length();
      const qI = zI / QI,
        XI = RI * qI / (RI + sI);
      for (cI = 0; cI < eI.length - 1; cI++) {
        eI[cI + 1].subtractToRef(eI[cI], OI), lI = Math.floor(OI.length() / qI), OI.normalize();
        for (let II = 0; II < lI; II++) AI = qI * II, gI.push(eI[cI].x + AI * OI.x, eI[cI].y + AI * OI.y, eI[cI].z + AI * OI.z), gI.push(eI[cI].x + (AI + XI) * OI.x, eI[cI].y + (AI + XI) * OI.y, eI[cI].z + (AI + XI) * OI.z), MI.push(JI, JI + 1), JI += 2
      }
      const wI = new TI.e;
      return wI.positions = gI, wI.indices = MI, wI
    }

    function AI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const WI = RI.instance,
        QI = RI.lines,
        TI = RI.colors;
      if (WI) {
        const II = WI.getVerticesData(gI.i.PositionKind);
        let RI, sI;
        TI && (RI = WI.getVerticesData(gI.i.ColorKind));
        let eI = 0,
          MI = 0;
        for (let WI = 0; WI < QI.length; WI++) {
          const gI = QI[WI];
          for (let QI = 0; QI < gI.length; QI++) II[eI] = gI[QI].x, II[eI + 1] = gI[QI].y, II[eI + 2] = gI[QI].z, TI && RI && (sI = TI[WI], RI[MI] = sI[QI].r, RI[MI + 1] = sI[QI].g, RI[MI + 2] = sI[QI].b, RI[MI + 3] = sI[QI].a, MI += 4), eI += 3
        }
        return WI.updateVerticesData(gI.i.PositionKind, II, !1, !1), TI && RI && WI.updateVerticesData(gI.i.ColorKind, RI, !1, !1), WI.refreshBoundingInfo(), WI
      }
      const MI = !!TI,
        lI = new eI.c(II, sI, null, void 0, void 0, MI, RI.useVertexAlpha, RI.material);
      return OI(RI).applyToMesh(lI, RI.updatable), lI
    }

    function cI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const WI = RI.colors ? [RI.colors] : null;
      return AI(II, {
        lines: [RI.points],
        updatable: RI.updatable,
        instance: RI.instance,
        colors: WI,
        useVertexAlpha: RI.useVertexAlpha,
        material: RI.material
      }, sI)
    }

    function zI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const TI = RI.points,
        gI = RI.instance,
        OI = RI.gapSize || 1,
        AI = RI.dashSize || 3;
      if (gI) {
        const II = II => {
          const RI = WI.n.Zero(),
            sI = II.length / 6;
          let QI, eI, MI, OI, lI = 0,
            AI = 0;
          for (MI = 0; MI < TI.length - 1; MI++) TI[MI + 1].subtractToRef(TI[MI], RI), lI += RI.length();
          const cI = lI / sI,
            zI = gI._creationDataStorage.dashSize,
            JI = zI * cI / (zI + gI._creationDataStorage.gapSize);
          for (MI = 0; MI < TI.length - 1; MI++)
            for (TI[MI + 1].subtractToRef(TI[MI], RI), QI = Math.floor(RI.length() / cI), RI.normalize(), OI = 0; OI < QI && AI < II.length;) eI = cI * OI, II[AI] = TI[MI].x + eI * RI.x, II[AI + 1] = TI[MI].y + eI * RI.y, II[AI + 2] = TI[MI].z + eI * RI.z, II[AI + 3] = TI[MI].x + (eI + JI) * RI.x, II[AI + 4] = TI[MI].y + (eI + JI) * RI.y, II[AI + 5] = TI[MI].z + (eI + JI) * RI.z, AI += 6, OI++;
          for (; AI < II.length;) II[AI] = TI[MI].x, II[AI + 1] = TI[MI].y, II[AI + 2] = TI[MI].z, AI += 3
        };
        return (RI.dashNb || RI.dashSize || RI.gapSize || RI.useVertexAlpha || RI.material) && MI.c.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), gI.updateMeshPositions(II, !1), gI
      }
      const cI = new eI.c(II, sI, null, void 0, void 0, void 0, RI.useVertexAlpha, RI.material);
      return lI(RI).applyToMesh(cI, RI.updatable), cI._creationDataStorage = new QI.i, cI._creationDataStorage.dashSize = AI, cI._creationDataStorage.gapSize = OI, cI
    }
    let JI = !1;
    JI || (JI = !0, TI.e.CreateLineSystem = OI, TI.e.CreateDashedLines = lI, QI.d.CreateLines = function(II, RI) {
      return cI(II, {
        points: RI,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, QI.d.CreateDashedLines = function(II, RI, sI, WI, QI) {
      return zI(II, {
        points: RI,
        dashSize: sI,
        gapSize: WI,
        dashNb: QI,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    })
  },
  44109: (II, RI, sI) => {
    sI.d(RI, {
      c: () => cI,
      f: () => qI
    });
    var WI, QI, TI = sI(40354),
      eI = sI(43774),
      gI = sI(44045),
      MI = sI(44112),
      OI = sI(43932),
      lI = sI(44115),
      AI = sI(43516);
    class cI extends gI.d {
      _isShaderMaterial(II) {
        return !!II && "ShaderMaterial" === II.getClassName()
      }
      constructor(II) {
        let RI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          WI = arguments.length > 5 ? arguments[5] : void 0,
          QI = arguments.length > 6 ? arguments[6] : void 0,
          gI = arguments.length > 7 ? arguments[7] : void 0;
        super(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, RI, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = WI, this.useVertexAlpha = QI, this.color = new TI.e(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, RI && (this.color = RI.color.clone(), this.alpha = RI.alpha, this.useVertexColor = RI.useVertexColor, this.useVertexAlpha = RI.useVertexAlpha), this.intersectionThreshold = .1;
        const MI = {
          attributes: [eI.i.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? MI.defines.push("#define VERTEXALPHA") : MI.needAlphaBlending = !1, this.useVertexColor ? (MI.defines.push("#define VERTEXCOLOR"), MI.attributes.push(eI.i.ColorKind)) : (MI.uniforms.push("color"), this._color4 = new TI.f), gI) this.material = gI;
        else {
          this.rU().iJ().isWebGPU && !cI.ForceGLSL && (this._shaderLanguage = 1), MI.shaderLanguage = this._shaderLanguage, MI.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([sI.e(697).then((() => sI(57433))), sI.e(703).then((() => sI(57436)))]) : await Promise.all([sI.e(679).then((() => sI(57443))), sI.e(685).then((() => sI(57450)))])
          };
          const II = new lI.o("colorShader", this.rU(), "color", MI, !1);
          II.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(II)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(II) {
        const RI = this.material;
        if (RI === II) return;
        const sI = RI && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(II), sI && RI?.dispose()
      }
      _setInternalMaterial(II) {
        this._setMaterial(II), this.material && (this.material.fillMode = OI.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(II) {}
      _bind(II, RI) {
        if (!this._geometry) return this;
        const sI = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(RI, sI) : this._geometry._bind(RI, sI, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: II,
            g: RI,
            b: sI
          } = this.color;
          this._color4.set(II, RI, sI, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(II, RI, sI) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const WI = this.rU().iJ();
        return this._unIndexed ? WI.drawArraysType(OI.d.LineListDrawMode, II.verticesStart, II.verticesCount, sI) : WI.drawElementsType(OI.d.LineListDrawMode, II.indexStart, II.indexCount, sI), this
      }
      dispose(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || RI) && this.material?.dispose(!1, !1, !0), super.dispose(II)
      }
      clone(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (RI && void 0 === RI._addToSceneRootNodes) {
          const sI = RI;
          return sI.source = this, new cI(II, this.rU(), sI.parent, sI.source, sI.doNotCloneChildren)
        }
        return new cI(II, this.rU(), RI, this, sI)
      }
      createInstance(II) {
        const RI = new zI(II, this);
        if (this.lN) {
          RI.lN = {};
          for (const II in this.lN) RI.lN[II] = this.lN[II]
        }
        return RI
      }
      serialize(II) {
        super.serialize(II), II.color = this.color.AeI(), II.alpha = this.alpha
      }
      static Parse(II, RI) {
        const sI = new cI(II.name, RI);
        return sI.color = TI.e.FromArray(II.color), sI.alpha = II.alpha, sI
      }
    }
    cI.ForceGLSL = !1;
    class zI extends MI.c {
      constructor(II, RI) {
        super(II, RI), this.intersectionThreshold = RI.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let JI = !1;

    function qI() {
      JI || (JI = !0, gI.d._LinesMeshParser = (II, RI) => cI.Parse(II, RI))
    }(WI = cI.prototype).enableEdgesRendering ?? (WI.enableEdgesRendering = (0, AI.h)("LinesMesh", "enableEdgesRendering")), (QI = zI.prototype).enableEdgesRendering ?? (QI.enableEdgesRendering = (0, AI.h)("InstancedLinesMesh", "enableEdgesRendering"))
  },
  41901: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(41907);
    const QI = (II, RI, sI) => II ? II.getClassName && "Mesh" === II.getClassName() ? null : !II.getClassName || "SubMesh" !== II.getClassName() && "PhysicsBody" !== II.getClassName() ? II.clone ? II.clone() : Array.isArray(II) ? II.slice() : sI && "object" === typeof II ? {
      ...II
    } : null : II.clone(RI) : null;
    class TI {
      static DeepCopy(II, RI, sI, TI) {
        let eI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gI = function(II) {
          const RI = [];
          do {
            const sI = Object.getOwnPropertyNames(II);
            for (const II of sI) - 1 === RI.indexOf(II) && RI.push(II)
          } while (II = Object.getPrototypeOf(II));
          return RI
        }(II);
        for (const OI of gI) {
          if ("_" === OI[0] && (!TI || -1 === TI.indexOf(OI))) continue;
          if (OI.endsWith("Observable")) continue;
          if (sI && -1 !== sI.indexOf(OI)) continue;
          const gI = II[OI],
            lI = typeof gI;
          if ("function" !== lI) try {
            if ("object" === lI)
              if (gI instanceof Uint8Array) RI[OI] = Uint8Array.from(gI);
              else if (gI instanceof Array) {
              if (RI[OI] = [], gI.length > 0)
                if ("object" == typeof gI[0])
                  for (let II = 0; II < gI.length; II++) {
                    const sI = QI(gI[II], RI, eI); - 1 === RI[OI].indexOf(sI) && RI[OI].push(sI)
                  } else RI[OI] = gI.slice(0)
            } else RI[OI] = QI(gI, RI, eI);
            else RI[OI] = gI
          } catch (MI) {
            WI.c.Warn(MI.message)
          }
        }
      }
    }
  },
  41089: (II, RI, sI) => {
    function WI() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (II => {
        const RI = 16 * Math.random() | 0;
        return ("x" === II ? RI : 3 & RI | 8).toString(16)
      }))
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  41907: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      static _CheckLimit(II, RI) {
        let sI = WI._LogLimitOutputs[II];
        return sI ? sI.current++ : (sI = {
          limit: RI,
          current: 1
        }, WI._LogLimitOutputs[II] = sI), sI.current <= sI.limit
      }
      static _GenerateLimitMessage(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const sI = WI._LogLimitOutputs[II];
        if (!sI || !WI.MessageLimitReached) return;
        const QI = this._Levels[RI];
        sI.current === sI.limit && WI[QI.name](WI.MessageLimitReached.replace(/%LIMIT%/g, "" + sI.limit).replace(/%TYPE%/g, QI.name ?? ""))
      }
      static _AddLogEntry(II) {
        WI._LogCache = II + WI._LogCache, WI.OnNewCacheEntry && WI.OnNewCacheEntry(II)
      }
      static _FormatMessage(II) {
        const RI = II => II < 10 ? "0" + II : "" + II,
          sI = new Date;
        return "[" + RI(sI.getHours()) + ":" + RI(sI.getMinutes()) + ":" + RI(sI.getSeconds()) + "]: " + II
      }
      static _LogDisabled(II, RI) {}
      static _LogEnabled() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const QI = Array.isArray(RI) ? RI[0] : RI;
        if (void 0 !== sI && !WI._CheckLimit(QI, sI)) return;
        const TI = WI._FormatMessage(QI),
          eI = this._Levels[II],
          gI = Array.isArray(RI) ? RI.slice(1) : [];
        eI.logFunc && eI.logFunc("BJS - " + TI, ...gI);
        const MI = `<div style='color:${eI.color}'>${TI}</div><br>`;
        WI._AddLogEntry(MI), WI._GenerateLimitMessage(QI, II)
      }
      static get LogCache() {
        return WI._LogCache
      }
      static ClearLogCache() {
        WI._LogCache = "", WI._LogLimitOutputs = {}, WI.errorsCount = 0
      }
      static set LogLevels(II) {
        WI.Log = WI._LogDisabled, WI.Warn = WI._LogDisabled, WI.Error = WI._LogDisabled;
        const RI = [WI.MessageLogLevel, WI.WarningLogLevel, WI.ErrorLogLevel];
        for (const sI of RI)
          if ((II & sI) === sI) {
            const II = this._Levels[sI];
            WI[II.name] = WI._LogEnabled.bind(WI, sI)
          }
      }
    }
    WI.NoneLogLevel = 0, WI.MessageLogLevel = 1, WI.WarningLogLevel = 2, WI.ErrorLogLevel = 4, WI.AllLogLevel = 7, WI.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", WI._LogCache = "", WI._LogLimitOutputs = {}, WI._Levels = [{}, {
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
    }], WI.errorsCount = 0, WI.Log = WI._LogEnabled.bind(WI, WI.MessageLogLevel), WI.Warn = WI._LogEnabled.bind(WI, WI.WarningLogLevel), WI.Error = WI._LogEnabled.bind(WI, WI.ErrorLogLevel)
  },
  43707: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.g
    });
    var WI = sI(43714);
    (0, WI.d)()
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);